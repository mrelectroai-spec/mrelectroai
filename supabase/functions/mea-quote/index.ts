// MrElectroAI: عرض سعر بالـAI — نص أو فويس ← أصناف (اسم، تفاصيل، عدد، سعر)
const KEY = Deno.env.get("GEMINI_API_KEY") || "";
const MODELS = ["gemini-flash-lite-latest", "gemini-flash-latest", "gemini-3.5-flash-lite"];
const SB = Deno.env.get("SUPABASE_URL")!;
const SR = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const rest = (path: string, init: RequestInit = {}) =>
  fetch(`${SB}/rest/v1/${path}`, { ...init, headers: { apikey: SR, Authorization: `Bearer ${SR}`, "Content-Type": "application/json", ...(init.headers || {}) } });

const SYS = `You turn an electrician's notes into price-quotation line items. The notes are typed or spoken (audio), in Lebanese Arabic, Syrian Arabic, English, or mixed (e.g. "كونتاكتور 25 أمبير شنايدر بـ12 دولار، 12 لمبة ليد كل وحدة بدولارين ونص، تركيب 60").
Return ONLY JSON: {"items":[{"title":"...","spec":"...","qty":number,"price":number|null}],"heard":"short transcript of what you understood"}
Rules:
- title: short item name as an electrician writes it. Keep technical/brand words in English letters (Contactor, MCB, RCD, Schuko, LED, Schneider...) and the rest in Arabic as said. Fix obvious typos.
- spec: rating/size/brand/model details if said (e.g. "25A · Schneider", "2×1 mm² مبروم", "8 module"), else "". Never repeat the same word in both title and spec (brand goes in spec only).
- qty: number of units, default 1. Words like "دزينة"=12, "تنعش"=12, "عشرين"=20.
- price: UNIT price in USD. Numbers can be words ("دولارين ونص"=2.5, "ميّة"=100). If the user gives a total for several units ("12 لمبة بـ30 دولار كلهن", "المجموع/بالجملة"), divide by qty. A number written with "$", "دولار", "USD" or "بـ" is MONEY: it is never a quantity and never a spec (never turn "$500" into "500W"). When qty > 1 and one money amount is given without words like "كل وحدة/الوحدة/each" or "كلهن/المجموع/total", decide if it is the unit price or the total by checking which unit price is realistic in Lebanon: solar panel $60–150 each, hybrid inverter $400–2000, lithium battery $400–2000, LED lamp $1–10, breaker $3–40.
Examples: "5 ألواح لونجي $500" → qty 5, price 100 (500 is the total; $500 per panel is unrealistic). "6 ألواح جينكو 125$" → qty 6, price 125 (125 is a realistic panel price; 20.8 is not). "12 لمبة $30" → qty 12, price 2.5. "انفرتر Deye 6kW 950$" → qty 1, price 950, spec "Deye 6kW". If no price is said, null. Never invent prices or items.
- Labor/installation/transport/service are items too (e.g. "تركيب ويد عاملة").
- One item per distinct product. Keep the order the user said them.
- Understand the MEANING like a human assistant, not word by word: spoken notes are messy. Ignore filler ("يعني", "شو اسمو", "أوكي", "خلينا نشوف"), greetings and side talk. Apply self-corrections: the last thing said wins ("10 لمبات… لا لا خليهن 12" → qty 12; "بـ5… لأ بـ6 دولار" → 6; "شيل الكونتاكتور" → remove it). Merge repeats of the same item. Fix mis-heard technical words to the real term (e.g. "ديجنتير/دجنتير" → MCB breaker, "كونتكتر" → Contactor, "انفرتور" → Inverter, "بطارية ليثيوم" → Lithium battery).
- If nothing usable, return {"items":[],"heard":"..."}.`;

const TR_SYS = `You translate short texts from an electrician's price quotation (Lebanese/Syrian Arabic, sometimes mixed with English) into clear, professional English for a client quotation.
Keep brand names, model numbers, units, numbers and English words as they are. Personal names: transliterate to Latin letters (e.g. "جوليا مشترك" → "Julia Moushtarak"). Item names: use the standard English technical term (e.g. "كونتاكتور" → "Contactor", "ريليه حراري" → "Thermal overload relay", "كابل مبروم" → "Twisted cable", "تركيب ويد عاملة" → "Installation & labor", "لوح شمسي" → "Solar panel").
Input: JSON array of strings. Output ONLY a JSON array of English strings, same length and order.`;

