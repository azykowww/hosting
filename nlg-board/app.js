"use strict";

const report = "docs/Vector_Group_Q3_2026.pdf";
const questions = [
  {
    id: "liquidity", icon: "pulse", terms: "ликвидность кассовый разрыв выручка поступления дебиторская задолженность",
    question: "Почему не хватило средств на уплату налогов, хотя выручка выросла?",
    title: "Продажи выросли, поступления отстали",
    explanation: "У пяти сопоставимых компаний выручка превысила поступления на 334 млн ₽. На «Торг» и «Строй» пришлось 310 млн ₽ разницы и все 49 млн ₽ налогов, которые не уплатили в срок.",
    noteTitle: "Что нужно для подтверждения кассового разрыва",
    note: "У «Торга» отсрочка «Меридиана» выросла с 30 до 90 дней. Для проверки на даты налоговых платежей нужны остатки денег и платёжный календарь.",
    tags: ["Ликвидность", "Дебиторская задолженность"], sources: ["Выручка и поступления", "Условия оплаты"]
  },
  {
    id: "tax", icon: "bank", terms: "налоги налоговая нагрузка пром отсрочка",
    question: "Какая компания сильнее всего нарастила налоговую нагрузку?",
    title: "По отчёту лидирует «Вектор-Пром»",
    explanation: "Налоги «Прома» выросли с 70 до 112 млн ₽ (+60%). Из них 38 млн ₽ — плановое погашение отсрочки 2025 года. После поправки лидер по приросту в рублях — «Вектор-Торг» (+14 млн ₽).",
    noteTitle: "Если считать налоги как долю выручки",
    note: "По отчёту лидирует «Пром» (+4,49 п. п.). После поправки на отсрочку самый большой рост доли у «Сервиса» (+0,82 п. п.).",
    tags: ["Налоги", "Разовый платёж"], sources: ["Налоги по компаниям", "Отсрочка 2025 года"], method: true
  },
  {
    id: "revenue", icon: "chart", terms: "выручка рост сравнение сравни вклад торг",
    question: "Как изменилась выручка группы между II и III кварталами?",
    title: "Выручка выросла на 288 млн ₽ (+13,5%)",
    explanation: "У пяти сопоставимых компаний выручка выросла с 2 135 до 2 423 млн ₽. «Вектор-Торг» обеспечил 215 млн ₽, или 74,7% общего прироста.",
    noteTitle: "По «Вектор-Агро» отсутствуют данные за сентябрь",
    note: "Сумма по всем строкам выросла с 2 295 до 2 538 млн ₽ (+10,6%). Для сравнения за полный период «Агро» исключено из обоих кварталов.",
    tags: ["Выручка", "Неполный период"], sources: ["Выручка за II–III кв.", "Охват данных"]
  },
  {
    id: "penalty", icon: "clock", terms: "пени пеня просрочка платежи вне срока",
    question: "Сколько составили пени и с чем они связаны?",
    title: "В отчётности отражено 2,7 млн ₽ пеней",
    explanation: "Из них 1,9 млн ₽ приходится на «Вектор-Торг», 0,8 млн ₽ — на «Вектор-Строй». Эти же компании пропустили сроки уплаты налогов на 33 и 16 млн ₽ соответственно.",
    noteTitle: "Факт уплаты пеней нужно сверить по выписке",
    note: "Таблица содержит суммы пеней. Выписка или платёжные документы покажут, когда и сколько заплатила группа. По «Агро» доступны июль и август.",
    tags: ["Пени", "Сроки уплаты"], sources: ["Пени по компаниям", "Уплачено в срок"]
  },
  {
    id: "counter", icon: "network", terms: "контрагент контрагенты меридиан заказчик концентрация зависимость",
    question: "От каких контрагентов зависят сразу несколько компаний группы?",
    title: "Две компании зависят от ООО «Меридиан»",
    explanation: "На «Меридиан» приходится 65% дебиторской задолженности «Вектор-Торга» — 214,5 млн ₽. Он же основной заказчик «Вектор-Строя».",
    noteTitle: "214,5 млн ₽ — минимальная известная сумма долга",
    note: "Дебиторская задолженность «Строя» составляет 195 млн ₽. Доля «Меридиана» в ней неизвестна. Для оценки риска по группе нужен реестр контрагентов.",
    tags: ["Контрагенты", "Концентрация риска"], sources: ["Долг «Меридиана»", "Основной заказчик"], method: true
  }
];
const icons = {
  pulse: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  bank: '<path d="m3 9 9-6 9 6H3Zm0 10h18M6 11v5m4-5v5m4-5v5m4-5v5"/>',
  chart: '<path d="M4 4v16h16M7 15l4-5 4 2 5-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5h5"/>',
  network: '<rect x="3" y="2.5" width="6" height="6" rx="1"/><rect x="15" y="9" width="6" height="6" rx="1"/><rect x="3" y="15.5" width="6" height="6" rx="1"/><path d="M9 5.5h3v13H9m3-6.5h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  more: '<circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  at: '<circle cx="11" cy="12" r="3.5"/><path d="M14.5 9v5.5a2.1 2.1 0 0 0 4.2 0V12a7.5 7.5 0 1 0-3.1 6.1"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  union: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  folder: '<path d="M3 19V5h7l3 3h8v11H3Zm0-9h18"/>',
  filters: '<circle cx="12" cy="8" r="5"/><circle cx="8" cy="15" r="5"/><circle cx="16" cy="15" r="5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5m10-5v5M3 10h18"/>',
  fork: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10c0 5-7 6-12 6"/>',
  compare: '<path d="M8 20V4m-4 4 4-4 4 4m4-4v16m-4-4 4 4 4-4"/>',
  depth: '<path d="m13 4-6 10h5l-1 6 6-10h-5l1-6Z"/><circle cx="4" cy="6" r=".7"/><circle cx="8" cy="3" r=".7"/><circle cx="18" cy="4" r=".7"/>',
  lock: '<rect x="6" y="10" width="12" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  checks: '<path d="m3 12 4 4 8-8m-4.5 7.5 2 2L22 8"/>'
};
const $ = id => document.getElementById(id);
const input = $("question-input");
const suggestions = $("suggestions");
const askArea = $("ask-area");
const inputShell = $("input-shell");
const questionList = $("question-list");
const history = $("history");
const chat = $("conversation");
const topicButtons = [...document.querySelectorAll(".topics .topic")];

