// Official per-million-token neuron rates, verified 2026-12-09:
// https://developers.cloudflare.com/workers-ai/platform/pricing/
const rates={
 '@cf/meta/llama-3.3-70b-instruct-fp8-fast':[26668,204805],
 '@cf/openai/gpt-oss-120b':[31818,68182],
 '@cf/openai/gpt-oss-20b':[18182,27273]
};
export const CF_BUDGET=8500; // leave room for diagnostics, other usage, and estimation error
export const CF_LEGACY_BUDGET=9000; // do not reset the previous day's accounting mid-day
export function neuronsFor(model,input,output){const r=rates[model];if(!r||!Number.isFinite(input)||!Number.isFinite(output)||input<0||output<0)return null;return Math.ceil((input*r[0]+output*r[1])/1e6);}
export function reserveNeurons(model,prompt,maxTokens){return neuronsFor(model,Buffer.byteLength(prompt,'utf8')+1024,maxTokens);}
export function usageFrom(j){const u=j?.usage||j?.result?.usage;const p=u?.prompt_tokens??u?.input_tokens,o=u?.completion_tokens??u?.output_tokens;if(!Number.isInteger(p)||!Number.isInteger(o)||p<0||o<0||p===0)return null;return {input:p,output:o};}
export function commitNeurons(health,day,model,reserved,usage){const h=health.Cloudflare;if(!h||h.day!==day||!usage)return;const actual=neuronsFor(model,usage.input,usage.output);if(actual===null)return;h.neuronsReserved=Math.max(0,(h.neuronsReserved||0)-reserved+actual);h.neuronsMeasured=(h.neuronsMeasured||0)+actual;h.measuredCalls=(h.measuredCalls||0)+1;h.inputTokens=(h.inputTokens||0)+usage.input;h.outputTokens=(h.outputTokens||0)+usage.output;}
