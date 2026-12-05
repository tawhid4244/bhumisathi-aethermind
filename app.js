// BhumiSathi — front-end prototype for Aethermind 2026 Round 1.
// Everything runs in the browser on fixed, fictional data: no server, no database, no AI calls.
// Progress (approvals, complaints) is kept in localStorage so the screens stay in step.

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const BN = "০১২৩৪৫৬৭৮৯";
const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);
const toEn = (v) => String(v).replace(/[০-৯]/g, (d) => BN.indexOf(d));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------------- data (fictional) ---------------- */
const PLOTS = {
  145: {
    mouza: "নয়াপাড়া", khatian: "৩১২", area: 20, owner: "মোঃ রহিম উদ্দিন", verdict: "red",
    head: "লাল: ঝুঁকিপূর্ণ — বিক্রয়যোগ্য অংশ নেই", en: "Red: risky — no sellable share left",
    say: "লাল সংকেত। একশো পঁয়তাল্লিশ নম্বর দাগে রহিম উদ্দিনের বিশ শতকের পুরোটাই বিক্রি বা বায়না হয়ে গেছে। এই জমি কিনবেন না।",
    shares: [["sold", 10, "বিক্রি — জামাল মিয়া (দলিল ৫০০১/২০২৬)"], ["baina", 10, "বায়না — ৩ নভেম্বর ২০২৬"]],
    checks: [["ok", "খতিয়ানে মালিকের নাম মিলেছে"], ["ok", "ভূমি কর ২০২৬-২৭ পর্যন্ত পরিশোধিত"], ["bad", "২০ শতকের পুরোটাই বিক্রি / বায়না হয়ে গেছে"], ["warn", "এই দাগে ১৫ শতক বিক্রির একটি চেষ্টা আগে আটকানো হয়েছিল"]],
    timeline: [["CS", "১৯৪০", "হাজী কেরামত আলী"], ["SA", "১৯৬২", "আব্দুল গফুর (ওয়ারিশ)"], ["RS", "১৯৮৫", "মোঃ রহিম উদ্দিন"], ["BS", "২০১০", "মোঃ রহিম উদ্দিন — ২০ শতক"], ["দলিল", "২০২৬", "১০ শতক → জামাল মিয়া"]],
    law: "ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইন ২০২৩, ধারা ৪ (নিজের অংশের বেশি বিক্রি অপরাধ)",
  },
  212: {
    mouza: "ধানকোড়া", khatian: "৮৭", area: 8, owner: "করিম শেখ", verdict: "amber",
    head: "হলুদ: সতর্ক থাকুন — দাগে মামলা চলছে", en: "Amber: caution — a civil suit is pending",
    say: "হলুদ সংকেত। দুইশো বারো নম্বর দাগে একটি দেওয়ানি মামলা চলছে। মামলা শেষ না হওয়া পর্যন্ত টাকা দেবেন না।",
    shares: [["free", 8, "করিম শেখের নিজের অংশ — ৮ শতক"]],
    checks: [["ok", "খতিয়ানে মালিকের নাম মিলেছে"], ["ok", "কোনো বায়না বা বন্ধক নেই"], ["warn", "দেওয়ানি মামলা ১৪৭/২০২৫ চলমান — মানিকগঞ্জ যুগ্ম জেলা জজ আদালত"], ["warn", "ভূমি কর ২০২৫-২৬ বকেয়া (৳৩২০)"]],
    timeline: [["CS", "১৯৪০", "ধানকোড়া জমিদারি"], ["SA", "১৯৬২", "হাশেম শেখ"], ["RS", "১৯৮৫", "হাশেম শেখ"], ["BS", "২০১০", "করিম শেখ — ৮ শতক"]],
    law: "দেওয়ানি কার্যবিধি ১৯০৮, ধারা ৫২ (মামলা চলাকালে হস্তান্তর)",
  },
  88: {
    mouza: "ফুকুরহাটি", khatian: "২০৫", area: 12, owner: "সেলিনা আক্তার (ওয়ারিশ)", verdict: "green",
    head: "সবুজ: রেকর্ড পরিষ্কার", en: "Green: the records are clean",
    say: "সবুজ সংকেত। আটাশি নম্বর দাগের রেকর্ড পরিষ্কার। তবু দলিলের আগে নিজে জমি দেখে নিন।",
    shares: [["free", 12, "সেলিনা আক্তার — ওয়ারিশ সূত্রে ১২ শতক"]],
    checks: [["ok", "খতিয়ানে মালিকের নাম মিলেছে"], ["ok", "কোনো বিক্রি, বায়না বা বন্ধক নেই"], ["ok", "কোনো মামলা নেই"], ["ok", "ভূমি কর ২০২৬-২৭ পর্যন্ত পরিশোধিত"]],
    timeline: [["CS", "১৯৪০", "রমজান আলী"], ["SA", "১৯৬২", "রমজান আলী"], ["RS", "১৯৮৫", "আব্দুল হালিম"], ["BS", "২০১০", "আব্দুল হালিম — ১২ শতক"], ["ওয়ারিশ", "২০২৬", "সেলিনা আক্তার"]],
    law: "মুসলিম উত্তরাধিকার আইন অনুযায়ী ওয়ারিশ সনদ যাচাই হয়েছে",
  },
};