const pngIcons = new Set(["network", "union", "folder", "more", "down", "filters", "calendar", "fork", "at", "depth", "search", "checks", "compare", "lock", "pulse", "bank", "chart", "clock", "counter"]);
const icon = name => pngIcons.has(name)
  ? `<img src="icons/${name}.png" alt="" draggable="false">`
  : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
document.querySelectorAll("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });

const topicTrack = $("topic-track");
const topicOverflow = $("topic-overflow");
const overflowItems = $("overflow-items");
const topicToolbar = topicTrack.parentElement;
const topicMeasure = document.createElement("div");
topicMeasure.className = "topic-measure";
topicMeasure.inert = true;
const topicSamples = topicButtons.map(button => {
  const sample = button.cloneNode(true);
  sample.removeAttribute("id");
  topicMeasure.append(sample);
  return sample;
});
topicToolbar.append(topicMeasure);

function fitTopics() {
  const gap = Number.parseFloat(getComputedStyle(topicTrack).columnGap) || 0;
  const width = topicToolbar.getBoundingClientRect().width;
  const widths = topicSamples.map(sample => sample.getBoundingClientRect().width);
  const visibleWidth = widths.reduce((total, item) => total + item, 0) + (widths.length - 1) * gap;
  let fit = widths.length;
  if (visibleWidth > width) {
    const toolbarGap = Number.parseFloat(getComputedStyle(topicToolbar).columnGap) || 0;
    const overflowWidth = Number.parseFloat(getComputedStyle(topicOverflow.querySelector("summary")).width);
    const budget = width - overflowWidth - toolbarGap;
    let used = -gap;
    fit = 0;
    for (const item of widths) {
      used += item + gap;
      if (used > budget) break;
      fit++;
    }
  }
  for (const [index, button] of topicButtons.entries()) {
    const target = index < fit ? topicTrack : overflowItems;
    if (button.parentElement !== target) {
      const next = topicButtons.slice(index + 1).find(item => item.parentElement === target);
      target.insertBefore(button, next || null);
    }
  }
  topicOverflow.hidden = fit === topicButtons.length;
  if (topicOverflow.hidden) topicOverflow.open = false;
}
const topicObserver = new ResizeObserver(fitTopics);
topicObserver.observe(topicToolbar);
topicSamples.forEach(sample => topicObserver.observe(sample));
fitTopics();

const chartHeader = (title, units, body) => `<section class="chart" aria-label="${title}"><div class="chart-heading"><h3>${title}</h3><span>${units}</span></div>${body}</section>`;
const stat = (title, caption, tone = "") => `<div class="stat ${tone}"><strong>${title}</strong><span>${caption}</span></div>`;
const stats = (...entries) => `<div class="chart-footer">${entries.map(entry => stat(...entry)).join("")}</div>`;
const rect = (x, y, w, h, color, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--${color})"><title>${label}</title></rect>`;
const text = (x, y, label, size = 12, color, anchor = "middle") => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}"${color ? ` style="fill:var(--${color})"` : ""}>${label}</text>`;
const line = (x, y, x2, y2) => `<path d="M${x} ${y}L${x2} ${y2}" stroke="#dedfe6" fill="none"/>`;
const plot = (h, label, body) => `<svg class="plot" viewBox="0 0 550 ${h}" role="img" aria-label="${label}">${body}</svg>`;

