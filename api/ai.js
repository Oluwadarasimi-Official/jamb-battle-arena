// JAMB Battle Arena AI endpoint — server-side only.
// Keys come from environment variables, never from client code:
//   DARAX_API_KEY  (Official DARAX API, model darax-flash) — preferred
//   GEMINI_API_KEY (Google Gemini)                          — fallback
//   GROQ_API_KEY   (Groq)                                   — fallback
// If no key is set or the provider fails, returns {text:null} and the
// client instantly uses its built-in explanations/banter. Battle never waits.
const TIMEOUT_MS = 7000;

async function callChat(url, key, model, prompt) {
  const ctl = new AbortController();
  const h = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are Maverick, a sharp friendly Nigerian JAMB coach. Be brief, clear and encouraging. Plain English, tiny bit of Pidgin flavour is fine. Never mention you are an AI model or name providers.' },
          { role: 'user', content: prompt },
        ],
        max_tokens: 220,
        temperature: 0.6,
      }),
      signal: ctl.signal,
    });
    if (!r.ok) return null;
    const d = await r.json();
    const text = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
    return text ? String(text).trim().slice(0, 600) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(h);
  }
}

function buildPrompt(kind, b) {
  const s = v => String(v || '').slice(0, 500);
  if (kind === 'explain') {
    return `A JAMB student missed this ${s(b.subject)} question: "${s(b.question)}" Correct answer: "${s(b.correct)}". Explain in 2-3 short sentences why it is correct and give one memory trick.`;
  }
  if (kind === 'coach') {
    return `A student scored ${Number(b.score) || 0} points, ${Number(b.correct) || 0}/10 in ${s(b.subject)}. Weak topics: ${(Array.isArray(b.weak) ? b.weak : []).slice(0, 5).map(s).join(', ')}. Give a 2-sentence coach summary: what to practise first and one concrete drill.`;
  }
  if (kind === 'banter') {
    return `One short playful battle banter line (max 12 words) for a JAMB quiz duel. Situation: ${s(b.situation) || 'mid-battle'}.`;
  }
  return null;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ text: null });
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  const prompt = buildPrompt(body.kind, body);
  if (!prompt) return res.status(400).json({ text: null });

  const providers = [
    process.env.DARAX_API_KEY && ['https://official-darax.vercel.app/api/v1/chat/completions', process.env.DARAX_API_KEY, 'darax-flash'],
    process.env.GEMINI_API_KEY && ['https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', process.env.GEMINI_API_KEY, 'gemini-2.0-flash'],
    process.env.GROQ_API_KEY && ['https://api.groq.com/openai/v1/chat/completions', process.env.GROQ_API_KEY, 'llama-3.3-70b-versatile'],
  ].filter(Boolean);

  for (const [url, key, model] of providers) {
    const text = await callChat(url, key, model, prompt);
    if (text) return res.status(200).json({ text });
  }
  return res.status(200).json({ text: null, fallback: true });
};
