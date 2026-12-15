/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Фабрика изобретений» (Тема 3)
   ===================================================================== */
const ZONES = [
  { name: "Цех основ", icon: "📐",
    desc: "Проходная фабрики: что такое промышленная собственность, Парижская конвенция и три главных принципа.",
    boss: { name: "Мастер Бюрократ", color: "#f4c430", body: 2,
      taunts: ["Пропуск есть? А регистрация?", "Территориальность! Срочность! Ничего не знаешь!", "Без конвенции на фабрику не пущу!"],
      hurt: ["Печать… поставлена!", "Ладно, принцип усвоен…", "Пропуск… одобрен…"], defeat: "Проходи. Основы ты знаешь лучше меня." } },
  { name: "Патентный цех", icon: "⚙️",
    desc: "Здесь собирают изобретения, полезные модели и промышленные образцы. Критерии и сроки — по ГОСТу!",
    boss: { name: "Робот-Экспертиза", color: "#7fb3d5", body: 0,
      taunts: ["НОВИЗНА: НЕ ОБНАРУЖЕНА!", "ИЗОБРЕТАТЕЛЬСКИЙ УРОВЕНЬ: НИЗКИЙ!", "ЗАЯВКА ОТКЛОНЕНА… ПОЧТИ."],
      hurt: ["ОШИБКА… СИСТЕМЫ…", "ПАТЕНТ… ВЫДАН…", "ПЕРЕЗАГРУЗКА…"], defeat: "ЗАЯВКА ОДОБРЕНА. ВЫ ПАТЕНТОСПОСОБНЫ." } },
  { name: "Секретная лаборатория", icon: "🔬",
    desc: "Сорта, топологии микросхем, рацпредложения и строго охраняемые ноу-хау.",
    boss: { name: "Агент Коммерческой Тайны", color: "#5b6b7a", body: 1,
      taunts: ["Это совершенно секретно…", "Гриф видишь? Не подходи!", "Ноу-хау без режима? Смешно!"],
      hurt: ["Утечка информации!", "Мой гриф… сорван!", "Ты раскрыл тайну!"], defeat: "Ладно. Тебе можно доверить любую тайну." } },
  { name: "Упаковочный цех", icon: "🏷️",
    desc: "Товарные знаки, географические указания и фирменные наименования — то, что клеят на коробку.",
    boss: { name: "Контрафактор", color: "#e07a5f", body: 3,
      taunts: ["«Адидос» — почти как оригинал!", "Кто заметит сходство до степени смешения?", "Наклею чужой знак — и в продажу!"],
      hurt: ["Меня разоблачили!", "Конфискация!", "Мои подделки…"], defeat: "Всё, всё, ухожу с рынка!" } },
  { name: "Отдел техконтроля", icon: "🏭",
    desc: "Финальная проверка: кто автор, кто правообладатель, где свободное использование. Главный Контролёр спросит обо всём.",
    boss: { name: "Главный Контролёр ОТК", color: "#ff9f1c", body: 4,
      taunts: ["Брак не пропущу!", "Вся продукция — на проверку!", "Объём охраны? Формула? Докажи!"],
      hurt: ["Партия… принята!", "Ни одного брака?!", "Штамп ОТК… твой!"], defeat: "Знак качества присвоен! Ты — Главный Изобретатель!" } }
];

