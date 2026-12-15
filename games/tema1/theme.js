/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Машина времени» (Тема 1)
   ===================================================================== */
const ZONES = [
  { name: "Мастерская привилегий", icon: "🏰", year: "1421",
    desc: "Средневековье: первые грамоты, привилегии и «Статут о монополиях». Отсюда всё началось.",
    boss: { name: "Монарх Привилегий", color: "#c9a227", body: 0,
      taunts: ["Привилегию дарует только корона!", "Какой век на дворе, путник?", "Без моей грамоты ты никто!"],
      hurt: ["Моя грамота… истекает!", "Ох, этот Статут…", "Монополия рушится!"], defeat: "Ступай, путник. Ты знаешь историю лучше моих писцов." } },
  { name: "Биржа знаний", icon: "📈", year: "XXI век",
    desc: "Здесь торгуют знаниями: рента, роялти, лицензии и миллионы патентов.",
    boss: { name: "Барон Интеллектуальной Ренты", color: "#3fb68b", body: 2,
      taunts: ["Знания — это капитал. Мой капитал!", "Сколько стоит твоя ошибка?", "Роялти с каждого ответа!"],
      hurt: ["Мои акции падают!", "Убытки… сплошные убытки!", "Ты обесценил мою ренту!"], defeat: "Ладно, ладно… ты знаешь цену знаниям." } },
  { name: "Лаборатория понятий", icon: "🧪", year: "ст. 980 ГК",
    desc: "Что такое ИС? Право или вещь? Что охраняется и сколько? Здесь разбирают на атомы.",
    boss: { name: "Профессор Нематериальность", color: "#9b7bff", body: 1,
      taunts: ["Меня нельзя потрогать — и победить тоже!", "Право или результат? Решай!", "Территория? Срок? Запутаю!"],
      hurt: ["Ты меня… классифицировал!", "Мой перечень открыт… для поражения!", "Ай, исключительное право!"], defeat: "Ты понял суть. Даже то, чего нельзя потрогать." } },
  { name: "Женевский конгресс", icon: "🌐", year: "1967",
    desc: "Штаб-квартира ВОИС. Конвенции, договоры и 193 государства за одним столом.",
    boss: { name: "Секретарь Конвенций", color: "#4aa3df", body: 3,
      taunts: ["Предъяви номер договора!", "Мадрид или Берн? Ха!", "Международный договор всегда главнее!"],
      hurt: ["Протокол нарушен!", "Конвенция… отклонена!", "Ты знаешь даты лучше меня!"], defeat: "Конгресс аплодирует. Печать ВОИС — твоя." } },
  { name: "Минск-2030", icon: "🏛️", year: "2030",
    desc: "Конечная станция: законы, сроки охраны и институты Беларуси. Финальный Страж спрашивает обо всём.",
    boss: { name: "Хронос-Законник", color: "#e0623a", body: 4,
      taunts: ["Я помню каждую статью каждого закона!", "Время вышло… для тебя!", "Закон 370-XII? Ой, он утратил силу!"],
      hurt: ["Мои шестерни… скрипят!", "Ты пересобрал время!", "Статья… за статьёй… падаю!"], defeat: "Время подчиняется тебе, Хронопутешественник!" } }
];

