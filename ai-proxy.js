#!/usr/bin/env node
/* ============================================================
   SpeakSteps — AI Proxy (اختياري لكن مستحسن)
   بيخلي الشريك AI يشتغل من غير ما تحط مفتاحك في المتصفح،
   وبيمنع مشاكل CORS ومنع الـ API من الدومين بتاعك.

   التشغيل:
     GROQ_API_KEY=gsk_xxx node ai-proxy.js
     # أو:
     OPENAI_API_KEY=sk-xxx PROVIDER=openai node ai-proxy.js

   وبعدين في التطبيق: الإعدادات ⚙️ → المزوّد = «سيرفر خاص / Proxy»
   والعنوان = http://localhost:8787/v1 (أو https://your-domain/v1 بعد النشر)
   ============================================================ */
'use strict';
const http = require('http');

const PROVIDER = process.env.PROVIDER || (process.env.GROQ_API_KEY ? 'groq' : 'openai');
const BASES = {
  openai: 'https://api.openai.com/v1',
  groq: 'https://api.groq.com/openai/v1',
  openrouter: 'https://openrouter.ai/api/v1'
};
const KEY = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || '';
const UPSTREAM = (process.env.UPSTREAM || BASES[PROVIDER] || BASES.groq).replace(/\/$/, '');
const PORT = +(process.env.PORT || 8787);
const ORIGIN = process.env.ALLOW_ORIGIN || '*';
const MAX_BODY = 64 * 1024;

if (!KEY) {
  console.error('❌ محتاج مفتاح: GROQ_API_KEY=... أو OPENAI_API_KEY=...');
  process.exit(1);
}

const cors = {
  'Access-Control-Allow-Origin': ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization'
};

http.createServer((req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); return res.end(); }
  if (req.method !== 'POST' || !req.url.startsWith('/v1/chat/completions')) {
    res.writeHead(404, Object.assign({ 'Content-Type': 'application/json' }, cors));
    return res.end(JSON.stringify({ error: 'POST /v1/chat/completions only' }));
  }
  let size = 0, chunks = [];
  req.on('data', c => {
    size += c.length;
    if (size > MAX_BODY) { res.writeHead(413, cors); res.end('{"error":"too large"}'); req.destroy(); return; }
    chunks.push(c);
  });
  req.on('end', () => {
    const body = Buffer.concat(chunks);
    fetch(UPSTREAM + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + KEY },
      body
    }).then(async r => {
      const text = await r.text();
      res.writeHead(r.status, Object.assign({ 'Content-Type': 'application/json' }, cors));
      res.end(text);
    }).catch(err => {
      res.writeHead(502, Object.assign({ 'Content-Type': 'application/json' }, cors));
      res.end(JSON.stringify({ error: String(err && err.message || err) }));
    });
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log('✅ SpeakSteps proxy شغال على http://localhost:' + PORT + '/v1');
  console.log('   المزوّد: ' + PROVIDER + ' → ' + UPSTREAM);
  console.log('   في التطبيق: ⚙️ → «سيرفر خاص / Proxy» → ' + 'http://localhost:' + PORT + '/v1');
});