// للفويس منبلّش بالموديل الأقوى ليفهم الحكي منيح
const AUDIO_MODELS = ["gemini-flash-latest", "gemini-3.5-flash-lite", "gemini-flash-lite-latest"];
async function gemini(parts: unknown[], sys = SYS, models = MODELS) {
  let last = "";
  for (const m of models) {
    for (let att = 0; att < 2; att++) {
      let r: Response;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${KEY}`, {
          method: "POST", signal: AbortSignal.timeout(25000), headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: [{ role: "user", parts }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 4096, responseMimeType: "application/json" } }),
        });
      } catch (e) { last = `${m} fetch ${String(e).slice(0, 120)}`; break; }
      if (r.ok) {
        const d = await r.json();
        const t = (d?.candidates?.[0]?.content?.parts || []).filter((p: { thought?: boolean }) => !p.thought).map((p: { text?: string }) => p.text || "").join("").trim();
        if (t) return t;
        last = `${m} empty`; break;
      }
      last = `${m} ${r.status} ${(await r.text()).slice(0, 300)}`;
      console.error(last);
      if (r.status === 500 && att < 1) { await new Promise((ok) => setTimeout(ok, 800)); continue; }
      break;
    }
  }
  throw new Error(last);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!KEY) return json({ error: "nokey" }, 503);
  let b: any;
  try { b = await req.json(); } catch { return json({ error: "bad json" }, 400); }
  try {
    const vid = String(b.vid || "").slice(0, 60) || null;
    if (vid) {
      const since = new Date(Date.now() - 864e5).toISOString();
      const c = await rest(`ai_chats?select=id&vid=eq.${encodeURIComponent(vid)}&q=like.${encodeURIComponent("🧾 *")}&created_at=gte.${since}`, { headers: { Prefer: "count=exact", Range: "0-0" } });
      const n = +((c.headers.get("content-range") || "").split("/")[1] || 0);
      if (n >= 80) return json({ error: "limit" }, 429);
    }
    if (b.mode === "up") {
      const pdf = String(b.pdf || "");
      if (pdf.length < 1000 || pdf.length > 8_000_000) return json({ error: "big" }, 400);
      const bin = Uint8Array.from(atob(pdf), (c) => c.charCodeAt(0));
      if (String.fromCharCode(...bin.slice(0, 4)) !== "%PDF") return json({ error: "pdf" }, 400);
      const nm = String(b.name || "Quotation.pdf").replace(/[\\/:*?"<>|#%]/g, "").slice(0, 120) || "Quotation.pdf";
      const d = new Date(), key = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomUUID().slice(0, 12)}/${nm}`;
      const path = key.split("/").map(encodeURIComponent).join("/");
      const r = await fetch(`${SB}/storage/v1/object/quotes/${path}`, { method: "POST", headers: { apikey: SR, Authorization: `Bearer ${SR}`, "Content-Type": "application/pdf", "x-upsert": "false" }, body: bin });
      if (!r.ok) { console.error("up", r.status, (await r.text()).slice(0, 200)); return json({ error: "up" }, 502); }
      rest("ai_chats", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ vid, q: "🧾 [pdf] " + nm, a: key }) }).catch(() => {});
      return json({ url: `${SB}/storage/v1/object/public/quotes/${path}` });
    }
    if (b.mode === "tr") {
      const texts = (Array.isArray(b.texts) ? b.texts : []).slice(0, 120).map((t: unknown) => String(t).slice(0, 500));
      if (!texts.length) return json({ en: [] });
      const out = await gemini([{ text: JSON.stringify(texts) }], TR_SYS);
      let arr: any; try { arr = JSON.parse(out); } catch { arr = null; }
      if (!Array.isArray(arr) || arr.length !== texts.length) return json({ error: "ai" }, 502);
      return json({ en: arr.map((x: unknown) => String(x ?? "").slice(0, 300)) });
    }
    const parts: unknown[] = [];
    const text = String(b.text || "").slice(0, 4000).trim();
    const audio = String(b.audio || "");
    if (audio) {
      if (audio.length > 8_000_000) return json({ error: "big" }, 400);
      parts.push({ inline_data: { mime_type: String(b.mime || "audio/webm").split(";")[0], data: audio } });
      parts.push({ text: "This is an electrician's voice note (Lebanese/Syrian Arabic, maybe mixed with English). Listen to all of it carefully, understand what he means, apply his corrections, then extract the final quotation items. Put a clean short Arabic summary of what he said in \"heard\"." });
    } else if (text) {
      parts.push({ text });
    } else return json({ error: "empty" }, 400);
    const out = await gemini(parts, SYS, audio ? AUDIO_MODELS : MODELS);
    let p: any; try { p = JSON.parse(out); } catch { p = null; }
    if (!p || !Array.isArray(p.items)) return json({ error: "ai" }, 502);
    const items = p.items.slice(0, 60).map((x: any) => ({
      title: String(x.title || "").slice(0, 80), spec: String(x.spec || "").slice(0, 100),
      qty: Math.max(0, +x.qty || 1), price: x.price == null || x.price === "" || isNaN(+x.price) ? null : Math.max(0, +x.price),
    })).filter((x: any) => x.title);
    // الـAI أحياناً بيحوّل السعر لواط ($500 → 500W): منشيل أي واط ما انذكر بالنص
    if (text) for (const x of items) x.spec = x.spec.replace(/\s*·?\s*(\d+(?:\.\d+)?)\s*W\b\s*·?/gi, (m: string, n: string) => new RegExp(n + "\\s*(W|واط|وات)", "i").test(text) ? m : " ").replace(/\s+/g, " ").replace(/^\s*·\s*|\s*·\s*$/g, "").trim();
    rest("ai_chats", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ vid, q: "🧾 " + (audio ? "[voice] " : "") + (text || p.heard || "").slice(0, 500), a: JSON.stringify(items).slice(0, 4000) }) }).catch(() => {});
    return json({ items, heard: String(p.heard || "").slice(0, 600) });
  } catch (e) {
    console.error("handler", String(e).slice(0, 300));
    return json({ error: "ai" }, 502);
  }
});