const charts = {
  liquidity() {
    const data = [["Пром", 860, 845], ["Торг", 825, 590], ["Логистик", 245, 238], ["Сервис", 88, 86], ["Строй", 405, 330]];
    const scale = 91 / 900, base = 101;
    const grid = [900, 450, 0].map(value => {
      const y = base - value * scale;
      return line(33, y, 547, y) + text(27, y + 4, value, 11, null, "end");
    }).join("");
    const bars = data.map(([name, revenue, payments], i) => {
      const x = 81 + i * 104;
      return rect(x - 21, base - revenue * scale, 20, revenue * scale, "purple", `${name}: выручка ${revenue} млн ₽`) +
        rect(x + 2, base - payments * scale, 20, payments * scale, "teal", `${name}: поступления ${payments} млн ₽`) +
        text(x, 118, name, 12);
    }).join("");
    const key = '<div class="key"><span><i class="swatch" style="background:var(--purple)"></i>Выручка</span><span><i class="swatch" style="background:var(--teal)"></i>Поступления</span></div>';
    return chartHeader("Выручка и поступления", "III квартал · млн ₽",
      plot(123, "Выручка и поступления по пяти компаниям. Пром: 860 и 845. Торг: 825 и 590. Логистик: 245 и 238. Сервис: 88 и 86. Строй: 405 и 330.", grid + bars) + key +
      stats(["334 млн ₽", "Разница по 5 компаниям", "purple"], ["49 млн ₽", "Налоги вне срока", "amber"]));
  },
  tax() {
    const entries = [["II квартал", 0, 70, "70", "purple"], ["Прирост", 70, 74, "+4", "teal"], ["Отсрочка", 74, 112, "+38", "amber"], ["III квартал", 0, 112, "112", "purple"]];
    const base = 108, scale = .68;
    const graph = entries.map(([name, low, high, value, color], i) => {
      const x = 29 + i * 138;
      const y = base - high * scale;
      return rect(x, y, 76, (high - low) * scale, color, `${name}: ${value} млн ₽`) +
        text(x + 38, y - 6, value, 14, color + "-ink") + text(x + 38, 125, name, 12) +
        (i < 3 ? line(x + 76, y, x + 138, y) : "");
    }).join("");
    return chartHeader("Из чего сложились 112 млн ₽", "Вектор-Пром · млн ₽",
      plot(130, "Во втором квартале 70, сопоставимый прирост 4, погашение отсрочки 38, в третьем квартале 112 миллионов рублей.", line(0, base, 550, base) + graph) +
      stats(["74 млн ₽", "Пром · без отсрочки", "amber"], ["+14 млн ₽", "Торг · рост налогов", "teal"]));
  },
  revenue() {
    const entries = [["Торг", 215], ["Пром", 40], ["Логистик", 15], ["Строй", 15], ["Сервис", 3]];
    const base = 99, scale = .34;
    const graph = entries.map(([name, value], i) => {
      const x = 55 + i * 110;
      const h = Math.max(2, value * scale);
      const color = i === 0 ? "purple" : "teal";
      return rect(x - 16, base - h, 32, h, color, `${name}: +${value} млн ₽`) +
        text(x, base - h - 7, "+" + value, 13, color + "-ink") + text(x, 117, name, 12);
    }).join("");
    return chartHeader("Вклад компаний в прирост", "III к II кварталу · млн ₽",
      plot(122, "Прирост выручки: Торг 215, Пром 40, Логистик 15, Строй 15, Сервис 3 миллиона рублей.", line(0, base, 550, base) + graph) +
      stats(["2 135", "II квартал"], ["2 423", "III квартал"], ["+13,5%", "Сопоставимый рост", "green"]));
  },
  penalty() {
    return chartHeader("Пени и нарушение сроков", "III квартал · млн ₽",
      '<div class="total">2,7 млн ₽</div><div class="split" role="img" aria-label="Вектор-Торг 70,4%, Вектор-Строй 29,6%"><span style="width:70.37%"></span><span style="width:29.63%"></span></div>' +
      stats(["1,9 млн ₽ · 70,4%", "Вектор-Торг · 33 млн ₽ налогов вне срока", "purple"], ["0,8 млн ₽ · 29,6%", "Вектор-Строй · 16 млн ₽ налогов вне срока", "amber"]));
  },
  counter() {
    return chartHeader("Концентрация на одном контрагенте", "На 30 сентября 2026",
      '<div class="branch">ООО «Меридиан»</div><svg class="branch-line" viewBox="0 0 260 14" preserveAspectRatio="none" aria-hidden="true"><path d="M130 0v7M1 14V7h258v7" stroke="currentColor" fill="none" stroke-width="1.4"/></svg>' +
      '<div class="chart-footer branch-grid">' + stat("214,5 млн ₽", "Вектор-Торг · 65% дебиторской задолженности", "teal") +
      stat("Основной заказчик", "Вектор-Строй · доля в задолженности неизвестна") + '</div>' +
      '<p class="chart-context">Отсрочка «Торга» с июля <strong>30 → 90 дней</strong></p>');
  }
};