const OFFICES = [
  { name: "সাব-রেজিস্ট্রার", en: "Sub-Registrar", confirm: "আমি মূল দলিল তল্লাশি বইয়ের সাথে মিলিয়ে দেখেছি।", next: "অনুমোদন — ইউনিয়ন ভূমি অফিসে পাঠান" },
  { name: "ইউনিয়ন ভূমি অফিস", en: "Union Land Office", confirm: "আমি সরেজমিনে দখল দেখেছি এবং ভূমি কর যাচাই করেছি।", next: "অনুমোদন — এসি ল্যান্ডে পাঠান",
    checks: [["ok", "ধাপ ১: সাব-রেজিস্ট্রারের যাচাই সম্পন্ন"], ["ok", "ভূমি উন্নয়ন কর পরিশোধিত"], ["ok", "পাশের দাগের মালিকদের কোনো আপত্তি নেই"], ["ok", "দখলের ছবি জিপিএস-সহ জমা হয়েছে"]] },
  { name: "এসি ল্যান্ড", en: "AC Land", confirm: "শুনানি হয়েছে, কেউ আপত্তি করেনি।", next: "চূড়ান্ত অনুমোদন — খতিয়ান হালনাগাদ",
    checks: [["ok", "ধাপ ১ ও ২ সম্পন্ন"], ["ok", "শুনানির নোটিশ এসএমএসে পাঠানো হয়েছে"], ["ok", "নির্ধারিত ফি ৳১,১৭০ অনলাইনে পরিশোধিত"], ["ok", "আপত্তির সময় (৭ দিন) শেষ"]] },
];

const CASES = {
  "MUT-2026-0003": {
    kind: "বিক্রয় দলিলে নামজারি", applicant: "জামাল মিয়া", plot: 145, received: "২৮ নভেম্বর", start: 0,
    deed: [["দলিল নং", "৫০০১/২০২৬", 99], ["তারিখ", "২৮ নভেম্বর ২০২৬", 98], ["বিক্রেতা", "মোঃ রহিম উদ্দিন", 97], ["ক্রেতা", "জামাল মিয়া", 98], ["মৌজা / দাগ", "নয়াপাড়া / ১৪৫", 96], ["পরিমাণ", "১০ শতক", 99]],
    deedText: ["সাফ কবলা দলিল", "দলিল নং ৫০০১/২০২৬ · সাটুরিয়া সাব-রেজিস্ট্রি অফিস", "বিক্রেতা: মোঃ রহিম উদ্দিন · ক্রেতা: জামাল মিয়া", "মৌজা নয়াপাড়া, দাগ ১৪৫, পরিমাণ ১০ শতক"],
    checks: [["ok", "দলিল নিবন্ধন বইয়ে আছে"], ["ok", "বিক্রেতার বিক্রয়যোগ্য অংশ ১০ শতক — যথেষ্ট"], ["ok", "দাগে কোনো চলমান মামলা নেই"], ["ok", "ভূমি কর ২০২৬-২৭ পর্যন্ত পরিশোধিত"], ["warn", "একই জমি ১৫ শতক বিক্রির আগের চেষ্টা আটকানো হয়েছিল"]],
  },
  "MUT-2026-0007": {
    kind: "বিক্রয় দলিলে নামজারি", applicant: "ফাতেমা বেগম", plot: 212, received: "১ ডিসেম্বর", start: 0,
    deed: [["দলিল নং", "৫০৪২/২০২৬", 98], ["তারিখ", "১ ডিসেম্বর ২০২৬", 97], ["বিক্রেতা", "করিম শেখ", 99], ["ক্রেতা", "ফাতেমা বেগম", 97], ["মৌজা / দাগ", "ধানকোড়া / ২১২", 95], ["পরিমাণ", "১৫ শতক", 98]],
    deedText: ["সাফ কবলা দলিল", "দলিল নং ৫০৪২/২০২৬ · সাটুরিয়া সাব-রেজিস্ট্রি অফিস", "বিক্রেতা: করিম শেখ · ক্রেতা: ফাতেমা বেগম", "মৌজা ধানকোড়া, দাগ ২১২, পরিমাণ ১৫ শতক"],
    checks: [["ok", "দলিল নিবন্ধন বইয়ে আছে"], ["bad", "বিক্রেতার অংশ মাত্র ৮ শতক, দলিলে ১৫ শতক — নিজের অংশের বেশি বিক্রি"], ["warn", "দেওয়ানি মামলা ১৪৭/২০২৫ চলমান"], ["warn", "ভূমি কর ২০২৫-২৬ বকেয়া"]],
    block: "নিজের অংশের বেশি বিক্রি (৮ শতকের জায়গায় ১৫ শতক)",
  },
  "MUT-2026-0009": {
    kind: "ওয়ারিশ সূত্রে নামজারি", applicant: "সেলিনা আক্তার", plot: 88, received: "২০ নভেম্বর", start: 1,
    deed: [["সনদ", "ওয়ারিশ সনদ ৩১৪/২০২৬", 97], ["মৃত মালিক", "আব্দুল হালিম", 98], ["ওয়ারিশ", "সেলিনা আক্তার", 98], ["মৌজা / দাগ", "ফুকুরহাটি / ৮৮", 96], ["পরিমাণ", "১২ শতক", 99]],
    deedText: ["ওয়ারিশ সনদ", "সনদ নং ৩১৪/২০২৬ · ফুকুরহাটি ইউনিয়ন পরিষদ", "মৃত: আব্দুল হালিম · ওয়ারিশ: সেলিনা আক্তার", "মৌজা ফুকুরহাটি, দাগ ৮৮, পরিমাণ ১২ শতক"],
    checks: [["ok", "ওয়ারিশ সনদ ইউনিয়ন পরিষদের রেজিস্টারে আছে"], ["ok", "অন্য কোনো ওয়ারিশের আপত্তি নেই"], ["ok", "দাগে কোনো মামলা নেই"]],
  },
};
const FEES = [["কোর্ট ফি (আবেদন)", 20], ["নোটিশ জারি ফি", 50], ["রেকর্ড সংশোধন ফি", 1000], ["খতিয়ানের কপি", 100]];

