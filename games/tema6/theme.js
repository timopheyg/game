/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Код от сейфа» (Тема 6)
   ===================================================================== */
const ZONES = [
  { name: "Сейф «Оборот»", icon: "🔐",
    desc: "Первый сейф: как вводят ИС в оборот — уступка, лицензия, залог, вклад в уставный фонд.",
    boss: { name: "Охранник Лицензий", color: "#c9a227", body: 2,
      taunts: ["Договор зарегистрирован? Нет? Стой!", "Уступка или лицензия? Путаешь!", "Без оценки — ни шагу!"],
      hurt: ["Пропуск… действителен…", "Ладно, ладно, проходи!", "Ты знаешь все шесть шагов!"], defeat: "Сейф открыт. Ты знаешь, как пустить ИС в оборот." } },
  { name: "Хранилище «Закон»", icon: "🚨",
    desc: "Тут всё под сигнализацией: что нарушает патент, а что нет. И кто собирает роялти.",
    boss: { name: "Сигнализация «Статья 9»", color: "#ff4d4d", body: 0,
      taunts: ["ВИУ-ВИУ! Нарушение!", "Эксперимент или контрафакт?!", "Тревога! Тревога!"],
      hurt: ["Сигнал… отключается…", "Ложная тревога!", "Тишина…"], defeat: "Сигнализация отключена. Ты отличаешь нарушение от закона." } },
  { name: "Сейф бухгалтерии", icon: "🧾",
    desc: "Здесь хранится счёт 04. Чтобы открыть, нужно знать условия признания НМА и проводки.",
    boss: { name: "Главбух Дебет", color: "#6fb3ff", body: 1,
      taunts: ["Дебет с кредитом сведёшь?", "Сколько месяцев? Ну-ка!", "08-4 или 04? Решай быстро!"],
      hurt: ["Баланс… сошёлся!", "Проводка верная…", "Ох, аудит пройден!"], defeat: "Баланс сведён. Счёт 04 — твой." } },
  { name: "Склад активов", icon: "📦",
    desc: "Поступление, инвентаризация, амортизация, выбытие и налоги — всё в ящиках с кодовыми замками.",
    boss: { name: "Инспектор Амортизации", color: "#9b7bff", body: 3,
      taunts: ["Паушальный или роялти?", "Внереализационные доходы! Или нет?", "Инвентаризация! Срочно!"],
      hurt: ["Списано!", "Самортизирован…", "Выбываю…"], defeat: "Склад в идеальном порядке. Можешь идти к главному сейфу." } },
  { name: "Золотое хранилище", icon: "💰",
    desc: "Главный сейф: сколько стоит интеллектуальная собственность? Великий Оценщик спросит обо всём.",
    boss: { name: "Великий Оценщик", color: "#ffd166", body: 4,
      taunts: ["Затратный? Рыночный? Доходный?", "Ставка роялти от прибыли? Быстро!", "Твоя оценка — ноль!"],
      hurt: ["Переоценка!", "Ты дисконтировал меня!", "Капитализация… падает!"], defeat: "Золотое хранилище открыто! Ты — Мастер Сейфов!" } }
];