const branch = cases[Number(new URLSearchParams(location.search).get("case") ?? -1)];
if (branch) {
  questions.push({
    id:"branch", icon:"network", terms:branch.type + " " + branch.title,
    question:branch.question, title:branch.title, explanation:branch.detail,
    noteTitle:"Что проверить", note:branch.note, tags:[branch.type, branch.status],
    sources:branch.page ? ["Отчёт группы · стр. " + branch.page] : [], page:branch.page
  });
  charts.branch = () => chartHeader(branch.type, branch.page ? "III квартал 2026" : "Учебная версия",
    stats(...branch.figures.map(([value, caption], index) => [value, caption, index ? "teal" : "purple"])));
  document.querySelector(".brand small").textContent = branch.type;
}
let asked = 0;
let overviewVisible = true;
let pinned = false;
let hovered = false;
let keyboardOpen = false;
let suppressed = false;
let hideTimer;
let highlighted = -1;
let matches = questions;

const normalize = value => value.toLocaleLowerCase("ru").replace(/ё/g, "е").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function stamp(date) {
  return new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(date);
}

function answerMarkup(item, i, date) {
  const time = stamp(date);
  const iso = date.toISOString();
  return `<div class="outgoing"><span>${item.question}</span><span class="message-meta" aria-label="Отправлено в ${time}"><span class="icon">${icon("checks")}</span><time datetime="${iso}">${time}</time></span></div>
    <article class="answer">
      <header class="author"><span class="ai-avatar" aria-hidden="true">ИИ</span><strong>ИИ-аналитик</strong><span class="author-note">${item.id === "branch" ? "Материалы проверки" : "Ответ сформирован по отчёту"}</span><time datetime="${iso}">${time}</time></header>
      <div class="answer-lead"><h2>${item.title}</h2><p>${item.explanation}</p></div>${charts[item.id]()}
      <aside class="callout${item.method ? " is-method" : ""}"><h3>${item.noteTitle}</h3><p>${item.note}</p></aside>
      <div class="tags">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      <div class="sources"><strong>${item.sources.length ? "Источники" : "Вымышленный сценарий"}</strong>${item.sources.map((name, j) => `<a href="${report}#page=${item.page || i + 1}" target="_blank" rel="noopener">[${j + 1}] ${name}</a>`).join("")}</div>
    </article>`;
}

