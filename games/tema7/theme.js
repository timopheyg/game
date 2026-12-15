/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Торговая флотилия» (Тема 7)
   ===================================================================== */
const ZONES = [
  { name: "Гавань Рынков", icon: "⚓",
    desc: "Порт приписки: мировые тенденции, рынок лицензий и главные цифры торговли технологиями.",
    boss: { name: "Адмирал ТНК", color: "#4a90d9", body: 2,
      taunts: ["Мои филиалы торгуют по трансфертным ценам!", "Две трети рынка — мои!", "Знания, услуги, оборудование — в каком порядке?"],
      hurt: ["Мой флот отступает!", "Акции тонут!", "Пробоина в балансе!"], defeat: "Попутного ветра, капитан. Рынок ты знаешь." } },
  { name: "Остров Уступки", icon: "🏝️",
    desc: "Здесь права меняют хозяев: уступка, передача, статьи ГК и инжиниринг.",
    boss: { name: "Нотариус-Краб", color: "#e8684a", body: 3,
      taunts: ["Щёлк! Без регистрации не отдам!", "Уступка или лицензия? Щёлк-щёлк!", "Покажи статью ГК!"],
      hurt: ["Клешни… разжимаются…", "Ладно, право твоё!", "Зарегистрировано, щёлк…"], defeat: "Право переходит к тебе с даты регистрации!" } },
  { name: "Лицензионный архипелаг", icon: "🗺️",
    desc: "Острова простых, исключительных, полных, открытых и принудительных лицензий. Не заблудись!",
    boss: { name: "Кракен Роялти", color: "#8e5bd6", body: 4,
      taunts: ["Восемь щупалец — восемь видов лицензий!", "Паушальный или роялти? Утоплю!", "Сублицензия без согласия? Ха!"],
      hurt: ["Щупальце отпустило!", "Буль-буль…", "Ты знаешь все виды!"], defeat: "Кракен уходит на дно. Архипелаг твой!" } },
  { name: "Порт Договоров", icon: "📜",
    desc: "Портовая канцелярия: 16 разделов лицензионного договора и регистрация в НЦИС.",
    boss: { name: "Капитан-Канцелярист", color: "#c9a227", body: 1,
      taunts: ["Раздел 13 — что там?", "Где регистрация, юнга?", "Мадридские знаки — к нам или в ВОИС?"],
      hurt: ["Печать поставлена!", "Договор… подписан!", "Все 16 разделов на месте…"], defeat: "Договор зарегистрирован. Можешь поднимать паруса!" } },
  { name: "Бухта Франшиз", icon: "🏪",
    desc: "Последний порт: франчайзинг и существенные условия. Здесь прячется Патентный Тролль — он спросит обо всём!",
    boss: { name: "Патентный Тролль", color: "#5f9e4f", body: 0,
      taunts: ["Плати за проход — у меня патент на воду!", "Подам иск на всё, что плывёт!", "Мои патенты низкого качества, зато их много!"],
      hurt: ["Мой иск отклонён!", "Ай, мои сомнительные патенты!", "Тролль тонет!"], defeat: "Тролль повержен! Морские пути свободны для честной торговли!" } }
];

