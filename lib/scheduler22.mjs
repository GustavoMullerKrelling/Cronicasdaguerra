const sources=new Set(['cloudflare','github','github-backup','vercel','legacy']);
export const schedulerSource=value=>sources.has(value)?value:'legacy';
export const BACKUP_AFTER_MS=45*60000;
export function fallbackNeeded(scheduler={},now=Date.now()){const at=Date.parse(scheduler.lastPrimaryAt||'');return !Number.isFinite(at)||now-at>=BACKUP_AFTER_MS;}
export function schedulerDecision(cfg,source,now=Date.now()){if(cfg.batch?.until>now||cfg.lease?.until>now)return 'busy';if(source==='github-backup'&&!fallbackNeeded(cfg.scheduler,now))return 'standby';return 'start';}
export const isPrimary=source=>source==='cloudflare'||source==='legacy';
export const nextQuarter=at=>new Date(Math.floor(at/900000)*900000+900000).toISOString();
export function startScheduler(old,source,now=Date.now()){const at=new Date(now).toISOString();return {...old,lastContactAt:at,lastSource:source,status:'running',...(isPrimary(source)?{nextExpectedAt:nextQuarter(now)}:{})};}
export function finishScheduler(old,source,summary,now=Date.now()){const at=new Date(now).toISOString();return {...old,lastContactAt:at,lastCompletedAt:at,lastSource:source,status:summary.error?'error':'completed',summary,...(isPrimary(source)&&!summary.error?{lastPrimaryAt:at,nextExpectedAt:nextQuarter(now)}:{})};}