const TH = {
  id: "inventionFactory.t3",
  items: {
    torch: { icon: "🧲", name: "Магнит брака", desc: "Вытягивает 2 неверных варианта в вопросе с выбором.", used: "🧲 Магнит убрал 2 бракованных варианта" },
    hourglass: { icon: "⏱️", name: "Сверхурочные", desc: "+15 секунд к таймеру.", used: "⏱️ +15 секунд сверхурочно!" },
    amulet: { icon: "🦺", name: "Каска", desc: "Защищает от одной ошибки — ремкомплект не тратится.", used: "🦺 Каска надета", saved: "каска спасла" },
    potion: { icon: "🔧", name: "Ремкомплект", desc: "+1 ремкомплект сверх нормы" }
  },
  t: {
    startIcon: "🏭", title: "Фабрика изобретений", token: "🤖",
    intro: "Ты — новый инженер на Фабрике изобретений. Пройди <b>5 цехов</b>, отвечая на вопросы: каждый верный ответ — новая деталь на конвейере, каждая ошибка — брак. В конце цеха — проверка у <b>Начальника цеха</b>.",
    saveFound: "Найдена смена", startBtn: "▶ Начать смену", newGame: "Новая смена",
    life: "🔧", lifeName: "Ремкомплекты", coin: "💰", coinName: "Премия",
    rules: [
      "<b>5 цехов</b> по 5 темам открываются по очереди. В цехе — вопросы разных типов и начальник цеха в конце.",
      "<b>🔧 Ремкомплекты:</b> ошибка или конец времени — минус 1. Перед начальником цеха — пополнение до 3. Кончились — конвейер встал, цех можно пройти заново.",
      "<b>Начальник цеха</b> — набери нужное число верных ответов. Последний (ОТК) спрашивает по всем темам.",
      "<b>🏪 Склад снабжения</b> между цехами: 🧲 магнит брака, ⏱️ сверхурочные, 🦺 каска, 🔧 ремкомплект.",
      "<b>События:</b> 🎰 рационализатор с пари (ответишь верно — ставка удваивается) и 📋 памятка инженера (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока никто не отработал смену. Будь первым!",
    mapTitle: "🏭 План фабрики", mapFinished: "Все цеха пройдены! Изобретение собрано и запатентовано.",
    enterZone: "▶ В цех", zoneWord: "Цех", goBtn: "Запустить конвейер",
    shop: { btn: "🏪 Склад", go: "🏪 На склад снабжения", icon: "🏪", title: "Склад снабжения", greet: "Каски, магниты, ремкомплекты — всё по накладной. Бери!" },
    mimic: { icon: "🎰", title: "Рационализатор предлагает пари", text: "Хитрый рационализатор спорит, что следующий вопрос ты завалишь. Поставь премию: ответишь верно — получишь ставку вдвое, ошибёшься — она уйдёт ему.", skip: "Не спорить", win: "Пари выиграно!", lose: "Пари проиграно:" },
    scroll: { icon: "📋", title: "Памятка инженера", lead: "На стене цеха висит памятка:", btn: "Запомнил!", tag: "Памятка" },
    boss: { word: "Начальник", heal: "🔧 Пополнение перед проверкой: ремкомплектов снова", appear: "Конвейер останавливается… Пришёл начальник цеха!", goal: "сдать цех", risk: "Ошибка стоит ремкомплекта.",
      finalNote: "Главный Контролёр проверяет по ВСЕМ темам!", fightBtn: "📋 Сдать проверку", tag: "📋 Проверка", hpLabel: "Придирчивость начальника", defeated: n => `${n}: проверка пройдена!` },
    fail: { icon: "🚧", title: "Конвейер остановлен", text: z => `Ремкомплекты закончились в цехе «${z}».`, retry: "Перезапустить цех" },
    ranks: ["Ученик слесаря", "Инженер", "Главный технолог", "Генеральный изобретатель"],
    final: { icon: "🏆", title: "Смена завершена!" }
  },

  map() {
    const pts = [[90, 420], [260, 352], [95, 262], [265, 180], [175, 88]];
    const m = mapNodes({ pts, fill: "#3a3a3a", fillDone: "#2e4d33", fillLocked: "#222", stroke: "#f4c430", strokeLocked: "#555",
      label: "#fff6d6", labelLocked: "#8a8a8a", star: "#ffd166", starOff: "#555", halo: "#151515", labelAbove: i => i === 4,
      shape: (x, y, locked, done) => `<rect class="ring" x="${x - 34}" y="${y - 30}" width="68" height="60" rx="6" fill="${locked ? "#222" : done ? "#2e4d33" : "#3a3a3a"}" stroke="${locked ? "#555" : "#f4c430"}" stroke-width="3"/>
        <path d="M${x - 34} ${y - 30} l10 -12 h12 l10 12 m0 0 l10 -12 h12 l10 12" fill="${locked ? "#222" : "#4a4a4a"}" stroke="${locked ? "#555" : "#f4c430"}" stroke-width="2"/>`,
      path: (open, a, b, i) => { const d = `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
        return `<path d="${d}" stroke="#111" stroke-width="18" stroke-linecap="round"/><path d="${d}" stroke="${open ? "#666" : "#2a2a2a"}" stroke-width="14" stroke-linecap="round"/>
          <path class="${open ? "belt" : ""}" d="${d}" stroke="${open ? "#f4c430" : "#3a3a3a"}" stroke-width="3" stroke-dasharray="6 8"/>`; } });
    const stripes = `<pattern id="hz" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="20" fill="#f4c430"/><rect x="10" width="10" height="20" fill="#151515"/></pattern>`;
    return `<svg viewBox="0 0 360 520" role="img" aria-label="План фабрики из 5 цехов"><defs>${stripes}</defs>
      <rect width="360" height="520" rx="14" fill="#1c1c1c"/>
      <rect x="0" y="0" width="360" height="10" fill="url(#hz)"/><rect x="0" y="510" width="360" height="10" fill="url(#hz)"/>
      ${Array.from({ length: 9 }, (_, k) => `<line x1="0" y1="${40 + k * 56}" x2="360" y2="${40 + k * 56}" stroke="#262626"/>`).join("")}
      ${Array.from({ length: 6 }, (_, k) => `<line x1="${30 + k * 60}" y1="10" x2="${30 + k * 60}" y2="510" stroke="#262626"/>`).join("")}
      <g class="cog" style="transform-origin:330px 40px"><circle cx="330" cy="40" r="16" fill="none" stroke="#3a3a3a" stroke-width="8" stroke-dasharray="6 4"/></g>
      <g class="cog" style="transform-origin:28px 300px;animation-direction:reverse"><circle cx="28" cy="300" r="12" fill="none" stroke="#3a3a3a" stroke-width="7" stroke-dasharray="5 4"/></g>
      ${m.paths}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    robot(n) { // n = собранных деталей 0..8
      const parts = [
        `<rect x="262" y="70" width="40" height="8" rx="3" fill="#555"/>`,                       // платформа
        `<rect x="270" y="52" width="10" height="18" fill="#9aa"/><rect x="286" y="52" width="10" height="18" fill="#9aa"/>`, // ноги
        `<rect x="262" y="28" width="42" height="26" rx="5" fill="#f4c430"/>`,                    // корпус
        `<circle cx="283" cy="41" r="6" fill="#ff6b35"/>`,                                        // реактор
        `<rect x="250" y="30" width="10" height="20" rx="4" fill="#9aa"/><rect x="306" y="30" width="10" height="20" rx="4" fill="#9aa"/>`, // руки
        `<rect x="268" y="8" width="30" height="20" rx="5" fill="#cfd8dc"/>`,                     // голова
        `<circle cx="277" cy="18" r="3.5" fill="#00e5ff"/><circle cx="290" cy="18" r="3.5" fill="#00e5ff"/>`, // глаза
        `<line x1="283" y1="8" x2="283" y2="0" stroke="#cfd8dc" stroke-width="2"/><circle cx="283" cy="1" r="3" fill="#ff3b3b" class="blink"/>` // антенна
      ];
      return parts.slice(0, n).join("") + parts.slice(n).map(p => `<g opacity=".12">${p}</g>`).join("");
    },
    html(R) {
      const p = this.prog(R), n = Math.round(p * 8);
      const boxes = Array.from({ length: 6 }, (_, k) => `<g transform="translate(${k * 40},0)"><rect x="14" y="58" width="22" height="18" rx="2" fill="#b08850" stroke="#6d5330"/><line x1="25" y1="58" x2="25" y2="76" stroke="#6d5330"/></g>`).join("");
      return `<svg viewBox="0 0 360 104" id="fStage">
        <rect width="360" height="104" fill="#1c1c1c"/>
        <rect x="0" y="0" width="360" height="6" fill="#f4c430"/>
        <rect x="6" y="76" width="236" height="12" rx="6" fill="#333" stroke="#111"/>
        <path class="belt" d="M10 82 H238" stroke="#f4c430" stroke-width="2" stroke-dasharray="6 8"/>
        ${[16, 56, 96, 136, 176, 216].map(x => `<circle cx="${x}" cy="94" r="6" fill="#444" stroke="#111"/>`).join("")}
        <g class="boxes">${boxes}</g>
        <g id="fFx"></g>
        ${this.robot(n)}
        <rect x="318" y="62" width="36" height="34" rx="3" fill="#2a2a2a" stroke="#555"/><text x="336" y="83" text-anchor="middle" font-size="10" fill="#aaa">БРАК</text>
        <text x="12" y="26" font-size="12" fill="#f4c430" font-weight="700">ДЕТАЛЕЙ: ${n}/8</text>
        <text x="12" y="44" font-size="11" fill="#bbb">${R.phase === "boss" ? "идёт проверка" : "сборка"}</text></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("fStage"); if (!svg) return;
      const fx = document.getElementById("fFx");
      if (kind === "bad") fx.innerHTML = `<g class="reject"><rect x="214" y="40" width="24" height="20" rx="2" fill="#7a3b2e" stroke="#ff5a5a"/><text x="226" y="55" text-anchor="middle" font-size="12">💥</text></g>`;
      else {
        const n = Math.round(this.prog(R) * 8);
        const dims = [...svg.querySelectorAll('g[opacity=".12"]')]; const built = 8 - dims.length;
        dims.slice(0, Math.max(0, n - built)).forEach(g => { g.setAttribute("opacity", "1"); g.setAttribute("class", "pop"); });
        fx.innerHTML = `<g class="spark"><circle cx="283" cy="40" r="26" fill="none" stroke="#fff27a" stroke-width="3"/></g>`;
        const t = svg.querySelector("text"); if (t) t.textContent = `ДЕТАЛЕЙ: ${n}/8`;
      }
    }
  }
};
