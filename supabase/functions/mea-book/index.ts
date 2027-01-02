// mea-book: بيعطي رابط تنزيل مؤقت لـ PDF الكتاب، بس للي معو مفتاح شغّال عهالتلفون وفيه PDF.
// كل نسخة بتنطبع عليها رقم المفتاح ورقم الشاري بأسفل كل صفحة (منحفظها مرة وحدة بـ stamped/).
// ما منعطي أبداً نسخة بلا رقم المفتاح. وimportAll بدو secret = BOOKS_KEY.
import { PDFDocument, rgb, StandardFonts, degrees } from "https://esm.sh/pdf-lib@1.17.1";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });
const BOOKS: Record<string, string> = { book: "electricity", book2: "classic-control", book3: "solar", book4: "home-automation-knx" };
const LANGS = ["ar", "en", "fr"];
const fileOf = (book: string, lang: string) => book + (lang && lang !== "ar" ? "_" + lang : "");
const ENC = "https://raw.githubusercontent.com/mrelectroai-spec/mrelectroai/main/enc/";

async function booksKey(url: string, H: Record<string, string>): Promise<string | null> {
  const k = await fetch(url + "/rest/v1/app_secrets?name=eq.BOOKS_KEY&select=value", { headers: H });
  if (!k.ok) return null;
  const row = (await k.json())[0];
  return row && row.value ? String(row.value) : null;
}

async function importBook(url: string, H: Record<string, string>, book: string): Promise<Uint8Array | null> {
  const value = await booksKey(url, H);
  if (!value) return null;
  const e = await fetch(ENC + book + ".bin", { cache: "no-store" });
  if (!e.ok) return null;
  const buf = new Uint8Array(await e.arrayBuffer());
  const raw = Uint8Array.from(value.match(/../g)!.map((h: string) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
  let pdf: Uint8Array;
  try { pdf = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, key, buf.slice(12))); } catch (_) { return null; }
  const up = await fetch(url + "/storage/v1/object/books/" + book + ".pdf", { method: "POST", headers: { ...H, "Content-Type": "application/pdf", "x-upsert": "true" }, body: pdf });
  if (!up.ok) return null;
  return pdf;
}

