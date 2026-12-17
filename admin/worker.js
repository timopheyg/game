/* =====================================================================
   ПОСРЕДНИК ДЛЯ РЕДАКТОРА ВОПРОСОВ (Cloudflare Worker)
   ---------------------------------------------------------------------
   Хранит пароль преподавателя и ключ доступа к GitHub в «секретах»
   Cloudflare — их не видно ни на сайте, ни в этом коде.
   Нужные настройки (Settings → Variables and Secrets):
     ADMIN_PASSWORD — пароль преподавателя (секрет)
     GITHUB_TOKEN   — ключ доступа GitHub с правом записи в репозиторий (секрет)
   Необязательные (если не заданы — берутся значения ниже):
     REPO, BRANCH, ALLOWED_ORIGIN
   ===================================================================== */
const DEFAULTS = { REPO: "timopheyg/game", BRANCH: "ccr-f3d4a15d-m8ykzb", ALLOWED_ORIGIN: "https://timopheyg.github.io" };
const GAMES = {
  tema1: "tema1/questions.json", tema3: "tema3/questions.json", tema5: "tema5/questions.json",
  tema6: "tema6/questions.json", tema67: "tema67/questions.json", tema7: "tema7/questions.json",
  tema9: "questions.json"
};
const TYPES = ["single", "tf", "order", "match", "fill", "error"];

const enc = new TextEncoder(), dec = new TextDecoder();
function b64encode(str) { const bytes = enc.encode(str); let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(bin); }
function b64decode(b64) { const bin = atob(b64.replace(/\s/g, "")); const bytes = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i); return dec.decode(bytes); }
async function sameSecret(a, b) { // сравнение без утечки по времени
  const [x, y] = await Promise.all([a, b].map(s => crypto.subtle.digest("SHA-256", enc.encode(String(s || "")))));
  const u = new Uint8Array(x), v = new Uint8Array(y); let d = 0; for (let i = 0; i < u.length; i++) d |= u[i] ^ v[i]; return d === 0;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const str = v => typeof v === "string" && v.trim() !== "";

/* Проверка банка вопросов: такой же формат, как в играх */
function checkBank(b) {
  if (!b || typeof b !== "object") return "Нет данных";
  if (!str(b.subject)) return "Нет названия предмета";
  if (!Array.isArray(b.topics) || b.topics.length !== 5) return "Должно быть ровно 5 тем";
  for (let i = 0; i < 5; i++) if (b.topics[i].id !== i + 1 || !str(b.topics[i].name)) return `Тема ${i + 1}: нет названия`;
  if (!Array.isArray(b.questions) || b.questions.length < 15) return "Слишком мало вопросов";
  const ids = new Set();
  for (const q of b.questions) {
    const who = `Вопрос ${q && q.id}`;
    if (!q || !str(q.id) || ids.has(q.id)) return `${who}: пустой или повторяющийся номер`;
    ids.add(q.id);
    if (!TYPES.includes(q.type)) return `${who}: неизвестный тип`;
    if (!(q.topic >= 1 && q.topic <= 5)) return `${who}: неверная тема`;
    if (![1, 2, 3].includes(q.diff)) return `${who}: неверная сложность`;
    if (!str(q.explain)) return `${who}: нет объяснения`;
    if (q.type !== "error" && !str(q.q)) return `${who}: нет текста вопроса`;
    if (q.type === "single" && !(Array.isArray(q.options) && q.options.length === 4 && q.options.every(str))) return `${who}: нужно 4 варианта`;
    if (q.type === "tf" && typeof q.answer !== "boolean") return `${who}: не указано «правда/миф»`;
    if (q.type === "order" && !(Array.isArray(q.items) && q.items.length >= 3 && q.items.every(str))) return `${who}: нужно минимум 3 пункта`;
    if (q.type === "match" && !(Array.isArray(q.pairs) && q.pairs.length >= 3 && q.pairs.every(p => Array.isArray(p) && p.length === 2 && p.every(str)))) return `${who}: нужно минимум 3 пары`;
    if (q.type === "fill" && !(q.q.includes("___") && Array.isArray(q.accept) && q.accept.length && q.accept.every(str))) return `${who}: нужен пропуск ___ и правильный ответ`;
    if (q.type === "error" && !(str(q.text) && /\{[^|{}]+\|[^|{}]+\}/.test(q.text))) return `${who}: не отмечено неверное слово`;
  }
  for (let t = 1; t <= 5; t++) if (b.questions.filter(q => q.topic === t).length < 3) return `В теме ${t} меньше 3 вопросов`;
  return "";
}

export default {
  async fetch(req, env) {
    const cfg = { ...DEFAULTS, ...Object.fromEntries(Object.keys(DEFAULTS).filter(k => env[k]).map(k => [k, env[k]])) };
    const cors = { "Access-Control-Allow-Origin": cfg.ALLOWED_ORIGIN, "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400", "Vary": "Origin" };
    const reply = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST") return reply({ ok: true, info: "Посредник редактора вопросов работает." });
    if (!env.ADMIN_PASSWORD || !env.GITHUB_TOKEN) return reply({ error: "Посредник не настроен: нет ADMIN_PASSWORD или GITHUB_TOKEN." }, 500);

    let body; try { body = await req.json(); } catch (e) { return reply({ error: "Неверный запрос" }, 400); }
    if (!(await sameSecret(body.password, env.ADMIN_PASSWORD))) { await sleep(1500); return reply({ error: "Неверный пароль" }, 401); }

    const action = new URL(req.url).pathname.replace(/\/+$/, "").split("/").pop();
    if (action === "login") return reply({ ok: true });

    const path = GAMES[body.game]; if (!path) return reply({ error: "Неизвестная игра" }, 400);
    const api = `https://api.github.com/repos/${cfg.REPO}/contents/${path}`;
    const headers = { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: "application/vnd.github+json", "User-Agent": "quiz-editor", "X-GitHub-Api-Version": "2022-11-28" };

    if (action === "load") {
      const r = await fetch(`${api}?ref=${encodeURIComponent(cfg.BRANCH)}`, { headers });
      if (!r.ok) return reply({ error: `GitHub ответил ${r.status} при чтении файла` }, 502);
      const f = await r.json();
      let content = f.content ? b64decode(f.content) : null;
      if (content === null) { const raw = await fetch(f.download_url); content = await raw.text(); } // файлы больше 1 МБ
      return reply({ ok: true, bank: JSON.parse(content), sha: f.sha });
    }

    if (action === "save") {
      const problem = checkBank(body.bank); if (problem) return reply({ error: problem }, 400);
      const text = JSON.stringify(body.bank, null, 1) + "\n";
      if (text.length > 2_000_000) return reply({ error: "Файл слишком большой" }, 400);
      const r = await fetch(api, { method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ message: `Редактор: обновлены вопросы (${body.game})`, content: b64encode(text), sha: body.sha, branch: cfg.BRANCH }) });
      if (r.status === 409 || r.status === 422) return reply({ error: "Файл уже изменили в другой вкладке или на другом устройстве. Обновите страницу редактора и внесите правку снова." }, 409);
      if (!r.ok) return reply({ error: `GitHub ответил ${r.status} при сохранении` }, 502);
      const f = await r.json();
      return reply({ ok: true, sha: f.content && f.content.sha });
    }
    return reply({ error: "Неизвестное действие" }, 404);
  }
};
