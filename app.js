/* State */
const KEY = "allemandmola_v2";
const DEFAULT = {
  done: {}, scores: {}, streak: 0, lastDone: "", savedWords: [], hardWords: [],
  level: "A1", rate: 0.9, placementDone: false, badgeSeen: []
};
let state = load();
let currentDay = 1;
let step = 0;
let answers = {};
let lexFilter = "all";
let lastFocusedBeforeMenu = null;

function load() {
  try { return { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch { return { ...DEFAULT }; }
}
function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
  const el = document.getElementById("saveStatus");
  if (el) el.textContent = "Sauvegardé sur ce téléphone ✓";
}
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m])); }
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* Navigation */
function show(view) {
  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  $("view-" + view).classList.remove("hidden");
  window.scrollTo({ top: 0 });
  closeMenu();
}
function openMenu() {
  lastFocusedBeforeMenu = document.activeElement;
  $("drawer").classList.add("open");
  $("drawerBackdrop").classList.add("show");
  $("btnMenu").setAttribute("aria-expanded", "true");
  $("drawer").setAttribute("aria-hidden", "false");
}
function closeMenu() {
  $("drawer").classList.remove("open");
  $("drawerBackdrop").classList.remove("show");
  $("btnMenu").setAttribute("aria-expanded", "false");
  $("drawer").setAttribute("aria-hidden", "true");
  if (lastFocusedBeforeMenu && lastFocusedBeforeMenu.focus) lastFocusedBeforeMenu.focus();
}

/* Audio (Web Speech API) */
let voices = [];
let audioQueue = [];
function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
function speak(text, lang, rateOverride) {
  if (!("speechSynthesis" in window)) { toast("Audio non disponible sur ce navigateur"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rateOverride || state.rate;
  u.pitch = 1;
  const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0,2)));
  if (match) u.voice = match;
  speechSynthesis.speak(u);
}
function sayDe(text, rate) { speak(text, "de-DE", rate); }
function sayFr(text) { speak(text, "fr-FR"); }
function speakTeacher(steps, i) {
  i = i || 0;
  if (i >= steps.length) { audioQueue = []; return; }
  const s = steps[i];
  audioQueue = steps;
  const done = () => setTimeout(() => speakTeacher(steps, i + 1), 450);
  const u = new SpeechSynthesisUtterance(s.text);
  u.lang = s.lang === "fr" ? "fr-FR" : "de-DE";
  u.rate = s.rate || state.rate;
  const prefix = s.lang === "fr" ? "fr" : "de";
  const v = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith(prefix));
  if (v) u.voice = v;
  u.onend = () => {
    if (s.lang === "de" && s.repeat) {
      const p = new SpeechSynthesisUtterance("Répétez après moi.");
      p.lang = "fr-FR"; p.rate = state.rate;
      const vf = voices.find((x) => x.lang && x.lang.toLowerCase().startsWith("fr"));
      if (vf) p.voice = vf;
      p.onend = () => setTimeout(() => { sayDe(s.text, 0.75); setTimeout(done, 2600); }, 300);
      speechSynthesis.speak(p);
    } else done();
  };
  u.onerror = done;
  speechSynthesis.speak(u);
}
function stopAudio() { if ("speechSynthesis" in window) speechSynthesis.cancel(); audioQueue = []; }

