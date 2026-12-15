/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Космическая разведка» (Тема 5)
   ===================================================================== */
const ZONES = [
  { name: "Орбитальная база", icon: "🛰️",
    desc: "Инструктаж разведчика: что такое патентные исследования, зачем они нужны и по какому стандарту летаем.",
    boss: { name: "Адмирал Стандарт", color: "#7d8cff", body: 2,
      taunts: ["СТБ 1180-99 знаешь наизусть, кадет?", "Без задания на вылет не пущу!", "Устав есть устав!"],
      hurt: ["Неплохо, кадет!", "Устав… усвоен!", "Разрешаю взлёт!"], defeat: "Взлёт разрешён. Удачной разведки, пилот!" } },
  { name: "Пояс поиска", icon: "☄️",
    desc: "Миллионы патентных астероидов. Найди нужный: по теме, по имени, по номеру или по семейству.",
    boss: { name: "Пожиратель Индексов", color: "#ff7ab6", body: 3,
      taunts: ["Я съел все индексы МПК!", "Ищи-ищи, всё равно не найдёшь!", "Номер патента? Ам — и нет его!"],
      hurt: ["Ой, ты нашёл!", "Индексы… возвращаются!", "Я подавился рубрикой!"], defeat: "Ладно, держи свой поиск обратно…" } },
  { name: "Туманность уровня", icon: "🌌",
    desc: "Где здесь лучший аналог? Куда движется техника? Можно ли получить патент? Разберись в туманности.",
    boss: { name: "Туманный Аналог", color: "#9ad1d4", body: 1,
      taunts: ["Я лучший аналог… или нет?", "Тенденция? Какая тенденция?", "Ты меня не превзойдёшь!"],
      hurt: ["Туман рассеивается!", "Ты меня измерил!", "Мои показатели падают!"], defeat: "Ты видишь сквозь туман. Технический уровень — твой." } },
  { name: "Планета Чистоты", icon: "🪐",
    desc: "Здесь проверяют, не нарушает ли корабль чужие патенты. Одна чужая деталь — и вся продукция «грязная»!",
    boss: { name: "Таможенник Галактики", color: "#7ee081", body: 0,
      taunts: ["Патентная чистота? Предъяви!", "Одна чужая деталь — и вон с планеты!", "В какие страны экспортируем?"],
      hurt: ["Чисто… подозрительно чисто!", "Документы в порядке…", "Пропускаю!"], defeat: "Корабль патентно чист. Добро пожаловать на рынок!" } },
  { name: "Звезда Отчёта", icon: "🌟",
    desc: "Финальный рубеж: 5 шагов исследования, регламент, глубина поиска и отчёт. Командор спросит обо всём.",
    boss: { name: "Командор Регламент", color: "#ffb347", body: 4,
      taunts: ["Глубина поиска новизны? Быстро!", "Приложение Б — это что?!", "Где справка о выполнении регламента?"],
      hurt: ["Отчёт принят!", "Регламент соблюдён…", "Ты знаешь все приложения!"], defeat: "Миссия выполнена! Отчёт — в архив, пилот — в легенды!" } }
];

