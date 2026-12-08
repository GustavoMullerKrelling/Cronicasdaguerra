import test from 'node:test';import assert from 'node:assert/strict';import {discoverNews,parseNews} from '../lib/news.mjs';
const xml=`<rss><channel><item><title>Archive &amp; museum</title><link>https://example.org/news</link><pubDate>${new Date().toUTCString()}</pubDate></item><item><title>Old</title><link>https://example.org/old</link><pubDate>Mon, 01 Jan 2001 00:00:00 GMT</pubDate></item></channel></rss>`;
test('RSS ignores old items and decodes text',()=>{const x=parseNews(xml,'Test');assert.equal(x.length,1);assert.equal(x[0].title,'Archive & museum')});
test('Google 503 falls back to Bing without AI',async()=>{const x=await discoverNews(async url=>url.includes('google')?new Response('',{status:503}):new Response(xml));assert.equal(x.status,'discovery_complete');assert.equal(x.leads.length,1);assert.equal(x.sources[0].ok,false)});
test('Both sources unavailable yields controlled result',async()=>{const x=await discoverNews(async()=>new Response('',{status:503}));assert.equal(x.status,'sources_unavailable');assert.equal(x.leads.length,0)});
test('Duplicate headlines are merged',async()=>{const x=await discoverNews(async()=>new Response(xml));assert.equal(x.leads.length,1)});