/* ---------------- state ---------------- */
const KEY = "bhumisathi-aethermind";
const fresh = () => ({ stage: Object.fromEntries(Object.entries(CASES).map(([id, c]) => [id, c.start])), blocked: {}, log: {}, complaints: 0 });
let state;
try { state = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { state = fresh(); }
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const now = () => new Date().toLocaleString("bn-BD", { timeZone: "Asia/Dhaka", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
function logEvent(id, text) { (state.log[id] ||= []).push([now(), text]); save(); }

/* ---------------- ui helpers ---------------- */
function toast(text, kind = "ok") {
  const t = document.createElement("div");
  t.className = `toast ${kind}`;
  t.textContent = text;
  $("#toasts").append(t);
  setTimeout(() => t.classList.add("out"), 3200);
  setTimeout(() => t.remove(), 3700);
}
const ICON = { ok: "✓", warn: "!", bad: "✕" };
const checkList = (list) => `<ul class="checks">${list.map(([k, t]) => `<li class="${k}"><i>${ICON[k]}</i>${t}</li>`).join("")}</ul>`;

let bnVoice = null;
function loadVoices() { bnVoice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("bn")) || null; }
if ("speechSynthesis" in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function speak(text) {
  if (!("speechSynthesis" in window)) return toast("এই ব্রাউজারে পড়ে শোনানো যায় না", "warn");
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "bn-BD";
  if (bnVoice) u.voice = bnVoice;
  u.rate = 0.95;
  speechSynthesis.speak(u);
  if (!bnVoice) toast("বাংলা ভয়েস না থাকলে ব্রাউজারের ডিফল্ট ভয়েসে পড়বে", "warn");
}

/* ---------------- router ---------------- */
const screens = $$(".screen");
const links = $$("nav a");
let current = "";
function route() {
  const [id, arg] = (location.hash || "#home").slice(1).split("/");
  const target = screens.some((s) => s.id === id) ? id : "home";
  screens.forEach((s) => s.classList.toggle("active", s.id === target));
  links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#${target}`));
  if (target !== current) window.scrollTo({ top: 0, behavior: "instant" });
  current = target;
  if (target === "home") countUp();
  if (target === "check" && arg) runCheck(decodeURIComponent(arg));
  if (target === "desk") renderDesk();
  if (target === "track") renderTrack(arg ? decodeURIComponent(arg) : $("#trackId").value || "MUT-2026-0003");
  if (target === "dashboard") renderDashboard();
  if (target === "ask") startChat();
  feedTimer(target === "dashboard");
}
window.addEventListener("hashchange", route);

/* ---------------- home ---------------- */
let counted = false;
function countUp() {
  if (counted) return;
  counted = true;
  $$("#stats b[data-count]").forEach((b) => {
    const end = Number(b.dataset.count), suf = b.dataset.suffix || "";
    const t0 = performance.now(), dur = reduced ? 1 : 1100;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      b.textContent = bn(Math.round(end * (1 - Math.pow(1 - p, 3)))) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
$("#quickForm").addEventListener("submit", (e) => {
  e.preventDefault();
  location.hash = `#check/${toEn($("#quickPlot").value.trim()) || "145"}`;
});
$$("[data-voice]").forEach((a) => a.addEventListener("click", () => setTimeout(() => $("#mic").click(), 350)));

/* ---------------- plot check ---------------- */
let checkRun = 0;
async function runCheck(raw) {
  const no = toEn(raw).replace(/\D/g, "");
  $("#checkPlot").value = bn(no);
  const out = $("#report");
  const run = ++checkRun;
  const plot = PLOTS[no];
  out.innerHTML = `<div class="scan card"><p class="reading">রেকর্ড মেলানো হচ্ছে…</p><ul class="sources">${["CS খতিয়ান", "SA খতিয়ান", "RS খতিয়ান", "BS খতিয়ান", "দলিল ও বায়না", "মামলা ও বন্ধক"].map((s) => `<li>${s}</li>`).join("")}</ul></div>`;
  for (const li of $$(".sources li", out)) { await wait(160); if (run !== checkRun) return; li.classList.add("done"); }
  await wait(200);
  if (run !== checkRun) return;
  if (!plot) {
    out.innerHTML = `<div class="card empty"><p>দাগ ${bn(no || "—")} এর রেকর্ড পাওয়া যায়নি।</p><p class="en">No record for this plot. Try plot ১৪৫, ২১২ or ৮৮.</p></div>`;
    return;
  }
  const total = plot.area;
  const used = plot.shares.reduce((a, s) => a + (s[0] === "free" ? 0 : s[1]), 0);
  const sellable = total - used;
  out.innerHTML = `
  <article class="report ${plot.verdict}">
    <div class="verdict">
      <span class="light" aria-hidden="true"><i></i><i></i><i></i></span>
      <div><h3>${plot.head}</h3><p class="en">${plot.en}</p></div>
      <button class="btn small" type="button" id="readAloud">🔊 শুনুন</button>
    </div>
    <dl class="facts">
      <div><dt>দাগ</dt><dd>${bn(no)}</dd></div><div><dt>মৌজা</dt><dd>${plot.mouza}</dd></div>
      <div><dt>খতিয়ান</dt><dd>${plot.khatian}</dd></div><div><dt>রেকর্ডের মালিক</dt><dd>${plot.owner}</dd></div>
      <div><dt>মোট জমি</dt><dd>${bn(total)} শতক</dd></div><div><dt>বিক্রয়যোগ্য</dt><dd class="${sellable ? "" : "zero"}">${bn(sellable)} শতক</dd></div>
    </dl>
    <h4>অংশের হিসাব <small>Share ledger</small></h4>
    <div class="sharebar">${plot.shares.map(([k, d, label]) => `<span class="${k}" style="--w:${(d / total) * 100}%" title="${label}">${bn(d)}</span>`).join("")}</div>
    <ul class="legend">${plot.shares.map(([k, d, label]) => `<li class="${k}">${label}</li>`).join("")}</ul>
    <h4>যাচাই <small>Rule checks</small></h4>
    ${checkList(plot.checks)}
    <h4>মালিকানার ধারাবাহিকতা <small>Title chain across surveys</small></h4>
    <ol class="timeline">${plot.timeline.map(([s, y, w]) => `<li><b>${s}</b><span>${y}</span><small>${w}</small></li>`).join("")}</ol>
    <p class="law">📜 সূত্র: ${plot.law}</p>
  </article>`;
  $("#readAloud").addEventListener("click", () => speak(plot.say));
}
$("#checkForm").addEventListener("submit", (e) => { e.preventDefault(); location.hash = `#check/${toEn($("#checkPlot").value.trim())}`; });
$$("[data-plot]").forEach((b) => b.addEventListener("click", () => (location.hash = `#check/${b.dataset.plot}`)));

/* ---------------- officer desk ---------------- */
let office = 0, openCase = null;
const inOffice = (o) => Object.keys(CASES).filter((id) => state.stage[id] === o && !state.blocked[id]);
function updatePill() {
  const n = [0, 1, 2].reduce((a, o) => a + inOffice(o).length, 0);
  $("#inboxPill").textContent = bn(n);
  $("#inboxPill").hidden = n === 0;
}
function renderDesk() {
  $$(".seg button").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.office) === office)));
  const ids = inOffice(office);
  $("#qCount").textContent = bn(ids.length);
  $("#queue").innerHTML = ids.length
    ? ids.map((id) => `<li><button type="button" data-case="${id}" class="${id === openCase ? "on" : ""}"><b>${id}</b><span>${CASES[id].kind}</span><small>${CASES[id].applicant} · দাগ ${bn(CASES[id].plot)} · ${CASES[id].received}</small></button></li>`).join("")
    : `<li class="none">এই অফিসে এখন কোনো মামলা নেই ✓</li>`;
  $$("#queue [data-case]").forEach((b) => b.addEventListener("click", () => openDesk(b.dataset.case)));
  if (!openCase || !ids.includes(openCase)) {
    openCase = null;
    $("#work").innerHTML = `<div class="placeholder"><img src="logo.svg" alt="" width="56" height="56" /><p>বাম দিক থেকে একটি মামলা বেছে নিন।</p><p class="en">Pick a case from the queue.</p></div>`;
  }
  updatePill();
}
$$(".seg button").forEach((b) => b.addEventListener("click", () => { office = Number(b.dataset.office); openCase = null; renderDesk(); }));

const stepper = (n, firstOffice) => {
  const steps = firstOffice ? ["দলিল পড়া", "নিয়ম যাচাই", "নিশ্চিতকরণ", "পাঠানো"] : ["আগের ধাপ", "নিয়ম যাচাই", "নিশ্চিতকরণ", "পাঠানো"];
  return `<ol class="steps">${steps.map((s, i) => `<li class="${i < n ? "on" : ""}">${bn(i + 1)}. ${s}</li>`).join("")}</ol>`;
};

async function openDesk(id) {
  openCase = id;
  renderDesk();
  const c = CASES[id], o = OFFICES[office], w = $("#work");
  const head = `<div class="whead"><div><b>${id}</b> · ${c.kind}<small>${o.name} · ধাপ ${bn(office + 1)}/৩</small></div><a class="btn small" href="#track/${id}">নাগরিক কী দেখছেন →</a></div>`;
  if (office === 0) {
    w.innerHTML = `${head}${stepper(1, true)}
      <div class="deedwrap"><div class="deed scanning">${c.deedText.map((l, i) => `<p class="${i ? "" : "deed-h"}">${l}</p>`).join("")}<span class="beam"></span></div>
      <div><p class="reading" id="rd">দলিল পড়া হচ্ছে…</p><dl class="fields" id="fields"></dl></div></div>`;
    await wait(900);
    if (openCase !== id) return;
    $("#rd").textContent = "পড়া হয়েছে — প্রতিটি তথ্যের নিশ্চয়তা দেখুন";
    $("#rd").classList.add("done");
    for (const [k, v, conf] of c.deed) {
      await wait(180);
      if (openCase !== id) return;
      $("#fields").insertAdjacentHTML("beforeend", `<div><dt>${k}</dt><dd>${v}</dd><meter min="0" max="100" value="${conf}" title="নিশ্চয়তা ${bn(conf)}%"></meter><small>${bn(conf)}% নিশ্চিত</small></div>`);
    }
    $(".deed", w).classList.remove("scanning");
    w.insertAdjacentHTML("beforeend", `<button class="btn primary" id="toChecks">রেকর্ডের সাথে মেলান →</button>`);
    $("#toChecks").addEventListener("click", () => showChecks(id, head));
  } else showChecks(id, head);
}

async function showChecks(id, head) {
  const c = CASES[id], o = OFFICES[office], w = $("#work");
  const list = office === 0 ? c.checks : o.checks;
  const blocking = office === 0 && list.some(([k]) => k === "bad");
  w.innerHTML = `${head}${stepper(2, office === 0)}<ul class="checks" id="chk"></ul><div id="decide"></div>`;
  for (const [k, t] of list) {
    await wait(260);
    if (openCase !== id) return;
    $("#chk").insertAdjacentHTML("beforeend", `<li class="${k} pop"><i>${ICON[k]}</i>${t}</li>`);
  }
  if (blocking) {
    $("#decide").innerHTML = `<div class="alert bad"><b>⛔ সিস্টেম অনুমোদন আটকে দিয়েছে</b><p>${c.block}। এই দলিলে নামজারি হলে একই জমি দুবার বিক্রি হবে।</p></div>
      <div class="row"><button class="btn danger" id="reject">ফেরত পাঠান — কারণসহ নাগরিককে জানান</button><button class="btn" disabled title="আটকানো দলিল অনুমোদন করা যায় না">✓ অনুমোদন</button></div>`;
    $("#reject").addEventListener("click", () => {
      state.blocked[id] = c.block;
      logEvent(id, `সাব-রেজিস্ট্রার ফেরত পাঠিয়েছেন: ${c.block}`);
      toast("⛔ দ্বিতীয় বিক্রি আটকানো হয়েছে — নাগরিককে এসএমএস গেছে", "bad");
      openCase = null;
      renderDesk();
    });
    return;
  }
  $("#decide").innerHTML = `<label class="confirm"><input type="checkbox" id="confirm" /> <span>${o.confirm}<small class="en">The system never approves on its own — the officer confirms.</small></span></label>
    <button class="btn primary" id="approve" disabled>✓ ${o.next}</button>`;
  $("#confirm").addEventListener("change", (e) => {
    $("#approve").disabled = !e.target.checked;
    $$(".steps li", w)[2].classList.toggle("on", e.target.checked);
  });
  $("#approve").addEventListener("click", () => approve(id, head));
}

function approve(id, head) {
  const o = OFFICES[office];
  state.stage[id] = office + 1;
  logEvent(id, `${o.name} অনুমোদন করেছেন`);
  const done = office === 2;
  $("#work").innerHTML = `${head}${stepper(4, office === 0)}
    <div class="success"><span class="big">✓</span><h3>${done ? "নামজারি সম্পন্ন — খতিয়ান হালনাগাদ হয়েছে" : `ধাপ ${bn(office + 1)}/৩ সম্পন্ন`}</h3>
    <p>${done ? "নাগরিক এখন নতুন খতিয়ান ও ডিসিআর ডাউনলোড করতে পারবেন।" : `মামলাটি ${OFFICES[office + 1].name}-এ পাঠানো হয়েছে। নাগরিককে এসএমএস গেছে।`}</p>
    <div class="row"><a class="btn" href="#track/${id}">নাগরিকের ট্র্যাকিং দেখুন →</a>${done ? "" : `<button class="btn primary" id="nextOffice">${OFFICES[office + 1].name}-এর ডেস্কে যান →</button>`}</div></div>`;
  toast(done ? "🎉 নামজারি সম্পন্ন" : `✓ ${OFFICES[office + 1].name}-এ পাঠানো হয়েছে`);
  updatePill();
  $("#qCount").textContent = bn(inOffice(office).length);
  $$("#queue [data-case]").forEach((b) => b.dataset.case === id && b.closest("li").classList.add("leaving"));
  const nx = $("#nextOffice");
  if (nx) nx.addEventListener("click", () => { office += 1; renderDesk(); openDesk(id); });
}

/* ---------------- track ---------------- */
$("#trackChips").innerHTML = Object.keys(CASES).map((id) => `<button type="button" data-track="${id}">${id}</button>`).join("");
$$("[data-track]").forEach((b) => b.addEventListener("click", () => (location.hash = `#track/${b.dataset.track}`)));
$("#trackForm").addEventListener("submit", (e) => { e.preventDefault(); location.hash = `#track/${$("#trackId").value.trim().toUpperCase()}`; });
let complaintFor = null;
function renderTrack(id) {
  id = id.toUpperCase();
  $("#trackId").value = id;
  const c = CASES[id], out = $("#trackOut");
  if (!c) { out.innerHTML = `<div class="card empty"><p>এই নম্বরে কোনো আবেদন পাওয়া যায়নি।</p><p class="en">Try one of the case numbers above.</p></div>`; return; }
  const st = state.stage[id], blocked = state.blocked[id];
  const total = FEES.reduce((a, f) => a + f[1], 0);
  const status = (i) => (blocked && i === 0 ? "stop" : i < st ? "done" : i === st && !blocked ? "now" : "");
  const label = (i) => ({ done: "অনুমোদিত", now: "চলছে", stop: "ফেরত পাঠানো হয়েছে", "": "অপেক্ষায়" })[status(i)];
  const events = [[c.received, "আবেদন জমা হয়েছে — ফি অনলাইনে পরিশোধিত"], ...(c.start > 0 ? [[c.received, "ধাপ ১ সম্পন্ন (ওয়ারিশ সনদ যাচাই)"]] : []), ...(state.log[id] || [])];
  out.innerHTML = `
  <div class="card tcard">
    <div class="thead"><div><b>${id}</b> · ${c.kind}<small>আবেদনকারী: ${c.applicant} · দাগ ${bn(c.plot)}</small></div>
      <span class="badge ${blocked ? "bad" : st >= 3 ? "ok" : "now"}">${blocked ? "ফেরত" : st >= 3 ? "সম্পন্ন" : `ধাপ ${bn(st + 1)}/৩`}</span></div>
    <div class="progress"><i style="--w:${blocked ? 0 : (st / 3) * 100}%"></i></div>
    <ol class="chain">${OFFICES.map((o, i) => `<li class="${status(i)}"><b>ধাপ ${bn(i + 1)} · ${o.name}</b><span>${label(i)}</span><small>${o.en}</small></li>`).join("")}</ol>
    ${blocked ? `<div class="alert bad"><b>কেন ফেরত:</b> ${blocked}। নিজের অংশের বেশি জমি কেউ বিক্রি করতে পারেন না — আপনার টাকা রক্ষা পেয়েছে।</div>` : ""}
    ${st >= 3 ? `<div class="alert ok"><b>🎉 নামজারি সম্পন্ন।</b> নতুন খতিয়ান ও ডিসিআর প্রস্তুত।</div>` : ""}
  </div>
  <div class="tgrid">
    <div class="card"><h3>ঘটনাক্রম <small>Timeline</small></h3><ul class="events">${events.map(([t, x]) => `<li><time>${t}</time>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card"><h3>নির্ধারিত ফি <small>Fixed fees, paid online</small></h3>
      <table class="tbl fees">${FEES.map(([n, a]) => `<tr><td>${n}</td><td>৳${bn(a.toLocaleString("en-IN"))}</td></tr>`).join("")}<tr class="sum"><td>মোট</td><td>৳${bn(total.toLocaleString("en-IN"))}</td></tr></table>
      <p class="note">🛡️ এর বাইরে কেউ এক টাকাও চাইলে অভিযোগ করুন। কোনো অফিস নিজের পালার আগে কাজ করতে পারে না।</p>
      <button class="btn warnbtn" type="button" id="complain">⚠ বেনামি অভিযোগ করুন</button>
    </div>
  </div>`;
  $("#complain").addEventListener("click", () => openModal(id));
}

function openModal(id) {
  complaintFor = id;
  $("#modal").classList.remove("hidden");
  $("#modal input[type=radio]").focus();
}
const closeModal = () => $("#modal").classList.add("hidden");
$("#mClose").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => e.target.id === "modal" && closeModal());
document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
$("#complaintForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const kind = $("#complaintForm input[name=kind]:checked").value;
  state.complaints += 1;
  const ref = `CMP-${String(41 + state.complaints).padStart(4, "0")}`;
  logEvent(complaintFor, `বেনামি অভিযোগ ${ref}: ${kind} — এসি ল্যান্ড অফিস ৭ দিনের মধ্যে জানাবে`);
  closeModal();
  $("#mText").value = "";
  toast(`অভিযোগ গ্রহণ করা হয়েছে · ${ref}`);
  renderTrack(complaintFor);
});

/* ---------------- dashboard ---------------- */
const UNIONS = {
  all: { q: [12, 7, 5], days: [1.2, 3.4, 6.1], blocked: 3, done: 148 },
  sadar: { q: [5, 3, 2], days: [1.0, 2.9, 5.4], blocked: 1, done: 61 },
  dhankora: { q: [4, 2, 2], days: [1.4, 4.1, 6.8], blocked: 2, done: 47 },
  fukurhati: { q: [3, 2, 1], days: [1.1, 3.2, 6.0], blocked: 0, done: 40 },
};
function renderDashboard() {
  const u = UNIONS[$("#union").value];
  const moved = [0, 1, 2].map((o) => inOffice(o).length);
  const extraBlocked = Object.keys(state.blocked).length;
  const doneExtra = Object.values(state.stage).filter((s) => s >= 3).length;
  const tiles = [
    [u.q[0] + moved[0], "সাব-রেজিস্ট্রারের কাছে", ""], [u.q[1] + moved[1], "ইউনিয়ন ভূমি অফিসে", ""], [u.q[2] + moved[2], "এসি ল্যান্ডের কাছে", ""],
    [u.blocked + extraBlocked, "দ্বিতীয় বিক্রি আটকানো", "red"], [u.done + doneExtra, "এ মাসে নামজারি সম্পন্ন", "green"], [state.complaints, "নতুন অভিযোগ", state.complaints ? "amber" : ""],
  ];
  $("#tiles").innerHTML = tiles.map(([n, l, k]) => `<div class="${k}"><b>${bn(n)}</b><span>${l}</span></div>`).join("");
  const max = 8;
  $("#bars").innerHTML = OFFICES.map((o, i) => `<div class="bar"><span>${o.name}</span><div class="track"><i style="--w:${(u.days[i] / max) * 100}%">${bn(u.days[i].toFixed(1))} দিন</i></div></div>`).join("")
    + `<div class="bar total"><span>মোট</span><div class="track"><i style="--w:${(u.days.reduce((a, b) => a + b) / 28) * 100}%">${bn(u.days.reduce((a, b) => a + b).toFixed(1))} দিন · লক্ষ্য ২৮</i></div></div>`;
  $("#overdue").innerHTML = [["MUT-2026-0001", 2, 9], ["MUT-2026-0005", 1, 6], ["MUT-2026-0011", 2, 8]].map(([id, o, d]) => `<tr><td>${id}</td><td>${OFFICES[o].name}</td><td><span class="badge bad">${bn(d)} দিন</span></td><td><button class="btn small" type="button" data-remind="${id}">তাগিদ দিন</button></td></tr>`).join("");
  $$("[data-remind]").forEach((b) => b.addEventListener("click", () => { b.disabled = true; b.textContent = "পাঠানো ✓"; toast(`${b.dataset.remind}: অফিসারকে তাগিদ পাঠানো হয়েছে`); }));
  if (!$("#feed").children.length) FEED.slice(0, 4).forEach(addFeed);
}
$("#union").addEventListener("change", renderDashboard);
const FEED = [
  ["ok", "MUT-2026-0014 · সাব-রেজিস্ট্রার অনুমোদন করেছেন"], ["bad", "দাগ ৩০৭ · নিজের অংশের বেশি বিক্রি আটকানো"], ["ok", "MUT-2026-0012 · নামজারি সম্পন্ন"],
  ["now", "MUT-2026-0016 · নতুন আবেদন, দলিল পড়া হয়েছে"], ["warn", "দাগ ৫৫ · ভূমি কর বকেয়া — নাগরিককে জানানো হয়েছে"], ["ok", "MUT-2026-0010 · ইউনিয়ন ভূমি অফিস অনুমোদন করেছে"],
  ["now", "MUT-2026-0017 · শুনানির নোটিশ এসএমএসে গেছে"],
];
let feedI = 4, feedT = null;
function addFeed([k, t]) {
  const li = document.createElement("li");
  li.className = k;
  li.innerHTML = `<time>${new Date().toLocaleTimeString("bn-BD", { timeZone: "Asia/Dhaka", hour: "numeric", minute: "2-digit" })}</time>${t}`;
  $("#feed").prepend(li);
  while ($("#feed").children.length > 6) $("#feed").lastElementChild.remove();
}
function feedTimer(on) {
  clearInterval(feedT);
  if (on && !reduced) feedT = setInterval(() => addFeed(FEED[feedI++ % FEED.length]), 3500);
}

/* ---------------- sathi chat ---------------- */
let chatStarted = false;
function bubble(who, html) {
  const p = document.createElement("div");
  p.className = `msg ${who}`;
  p.innerHTML = html;
  $("#msgs").append(p);
  $("#msgs").scrollTop = $("#msgs").scrollHeight;
  return p;
}
async function botSay(html, sayText) {
  const typing = bubble("bot typing", "<i></i><i></i><i></i>");
  await wait(700);
  typing.remove();
  const b = bubble("bot", html + (sayText ? ` <button type="button" class="link say">🔊 শুনুন</button>` : ""));
  if (sayText) $(".say", b).addEventListener("click", () => speak(sayText));
  return b;
}
function startChat() {
  if (chatStarted) return;
  chatStarted = true;
  botSay("আসসালামু আলাইকুম! আমি সাথী। জমি, দাগ, নামজারির ফি বা আপনার আবেদন নিয়ে বাংলায় জিজ্ঞেস করুন — লিখে বা 🎤 চেপে বলে।");
}
function answerPlot(no) {
  const p = PLOTS[no];
  if (!p) return botSay(`দাগ ${bn(no)} এর রেকর্ড আমার কাছে নেই। দাগ ১৪৫, ২১২ বা ৮৮ জিজ্ঞেস করে দেখুন।`);
  const color = { red: "🔴", amber: "🟡", green: "🟢" }[p.verdict];
  const sellable = p.area - p.shares.reduce((a, s) => a + (s[0] === "free" ? 0 : s[1]), 0);
  return botSay(`${color} <b>${p.head}।</b> মালিক ${p.owner}, মোট ${bn(p.area)} শতক, বিক্রয়যোগ্য ${bn(sellable)} শতক।<br /><small>সূত্র: ${p.law}</small><br /><a href="#check/${no}">পুরো রিপোর্ট দেখুন →</a>`, p.say);
}
async function confirmPlot(no) {
  const b = await botSay(`আপনি কি <b>${bn(no)} নম্বর দাগ</b> বলেছেন?<span class="yn"><button type="button" class="btn small primary">হ্যাঁ</button><button type="button" class="btn small">না</button></span>`);
  const [yes, no_] = $$(".yn button", b);
  yes.addEventListener("click", () => { $(".yn", b).remove(); bubble("me", "হ্যাঁ"); answerPlot(no); }, { once: true });
  no_.addEventListener("click", () => { $(".yn", b).remove(); bubble("me", "না"); botSay("ঠিক আছে, আবার দাগ নম্বরটি বলুন বা লিখুন।"); }, { once: true });
}
function reply(q, viaVoice) {
  const t = toEn(q);
  const num = (t.match(/\d+/) || [])[0];
  const wordNum = /একশো পঁয়তাল্লিশ/.test(q) ? "145" : null;
  const caseId = (t.toUpperCase().match(/MUT-\d{4}-\d{4}/) || [])[0];
  if (caseId || /আবেদন|কোথায়|ট্র্যাক|অবস্থা/.test(q)) {
    const id = caseId && CASES[caseId] ? caseId : "MUT-2026-0003";
    const st = state.stage[id], bl = state.blocked[id];
    const where = bl ? `ফেরত পাঠানো হয়েছে — ${bl}` : st >= 3 ? "সম্পন্ন — নতুন খতিয়ান প্রস্তুত" : `ধাপ ${bn(st + 1)}/৩ — এখন ${OFFICES[st].name}-এ`;
    return botSay(`আবেদন <b>${id}</b>: ${where}।<br /><a href="#track/${id}">প্রতিটি ধাপ দেখুন →</a>`, `আপনার আবেদন ${bl ? "ফেরত পাঠানো হয়েছে" : st >= 3 ? "সম্পন্ন" : `এখন ${OFFICES[st].name}-এ আছে`}।`);
  }
  if (/ফি|টাকা লাগে|খরচ|কত টাকা/.test(q))
    return botSay(`নামজারির মোট সরকারি ফি <b>৳১,১৭০</b> — সব অনলাইনে:<br />${FEES.map(([n, a]) => `• ${n}: ৳${bn(a.toLocaleString("en-IN"))}`).join("<br />")}<br /><small>এর বেশি কেউ চাইলে তা ঘুষ।</small>`, "নামজারির মোট ফি এক হাজার একশো সত্তর টাকা। সবই অনলাইনে দেওয়া যায়।");
  if (/ঘুষ|দালাল|অভিযোগ|টাকা চা/.test(q))
    return botSay(`টাকা দেবেন না। <b>ট্র্যাক</b> পাতায় “বেনামি অভিযোগ” চাপুন — অফিসার জানবেন না কে জানিয়েছে, আর এসি ল্যান্ড অফিস ৭ দিনের মধ্যে উত্তর দেবে।<br /><a href="#track/MUT-2026-0003">অভিযোগ করুন →</a>`, "টাকা দেবেন না। ট্র্যাক পাতায় বেনামি অভিযোগ করুন।");
  const plot = wordNum || num;
  if (plot) return viaVoice ? confirmPlot(plot) : answerPlot(plot);
  return botSay("দুঃখিত, প্রশ্নটি বুঝিনি। নিচের যেকোনো প্রশ্ন চেপে দেখুন, বা দাগ নম্বর লিখুন।");
}
function ask(q, viaVoice = false) {
  if (!q.trim()) return;
  bubble("me", esc(q) + (viaVoice ? ` <small>🎤</small>` : ""));
  reply(q, viaVoice);
}
$("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); ask($("#chatIn").value); $("#chatIn").value = ""; });
$$("[data-q]").forEach((b) => b.addEventListener("click", () => ask(b.dataset.q)));
$("#mic").addEventListener("click", async () => {
  const mic = $("#mic");
  if (mic.classList.contains("listening")) return;
  startChat();
  mic.classList.add("listening");
  $("#chatIn").placeholder = "শুনছি… বলুন";
  await wait(1700);
  mic.classList.remove("listening");
  $("#chatIn").placeholder = "বাংলায় প্রশ্ন লিখুন…";
  ask("একশো পঁয়তাল্লিশ নম্বর দাগের জমি কেনা নিরাপদ?", true);
});

/* ---------------- reset ---------------- */
$("#reset").addEventListener("click", () => {
  state = fresh();
  save();
  office = 0; openCase = null;
  $("#feed").innerHTML = "";
  toast("সব মামলা শুরুর অবস্থায় ফিরেছে");
  route();
  updatePill();
});

updatePill();
route();