const TH = {
  id: "vaultCode.t6",
  items: {
    torch: { icon: "🩺", name: "Стетоскоп", desc: "Слушает замок и убирает 2 неверных варианта в вопросе с выбором.", used: "🩺 Щёлк-щёлк: 2 неверных варианта отпали" },
    hourglass: { icon: "⏲️", name: "Задержка тревоги", desc: "+15 секунд к таймеру.", used: "⏲️ Сигнализация задержана на 15 секунд" },
    amulet: { icon: "🧤", name: "Бархатные перчатки", desc: "Одна ошибка не поднимет тревогу — отмычка цела.", used: "🧤 Перчатки надеты", saved: "перчатки сберегли отмычку" },
    potion: { icon: "🗝️", name: "Запасная отмычка", desc: "+1 отмычка сверх нормы" }
  },
  t: {
    startIcon: "🔐", title: "Код от сейфа", token: "🗝️",
    intro: "Ты — мастер сейфов, которого пригласили проверить <b>5 хранилищ</b> нематериальных активов. Каждый верный ответ открывает цифру кода, ошибка ломает отмычку и включает тревогу. В конце хранилища — <b>хранитель</b>, которого нужно убедить.",
    saveFound: "Найдена незаконченная проверка", startBtn: "🔓 Начать проверку", newGame: "Новая проверка",
    life: "🗝️", lifeName: "Отмычки", coin: "💵", coinName: "Купюры",
    rules: [
      "<b>5 хранилищ</b> по 5 темам открываются по очереди. В хранилище — вопросы разных типов и хранитель в конце.",
      "<b>🗝️ Отмычки:</b> ошибка или конец времени — минус 1. Перед хранителем — снова 3. Отмычки кончились — тревога, хранилище можно пройти заново.",
      "<b>Хранитель</b> — набери нужное число верных ответов. Последний (Великий Оценщик) спрашивает по всем темам.",
      "<b>🛠️ Мастерская</b> между хранилищами: 🩺 стетоскоп, ⏲️ задержка тревоги, 🧤 перчатки, 🗝️ запасная отмычка.",
      "<b>События:</b> 🎲 ставка в казино (ответишь верно — ставка удваивается) и ✉️ анонимная записка (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока никто не вскрыл хранилища. Будь первым!",
    mapTitle: "🏦 План хранилищ", mapFinished: "Все сейфы открыты! Ты знаешь код от каждого.",
    enterZone: "🔓 К хранилищу", zoneWord: "Хранилище", goBtn: "Взяться за замок",
    shop: { btn: "🛠️ Мастерская", go: "🛠️ В мастерскую", icon: "🛠️", title: "Мастерская замков", greet: "Стетоскопы, перчатки, отмычки ручной работы. Всё легально — для проверки!" },
    mimic: { icon: "🎲", title: "Казино в подвале", text: "Крупье предлагает сыграть: поставь купюры на свой следующий ответ. Ответишь верно — ставка удваивается, ошибёшься — казино забирает её.", skip: "Не играть", win: "Казино платит!", lose: "Казино забрало ставку:" },
    scroll: { icon: "✉️", title: "Анонимная записка", lead: "Под дверью хранилища кто-то оставил записку:", btn: "Запомнил!", tag: "Записка" },
    boss: { word: "Хранитель", heal: "🗝️ Перед встречей с хранителем отмычек снова", appear: "Дверь хранилища открывается… Перед тобой хранитель!", goal: "открыть сейф", risk: "Ошибка стоит отмычки.",
      finalNote: "Великий Оценщик спрашивает по ВСЕМ темам!", fightBtn: "🔓 Подобрать код", tag: "🔐 Хранитель", hpLabel: "Замки хранителя", defeated: n => `${n} открывает сейф!` },
    fail: { icon: "🚨", title: "Сработала тревога!", text: z => `Отмычки закончились у хранилища «${z}».`, retry: "Попробовать снова" },
    ranks: ["Ученик слесаря", "Мастер замков", "Хранитель активов", "Легендарный Мастер Сейфов"],
    final: { icon: "💰", title: "Все сейфы открыты!" }
  },

  map() {
    const pts = [[95, 435], [265, 360], [95, 270], [265, 185], [180, 90]];
    const m = mapNodes({ pts, fill: "#2a2f36", fillDone: "#1f4030", fillLocked: "#15181c", stroke: "#d4af37", strokeLocked: "#3a3f46",
      label: "#f3efe0", labelLocked: "#7a7f86", star: "#ffd166", starOff: "#3a3f46", halo: "#0c0e11", labelAbove: i => i === 4,
      shape: (x, y, locked, done) => `<circle class="ring" cx="${x}" cy="${y}" r="34" fill="${locked ? "#15181c" : done ? "#1f4030" : "#2a2f36"}" stroke="${locked ? "#3a3f46" : "#d4af37"}" stroke-width="5"/>
        ${Array.from({ length: 12 }, (_, k) => `<line x1="${x}" y1="${y - 34}" x2="${x}" y2="${y - 28}" stroke="${locked ? "#3a3f46" : "#d4af37"}" stroke-width="2" transform="rotate(${k * 30} ${x} ${y})"/>`).join("")}`,
      path: (open, a, b) => `<path d="M${a[0]} ${a[1]} H${(a[0] + b[0]) / 2} V${b[1]} H${b[0]}" fill="none" stroke="${open ? "#d4af37" : "#2a2f36"}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M${a[0]} ${a[1]} H${(a[0] + b[0]) / 2} V${b[1]} H${b[0]}" fill="none" stroke="${open ? "#fff1b0" : "#1c2025"}" stroke-width="1.5" stroke-dasharray="4 6"/>` });
    const laser = (y, on) => `<line x1="0" y1="${y}" x2="360" y2="${y}" stroke="#ff2d2d" stroke-width="1.5" opacity="${on ? .5 : .12}" class="${on ? "lz" : ""}"/>`;
    return `<svg viewBox="0 0 360 520" role="img" aria-label="План хранилищ: 5 сейфов">
      <defs><pattern id="tiles" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#101317"/><path d="M30 0H0V30" fill="none" stroke="#1a1e24"/></pattern></defs>
      <rect width="360" height="520" rx="14" fill="url(#tiles)"/>
      <rect x="6" y="6" width="348" height="508" rx="10" fill="none" stroke="#3a3f46" stroke-width="3"/>
      ${[140, 230, 320, 400].map((y, i) => laser(y, i >= 3 - Math.min(3, S.unlocked) && !S.finished)).join("")}
      ${m.paths}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    code(z) { const c = ["4", "0", "8", "1", "2", "5", "9", "7", "3", "6"]; return Array.from({ length: 6 }, (_, k) => c[(z * 3 + k * 7) % 10]); },
    html(R) {
      const p = this.prog(R), n = Math.round(p * 6), code = this.code(R.zone);
      return `<svg viewBox="0 0 360 104" id="vStage">
        <rect width="360" height="104" fill="#101317"/>
        <circle cx="56" cy="52" r="44" fill="#2a2f36" stroke="#d4af37" stroke-width="4"/>
        <g id="vDial" style="transform:rotate(${n * 60}deg);transform-origin:56px 52px;transition:transform .8s cubic-bezier(.4,1.6,.5,1)">
          <circle cx="56" cy="52" r="30" fill="#3a404a" stroke="#1c2025" stroke-width="3"/>
          ${Array.from({ length: 10 }, (_, k) => `<text x="56" y="30" text-anchor="middle" font-size="8" fill="#d4af37" transform="rotate(${k * 36} 56 52)">${k}</text>`).join("")}
          <rect x="53" y="38" width="6" height="28" rx="3" fill="#d4af37"/></g>
        <path d="M56 4 l-5 -4 h10 z" fill="#ff4d4d"/>
        ${code.map((d, k) => `<g><rect x="${116 + k * 34}" y="24" width="28" height="38" rx="5" fill="#05070a" stroke="${k < n ? "#7ee081" : "#3a3f46"}" stroke-width="2"/>
          <text x="${130 + k * 34}" y="52" text-anchor="middle" font-size="22" font-family="monospace" font-weight="700" fill="${k < n ? "#7ee081" : "#3a3f46"}" data-d="${k}" data-v="${d}">${k < n ? d : "•"}</text></g>`).join("")}
        <circle cx="336" cy="82" r="8" fill="#3a1010" stroke="#5a2020" id="vLamp"/>
        <text x="116" y="84" font-size="11" fill="#9aa0a8" font-family="monospace">${R.phase === "boss" ? "ХРАНИТЕЛЬ НА МЕСТЕ" : "КОД: " + n + "/6"}</text></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("vStage"); if (!svg) return;
      if (kind === "bad") { const l = document.getElementById("vLamp"); if (l) { l.setAttribute("class", "alarm"); } svg.classList.remove("shakeV"); void svg.getBBox(); svg.classList.add("shakeV"); return; }
      const n = Math.round(this.prog(R) * 6);
      const d = document.getElementById("vDial"); if (d) d.style.transform = `rotate(${n * 60 + 360}deg)`;
      svg.querySelectorAll("[data-d]").forEach(t => { const k = +t.dataset.d; if (k < n && t.textContent === "•") { t.textContent = t.dataset.v; t.setAttribute("fill", "#7ee081"); t.setAttribute("class", "digitIn"); t.previousElementSibling.setAttribute("stroke", "#7ee081"); } });
    }
  }
};