const TH = {
  id: "tradeFleet.t7",
  items: {
    torch: { icon: "🔭", name: "Подзорная труба", desc: "Убирает 2 неверных варианта в вопросе с выбором.", used: "🔭 Вижу: 2 варианта — пустые острова!" },
    hourglass: { icon: "🌬️", name: "Попутный ветер", desc: "+15 секунд к таймеру.", used: "🌬️ Попутный ветер: +15 секунд!" },
    amulet: { icon: "🧭", name: "Компас", desc: "Одна ошибка не собьёт с курса — круг не теряется.", used: "🧭 Компас держит курс", saved: "компас удержал курс" },
    potion: { icon: "🛟", name: "Спасательный круг", desc: "+1 спасательный круг сверх нормы" }
  },
  t: {
    startIcon: "⛵", title: "Торговая флотилия", token: "⛵",
    intro: "Ты — капитан торговой флотилии. Пройди <b>5 портов</b> рынка интеллектуальной собственности: верные ответы наполняют паруса ветром, ошибки — пробоины. В каждом порту тебя ждёт <b>морской страж</b>, а в последней бухте — сам <b>Патентный Тролль</b>.",
    saveFound: "Найден судовой журнал", startBtn: "⛵ Поднять паруса", newGame: "Новое плавание",
    life: "🛟", lifeName: "Спасательные круги", coin: "🪙", coinName: "Дублоны",
    rules: [
      "<b>5 портов</b> по 5 темам открываются по очереди. В порту — вопросы разных типов и морской страж в конце.",
      "<b>🛟 Спасательные круги:</b> ошибка или конец времени — минус 1. Перед стражем — снова 3. Круги кончились — корабль на мели, порт можно пройти заново.",
      "<b>Морской страж</b> — набери нужное число верных ответов. Патентный Тролль в последней бухте спрашивает по всем темам.",
      "<b>🏴 Лавка шкипера</b> между портами: 🔭 подзорная труба, 🌬️ попутный ветер, 🧭 компас, 🛟 спасательный круг.",
      "<b>События:</b> 🦜 пари с попугаем (ответишь верно — ставка удваивается) и 🍾 послание в бутылке (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока никто не вернулся из плавания. Будь первым!",
    mapTitle: "🗺️ Морская карта", mapFinished: "Все порты пройдены! Тролль повержен, торговля процветает.",
    enterZone: "⛵ В порт", zoneWord: "Порт", goBtn: "Отдать швартовы",
    shop: { btn: "🏴 Лавка", go: "🏴 В лавку шкипера", icon: "🏴", title: "Лавка шкипера", greet: "Йо-хо! Трубы, компасы, круги — всё для честного торговца!" },
    mimic: { icon: "🦜", title: "Попугай предлагает пари", text: "Учёный попугай кричит: «Спор-р-рим, ошибёшься!» Поставь дублоны: ответишь верно — получишь ставку вдвое, ошибёшься — попугай унесёт её.", skip: "Не спорить с птицей", win: "Попугай платит!", lose: "Попугай унёс ставку:" },
    scroll: { icon: "🍾", title: "Послание в бутылке", lead: "Волна прибила бутылку с запиской:", btn: "Прочитано!", tag: "Бутылка" },
    boss: { word: "Страж", heal: "🛟 Перед боем команда чинит корабль: кругов снова", appear: "Туман сгущается… Из воды появляется морской страж!", goal: "пройти в порт", risk: "Ошибка стоит спасательного круга.",
      finalNote: "Патентный Тролль спрашивает по ВСЕМ темам!", fightBtn: "⚔️ На абордаж", tag: "🏴‍☠️ Страж", hpLabel: "Сила стража", defeated: n => `${n} повержен!` },
    fail: { icon: "🌊", title: "Корабль на мели", text: z => `Спасательные круги закончились у порта «${z}».`, retry: "Снова в плавание" },
    ranks: ["Юнга", "Боцман", "Капитан", "Адмирал свободной торговли"],
    final: { icon: "🏆", title: "Плавание завершено!" }
  },

  map() {
    const pts = [[100, 430], [258, 360], [122, 268], [255, 182], [175, 88]];
    const m = mapNodes({ pts, fill: "#e9d8a6", fillDone: "#b7d7a8", fillLocked: "#cbbd93", stroke: "#7a4e1d", strokeLocked: "#a89a72",
      label: "#3b2410", labelLocked: "#8a7a58", star: "#e0a800", starOff: "#b9a984", halo: "#f3e6c0", labelAbove: i => i === 4,
      path: (open, a, b) => `<path d="M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 50} ${b[0]} ${b[1]}" fill="none" stroke="${open ? "#a3301f" : "#a89a72"}" stroke-width="3" stroke-dasharray="${open ? "10 7" : "3 7"}" stroke-linecap="round"/>` });
    const wave = (x, y) => `<path d="M${x} ${y} q6 -6 12 0 t12 0" fill="none" stroke="#6aa7c4" stroke-width="2" class="wv"/>`;
    return `<svg viewBox="0 0 360 520" role="img" aria-label="Морская карта из 5 портов">
      <defs><radialGradient id="sea" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#f6ecc8"/><stop offset="1" stop-color="#d9c48f"/></radialGradient></defs>
      <rect width="360" height="520" rx="14" fill="url(#sea)"/>
      <rect x="8" y="8" width="344" height="504" rx="8" fill="none" stroke="#7a4e1d" stroke-width="2" stroke-dasharray="1 0"/>
      <rect x="14" y="14" width="332" height="492" rx="6" fill="none" stroke="#7a4e1d" stroke-opacity=".4"/>
      ${[[40, 200], [300, 260], [200, 470], [60, 330], [300, 440], [150, 150], [300, 110]].map(([x, y]) => wave(x, y)).join("")}
      <g transform="translate(305 470)" opacity=".7"><circle r="26" fill="none" stroke="#7a4e1d"/><path d="M0 -24 L5 0 L0 24 L-5 0 Z" fill="#7a4e1d"/><path d="M-24 0 L0 5 L24 0 L0 -5 Z" fill="#a3301f"/><text y="-30" text-anchor="middle" font-size="11" fill="#7a4e1d" font-weight="700">С</text></g>
      <text x="40" y="250" font-size="22" opacity=".55">🐙</text><text x="290" y="320" font-size="20" opacity=".55">🐋</text>
      ${m.paths}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    html(R) {
      const p = this.prog(R), x = 30 + p * 250;
      return `<svg viewBox="0 0 360 104" id="seaStage">
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd59e"/><stop offset="1" stop-color="#ffefd0"/></linearGradient></defs>
        <rect width="360" height="104" fill="url(#sky)"/>
        <circle cx="300" cy="26" r="14" fill="#ffb347" opacity=".8"/>
        <g transform="translate(316 46)"><rect x="0" y="10" width="34" height="20" fill="#7a4e1d"/><path d="M-2 10 L17 -4 L36 10 Z" fill="#a3301f"/><rect x="13" y="18" width="8" height="12" fill="#3b2410"/><text x="17" y="-8" text-anchor="middle" font-size="10" fill="#3b2410" font-weight="700">ПОРТ</text></g>
        <g id="seaShip" style="transform:translate(${x}px,52px);transition:transform 1.2s ease-in-out"><g class="bob">
          <path d="M-22 18 L22 18 L14 30 L-14 30 Z" fill="#7a4e1d"/><rect x="-1.5" y="-14" width="3" height="32" fill="#3b2410"/>
          <path d="M2 -12 Q${14 + p * 10} 0 2 14 Z" fill="#fffaf0" stroke="#3b2410" stroke-width="1"/><path d="M-2 -10 Q${-12 - p * 8} 2 -2 14 Z" fill="#fffaf0" stroke="#3b2410" stroke-width="1"/>
          <path d="M2 -14 l10 3 l-10 3 z" fill="#a3301f"/></g></g>
        <path class="waves" d="M-40 86 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V104 H-40 Z" fill="#3f8fb5"/>
        <path class="waves2" d="M-40 92 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V104 H-40 Z" fill="#2d6f91"/>
        <text x="10" y="20" font-size="12" fill="#3b2410" font-weight="700">${R.phase === "boss" ? "⚔ Страж преграждает путь" : "Ветер в парусах: " + Math.round(p * 100) + "%"}</text>
        <g id="seaFx"></g></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("seaStage"); if (!svg) return;
      const p = this.prog(R), ship = document.getElementById("seaShip"), fx = document.getElementById("seaFx");
      if (kind === "bad") { const x = 30 + p * 250; fx.innerHTML = `<g class="splash" style="transform:translate(${x}px,70px)"><path d="M-14 0 q-4 -18 4 -26 M0 0 q0 -22 0 -30 M14 0 q4 -18 -4 -26" stroke="#3f8fb5" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
        if (ship) { ship.classList.remove("rock"); void ship.getBBox(); ship.classList.add("rock"); } return; }
      if (ship) ship.style.transform = `translate(${30 + p * 250}px,52px)`;
      if (kind === "hit") fx.innerHTML = `<g class="boom"><circle cx="300" cy="60" r="10" fill="#ffdd55"/><circle cx="300" cy="60" r="18" fill="none" stroke="#ff8a00" stroke-width="3"/></g>`;
    }
  }
};