async function clearStamped(url: string, H: Record<string, string>) {
  const l = await fetch(url + "/storage/v1/object/list/books", { method: "POST", headers: { ...H, "Content-Type": "application/json" }, body: JSON.stringify({ prefix: "stamped/", limit: 1000 }) });
  const items = l.ok ? await l.json() : [];
  const p = (items || []).map((x: { name: string }) => "stamped/" + x.name);
  if (p.length) await fetch(url + "/storage/v1/object/books", { method: "DELETE", headers: { ...H, "Content-Type": "application/json" }, body: JSON.stringify({ prefixes: p }) });
  return p.length;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, srk = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const H = { apikey: srk, Authorization: "Bearer " + srk };
    const { code, device, book, importAll, replace, lang, secret } = await req.json();
    const lg = LANGS.includes(lang) ? lang : "ar";
    const fb = fileOf(book, lg);
    if (importAll) {
      const want = await booksKey(url, H);
      if (!want || secret !== want) return json({ ok: false, msg: "ممنوع" }, 403);
      const out: Record<string, unknown> = {};
      // replace: من باتش النسخ الجديدة (بس إذا مفتاح BOOKS_KEY موجود، وبينمحى بعدها)
      for (const b of Object.keys(BOOKS).flatMap((x) => LANGS.map((l) => fileOf(x, l)))) {
        if (!replace) {
          const has = await fetch(url + "/storage/v1/object/info/books/" + b + ".pdf", { headers: H });
          if (has.ok) { out[b] = "exists"; continue; }
        }
        const p = await importBook(url, H, b);
        out[b] = p ? p.length : "failed";
      }
      if (replace) out.stamped_cleared = await clearStamped(url, H);
      return json({ ok: true, out });
    }
    if (!BOOKS[book]) return json({ ok: false, msg: "كتاب غلط" }, 400);
    const c = String(code || "").trim().toUpperCase();
    const q = await fetch(url + "/rest/v1/licenses?select=code,phone,tools,expires,active,device,device2,laptop_ok,pdf&code=eq." + encodeURIComponent(c), { headers: H });
    const L = (await q.json())[0];
    if (!L) return json({ ok: false, msg: "المفتاح غلط" }, 403);
    if (!L.active) return json({ ok: false, msg: "المفتاح موقوف" }, 403);
    if (L.expires && L.expires < new Date().toISOString().slice(0, 10)) return json({ ok: false, msg: "المفتاح خلص" }, 403);
    const tools = String(L.tools || "").split(",").map((x: string) => x.trim());
    if (!tools.includes(book)) return json({ ok: false, msg: "المفتاح ما بيشمل هالكتاب" }, 403);
    if (!L.pdf) return json({ ok: false, msg: "هالمفتاح بلا PDF. احكي أنور" }, 403);
    // خانة التلفون أو خانة اللابتوب، ونفس رقم التثبيت
    const id = (x: unknown) => String(x || "").split(":")[1] || "";
    const mine = (s: unknown) => !!s && (s === device || (id(s) !== "" && id(s) === id(device)));
    if (!mine(L.device) && !(L.laptop_ok && mine(L.device2))) return json({ ok: false, msg: "المفتاح مفعّل على تلفون تاني" }, 403);

    const stampedPath = `stamped/${c}-${fb}.pdf`;
    const exists = await fetch(url + "/storage/v1/object/info/books/" + stampedPath, { headers: H });
    if (!exists.ok) {
      const src = await fetch(url + "/storage/v1/object/books/" + fb + ".pdf", { headers: H });
      const bytes = src.ok ? new Uint8Array(await src.arrayBuffer()) : await importBook(url, H, fb);
      if (!bytes) return json({ ok: false, msg: "ملف الكتاب لسّا ما انرفع. احكي أنور" }, 404);
      const NO = "ما قدرنا نجهّز نسختك هلق. جرّب كمان شوي، وإذا ما مشي الحال احكي أنور";
      try {
        const doc = await PDFDocument.load(bytes, { updateMetadata: false });
        const font = await doc.embedFont(StandardFonts.Helvetica);
        const tag = `MrElectroAI - licensed copy ${c}${L.phone ? " - " + String(L.phone).replace(/[^\d+ ]/g, "") : ""} - not for sharing`;
        for (const p of doc.getPages()) {
          const { width } = p.getSize();
          const size = Math.max(6, Math.min(8, width / 80));
          const w = font.widthOfTextAtSize(tag, size);
          p.drawText(tag, { x: (width - w) / 2, y: 6, size, font, color: rgb(0.45, 0.45, 0.45), opacity: 0.7 });
          p.drawText(c, { x: width - 14, y: 120, size: 7, font, color: rgb(0.6, 0.6, 0.6), opacity: 0.45, rotate: degrees(90) });
        }
        doc.setTitle(`${BOOKS[book]} - ${c}`);
        const out = await doc.save({ useObjectStreams: true });
        const up = await fetch(url + "/storage/v1/object/books/" + stampedPath, { method: "POST", headers: { ...H, "Content-Type": "application/pdf", "x-upsert": "true" }, body: out });
        if (!up.ok) return json({ ok: false, msg: NO }, 503);
      } catch (_) {
        return json({ ok: false, msg: NO }, 503);
      }
    }
    const s = await fetch(url + "/storage/v1/object/sign/books/" + stampedPath, { method: "POST", headers: { ...H, "Content-Type": "application/json" }, body: JSON.stringify({ expiresIn: 600 }) });
    const sj = await s.json();
    if (!sj.signedURL) return json({ ok: false, msg: "ما قدرنا نجهّز الرابط" }, 500);
    const name = `MrElectroAI-${BOOKS[book]}${lg === "ar" ? "" : "-" + lg}.pdf`;
    return json({ ok: true, url: url + "/storage/v1" + sj.signedURL + "&download=" + encodeURIComponent(name) });
  } catch (e) {
    return json({ ok: false, msg: String(e) }, 500);
  }
});