const TH = {
  id: "spaceScout.t5",
  items: {
    torch: { icon: "📡", name: "Сканер", desc: "Убирает 2 неверных варианта в вопросе с выбором.", used: "📡 Сканер отсеял 2 ложных сигнала" },
    hourglass: { icon: "🚀", name: "Форсаж", desc: "+15 секунд к таймеру.", used: "🚀 Форсаж: +15 секунд!" },
    amulet: { icon: "🌀", name: "Силовое поле", desc: "Поглощает одну ошибку — щит не теряется.", used: "🌀 Силовое поле включено", saved: "силовое поле поглотило удар" },
    potion: { icon: "🔩", name: "Ремонт корпуса", desc: "+1 щит сверх нормы" }
  },
  t: {
    startIcon: "🚀", title: "Космическая разведка", token: "🚀",
    intro: "Ты — пилот патентной разведки. Пролети через <b>5 секторов</b> патентной галактики: каждый верный ответ — найденный сигнал на радаре, каждая ошибка — удар астероида. В конце сектора тебя ждёт <b>космический страж</b>.",
    saveFound: "Найден бортовой журнал", startBtn: "🚀 На старт!", newGame: "Новая миссия",
    life: "💠", lifeName: "Щиты", coin: "💎", coinName: "Кристаллы",
    rules: [
      "<b>5 секторов</b> по 5 темам открываются по очереди. В секторе — вопросы разных типов и страж в конце.",
      "<b>💠 Щиты:</b> ошибка или конец времени — минус 1 щит. Перед стражем — подзарядка до 3. Щиты кончились — корабль возвращается на базу, сектор можно пройти заново.",
      "<b>Страж сектора</b> — набери нужное число верных ответов. Последний страж спрашивает по всем темам.",
      "<b>🛸 Космодок</b> между секторами: 📡 сканер, 🚀 форсаж, 🌀 силовое поле, 🔩 ремонт корпуса.",
      "<b>События:</b> 👽 пари с инопланетянином (ответишь верно — ставка удваивается) и 📻 радиограмма (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока никто не вернулся из разведки. Будь первым!",
    mapTitle: "🌌 Звёздная карта", mapFinished: "Все секторы разведаны! Галактика нанесена на карту.",
    enterZone: "🚀 В сектор", zoneWord: "Сектор", goBtn: "Прыжок",
    shop: { btn: "🛸 Космодок", go: "🛸 В космодок", icon: "🛸", title: "Космодок", greet: "Заправка, ремонт и апгрейды. Бип-буп, что желаете, пилот?" },
    mimic: { icon: "👽", title: "Инопланетянин предлагает пари", text: "Зелёный торговец спорит на кристаллы, что ты ошибёшься в следующем вопросе. Ответишь верно — получишь ставку вдвое, ошибёшься — она улетит к нему.", skip: "Не связываться", win: "Пришелец платит!", lose: "Пришелец забрал ставку:" },
    scroll: { icon: "📻", title: "Радиограмма с базы", lead: "Сквозь помехи пробивается сообщение:", btn: "Принято!", tag: "Радиограмма" },
    boss: { word: "Страж", heal: "🔋 Подзарядка перед боем: щиты восстановлены до", appear: "Радар воет… Из темноты выплывает страж сектора!", goal: "прорваться дальше", risk: "Ошибка стоит щита.",
      finalNote: "Командор спрашивает по ВСЕМ темам!", fightBtn: "🔫 В бой", tag: "👾 Страж", hpLabel: "Броня стража", defeated: n => `${n} повержен!` },
    fail: { icon: "☄️", title: "Корабль подбит", text: z => `Щиты закончились в секторе «${z}».`, retry: "Повторить вылет" },
    ranks: ["Кадет", "Пилот-разведчик", "Капитан флотилии", "Адмирал патентной галактики"],
    final: { icon: "🌟", title: "Миссия завершена!" }
  },

  map() {
    const pts = [[90, 435], [265, 365], [100, 265], [260, 180], [170, 85]];
    const m = mapNodes({ pts, fill: "#1b1f4a", fillDone: "#183d3a", fillLocked: "#0c0e22", stroke: "#7df9ff", strokeLocked: "#2c3160",
      label: "#e8f7ff", labelLocked: "#6b7299", star: "#ffe66d", starOff: "#2c3160", halo: "#05061a", labelAbove: i => i === 4,
      path: (open, a, b) => `<path d="M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2 + 40} ${(a[1] + b[1]) / 2 - 30} ${b[0]} ${b[1]}" fill="none" stroke="${open ? "#7df9ff" : "#2c3160"}" stroke-width="2.5" stroke-dasharray="${open ? "8 6" : "3 8"}" class="${open ? "route" : ""}"/>` });
    let stars = ""; let seed = 7; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let k = 0; k < 90; k++) stars += `<circle cx="${(r() * 360).toFixed(1)}" cy="${(r() * 520).toFixed(1)}" r="${(r() * 1.4 + .3).toFixed(2)}" fill="#fff" opacity="${(r() * .7 + .2).toFixed(2)}" ${k % 6 ? "" : 'class="tw"'}/>`;
    return `<svg viewBox="0 0 360 520" role="img" aria-label="Звёздная карта из 5 секторов">
      <defs><radialGradient id="neb1"><stop offset="0" stop-color="#7a3cff" stop-opacity=".45"/><stop offset="1" stop-color="#7a3cff" stop-opacity="0"/></radialGradient>
      <radialGradient id="neb2"><stop offset="0" stop-color="#00d1ff" stop-opacity=".3"/><stop offset="1" stop-color="#00d1ff" stop-opacity="0"/></radialGradient></defs>
      <rect width="360" height="520" rx="16" fill="#05061a"/><circle cx="90" cy="150" r="140" fill="url(#neb1)"/><circle cx="300" cy="420" r="150" fill="url(#neb2)"/>${stars}
      <circle cx="320" cy="60" r="18" fill="#ff9f6b"/><ellipse cx="320" cy="60" rx="30" ry="7" fill="none" stroke="#ffd3a8" stroke-width="2" transform="rotate(-20 320 60)"/>
      ${m.paths}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    html(R) {
      const p = this.prog(R), n = Math.round(p * 10);
      let seed = R.zone * 31 + 5; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      const blips = Array.from({ length: 10 }, (_, k) => { const a = r() * Math.PI * 2, d = 12 + r() * 30; return `<circle cx="${(60 + Math.cos(a) * d).toFixed(1)}" cy="${(52 + Math.sin(a) * d).toFixed(1)}" r="3" fill="#7df9ff" class="${k < n ? "blip" : ""}" opacity="${k < n ? 1 : 0}" data-b="${k}"/>`; }).join("");
      return `<svg viewBox="0 0 360 104" id="spStage">
        <rect width="360" height="104" fill="#05061a"/>
        ${Array.from({ length: 30 }, (_, k) => `<circle cx="${(k * 53) % 360}" cy="${(k * 37) % 104}" r=".9" fill="#fff" opacity=".5"/>`).join("")}
        <circle cx="60" cy="52" r="44" fill="#071a1f" stroke="#2bd1c4" stroke-width="2"/>
        <circle cx="60" cy="52" r="29" fill="none" stroke="#2bd1c4" stroke-opacity=".4"/><circle cx="60" cy="52" r="14" fill="none" stroke="#2bd1c4" stroke-opacity=".4"/>
        <line x1="16" y1="52" x2="104" y2="52" stroke="#2bd1c4" stroke-opacity=".3"/><line x1="60" y1="8" x2="60" y2="96" stroke="#2bd1c4" stroke-opacity=".3"/>
        <g class="sweep" style="transform-origin:60px 52px"><path d="M60 52 L60 8 A44 44 0 0 1 98 30 Z" fill="#2bd1c4" opacity=".28"/></g>
        ${blips}
        <text x="122" y="30" font-size="12" fill="#7df9ff" font-family="monospace">СИГНАЛОВ: <tspan id="spN">${n}</tspan>/10</text>
        <text x="122" y="48" font-size="11" fill="#9aa4d6" font-family="monospace">${R.phase === "boss" ? "⚠ КОНТАКТ СО СТРАЖЕМ" : "СКАНИРОВАНИЕ…"}</text>
        <g id="spShip" style="transform:translate(${150 + p * 160}px,74px);transition:transform 1s ease-out"><path d="M-14 -6 L12 0 L-14 6 L-8 0 Z" fill="#e8f7ff"/><path d="M-14 -3 L-22 0 L-14 3 Z" fill="#ff9f1c" class="flame"/></g>
        <line x1="140" y1="88" x2="350" y2="88" stroke="#2c3160" stroke-dasharray="3 5"/>
        <g id="spFx"></g></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("spStage"); if (!svg) return;
      const p = this.prog(R), n = Math.round(p * 10);
      const fx = document.getElementById("spFx"); const ship = document.getElementById("spShip");
      if (kind === "bad") { fx.innerHTML = `<g class="rock"><circle cx="0" cy="0" r="7" fill="#8a7a6a"/><circle cx="-2" cy="-2" r="2" fill="#6a5a4a"/></g>`;
        const sx = 150 + p * 160; fx.firstChild.style.setProperty("--tx", sx + "px"); if (ship) { ship.classList.remove("hit"); void ship.getBBox(); ship.classList.add("hit"); } }
      else { svg.querySelectorAll("[data-b]").forEach(c => { if (+c.dataset.b < n) { c.setAttribute("opacity", 1); c.setAttribute("class", "blip"); } });
        const t = document.getElementById("spN"); if (t) t.textContent = n; if (ship) ship.style.transform = `translate(${150 + p * 160}px,74px)`;
        if (kind === "hit") fx.innerHTML = `<line class="laser" x1="${160 + p * 160}" y1="74" x2="360" y2="74" stroke="#ff3bd4" stroke-width="3"/>`; }
    }
  }
};