/* Helpers */
function norm(s) {
  return String(s == null ? "" : s).toLowerCase()
    .replace(/[àâä]/g,"a").replace(/[éèêë]/g,"e").replace(/[îï]/g,"i")
    .replace(/[ôö]/g,"o").replace(/[ùûü]/g,"u").replace(/ß/g,"ss")
    .replace(/[.,!?;:«»"'()\-]/g,"").replace(/\s+/g," ").trim();
}
function accepted(ex, given) {
  const g = norm(given);
  const list = [ex.answer].concat(ex.altAnswers || []);
  return list.some((a) => norm(a) === g);
}
function allLessons() { return (window.COURSE && window.COURSE.lessons) || []; }
function getLesson(day) { return allLessons().find((l) => l.day === day) || allLessons()[0]; }
function nextDay() {
  for (const l of allLessons()) if (!state.done[l.day]) return l.day;
  return allLessons()[allLessons().length - 1].day;
}
function dateKey(d) { return d.toISOString().slice(0,10); }
function updateStreak() {
  const today = dateKey(new Date());
  if (state.lastDone === today) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  state.streak = state.lastDone === dateKey(y) ? (state.streak || 0) + 1 : 1;
  state.lastDone = today;
}
function isSaved(de) { return state.savedWords.includes(de); }
function isHard(de) { return state.hardWords.includes(de); }
function toggleSaved(de) {
  const i = state.savedWords.indexOf(de);
  if (i >= 0) state.savedWords.splice(i,1); else state.savedWords.push(de);
  save(); toast(i >= 0 ? "Mot retiré de « Mes mots »" : "Mot ajouté à « Mes mots » ☆");
}
function hardWord(word) {
  const w = String(word).trim();
  if (!w || state.hardWords.includes(w)) return;
  state.hardWords.push(w); save();
}

/* Home */
function renderHome() {
  const d = nextDay();
  currentDay = d;
  const l = getLesson(d);
  $("homeDayTitle").textContent = "Jour " + d + " : " + l.title;
  $("homeDayLead").textContent = l.goal;
  $("statStreak").textContent = state.streak || 0;
  $("statDone").textContent = Object.keys(state.done).length;
  $("statWords").textContent = state.hardWords.length;
  const doneCount = Object.keys(state.done).filter((k) => +k <= 30).length;
  const pct = Math.min(100, Math.round(doneCount / 30 * 100));
  $("progressText").textContent = doneCount + " / 30 jours (A1)";
  $("progressPct").textContent = pct + "%";
  $("progressFill").style.width = pct + "%";
  $("pillLevel").textContent = "Niveau " + state.level;

  const grid = $("dayGrid");
  grid.innerHTML = "";
  allLessons().forEach((les) => {
    const b = document.createElement("button");
    b.className = "day-card" + (state.done[les.day] ? " done" : "") + (les.day === d ? " current" : "");
    b.innerHTML = '<div class="day-num">' + (les.isReview ? "RÉVISION" : "JOUR " + les.day) + '</div>' +
      '<div class="day-name">' + esc(les.title) + '</div>' +
      '<div class="day-status">' + (state.done[les.day] ? "✓ Terminé" + (state.scores[les.day] != null ? " • " + state.scores[les.day] + "/10" : "") : (les.day === d ? "▶ À commencer" : "À venir")) + '</div>';
    b.onclick = () => openLesson(les.day);
    grid.appendChild(b);
  });

  const plan = $("planA1");
  if (plan) {
    plan.innerHTML = "";
    allLessons().forEach((les) => {
      const row = document.createElement("button");
      row.className = "day-card";
      row.style.width = "100%"; row.style.margin = "6px 0";
      row.innerHTML = '<div class="day-num">' + (les.isReview ? "RÉVISION HEBDO" : "JOUR " + les.day) + '</div>' +
        '<div class="day-name">' + esc(les.title) + '</div>' +
        '<div class="day-status">' + (state.done[les.day] ? "✓ Terminé" : "1 heure • format Goethe A1") + '</div>';
      row.onclick = () => openLesson(les.day);
      plan.appendChild(row);
    });
  }
}

/* Lesson */
const STEP_NAMES = ["Rappel", "Vocabulaire", "Grammaire", "Écoute & répétition", "Exercices", "Mini-test"];
function openLesson(day) {
  stopAudio(); currentDay = day; step = 0; answers = {};
  const l = getLesson(day);
  $("lessonMeta").textContent = l.level + " • Jour " + l.day + (l.isReview ? " • Révision" : "") + " / 7";
  $("lessonTitle").textContent = l.title;
  $("lessonGoal").textContent = l.goal;
  renderStep();
  show("lesson");
}
function renderTabs() {
  const tabs = $("stepTabs"); tabs.innerHTML = "";
  STEP_NAMES.forEach((n, i) => {
    const b = document.createElement("button");
    b.className = "step-tab" + (i === step ? " active" : "") + (answers["step" + i] ? " done" : "");
    b.textContent = (i+1) + ". " + n;
    b.onclick = () => { step = i; renderStep(); };
    tabs.appendChild(b);
  });
  $("lessonStepLabel").textContent = "Étape " + (step+1) + "/6";
  $("lessonStepName").textContent = STEP_NAMES[step];
  $("lessonProgressFill").style.width = ((step+1)/6*100) + "%";
  $("btnPrevStep").disabled = step === 0;
  $("btnNextStep").textContent = step === 5 ? "Terminer la leçon →" : "Suivant →";
}
function speakBtn(text, lang, small) {
  return '<button class="icon-speak' + (small ? " sm" : "") + '" data-speak="' + esc(text) + '" data-lang="' + lang + '" aria-label="Écouter">🔊</button>';
}
function starBtn(de) {
  return '<button class="star-btn' + (isSaved(de) ? " saved" : "") + '" data-star="' + esc(de) + '" aria-label="Sauvegarder le mot">' + (isSaved(de) ? "★" : "☆") + '</button>';
}
function renderStep() {
  renderTabs();
  const l = getLesson(currentDay);
  const c = $("lessonContent");
  if (step === 0) c.innerHTML = renderRecall(l);
  else if (step === 1) c.innerHTML = renderVocab(l);
  else if (step === 2) c.innerHTML = renderGrammar(l);
  else if (step === 3) c.innerHTML = renderListen(l);
  else if (step === 4) c.innerHTML = renderExercise(l, false);
  else c.innerHTML = renderExercise(l, true);
  bindLessonEvents();
}
function renderRecall(l) {
  const r = l.review;
  if (!r) return '<div class="block-title"><span class="time-badge">5 min</span><h2>Rappel</h2></div>' +
    '<p>Bienvenue ! Aujourd\'hui : <strong>' + esc(l.title) + '</strong>.</p>' +
    '<p class="muted">Prends une minute pour te rappeler ce que tu as déjà vu. Tu peux écouter le prof.</p>' +
    '<div class="phrase-box"><div class="phrase-row"><div class="phrase-body"><div class="phrase-de">Guten Tag! Ich heiße…</div><div class="phrase-fr">Bonjour ! Je m\'appelle…</div></div>' + speakBtn("Guten Tag! Ich heiße Amina.", "de") + '</div></div>' +
    '<button class="btn secondary" id="revealRecall">👀 Voir la réponse du rappel</button>' +
    '<div class="answer-reveal" id="recallAnswer" style="display:none">Guten Tag ! / Ich heiße…</div>' +
    '<p class="tip-box">Appuie sur <strong>Suivant</strong> quand tu es prêt. Ce rappel sert à réveiller ta mémoire, pas à te noter.</p>';
  return '<div class="block-title"><span class="time-badge">5 min</span><h2>Rappel de la veille</h2></div>' +
    '<div class="phrase-box"><p><strong>Question :</strong> ' + esc(r.prompt) + '</p>' +
    '<button class="btn secondary" id="revealRecall">👀 Voir la réponse</button>' +
    '<div class="answer-reveal" id="recallAnswer" style="display:none"><strong>' + esc(r.answer) + '</strong></div></div>' +
    '<p class="muted small-note">Essaie de répondre à voix haute avant de regarder. C\'est comme ça que ça rentre.</p>';
}
function renderVocab(l) {
  let html = '<div class="block-title"><span class="time-badge">10 min</span><h2>Vocabulaire nouveau</h2></div>' +
    '<p class="muted">Appuie sur 🔊 pour entendre, ☆ pour garder le mot. La prononciation est écrite en français pour t\'aider.</p><div class="vocab-list">';
  (l.vocab || []).forEach((v) => {
    html += '<div class="vocab-item"><div class="vocab-main"><div class="vocab-de">' + esc(v.de) + '</div>' +
      '<div class="vocab-fr">' + esc(v.fr) + '</div>' +
      '<div class="vocab-meta">' + esc(v.note || "") + ' • prononciation : ' + esc(v.phon || "") + '</div></div>' +
      '<div class="vocab-actions">' + speakBtn(v.de, "de", true) + starBtn(v.de) + '</div></div>';
  });
  html += '</div><button class="btn secondary" id="playAllVocab" style="margin-top:12px">▶ Écouter tous les mots</button>';
  return html;
}
function renderGrammar(l) {
  const g = l.grammar || { title:"", points:[] };
  let html = '<div class="block-title"><span class="time-badge">15 min</span><h2>Grammaire expliquée simplement</h2></div><h3>' + esc(g.title) + '</h3>';
  (g.points || []).forEach((p) => {
    html += '<div class="grammar-point"><h3>' + esc(p.heading) + '</h3><p>' + p.text + '</p>';
    html += '<div style="margin-top:8px">';
    (p.examples || []).forEach((ex) => {
      html += '<div class="example"><div class="phrase-row"><div class="phrase-body"><div class="ex-de">' + esc(ex.de) + '</div><div class="ex-fr">' + esc(ex.fr) + '</div></div>' + speakBtn(ex.de, "de", true) + '</div></div>';
    });
    html += '</div>';
    if (p.warn) html += '<div class="warn-box"><strong>⚠️ Erreur fréquente des francophones :</strong> ' + p.warn + '</div>';
    if (p.tip) html += '<div class="tip-box"><strong>💡 Astuce :</strong> ' + p.tip + '</div>';
    html += '</div>';
  });
  return html;
}
function renderListen(l) {
  const li = l.listen || { items:[] };
  const d = l.dialogue;
  let html = '<div class="block-title"><span class="time-badge">10 min</span><h2>Écoute et répétition</h2></div>' +
    '<p class="muted">Le prof parle en français, dit la phrase en allemand, fait une pause pour que tu répètes, puis traduit. Répète toujours à voix haute.</p>' +
    '<div class="btn-row"><button class="btn primary" id="playTeacher">▶ Écouter le professeur (tout)</button>' +
    '<button class="btn secondary" id="stopAudio">⏸ Pause / arrêt</button></div>' +
    '<div class="setting-row"><label for="rateSelectLesson">Vitesse de la voix</label><select id="rateSelectLesson" class="input">' +
    '<option value="0.7" ' + (state.rate == 0.7 ? "selected" : "") + '>Très lent (débutant)</option>' +
    '<option value="0.9" ' + (state.rate == 0.9 ? "selected" : "") + '>Normal</option>' +
    '<option value="1" ' + (state.rate == 1 ? "selected" : "") + '>Rapide</option></select></div>';
  html += '<h3 style="margin-top:14px">Phrases à répéter</h3>';
  (li.items || []).forEach((it, i) => {
    html += '<div class="phrase-box"><div class="phrase-row"><div class="phrase-body"><div class="phrase-de">' + esc(it.sayDe) + '</div>' +
      '<div class="phrase-fr">' + esc(it.sayFr) + '</div></div>' +
      speakBtn(it.sayDe, "de", true) + '</div>' +
      '<button class="btn secondary" data-teacher="' + i + '" style="margin-top:8px;min-height:40px;padding:8px 12px;font-size:.9rem">🎓 Explication du prof</button>' +
      '<button class="btn secondary" data-repeat="' + esc(it.sayDe) + '" style="margin-top:8px;min-height:40px;padding:8px 12px;font-size:.9rem">🔁 Répéter lentement</button></div>';
  });
  if (d) {
    html += '<h3 style="margin-top:18px">' + esc(d.title) + '</h3><p class="muted">' + esc(d.audioIntro || "") + '</p>' +
      '<button class="btn secondary" id="playDialogue">▶ Écouter le dialogue</button><div class="dialogue" style="margin-top:12px">';
    (d.lines || []).forEach((ln) => {
      html += '<div class="bubble ' + (ln.who === "Amina" ? "b" : "a") + '"><div class="who">' + esc(ln.who) + '</div>' +
        '<div class="de">' + esc(ln.de) + '</div><div class="fr">' + esc(ln.fr) + '</div>' +
        '<div class="speak-line">' + speakBtn(ln.de, "de", true) + '</div></div>';
    });
    html += '</div>';
  }
  window._teacherItems = li.items || [];
  window._dialogue = d;
  return html;
}

/* Exercises */
function makeExercise(ex, idx, isTest) {
  let html = '<div class="exercise" data-ex="' + idx + '"><h3>' + (isTest ? "Question " + (idx+1) : "Exercice " + (idx+1)) + '</h3><p class="q-prompt">' + esc(ex.prompt) + '</p>';
  if (ex.type === "mcq") {
    html += '<div class="choices">';
    (ex.choices || []).forEach((ch, i) => { html += '<button class="choice" data-choice="' + i + '">' + esc(ch) + '</button>'; });
    html += '</div>';
  } else if (ex.type === "fill" || ex.type === "translate") {
    html += '<div class="write-row"><input class="input" type="text" data-input="1" autocomplete="off" spellcheck="false" placeholder="Écris ta réponse ici…">' +
      '<button class="btn secondary" data-check="1">Vérifier</button></div>';
    html += '<div class="btn-row" style="margin-top:8px">' + speakBtn(ex.answer, "de", true) + '</div>';
  } else if (ex.type === "order") {
    html += '<div class="answer-area" data-answer-area>Votre phrase apparaît ici</div><div class="order-chips" data-chips>';
    (ex.words || []).forEach((w, i) => { html += '<button class="chip-word" data-word="' + i + '">' + esc(w) + '</button>'; });
    html += '</div><button class="btn secondary" data-check-order="1">Vérifier l\'ordre</button>';
  } else if (ex.type === "match") {
    html += '<div class="match-grid" data-match>';
    const left = (ex.pairs || []).map((p,i) => ({t:p.a,side:"a",i:i})).concat((ex.pairs||[]).map((p,i)=>({t:p.b,side:"b",i:i})));
    left.sort(() => Math.random() - 0.5).forEach((it, k) => { html += '<button class="match-item" data-side="' + it.side + '" data-match-i="' + it.i + '" data-k="' + k + '">' + esc(it.t) + '</button>'; });
    html += '</div>';
  }
  html += '<div class="feedback" style="display:none"></div></div>';
  return html;
}
function renderExercise(l, isTest) {
  const list = isTest ? (l.test || []) : (l.exercises || []);
  let html = '<div class="block-title"><span class="time-badge">' + (isTest ? "5 min" : "15 min") + '</span><h2>' + (isTest ? "Mini-test de fin de leçon" : "Exercices") + '</h2></div>' +
    '<p class="muted">' + (isTest ? "5 questions. Une note sur 10 et la correction à la fin. Pas de stress : c'est pour voir ce que tu as retenu." : "Fais chaque exercice. Tu peux écouter la réponse avec 🔊.") + '</p>';
  (list || []).forEach((ex, i) => { html += makeExercise(ex, i, isTest); });
  if (isTest) html += '<button class="btn primary" id="finishTest" style="margin-top:14px">✅ Voir ma note et la correction</button><div id="testResult"></div>';
  return html;
}
function feedbackFor(container, ok, explain, correctText) {
  const fb = container.querySelector(".feedback");
  fb.style.display = "block";
  fb.className = "feedback " + (ok ? "ok" : "bad");
  fb.innerHTML = (ok ? "✅ Bravo ! " : "❌ Pas tout à fait. ") + esc(explain || "") + (correctText ? " <strong>Réponse : " + esc(correctText) + "</strong>" : "");
}
function bindLessonEvents() {
  document.querySelectorAll("[data-speak]").forEach((b) => { b.onclick = () => speak(b.dataset.speak, b.dataset.lang || "de-DE"); });
  document.querySelectorAll("[data-star]").forEach((b) => { b.onclick = () => { toggleSaved(b.dataset.star); renderStep(); }; });
  const rr = $("revealRecall"); if (rr) rr.onclick = () => { $("recallAnswer").style.display = "block"; };
  const av = $("playAllVocab"); if (av) av.onclick = () => {
    const l = getLesson(currentDay);
    const steps = [];
    (l.vocab || []).forEach((v) => { steps.push({lang:"fr",text:v.fr + ". En allemand :"}); steps.push({lang:"de",text:v.de}); });
    speakTeacher(steps, 0);
  };
  const pt = $("playTeacher"); if (pt) pt.onclick = () => {
    const items = window._teacherItems || [];
    const steps = [{lang:"fr",text:"Écoute et répète. Je dis la phrase en allemand, tu répètes après moi, puis je traduis."}];
    items.forEach((it) => {
      steps.push({lang:"de",text:it.sayDe,repeat:true});
      steps.push({lang:"fr",text:it.sayFr});
    });
    speakTeacher(steps, 0);
  };
  const st = $("stopAudio"); if (st) st.onclick = stopAudio;
  const rl = $("rateSelectLesson"); if (rl) rl.onchange = () => { state.rate = +rl.value; save(); };
  document.querySelectorAll("[data-teacher]").forEach((b) => b.onclick = () => {
    const it = (window._teacherItems || [])[+b.dataset.teacher];
    if (!it) return;
    speakTeacher([{lang:"de",text:it.sayDe,repeat:true},{lang:"fr",text:it.sayFr}], 0);
  });
  document.querySelectorAll("[data-repeat]").forEach((b) => b.onclick = () => sayDe(b.dataset.repeat, 0.7));
  const pd = $("playDialogue"); if (pd) pd.onclick = () => {
    const d = window._dialogue; if (!d) return;
    const steps = [{lang:"fr",text:d.audioIntro || "Écoute le dialogue."}];
    (d.lines || []).forEach((ln) => { steps.push({lang:"de",text:ln.de}); steps.push({lang:"fr",text:ln.fr}); });
    speakTeacher(steps, 0);
  };
  document.querySelectorAll(".exercise").forEach((container) => {
    const idx = +container.dataset.ex;
    const list = step === 5 ? (getLesson(currentDay).test || []) : (getLesson(currentDay).exercises || []);
    const ex = list[idx]; if (!ex) return;
    container.querySelectorAll("[data-choice]").forEach((b) => b.onclick = () => {
      const chosen = +b.dataset.choice;
      const ok = chosen === ex.answer;
      container.querySelectorAll(".choice").forEach((x, i) => { x.disabled = true; if (i === ex.answer) x.classList.add("correct"); else if (i === chosen) x.classList.add("wrong"); });
      answers["q" + idx] = ok ? 1 : 0;
      feedbackFor(container, ok, ex.explain, ex.choices[ex.answer]);
      if (!ok) hardWord(ex.choices[ex.answer]);
    });
    const check = container.querySelector("[data-check]");
    if (check) check.onclick = () => {
      const val = container.querySelector("[data-input]").value;
      const ok = accepted(ex, val);
      answers["q" + idx] = ok ? 1 : 0;
      feedbackFor(container, ok, ex.explain, ex.answer);
      if (!ok) hardWord(ex.answer);
    };
    let picked = [];
    container.querySelectorAll("[data-word]").forEach((b) => b.onclick = () => {
      const area = container.querySelector("[data-answer-area]");
      picked.push(ex.words[+b.dataset.word]);
      area.textContent = picked.join(" ");
      b.classList.add("used"); b.disabled = true;
    });
    const co = container.querySelector("[data-check-order]");
    if (co) co.onclick = () => {
      const val = norm(container.querySelector("[data-answer-area]").textContent);
      const ok = val === norm(ex.answer) || (ex.altAnswers || []).some((a) => norm(a) === val);
      answers["q" + idx] = ok ? 1 : 0;
      feedbackFor(container, ok, ex.explain, ex.answer);
      if (!ok) hardWord(ex.answer);
    };
    let selected = null;
    container.querySelectorAll("[data-match-i]").forEach((b) => b.onclick = () => {
      if (b.classList.contains("matched")) return;
      if (!selected) { selected = b; b.classList.add("selected"); return; }
      if (selected === b) { b.classList.remove("selected"); selected = null; return; }
      const ok = selected.dataset.side !== b.dataset.side && selected.dataset.matchI === b.dataset.matchI;
      if (ok) { selected.classList.add("matched"); b.classList.add("matched"); selected.classList.remove("selected"); selected = null; answers["q" + idx] = 1; feedbackFor(container, true, ex.explain); }
      else { b.classList.add("wrong"); selected.classList.remove("selected"); selected = null; answers["q" + idx] = 0; setTimeout(() => b.classList.remove("wrong"), 700); feedbackFor(container, false, "Essaie encore : associe le nombre et son mot allemand."); }
    });
  });
  const ft = $("finishTest"); if (ft) ft.onclick = finishTest;
}
function finishTest() {
  stopAudio();
  const l = getLesson(currentDay);
  const list = l.test || [];
  let score = 0;
  list.forEach((ex, i) => { if (answers["q" + i]) score++; });
  const note = Math.round(score / Math.max(1, list.length) * 10);
  state.scores[currentDay] = note;
  state.done[currentDay] = true;
  updateStreak();
  save();
  const msg = note >= 8 ? "🎉 Excellent !" : note >= 5 ? "💪 Continuez, c'est bon début !" : "👏 Bravo d'avoir essayé ! On reverra ça.";
  $("testResult").innerHTML = '<div class="score-box"><div class="score-big">' + note + '/10</div><div class="score-msg">' + msg + '</div>' +
    '<p class="muted">' + score + ' bonne' + (score > 1 ? "s" : "") + ' réponse' + (score > 1 ? "s" : "") + ' sur ' + list.length + '.</p>' +
    '<button class="btn primary" id="goHomeAfterTest">Retour à l\'accueil →</button></div>';
  $("goHomeAfterTest").onclick = () => { renderHome(); show("home"); };
  toast("Leçon terminée ! Note : " + note + "/10");
  renderHome();
}

/* Lexique */
function allWords() {
  const arr = [];
  allLessons().forEach((l) => (l.vocab || []).forEach((v) => arr.push({ ...v, day: l.day })));
  return arr;
}
function renderLexique() {
  const q = norm($("lexiqueSearch").value);
  let words = allWords();
  if (lexFilter === "saved") words = words.filter((w) => isSaved(w.de));
  else if (lexFilter === "hard") words = words.filter((w) => isHard(w.de));
  if (q) words = words.filter((w) => norm(w.de).includes(q) || norm(w.fr).includes(q));
  const box = $("lexiqueList");
  if (!words.length) { box.innerHTML = '<p class="muted">Aucun mot ici pour le moment.</p>'; return; }
  box.innerHTML = "";
  words.forEach((w) => {
    const row = document.createElement("div");
    row.className = "lex-row";
    row.innerHTML = '<div class="lex-main"><div class="lex-de">' + esc(w.de) + '</div><div class="lex-fr">' + esc(w.fr) + '</div>' +
      '<div class="lex-tag">Jour ' + w.day + ' • ' + esc(w.note || "") + '</div></div>' +
      speakBtn(w.de, "de", true) + starBtn(w.de);
    box.appendChild(row);
  });
  box.querySelectorAll("[data-speak]").forEach((b) => b.onclick = () => speak(b.dataset.speak, "de-DE"));
  box.querySelectorAll("[data-star]").forEach((b) => b.onclick = () => { toggleSaved(b.dataset.star); renderLexique(); });
}

/* Progression */
function renderProgress() {
  $("pStreak").textContent = state.streak || 0;
  $("pDone").textContent = Object.keys(state.done).length;
  const scores = Object.values(state.scores);
  $("pScore").textContent = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) + "%" : "0%";
  const list = $("progressList"); list.innerHTML = "";
  allLessons().forEach((l) => {
    const row = document.createElement("div");
    row.className = "lex-row";
    row.innerHTML = '<div class="lex-main"><div class="lex-de">Jour ' + l.day + ' — ' + esc(l.title) + '</div>' +
      '<div class="lex-tag">' + (state.done[l.day] ? "Terminé • " + (state.scores[l.day] != null ? state.scores[l.day] + "/10" : "fait") : "Pas encore fait") + '</div></div>';
    list.appendChild(row);
  });
  const badges = [
    { icon:"👋", name:"Premier bonjour", desc:"Commencer la leçon 1", ok:!!state.done[1] },
    { icon:"⭐", name:"Première semaine", desc:"Finir le jour 7", ok:!!state.done[7] },
    { icon:"🔥", name:"Série de 3", desc:"3 jours de suite", ok:(state.streak||0)>=3 },
    { icon:"📚", name:"Collectionneur", desc:"5 mots sauvegardés", ok:state.savedWords.length>=5 },
    { icon:"🎯", name:"Bon score", desc:"8/10 à un mini-test", ok:Object.values(state.scores).some((s)=>s>=8) }
  ];
  $("badgeList").innerHTML = badges.map((b) => '<div class="badge' + (b.ok?"":" locked") + '"><div class="b-icon">' + b.icon + '</div><div class="b-name">' + b.name + '</div><div class="b-desc">' + b.desc + '</div></div>').join("");
}

/* Test de départ */
function runPlacement() {
  const qs = [
    { q:"Tu vois le mot « Guten Tag ». Ça veut dire :", c:["Bonjour","Bonsoir","Merci","Oui"], a:0 },
    { q:"« Ich heiße Amina » =", c:["J'habite à Amina","Je m'appelle Amina","J'ai Amina","Je vois Amina"], a:1 },
    { q:"« Quel âge as-tu ? » en allemand :", c:["Wie heißt du?","Wo wohnst du?","Wie alt bist du?","Was ist das?"], a:2 },
    { q:"« Danke » =", c:["S'il vous plaît","Merci","Oui","Non"], a:1 },
    { q:"« Ich möchte einen Kaffee, bitte » =", c:["Je voudrais un café, s'il vous plaît","J'ai un café","Le café est bon","Donne-moi le café"], a:0 }
  ];
  let i = 0, score = 0;
  const box = $("lessonContent");
  function draw() {
    if (i >= qs.length) {
      box.innerHTML = '<div class="score-box"><div class="score-big">' + score + '/5</div><div class="score-msg">' +
        (score <= 1 ? "Parfait, tu commences bien en A0. Le Jour 1 est fait pour toi !" : score <= 3 ? "Tu as déjà quelques bases. Commence quand même par le Jour 1 pour être solide." : "Tu as de bonnes bases ! Tu peux commencer par le Jour 1 et avancer vite.") +
        '</div><button class="btn primary" id="placeClose">Aller à la leçon du jour</button></div>';
      $("placeClose").onclick = () => { state.placementDone = true; save(); openLesson(nextDay()); };
      return;
    }
    const item = qs[i];
    box.innerHTML = '<div class="block-title"><span class="time-badge">2 min</span><h2>Test de niveau de départ</h2></div>' +
      '<p class="muted">5 petites questions pour voir d\'où tu pars. Pas de note officielle.</p>' +
      '<p class="q-prompt">' + esc(item.q) + '</p><div class="choices">' +
      item.c.map((c,k)=>'<button class="choice" data-c="'+k+'">'+esc(c)+'</button>').join("") + '</div>';
    box.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => {
      if (+b.dataset.c === item.a) score++;
      i++; draw();
    });
  }
  $("lessonMeta").textContent = "Test de niveau • A0";
  $("lessonTitle").textContent = "Test de départ";
  $("lessonGoal").textContent = "Confirmer que tu commences de zéro (A0).";
  $("stepTabs").innerHTML = "";
  $("lessonStepLabel").textContent = "Test court";
  $("lessonStepName").textContent = "5 questions";
  $("lessonProgressFill").style.width = "100%";
  $("btnPrevStep").disabled = true; $("btnNextStep").disabled = true;
  draw(); show("lesson");
}