const TH = {
  id: "timeMachine.t1",
  items: {
    torch: { icon: "🔍", name: "Лупа хрониста", desc: "Убирает 2 неверных варианта в вопросе с выбором.", used: "🔍 Лупа отсеяла 2 неверных варианта" },
    hourglass: { icon: "⏳", name: "Песок времени", desc: "+15 секунд к таймеру.", used: "⏳ +15 секунд!" },
    amulet: { icon: "⚙️", name: "Запасная шестерня", desc: "Прощает одну ошибку — энергия не теряется.", used: "⚙️ Запасная шестерня установлена", saved: "шестерня спасла энергию" },
    potion: { icon: "🔋", name: "Энергоячейка", desc: "+1 заряд энергии сверх нормы" }
  },
  t: {
    startIcon: "🕰️", title: "Машина времени", token: "🕰️",
    intro: "Ты — Хронопутешественник. Машина времени застряла в прошлом! Отвечай верно, чтобы зарядить её и пройти <b>5 эпох</b> — от средневековых грамот до Беларуси 2030 года. В каждой эпохе тебя ждёт <b>Страж времени</b>.",
    saveFound: "Найдено сохранение", startBtn: "🚀 Запустить машину", newGame: "Новое путешествие",
    life: "⚡", lifeName: "Энергия", coin: "🪙", coinName: "Хронокоины",
    rules: [
      "<b>5 эпох</b> по 5 темам открываются по очереди. В эпохе — несколько вопросов разных типов и Страж в конце.",
      "<b>⚡ Энергия:</b> ошибка или конец времени — минус 1 заряд. Перед Стражем — подзарядка до 3. Энергия кончилась — машина глохнет, эпоху можно пройти заново.",
      "<b>Страж времени</b> в конце эпохи — набери нужное число верных ответов. Последний Страж спрашивает по всем темам.",
      "<b>🛠️ Мастерская</b> между эпохами: 🔍 лупа, ⏳ песок времени, ⚙️ запасная шестерня, 🔋 энергоячейка.",
      "<b>События:</b> 🎁 сундук путешественника (ставка: ответил верно — ставка удваивается) и 📜 записка из прошлого (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока никто не совершил путешествие. Будь первым!",
    mapTitle: "🕰️ Хронокарта", mapFinished: "Все эпохи пройдены! Машина времени полностью заряжена.",
    enterZone: "🚀 В эпоху", zoneWord: "Эпоха", goBtn: "Переместиться",
    shop: { btn: "🛠️ Мастерская", go: "🛠️ В мастерскую", icon: "🛠️", title: "Мастерская часовщика", greet: "Шестерни смазаны, песок отборный. Что возьмёшь в дорогу?" },
    mimic: { icon: "🎁", title: "Сундук путешественника", text: "Странный сундук из будущего предлагает пари: поставь хронокоины. Ответишь верно на следующий вопрос — получишь ставку вдвое, ошибёшься — сундук заберёт её.", skip: "Не рисковать", win: "Сундук платит!", lose: "Сундук захлопнулся:" },
    scroll: { icon: "📜", title: "Записка из прошлого", lead: "Ты находишь пожелтевшую записку:", btn: "Запомнил!", tag: "Записка" },
    boss: { word: "Страж", heal: "🔧 Подзарядка перед Стражем: энергия восстановлена до", appear: "Время застывает… Появляется Страж эпохи!", goal: "перезапустить время", risk: "Ошибка стоит заряда энергии.",
      finalNote: "Финальный Страж задаёт вопросы по ВСЕМ темам!", fightBtn: "⚡ Бросить вызов", tag: "⚔ Страж", hpLabel: "Сила Стража", defeated: n => `${n} отступает!` },
    fail: { icon: "💨", title: "Машина заглохла", text: z => `Энергия кончилась в эпохе «${z}».`, retry: "Перезапустить эпоху" },
    ranks: ["Стажёр-хронист", "Путешественник во времени", "Хранитель эпох", "Великий Хронопутешественник"],
    final: { icon: "🕰️", title: "Путешествие завершено!" }
  },

  map() {
    const pts = [[105, 425], [255, 340], [105, 255], [255, 170], [180, 92]];
    const m = mapNodes({ pts, fill: "#3a2a17", fillDone: "#2d4a2a", fillLocked: "#1d1610", stroke: "#e0b04a", strokeLocked: "#5a4630",
      label: "#ffe9b8", labelLocked: "#8a7860", star: "#ffd166", starOff: "#4a3b28", halo: "#140d07", labelAbove: i => i === 4,
      path: (open, a, b) => `<path d="M${a[0]} ${a[1]} C${a[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}" fill="none" stroke="${open ? "#e0b04a" : "#4a3a26"}" stroke-width="10" stroke-linecap="round"/>
        <path d="M${a[0]} ${a[1]} C${a[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}" fill="none" stroke="${open ? "#fff3c4" : "#2a2016"}" stroke-width="2" stroke-dasharray="2 9" stroke-linecap="round"/>` });
    const gear = (x, y, r, sp) => { let t = ""; for (let k = 0; k < 10; k++) t += `<rect x="${x - 3}" y="${y - r - 5}" width="6" height="9" rx="1" transform="rotate(${k * 36} ${x} ${y})"/>`;
      return `<g class="gear" style="animation-duration:${sp}s;transform-origin:${x}px ${y}px" fill="#3b2c19" stroke="none">${t}<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * .35}" fill="#1b130b"/></g>`; };
    const years = pts.map((p, i) => `<text x="${p[0]}" y="${i === 4 ? p[1] - 64 : p[1] - 42}" text-anchor="middle" font-size="12" fill="#ffd98a" font-family="monospace" opacity="${i > S.unlocked ? .45 : .9}">⌛ ${ZONES[i].year}</text>`).join("");
    return `<svg viewBox="0 0 360 520" role="img" aria-label="Хронокарта из 5 эпох">
      <defs><radialGradient id="clk" cx=".5" cy=".5"><stop offset="0" stop-color="#3a2a17"/><stop offset="1" stop-color="#1a120b"/></radialGradient></defs>
      <rect width="360" height="520" rx="18" fill="#1a120b"/>
      ${gear(30, 40, 22, 14)}${gear(332, 300, 30, 20)}${gear(40, 360, 16, 9)}${gear(320, 470, 18, 11)}
      <circle cx="180" cy="270" r="150" fill="url(#clk)" stroke="#5a4426" stroke-width="3"/>
      ${Array.from({ length: 12 }, (_, k) => `<line x1="180" y1="128" x2="180" y2="140" stroke="#8a6a32" stroke-width="3" transform="rotate(${k * 30} 180 270)"/>`).join("")}
      <line class="hand" x1="180" y1="270" x2="180" y2="170" stroke="#6b5230" stroke-width="5" stroke-linecap="round"/>
      ${m.paths}${years}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    html(R) {
      const p = this.prog(R), z = R.zone, ang = -120 + 240 * p;
      const tubes = Array.from({ length: 8 }, (_, k) => { const on = k < Math.round(p * 8); return `<rect x="${236 + k * 14}" y="${on ? 30 : 30}" width="10" height="48" rx="5" fill="${on ? "#5ef2d0" : "#20302c"}" stroke="#8a6a32" class="${on ? "tube-on" : ""}"/>`; }).join("");
      return `<svg viewBox="0 0 360 104" id="tmStage">
        <rect width="360" height="104" fill="#1e150c"/>
        <rect x="6" y="6" width="348" height="92" rx="12" fill="#2a1e10" stroke="#8a6a32" stroke-width="2"/>
        <circle cx="56" cy="56" r="38" fill="#f3e2b8" stroke="#c9a227" stroke-width="5"/>
        ${Array.from({ length: 9 }, (_, k) => `<line x1="56" y1="24" x2="56" y2="31" stroke="#5a4426" stroke-width="2" transform="rotate(${-120 + k * 30} 56 56)"/>`).join("")}
        <path d="M30 70 A30 30 0 0 1 26 56" stroke="#d33" stroke-width="5" fill="none"/>
        <g id="tmNeedle" style="transform:rotate(${ang}deg);transform-origin:56px 56px;transition:transform .9s cubic-bezier(.5,1.7,.5,1)"><line x1="56" y1="56" x2="56" y2="26" stroke="#3b1d0a" stroke-width="3" stroke-linecap="round"/></g>
        <circle cx="56" cy="56" r="5" fill="#3b1d0a"/>
        <text x="56" y="84" text-anchor="middle" font-size="9" fill="#5a4426" font-weight="700">ЗАРЯД</text>
        <rect x="108" y="22" width="114" height="40" rx="6" fill="#0b120f" stroke="#8a6a32"/>
        <text x="165" y="49" text-anchor="middle" font-size="19" fill="#ffb347" font-family="monospace" font-weight="700" id="tmYear">${esc(ZONES[z].year)}</text>
        <text x="165" y="80" text-anchor="middle" font-size="11" fill="#c9a66b">${Math.round(p * 100)}% · ${R.phase === "boss" ? "СТРАЖ" : "в пути"}</text>
        ${tubes}
        <g id="tmFx"></g></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("tmStage"); if (!svg) return;
      const p = this.prog(R); const n = document.getElementById("tmNeedle"); if (n) n.style.transform = `rotate(${-120 + 240 * p}deg)`;
      const fx = document.getElementById("tmFx");
      if (kind === "bad") { fx.innerHTML = `<g class="smoke"><circle cx="165" cy="40" r="14" fill="#777"/><circle cx="185" cy="34" r="10" fill="#888"/><circle cx="150" cy="30" r="9" fill="#666"/></g><text x="165" y="49" text-anchor="middle" font-size="19" fill="#ff5a5a" font-family="monospace" font-weight="700" class="glitch">ERR?</text>`; }
      else { const bolts = kind === "hit" ? 6 : 3; let s = ""; for (let k = 0; k < bolts; k++) { const x = 240 + Math.random() * 100; s += `<path class="bolt" style="animation-delay:${k * .06}s" d="M${x} 8 l-8 22 h10 l-8 26" stroke="#fff27a" stroke-width="3" fill="none" stroke-linejoin="round"/>`; } fx.innerHTML = s; }
    }
  }
};
