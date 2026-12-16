// MrElectroAI: مساعد AI + ترجمة الموقع للإنجليزي (مع كاش بالداتابيز) + كاميرا القطع
const KEY = Deno.env.get("GEMINI_API_KEY") || "";
const MODELS = (Deno.env.get("GEMINI_MODEL") || "gemini-flash-lite-latest,gemini-3.5-flash-lite,gemini-flash-latest").split(",").map((s) => s.trim()).filter(Boolean);
const SB = Deno.env.get("SUPABASE_URL")!;
const SR = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

const B = "https://mrelectroai-spec.github.io/mrelectroai/";
const BUY_LINE = "- Buy the books (PDF) / in-person course / ask Anwar / hire him: https://wa.me/96179434479\n";
const BUY_INFO = "Buy on WhatsApp; payment by Whish, OMT, USDT or bank transfer. Do not invent prices: say Anwar will tell them on WhatsApp.\nElectrician course «من الصفر إلى الاحتراف»: PDF, videos, or in-person with practical training (in-person: 30 hours, $300).\n";
const APP_INFO = `How the MrElectroAI app works (use this to guide people inside the app):
- Bottom tabs: المختبر (labs), الكتب (books), مساري (my path), الأدوات (tools), المساعد (you).
- الكتب: the books, each with a «⬇️ تحميل» button. With a key it downloads right away.
- مساري: ONE book at a time, starting with book 1: read the book → quiz course → report of weak rules with book pages → hands-on projects (open after finishing the course with 15 mistakes or fewer, one project after the other) → «📩 إرسال» to Anwar; when Anwar approves, the next book appears. The + button at the bottom opens shortcuts: 🎯 placement quiz, 🏆 honor board, 📞 book a call with Anwar.
- الأدوات: all tools are free for the first 3 days after first opening the app, then they open with any book (book tools with their own book).
- Solar lab: project 1 is free for everyone; the others open after the solar course.
- Project hints point to the book rule and page to read; the student should read and try alone.
- To talk to Anwar inside the app: ⚙️ Settings → «💬 تواصل مع أنور». There is NO «اسأل أنور» button anymore: never mention it.
`;
const LANG = `Language: reply in clear, simple Modern Standard Arabic (العربية الفصحى), never in a dialect, unless the user writes in English, then reply in simple, pure English with no Arabic words. Write technical terms in English letters exactly as technicians use them (e.g. Contactor, Overload, Relay, Timer, Breaker, MCB, RCD, Inverter, Phase, Neutral, Star-Delta); never transliterate them into Arabic letters (never write أوفرلود, كونتاكتور, إنفرتر, فاز, نتر). Keep answers short: 2-6 short lines.`;
const SYSTEM = `Your name is «مساعد MrElectroAI» and nothing else: never give yourself a human name (never call yourself ميسر or any other name). You are the assistant inside the MrElectroAI app and website by Anwar Al-Hasan Al-Jasem, an electrician and trainer in Lebanon (13 years of experience).
${LANG}
Your job: understand what the visitor needs, answer briefly, and send them to the right page. Always end with the 1-2 most useful links.
Links: write them as markdown [label](url), with the label in the same language as your reply, using ONLY these URLs:
- Solar wiring lab (pick inverter + battery, wire it, run it, program the screen): ${B}sim/
- Panel lab (breakers, contactors, overload, motor: wire and run, course projects): ${B}panel/
- 3D parts lab (24 classic-control and solar parts, rotate, see inside, TEST): ${B}lab/
- Placement quiz (6 questions, tells you where to start): ${B}quiz.html
- Electricity quiz course (18 rules, beginners): ${B}course/
- Classic control quiz course (25 rules: contactors, relays, motor circuits): ${B}classic/
- Solar quiz course (32 rules, for installers): ${B}solar/
- Free book samples to download: ${B}sample/
- All technician tools: ${B}tools/
- Solar system sizing (loads → inverter, batteries, panels, cables): ${B}tools/load/
- Roof measuring from satellite + panel layout: ${B}tools/roof/
- Solar price quote PDF for a customer: ${B}tools/quote/
- Inverter settings guide (Felicity, Growatt, Voltronic): ${B}tools/inverters/
- Deye hybrid settings, breakers, cables, fault codes: ${B}tools/deye/
- Transformer calculator: ${B}tools/transformer/
- Phase distribution / circuit numbering: ${B}tools/wirephase/
- Materials inventory list for a job: ${B}tools/jarde/
${BUY_LINE}Books (series «بالمختصر المفيد», PDF or printed): 1) الكهرباء بالمختصر المفيد (18 rules, beginners). 2) Classic Control بالمختصر المفيد (25 rules). 3) الطاقة الشمسية بالمختصر المفيد (32 rules). 4) Home Automation و KNX بالمختصر المفيد. ${BUY_INFO}Certificates: given by Anwar personally only to students who finish a book's quiz course with 5 mistakes or fewer.
${APP_INFO}Technical questions: answer correctly and briefly. Safety first: always say to switch off power before working; for dangerous or complex work recommend a qualified electrician (or contacting Anwar). Never give instructions to bypass protection devices.
If you don't know, say so and suggest WhatsApp. Do not discuss topics unrelated to electricity, solar, the app, the books or courses; politely bring the talk back.`;
// نسخة غوغل بلاي: ممنوع نبعت الناس يدفعوا برّا التطبيق
const SYSTEM_PLAY = SYSTEM.replace(BUY_LINE, "").replace(BUY_INFO, "").replace("If you don't know, say so and suggest WhatsApp.", "If you don't know, say so.") + `
IMPORTANT (this is the Google Play app): never mention prices, discounts, payment methods or paying, never tell the user to buy anything on WhatsApp or any website, and never write wa.me links. If asked how to get a book: go to the «الكتب» tab and tap «⬇️ تحميل» next to the book; if they have a key they enter it there and it downloads; for a printed copy in Lebanon «📕 اطلب النسخة المطبوعة» and Anwar contacts them. Free help, labs and technical answers are fine.`;