/* Réglages */
function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "allemandmola-sauvegarde-" + dateKey(new Date()) + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Sauvegarde téléchargée ✓");
}

/* Init */
function init() {
  loadVoices();
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = loadVoices;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>{});
  $("rateSelect").value = String(state.rate);
  const status = $("voiceStatus");
  const de = voices.find((v)=>v.lang && v.lang.toLowerCase().startsWith("de"));
  const fr = voices.find((v)=>v.lang && v.lang.toLowerCase().startsWith("fr"));
  if (status) status.textContent = "Voix allemande : " + (de ? de.name : "non détectée (installe une voix de-DE)") + " • Voix française : " + (fr ? fr.name : "non détectée");

  $("goHome").onclick = () => { renderHome(); show("home"); };
  $("goHome").onkeydown = (e) => { if (e.key === "Enter") { renderHome(); show("home"); } };
  $("btnMenu").onclick = openMenu;
  $("btnCloseMenu").onclick = closeMenu;
  $("drawerBackdrop").onclick = closeMenu;
  document.querySelectorAll("[data-nav]").forEach((b) => b.onclick = () => {
    const n = b.dataset.nav;
    if (n === "home") renderHome();
    if (n === "lexique") renderLexique();
    if (n === "progress") renderProgress();
    show(n);
  });
  $("btnStartToday").onclick = () => openLesson(nextDay());
  $("btnPlacement").onclick = runPlacement;
  ["btnBackHome","btnBackHome2","btnBackHome3","btnBackHome4","btnBackHome5"].forEach((id) => { $(id).onclick = () => { renderHome(); show("home"); }; });
  $("btnPrevStep").onclick = () => { if (step > 0) { step--; renderStep(); } };
  $("btnNextStep").onclick = () => { if (step < 5) { step++; renderStep(); } };
  $("lexiqueSearch").oninput = renderLexique;
  document.querySelectorAll(".chip[data-filter]").forEach((b) => b.onclick = () => {
    lexFilter = b.dataset.filter;
    document.querySelectorAll(".chip[data-filter]").forEach((x)=>x.classList.remove("active"));
    b.classList.add("active"); renderLexique();
  });
  $("rateSelect").onchange = () => { state.rate = +$("rateSelect").value; save(); };
  $("btnTestDe").onclick = () => sayDe("Guten Tag! Ich heiße Amina. Auf Wiedersehen!");
  $("btnTestFr").onclick = () => sayFr("Bonjour. Je m'appelle Amina. Au revoir.");
  $("btnExport").onclick = exportData;
  $("importFile").onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { state = { ...DEFAULT, ...JSON.parse(r.result) }; save(); renderHome(); renderLexique(); renderProgress(); toast("Sauvegarde importée ✓"); } catch { toast("Fichier invalide"); } };
    r.readAsText(f);
  };
  $("btnReset").onclick = () => {
    if (!confirm("Effacer toute ta progression ? Cette action est définitive. Fais d'abord une exportation si tu veux garder une copie.")) return;
    state = { ...DEFAULT }; save(); renderHome(); renderLexique(); renderProgress(); toast("Progression remise à zéro");
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopAudio(); });
  renderHome();
  renderLexique();
  renderProgress();
}
document.addEventListener("DOMContentLoaded", init);