function setTopic(id) {
  topicButtons.forEach(button => {
    const active = id ? button.dataset.ask === id : button.id === "overview-link";
    button.classList.toggle("current", active);
    if (active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
}

const dialogWorkspace = $("dialog-workspace");
const promptSurfaces = [askArea, suggestions];
const inPrompt = node => promptSurfaces.some(surface => surface.contains(node));
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function reveal(element, distance, duration, delay = 0) {
  if (reducedMotion.matches) return;
  element.animate(
    [{ opacity: 0, translate: `0 ${distance}px` }, { opacity: 1, translate: "0 0" }],
    { duration, delay, easing: "cubic-bezier(.2, .75, .25, 1)", fill: "backwards" }
  );
}

function alignQuestions() {
  if (suggestions.hidden) return;
  dialogWorkspace.scrollTop = suggestions.offsetTop;
}

function updatePanel() {
  const open = !suppressed && (overviewVisible || pinned || hovered || keyboardOpen);
  const opening = open && suggestions.hidden;
  suggestions.hidden = !open;
  $("dismiss").hidden = overviewVisible;
  $("suggestions-title").textContent = asked ? "Следующий вопрос" : "Выберите вопрос";
  $("prompt-toggle").setAttribute("aria-expanded", String(open));
  $("prompt-toggle").setAttribute("aria-label", open && pinned ? "Скрыть вопросы" : "Показать вопросы");
  if (opening) {
    suggestions.getAnimations().forEach(animation => animation.cancel());
    reveal(suggestions, 18, 270);
    requestAnimationFrame(alignQuestions);
  }
}

function updateResults() {
  const query = normalize(input.value).split(" ").filter(Boolean);
  matches = questions.filter(item => {
    const searchable = normalize(item.question + " " + item.terms);
    return query.every(word => searchable.includes(word));
  });
  highlighted = -1;
  questionList.innerHTML = matches.map(item => `<button type="button" class="question" data-ask="${item.id}"><span class="icon">${icon(item.id === "counter" ? "counter" : item.icon)}</span><span>${item.question}</span></button>`).join("");
  $("no-results").hidden = matches.length > 0;
}

function hidePanel() {
  pinned = false;
  hovered = false;
  keyboardOpen = false;
  suppressed = true;
  updatePanel();
}

function showOverview() {
  overviewVisible = true;
  pinned = hovered = keyboardOpen = suppressed = false;
  input.value = "";
  $("overview").hidden = false;
  history.hidden = true;
  setTopic(null);
  updateResults();
  updatePanel();
  chat.scrollTop = 0;
}

function ask(id) {
  const i = questions.findIndex(item => item.id === id);
  if (i < 0) return;
  const item = questions[i];
  overviewVisible = false;
  asked++;
  $("overview").hidden = true;
  history.hidden = false;
  const turn = document.createElement("section");
  turn.className = "turn";
  turn.tabIndex = -1;
  turn.setAttribute("aria-label", "Ответ на вопрос: " + item.question);
  turn.innerHTML = answerMarkup(item, i, new Date());
  history.appendChild(turn);
  reveal(turn.querySelector(".outgoing"), 7, 210);
  reveal(turn.querySelector(".answer"), 12, 340, 115);
  setTopic(id);
  input.value = "";
  if (document.activeElement?.closest("#suggestions")) turn.focus({ preventScroll: true });
  hidePanel();
  updateResults();
  document.querySelectorAll("details[open]").forEach(detail => { detail.open = false; });
  requestAnimationFrame(() => { chat.scrollTop = turn.offsetTop - history.offsetTop + 1; });
}

function pinPanel() {
  if (pinned) {
    hidePanel();
    return;
  }
  suppressed = false;
  pinned = true;
  updatePanel();
}

document.addEventListener("click", event => {
  if (event.target.closest('.mock-control[aria-disabled="true"]')) return;
  const choice = event.target.closest("[data-ask]");
  if (choice) { ask(choice.dataset.ask); return; }
  document.querySelectorAll("details[open]").forEach(detail => {
    if (!detail.contains(event.target)) detail.open = false;
  });
  if (!overviewVisible && !inPrompt(event.target)) hidePanel();
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const active = document.querySelector("[data-tooltip]:is(:hover, :focus-visible):not([data-tooltip-dismissed])");
  if (!active) return;
  event.stopPropagation();
  active.dataset.tooltipDismissed = "";
}, true);
document.querySelectorAll("[data-tooltip]").forEach(button => {
  function resetTooltip() { delete button.dataset.tooltipDismissed; }
  button.addEventListener("pointerleave", resetTooltip);
  button.addEventListener("blur", resetTooltip);
});

let brandTimer;
$("home").addEventListener("click", event => {
  event.preventDefault();
  if (!branch || !event.detail) return showOverview();
  if (brandTimer) {
    clearTimeout(brandTimer);
    brandTimer = null;
    parent.postMessage("close-view", "*");
  } else {
    brandTimer = setTimeout(() => { brandTimer = null; showOverview(); }, 380);
  }
});
$("overview-link").addEventListener("click", showOverview);
$("reset").addEventListener("click", () => { asked = 0; history.replaceChildren(); showOverview(); });
$("prompt-toggle").addEventListener("click", pinPanel);
$("dismiss").addEventListener("click", hidePanel);
$("show-all").addEventListener("click", () => { input.value = ""; updateResults(); input.focus(); });
input.addEventListener("click", pinPanel);
input.addEventListener("focus", () => {
  if (input.matches(":focus-visible")) {
    suppressed = false;
    keyboardOpen = true;
    updatePanel();
  }
});
input.addEventListener("input", () => {
  suppressed = false;
  keyboardOpen = true;
  updateResults();
  updatePanel();
});
inputShell.addEventListener("pointerenter", event => {
  if (event.pointerType !== "mouse") return;
  clearTimeout(hideTimer);
  suppressed = false;
  hovered = true;
  updatePanel();
});
for (const surface of promptSurfaces) {
  surface.addEventListener("pointerenter", () => clearTimeout(hideTimer));
  surface.addEventListener("pointerleave", event => {
    if (event.pointerType !== "mouse") return;
    hideTimer = setTimeout(() => { hovered = false; updatePanel(); }, 120);
  });
  surface.addEventListener("focusout", () => {
    requestAnimationFrame(() => {
      if (!inPrompt(document.activeElement)) { keyboardOpen = false; updatePanel(); }
    });
  });
  surface.addEventListener("keydown", onPromptKey);
}
function onPromptKey(event) {
  if (event.key === "Escape") {
    event.preventDefault();
    hidePanel();
    return;
  }
  if (event.target !== input || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
  event.preventDefault();
  suppressed = false;
  keyboardOpen = true;
  updatePanel();
  if (!matches.length) return;
  highlighted = event.key === "ArrowDown" ?
    (highlighted + 1) % matches.length :
    (highlighted <= 0 ? matches.length - 1 : highlighted - 1);
  [...questionList.querySelectorAll("button")].forEach((button, i) => {
    button.classList.toggle("active", i === highlighted);
    if (i === highlighted) button.scrollIntoView({ block: "nearest" });
  });
}
$("composer").addEventListener("submit", event => {
  event.preventDefault();
  if (matches.length && (highlighted >= 0 || input.value.trim())) {
    ask(matches[Math.max(0, highlighted)].id);
  } else {
    pinned = true;
    suppressed = false;
    updatePanel();
    input.focus();
  }
});
updateResults();
updatePanel();
window.addEventListener("load", alignQuestions, { once: true });
if (branch) ask("branch");
else if (location.search.includes("board")) ask("liquidity");
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && !event.defaultPrevented) parent.postMessage("close-view", "*");
});
window.addEventListener("message", event => {
  if (event.source === parent && event.data === "overview") showOverview();
});