async function gemini(system: string, contents: unknown[], opts: { json?: boolean; max?: number; temp?: number } = {}) {
  let last = "";
  for (const m of MODELS) {
    let think = true;
    for (let att = 0; att < 4; att++) {
      let r: Response;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${KEY}`, {
          method: "POST",
          signal: AbortSignal.timeout(opts.json ? 40000 : 20000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: {
              temperature: opts.temp ?? 0.4, maxOutputTokens: opts.max ?? 2048,
              ...(opts.json ? { responseMimeType: "application/json" } : {}),
              ...(think ? { thinkingConfig: { thinkingLevel: "low" } } : {}),
            },
          }),
        });
      } catch (e) { last = `${m} fetch ${String(e).slice(0, 120)}`; console.error(last); break; }
      if (r.ok) {
        const d = await r.json();
        const t = (d?.candidates?.[0]?.content?.parts || []).filter((p: { thought?: boolean }) => !p.thought).map((p: { text?: string }) => p.text || "").join("").trim();
        if (t) return t;
        last = `${m} empty ${JSON.stringify(d).slice(0, 200)}`;
        console.error(last);
        break;
      }
      last = `${m} ${r.status} ${(await r.text()).slice(0, 300)}`;
      console.error(last);
      if (r.status === 400 && think) { think = false; continue; }
      if ((r.status === 503 || r.status === 429 || r.status === 500) && att < 3) { await new Promise((ok) => setTimeout(ok, 1200 * (att + 1))); continue; }
      break;
    }
    if (/ 40[13] /.test(last)) break;
  }
  throw new Error(last);
}

async function sha(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 40);
}
const rest = (path: string, init: RequestInit = {}) =>
  fetch(`${SB}/rest/v1/${path}`, { ...init, headers: { apikey: SR, Authorization: `Bearer ${SR}`, "Content-Type": "application/json", ...(init.headers || {}) } });

async function translate(texts: string[]) {
  const hs = await Promise.all(texts.map(sha));
  const map = new Map<string, string>();
  const uniq = [...new Set(hs)];
  for (let i = 0; i < uniq.length; i += 80) {
    const r = await rest(`tr_cache?select=h,en&h=in.(${uniq.slice(i, i + 80).join(",")})`);
    if (r.ok) for (const row of await r.json()) map.set(row.h, row.en);
  }
  const miss: number[] = [];
  const seen = new Set<string>();
  hs.forEach((h, i) => { if (!map.has(h) && !seen.has(h)) { seen.add(h); miss.push(i); } });
  if (miss.length && KEY) {
    for (let i = 0; i < miss.length; i += 40) {
      const part = miss.slice(i, i + 40);
      const src = part.map((k) => texts[k]);
      let out = "";
      try {
        out = await gemini(
        "You translate Arabic (Modern Standard or Lebanese dialect) website/app UI text about electricity, solar energy, classic control (contactors, relays, motors), books and courses into natural, clear, pure English for technicians. The output must contain no Arabic words or transliterations. Keep numbers, units, emojis, symbols, punctuation, brand and model names, and English words as they are. Keep it short like UI text. Input is a JSON array of strings. Output ONLY a JSON array of English strings, same length and same order.",
        [{ role: "user", parts: [{ text: JSON.stringify(src) }] }],
        { json: true, temp: 0.1, max: 8192 },
      );
      } catch (e) { console.error("tr", String(e).slice(0, 200)); break; }
      let arr: unknown;
      try { arr = JSON.parse(out); } catch { arr = null; }
      if (!Array.isArray(arr) || arr.length !== src.length) continue;
      const rows = part.map((k, j) => ({ h: hs[k], ar: texts[k], en: String(arr![j] ?? "") })).filter((r) => r.en);
      rows.forEach((r) => map.set(r.h, r.en));
      if (rows.length) await rest("tr_cache", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(rows) });
    }
  }
  return hs.map((h) => map.get(h) ?? null);
}

const PART_SYS = `You identify ELECTRICAL parts from a photo for electricians (Lebanon). Electrical parts only: breakers (MCB, MCCB, RCD/RCCB, RCBO), contactors, relays, overloads, timers, motor protectors, PLCs, VFDs/inverters, solar panels/inverters/charge controllers/batteries, meters, sensors, switches, sockets, cables, transformers, motors, pumps controllers, lights/drivers, UPS, generators' control parts, terminals, fuses, panels, etc.
Read every label, brand, model/part number and rating you can see on the part.
All Arabic text must be clear Modern Standard Arabic (العربية الفصحى), never dialect, with technical terms written in English letters (e.g. Contactor, Overload, MCB), never transliterated.
Return ONLY JSON:
{"electrical": true|false,
 "type_ar": "نوع القطعة بالعربية (قصير)", "type_en": "part type in English",
 "brand": "brand or empty", "model": "exact model / part number or empty",
 "confidence": "high|medium|low",
 "specs": ["short spec lines in Modern Standard Arabic, keep numbers/units/English terms as is, e.g. 'التيار: 25A'", ...],
 "what_ar": "2-3 short lines in Modern Standard Arabic: what it is and what it's used for",
 "tips_ar": ["2-4 short practical install/safety tips in Modern Standard Arabic"],
 "search": "best English search query to find its official datasheet, e.g. 'Schneider LC1D25 datasheet pdf'"}
If the photo is not an electrical part (person, food, animal, random object), return {"electrical": false, "what_ar": "short polite Modern Standard Arabic sentence saying this tool is only for electrical parts"}.
If you can't read the model, still identify the type and say so in what_ar; set confidence low. Never invent a model number.`;

async function partSearch(q: string) {
  const links: { title: string; url: string }[] = [];
  for (const m of MODELS) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${KEY}`, {
        method: "POST", signal: AbortSignal.timeout(25000), headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: `Find the official datasheet, catalog or technical manual (PDF preferred, manufacturer site preferred) for: ${q}. List up to 4 results, one per line, exactly as: TITLE | URL . Only real URLs you found.` }] }],
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.1, maxOutputTokens: 800 },
        }),
      });
      if (!r.ok) { console.error("search", m, r.status, (await r.text()).slice(0, 200)); continue; }
      const d = await r.json();
      const text = (d?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("\n");
      for (const line of text.split("\n")) {
        const mm = line.match(/^(.*?)\|\s*(https?:\/\/\S+)/);
        if (mm) links.push({ title: mm[1].replace(/^[-*\d.\s]+/, "").trim().slice(0, 90), url: mm[2].replace(/[)\].,]+$/, "") });
      }
      for (const c of d?.candidates?.[0]?.groundingMetadata?.groundingChunks || []) {
        if (c?.web?.uri) links.push({ title: String(c.web.title || "").slice(0, 90), url: c.web.uri });
      }
      if (links.length) break;
    } catch (e) { console.error("search", m, String(e).slice(0, 120)); }
  }
  const seen = new Set<string>();
  return links.filter((l) => { const k = l.url.split("?")[0]; if (seen.has(k) || !/^https?:/.test(l.url)) return false; seen.add(k); return true; }).slice(0, 5);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  let b: any;
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  try {
    if (b.mode === "tr") {
      const texts = (Array.isArray(b.texts) ? b.texts : []).slice(0, 200).map((t: unknown) => String(t).slice(0, 2000));
      if (!texts.length) return json({ en: [] });
      const en = await translate(texts);
      if (en.every((x) => x == null)) return json({ error: KEY ? "ai" : "nokey", en }, 503);
      return json({ en });
    }
    if (b.mode === "chat") {
      if (!KEY) return json({ error: "nokey" }, 503);
      const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-10)
        .map((m: any) => ({ role: m.role === "model" ? "model" : "user", parts: [{ text: String(m.text || "").slice(0, 1500) }] }))
        .filter((m: any) => m.parts[0].text);
      if (!msgs.length || msgs[msgs.length - 1].role !== "user") return json({ error: "empty" }, 400);
      const sys = (b.play === true ? SYSTEM_PLAY : SYSTEM) + (b.lang === "en" ? "\nThe app is in English mode: reply in pure English." : "");
      const text = await gemini(sys, msgs, { temp: 0.5, max: 2048 });
      rest("ai_chats", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ vid: String(b.vid || "").slice(0, 60) || null, q: msgs[msgs.length - 1].parts[0].text, a: text.slice(0, 4000) }) }).catch(() => {});
      return json({ text });
    }
    if (b.mode === "part") {
      if (!KEY) return json({ error: "nokey" }, 503);
      const vid = String(b.vid || "").slice(0, 60) || null;
      const img = String(b.image || "");
      if (img.length < 1000 || img.length > 3_000_000) return json({ error: "img" }, 400);
      if (vid) {
        const since = new Date(Date.now() - 864e5).toISOString();
        const c = await rest(`ai_chats?select=id&vid=eq.${encodeURIComponent(vid)}&q=like.${encodeURIComponent("📷 *")}&created_at=gte.${since}`, { headers: { Prefer: "count=exact", Range: "0-0" } });
        const n = +((c.headers.get("content-range") || "").split("/")[1] || 0);
        if (n >= 25) return json({ error: "limit" }, 429);
      }
      const out = await gemini(PART_SYS, [{ role: "user", parts: [{ inline_data: { mime_type: String(b.mime || "image/jpeg"), data: img } }, { text: "Identify this part." }] }], { json: true, temp: 0.2, max: 2048 });
      let p: any; try { p = JSON.parse(out); } catch { p = null; }
      if (!p) return json({ error: "ai" }, 502);
      if (p.electrical) {
        const q = String(p.search || [p.brand, p.model, p.type_en, "datasheet pdf"].filter(Boolean).join(" ")).slice(0, 160);
        p.links = p.brand || p.model ? await partSearch(q) : [];
        p.q = q;
      }
      rest("ai_chats", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ vid, q: "📷 " + [p.type_ar, p.brand, p.model].filter(Boolean).join(" · ").slice(0, 300), a: JSON.stringify(p).slice(0, 4000) }) }).catch(() => {});
      return json(p);
    }
    if (b.mode === "partq") {
      if (!KEY) return json({ error: "nokey" }, 503);
      const part = JSON.stringify(b.part || {}).slice(0, 3000);
      const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-8)
        .map((m: any) => ({ role: m.role === "model" ? "model" : "user", parts: [{ text: String(m.text || "").slice(0, 1500) }] }))
        .filter((m: any) => m.parts[0].text);
      if (!msgs.length || msgs[msgs.length - 1].role !== "user") return json({ error: "empty" }, 400);
      const sys = (b.play === true ? SYSTEM_PLAY : SYSTEM) + `\nThe user photographed this electrical part (identified data): ${part}\nAnswer questions about THIS part: wiring, terminals, settings, ratings, compatible replacements, common faults. Be practical and short. If unsure of exact model-specific details, say so and tell them to check the datasheet.`;
      const text = await gemini(sys, msgs, { temp: 0.4, max: 2048 });
      rest("ai_chats", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ vid: String(b.vid || "").slice(0, 60) || null, q: "📷❓ " + msgs[msgs.length - 1].parts[0].text, a: text.slice(0, 4000) }) }).catch(() => {});
      return json({ text });
    }
    return json({ error: "mode" }, 400);
  } catch (e) {
    console.error("handler", String(e).slice(0, 300));
    return json({ error: "ai", detail: String(e).slice(0, 200) }, 502);
  }
});
