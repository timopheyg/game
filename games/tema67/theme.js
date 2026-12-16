/* =====================================================================
   ТЕМА ОФОРМЛЕНИЯ: «Франшиза-шеф» (Тема 6–7)
   ===================================================================== */
const ZONES = [
  { name: "Уличная закусочная", icon: "🌭",
    desc: "С чего начинается бизнес: способы ввести ИС в оборот и уступка прав. Первые гости уже у окошка!",
    boss: { name: "Санинспектор Уступкин", color: "#7fb3d5", body: 2,
      taunts: ["Договор уступки зарегистрирован? Покажите!", "Бесплатно уступили? Нарушение!", "С какой даты право ваше? Ну?"],
      hurt: ["Санитарная книжка… в порядке…", "Замечаний нет…", "Ладно, работайте!"], defeat: "Закусочная прошла проверку. Можно расширяться!" } },
  { name: "Пиццерия «Лицензия»", icon: "🍕",
    desc: "Здесь пиццу пекут по чужому рецепту — по лицензии. Простая, исключительная, открытая… не перепутай!",
    boss: { name: "Повар-Монополист", color: "#e8684a", body: 0,
      taunts: ["Мой рецепт — исключительный! Никому!", "Сублицензия без согласия? Мама миа!", "Принудительно? Только через суд!"],
      hurt: ["Пицца подгорела!", "Ты знаешь все лицензии!", "Мама миа, сдаюсь!"], defeat: "Брависсимо! Рецепт по лицензии твой." } },
  { name: "Кондитерская «Роялти»", icon: "🧁",
    desc: "Сладкая бухгалтерия: роялти, паушальный платёж, существенные условия и разделы договора.",
    boss: { name: "Бухгалтер-Сладкоежка", color: "#f4a6c6", body: 1,
      taunts: ["Сколько процентов от прибыли? Бе-бе-бе!", "Бесплатная лицензия? Не положено!", "Срок больше патента? Не бывает!"],
      hurt: ["Мой торт… съеден!", "Баланс сладко сошёлся!", "Ты посчитал всё верно…"], defeat: "Договор подписан. Получи вишенку на торте!" } },
  { name: "Сеть бургерных", icon: "🍔",
    desc: "Франчайзинг: открываем бургерные по всему городу под одним известным именем.",
    boss: { name: "Франчайзер-Гигант", color: "#f2c14e", body: 3,
      taunts: ["Качество ниже моего? Расторгаю!", "Конкурировать со мной вздумал?!", "Уходишь? Предупреди за полгода!"],
      hurt: ["Мой бургер… развалился!", "Ты знаешь главу 53!", "Франшиза твоя!"], defeat: "Добро пожаловать в сеть! Твоя бургерная — лучшая в городе." } },
  { name: "Ресторан высокой кухни", icon: "🍽️",
    desc: "Финал: рынок ИС, нарушения прав и оценка стоимости. Великий Критик пробует блюда со всех кухонь!",
    boss: { name: "Великий Критик", color: "#9b7bff", body: 4,
      taunts: ["Пресно! Где цифры рынка?", "Нарушение или исчерпание права? Отвечайте!", "Затратный, сравнительный, доходный… Ну?!"],
      hurt: ["Хм… недурно…", "Восхитительно!", "Три звезды… нет, пять!"], defeat: "Высший балл! Твоя сеть — лучшая в стране!" } }
];

const TH = {
  id: "franchiseChef.t67",
  items: {
    torch: { icon: "🔪", name: "Нож шефа", desc: "Отрезает 2 неверных варианта в вопросе с выбором.", used: "🔪 Вжик! 2 лишних варианта отрезаны" },
    hourglass: { icon: "🧊", name: "Морозилка", desc: "Замораживает время: +15 секунд.", used: "🧊 Время заморожено: +15 секунд!" },
    amulet: { icon: "🧯", name: "Огнетушитель", desc: "Тушит одну ошибку — тарелка останется целой.", used: "🧯 Огнетушитель наготове", saved: "огнетушитель спас тарелку" },
    potion: { icon: "🍽️", name: "Новая тарелка", desc: "+1 тарелка сверх нормы" }
  },
  t: {
    startIcon: "👨‍🍳", title: "Франшиза-шеф", token: "👨‍🍳",
    intro: "Ты — молодой шеф, который мечтает о своей сети ресторанов. Пройди <b>5 заведений</b>: от уличной закусочной до ресторана высокой кухни. Верный ответ — готовое блюдо для гостей, ошибка — разбитая тарелка. В конце каждого этапа заходит <b>строгий критик</b>.",
    saveFound: "Найдена незаконченная смена", startBtn: "🔥 Включить плиту", newGame: "Новая сеть ресторанов",
    life: "🍽️", lifeName: "Тарелки", coin: "💶", coinName: "Чаевые",
    rules: [
      "<b>5 заведений</b> по 5 темам открываются по очереди. В каждом — заказы-вопросы разных типов и критик в конце.",
      "<b>🍽️ Тарелки:</b> ошибка или конец времени — тарелка разбита. Перед критиком — снова 3. Тарелки кончились — кухня закрыта, этап можно пройти заново.",
      "<b>Критик</b> — набери нужное число верных ответов. Великий Критик в финале пробует блюда по всем темам.",
      "<b>🛒 Рынок</b> между заведениями: 🔪 нож шефа, 🧊 морозилка, 🧯 огнетушитель, 🍽️ новая тарелка.",
      "<b>События:</b> 🥠 печенье с предсказанием (ставка: ответишь верно — удваивается) и 📖 бабушкин рецепт (факт → вопрос по нему)."
    ],
    boardEmpty: "Пока ни один шеф не открыл сеть. Будь первым!",
    mapTitle: "🏙️ Карта города", mapFinished: "Сеть открыта по всему городу! Критики в восторге.",
    enterZone: "🔥 Открыть заведение", zoneWord: "Заведение", goBtn: "Принять первый заказ",
    shop: { btn: "🛒 Рынок", go: "🛒 На рынок", icon: "🛒", title: "Утренний рынок", greet: "Свежие ножи, холодные морозилки, целые тарелки! Что берём, шеф?" },
    mimic: { icon: "🥠", title: "Печенье с предсказанием", text: "Внутри записка: «Следующий заказ приготовишь идеально… или нет?» Поставь чаевые: ответишь верно — получишь ставку вдвое, ошибёшься — она пропадёт.", skip: "Просто съесть печенье", win: "Предсказание сбылось!", lose: "Не сбылось:" },
    scroll: { icon: "📖", title: "Бабушкин рецепт", lead: "В старой поваренной книге выпала закладка:", btn: "Запомнил!", tag: "Рецепт" },
    boss: { word: "Критик", heal: "🍽️ Перед критиком посуду перемыли: тарелок снова", appear: "Звенит колокольчик… В зал входит строгий критик!", goal: "получить высшую оценку", risk: "Ошибка — разбитая тарелка.",
      finalNote: "Великий Критик пробует блюда по ВСЕМ темам!", fightBtn: "🍳 Подать блюдо", tag: "🧐 Критик", hpLabel: "Строгость критика", defeated: n => `${n} в восторге!` },
    fail: { icon: "🔥", title: "Кухня закрыта!", text: z => `Тарелки закончились в заведении «${z}».`, retry: "Открыть кухню снова" },
    ranks: ["Посудомойщик", "Повар", "Шеф-повар", "Владелец сети ресторанов"],
    final: { icon: "🏆", title: "Сеть ресторанов открыта!" }
  },

  map() {
    const pts = [[95, 430], [262, 360], [100, 268], [260, 180], [178, 90]];
    const cols = ["#e8684a", "#2a9d8f", "#f4a6c6", "#f2c14e", "#9b7bff"];
    const m = mapNodes({ pts, fill: "#3b2a24", fillDone: "#2f4a3a", fillLocked: "#241a17", stroke: "#fff3e0", strokeLocked: "#4a3a33",
      label: "#fff3e0", labelLocked: "#8a7468", star: "#ffd166", starOff: "#4a3a33", halo: "#1a1210", labelAbove: i => i === 4,
      shape: (x, y, locked, done) => { const i = pts.findIndex(p => p[0] === x && p[1] === y), c = locked ? "#4a3a33" : cols[i];
        let aw = ""; for (let k = 0; k < 6; k++) aw += `<path d="M${x - 36 + k * 12} ${y - 22} h12 v8 a6 6 0 0 1 -12 0 z" fill="${k % 2 ? "#fff3e0" : c}" opacity="${locked ? .5 : 1}"/>`;
        return `<rect class="ring" x="${x - 32}" y="${y - 26}" width="64" height="58" rx="5" fill="${locked ? "#241a17" : done ? "#2f4a3a" : "#3b2a24"}" stroke="${locked ? "#4a3a33" : "#fff3e0"}" stroke-width="2.5"/>${aw}`; },
      path: (open, a, b) => `<path d="M${a[0]} ${a[1]} L${a[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${b[1]}" fill="none" stroke="${open ? "#5a4a42" : "#2e2420"}" stroke-width="16" stroke-linejoin="round"/>
        <path d="M${a[0]} ${a[1]} L${a[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${(a[1] + b[1]) / 2} L${b[0]} ${b[1]}" fill="none" stroke="${open ? "#ffd166" : "#3b2e29"}" stroke-width="2" stroke-dasharray="8 8"/>` });
    const tree = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#2a6b4a"/><circle cx="${x + 6}" cy="${y - 4}" r="6" fill="#358a5d"/>`;
    return `<svg viewBox="0 0 360 520" role="img" aria-label="Карта города: 5 заведений">
      <defs><pattern id="blk" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#1e1613"/><rect x="2" y="2" width="36" height="36" rx="4" fill="#241b17"/></pattern></defs>
      <rect width="360" height="520" rx="14" fill="url(#blk)"/>
      ${[[30, 60], [330, 250], [40, 330], [320, 480], [210, 220], [30, 470]].map(([x, y]) => tree(x, y)).join("")}
      <text x="320" y="70" font-size="22" opacity=".7">🛵</text><text x="20" y="200" font-size="20" opacity=".7">🚚</text>
      ${m.paths}${m.nodes}${m.token}</svg>`;
  },

  stage: {
    prog(R) { const nq = R.steps.filter(s => s.k === "q").length; return Math.min(1, R.correct / (nq + R.bossMax)); },
    dishes: ["🌭", "🍕", "🧁", "🍔", "🍝"],
    html(R) {
      const p = this.prog(R), n = Math.round(p * 6), d = this.dishes[R.zone];
      const plates = Array.from({ length: 6 }, (_, k) => `<g data-p="${k}" opacity="${k < n ? 1 : .18}"><ellipse cx="${140 + k * 36}" cy="70" rx="15" ry="5" fill="#fff3e0"/><text x="${140 + k * 36}" y="68" text-anchor="middle" font-size="18">${k < n ? d : ""}</text></g>`).join("");
      const stars = Array.from({ length: 5 }, (_, k) => `<tspan fill="${k < Math.ceil(p * 5) ? "#ffd166" : "#5a4a42"}">★</tspan>`).join("");
      return `<svg viewBox="0 0 360 104" id="chefStage">
        <rect width="360" height="104" fill="#1e1613"/>
        <rect x="0" y="0" width="360" height="12" fill="#e8684a"/>${Array.from({ length: 15 }, (_, k) => `<rect x="${k * 24 + 12}" y="0" width="12" height="12" fill="#fff3e0"/>`).join("")}
        <rect x="110" y="76" width="250" height="10" fill="#8a5a3a"/>
        <g transform="translate(20 40)"><rect x="0" y="22" width="80" height="34" rx="4" fill="#5a4a42"/><circle cx="22" cy="30" r="8" fill="#2e2420"/><circle cx="58" cy="30" r="8" fill="#2e2420"/>
          <g id="chefPan"><ellipse cx="40" cy="18" rx="22" ry="7" fill="#3a3a3a"/><rect x="60" y="15" width="22" height="4" rx="2" fill="#3a3a3a"/>
          <g class="steam"><path d="M30 8 q-4 -8 0 -14 M40 6 q-4 -8 0 -16 M50 8 q-4 -8 0 -14" stroke="#ddd" stroke-width="2" fill="none" opacity=".6"/></g></g>
          <path d="M14 30 q4 -8 8 0 q4 -8 8 0 M50 30 q4 -8 8 0 q4 -8 8 0" fill="#ff9f1c" class="fire"/></g>
        ${plates}
        <text x="140" y="34" font-size="13" fill="#fff3e0" font-weight="700">${R.phase === "boss" ? "🧐 Критик за столиком" : "Подано блюд: " + n + "/6"}</text>
        <text x="140" y="52" font-size="14" id="chefStars">${stars}</text>
        <g id="chefFx"></g></svg>`;
    },
    react(kind, R) {
      const svg = document.getElementById("chefStage"); if (!svg) return;
      const fx = document.getElementById("chefFx");
      if (kind === "bad") { fx.innerHTML = `<g class="smash"><text x="62" y="40" font-size="22">💥</text><text x="40" y="30" font-size="16">💨</text></g>`;
        const pan = document.getElementById("chefPan"); if (pan) { pan.classList.remove("flip"); void pan.getBBox(); pan.classList.add("flip"); } return; }
      const p = this.prog(R), n = Math.round(p * 6), d = this.dishes[R.zone];
      svg.querySelectorAll("[data-p]").forEach(g => { const k = +g.dataset.p; if (k < n && g.getAttribute("opacity") !== "1") { g.setAttribute("opacity", "1"); g.querySelector("text").textContent = d; g.setAttribute("class", "serve"); } });
      const st = document.getElementById("chefStars"); if (st) [...st.children].forEach((t, k) => t.setAttribute("fill", k < Math.ceil(p * 5) ? "#ffd166" : "#5a4a42"));
      fx.innerHTML = `<text class="bell" x="330" y="40" font-size="22">🛎️</text>`;
    }
  }
};
