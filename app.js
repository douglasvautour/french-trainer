/* Apprenons le français ! — app */
(function () {
  const APP_VERSION = '36';
  'use strict';
  const V = window.Verbs;
  const S = window.Sentences;
  const N = window.Nouns;
  const A = window.AdjAdv;
  const P = window.Preps;
  const CJ = window.Conj;
  const QS = window.Ques;
  // Negation, Relative Pronouns and Comparisons share one engine (drills.js)
  const DRILL = window.Drills ? { ng: window.Drills.make('ng'), rl: window.Drills.make('rl'), cp: window.Drills.make('cp') } : {};
  /* CEFR levels: words from FLELex (levels.js), grammar from the usual order of French courses */
  const LV_LIST = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const LV_NAME = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper intermediate', C1: 'Advanced', C2: 'Proficient' };
  const LV = { v: {}, n: {}, a: {}, d: {} };
  if (window.LEVELS) ['v', 'n', 'a', 'd'].forEach(t => Object.entries(window.LEVELS[t] || {}).forEach(([l, ws]) => ws.split(' ').forEach(w => { LV[t][w] = l; })));
  const verbLevel = v => LV.v[v.inf] || null;
  const nounLevel = n => LV.n[n.w] || null;
  const aaLevel = x => LV[x.t][x.w] || null;
  const GRAMMAR_LEVEL = { present: 'A1', pc: 'A1', imperatif: 'A1', fproche: 'A1', precent: 'A1', imparfait: 'A2', futur: 'A2', cond: 'A2', pqp: 'B1', subj: 'B1', cp: 'B1', fa: 'B2', ps: 'C1',
    subj_pron: 'A1', refl: 'A1', do: 'A2', io: 'A2', y: 'A2', en: 'A2', order: 'B1', modal: 'A2', def: 'A1', ind: 'A1', part: 'A1', pos: 'A1', dem: 'A1', plural: 'A1',
    agree: 'A1', place: 'A2', ment: 'A2', other: 'A1' };
  const lvTag = l => (l ? ` <span class="lvl lvl-${l}" title="CEFR level ${l}">${l}</span>` : '');
  const LV_KEYS = LV_LIST.map(l => 'lv' + l);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const DAY = 864e5;


  /* ---------------- Audio: the device's own French voice (Web Speech API) ---------------- */
  const KEY_APP = 'apprenez.app.v1'; // app-wide settings: voice and speed
  const appSet = Object.assign({ voice: null, rate: 1 }, (() => { try { return JSON.parse(localStorage.getItem(KEY_APP)) || {}; } catch (e) { return {}; } })());
  const saveApp = () => { try { localStorage.setItem(KEY_APP, JSON.stringify(appSet)); } catch (e) { /* ignore */ } };
  const Speech = (() => {
    const ok = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
    // novelty voices (Apple's Bells, Bubbles…) are left out
    const NOVELTY = /\b(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Jacques|Bad News|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Albert|Bahh|Fred|Junior|Kathy|Ralph)\b/i;
    let voices = [], sig = '';
    const Speech0 = { quality: v => quality(v) };
    const quality = v => { const t = (v.name + ' ' + v.voiceURI).toLowerCase();
      return t.includes('premium') ? ['Premium', 50] : t.includes('natural') ? ['Natural', 45] : t.includes('enhanced') ? ['Enhanced', 40] : t.includes('google') ? ['Google', 30] : ['Standard', 10]; };
    const score = v => quality(v)[1] + (/^fr[-_]FR/i.test(v.lang) ? 8 : /^fr[-_]CA/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
    const listeners = [];
    function refresh() {
      if (!ok) return;
      // iOS lists some voices twice (same name and language): keep the better copy
      const seen = new Set();
      const list = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang) && !NOVELTY.test(v.name)).sort((a, b) => score(b) - score(a))
        .filter(v => { const k = v.name.replace(/\s*\((Enhanced|Premium|Natural)\)/i, '') + '|' + v.lang.replace('_', '-') + '|' + Speech0.quality(v)[0]; if (seen.has(k)) return false; seen.add(k); return true; });
      const ns = list.map(v => v.voiceURI + v.lang).join(',');
      if (ns === sig) return; // iOS fires voiceschanged often; only act on a real change
      sig = ns; voices = list;
      document.documentElement.classList.toggle('no-audio', !voices.length);
      listeners.forEach(f => f());
    }
    if (ok) { refresh(); speechSynthesis.addEventListener ? speechSynthesis.addEventListener('voiceschanged', refresh) : (speechSynthesis.onvoiceschanged = refresh); setTimeout(refresh, 700); setTimeout(refresh, 2500); }
    else document.documentElement.classList.add('no-audio');
    // 'system': don't name a voice, so the device uses its own default French voice (on iPhone, the one ticked in Read & Speak)
    // on iPhone and iPad, Premium voices only work through the device default, so that's where they start
    const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    const current = () => (appSet.voice === 'system' || (!appSet.voice && IOS) ? null : voices.find(v => v.voiceURI === appSet.voice) || voices[0] || null);
    let token = 0;
    const clear = () => $$('.speaking').forEach(e => e.classList.remove('speaking'));
    function stop() { token++; clear(); if (ok && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); }
    // items: [[text, elementToHighlight], …], spoken one after another
    // iPhone: ask for "playback" audio, which may let speech play even in Silent Mode (Safari 17+)
    let unlocked = false;
    function unlock() {
      if (unlocked) return; unlocked = true;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* ignore */ }
    }
    function say(items) {
      if (!ok || !items.length) return;
      unlock();
      const voice = current();
      const busy = speechSynthesis.speaking || speechSynthesis.pending;
      stop();
      const my = token;
      const run = () => items.forEach(([text, elx]) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = voice ? voice.lang.replace('_', '-') : 'fr-FR';
        if (voice) u.voice = voice;
        u.rate = appSet.rate || 1;
        u.onstart = () => { if (my === token) { clear(); if (elx) elx.classList.add('speaking'); } };
        u.onend = u.onerror = () => { if (elx) elx.classList.remove('speaking'); };
        speechSynthesis.speak(u);
      });
      // Safari can drop speech that starts right after a cancel; the first tap must speak at once
      if (busy) setTimeout(run, 80); else run();
    }
    return { ok, say, stop, current, quality, list: () => voices, has: () => voices.length > 0, onChange: f => { listeners.length = 0; listeners.push(f); } };
  })();
  // "il/elle/on" + "mange" → "il mange"; "j'" + "ai mangé" → "j'ai mangé"
  const spoken = (...parts) => parts.filter(Boolean).map(x => String(x).split('/')[0].trim()).reduce((a, b) => (!a ? b : /['’]$/.test(a) ? a + b : a + ' ' + b), '');
  const tapWord = () => (matchMedia('(hover: none)').matches ? 'Tap' : 'Click');
  // tap anything marked data-say to hear it; a speaker next to a word lights that word up
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-say]');
    if (!t || t.closest('.chip') || e.target.closest('.chip')) return;
    e.preventDefault();
    const hl = t.classList.contains('spk') ? (t.previousElementSibling && t.previousElementSibling.classList.contains('say') ? t.previousElementSibling : null) : t;
    Speech.say([[t.dataset.say, hl]]);
  });

  /* ---------------- Storage ---------------- */
  const KEY_S = 'apprenez.settings.v1', KEY_D = 'apprenez.data.v1';
  const load = (k, d) => { try { const s = localStorage.getItem(k); return s ? JSON.parse(s) : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } };

  const DEFAULT_SETTINGS = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true },
    forms: { en: true, fr: true, au: false },
    answerForms: { verb: true, pron: true },
    objPron: { do: true, io: true, refl: true, y: true, en: true },
    otherVerbs: { modal: false },
    agree: { focus: false },
    pronouns: Object.fromEntries(V.PRONOUNS.map(p => [p, true])),
    tenses: Object.fromEntries(V.TENSES.map(t => [t.id, ['present', 'fproche', 'precent', 'pc', 'imparfait', 'futur'].includes(t.id)])),
    sources: { lessons: false, common: true, g1: false, g2: false, g3: false, custom: false, review: false, learned: false, incorrect: false, lvA1: false, lvA2: false, lvB1: false, lvB2: false, lvC1: false, lvC2: false },
  });
  const EMPTY_DATA = () => ({ custom: [], excluded: [], forms: {}, events: [], missed: {} });
  function merge(def, val) {
    if (!val || typeof val !== 'object') return def;
    for (const k in def) {
      if (!(k in val)) continue;
      if (def[k] && typeof def[k] === 'object' && !Array.isArray(def[k])) def[k] = merge(def[k], val[k]);
      else def[k] = val[k];
    }
    return def;
  }
  function migrateSettings(raw) {
    const s = merge(DEFAULT_SETTINGS(), raw);
    // v2: thousands of verbs arrived; switch the old "all three groups" default to Common Verbs
    if (raw && raw.sources && !('common' in raw.sources) && raw.sources.g1 && raw.sources.g2 && raw.sources.g3) {
      Object.assign(s.sources, { common: true, g1: false, g2: false, g3: false });
    }
    return s;
  }
  /* Two modules, each with its own settings and data:
     vp = Verbs & Pronouns (sentences), vb = Verbs (every form of a tense at once) */
  const KEYS = { vp: { s: KEY_S, d: KEY_D }, vb: { s: 'apprenez.vb.settings.v1', d: 'apprenez.vb.data.v1' }, nd: { s: 'apprenez.nd.settings.v1', d: 'apprenez.nd.data.v1' },
    aa: { s: 'apprenez.aa.settings.v1', d: 'apprenez.aa.data.v1' },
    pr: { s: 'apprenez.pr.settings.v1', d: 'apprenez.pr.data.v1' },
    cj: { s: 'apprenez.cj.settings.v1', d: 'apprenez.cj.data.v1' },
    qs: { s: 'apprenez.qs.settings.v1', d: 'apprenez.qs.data.v1' },
    ng: { s: 'apprenez.ng.settings.v1', d: 'apprenez.ng.data.v1' },
    rl: { s: 'apprenez.rl.settings.v1', d: 'apprenez.rl.data.v1' },
    cp: { s: 'apprenez.cp.settings.v1', d: 'apprenez.cp.data.v1' } };
  const MOD_NAME = { vp: 'Verbs & Pronouns', vb: 'Verbs', nd: 'Nouns & Determiners', aa: 'Adjectives & Adverbs', pr: 'Prepositions', cj: 'Conjunctions', qs: 'Questions', ng: 'Negation', rl: 'Relative Pronouns', cp: 'Comparisons' };
  const MOD_SHORT = { vp: 'Verbs & Pronouns', vb: 'Verbs', nd: 'Nouns', aa: 'Adjectives', pr: 'Prepositions', cj: 'Conjunctions', qs: 'Questions', ng: 'Negation', rl: 'Relatives', cp: 'Comparisons' }; // quiz header, next to four icons
  const MODS = ['vb', 'vp', 'nd', 'aa', 'pr', 'cj', 'qs', 'ng', 'rl', 'cp'];
  const isDrill = m => !!DRILL[m];
  const DEFAULT_DR = m => {
    const D = DRILL[m], on = { ng: ['pas', 'others', 'short'], rl: ['basic', 'place'], cp: ['adj', 'adv', 'noun'] }[m];
    const s = { num: 10, types: { fill: true, dnd: true, mc: true, whole: true }, forms: { en: true, fr: true, au: false },
      sources: Object.assign(Object.fromEntries(D.GROUPS.map(g => [g.id, on.includes(g.id)])), { custom: false, review: false, learned: false, incorrect: false }) };
    if (D.cfg.tenses) s.tenses = Object.fromEntries(Object.keys(D.cfg.tenses).map(t => [t, t !== 'fut' && t !== 'other']));
    if (D.cfg.reg) s.reg = { std: true, fam: false };
    return s;
  };
  // Questions: Register decides how questions are asked; formal (inversion) starts off
  const DEFAULT_QS = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true, change: true, ask: true },
    forms: { en: true, fr: true, au: false },
    reg: { fam: true, std: true, frm: false },
    sources: { yn: true, qw: true, answer: true, indirect: false, custom: false, review: false, learned: false, incorrect: false },
  });
  // Conjunctions: the subjunctive and the conditional stay out until they're ticked
  const DEFAULT_CJ = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true, join: true },
    forms: { en: true, fr: true, au: false },
    answerForms: { conj: true, form: true },
    moods: { I: true, C: false, S: false },
    sources: { join: true, time: true, cause: true, contrast: false, cond: false, purpose: false, que: false, pairs: false, custom: false, review: false, learned: false, incorrect: false },
  });
  const DEFAULT_PR = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true },
    forms: { en: true, fr: true, au: false },
    sources: { basic: true, place: false, time: false, other: false, comp: false, verbs: false, adjs: false, custom: false, review: false, learned: false, incorrect: false },
  });
  const DEFAULT_AA = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true, conv: true },
    forms: { en: true, fr: true, au: false },
    answerForms: { adj: true, adv: true },
    adjs: { agree: true, place: true },
    advs: { ment: true, other: true },
    sources: { lessons: false, common: true, g1: false, g2: false, custom: false, review: false, learned: false, incorrect: false, lvA1: false, lvA2: false, lvB1: false, lvB2: false, lvC1: false, lvC2: false },
  });
  const DEFAULT_ND = () => ({
    num: 10,
    types: { fill: true, dnd: true, mc: true },
    forms: { en: true, fr: true, au: false },
    answerForms: { noun: true, det: true },
    dets: { def: true, ind: true, part: true, pos: true, dem: true },
    nouns: { plural: true },
    sources: { lessons: false, common: true, g1: false, g2: false, custom: false, review: false, learned: false, incorrect: false, lvA1: false, lvA2: false, lvB1: false, lvB2: false, lvC1: false, lvC2: false },
  });
  const DEFAULT_VB = () => ({
    num: 10,
    types: { fill: true, dnd: true, spot: true },
    tenses: Object.fromEntries(V.TENSES.map(t => [t.id, ['present', 'fproche', 'precent', 'pc', 'imparfait', 'futur'].includes(t.id)])),
    sources: { lessons: false, common: true, g1: false, g2: false, g3: false, custom: false, review: false, learned: false, incorrect: false, lvA1: false, lvA2: false, lvB1: false, lvB2: false, lvC1: false, lvC2: false },
  });
  const settingsFor = (m, raw) => (m === 'vb' ? merge(DEFAULT_VB(), raw) : m === 'nd' ? merge(DEFAULT_ND(), raw) : m === 'aa' ? merge(DEFAULT_AA(), raw) : m === 'pr' ? merge(DEFAULT_PR(), raw) : m === 'cj' ? merge(DEFAULT_CJ(), raw) : m === 'qs' ? merge(DEFAULT_QS(), raw) : isDrill(m) ? merge(DEFAULT_DR(m), raw) : migrateSettings(raw));
  const LEARN_AT = 3; // correct answers in a row that move a form to Done
  // forms already 3 in a row when the rule changed from 5 move to Done now
  const dataFor = raw => { const d = Object.assign(EMPTY_DATA(), raw || {}); Object.values(d.forms || {}).forEach(f => { if (!f.learnedAt && f.streak >= LEARN_AT) f.learnedAt = f.last || Date.now(); }); return d; };
  let mod = 'vp';
  let settings = settingsFor('vp', load(KEY_S, null));
  let data = dataFor(load(KEY_D, {}));
  const saveSettings = () => save(KEYS[mod].s, settings);
  const saveData = () => save(KEYS[mod].d, data);
  saveSettings();
  function setModule(m) {
    if (m === mod) return;
    mod = m;
    settings = settingsFor(m, load(KEYS[m].s, null));
    data = dataFor(load(KEYS[m].d, {}));
    if (m === 'vp') data.excluded = [];
    saveSettings();
    quiz = null; listKey = 'common'; range = '30';
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }

  /* ---------------- Learning data ---------------- */
  const PR_USES = new Set(P.PATTERNS.map(p => p.use));
  const known = id => (mod === 'nd' ? !!N.BY_ID[id] : mod === 'aa' ? !!A.BY_ID[id] : mod === 'pr' ? !!P.BY_ID[id] || PR_USES.has(id) : mod === 'cj' ? !!CJ.BY_ID[id] : mod === 'qs' ? !!QS.BY_ID[id] || id === 'yn' : isDrill(mod) ? !!DRILL[mod].BY_ID[id] : !!V.BY_ID[id]);
  const knownKey = k => known(k.split('|')[0]); // ignore forms of words no longer in the list
  const reviewKeys = () => Object.keys(data.forms).filter(k => knownKey(k) && !data.forms[k].learnedAt);
  const learnedKeys = () => Object.keys(data.forms).filter(k => knownKey(k) && data.forms[k].learnedAt);
  function verbStats() {
    const m = {};
    for (const k in data.forms) {
      const id = k.split('|')[0];
      const s = m[id] || (m[id] = { seen: 0, learned: 0, lastLearned: 0 });
      s.seen++;
      if (data.forms[k].learnedAt) { s.learned++; s.lastLearned = Math.max(s.lastLearned, data.forms[k].learnedAt); }
    }
    return m;
  }
  function incompleteVerbs() {
    const m = verbStats();
    return Object.keys(m).filter(id => V.BY_ID[id] && m[id].learned < V.nForms(V.BY_ID[id]))
      .sort((a, b) => m[b].learned - m[a].learned || a.localeCompare(b, 'fr'));
  }
  function record(q, ok) {
    if (q.nd) return recordN(q, ok);
    if (q.aa) return recordA(q, ok);
    if (q.pr) return recordP(q, ok);
    if (q.cj) return recordC(q, ok);
    if (q.qs) return recordQ(q, ok);
    if (q.dr) return recordD(q, ok);
    const k = V.formKey(q.verb.id, q.tense, V.SLOT[q.pronoun]);
    const now = Date.now();
    const f = data.forms[k] || (data.forms[k] = { streak: 0, correct: 0, wrong: 0, seen: 0, first: now, learnedAt: null });
    f.seen++; f.last = now; f.type = q.kind; f.answer = q.ans.full;
    if (ok) { f.correct++; f.streak++; if (f.streak >= LEARN_AT && !f.learnedAt) f.learnedAt = now; }
    else { f.wrong++; f.streak = 0; f.learnedAt = null; }
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, tn: q.tense });
    // Incorrect Answers: the exact phrase is kept until it's answered correctly
    const mk = [q.verb.id, q.tense, q.pronoun, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: q.verb.id, t: q.tense, p: q.pronoun, pi: q.patIndex, pt: q.patType, spec: q.spec, mode: q.mode, full: q.ans.full, en: q.english, at: now,
      inner: q.inner ? q.inner.id : undefined };
    saveData();
  }
  const missedKeys = () => Object.keys(data.missed).filter(k => known(data.missed[k].v)).sort((a, b) => data.missed[b].at - data.missed[a].at);
  const isCustom = id => data.custom.includes(id);
  data.excluded = []; // excluding verbs from lists was removed; nothing stays hidden
  // Prepositions: a group lists its prepositions, or (verbs and adjectives) its guide topics
  const prGroupItems = key => { const ws = P.WORDS.filter(x => x.group === key).map(x => x.id); return ws.length ? ws : ((window.GUIDE && window.GUIDE.preps || []).find(g => g.id === key) || { items: [] }).items.map(it => 'g:' + it.id); };
  // Negation, Relative Pronouns, Comparisons: the words a group's sentences practise
  const groupIds = key => key === 'lessons' ? lessonIds(mod).filter(known) : isDrill(mod) ? [...new Set(DRILL[mod].ITEMS.filter(it => it.group === key).map(it => it.word))].filter(id => DRILL[mod].BY_ID[id]) : mod === 'qs' ? QS.WORDS.filter(x => x.group === key).map(x => x.id) : mod === 'cj' ? CJ.WORDS.filter(x => x.group === key).map(x => x.id) : mod === 'pr' ? prGroupItems(key) : mod === 'aa' ? A.WORDS.filter(x => (key.startsWith('lv') ? aaLevel(x) === key.slice(2) : x.group === key)).map(x => x.id)
    : key.startsWith('lv') ? (mod === 'nd' ? N.NOUNS.filter(n => nounLevel(n) === key.slice(2)).map(n => n.id) : V.VERBS.filter(v => verbLevel(v) === key.slice(2)).map(v => v.id))
    : mod === 'nd' ? N.NOUNS.filter(n => n.group === key).map(n => n.id) : V.VERBS.filter(v => (key === 'common' ? v.common : v.group === +key.slice(1))).map(v => v.id);
  function toggleCustom(id) {
    if (isCustom(id)) data.custom = data.custom.filter(x => x !== id); else data.custom.push(id);
    saveData();
    return isCustom(id);
  }

  /* ---------------- Quiz generation ---------------- */
  const selTenses = () => V.TENSES.filter(t => settings.tenses[t.id]).map(t => t.id);
  const selPronouns = () => V.PRONOUNS.filter(p => settings.pronouns[p]);

  function buildPool() {
    const T = selTenses(), P = selPronouns(), src = settings.sources;
    const ids = new Set();
    ['lessons', 'common', 'g1', 'g2', 'g3', ...LV_KEYS].forEach(k => { if (src[k]) groupIds(k).forEach(id => ids.add(id)); });
    if (src.custom) data.custom.forEach(id => { if (V.BY_ID[id]) ids.add(id); });
    const verbs = [...ids];
    const forms = [];
    const addForms = keys => keys.forEach(k => {
      const { id, tense, slot } = V.parseKey(k);
      if (!V.BY_ID[id] || !T.includes(tense)) return;
      P.filter(p => V.SLOT[p] === slot).forEach(p => forms.push({ id, tense, pronoun: p }));
    });
    if (src.review) addForms(reviewKeys());
    if (src.learned) addForms(learnedKeys());
    // missed phrases come back exactly as they were asked, whatever the tense and pronoun settings
    if (src.incorrect) missedKeys().forEach(k => { const m = data.missed[k]; forms.push({ id: m.v, tense: m.t, pronoun: m.p, miss: k }); });
    const A = verbs.length * T.length * P.length;
    return {
      size: A + forms.length,
      draw() {
        const r = Math.floor(Math.random() * (A + forms.length));
        if (r >= A) return forms[r - A];
        return { id: pick(verbs), tense: pick(T), pronoun: pick(P) };
      },
    };
  }

  const COMMON_IDS = V.VERBS.filter(x => x.common).map(x => x.id);
  // Audio questions are French questions you can listen to; without a French voice they're plain French questions
  const formList = () => [settings.forms.en && 'en', settings.forms.fr && 'fr', settings.forms.au && 'au'].filter(Boolean);
  const audioForm = q => { if (q.form === 'au') { q.form = 'fr'; q.audio = Speech.has(); } return q; };
  // Drag and drop for a sentence: each word of the answer is a tile ("il", "l'", "a", "donné"; "donne", "les", "lui"),
  // plus 3–4 extra tiles taken from the believable wrong answers
  const SUBJ_WORDS = new Set(['je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles']);
  const SWAP = { il: ['elle'], elle: ['il'], ils: ['elles'], elles: ['ils'], je: ['tu'], tu: ['je'], nous: ['vous'], vous: ['nous'], on: ['il'],
    le: ['la', 'les'], la: ['le', 'les'], les: ['leur', 'le'], "l'": ['le', 'la'], lui: ['leur', 'le'], leur: ['lui', 'les'], y: ['en'], en: ['y'],
    me: ['te'], te: ['me'], se: ['te'], "m'": ["t'"], "t'": ["m'"], "s'": ["t'"], moi: ['toi'], toi: ['moi'] };
  function sentenceTokens(str) {
    const out = [];
    str.trim().split(/\s+/).forEach((w, wi) => w.split('-').forEach((h, hi) => {
      if (!h) return;
      (h.match(/[^'’]+['’]|[^'’]+$/g) || [h]).forEach((t, ti) => out.push({ t, sep: ti ? '' : hi ? '-' : wi ? ' ' : '' }));
    }));
    return out;
  }
  function sentenceTiles(q, wrong) {
    const toks = sentenceTokens(q.ans.blank);
    if (!toks.length) return null;
    const capFirst = !q.before;
    if (capFirst) toks[0].t = cap(toks[0].t);
    const have = new Set(toks.map(x => V.norm(x.t)));
    const pool = [];
    wrong.forEach(o => sentenceTokens(o).forEach(x => { const k = V.norm(x.t); if (!have.has(k)) { have.add(k); pool.push(capFirst && SUBJ_WORDS.has(x.t.toLowerCase()) ? cap(x.t) : x.t); } }));
    // not enough? swap a pronoun for a close one (ils → elles, le → la, lui → leur, y → en)
    if (pool.length < 4) toks.forEach(x => (SWAP[x.t.toLowerCase()] || []).forEach(o => { const k = V.norm(o); if (!have.has(k)) { have.add(k); pool.push(x.t[0] !== x.t[0].toLowerCase() ? cap(o) : o); } }));
    // leave out stubs like "dev" that are just the start of another word
    const words = toks.map(x => V.norm(x.t)).concat(pool.map(V.norm));
    const real = pool.filter(t => { const k = V.norm(t); return !words.some(w => w.length > k.length && w.startsWith(k) && k.length >= 3); });
    const extras = V.shuffle(real).slice(0, toks.length >= 4 ? 3 : 4);
    if (extras.length < 2) return null;
    return { slots: toks.map(x => [x.t]), seps: toks.map(x => x.sep), whole: true, extras };
  }
  function makeQuestion(c) {
    const kinds = [settings.types.fill && 'fill', settings.types.dnd && 'dnd', settings.types.mc && 'mc'].filter(Boolean);
    const forms = formList();
    const v = V.BY_ID[c.id];
    const af = settings.answerForms;
    // sentence patterns this verb allows, limited to the pronoun types switched on
    const all = S.parse(v.pats);
    let pat, mode, spec;
    const m = c.miss && data.missed[c.miss];
    if (m) {
      // replay a missed phrase: same pattern, same pronouns, same thing to fill in
      if (!m.inner) pat = all[m.pi] && all[m.pi].type === m.pt ? all[m.pi] : all.find(p => p.type === m.pt);
      if (!pat && !m.inner) { delete data.missed[c.miss]; saveData(); return null; }
      mode = m.mode; spec = m.spec;
    } else {
      let pats = all.filter(p => p.cats.every(k => settings.objPron[k]));
      if (!af.verb) pats = pats.filter(p => p.type !== 'S');
      if (!pats.length) return null;
      pat = pick(pats);
      mode = af.verb && af.pron ? pick(pat.type === 'S' ? ['verb', 'both'] : ['verb', 'pron', 'both']) : af.verb ? 'verb' : 'pron';
    }
    // Modal verbs + infinitive ("je peux le faire"): the modal is conjugated, the infinitive carries the pronouns
    let b = null, modal = null, inner = null, ipats = all;
    if (m && m.inner) {
      modal = v; inner = V.BY_ID[m.inner];
      if (inner) { ipats = S.parse(inner.pats); pat = ipats[m.pi] && ipats[m.pi].type === m.pt ? ipats[m.pi] : ipats.find(p => p.type === m.pt); }
      b = inner && pat ? S.buildModal(modal, inner, c.tense, c.pronoun, pat, mode, spec) : null;
      if (!b) { delete data.missed[c.miss]; saveData(); return null; }
    } else if (!m && settings.otherVerbs.modal && c.tense !== 'imperatif') {
      const usable = p => p.cats.every(k => settings.objPron[k]) && (af.verb || p.type !== 'S');
      const pickMode = p => (af.verb && af.pron ? pick(p.type === 'S' ? ['verb', 'both'] : ['verb', 'pron', 'both']) : af.verb ? 'verb' : 'pron');
      if (S.isModal(v.id) && Math.random() < 0.7) {
        // the drawn verb is a modal: pair it with a Common Verb that fits
        modal = v;
        for (let k = 0; k < 30 && !b; k++) {
          const iv = V.BY_ID[pick(modal.id === 'savoir' ? [...S.SKILLS] : COMMON_IDS)];
          if (!iv) continue;
          const ps = S.parse(iv.pats).filter(p => usable(p) && S.modalOk(modal.id, iv, p, c.pronoun));
          if (!ps.length) continue;
          const ip = pick(ps); b = S.buildModal(modal, iv, c.tense, c.pronoun, ip, pickMode(ip));
          if (b) { inner = iv; ipats = S.parse(iv.pats); pat = ip; mode = b.mode; }
        }
        if (!b) modal = null;
      } else if (!S.isModal(v.id) && Math.random() < 0.4) {
        // the drawn verb becomes the infinitive after a modal that fits
        const opts = S.MODALS.filter(id => all.some(p => usable(p) && S.modalOk(id, v, p, c.pronoun)));
        if (opts.length) {
          modal = V.BY_ID[pick(opts)];
          const ps = all.filter(p => usable(p) && S.modalOk(modal.id, v, p, c.pronoun));
          const ip = pick(ps);
          b = S.buildModal(modal, v, c.tense, c.pronoun, ip, pickMode(ip));
          if (b) { inner = v; pat = ip; mode = b.mode; } else modal = null;
        }
      }
    }
    if (!b) b = S.build(v, c.tense, c.pronoun, pat, mode, spec);
    if (!b) return null; // form doesn't exist (e.g. "je faut")
    const cv = modal || v; // the conjugated verb
    const q = audioForm({ verb: cv, inner, study: v, tense: c.tense, pronoun: c.pronoun, kind: pick(kinds), form: pick(forms), mode,
      ans: b.ans, before: b.before, after: b.after, english: b.english, cues: b.cues || [],
      spec: b.spec, patIndex: (inner ? ipats : all).indexOf(pat), patType: pat.type, agreeKind: b.vf ? b.vf.agreeKind : null });
    // Agreement practice: only sentences where the past participle agrees with something
    if (mod === 'vp' && settings.agree.focus && !q.agreeKind) return null;
    if (q.kind === 'dnd') {
      q.tiles = sentenceTiles(q, S.options(b, cv, c.tense, c.pronoun));
      if (!q.tiles) { const k = kinds.filter(x => x !== 'dnd'); if (!k.length) return null; q.kind = pick(k); }
    }
    if (q.kind === 'mc') {
      const opts = [b.ans.blank].concat(S.options(b, cv, c.tense, c.pronoun));
      if (opts.length < 3) { if (!kinds.includes('fill')) return null; q.kind = 'fill'; }
      else {
        const order = V.shuffle(opts.map((_, i) => i));
        q.options = order.map(i => opts[i]);
        q.correctIndex = order.indexOf(0);
      }
    }
    return q;
  }

  function settingsProblem() {
    if (isDrill(mod)) {
      const none = o => !Object.values(o).some(Boolean), T = settings.types;
      if (none(T)) return 'Choose at least one question type in Settings.';
      if (!T.whole && none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (settings.reg && none(settings.reg)) return 'Choose at least one register in Settings.';
      if (settings.tenses && none(settings.tenses)) return 'Choose at least one tense in Settings.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'qs') {
      const none = o => !Object.values(o).some(Boolean), T = settings.types;
      if (none(T)) return 'Choose at least one question type in Settings.';
      if ((T.fill || T.dnd || T.mc) && !T.change && !T.ask && none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (none(settings.reg)) return 'Choose at least one register in Settings.';
      if (T.change && !T.fill && !T.dnd && !T.mc && !T.ask && Object.values(settings.reg).filter(Boolean).length < 2) return 'Change the Form needs at least two registers: tick another one under Register in Settings.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'cj') {
      const none = o => !Object.values(o).some(Boolean), T = settings.types;
      if (none(T)) return 'Choose at least one question type in Settings.';
      if (!T.join && none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (!T.join && none(settings.answerForms)) return 'Choose Conjunction or Form Matching under Answer Form in Settings.';
      if (none(settings.moods)) return 'Choose at least one mood in Settings.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'pr') {
      const none = o => !Object.values(o).some(Boolean);
      if (none(settings.types)) return 'Choose at least one question type in Settings.';
      if (none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'aa') {
      const none = o => !Object.values(o).some(Boolean);
      if (none(settings.types)) return 'Choose at least one question type in Settings.';
      if (none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (none(settings.answerForms)) return 'Choose Adjectives or Adverbs under Answer Form in Settings.';
      if (settings.answerForms.adj && !settings.answerForms.adv && none(settings.adjs)) return 'Switch on Agreement or Position under Adjectives in Settings.';
      if (settings.answerForms.adv && !settings.answerForms.adj && none(settings.advs)) return 'Switch on a kind of adverb under Adverbs in Settings.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'nd') {
      const none = o => !Object.values(o).some(Boolean);
      if (none(settings.types)) return 'Choose at least one question type in Settings.';
      if (none(settings.forms)) return 'Choose at least one question form in Settings.';
      if (none(settings.answerForms)) return 'Choose at least one answer form in Settings.';
      if (!settings.answerForms.noun && none(settings.dets)) return 'Choose a determiner in Settings, or tick Nouns under Answer Form.';
      if (none(settings.sources)) return 'Choose some study content in Settings.';
      return null;
    }
    if (mod === 'vb') {
      if (!settings.types.fill && !settings.types.dnd && !settings.types.spot) return 'Choose at least one question type in Settings.';
      if (!selTenses().length) return 'Choose at least one tense in Settings.';
      return null;
    }
    if (!settings.types.fill && !settings.types.mc && !settings.types.dnd) return 'Choose at least one question type in Settings.';
    if (!settings.forms.en && !settings.forms.fr && !settings.forms.au) return 'Choose English, French or Audio under Question Form in Settings.';
    if (!settings.answerForms.verb && !settings.answerForms.pron) return 'Choose Verbs or Pronouns under Answer Form in Settings.';
    if (!settings.answerForms.verb && !Object.values(settings.objPron).some(Boolean)) return 'Answer Form is set to Pronouns only, so switch on at least one type under Other Pronouns in Settings.';
    if (!selPronouns().length) return 'Choose at least one pronoun in Settings.';
    if (!selTenses().length) return 'Choose at least one tense in Settings.';
    if (settings.agree.focus && !selTenses().some(t => ['pc', 'pqp', 'fa', 'cp'].includes(t))) return 'Agreement practice needs a compound tense: tick passé composé, plus-que-parfait, futur antérieur or conditionnel passé in Settings.';
    return null;
  }

  function buildQuestions(n) {
    const pool = buildPool();
    if (!pool.size) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      const c = pool.draw();
      const k = c.miss || c.id + '|' + c.tense + '|' + c.pronoun;
      if (used.has(k) && used.size < Math.min(pool.size, n)) continue; // avoid repeats when we can
      const q = makeQuestion(c);
      if (!q) continue;
      used.add(k); out.push(q);
    }
    return out;
  }

  const MISSED_NOTE = 'Check Incorrect Answers to try again!';
  let quiz = null;
  const sigOf = () => JSON.stringify(settings);
  const NO_MATCH = 'No verbs match your Study Content selection yet. Open Settings to choose what to study.';
  const noMatch = () => (isDrill(mod) ? 'No questions match your settings yet. Try ticking another tense, register or group of study content in Settings.' : mod === 'qs' ? 'No questions match your settings yet. Answering and Indirect questions don’t use Change the Form or Ask the Question: tick another question type or other study content in Settings.' : mod === 'cj' ? 'No questions match your settings yet. Some groups (Purpose, for example) need the subjunctive or the conditional: tick them under Moods in Settings, or choose other study content.' : NO_MATCH);

  function newQuiz() {
    const problem = settingsProblem();
    const qs = problem ? [] : mod === 'vb' ? buildVQuestions(settings.num) : mod === 'nd' ? buildNQuestions(settings.num) : mod === 'aa' ? buildAQuestions(settings.num) : mod === 'pr' ? buildPQuestions(settings.num) : mod === 'cj' ? buildCQuestions(settings.num) : mod === 'qs' ? buildQQuestions(settings.num) : isDrill(mod) ? buildDQuestions(settings.num) : buildQuestions(settings.num);
    quiz = { qs, i: 0, tries: 0, state: 'ask', draft: '', picked: null, lastOk: null, results: [], done: false, sig: sigOf(), problem: problem || (qs.length ? null : noMatch()) };
  }

  // After visiting Settings: rebuild the questions that haven't been answered yet
  function refreshQuizIfNeeded() {
    if (!quiz || quiz.done || quiz.sig === sigOf()) return;
    quiz.sig = sigOf();
    const keep = quiz.state === 'answered' ? quiz.i + 1 : quiz.i;
    const problem = settingsProblem();
    const fresh = problem ? [] : (mod === 'vb' ? buildVQuestions : mod === 'nd' ? buildNQuestions : mod === 'aa' ? buildAQuestions : mod === 'pr' ? buildPQuestions : mod === 'cj' ? buildCQuestions : mod === 'qs' ? buildQQuestions : isDrill(mod) ? buildDQuestions : buildQuestions)(Math.max(0, settings.num - keep));
    quiz.qs = quiz.qs.slice(0, keep).concat(fresh);
    if (!quiz.qs.length) { quiz.problem = problem || noMatch(); return; }
    quiz.problem = null;
    if (quiz.state === 'ask') { quiz.tries = 0; quiz.draft = ''; quiz.w = null; }
    if (quiz.i >= quiz.qs.length) quiz.done = true;
  }

  // One colour per tense, in checklist (CEFR) order: deep shades of a rainbow, red to magenta
  const TENSE_COLOR = {
    present: '#862323', imperatif: '#864F23', fproche: '#867B23', precent: '#658623', pc: '#398623', imparfait: '#238639', futur: '#238665', cond: '#237B86', pqp: '#234F86', subj: '#232386', cp: '#4F2386', fa: '#7B2386', ps: '#862365',
  };

  /* ---------------- Icons ---------------- */
  const svg = (inner, extra = '') => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${inner}</svg>`;
  const ICON = {
    back: svg('<path d="M15 4.5 7.5 12 15 19.5"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    star: svg('<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8z"/>'),
    target: svg('<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4.6"/><circle cx="11" cy="13" r="1.3" fill="currentColor"/><path d="M11 13 20.5 3.5"/><path d="M17.2 3.3v3.5h3.5"/><path d="M15.4 5.1v3.5h3.5" opacity="0"/>'),
    gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    chev: svg('<path d="M9 5l7 7-7 7"/>'),
    check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 'stroke-width="2.4"'),
    cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', 'stroke-width="2.4"'),
    write: svg('<path d="M13 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V11"/><path d="M8 13h3M8 17h7"/><path d="M18.6 2.6l2.3 2.3-7.1 7.1-3 .7.7-3z"/>'),
    tap: svg('<path d="M9.5 14V6.5a1.5 1.5 0 0 1 3 0V12"/><path d="M12.5 11a1.5 1.5 0 0 1 3 0v1.5"/><path d="M15.5 12a1.5 1.5 0 0 1 3 0v3.5a5.5 5.5 0 0 1-5.5 5.5h-1a5.2 5.2 0 0 1-4.3-2.3l-2.3-3.4a1.5 1.5 0 0 1 2.4-1.8l1.2 1.5"/><path d="M6.3 4.3 5 3M15.7 4.3 17 3M11 2.2V1"/>'),
    tag: svg('<path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8-9 9-8-8z"/><circle cx="8" cy="8" r="1.6"/>'),
    grid: svg('<rect x="3.5" y="4" width="7" height="4" rx="1"/><rect x="13.5" y="4" width="7" height="4" rx="1"/><rect x="3.5" y="10" width="7" height="4" rx="1"/><rect x="13.5" y="10" width="7" height="4" rx="1"/><rect x="3.5" y="16" width="7" height="4" rx="1"/><rect x="13.5" y="16" width="7" height="4" rx="1"/>'),
    ret: svg('<path d="M20 5v6a3 3 0 0 1-3 3H6"/><path d="M10 10l-4 4 4 4"/>', 'stroke-width="2"'),
    book: svg('<path d="M12 6.5C10 5 7.5 4.5 4 4.8v13.4c3.5-.3 6 .2 8 1.8 2-1.6 4.5-2.1 8-1.8V4.8c-3.5-.3-6 .2-8 1.7z"/><path d="M12 6.5V20"/>'),
    spk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/><path d="M18.3 6.3a8 8 0 0 1 0 11.4"/></svg>',
    verbs: svg('<path d="M4 5.5h10M4 10h7M4 14.5h10M4 19h6"/><path d="M16.5 13.5l2 2 3.5-4"/>'),
    // module icons: one drawn symbol per category
    mVb: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>'),
    mVp: svg('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.4 2.8-5.2 5.5-5.2s4.9 1.8 5.5 5.2"/><circle cx="16.5" cy="9" r="2.6"/><path d="M16 14.3c2.4.2 4 1.9 4.5 4.7"/>'),
    mNd: svg('<path d="M12 3.5l8 4.2v8.6l-8 4.2-8-4.2V7.7z"/><path d="M4 7.7l8 4.2 8-4.2M12 11.9v8.6"/>'),
    mAa: svg('<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.9-.9 1.6-1.9-.4-1.2.3-2.4 1.6-2.4h2.1a3.2 3.2 0 0 0 3.2-3.2C20.5 7.3 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11.2" r="1.1"/><circle cx="10.4" cy="7.7" r="1.1"/><circle cx="14.8" cy="7.9" r="1.1"/>'),
    mPr: svg('<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    mCj: svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    mNg: svg('<circle cx="12" cy="12" r="8.5"/><path d="M6 18 18 6"/>'),
    mRl: svg('<rect x="3.5" y="3.5" width="10" height="6.5" rx="1.5"/><rect x="10.5" y="14" width="10" height="6.5" rx="1.5"/><path d="M7.5 10v5.2a2 2 0 0 0 2 2h1"/><path d="M9.3 15.4l1.8 1.8-1.8 1.8"/>'),
    mCp: svg('<path d="M12 4v15.5M7.5 19.5h9M5 7.5h14"/><path d="M5 7.5 2.5 13a2.5 2.5 0 0 0 5 0z"/><path d="M19 7.5 16.5 13a2.5 2.5 0 0 0 5 0z"/>'),
    mQs: svg('<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/><path d="M10 8.6a2.1 2.1 0 1 1 2.9 1.9c-.6.3-.9.8-.9 1.4v.3"/><path d="M12 14.2v.1"/>'),
  };

  const spkBtn = (text, cls = '') => `<button type="button" class="spk${cls ? ' ' + cls : ''}"${text != null ? ` data-say="${esc(text)}"` : ''} aria-label="Play audio">${ICON.spk}</button>`;
  const sayIt = (html, text) => `<span class="say" data-say="${esc(text)}">${html}</span>`;
  const tapHint = what => `<p class="tap-hint">${tapWord()} any ${what} to hear it.</p>`;

  /* ---------------- Router ---------------- */
  let view = 'home';
  function go(v) {
    const t = $('#toast'); if (t && t.classList.contains('has-action')) t.classList.remove('show', 'has-action');
    Speech.stop();
    if (v === 'list' && view === 'settings') settingsScroll = window.scrollY;
    if (v === 'verb' && view === 'list') listRestore = { y: window.scrollY, shown: listShown };
    if ((v === 'home' || v === 'drills') && quiz) quiz = null; // leaving the trainer ends the quiz (answers are already saved)
    if (v === 'quiz' && (view === 'home' || view === 'drills')) newQuiz();
    if (v === 'quiz') refreshQuizIfNeeded();
    if (v === 'dict') { if (view === 'home') Object.assign(dictState, { q: '', cat: 'all', y: 0, restore: false }); else dictState.restore = true; }
    view = v;
    render();
    if (!(v === 'settings' && settingsScroll) && !(v === 'list' && listRestore) && !(v === 'dict' && dictState.restore)) window.scrollTo(0, 0);
  }
  function render() {
    const app = $('#app');
    app.innerHTML = '';
    app.appendChild({ home: viewHome, quiz: viewQuiz, settings: viewSettings, progress: viewProgress, list: viewList, verb: viewVerb, guide: viewGuide, meanings: viewMeanings, noun: viewNoun, nmeanings: viewNMeanings, appsettings: viewAppSettings, drills: viewDrills, lessons: viewLessons, lesson: viewLesson, lword: viewLWord, aaword: viewAWord, aameanings: viewAMeanings, prword: viewPWord, cjword: viewCWord, qsword: viewQWord, drword: viewDWord, dict: viewDict }[view]());
  }

  let toastTimer;
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = el('<div id="toast" role="status"></div>'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.remove('has-action'); t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  /* ================= Lessons ================= */
  const LESSONS = window.LESSONS || [];
  const LBY = Object.fromEntries(LESSONS.map(l => [l.id, l]));
  const KEY_L = 'apprenez.lessons.v1';
  // done: id → when; last: { id, step }; score: id → { c, n }; open: level → folded open; added: what completed lessons put in the drills
  const LS = Object.assign({ done: {}, last: null, score: {}, open: {}, eng: true, added: { nd: [], aa: [], v: [] } }, load(KEY_L, {}));
  LS.added = Object.assign({ nd: [], aa: [], v: [] }, LS.added);
  const saveLS = () => save(KEY_L, LS);
  const LV_TITLE = { A1: 'Beginner', A2: 'Elementary', B1: 'Intermediate', B2: 'Upper intermediate', C1: 'Advanced', C2: 'Proficient' };
  const lessonsOf = lv => LESSONS.filter(l => l.level === lv);
  const lessonNo = l => lessonsOf(l.level).indexOf(l) + 1;
  const nextLesson = l => LESSONS[LESSONS.indexOf(l) + 1] || null;
  const L_TYPE = { lesson: 'Lesson', review: 'Review', conversation: 'Conversation' };
  // the ids a module's From Lessons group holds
  const lessonIds = m => (m === 'nd' ? LS.added.nd : m === 'aa' ? LS.added.aa : m === 'vb' || m === 'vp' ? [...new Set(LS.added.v.map(x => x.split('|')[0]))] : []);
  function completeLesson(l) {
    if (!LS.done[l.id]) LS.done[l.id] = Date.now();
    const a = l.adds || {};
    ['nd', 'aa', 'v'].forEach(k => (a[k] || []).forEach(x => { if (!LS.added[k].includes(x)) LS.added[k].push(x); }));
    saveLS();
  }
  // where Continue goes: the lesson you were on, or the one after it once it's done
  function continueTarget() {
    const last = LS.last && LBY[LS.last.id];
    if (!last) return null;
    if (!LS.done[last.id]) return { l: last, step: LS.last.step || 'learn' };
    // the next lesson not done yet: after the last one, or else the first in the list
    const after = LESSONS.slice(LESSONS.indexOf(last) + 1).find(l => !LS.done[l.id]) || LESSONS.find(l => !LS.done[l.id]);
    return after ? { l: after, step: 'learn', next: true } : null;
  }

  // the sounds the pronunciation lessons teach; say: what the voice reads for the sound on its own
  const SOUNDS = window.LESSON_SOUNDS || { a: { ipa: '[a]', say: 'a', ex: 'papa' } };
  // {x}: silent letters, [x]: the sound being taught
  const mk = s => esc(s).replace(/\{([^}]*)\}/g, '<span class="sil">$1</span>').replace(/\[([^\]]*)\]/g, '<mark class="snd">$1</mark>').replace(/‿/g, '<span class="lz">‿</span>').replace(/ \| /g, ' <span class="nolz" title="no liaison">|</span> ');
  const plain = s => String(s).replace(/[{}[\]]/g, '').replace(/‿/g, ' ').replace(/\s*\|\s*/g, ' ');
  const sayMk = s => `<span class="say" data-say="${esc(plain(s))}">${mk(s)}</span>`;
  const LI = {
    book: svg('<path d="M2.5 5.5h6a3.5 3.5 0 0 1 3.5 3.5v11a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 5.5h-6A3.5 3.5 0 0 0 12 9v11a2.5 2.5 0 0 1 2.5-2.5h7z"/>'),
    drills: svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
    down: svg('<path d="M6 9l6 6 6-6"/>'),
    tick: svg('<path d="M6 12.5l4 4 8-9"/>', 'stroke-width="2.4"'),
    dict: svg('<path d="M5.5 4.5A1.5 1.5 0 0 1 7 3h11.5v15.5H7A1.5 1.5 0 0 0 5.5 20z"/><path d="M5.5 20A1.5 1.5 0 0 0 7 21.5h11.5v-3"/><path d="M9.5 14l2.5-7 2.5 7M10.3 11.8h3.4"/>'),
    unmark: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.5l2.6 2.6L16 9.5"/>'),
  };

  /* ---------- Home: two folders ---------- */
  function viewHome() {
    const c = continueTarget();
    const total = LESSONS.length, done = LESSONS.filter(l => LS.done[l.id]).length;
    const STEP_NAME = { learn: 'Learn', practice: 'Practice', quiz: 'Quiz', words: 'Words' };
    const node = el(`
      <main class="screen home">
        <header class="home-head">
          <button class="icon home-gear" data-act="appsettings" aria-label="App settings">${ICON.gear}</button>
          <p class="eyebrow">Let’s Learn French!</p>
          <h1>Apprenons le français&nbsp;!</h1>
          <div class="rule"></div>
        </header>
        ${backupReminder()}
        ${c ? `<button class="resume" data-act="resume"><span class="r-eyebrow">${c.next ? 'Up next' : 'Continue where you left off'}</span>
          <span class="r-title" lang="fr">${esc(c.l.title)}</span>
          <span class="r-sub">${c.l.level} · ${L_TYPE[c.l.type]} ${lessonNo(c.l)}${c.next ? '' : ' · ' + STEP_NAME[c.step]}</span><span class="r-chev">${ICON.chev}</span></button>` : ''}
        <ul class="modules">
          <li><button class="module" data-act="lessons"><span class="m-icon">${LI.book}</span>
            <span class="m-text"><span class="m-title">Lessons</span><span class="m-sub">short lessons by level · ${done} of ${total} done</span></span><span class="m-chev">${ICON.chev}</span></button></li>
          <li><button class="module" data-act="drills"><span class="m-icon">${LI.drills}</span>
            <span class="m-text"><span class="m-title">Drills</span><span class="m-sub">10 modules of practice questions</span></span><span class="m-chev">${ICON.chev}</span></button></li>
          <li><button class="module" data-act="dict"><span class="m-icon">${LI.dict}</span>
            <span class="m-text"><span class="m-title">Dictionary</span><span class="m-sub">all ${fmtNum(dictEntries().length)} words, A to Z</span></span><span class="m-chev">${ICON.chev}</span></button></li>
        </ul>
      </main>`);
    $('[data-act="appsettings"]', node).onclick = () => go('appsettings');
    $('[data-act="lessons"]', node).onclick = () => go('lessons');
    $('[data-act="drills"]', node).onclick = () => go('drills');
    $('[data-act="dict"]', node).onclick = () => go('dict');
    if (c) $('[data-act="resume"]', node).onclick = () => openLesson(c.l.id, c.step);
    const bn = $('[data-act="bk-now"]', node);
    if (bn) {
      bn.onclick = saveBackup;
      $('[data-act="bk-later"]', node).onclick = () => { try { localStorage.setItem('apprenez.backupSnooze', String(Date.now() + DAY)); } catch (e) { /* ignore */ } render(); };
    }
    return node;
  }

  /* ---------- Lessons list ---------- */
  let lessonsEdit = false;
  function viewLessons() {
    const c = continueTarget(), cur = c && c.l.id;
    const levels = LV_LIST.filter(lv => lessonsOf(lv).length);
    const isOpen = lv => (lv in LS.open ? LS.open[lv] : c ? c.l.level === lv : lv === levels[0]);
    const row = (l, i) => {
      const done = !!LS.done[l.id];
      const right = lessonsEdit ? (done ? `<span class="ls-unmark">Mark as not done</span>` : '')
        : done ? `<span class="ls-done" aria-label="Completed">${LI.tick}</span>` : l.id === cur ? '<span class="ls-cont">Continue</span>' : '';
      return `<li><button class="ls-row${l.id === cur && !lessonsEdit ? ' cur' : ''}${done ? ' done' : ''}${l.type !== 'lesson' ? ' ' + l.type : ''}" data-l="${l.id}"${lessonsEdit && !done ? ' disabled' : ''}>
        <span class="ls-n">${i + 1}</span><span class="ls-t"><span class="ls-fr" lang="fr">${esc(l.title)}</span><span class="ls-en">${l.type !== 'lesson' ? `<b>${L_TYPE[l.type]}</b> · ` : ''}${esc(l.sub)}</span></span>${right}</button></li>`;
    };
    const level = lv => {
      const ls = lessonsOf(lv), done = ls.filter(l => LS.done[l.id]).length;
      return `<section class="lv${isOpen(lv) ? ' open' : ''}" data-lv="${lv}"><button class="lv-h" aria-expanded="${isOpen(lv)}"><span class="lvl lvl-${lv}">${lv}</span><span class="lv-name">${LV_TITLE[lv]}</span>
        <span class="lv-count">${done} of ${ls.length}</span><span class="lv-chev">${LI.down}</span></button>
        <div class="lv-bar"><div style="width:${Math.round(100 * done / ls.length)}%"></div></div>
        <ul class="ls-list">${ls.map(row).join('')}</ul></section>`;
    };
    const node = el(`
      <main class="screen page lessons-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to home">${ICON.back}<span>Home</span></button>
          <div class="bar-title">Lessons</div>
          <div class="bar-right">${lessonsEdit ? '<button class="ls-edit-done" data-act="edit">Done</button>' : `<button class="icon" data-act="edit" aria-label="Mark lessons as not done">${LI.unmark}</button>`}</div>
        </header>
        <div class="content ls-page">
          ${lessonsEdit ? '<p class="ls-hint">Tap a completed lesson to mark it as not done. Its words stay in the drills.</p>' : ''}
          ${levels.map(level).join('')}
          <p class="ls-more">More lessons will appear here as they’re written.</p>
        </div>
      </main>`);
    $('[data-act="back"]', node).onclick = () => { lessonsEdit = false; go('home'); };
    $('[data-act="edit"]', node).onclick = () => { lessonsEdit = !lessonsEdit; render(); };
    $$('.lv-h', node).forEach(b => b.onclick = () => { const lv = b.closest('.lv').dataset.lv; LS.open[lv] = !isOpen(lv); saveLS(); render(); });
    $$('.ls-row', node).forEach(b => b.onclick = () => {
      const id = b.dataset.l;
      if (lessonsEdit) { if (LS.done[id]) { delete LS.done[id]; saveLS(); toast('Marked as not done'); render(); } return; }
      openLesson(id, c && c.l.id === id && !c.next ? c.step : 'learn');
    });
    return node;
  }

  /* ---------- Drills: the ten modules ---------- */
  function viewDrills() {
    const n = V.VERBS.length.toLocaleString('en-US');
    const m = (id, icon, title, sub) => `<li><button class="module" data-mod="${id}"><span class="m-icon">${icon}</span>
      <span class="m-text"><span class="m-title">${title}</span><span class="m-sub">${sub}</span></span><span class="m-chev">${ICON.chev}</span></button></li>`;
    const node = el(`
      <main class="screen page drills-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to home">${ICON.back}<span>Home</span></button>
          <div class="bar-title">Drills</div><div class="bar-right"></div>
        </header>
        <div class="content"><ul class="modules">
          ${m('vb', ICON.mVb, 'Verbs', 'every form of a tense at once')}
          ${m('vp', ICON.mVp, 'Verbs &amp; Pronouns', `${n} verbs · ${V.TENSES.length} tenses`)}
          ${m('nd', ICON.mNd, 'Nouns &amp; Determiners', `${fmtNum(N.NOUNS.length)} nouns · 5 kinds of determiner`)}
          ${m('aa', ICON.mAa, 'Adjectives &amp; Adverbs', `${fmtNum(A.WORDS.length)} words · agreement and position`)}
          ${m('pr', ICON.mPr, 'Prepositions', `à, de, en and ${P.WORDS.length - 3} more · verbs and adjectives + à / de`)}
          ${m('cj', ICON.mCj, 'Conjunctions', `${CJ.WORDS.filter(x => x.kind === 'c').length} conjunctions · moods · Join the Sentences`)}
          ${m('qs', ICON.mQs, 'Questions', 'intonation, est-ce que, inversion · question words')}
          ${m('ng', ICON.mNg, 'Negation', 'not, never, nothing, nobody · word order')}
          ${m('rl', ICON.mRl, 'Relative Pronouns', 'who, that, where, whose · Join the Sentences')}
          ${m('cp', ICON.mCp, 'Comparisons', 'more, less, as … as · the most · better')}
        </ul></div>
      </main>`);
    $('[data-act="back"]', node).onclick = () => go('home');
    $$('[data-mod]', node).forEach(b => b.onclick = () => { setModule(b.dataset.mod); go('quiz'); });
    return node;
  }

  /* ---------- A lesson: Learn, Practice, Quiz, Words ---------- */
  const STEP_LABEL = { learn: 'Learn', practice: 'Practice', quiz: 'Quiz', words: 'Words' };
  const stepsOf = l => ['learn', 'practice', 'quiz', 'words'].filter(s => (s === 'learn' ? l.learn : s === 'practice' ? l.passage || (l.practice || []).length : s === 'quiz' ? (l.quiz || []).length : (l.words || []).length));
  let LZ = null; // { id, step, max, pi, qi, qres }
  function openLesson(id, step) {
    const l = LBY[id]; if (!l) return;
    const steps = stepsOf(l);
    if (!steps.includes(step)) step = steps[0];
    // a lesson you've done can be revisited step by step; one you're on can go back to any step you've reached
    const max = LS.done[id] ? steps.length - 1 : Math.max(steps.indexOf(step), LZ && LZ.id === id ? LZ.max : 0);
    LZ = { id, step, max, pi: 0, qi: 0, qres: [] };
    LS.last = { id, step }; saveLS();
    go('lesson');
  }
  function lessonStep(step) {
    const l = LBY[LZ.id], steps = stepsOf(l);
    LZ.step = step; LZ.max = Math.max(LZ.max, steps.indexOf(step));
    if (step === 'quiz') { LZ.qi = 0; LZ.qres = []; }
    if (step === 'practice') LZ.pi = 0;
    // reaching the end completes the lesson, whatever the score
    if (steps.indexOf(step) === steps.length - 1 && (step === 'words' || !LS.done[l.id])) completeLesson(l);
    LS.last = { id: l.id, step }; saveLS();
    render(); window.scrollTo(0, 0);
  }
  // what [a], [y]… mean: shown at the top of every lesson that uses the symbols
  const IPA_NOTE = `<div class="l-ipa"><p class="l-ipa-h">Sound symbols</p>
    <p>A symbol in square brackets, like [a] or [u], stands for one sound, whatever letters spell it. These symbols come from the International Phonetic Alphabet (IPA), which dictionaries use to show how words are said.</p>
    <p>They aren’t letters: [y] is the sound of the French u in <span lang="fr">${sayIt('la rue', 'la rue')}</span>, not the letter y, and [u] is the sound of ou in <span lang="fr">${sayIt('la roue', 'la roue')}</span>.</p></div>`;
  function learnBlocks(blocks) {
    return '<div class="gd-use l-learn">' + blocks.map(b => {
      if (typeof b === 'string') return `<p>${esc(b)}</p>`;
      if (b.ex) return `<p class="gd-form-ex"><span class="fr" lang="fr">${sayMk(b.ex[0])}</span><span class="en">${esc(b.ex[1])}</span></p>`;
      if (b.words) return `<p class="l-words" lang="fr">${b.words.map(sayMk).join('')}</p>`;
      if (b.ipa) return IPA_NOTE;
      if (b.table) {
        // row labels ([i], é…) are plain text; sayCols picks the columns you tap to hear, or else cells with markup or spaces
        // a cell that is only sound symbols ([z], [ø] [œ]) stays literal; enCols are English descriptions
        const [head, ...rows] = b.table, ipa = c => /^(\[[^\]]+\]\s*)+$/.test(c);
        const says = (c, k) => (b.sayCols ? b.sayCols.includes(k) : k && !ipa(c) && /[[{ ‿]/.test(c));
        const en = k => b.enCols && b.enCols.includes(k);
        return `<table class="gd-table" lang="fr"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, k) => { const v = says(c, k) ? sayMk(c) : !k || ipa(c) || en(k) ? esc(c) : mk(c); return k ? `<td${en(k) ? ' class="en" lang="en"' : ipa(c) ? ' class="ipa"' : ''}>${v}</td>` : `<th>${v}</th>`; }).join('')}</tr>`).join('')}</tbody></table>`;
      }
      return '';
    }).join('') + '</div>';
  }
  function viewLesson() {
    const l = LBY[LZ.id], steps = stepsOf(l), si = steps.indexOf(LZ.step);
    const node = el(`
      <main class="screen page lesson">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to lessons">${ICON.back}<span>Lessons</span></button>
          <div class="bar-title">${l.level} · ${L_TYPE[l.type]} ${lessonNo(l)}</div><div class="bar-right"></div>
        </header>
        <nav class="steps">${steps.map((s, i) => `<button class="st${i === si ? ' on' : ''}${i < si || (LS.done[l.id] && i !== si) ? ' ok' : ''}" data-step="${s}"${i > LZ.max ? ' disabled' : ''}><i></i>${STEP_LABEL[s]}</button>`).join('')}</nav>
        <div class="content l-body"></div>
        <div class="l-foot"></div>
      </main>`);
    $('[data-act="back"]', node).onclick = () => go('lessons');
    $$('.st', node).forEach(b => b.onclick = () => { if (!b.disabled && b.dataset.step !== LZ.step) lessonStep(b.dataset.step); });
    const body = $('.l-body', node), foot = $('.l-foot', node);
    const nextStep = steps[si + 1];
    const footBtn = (label, fn) => { foot.innerHTML = `<button class="btn primary">${label}</button>`; foot.firstChild.onclick = fn; };
    if (LZ.step === 'learn') {
      body.innerHTML = `<p class="l-theme"><span class="lvl lvl-${l.level}">${l.level}</span> ${esc(l.theme || '')}</p>
        <h1 class="l-title" lang="fr">${esc(l.title)}</h1><p class="l-sub">${esc(l.sub)}</p><div class="q-rule"></div>
        ${tapHint('example')}${learnBlocks(l.learn)}`;
      footBtn(nextStep ? STEP_LABEL[nextStep] : 'Done', () => (nextStep ? lessonStep(nextStep) : go('lessons')));
    } else if (LZ.step === 'practice') {
      const P = l.passage;
      body.innerHTML = `${P ? `<p class="l-label">Read and listen</p>
        <h2 class="ps-title" lang="fr">${esc(P.title)} ${spkBtn(P.lines.map(x => plain(x[0])).join(' '))}</h2>
        <div class="ps-tools"><span class="tap-hint">${tapWord()} a sentence to hear it.</span><label class="eng-sw"><input type="checkbox"${LS.eng ? ' checked' : ''}><span></span>English</label></div>
        <div class="ps${LS.eng ? '' : ' no-en'}">${P.lines.map(([fr, en]) => `<p class="ps-s say" data-say="${esc(plain(fr))}"><span class="ps-fr" lang="fr">${mk(fr)}</span><span class="ps-en">${esc(en)}</span></p>`).join('')}</div>` : ''}
        ${(l.practice || []).length ? `<p class="l-label">Try it <span class="l-free">no score</span><span class="l-count"></span></p><div class="try"></div>` : ''}`;
      const sw = $('.eng-sw input', body);
      if (sw) sw.onchange = () => { LS.eng = sw.checked; saveLS(); $('.ps', body).classList.toggle('no-en', !sw.checked); };
      const host = $('.try', body), items = l.practice || [];
      const showItem = () => {
        if (!host) return;
        if (LZ.pi >= items.length) {
          $('.l-count', body).textContent = '';
          host.innerHTML = `<p class="try-end">That’s all the practice. Start the quiz when you’re ready.</p><button class="link-btn" data-act="again">Practise again</button>`;
          $('[data-act="again"]', host).onclick = () => { LZ.pi = 0; showItem(); };
          return;
        }
        $('.l-count', body).textContent = `${LZ.pi + 1} of ${items.length}`;
        exRender(host, items[LZ.pi], { scored: false, next: () => { LZ.pi++; showItem(); }, nextLabel: LZ.pi + 1 < items.length ? 'Next' : 'Finish' });
      };
      showItem();
      footBtn(nextStep === 'quiz' ? 'Start the quiz' : nextStep ? STEP_LABEL[nextStep] : 'Done', () => (nextStep ? lessonStep(nextStep) : go('lessons')));
    } else if (LZ.step === 'quiz') {
      const items = l.quiz;
      foot.remove();
      const showQ = () => {
        if (LZ.qi >= items.length) {
          const c = LZ.qres.filter(Boolean).length;
          LS.score[l.id] = { c, n: items.length, at: Date.now() }; saveLS();
          return nextStep ? lessonStep(nextStep) : (completeLesson(l), go('lessons'));
        }
        const it = items[LZ.qi];
        body.innerHTML = `<div class="pbar l-pbar"><div style="width:${(100 * LZ.qi) / items.length}%"></div></div>
          <div class="q-meta">Question ${LZ.qi + 1} of ${items.length}<span class="dot">·</span>${EX_NAME[it.t]}</div><div class="l-q"></div>`;
        exRender($('.l-q', body), it, { scored: true, next: ok => { LZ.qres.push(ok); LZ.qi++; showQ(); window.scrollTo(0, 0); }, nextLabel: LZ.qi + 1 < items.length ? 'Next' : 'See the results' });
      };
      showQ();
    } else {
      const sc = LS.score[l.id];
      body.innerHTML = `<div class="l-done"><span class="ls-done big">${LI.tick}</span><div><p class="l-done-t">Lesson complete</p>
          ${sc ? `<p class="l-done-s">Quiz: ${sc.c} of ${sc.n} correct</p>` : ''}</div></div>
        <p class="l-label">New words in this lesson</p><p class="tap-hint">${tapWord()} a word to see its page, or the speaker to hear it.</p>
        <ul class="wd">${l.words.map((w, i) => `<li><button class="wd-row" data-w="${i}"><span class="wd-w" lang="fr">${esc(w.w)}</span><span class="wd-en">${esc(w.en)}</span><span class="m-chev">${ICON.chev}</span></button>${spkBtn(w.w, 'wd-spk')}</li>`).join('')}</ul>
        ${l.adds && Object.values(l.adds).some(a => a.length) ? `<p class="l-note">These words are now in <b>From Lessons</b> in the ${[l.adds.nd && l.adds.nd.length && 'Nouns &amp; Determiners', l.adds.aa && l.adds.aa.length && 'Adjectives &amp; Adverbs', l.adds.v && l.adds.v.length && 'Verbs'].filter(Boolean).join(' and ')} drills.</p>` : ''}`;
      $$('.wd-row', body).forEach(b => b.onclick = () => openLessonWord(l.id, +b.dataset.w));
      const nx = nextLesson(l);
      foot.innerHTML = `${nx ? `<button class="btn primary" data-act="next">Next:&nbsp;<span lang="fr">${esc(nx.title)}</span></button>` : ''}<button class="btn ghost-btn" data-act="list">Back to lessons</button>`;
      if (nx) $('[data-act="next"]', foot).onclick = () => openLesson(nx.id, 'learn');
      $('[data-act="list"]', foot).onclick = () => go('lessons');
    }
    return node;
  }

  /* ---------- A lesson's word: its drill page, or a simple page of its own ---------- */
  let lwordRef = null, lwordFrom = 'lesson';
  function openLessonWord(lid, i) {
    const w = LBY[lid].words[i];
    if (w.nd && N.BY_ID[w.nd]) { setModule('nd'); nounId = w.nd; nounFrom = 'lesson'; go('noun'); return; }
    if (w.aa && A.BY_ID[w.aa]) { setModule('aa'); openAA(w.aa, 'lesson'); return; }
    if (w.v && V.BY_ID[w.v]) { setModule('vb'); verbId = w.v; verbFrom = 'lesson'; go('verb'); return; }
    lwordRef = { lid, i }; lwordFrom = 'lesson'; go('lword');
  }
  function viewLWord() {
    const l = LBY[lwordRef.lid], w = l.words[lwordRef.i];
    const node = el(`
      <div class="screen page verb-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to the ${lwordFrom === 'dict' ? 'Dictionary' : 'lesson'}">${ICON.back}<span>${lwordFrom === 'dict' ? 'Dictionary' : 'Lesson'}</span></button>
          <div class="bar-title"></div><div class="bar-right"></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(w.w), w.w)}${spkBtn(w.w)}</h1>
          <p class="verb-sub">${esc(w.en)}</p>
          ${w.ex ? `<ul class="gd-ex"><li><span class="fr" lang="fr">${sayIt(esc(w.ex[0]), w.ex[0])}</span><span class="en">${esc(w.ex[1])}</span></li></ul>` : ''}
          <h3 class="pg-h">From the lessons</h3>
          <p class="pg-p"><a href="#" class="lk-lesson" lang="fr">${esc(l.title)}</a> · ${l.level} ${L_TYPE[l.type]} ${lessonNo(l)}</p>
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => go(lwordFrom);
    $('.lk-lesson', node).onclick = e => { e.preventDefault(); if (lwordFrom === 'dict') openLesson(l.id, 'learn'); else go('lesson'); };
    return node;
  }

  /* ================= Dictionary ================= */
  // every word in the app, A to Z; search finds headwords, English meanings, and any form (plurals, feminines, conjugations)
  const fold = s => V.strip(V.norm(String(s || ''))).replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  const FORMS = {}; // 'v:manger' → [[folded, form], …]
  function formsOfWord(kind, id) {
    const k = kind + ':' + id;
    if (FORMS[k]) return FORMS[k];
    let out = [];
    if (kind === 'v') {
      const v = V.BY_ID[id];
      if (v) { const S = V.forms(v); v.ppA.forEach(p => out.push(p, p + 'e', p.endsWith('s') ? p : p + 's', p + 'es')); for (const t in S) S[t].forEach(a => a && a.forEach(f => out.push(f))); }
    } else if (kind === 'n') { const n = N.BY_ID[id]; if (n) N.variants(n).forEach(x => N.altsOf(n, x).forEach(f => out.push(f))); }
    else if (kind === 'a') { const a = A.BY_ID[id]; if (a) A.formsOf(a).forEach(f => out.push(A.wordOf(a, f))); }
    else if (kind === 'q') out = id === 'quel' ? QS.QUEL.slice() : id === 'lequel' ? QS.LEQUEL.slice() : [];
    const seen = new Set();
    FORMS[k] = out.filter(Boolean).map(f => [/[^\x00-\x7f]/.test(f) ? fold(f) : f.toLowerCase(), f]).filter(([s]) => !seen.has(s) && seen.add(s));
    return FORMS[k];
  }
  // the first form of a word that starts with what was typed
  const formHit = (kind, id, q) => { if (!q || !id || !kind) return null; const f = formsOfWord(kind, id).find(([s]) => s.startsWith(q)); return f ? f[1] : null; };
  const FORM_KIND = { v: 'v', n: 'n', a: 'a', qs: 'q' };

  const DICT_CATS = [['all', 'All'], ['n', 'Nouns'], ['v', 'Verbs'], ['a', 'Adjectives', 'Adj.'], ['d', 'Adverbs', 'Adv.'], ['o', 'Other']];
  let DICT = null;
  function dictEntries() {
    if (DICT) return DICT;
    const out = [], seen = new Set();
    const add = (k, id, w, en, tag, cat, extra) => {
      const sw = w.replace(/^(se |s’|s'|le |la |les |l’|l')/i, '');
      const dk = fold(w) + '|' + tag;
      if (seen.has(dk)) return;
      seen.add(dk);
      out.push(Object.assign({ k, id, w, en: en || '', tag, cat, key: fold(sw).replace(/[^a-z0-9]/g, ''), fw: fold(sw), ff: fold(w), fe: fold(en) }, extra));
    };
    V.VERBS.forEach(v => add('v', v.id, v.id, V.englishGloss(v), 'v.', 'v'));
    N.NOUNS.forEach(n => add('n', n.id, n.w, n.en + (n.fem ? ' · f. ' + n.fem : ''), 'n.' + n.g + '.' + (n.pluralOnly ? 'pl.' : ''), 'n'));
    A.WORDS.forEach(x => add('a', x.id, x.w, x.en, x.t === 'a' ? 'adj.' : 'adv.', x.t === 'a' ? 'a' : 'd'));
    P.WORDS.forEach(x => add('p', x.id, x.w, x.en, 'prep.', 'o'));
    CJ.WORDS.forEach(x => add('cj', x.id, x.w, x.en, x.kind === 'p' ? 'prep.' : 'conj.', 'o'));
    QS.WORDS.forEach(x => add('qs', x.id, x.w, x.en, 'question', 'o'));
    [['ng', 'negation'], ['rl', 'relative'], ['cp', 'comparison']].forEach(([m, tag]) => { if (DRILL[m]) DRILL[m].WORDS.forEach(x => add(m, x.id, x.w, x.en, tag, 'o')); });
    LESSONS.forEach(l => (l.words || []).forEach((w, i) => {
      if ((w.nd && N.BY_ID[w.nd]) || (w.aa && A.BY_ID[w.aa]) || (w.v && V.BY_ID[w.v])) return;
      add('l', l.id + '#' + i, w.w, w.en, 'lesson', 'o', { lid: l.id, i });
    }));
    const CO = { v: 0, n: 1, a: 2, d: 3, o: 4 };
    out.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.ff < b.ff ? -1 : a.ff > b.ff ? 1 : CO[a.cat] - CO[b.cat]));
    out.forEach((e, i) => { e.o = i; const c = e.key[0] || ''; e.letter = /[a-z]/.test(c) ? c.toUpperCase() : '#'; });
    DICT = out;
    return out;
  }
  // Seen (some forms still being practised) and Done (some forms done), across every drill module
  function dictStatus() {
    const st = {};
    const add = (k, f) => { const s = st[k] || (st[k] = {}); if (f.learnedAt) s.done = true; else s.seen = true; };
    MODS.forEach(m => {
      const forms = (m === mod ? data : dataFor(load(KEYS[m].d, {}))).forms || {};
      for (const key in forms) {
        const [a, b] = key.split('|');
        if (m === 'pr') { if (P.BY_ID[b]) add('p:' + b, forms[key]); continue; }
        add((m === 'vb' || m === 'vp' ? 'v' : m === 'nd' ? 'n' : m === 'aa' ? 'a' : m) + ':' + a, forms[key]);
      }
    });
    return st;
  }
  const dictState = { q: '', cat: 'all', y: 0, restore: false };
  function dictFilter() {
    const q = fold(dictState.q);
    const list = dictEntries().filter(e => dictState.cat === 'all' || e.cat === dictState.cat);
    if (!q) return list.map(e => ({ e }));
    const qk = q.replace(/[^a-z0-9]/g, '');
    const wordStart = new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const out = [];
    for (const e of list) {
      let r = -1, hint = null;
      if (e.fw === q || e.ff === q) r = 0;
      else if (e.fw.startsWith(q) || e.ff.startsWith(q) || (qk && e.key.startsWith(qk))) r = 1;
      else {
        const h = formHit(FORM_KIND[e.k], e.id, q);
        if (h) { hint = h; r = fold(h) === q ? 0 : 2; }
        else if (wordStart.test(e.fe)) r = 3;
        else if (e.ff.includes(q) || e.fe.includes(q)) r = 4;
      }
      if (r > 0 && !hint && FORM_KIND[e.k]) { const x = formsOfWord(FORM_KIND[e.k], e.id).find(([s]) => s === q); if (x && x[1] !== e.w) { r = 0; hint = x[1]; } }
      if (r >= 0) out.push({ e, r, hint });
    }
    return out.sort((a, b) => a.r - b.r || a.e.o - b.e.o);
  }
  function openDictEntry(e) {
    dictState.y = window.scrollY;
    if (e.k === 'v') { setModule('vb'); verbId = e.id; verbFrom = 'dict'; go('verb'); }
    else if (e.k === 'n') { setModule('nd'); nounId = e.id; nounFrom = 'dict'; go('noun'); }
    else if (e.k === 'a') { setModule('aa'); openAA(e.id, 'dict'); }
    else if (e.k === 'p') { setModule('pr'); openPR(e.id, 'dict'); }
    else if (e.k === 'cj') { setModule('cj'); openCJ(e.id, 'dict'); }
    else if (e.k === 'qs') { setModule('qs'); openQS(e.id, 'dict'); }
    else if (e.k === 'l') { lwordRef = { lid: e.lid, i: e.i }; lwordFrom = 'dict'; go('lword'); }
    else { setModule(e.k); openDR(e.id, 'dict'); }
  }
  function viewDict() {
    const st = dictStatus();
    const node = el(`
      <div class="screen page list-page dict-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to Home">${ICON.back}<span>Home</span></button>
          <div class="bar-title">Dictionary</div><div class="bar-right"></div>
        </header>
        <div class="list-tools">
          <label class="search"><span class="sr">Search</span>
            <input type="search" placeholder="Search in French or English" value="${esc(dictState.q)}" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
          </label>
          <div class="dchips" role="group" aria-label="Show">${DICT_CATS.map(([id, label, short]) => `<button type="button" class="dchip${dictState.cat === id ? ' on' : ''}" data-cat="${id}" aria-pressed="${dictState.cat === id}"${short ? ` aria-label="${label}"` : ''}>${short || label}</button>`).join('')}</div>
          <p class="list-count muted dict-count"><span data-count></span><span class="dict-legend"><span><i class="rdot"></i>Seen</span><span><i class="ldot"></i>Done</span></span></p>
        </div>
        <ul class="dict-list" role="list"></ul>
        <p class="empty list-empty" hidden>No matches.</p>
        <nav class="az" aria-label="Jump to a letter"></nav>
      </div>`);
    const box = $('.dict-list', node), tools = $('.list-tools', node), az = $('.az', node), empty = $('.list-empty', node);
    const RH = 62, HH = 30;
    let rows = [], offs = [], total = 0, range = '';
    const rowHtml = (x, i) => {
      if (x.h) return `<li class="dct-h" style="top:${offs[i]}px" aria-hidden="true">${x.h}</li>`;
      const e = x.e, s = st[e.k + ':' + e.id] || {};
      return `<li class="dct" style="top:${offs[i]}px" data-i="${i}"><span class="dct-text"><span class="dct-w"><span class="f" lang="fr">${esc(e.w)}</span><span class="dct-tag">${esc(e.tag)}</span>${s.seen ? '<i class="rdot" title="Seen"></i>' : ''}${s.done ? '<i class="ldot" title="Done"></i>' : ''}</span>`
        + `<span class="meta">${x.hint ? `<b lang="fr">${esc(x.hint)}</b> · ` : ''}${esc(e.en)}</span></span><span class="row-chev">${ICON.chev}</span></li>`;
    };
    const draw = force => {
      const r = box.getBoundingClientRect();
      const a = -r.top - 600, b = -r.top + window.innerHeight + 600;
      let lo = 0, hi = rows.length;
      while (lo < hi) { const m = (lo + hi) >> 1; if (offs[m + 1] <= a) lo = m + 1; else hi = m; }
      let end = lo; while (end < rows.length && offs[end] < b) end++;
      const key = lo + ':' + end;
      if (!force && key === range) return;
      range = key;
      let h = ''; for (let i = lo; i < end; i++) h += rowHtml(rows[i], i);
      box.innerHTML = h;
    };
    const stickyH = () => (parseFloat(getComputedStyle(tools).top) || 0) + tools.offsetHeight;
    const jump = L => {
      let i = rows.findIndex(x => x.h && x.h >= L);
      if (i < 0) i = rows.length - 1;
      window.scrollTo(0, Math.max(0, box.getBoundingClientRect().top + window.scrollY + offs[i] - stickyH()));
    };
    const build = () => {
      const res = dictFilter(), heads = !dictState.q.trim();
      rows = []; let last = null;
      res.forEach(x => { if (heads && x.e.letter !== last) { last = x.e.letter; rows.push({ h: last }); } rows.push(x); });
      offs = [0]; rows.forEach(x => offs.push(offs[offs.length - 1] + (x.h ? HH : RH)));
      total = offs[offs.length - 1];
      box.style.height = total + 'px';
      $('[data-count]', node).textContent = `${fmtNum(res.length)} ${res.length === 1 ? 'word' : 'words'}`;
      empty.hidden = res.length > 0;
      const have = new Set(rows.filter(x => x.h).map(x => x.h));
      az.hidden = !heads || !rows.length;
      az.innerHTML = (have.has('#') ? ['#'] : []).concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')).map(L => `<span data-l="${L}"${have.has(L) ? '' : ' class="off"'}>${L}</span>`).join('');
      draw(true);
    };
    build();
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (box.isConnected) draw(); }); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const cleanup = new MutationObserver(() => { if (!node.isConnected) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cleanup.disconnect(); } });
    cleanup.observe(document.getElementById('app'), { childList: true });
    box.addEventListener('click', ev => { const li = ev.target.closest('.dct'); if (li) openDictEntry(rows[+li.dataset.i].e); });
    // the A–Z strip: tap or slide a finger down it
    const azAt = (x, y) => { const t = document.elementFromPoint(x, y); return t && t.dataset && t.dataset.l; };
    let lastL = null;
    const azGo = ev => { const p = ev.touches ? ev.touches[0] : ev; const L = azAt(p.clientX, p.clientY); if (L && L !== lastL) { lastL = L; jump(L); } };
    az.addEventListener('touchstart', ev => { ev.preventDefault(); lastL = null; azGo(ev); }, { passive: false });
    az.addEventListener('touchmove', ev => { ev.preventDefault(); azGo(ev); }, { passive: false });
    az.addEventListener('click', ev => { lastL = null; azGo(ev); });
    $('[data-act="back"]', node).onclick = () => go('home');
    $$('.dchip', node).forEach(b => b.onclick = () => {
      dictState.cat = b.dataset.cat;
      $$('.dchip', node).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      build(); window.scrollTo(0, 0);
    });
    const search = $('input[type=search]', node);
    let t;
    search.oninput = () => { clearTimeout(t); t = setTimeout(() => { dictState.q = search.value; build(); window.scrollTo(0, 0); }, 150); };
    if (dictState.restore) { dictState.restore = false; requestAnimationFrame(() => { window.scrollTo(0, dictState.y); draw(true); }); }
    // build the conjugation index a little at a time, so searching for a form is instant later
    if (!FORMS.__warm) {
      FORMS.__warm = true;
      let i = 0;
      const step = () => { const end = Math.min(V.VERBS.length, i + 250); for (; i < end; i++) formsOfWord('v', V.VERBS[i].id); if (i < V.VERBS.length) setTimeout(step, 30); };
      setTimeout(step, 400);
    }
    return node;
  }

  /* ---------- Exercises ---------- */
  const EX_NAME = { listen: 'Listen and choose', same: 'Same or different?', sound: 'Select the sound', silent: 'Tap the silent letters', find: 'Find the sound', dict: 'Dictation', mc: 'Multiple choice', liaison: 'Mark the liaisons' };
  const bigSpk = (text, label = 'Listen') => `<button type="button" class="big-spk" data-say="${esc(text)}" aria-label="Play audio">${ICON.spk}<span>${label}</span></button>`;
  const soundBtn = k => `<button type="button" class="snd-spk" data-snd="${k}" aria-label="Hear the sound ${SOUNDS[k].ipa}">${ICON.spk}<span class="snd-ipa">${SOUNDS[k].ipa}</span><span class="snd-ex" lang="fr">as in ${esc(SOUNDS[k].ex)}</span></button>`;
  const playSound = k => Speech.say([SOUNDS[k].say ? [SOUNDS[k].say] : null, [SOUNDS[k].ex]].filter(Boolean));
  // scored: one try (quiz); otherwise try again until right, or show the answer (practice). next(ok) moves on.
  function exRender(host, it, o) {
    const fn = EX[it.t];
    host.innerHTML = `<div class="ex ex-${it.t}"><div class="ex-body"></div><div class="msg"><span class="msg-main"></span><span class="msg-sub"></span></div><div class="ex-act"></div></div>`;
    const box = $('.ex', host), msgEl = $('.msg', box), act = $('.ex-act', box);
    let tries = 0, over = false;
    const api = {
      body: $('.ex-body', box), box,
      say(main, sub = '', cls = '') { msgEl.className = 'msg show ' + cls; $('.msg-main', msgEl).textContent = main; $('.msg-sub', msgEl).innerHTML = sub; },
      // the answer is settled: show why, then Next
      finish(ok, main) {
        if (over) return; over = true;
        api.say(main || (ok ? pick(['Correct!', 'Yes!', 'That’s right.']) : 'Not quite.'), it.why ? esc(it.why) : '', ok ? 'good' : 'bad');
        act.innerHTML = `<button class="btn primary">${o.nextLabel || 'Next'}</button>`;
        act.firstChild.onclick = () => o.next(ok && tries <= 1);
        box.classList.add('over');
      },
      // a wrong try: in the quiz that settles it; in practice, try again
      wrong(reveal) {
        tries++;
        if (o.scored) { reveal(); api.finish(false); return; }
        api.say('Not quite. Try again!', '<a href="#" class="show-ans">Show the answer</a>', 'bad');
        $('.show-ans', msgEl).onclick = e => { e.preventDefault(); reveal(); api.finish(false, 'Here’s the answer.'); };
      },
      right() { tries++; api.finish(true); },
      get over() { return over; },
      scored: o.scored,
    };
    fn(it, api, act);
  }
  const optMark = (b, ok) => { b.classList.add(ok ? 'right' : 'wrong'); $('.mark', b).innerHTML = ok ? ICON.check : ICON.cross; };
  const optBtns = (opts, fr = true) => `<div class="opts">${opts.map((x, i) => `<button class="opt" data-i="${i}"${fr ? ' lang="fr"' : ''}><span class="mark"></span><span class="txt">${x}</span></button>`).join('')}</div>`;
  function wireOpts(api, isRight, reveal) {
    $$('.opt', api.body).forEach(b => b.onclick = () => {
      if (api.over || b.disabled) return;
      if (isRight(+b.dataset.i)) { optMark(b, true); $$('.opt', api.body).forEach(x => x.disabled = true); api.right(); }
      else { optMark(b, false); b.disabled = true; api.wrong(() => { reveal(); $$('.opt', api.body).forEach(x => x.disabled = true); }); }
    });
  }
  const EX = {
    listen(it, api) {
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Listen, then choose what you heard.')}</p>${bigSpk(it.say)}${optBtns(it.opts.map(esc), !it.en)}`;
      setTimeout(() => Speech.say([[it.say]]), 250);
      wireOpts(api, i => i === it.a, () => optMark($$('.opt', api.body)[it.a], true));
    },
    mc(it, api) {
      api.body.innerHTML = `<p class="ex-q">${esc(it.q).replace(/«\s*([^»]+?)\s*»/g, (m, w) => `« <span lang="fr">${w}</span> »`)}</p>${optBtns(it.opts.map(esc), !it.en)}`;
      wireOpts(api, i => i === it.a, () => optMark($$('.opt', api.body)[it.a], true));
    },
    sound(it, api) {
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Which sound do the highlighted letters make?')}</p>
        <p class="ex-word" lang="fr">${sayMk(it.w)} ${spkBtn(plain(it.w))}</p>
        <div class="opts snd-opts">${it.opts.map((k, i) => `<div class="snd-row"><button class="opt" data-i="${i}"><span class="mark"></span><span class="txt">${SOUNDS[k].ipa} <small lang="fr">as in ${esc(SOUNDS[k].ex)}</small></span></button><button class="spk snd-play" data-k="${k}" aria-label="Hear ${SOUNDS[k].ipa}">${ICON.spk}</button></div>`).join('')}</div>`;
      $$('.snd-play', api.body).forEach(b => b.onclick = e => { e.stopPropagation(); playSound(b.dataset.k); });
      wireOpts(api, i => it.opts[i] === it.a, () => optMark($$('.opt', api.body)[it.opts.indexOf(it.a)], true));
    },
    same(it, api) {
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Listen to both. Do they sound the same?')}</p>
        <div class="pair"><button class="pair-w" data-say="${esc(it.a)}">${ICON.spk}<span lang="fr">${esc(it.a)}</span></button><button class="pair-w" data-say="${esc(it.b)}">${ICON.spk}<span lang="fr">${esc(it.b)}</span></button></div>
        ${optBtns(['Same', 'Different'], false)}`;
      setTimeout(() => Speech.say([[it.a], [it.b]]), 250);
      // one choice, then the reason, whichever way it went; the words can still be played
      $$('.opt', api.body).forEach(b => b.onclick = () => {
        if (api.over) return;
        const ok = (+b.dataset.i === 0) === !!it.same;
        optMark(b, ok);
        if (!ok) optMark($$('.opt', api.body)[it.same ? 0 : 1], true);
        $$('.opt', api.body).forEach(x => x.disabled = true);
        api.finish(ok, ok ? (it.same ? 'Yes, they sound the same.' : 'Yes, they sound different.') : (it.same ? 'They actually sound the same.' : 'They actually sound different.'));
      });
    },
    silent(it, api, act) {
      // letters you can tap; spaces and apostrophes can't be
      const letters = [];
      let silentMode = false;
      for (const ch of it.w) { if (ch === '{') { silentMode = true; continue; } if (ch === '}') { silentMode = false; continue; } letters.push({ ch, s: silentMode }); }
      const word = plain(it.w);
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Tap every letter you don’t hear, then check.')}</p>
        <p class="ex-letters" lang="fr">${letters.map((x, i) => (/[\s’']/.test(x.ch) ? `<span class="gap">${x.ch === ' ' ? '&nbsp;' : x.ch}</span>` : `<button class="lt" data-i="${i}">${esc(x.ch)}</button>`)).join('')}</p>
        <p class="ex-center">${spkBtn(word)}</p>`;
      act.innerHTML = '<button class="btn primary">Check</button>';
      $$('.lt', api.body).forEach(b => b.onclick = () => { if (!api.over) { b.classList.toggle('sel'); b.classList.remove('bad'); } });
      const reveal = () => $$('.lt', api.body).forEach(b => { const s = letters[+b.dataset.i].s; b.classList.toggle('sil-ok', s); if (b.classList.contains('sel') && !s) b.classList.add('bad'); });
      act.firstChild.onclick = () => {
        if (api.over) return;
        const ok = $$('.lt', api.body).every(b => b.classList.contains('sel') === letters[+b.dataset.i].s);
        if (!$$('.lt.sel', api.body).length) return api.say('Tap the letters you don’t hear first.', '', 'warn');
        if (ok) { reveal(); act.innerHTML = ''; api.right(); } else api.wrong(() => { reveal(); act.innerHTML = ''; });
      };
    },
    find(it, api) {
      const toks = it.s.split(' ').map(t => { const m = t.match(/^\[(.+)\]([.,!?…;:]*)$/); return m ? { w: m[1], p: m[2], ok: true } : { w: t, p: '', ok: false }; });
      const want = toks.filter(t => t.ok).length;
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Tap every word with this sound:')}</p>
        <p class="ex-center">${soundBtn(it.snd)}</p>
        <p class="ex-sent" lang="fr">${toks.map((t, i) => `<button class="tok" data-i="${i}">${esc(t.w)}</button>${esc(t.p)}`).join(' ')} ${spkBtn(plain(it.s))}</p>`;
      $('.snd-spk', api.body).onclick = () => playSound(it.snd);
      let found = 0;
      $$('.tok', api.body).forEach(b => b.onclick = () => {
        if (api.over || b.classList.contains('good')) return;
        const t = toks[+b.dataset.i];
        Speech.say([[t.w]]);
        if (t.ok) { b.classList.add('good'); if (++found === want) api.right(); else api.say(`${found} of ${want} found`, '', 'good'); }
        else {
          // a wrong word shows all the right ones, and the exercise is over
          b.classList.add('bad');
          $$('.tok', api.body).forEach(x => { if (toks[+x.dataset.i].ok && !x.classList.contains('good')) x.classList.add('missed'); });
          api.finish(false, 'Not that one.');
        }
      });
    },
    liaison(it, api, act) {
      // words, with a button in each gap; _ in the data marks the gaps that link
      const parts = it.s.split(/( |_)/).filter(x => x !== '');
      const words = [], links = [];
      parts.forEach(x => { if (x === ' ' || x === '_') links.push(x === '_'); else words.push(x); });
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Tap between the words that link together, then check. If none do, just check.')}</p>
        <p class="ex-lz" lang="fr">${words.map((w, i) => `<span class="lz-w">${esc(w)}</span>${i < links.length ? `<button class="lz-gap" data-i="${i}" aria-label="Link ${esc(w)} and ${esc(words[i + 1])}"><span>‿</span></button>` : ''}`).join('')}</p>
        <p class="ex-center">${spkBtn(it.s.replace(/_/g, ' '))}</p>`;
      act.innerHTML = '<button class="btn primary">Check</button>';
      $$('.lz-gap', api.body).forEach(b => b.onclick = () => { if (!api.over) { b.classList.toggle('sel'); b.classList.remove('bad'); } });
      const reveal = () => $$('.lz-gap', api.body).forEach(b => { const ok = links[+b.dataset.i]; b.classList.toggle('lz-ok', ok); if (b.classList.contains('sel') && !ok) b.classList.add('bad'); });
      act.firstChild.onclick = () => {
        if (api.over) return;
        const ok = $$('.lz-gap', api.body).every(b => b.classList.contains('sel') === links[+b.dataset.i]);
        if (ok) { reveal(); act.innerHTML = ''; api.right(); } else api.wrong(() => { reveal(); act.innerHTML = ''; });
      };
    },
    dict(it, api, act) {
      api.body.innerHTML = `<p class="ex-q">${esc(it.p || 'Listen, then type what you hear.')}</p>${bigSpk(it.say)}
        <div class="field"><input type="text" lang="fr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type it in French"></div>
        <div class="accents">${['à', 'â', 'é', 'è', 'ê', 'î', 'ô', 'ù', 'û', 'ç', '’'].map(c => `<button type="button" class="key acc">${c}</button>`).join('')}</div>`;
      setTimeout(() => Speech.say([[it.say]]), 250);
      const inp = $('input', api.body);
      $$('.acc', api.body).forEach(b => b.onclick = () => { const s = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, s) + b.textContent + inp.value.slice(inp.selectionEnd || s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); });
      act.innerHTML = '<button class="btn primary">Check</button>';
      const check = () => {
        if (api.over) return;
        const r = V.check(inp.value, { acceptBlank: it.acc, acceptFull: it.acc }, 'fr');
        if (r === 'empty') return;
        const reveal = () => { inp.value = it.acc[0]; inp.classList.add('fixed'); act.innerHTML = ''; };
        if (r === 'correct') { inp.classList.add('good'); act.innerHTML = ''; api.right(); }
        else { inp.classList.add('bad'); if (r === 'accent' && !api.scored) api.say('Almost: check the accents.', '', 'warn'); else api.wrong(reveal); }
      };
      act.firstChild.onclick = check;
      inp.onkeydown = e => { if (e.key === 'Enter') check(); };
      inp.oninput = () => inp.classList.remove('bad');
    },
  };

  /* ---------------- Quiz ---------------- */
  function viewQuiz() {
    const q = quiz.qs[quiz.i];
    const showQ = q && !quiz.done && !quiz.problem;
    const node = el(`
      <div class="screen quiz">
        <header class="bar">
          <button class="icon" data-act="home" aria-label="Back to Drills">${ICON.back}</button>
          <div class="bar-title">${esc(MOD_SHORT[mod])}</div>
          <div class="bar-right">
            <button class="icon star" data-act="star" aria-label="Add verb to Custom list" ${showQ ? '' : 'disabled'}>${ICON.star}</button>
            <button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button>
            <button class="icon" data-act="progress" aria-label="Progress">${ICON.target}</button>
            <button class="icon" data-act="settings" aria-label="Settings">${ICON.gear}</button>
          </div>
        </header>
        <div class="pbar"><div></div></div>
        <section class="q-area"></section>
        <section class="a-area"></section>
      </div>`);
    $('[data-act="home"]', node).onclick = () => go('drills');
    $('[data-act="progress"]', node).onclick = () => go('progress');
    $('[data-act="guide"]', node).onclick = () => openGuide();
    $('[data-act="settings"]', node).onclick = () => go('settings');
    const starBtn = $('[data-act="star"]', node);
    const qa = $('.q-area', node), aa = $('.a-area', node);
    const total = quiz.qs.length || settings.num;
    const answered = quiz.results.length;
    $('.pbar div', node).style.width = (quiz.done ? 100 : (answered / Math.max(1, total)) * 100) + '%';

    if (quiz.problem) {
      qa.innerHTML = `<div class="q-empty"><p class="q-text small">Nothing to practise yet</p><p class="muted">${esc(quiz.problem)}</p></div>`;
      aa.innerHTML = `<div class="a-inner"><button class="btn primary" data-act="open-settings">Open Settings</button></div>`;
      $('[data-act="open-settings"]', aa).onclick = () => go('settings');
      return node;
    }
    if (quiz.done) { renderSummary(qa, aa); return node; }
    if (mod === 'vb') { renderVQuestion(node, qa, aa, q, starBtn); return node; }

    const setStar = () => {
      const on = isCustom((q.study || q.verb).id);
      starBtn.classList.toggle('on', on);
      starBtn.setAttribute('aria-pressed', on);
      starBtn.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list');
    };
    setStar();
    if ((q.pr || q.qs || q.dr) && !q.study.id) starBtn.disabled = true; // "nothing" isn't a preposition to star
    starBtn.onclick = () => { const sid = (q.study || q.verb).id; const on = toggleCustom(sid); setStar(); const nm = q.nd ? q.noun.w : q.aa ? q.word.w : q.pr ? sid : sid; toast(on ? `${nm} added to Custom` : `${nm} removed from Custom`); };

    // Question
    const tl = q.label || V.TENSE_LABEL[q.tense];
    const blankHtml = `<span class="blank"><span class="blank-fill"></span></span>`;
    const capB = q.aa && q.b.tpl === 'convw' ? x => x : cap; // "lent →" stays lower case
    const scaffold = (q.before ? esc(capB(q.before)) + (/['-]$/.test(q.before) ? '' : ' ') : '') + blankHtml + (q.after ? (/^[-.,!?]/.test(q.after) ? '' : '<span class="after-sp"> </span>') + esc(q.after) : '');
    // Join the Sentences: the two sentences, each one tappable to hear it
    // (Questions: the highlighted words of Ask the Question are marked)
    const plain = t => t.replace(/[[\]]/g, '');
    const joinSrc = () => q.b.src.map((t, i) => `<span class="js-line"><span class="say" data-say="${esc(plain(t))}">${esc(t).replace(/\[(.*?)\]/g, '<mark class="ask">$1</mark>')}</span>${i === q.b.src.length - 1 ? spkBtn(plain(q.b.src.join(' '))) : ''}</span>`).join('');
    const isJ = JOIN_KINDS.has(q.kind);
    const facts = () => `<span class="facts">${q.b.facts.map(f => `<span class="fact"><span class="fact-n" lang="fr">${esc(f.n)}</span><span class="fact-v">${esc(f.v)}</span></span>`).join('')}</span>`;
    const toForm = q.dr && isJ ? (q.kind === 'neg' ? `${q.b.instr.say ? 'Say it' : 'Make it negative'} with <b lang="fr">${esc(q.b.instr.w)}</b> (${esc(q.b.instr.en)})`
        : q.kind === 'cmp' ? `Compare them with <b lang="fr">${esc(q.b.instr.w)}</b> (${esc(q.b.instr.en)})` : '')
      : !q.qs || !isJ ? '' : q.kind === 'change' ? `Change it to <b>${QS.REG[q.b.reg].label}</b> (${QS.REG[q.b.reg].how})`
      : `${/\[/.test(q.b.src[0]) ? 'Ask about the <mark class="ask">highlighted words</mark>' : 'Ask the question this answers'}${q.b.to ? `, to <b lang="fr">${q.b.to}</b>` : ''}, with <b>${QS.REG[q.b.reg].how}</b>`;
    const qaSmall = /\s—\s/.test(q.ans.full) || /\s—\s/.test(q.english || '');
    const sentence = isJ ? (q.b.facts ? facts() : joinSrc()) : q.form === 'fr' ? scaffold : esc(q.nd ? cap(q.english) : q.english);
    const model = q.aa && q.b.model ? `<p class="q-conv" lang="fr">${esc(q.b.model)}</p>` : '';
    // subtitle: English subject (when you type it) • infinitive • English for the other pronouns (when you type them)
    const askPron = q.form === 'fr' && q.mode !== 'verb';
    const imp = q.tense === 'imperatif';
    const hintParts = [];
    // each pronoun to type gets its own item, labelled with its type: SUBJECT I • donner • DIRECT it (m.) • INDIRECT to him
    const SHORT = { subject: 'subj', direct: 'dir', indirect: 'ind', reflexive: 'refl', adverbial: 'adv', determiner: 'det', noun: 'noun', adjective: 'adj', adverb: 'adv', preposition: 'prep', conjunction: 'conj', verb: 'verb', 'question word': 'qw', register: 'reg', answer: 'ans', 'negative word': 'neg', 'relative pronoun': 'rel', comparison: 'comp', pronoun: 'pron', infinitive: 'inf' };
    const tagged = (t, en) => `<span class="cue"><abbr class="ptag${en ? '' : ' solo'}" title="${t}">${SHORT[t] || t}</abbr>${en ? esc(en) : ''}</span>`;
    if (q.dr) {
      const b = q.b, TG = window.Drills.TAGS;
      if (b.mode === 'b') b.hint.forEach(h => hintParts.push(h.tag ? (/^(verb|inf)$/.test(h.tag) ? `<span class="cue"><abbr class="ptag" title="${TG[h.tag][0]}">${TG[h.tag][1]}</abbr><span lang="fr">${esc(h.text)}</span></span>` : tagged(TG[h.tag][0], h.text)) : `<span class="cue">${esc(h.text)}</span>`));
      else if (b.mode === 'join') hintParts.push(tagged('relative pronoun', b.instr.w));
      if (b.wordId) hintParts.push(`<span lang="fr" class="q-inf later" data-id="${esc(b.wordId)}">${esc(b.wordId)}</span>`);
    } else if (q.qs) {
      const b = q.b;
      if (b.mode === 'b') {
        if (b.wordId && b.group !== 'yn') hintParts.push(tagged(b.group === 'answer' ? 'answer' : 'question word', b.cue));
        if (b.reg) hintParts.push(tagged('register', QS.REG[b.reg].label));
        if (b.same) hintParts.push(`<span class="cue" lang="fr">= ${esc(b.same)}</span>`);
      } else hintParts.push(tagged('register', QS.REG[b.reg].label));
      if (b.wordId) hintParts.push(`<span lang="fr" class="q-inf later" data-id="${esc(b.wordId)}">${esc(b.wordId)}</span>`);
    } else if (q.cj) {
      const b = q.b;
      if (b.mode === 'v') {
        // Form Matching: the verb to put in the right form
        hintParts.push(`<span class="cue"><abbr class="ptag" title="verb">verb</abbr><span lang="fr">${esc(b.verb.inf)}</span></span>`);
        hintParts.push(`<span class="cue">${esc(V.englishGloss(b.verb))}</span>`);
      } else hintParts.push(tagged(b.word && b.word.kind === 'p' ? 'preposition' : 'conjunction', b.cue));
      hintParts.push(`<span lang="fr" class="q-inf later" data-id="${esc(b.wordId)}">${esc(b.wordId)}</span>`);
    } else if (q.pr) {
      const b = q.b;
      if (b.cue) hintParts.push(tagged('preposition', b.cue));
      if (b.place) hintParts.push(`<span class="cue" lang="fr">${esc(b.place.w)} <span class="muted">${b.city ? '(city)' : b.place.g === 'p' ? '(pl.)' : b.place.g === 'f' ? '(f.)' : '(m.)'}</span></span>`);
      if (b.wordId) hintParts.push(`<span lang="fr" class="q-inf later" data-id="${esc(b.wordId)}">${esc(b.wordId)}</span>`);
    } else if (q.aa) {
      const b = q.b, typeOf = x => (x.t === 'a' ? 'adjective' : 'adverb');
      if (b.isConv) hintParts.push(tagged(typeOf(b.from), b.cueFrom) + '<span class="arrow-s" aria-hidden="true">→</span>' + tagged(typeOf(b.word), b.cueEn));
      else hintParts.push(tagged(b.place ? 'adjective' : typeOf(b.word), b.cueEn));
      if (b.place && b.noun && q.form !== 'en') hintParts.push(tagged('noun', (b.nb === 'p' ? b.noun.enpl : b.noun.en).replace(/\s*\(.*\)$/, '')));
      if (b.tpl === 'pron' && /\(/.test(b.who || '')) hintParts.push(tagged('subject', b.who));
      hintParts.push(`<span lang="fr" class="q-inf later" data-id="${esc(b.word.id)}">${esc(b.word.w)}</span>`);
    } else if (q.nd) {
      // DET my • NOUN friend (f.); the noun itself appears (and links) once it's visible or answered
      if (q.form === 'fr' && q.mode !== 'noun') hintParts.push(tagged('determiner', q.b.detEn));
      if (q.form === 'fr' && q.mode !== 'det') hintParts.push(tagged('noun', q.b.nounEn));
      const visible = q.form === 'fr' && q.mode === 'det';
      hintParts.push(`<span lang="fr" class="q-inf${visible ? '' : ' later'}" data-id="${esc(q.noun.id)}">${esc(q.noun.w)}</span>`);
    } else if (imp && q.form === 'fr') hintParts.push(`<span class="cue">${esc({ tu: 'you (sing.)', nous: "let's", vous: 'you (pl.)' }[q.pronoun])}</span>`);
    // with a modal, the subject isn't part of the pronoun blank ("Je peux ___ faire")
    else if (askPron && !(q.inner && q.mode === 'pron')) hintParts.push(tagged('subject', q.verb.id === 'falloir' ? 'it' : V.englishSubject(q.pronoun, q.verb) + (q.spec && q.spec.sg ? ` (${q.spec.sg}.)` : '')));
    // both verbs when there are two: pouvoir • faire (added below)
    if (!q.nd && !q.aa && !q.pr && !q.cj && !q.qs && !q.dr) [q.verb].concat(q.inner ? [q.inner] : []).forEach(x => hintParts.push(`<span lang="fr" class="q-inf" data-id="${esc(x.id)}">${esc(x.id)}</span>`));
    // the subject's gender, when the past participle agrees with it (I (f.)): shown even when only the verb is asked
    if (q.spec && q.spec.sg && q.form !== 'en' && !(askPron && !(q.inner && q.mode === 'pron')) && !imp) hintParts.splice(0, 0, tagged('subject', `${V.englishSubject(q.pronoun, q.verb)} (${q.spec.sg}.)`));
    if (askPron && !q.nd && !q.aa && !q.pr && !q.cj && !q.qs && !q.dr) q.cues.forEach(c => hintParts.push(tagged(c.t, c.en)));
    qa.innerHTML = `
      <div class="q-meta">Question ${quiz.i + 1} of ${quiz.qs.length}<span class="dot">·</span>${typeName(q.kind)}${q.cj && q.b.mode === 'v' ? '<span class="dot">·</span>Form Matching' : ''}${q.audio ? '<span class="dot">·</span>Audio' : ''}</div>
      <p class="q-tense" lang="fr" style="color:${q.color || TENSE_COLOR[q.tense]}">${esc(tl)}</p>
      <div class="q-rule"></div>
      ${model}<p class="q-text${isJ ? ' join-src' + (q.b.facts ? ' has-facts' : '') : qaSmall ? ' qa' : ''}" lang="${q.form === 'en' ? 'en' : 'fr'}">${sentence}</p>
      ${toForm ? `<p class="to-form">${toForm}</p>` : ''}
      ${isJ ? '<p class="q-scaffold join-line" lang="fr"></p>' : q.form === 'en' && q.mode !== 'both' ? `<p class="q-scaffold" lang="fr">${scaffold}</p>` : ''}
      <p class="q-hint">${hintParts.map((h, i) => (i ? `<span class="sep${/class="q-inf[^"]*later/.test(h) ? ' later' : ''}" aria-hidden="true">•</span>` : '') + h).join('')}${q.form === 'en' || q.nd || q.aa || q.pr || q.cj || q.qs || q.dr ? `<span class="how">${q.kind === 'fill' ? ICON.write : ICON.tap}Answer in French</span>` : ''}</p>`;
    const fillBlank = (txt, ok) => {
      const b = $('.blank-fill', qa); if (!b) return;
      b.textContent = q.before ? txt : cap(txt); // the blank starts the sentence: capital letter
      const sp = b.parentElement.nextElementSibling; // no space after an apostrophe: "Vous l'avez"
      if (sp && sp.classList.contains('after-sp') && /'$/.test(txt)) sp.remove();
      b.parentElement.classList.add('filled', ok ? 'good' : 'bad');
    };

    const isLast = quiz.i >= quiz.qs.length - 1;
    const nextLabel = isLast ? 'Finish' : 'Next';
    // once answered, the infinitive under the question opens the verb's conjugations; Back returns to the quiz
    const linkVerb = () => $$('span.q-inf', qa).forEach(s => {
      const id = s.dataset.id, a = document.createElement('a');
      a.href = '#'; a.className = 'q-inf def-link'; a.lang = 'fr'; a.textContent = s.textContent;
      a.onclick = e => { e.preventDefault(); if (q.nd) { nounId = id; nounFrom = 'quiz'; go('noun'); } else if (q.aa) openAA(id, 'quiz'); else if (q.pr) openPR(id, 'quiz'); else if (q.cj) openCJ(id, 'quiz'); else if (q.qs) openQS(id, 'quiz'); else if (q.dr) openDR(id, 'quiz'); else { verbId = id; verbFrom = 'quiz'; go('verb'); } };
      $$('.later', qa).forEach(x => x.classList.remove('later'));
      s.replaceWith(a);
    });
    if (quiz.state === 'answered') linkVerb();
    const markSpk = ok => { const sp = $('.q-text .spk', qa); if (sp) sp.classList.add(ok ? 'good' : 'bad'); };
    const finishQ = ok => { quiz.state = 'answered'; quiz.lastOk = ok; quiz.results.push({ q, ok }); record(q, ok); $('.pbar div', node).style.width = (quiz.results.length / quiz.qs.length) * 100 + '%'; linkVerb(); markSpk(ok); };

    if (q.kind === 'dnd' || isJ) {
      renderNDnd(q, qa, aa, finishQ, linkVerb, nextLabel);
    } else if (q.kind === 'fill') {
      aa.innerHTML = `
        <div class="a-inner fill">
          <label class="field">
            <span class="sr">Your answer</span>
            <input id="answer" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="fr" enterkeyhint="done"
              placeholder="${q.dr ? (/ /.test(q.b.blank) ? 'Type the missing words' : q.b.group === 'agree' || (q.b.hint[0] && q.b.hint[0].tag === 'adj') ? 'Type the missing word' : `Type the ${DRILL[mod].cfg.what}`) : q.qs ? (q.b.group === 'answer' ? 'Type the answer word' : q.b.wordId && q.b.group !== 'yn' ? 'Type the question word' : 'Type the missing words') : q.cj ? (q.b.mode === 'v' ? 'Type the verb' : q.b.word && q.b.word.kind === 'p' ? 'Type the preposition' : 'Type the conjunction') : q.pr ? 'Type the preposition' : q.aa ? (q.b.place ? 'Type the missing words' : q.word.t === 'a' ? 'Type the adjective' : 'Type the adverb') : q.nd ? (q.mode === 'noun' ? 'Type the noun' : q.mode === 'det' ? 'Type the determiner' : 'Type the determiner and noun') : q.mode === 'verb' ? 'Type the missing verb' : q.mode === 'pron' ? 'Type the subject and pronouns' : 'Type the sentence in French'}">
          </label>
          <div class="accents" aria-label="Accented letters">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'ë'].map(c => `<button type="button" class="key" data-k="${c}">${c}</button>`).join('')}</div>
          <div class="msg" aria-live="polite"><span class="msg-main"></span><span class="msg-sub"></span></div>
          <button class="btn primary" data-act="submit">Submit</button>
        </div>`;
      const input = $('#answer', aa), btn = $('[data-act="submit"]', aa), msg = $('.msg', aa);
      const keepFocus = e => e.preventDefault();
      $$('.key', aa).forEach(k => {
        k.addEventListener('mousedown', keepFocus);
        k.addEventListener('touchstart', keepFocus, { passive: false });
        k.addEventListener('touchend', e => { e.preventDefault(); insert(k.dataset.k); });
        k.addEventListener('click', () => insert(k.dataset.k));
      });
      function insert(ch) {
        if (input.readOnly) return;
        const s = input.selectionStart ?? input.value.length, e = input.selectionEnd ?? s;
        input.value = input.value.slice(0, s) + ch + input.value.slice(e);
        input.focus();
        try { input.setSelectionRange(s + 1, s + 1); } catch (er) { /* ignore */ }
      }
      const setMsg = (main, cls, sub = '') => {
        msg.className = 'msg show ' + (cls || '');
        $('.msg-main', msg).textContent = main; $('.msg-sub', msg).textContent = sub;
      };
      const done = () => { input.readOnly = true; input.blur(); aa.querySelector('.accents').classList.add('off'); btn.textContent = nextLabel; btn.classList.add('next'); };
      function submit() {
        if (quiz.state === 'answered') return advance();
        const r = V.check(input.value, q.ans, 'fr');
        if (r === 'empty') { input.focus(); return; }
        // "parce que il" for "parce qu'il": the right word, not joined to the next one
        const unjoined = q.cj && q.b.mode === 'c' && r === 'wrong' && q.b.p.acc.some(a => V.norm(a) === V.norm(input.value));
        const tryMsg = unjoined ? `Join it to the next word: ${q.ans.blank}` : null;
        quiz.tries++;
        if (r === 'correct') {
          setMsg('Correct!', 'good'); fillBlank(q.ans.blank, true); input.classList.add('good'); finishQ(true); done();
        } else if (quiz.tries >= 3) {
          input.value = quiz.draft = q.ans.blank;
          input.classList.add('revealed');
          setMsg(r === 'accent' ? 'Don’t forget to check your accents.' : r === 'hyphen' ? 'Check your hyphens.' : tryMsg || 'Not quite.', 'bad', MISSED_NOTE);
          fillBlank(q.ans.blank, false); finishQ(false); done();
        } else {
          const left = 3 - quiz.tries;
          setMsg(r === 'accent' ? 'Don’t forget to check your accents.' : r === 'hyphen' ? 'Check your hyphens.' : unjoined ? 'Almost: join it to the next word (qu’, s’, d’).' : 'Try again.', 'warn', `${left} ${left === 1 ? 'try' : 'tries'} left`);
          input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
          input.focus();
        }
      }
      btn.addEventListener('mousedown', e => { if (quiz.state === 'ask') e.preventDefault(); });
      btn.onclick = submit;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      input.addEventListener('input', () => { quiz.draft = input.value; });
      // Restore state when coming back from Settings or Progress
      input.value = quiz.draft || '';
      if (quiz.state === 'answered') {
        if (quiz.lastOk) { setMsg('Correct!', 'good'); input.classList.add('good'); }
        else { input.classList.add('revealed'); setMsg('Not quite.', 'bad', MISSED_NOTE); }
        fillBlank(q.ans.blank, quiz.lastOk); done();
      } else if (quiz.tries > 0) {
        const left = 3 - quiz.tries;
        setMsg('Try again.', 'warn', `${left} ${left === 1 ? 'try' : 'tries'} left`);
      }
    } else {
      aa.innerHTML = `
        <div class="a-inner mc">
          <div class="opts" role="list">
            ${q.options.map((o, i) => `<button class="opt" data-i="${i}" lang="fr"><span class="mark"></span><span class="txt">${esc(o)}</span></button>`).join('')}
          </div>
          <div class="msg" aria-live="polite"><span class="msg-main"></span><span class="msg-sub"></span></div>
          <button class="btn primary next hidden" data-act="next">${nextLabel}</button>
        </div>`;
      const nextBtn = $('[data-act="next"]', aa), msg = $('.msg', aa);
      const show = (i, isNew) => {
        const b = $(`.opt[data-i="${i}"]`, aa), ok = i === q.correctIndex;
        $$('.opt', aa).forEach(o => { o.disabled = true; });
        const right = $(`.opt[data-i="${q.correctIndex}"]`, aa);
        right.classList.add('right'); $('.mark', right).innerHTML = ICON.check;
        if (!ok) { b.classList.add('wrong'); $('.mark', b).innerHTML = ICON.cross; }
        msg.className = 'msg show ' + (ok ? 'good' : 'bad');
        $('.msg-main', msg).textContent = ok ? 'Correct!' : 'Not quite.';
        $('.msg-sub', msg).textContent = ok ? '' : MISSED_NOTE;
        fillBlank(q.ans.blank, ok);
        if (isNew) { quiz.picked = i; finishQ(ok); }
        nextBtn.classList.remove('hidden');
      };
      $$('.opt', aa).forEach(b => b.onclick = () => { if (quiz.state === 'ask') show(+b.dataset.i, true); });
      if (quiz.state === 'answered' && quiz.picked != null) show(quiz.picked, false);
      nextBtn.onclick = advance;
    }
    // Adjectives & Adverbs: the nouns and verbs in the sentence are shaded; tap one to see its page
    if (q.aa || q.pr || q.cj || q.qs || q.dr) {
      const links = (q.b.links || []).concat(q.b.modelLinks || []);
      let any = false;
      [$('.q-conv', qa), q.form === 'fr' || isJ ? $('.q-text', qa) : $('.q-scaffold', qa)].forEach(host => { if (host && shadeLinks(host, links)) any = true; });
      if (any && quiz.i === 0) $('.q-hint', qa).insertAdjacentHTML('afterend', '<p class="lk-help">Tap a shaded word to see its page.</p>');
    }
    // Audio questions: tap the sentence, or the speaker after it, to hear the whole sentence
    if (q.audio) {
      const qt = $('.q-text', qa), text = q.nd || q.aa || q.pr || q.cj || q.qs || q.dr ? q.ans.full : cap(q.ans.full) + '.';
      qt.insertAdjacentHTML('beforeend', spkBtn(null));
      qt.classList.add('say-q');
      qt.addEventListener('click', e => { if (e.target.closest('.chip') || e.target.closest('.lk')) return; e.preventDefault(); Speech.say([[text, null]]); });
      if (quiz.state === 'answered') markSpk(quiz.lastOk);
    }
    if (q.qs || q.dr) keepHyphens(qa);
    return node;
  }
  const JOIN_KINDS = new Set(['join', 'change', 'ask', 'neg', 'cmp']);
  // "est-il", "Parle-t-il": never split at the hyphen at the end of a line
  function keepHyphens(host) {
    const w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, { acceptNode: t => (t.parentElement.closest('.chip, .nw, .blank, .q-hint, .q-meta') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = []; for (let t = w.nextNode(); t; t = w.nextNode()) if (/\p{L}-\p{L}/u.test(t.data)) nodes.push(t);
    nodes.forEach(t => {
      const frag = document.createDocumentFragment();
      t.data.split(/(\S*\p{L}-\p{L}\S*)/u).forEach((part, i) => { if (!part) return; if (i % 2) { const sp = document.createElement('span'); sp.className = 'nw'; sp.textContent = part; frag.appendChild(sp); } else frag.appendChild(document.createTextNode(part)); });
      t.replaceWith(frag);
    });
  }

  function advance() {
    if (quiz.i < quiz.qs.length - 1) { quiz.i++; quiz.tries = 0; quiz.state = 'ask'; quiz.draft = ''; quiz.picked = null; quiz.w = null; }
    else quiz.done = true;
    render();
    if (!quiz.done) { const inp = $('#answer'); if (inp && !matchMedia('(hover: none)').matches) inp.focus(); }
  }

  function renderSummary(qa, aa) {
    const ok = quiz.results.filter(r => r.ok).length, n = quiz.results.length;
    const head = ok === n ? 'Parfait !' : ok >= n * 0.7 ? 'Bravo !' : 'Bon travail !';
    qa.innerHTML = `
      <div class="q-meta">Quiz complete</div>
      <p class="q-text">${head.replace(' !', '&nbsp;!')}</p>
      <p class="q-hint">${ok} of ${n} correct</p>`;
    aa.innerHTML = `
      <div class="a-inner summary">
        <div class="row">
          <button class="btn" data-act="home">Drills</button>
          <button class="btn primary" data-act="again">New quiz</button>
        </div>
        <ul class="results">
          ${quiz.results.map(r => `<li class="${r.ok ? 'good' : 'bad'}"><span class="mark">${r.ok ? ICON.check : ICON.cross}</span>
            <span class="r-text"><span lang="fr">${esc(r.q.ans.full)}</span><small>${r.q.nd ? esc(r.q.english) + ' · ' + esc(r.q.label) : r.q.slots ? `${esc(V.TENSE_LABEL[r.q.tense])} · ${r.n} of ${r.q.slots.length} forms` : `${esc(r.q.verb.id)}${r.q.inner ? ' + ' + esc(r.q.inner.id) : ''} · ${esc(V.TENSE_LABEL[r.q.tense])}`}</small></span></li>`).join('')}
        </ul>
      </div>`;
    $('[data-act="home"]', aa).onclick = () => go('drills');
    $('[data-act="again"]', aa).onclick = () => { newQuiz(); render(); };
  }

  /* ================= Verbs module: every form of one tense at once ================= */
  const SUBJ_RE = /^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/;
  const IMP_SELF = { tu: 'toi', nous: 'nous', vous: 'vous' };
  const SLOT_PS = [['je'], ['tu'], ['il', 'elle', 'on'], ['nous'], ['vous'], ['ils', 'elles']];
  const VOWEL_START = /^[aeiouyhàâäéèêëîïôöùûü]/i;
  // The forms to fill in for a verb and tense: [{ i, label, canon, acceptBlank, acceptFull }] (6, or 3 for the impératif)
  const tenseSetCache = {};
  function tenseSet(v, tense) {
    const ck = v.id + '|' + tense;
    if (ck in tenseSetCache) return tenseSetCache[ck];
    let out = [];
    V.forms(v);
    if (v.impersonal) out = null;
    else if (tense === 'imperatif') {
      for (const p of ['tu', 'nous', 'vous']) {
        const part = V.verbPart(v, 'imperatif', p);
        if (!part) { out = null; break; }
        const alts = part.alts.map(f => f + (v.refl ? '-' + IMP_SELF[p] : ''));
        out.push({ i: V.SLOT[p], label: '(' + p + ')', canon: alts[0], acceptBlank: alts, acceptFull: alts });
      }
    } else {
      for (let i = 0; i < 6 && out; i++) {
        const blanks = [], fulls = [];
        for (const p of SLOT_PS[i]) {
          const a = V.answer(v, tense, p);
          if (!a) { if (p === SLOT_PS[i][0]) out = null; continue; }
          a.acceptFull.forEach(f => { fulls.push(f); blanks.push(f.replace(SUBJ_RE, '')); });
        }
        if (!out) break;
        // reflexive verbs: the reflexive pronoun is shown in grey in front of the blank ("se | lève"), so only the verb is asked
        const refl = v.refl && !V.PERIPH[tense] ? ['me', 'te', 'se', 'nous', 'vous', 'se'][i] : ''; // futur proche: je vais me lever
        const bare = refl ? blanks.map(b => b.replace(/^(me |m'|te |t'|se |s'|nous |vous )/, '')) : blanks;
        out.push({ i, label: V.SLOT_LABEL[i], refl, canon: bare[0], acceptBlank: [...new Set(bare.concat(blanks))], acceptFull: [...new Set(fulls)] });
      }
    }
    tenseSetCache[ck] = out;
    return out;
  }
  // je or j' in front of what's been typed or placed
  const jeLabel = (v, text) => (text && VOWEL_START.test(text) && !V.isHAspire(v) ? "j'" : 'je');
  const slotLabel = (q, sl, text) => (sl.i === 0 && q.tense !== 'imperatif' && !sl.refl ? jeLabel(q.verb, text) : sl.label);
  // "se" or "s'" in front of what's been typed or placed
  const reflPrefix = (q, sl, text) => (!sl.refl ? '' : /^[mts]e$/.test(sl.refl) && text && VOWEL_START.test(text) && !V.isHAspire(q.verb) ? sl.refl[0] + "'" : sl.refl);

  // Wrong answers for drag and drop: common misspellings of the forms, 3 or 4 so that everything fits on screen
  // Spot the errors: every blank filled in, 1 to 3 of them wrong (another person or tense, the wrong group’s ending, a misspelling or a missing accent)
  function spotErrors(v, tense, set) {
    const wrongs = set.map(sl => {
      const p = V.SLOT_PRONOUN[sl.i];
      return V.distractors(v, tense, p).map(d => (tense === 'imperatif' && v.refl ? d + '-' + IMP_SELF[p] : d)).filter(x => x && V.check(x, sl, 'fr') !== 'correct');
    });
    const can = set.map((_, j) => j).filter(j => wrongs[j].length);
    if (!can.length) return null;
    const n = Math.min(can.length, 1 + Math.floor(Math.random() * Math.min(3, Math.max(1, Math.floor(set.length / 2)))));
    const pre = set.map(sl => sl.canon);
    V.shuffle(can).slice(0, n).forEach(j => { pre[j] = pick(wrongs[j]); });
    return pre;
  }
  function extrasFor(v, tense, set) {
    const right = new Set(set.flatMap(sl => sl.acceptBlank.map(V.norm)));
    const cands = [];
    set.forEach(sl => {
      const p = V.SLOT_PRONOUN[sl.i];
      V.distractors(v, tense, p).forEach(d => {
        let x = d;
        if (tense === 'imperatif' && v.refl) x = d + '-' + IMP_SELF[p];
        cands.push(x);
      });
    });
    const seen = new Set(), uniq = [];
    V.shuffle(cands).forEach(x => { const n = V.norm(x); if (x && !right.has(n) && !seen.has(n)) { seen.add(n); uniq.push(x); } });
    // estimate the rows of tiles (about 10px a letter plus padding, 330px wide) and keep it to three rows
    const rows = list => { let r = 1, w = 0; list.forEach(t => { const cw = t.length * 11.5 + 30; if (w && w + 10 + cw > 320) { r++; w = cw; } else w += (w ? 10 : 0) + cw; }); return r; };
    const forms = set.map(sl => sl.canon);
    let n = Math.min(4, uniq.length);
    while (n > 3 && rows(forms.concat(uniq.slice(0, n))) > 3) n--;
    return uniq.slice(0, n);
  }

  function makeVQuestion(c) {
    const v = V.BY_ID[c.id];
    if (!v) return null;
    const set = tenseSet(v, c.tense);
    if (!set) return null;
    const kinds = [settings.types.fill && 'fill', settings.types.dnd && 'dnd', settings.types.spot && 'spot'].filter(Boolean);
    const q = { verb: v, study: v, tense: c.tense, kind: pick(kinds), slots: set, ans: { full: v.id } };
    if (q.kind === 'spot') { q.pre = spotErrors(v, c.tense, set); if (!q.pre) q.kind = settings.types.fill ? 'fill' : 'dnd'; }
    if (q.kind === 'dnd') {
      const extras = extrasFor(v, c.tense, set);
      q.chips = V.shuffle(set.map(sl => sl.canon).concat(extras)).map(t => ({ t }));
    }
    return q;
  }
  function buildVPool() {
    const T = selTenses(), src = settings.sources;
    const ids = new Set();
    ['lessons', 'common', 'g1', 'g2', 'g3', ...LV_KEYS].forEach(k => { if (src[k]) groupIds(k).forEach(id => ids.add(id)); });
    const verbs = [...ids];
    const pairs = [];
    const add = (id, tense) => { if (V.BY_ID[id]) pairs.push({ id, tense }); };
    // your own lists come back with their tense, whatever the tense settings
    if (src.custom) data.custom.forEach(k => { const [id, t] = k.split('|'); add(id, t); });
    if (src.incorrect) missedKeys().forEach(k => { const m = data.missed[k]; add(m.v, m.t); });
    const formPairs = keys => [...new Set(keys.map(k => { const p = V.parseKey(k); return p.id + '|' + p.tense; }))]
      .forEach(x => { const [id, t] = x.split('|'); if (T.includes(t)) add(id, t); });
    if (src.review) formPairs(reviewKeys());
    if (src.learned) formPairs(learnedKeys());
    const A = verbs.length * T.length;
    return { size: A + pairs.length, draw() { const r = Math.floor(Math.random() * (A + pairs.length)); return r >= A ? pairs[r - A] : { id: pick(verbs), tense: pick(T) }; } };
  }
  function buildVQuestions(n) {
    const pool = buildVPool();
    if (!pool.size) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      const c = pool.draw(), k = c.id + '|' + c.tense;
      if (used.has(k) && used.size < Math.min(pool.size, n)) continue;
      const q = makeVQuestion(c);
      if (!q) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  // one result per form (Seen, Done), one event per question (Progress), the whole tense in Incorrect Answers
  function recordForm(k, ok, kind, answer, now) {
    const f = data.forms[k] || (data.forms[k] = { streak: 0, correct: 0, wrong: 0, seen: 0, first: now, learnedAt: null });
    f.seen++; f.last = now; f.type = kind; f.answer = answer;
    if (ok) { f.correct++; f.streak++; if (f.streak >= LEARN_AT && !f.learnedAt) f.learnedAt = now; }
    else { f.wrong++; f.streak = 0; f.learnedAt = null; }
  }
  function recordV(q, oks) {
    const now = Date.now(), keys = [];
    q.slots.forEach((sl, j) => { const k = V.formKey(q.verb.id, q.tense, sl.i); keys.push(k); recordForm(k, oks[j], q.kind, sl.canon, now); });
    const all = oks.every(Boolean);
    data.events.push({ t: now, k: keys[0], fk: keys, ok: all ? 1 : 0, ty: q.kind });
    const mk = q.verb.id + '|' + q.tense;
    if (all) delete data.missed[mk];
    else data.missed[mk] = { v: q.verb.id, t: q.tense, full: q.verb.id, en: V.englishGloss(q.verb), at: now };
    saveData();
  }
  const vKey = q => q.verb.id + '|' + q.tense;

  function renderVQuestion(node, qa, aa, q, starBtn) {
    node.classList.add('vq');
    const tl = V.TENSE_LABEL[q.tense];
    // star: this verb in this tense goes into this module's Custom list
    const setStar = () => {
      const on = data.custom.includes(vKey(q));
      starBtn.classList.toggle('on', on); starBtn.setAttribute('aria-pressed', on);
      starBtn.setAttribute('aria-label', on ? 'Remove this verb and tense from Custom' : 'Add this verb and tense to Custom');
    };
    setStar();
    starBtn.onclick = () => {
      const k = vKey(q), i = data.custom.indexOf(k);
      if (i >= 0) data.custom.splice(i, 1); else data.custom.push(k);
      saveData(); setStar();
      toast(`${q.verb.id} (${tl}) ${i >= 0 ? 'removed from' : 'added to'} Custom`);
    };
    const S6 = q.slots;
    const w = quiz.w || (quiz.w = { vals: q.pre ? q.pre.slice() : S6.map(() => ''), status: S6.map(() => ''), active: 0, place: S6.map(() => null), msg: null });
    const answered = quiz.state === 'answered';
    // grid, singular on the left, plural on the right
    const byI = Object.fromEntries(S6.map((sl, j) => [sl.i, j]));
    const cellsOrder = q.tense === 'imperatif' ? [1, 3, null, 4] : [0, 3, 1, 4, 2, 5];
    const order = S6.map((_, j) => j); // typing order: je, tu, il, nous, vous, ils
    const cellText = j => (q.kind === 'dnd' ? (w.place[j] !== null ? q.chips[w.place[j]].t : '') : w.vals[j]);
    qa.innerHTML = `
      <div class="q-meta">Question ${quiz.i + 1} of ${quiz.qs.length}<span class="dot">·</span>${typeName(q.kind)}</div>
      <p class="q-tense" lang="fr" style="color:${TENSE_COLOR[q.tense]}">${esc(tl)}</p>
      <div class="q-rule"></div>
      <p class="vq-inf" lang="fr">${sayIt(esc(q.verb.id), q.verb.id)}${spkBtn(q.verb.id)}</p>
      <p class="vq-gloss">${esc(V.englishGloss(q.verb))}</p>
      <div class="vgrid2">${cellsOrder.map(i => {
        if (i === null || !(i in byI)) return '<div class="vrow empty"></div>';
        const j = byI[i];
        return `<div class="vrow" data-j="${j}"><span class="pr" lang="fr">${esc(slotLabel(q, S6[j], cellText(j)))}</span>${S6[j].refl ? '<span class="rf" lang="fr"></span>' : ''}<span class="vbl" lang="fr"></span></div>`;
      }).join('')}</div>`;
    const cell = j => $(`.vrow[data-j="${j}"]`, qa);
    const paint = () => S6.forEach((sl, j) => {
      const c = cell(j), b = $('.vbl', c), t = cellText(j);
      $('.pr', c).textContent = slotLabel(q, sl, t);
      if (sl.refl) $('.rf', c).textContent = reflPrefix(q, sl, t || (w.fixed && w.fixed[j]) || '');
      b.className = 'vbl' + (w.status[j] ? ' ' + w.status[j] : '') + (q.kind !== 'dnd' && !answered && quiz.state === 'ask' && j === w.active && w.status[j] !== 'good' ? ' active' : '');
      if (q.kind === 'dnd' && w.place[j] !== null && !w.status[j]) { b.classList.add('chipped'); b.innerHTML = `<span class="chip placed" data-c="${w.place[j]}">${esc(t)}</span>`; }
      else b.textContent = t;
    }) || fitCells();
    // long forms ("aurions prononcé") shrink to fit their blank instead of being cut off
    const fitCells = () => $$('.vbl', qa).forEach(b => {
      const tgt = b.querySelector('.chip') || b;
      tgt.style.fontSize = ''; tgt.style.whiteSpace = ''; tgt.style.lineHeight = '';
      let size = parseFloat(getComputedStyle(tgt).fontSize);
      while (b.scrollWidth > b.clientWidth + 1 && size > 14) { size -= 1; tgt.style.fontSize = size + 'px'; }
      if (b.scrollWidth > b.clientWidth + 1) { // still too long ("nous nous sommes habillés"): two lines
        tgt.style.whiteSpace = 'normal'; tgt.style.lineHeight = '1.05'; size = 16; tgt.style.fontSize = size + 'px';
        while ((b.scrollWidth > b.clientWidth + 1 || tgt.offsetHeight > 40) && size > 11) { size -= 1; tgt.style.fontSize = size + 'px'; }
      }
    });
    // once answered: the English opens the verb's page (Back comes back here), the speaker turns
    // green or red and plays the infinitive and every form, and each form can be tapped to hear it
    const linkVerb = () => {
      const g = $('.vq-gloss', qa);
      if (g && !g.querySelector('a')) {
        g.innerHTML = `<a href="#" class="def-link">${esc(V.englishGloss(q.verb))}</a>`;
        g.firstChild.onclick = e => { e.preventDefault(); verbId = q.verb.id; verbFrom = 'quiz'; go('verb'); };
      }
      const imp = q.tense === 'imperatif';
      const items = [];
      S6.forEach((sl, j) => {
        const c = cell(j), t = $('.vbl', c).textContent.trim();
        c.classList.add('say');
        c.dataset.say = imp ? t : spoken($('.pr', c).textContent, sl.refl ? $('.rf', c).textContent : '', t);
        items.push([c.dataset.say, c]);
      });
      const sp = $('.vq-inf .spk', qa), inf = $('.vq-inf .say', qa);
      sp.classList.add(quiz.lastOk ? 'good' : 'bad');
      sp.removeAttribute('data-say');
      sp.setAttribute('aria-label', 'Play the infinitive and every form');
      sp.onclick = e => { e.preventDefault(); Speech.say([[q.verb.id, inf]].concat(items)); };
    };
    const isLast = quiz.i >= quiz.qs.length - 1;
    const nextLabel = isLast ? 'Finish' : 'Next';
    const setMsg = (main, cls, sub = '') => { w.msg = { main, cls, sub }; showMsg(); };
    const showMsg = () => { const m = $('.msg', aa); if (!m) return; const x = w.msg; m.className = 'msg' + (x ? ' show ' + (x.cls || '') : ''); $('.msg-main', m).textContent = x ? x.main : ''; $('.msg-sub', m).textContent = x ? x.sub : ''; };
    const finish = oks => {
      quiz.state = 'answered'; const ok = oks.every(Boolean); quiz.lastOk = ok;
      quiz.results.push({ q, ok, n: oks.filter(Boolean).length }); recordV(q, oks);
      $('.pbar div', node).style.width = (quiz.results.length / quiz.qs.length) * 100 + '%';
      setMsg(ok ? 'Correct!' : 'Not quite.', ok ? 'good' : 'bad', ok ? '' : MISSED_NOTE);
    };
    // after three tries: the right forms in green, the wrong ones corrected in red
    const reveal = good => S6.forEach((sl, j) => {
      if (good[j]) w.status[j] = 'good';
      else { w.status[j] = 'fixed'; if (q.kind !== 'dnd') w.vals[j] = sl.canon; else w.place[j] = null; w.fixed = w.fixed || {}; w.fixed[j] = sl.canon; }
    });
    const check = j => V.check(cellText(j), S6[j], 'fr');

    if (q.kind !== 'dnd') {
      aa.innerHTML = `
        <div class="a-inner vq-fill">
          ${q.kind === 'spot' ? '<p class="dnd-hint spot-hint">Some forms are wrong. Tap one to fix it, then Submit.</p>' : ''}
          <p class="edit-tag">Editing <b lang="fr"></b></p>
          <div class="field ans-wrap">
            <input id="answer" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" lang="fr" enterkeyhint="next" placeholder="Type the form">
            <button class="ret" type="button" aria-label="Put it in and go to the next form">${ICON.ret}</button>
          </div>
          <div class="accents" aria-label="Accented letters">${['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'û', 'ù', 'ë'].map(c => `<button type="button" class="key" data-k="${c}">${c}</button>`).join('')}</div>
          <div class="msg" aria-live="polite"><span class="msg-main"></span><span class="msg-sub"></span></div>
          <button class="btn primary" data-act="submit">${answered ? nextLabel : 'Submit'}</button>
        </div>`;
      const input = $('#answer', aa), btn = $('[data-act="submit"]', aa), tag = $('.edit-tag b', aa);
      const editable = j => w.status[j] !== 'good' && quiz.state === 'ask';
      const setActive = j => { w.active = j; input.value = w.vals[j]; tag.textContent = slotLabel(q, S6[j], w.vals[j]); paint(); };
      const fixedView = () => { // red corrected forms keep the text the app filled in
        if (w.fixed) S6.forEach((sl, j) => { if (w.fixed[j]) { const b = $('.vbl', cell(j)); b.textContent = w.fixed[j]; } });
        fitCells();
      };
      const nextEmpty = () => {
        const after = order.slice(order.indexOf(w.active) + 1).concat(order.slice(0, order.indexOf(w.active) + 1));
        return after.find(j => editable(j) && !w.vals[j].trim()) ?? after.find(j => editable(j) && j !== w.active);
      };
      const done = () => { input.readOnly = true; input.value = ''; input.placeholder = ''; input.blur(); $('.accents', aa).classList.add('off'); btn.textContent = nextLabel; $('.edit-tag', aa).style.visibility = 'hidden'; linkVerb(); };
      const insert = ch => {
        if (input.readOnly) return;
        const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a;
        input.value = input.value.slice(0, a) + ch + input.value.slice(b);
        input.dispatchEvent(new Event('input')); input.focus();
        try { input.setSelectionRange(a + 1, a + 1); } catch (e) { /* ignore */ }
      };
      $$('.key', aa).forEach(k => {
        k.addEventListener('mousedown', e => e.preventDefault());
        k.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
        k.addEventListener('touchend', e => { e.preventDefault(); insert(k.dataset.k); });
        k.addEventListener('click', () => insert(k.dataset.k));
      });
      input.addEventListener('input', () => {
        if (!editable(w.active)) return;
        w.vals[w.active] = input.value; if (w.status[w.active] === 'bad') w.status[w.active] = '';
        tag.textContent = slotLabel(q, S6[w.active], input.value); paint();
      });
      const goNext = () => { const j = nextEmpty(); if (j !== undefined) setActive(j); input.focus(); };
      $('.ret', aa).addEventListener('mousedown', e => e.preventDefault());
      $('.ret', aa).onclick = () => { if (!answered && quiz.state === 'ask') goNext(); };
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (quiz.state === 'ask') goNext(); } });
      S6.forEach((_, j) => cell(j).addEventListener('click', () => { if (editable(j)) { setActive(j); input.focus(); } }));
      btn.addEventListener('mousedown', e => { if (quiz.state === 'ask') e.preventDefault(); });
      btn.onclick = () => {
        if (quiz.state === 'answered') return advance();
        if (S6.every((_, j) => !w.vals[j].trim())) { input.focus(); return; }
        quiz.tries++;
        const res = S6.map((_, j) => (w.status[j] === 'good' ? 'correct' : check(j)));
        res.forEach((r, j) => { w.status[j] = r === 'correct' ? 'good' : 'bad'; });
        const good = res.map(r => r === 'correct');
        if (good.every(Boolean)) { finish(good); paint(); done(); return; }
        if (quiz.tries >= 3) { reveal(good); finish(good); paint(); fixedView(); done(); return; }
        const bad = res.filter(r => r !== 'correct'), left = 3 - quiz.tries;
        setMsg(bad.every(r => r === 'accent') ? 'Don’t forget to check your accents.' : `${bad.length} ${bad.length === 1 ? 'form needs' : 'forms need'} another look.`, 'warn', `${left} ${left === 1 ? 'try' : 'tries'} left`);
        setActive(order.find(j => w.status[j] === 'bad'));
        input.focus();
      };
      if (answered) { paint(); fixedView(); done(); }
      else { if (w.status[w.active] === 'good') w.active = order.find(j => editable(j)) ?? 0; setActive(w.active); }
      showMsg();
      return;
    }

    // ---- drag and drop ----
    aa.innerHTML = `
      <div class="a-inner vq-dnd">
        <p class="dnd-hint">Drag a form to its blank, or tap it to fill the next one.</p>
        <div class="bank">${q.chips.map((c, k) => `<span class="chip" data-c="${k}" lang="fr">${esc(c.t)}</span>`).join('')}</div>
        <div class="msg" aria-live="polite"><span class="msg-main"></span><span class="msg-sub"></span></div>
        <button class="btn primary" data-act="submit">${answered ? nextLabel : 'Submit'}</button>
      </div>`;
    const btn = $('[data-act="submit"]', aa);
    const paintAll = () => {
      paint();
      if (w.fixed) S6.forEach((sl, j) => { if (w.fixed[j]) $('.vbl', cell(j)).textContent = w.fixed[j]; });
      const used = new Set(w.place.filter(x => x !== null));
      $$('.bank .chip', aa).forEach(c => c.classList.toggle('ghost', used.has(+c.dataset.c)));
      if (!answered && quiz.state === 'ask') $$('.vbl .chip', qa).forEach(wireChip);
    };
    const placeAt = (k, j) => { const from = w.place.indexOf(k); if (from >= 0) w.place[from] = null; w.place[j] = k; w.msg = null; showMsg(); paintAll(); };
    const unplace = k => { const from = w.place.indexOf(k); if (from >= 0) w.place[from] = null; paintAll(); };
    const firstEmpty = () => order.find(j => w.place[j] === null);
    // pointer dragging: a copy of the tile follows the finger; a short tap counts as a tap
    function wireChip(chipEl) {
      chipEl.onpointerdown = e => {
        if (quiz.state !== 'ask') return;
        const k = +chipEl.dataset.c, inBank = !!chipEl.closest('.bank');
        if (inBank && chipEl.classList.contains('ghost')) return;
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
            ghost = chipEl.cloneNode(true); ghost.classList.add('drag'); document.body.appendChild(ghost);
            chipEl.classList.add('lifted');
          }
          if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
        };
        const up = ev => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          chipEl.classList.remove('lifted');
          if (!ghost) { // a tap
            if (inBank) { const j = firstEmpty(); if (j !== undefined) placeAt(k, j); } else unplace(k);
            return;
          }
          ghost.remove();
          const target = document.elementFromPoint(ev.clientX, ev.clientY);
          const row = target && target.closest('.vrow[data-j]');
          if (row) placeAt(k, +row.dataset.j);
          else if (!inBank) unplace(k);
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      };
    }
    $$('.bank .chip', aa).forEach(wireChip);
    btn.onclick = () => {
      if (quiz.state === 'answered') return advance();
      if (w.place.some(x => x === null)) { setMsg('Fill every blank first.', 'warn'); return; }
      quiz.tries++;
      const good = S6.map((_, j) => check(j) === 'correct');
      if (good.every(Boolean)) { S6.forEach((_, j) => { w.status[j] = 'good'; }); finish(good); }
      else if (quiz.tries >= 3) { reveal(good); finish(good); }
      else { const left = 3 - quiz.tries; setMsg('Not quite. Some forms are wrong.', 'warn', `Tap a placed form to send it back. ${left} ${left === 1 ? 'try' : 'tries'} left`); return; }
      btn.textContent = nextLabel; paintAllDone(); linkVerb();
    };
    const paintAllDone = () => {
      // show what was placed (green) and the corrections (red), and lock the tiles
      S6.forEach((sl, j) => { const b = $('.vbl', cell(j)); b.className = 'vbl ' + w.status[j]; b.textContent = w.status[j] === 'fixed' ? w.fixed[j] : cellText(j); });
      $$('.chip', aa).forEach(c => { c.onpointerdown = null; });
      $('.dnd-hint', aa).style.visibility = 'hidden';
      fitCells();
    };
    paintAll();
    if (answered) { paintAllDone(); linkVerb(); }
    showMsg();
    // keep everything on one screen: on smaller phones the tiles get a little smaller
    requestAnimationFrame(() => {
      const chips = $$('.bank .chip', aa);
      let size = 19;
      while (aa.scrollHeight > aa.clientHeight + 1 && size > 14) {
        size -= 1;
        chips.forEach(c => { c.style.fontSize = size + 'px'; c.style.padding = (size > 16 ? 6 : 4) + 'px ' + (size > 16 ? 12 : 9) + 'px'; });
      }
    });
  }

  /* ================= Nouns & Determiners ================= */
  function buildNPool() {
    const src = settings.sources, ids = new Set();
    ['lessons', 'common', 'g1', 'g2', ...LV_KEYS].forEach(k => { if (src[k]) groupIds(k).forEach(id => ids.add(id)); });
    if (src.custom) data.custom.forEach(id => { if (N.BY_ID[id]) ids.add(id); });
    const list = [...ids], extra = [];
    const formItems = keys => keys.forEach(k => { const p = N.parseKey(k); if (N.BY_ID[p.id]) extra.push({ id: p.id, v: p.v }); });
    if (src.review) formItems(reviewKeys());
    if (src.learned) formItems(learnedKeys());
    if (src.incorrect) missedKeys().forEach(k => extra.push({ id: data.missed[k].v, miss: k }));
    const A = list.length;
    return { size: A + extra.length, draw() { const r = Math.floor(Math.random() * (A + extra.length)); return r >= A ? extra[r - A] : { id: list[r] }; } };
  }
  function buildNQuestions(n) {
    const pool = buildNPool();
    if (!pool.size) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 80; tries++) {
      const c = pool.draw(), k = c.miss || c.id;
      if (used.has(k) && used.size < Math.min(pool.size, n)) continue;
      const q = makeNQuestion(c);
      if (!q) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function makeNQuestion(c) {
    const n = N.BY_ID[c.id];
    if (!n) return null;
    const af = settings.answerForms;
    const kinds = [settings.types.fill && 'fill', settings.types.dnd && 'dnd', settings.types.mc && 'mc'].filter(Boolean);
    const forms = formList();
    const m = c.miss && data.missed[c.miss];
    let v, dk, owner = null, ownerEn = null, mode, b;
    const anyDet = N.KINDS.some(k => settings.dets[k.id]);
    if (m) { v = m.var; dk = m.kind; owner = m.owner || null; ownerEn = m.ownerEn || null; mode = m.mode; }
    else {
      let vs = N.variants(n).filter(x => settings.nouns.plural || !N.isPlural(x) || n.pluralOnly);
      if (c.v) vs = vs.filter(x => x === c.v);
      if (!vs.length) return null;
      v = pick(vs);
      // with no determiners ticked, the noun comes with le/la/l'/les and only the noun is asked
      const dks = anyDet ? N.KINDS.map(k => k.id).filter(id => settings.dets[id] && N.kindOk(id, n, v)) : ['def'];
      if (!dks.length) return null;
      dk = pick(dks);
      if (dk === 'pos') { owner = pick(N.OWNERS); ownerEn = owner === 'il' ? pick(['il', 'ilf']) : owner; }
      const modes = !anyDet ? ['noun'] : af.noun && af.det ? ['noun', 'det', 'both'] : af.noun ? ['noun'] : ['det'];
      mode = pick(modes);
    }
    b = N.build(n, v, dk, owner, ownerEn, mode);
    if (!b) return null;
    let kind = pick(kinds);
    // regular nouns have too few believable wrong forms for multiple choice or tiles: ask the whole phrase, or type it
    const enough = () => (kind === 'mc' ? N.options(b, n).length >= 3 : kind === 'dnd' ? N.tiles(b, n).extras.length >= 2 : true);
    if (!enough() && !m && mode === 'noun' && anyDet && af.det) { b = N.build(n, v, dk, owner, ownerEn, 'both'); mode = 'both'; }
    if (!enough()) kind = kinds.includes('fill') ? 'fill' : kinds.find(k => k !== kind && (kind = k) && enough()) || null;
    if (!kind || !enough()) return null;
    // an English meaning shared by two nouns ("place") is asked in French
    let form = pick(forms);
    if (form === 'en' && !n.uq) { const f = forms.filter(x => x !== 'en'); if (!f.length) return null; form = pick(f); }
    const K = N.KIND[dk];
    const q = audioForm({ nd: true, noun: n, verb: { id: n.id }, study: { id: n.id }, var: v, dkind: dk, owner, ownerEn, kind, form, mode, b,
      label: anyDet || m ? K.label : 'nom', color: anyDet || m ? K.color : 'var(--ink-2)',
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (kind === 'mc') {
      const opts = [b.ans.blank].concat(N.options(b, n));
      q.options = V.shuffle(opts);
      q.correctIndex = q.options.indexOf(b.ans.blank);
    }
    if (kind === 'dnd') q.tiles = N.tiles(b, n);
    return q;
  }
  function recordN(q, ok) {
    const k = N.formKey(q.noun.id, q.var), now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: q.dkind });
    const mk = [q.noun.id, q.var, q.dkind, q.owner || '', q.ownerEn || '', q.mode].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: q.noun.id, var: q.var, kind: q.dkind, owner: q.owner, ownerEn: q.ownerEn, mode: q.mode, full: q.ans.full, en: q.english, at: now };
    saveData();
  }

  /* ---------------- Prepositions ---------------- */
  function buildPQuestions(n) {
    const src = settings.sources;
    const groups = new Set(P.GROUPS.map(g => g.id).filter(g => src[g]));
    const pats = groups.size ? P.patternsFor(groups) : [];
    const custom = src.custom ? P.patternsFor(null, new Set(data.custom)) : [];
    const pool = [...new Set(pats.concat(custom))].map(p => ({ p }));
    const keyOf = k => k.split('|');
    if (src.review || src.learned) {
      const keys = (src.review ? reviewKeys() : []).concat(src.learned ? learnedKeys() : []);
      keys.forEach(k => { const [use, ans] = keyOf(k); P.PATTERNS.filter(p => p.use === use).forEach(p => pool.push({ p, ans })); });
    }
    const missed = src.incorrect ? missedKeys() : [];
    if (!pool.length && !missed.length) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      const r = Math.floor(Math.random() * (pool.length + missed.length));
      let q;
      if (r >= pool.length) { const m = data.missed[missed[r - pool.length]]; const p = P.PATTERNS[m.pi]; if (!p) continue; q = P.build(p, m.alt, m.place); if (q.ans.full !== m.full) continue; q = finishP(q, m.kind, m.form); }
      else {
        const c = pool[r];
        q = P.build(c.p);
        if (c.ans && V.norm(q.blank) !== V.norm(c.ans)) continue;
        q = finishP(q);
      }
      if (!q) continue;
      const k = q.ans.full;
      if (used.has(k) && used.size < Math.min(P.PATTERNS.length, n)) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function finishP(b, kindWas, formWas) {
    const T = settings.types;
    // "nothing" can't be typed: those are asked only with choices or tiles
    let kinds = [T.fill && !b.none && 'fill', T.dnd && 'dnd', T.mc && 'mc'].filter(Boolean);
    let kind = kindWas && (kindWas !== 'fill' || !b.none) ? kindWas : pick(kinds.length ? kinds : [null]);
    if (!kind) return null;
    if (kind === 'mc' && P.options(b).length < 3) kind = !b.none && T.fill ? 'fill' : null;
    if (kind === 'dnd' && P.tiles(b).extras.length < 2) kind = !b.none && T.fill ? 'fill' : null;
    if (!kind) return null;
    const forms = formList();
    let form = formWas || pick(forms);
    if (form === 'en' && !b.english) { const f = forms.filter(x => x !== 'en'); if (!f.length) return null; form = pick(f); }
    const G = P.GROUP[b.group];
    const q = audioForm({ pr: true, b, verb: { id: b.wordId || b.use }, study: { id: b.wordId || '' }, kind, form, label: P.topicOf(b.use), color: G.color,
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (kind === 'mc') { q.options = V.shuffle([b.blank].concat(P.options(b))); q.correctIndex = q.options.indexOf(b.blank); }
    if (kind === 'dnd') q.tiles = P.tiles(b);
    return q;
  }
  function recordP(q, ok) {
    const b = q.b, k = b.key, now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: b.group });
    const mk = [b.use, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: b.use, pi: b.p.i, alt: b.alt, place: b.place ? b.place.w : null, kind: q.kind, form: q.form, full: q.ans.full, en: q.english, at: now };
    saveData();
  }

  /* ---------------- Conjunctions ---------------- */
  function buildCQuestions(n) {
    const src = settings.sources, T = settings.types, AF = settings.answerForms, M = settings.moods;
    const blanks = (T.fill || T.dnd || T.mc) && (AF.conj || AF.form) && formList().length > 0;
    const groups = new Set(CJ.GROUPS.map(g => g.id).filter(g => src[g]));
    const custom = src.custom ? new Set(data.custom) : null;
    const inScope = x => groups.has(x.group) || (custom && custom.has(x.wordId));
    const moodOk = x => !!M[x.mood];
    // a sentence is asked for its conjunction, or (Form Matching) for one of its verbs
    const modesOf = p => [AF.conj && 'c', AF.form && p.tags.length && 'v'].filter(Boolean);
    const pool = [];
    if (blanks) CJ.PATTERNS.forEach(p => { if (inScope(p) && moodOk(p) && modesOf(p).length) pool.push({ p }); });
    if (T.join) CJ.JOINS.forEach(j => { if (inScope(j) && moodOk(j)) pool.push({ j }); });
    if (src.review || src.learned) {
      const keys = (src.review ? reviewKeys() : []).concat(src.learned ? learnedKeys() : []);
      keys.forEach(k => {
        const { id, m } = CJ.parseKey(k);
        if (m === 'j') { if (T.join) CJ.JOINS.filter(j => j.wordId === id && moodOk(j)).forEach(j => pool.push({ j })); }
        else if (blanks) CJ.PATTERNS.filter(p => p.wordId === id && moodOk(p) && (m === 'c' ? AF.conj : AF.form && p.tags.some(t => t.tense === m))).forEach(p => pool.push({ p, m }));
      });
    }
    const missed = src.incorrect ? missedKeys().filter(k => { const x = data.missed[k]; return (x.ji != null ? T.join : blanks) && (!x.mood || M[x.mood]); }) : [];
    if (!pool.length && !missed.length) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      const r = Math.floor(Math.random() * (pool.length + missed.length));
      let q;
      if (r >= pool.length) {
        const m = data.missed[missed[r - pool.length]];
        if (m.ji != null) { const j = CJ.JOINS[m.ji]; if (!j) continue; q = finishJ(CJ.buildJoin(j, M)); }
        else { const p = CJ.PATTERNS[m.pi]; if (!p) continue; const b = CJ.build(p, { mode: m.mode, tag: m.tag }); if (b.ans.full !== m.full) continue; q = finishC(b, m.kind, m.form); }
      } else {
        const c = pool[r];
        if (c.j) q = finishJ(CJ.buildJoin(c.j, M));
        else {
          let mode = c.m ? (c.m === 'c' ? 'c' : 'v') : pick(modesOf(c.p)), tag = null;
          if (c.m && mode === 'v') tag = c.p.tags.findIndex(t => t.tense === c.m);
          q = finishC(CJ.build(c.p, { mode, tag }));
        }
      }
      if (!q) continue;
      const k = q.ans.full + '|' + q.b.mode;
      if (used.has(k) && used.size < Math.min(pool.length, n)) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function finishC(b, kindWas, formWas) {
    const T = settings.types, M = settings.moods;
    const kinds = [T.fill && 'fill', T.dnd && 'dnd', T.mc && 'mc'].filter(Boolean);
    let kind = kindWas && kinds.includes(kindWas) ? kindWas : pick(kinds.length ? kinds : [null]);
    if (!kind) return null;
    const opts = CJ.options(b, 3, M);
    if (kind === 'mc' && opts.length < 3) kind = T.fill ? 'fill' : null;
    if (kind === 'dnd' && CJ.tiles(b, M).extras.length < 2) kind = T.fill ? 'fill' : null;
    if (!kind) return null;
    const forms = formList();
    if (!forms.length) return null;
    const form = formWas && forms.includes(formWas) ? formWas : pick(forms);
    const G = CJ.GROUP[b.group];
    const q = audioForm({ cj: true, b, verb: { id: b.wordId }, study: { id: b.wordId }, kind, form, label: G.topic, color: G.color,
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (kind === 'mc') { q.options = V.shuffle([b.blank].concat(opts)); q.correctIndex = q.options.indexOf(b.blank); }
    if (kind === 'dnd') q.tiles = CJ.tiles(b, M);
    return q;
  }
  function finishJ(b) {
    if (b.tiles.extras.length < 2) return null;
    const G = CJ.GROUP[b.group];
    return { cj: true, b, verb: { id: b.wordId }, study: { id: b.wordId }, kind: 'join', form: 'join', label: G.topic, color: G.color,
      ans: b.ans, before: '', after: '', english: b.english, tiles: Object.assign({}, b.tiles, { extras: V.shuffle(b.tiles.extras.slice()) }) };
  }
  function recordC(q, ok) {
    const b = q.b, k = b.key, now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: b.group });
    const mk = [b.wordId, b.mode, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: b.wordId, pi: b.p ? b.p.i : null, ji: b.j ? b.j.i : null, mode: b.mode, tag: b.tag, mood: b.mood, kind: q.kind, form: q.form, full: q.ans.full, en: q.english, at: now };
    saveData();
  }

  /* ---------------- Negation, Relative Pronouns, Comparisons ---------------- */
  function buildDQuestions(n) {
    const D = DRILL[mod], src = settings.sources, T = settings.types;
    const blanks = (T.fill || T.dnd || T.mc) && formList().length > 0;
    const groups = new Set(D.GROUPS.map(g => g.id).filter(g => src[g]));
    const custom = src.custom ? new Set(data.custom) : null;
    // tense and register: a sentence comes up only if its tense (and, in Negation, its register) is ticked
    const fits = it => {
      if (settings.tenses) { const t = it.tags.find(x => x in settings.tenses); if (t && !settings.tenses[t]) return false; }
      if (settings.reg) { if (it.tags.includes('fam') ? !settings.reg.fam : !settings.reg.std) return false; }
      return true;
    };
    const byKind = { b: [], w: [] };
    const add = it => { if (!fits(it)) return; if (it.kind === 'b' ? blanks : T.whole) byKind[it.kind].push(it); };
    D.ITEMS.forEach(it => { if (groups.has(it.group) || (custom && custom.has(it.word))) add(it); });
    if (src.review || src.learned) {
      const keys = (src.review ? reviewKeys() : []).concat(src.learned ? learnedKeys() : []);
      keys.forEach(k => { const { id, g } = D.parseKey(k); D.ITEMS.filter(it => it.word === id && it.group === g).forEach(add); });
    }
    const missed = src.incorrect ? missedKeys().filter(k => { const it = D.ITEMS[data.missed[k].ii]; return it && fits(it) && (it.kind === 'b' ? blanks : T.whole); }) : [];
    if (!byKind.b.length && !byKind.w.length && !missed.length) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      // each ticked question type gets an even share
      const types = ['fill', 'dnd', 'mc', 'whole'].filter(t => T[t] && byKind[t === 'whole' ? 'w' : 'b'].length);
      const tt = types.length ? pick(types) : null;
      const sub = tt ? byKind[tt === 'whole' ? 'w' : 'b'] : [];
      let q;
      if (Math.random() < missed.length / (sub.length + missed.length)) {
        const m = data.missed[pick(missed)], it = D.ITEMS[m.ii];
        q = it.kind === 'b' ? finishDB(D.build(it), m.kind, m.form) : finishDW(D.buildWhole(it));
      } else {
        const it = pick(sub);
        q = it.kind === 'b' ? finishDB(D.build(it), tt) : finishDW(D.buildWhole(it));
      }
      if (!q) continue;
      const k = q.ans.full + '|' + q.kind;
      if (used.has(k) && used.size < Math.min(byKind.b.length + byKind.w.length, n)) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function finishDB(b, kindWas, formWas) {
    const D = DRILL[mod], T = settings.types;
    const kinds = [T.fill && 'fill', T.dnd && 'dnd', T.mc && 'mc'].filter(Boolean);
    let kind = kindWas && kinds.includes(kindWas) ? kindWas : pick(kinds.length ? kinds : [null]);
    if (!kind) return null;
    const opts = D.options(b);
    if (kind === 'mc' && opts.length < 3) kind = T.fill ? 'fill' : null;
    if (kind === 'dnd' && D.tiles(b).extras.length < 2) kind = T.fill ? 'fill' : null;
    if (!kind) return null;
    const forms = formList();
    if (!forms.length) return null;
    const form = formWas && forms.includes(formWas) ? formWas : pick(forms);
    const G = D.GROUP[b.group];
    const q = audioForm({ dr: true, b, verb: { id: b.wordId || '' }, study: { id: b.wordId || '' }, kind, form, label: G.topic, color: G.color,
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (kind === 'mc') { q.options = V.shuffle([b.blank].concat(opts)); q.correctIndex = q.options.indexOf(b.blank); }
    if (kind === 'dnd') q.tiles = D.tiles(b);
    return q;
  }
  function finishDW(b) {
    const D = DRILL[mod], G = D.GROUP[b.group];
    return { dr: true, b, verb: { id: b.wordId || '' }, study: { id: b.wordId || '' }, kind: b.mode, form: 'join', label: G.topic, color: G.color,
      ans: b.ans, before: '', after: '', english: b.english, tiles: Object.assign({}, b.tiles, { extras: V.shuffle(b.tiles.extras.slice()) }) };
  }
  function recordD(q, ok) {
    const b = q.b, k = b.key, now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: b.group });
    const mk = [k, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: b.it.word, ii: b.it.i, kind: q.kind, form: q.form, full: q.ans.full, en: q.english, at: now };
    saveData();
  }

  /* ---------------- Questions ---------------- */
  // the question words an item practises (for Custom)
  function qsWords(it) {
    const ws = new Set(it.word ? [it.word] : []);
    const texts = it.src === 'A' ? [it.fr] : QS.REGS.map(r => it.forms[r] && it.forms[r][0]).filter(Boolean);
    texts.forEach(t => { const m = t.match(/\[([^\]]+)\]/); const w = m && QS.wordOf(m[1]); if (w) ws.add(w); });
    return ws;
  }
  function buildQQuestions(n) {
    const src = settings.sources, T = settings.types, R = settings.reg;
    const regs = QS.REGS.filter(r => R[r]);
    const blanks = (T.fill || T.dnd || T.mc) && formList().length > 0;
    const groups = new Set(QS.GROUPS.map(g => g.id).filter(g => src[g]));
    const custom = src.custom ? new Set(data.custom) : null;
    const inScope = it => groups.has(it.group) || (custom && [...qsWords(it)].some(w => custom.has(w)));
    const pool = [];
    const addItem = (it, only) => {
      if (blanks) { const br = QS.blankRegs(it).filter(r => (r === null || R[r]) && (only === undefined || r === only)); if (br.length) pool.push({ it, kind: 'b', regs: br }); }
      if (only !== undefined) return;
      const wr = QS.wholeRegs(it).filter(r => R[r]);
      if (T.change && wr.length >= 2) pool.push({ it, kind: 'change', regs: wr });
      if (T.ask && it.answer && wr.length) pool.push({ it, kind: 'ask', regs: wr });
    };
    QS.ITEMS.forEach(it => { if (inScope(it)) addItem(it); });
    if (src.review || src.learned) {
      const keys = (src.review ? reviewKeys() : []).concat(src.learned ? learnedKeys() : []);
      keys.forEach(k => {
        const { id, r } = QS.parseKey(k), reg = r === '-' ? null : r;
        if (reg && !R[reg]) return;
        QS.ITEMS.filter(it => (id === 'yn' ? it.group === 'yn' : qsWords(it).has(id))).forEach(it => addItem(it, reg));
      });
    }
    const missed = src.incorrect ? missedKeys().filter(k => { const x = data.missed[k]; return (x.mode === 'b' ? blanks : T[x.mode]) && (!x.reg || R[x.reg]) && (!x.srcReg || R[x.srcReg]); }) : [];
    if (!pool.length && !missed.length) return [];
    const byKind = { b: pool.filter(c => c.kind === 'b'), change: pool.filter(c => c.kind === 'change'), ask: pool.filter(c => c.kind === 'ask') };
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 60; tries++) {
      // each ticked question type gets an even share: pick the type first, then a question for it
      const types = ['fill', 'dnd', 'mc', 'change', 'ask'].filter(t => T[t] && byKind[t === 'change' || t === 'ask' ? t : 'b'].length);
      const tt = types.length ? pick(types) : null;
      const sub = tt ? byKind[tt === 'change' || tt === 'ask' ? tt : 'b'] : [];
      const r = Math.random() < missed.length / (sub.length + missed.length) ? -1 : Math.floor(Math.random() * sub.length);
      let q = null;
      if (r < 0) {
        const m = data.missed[pick(missed)], it = QS.ITEMS[m.ii];
        if (!it) continue;
        const b = m.mode === 'b' ? QS.build(it, m.reg) : m.mode === 'change' ? QS.buildChange(it, m.srcReg, m.reg, regs) : QS.buildAsk(it, m.reg, regs);
        if (b.ans.full !== m.full) continue;
        q = m.mode === 'b' ? finishQB(b, m.kind, m.form) : finishQW(b);
      } else {
        const c = sub[r], t = pick(c.regs);
        if (c.kind === 'b') q = finishQB(QS.build(c.it, t), T[tt] && ['fill', 'dnd', 'mc'].includes(tt) ? tt : undefined);
        else if (c.kind === 'change') q = finishQW(QS.buildChange(c.it, pick(c.regs.filter(x => x !== t)), t, regs));
        else q = finishQW(QS.buildAsk(c.it, t, regs));
      }
      if (!q) continue;
      const k = q.ans.full + '|' + q.kind;
      if (used.has(k) && used.size < Math.min(pool.length, n)) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function finishQB(b, kindWas, formWas) {
    const T = settings.types;
    const kinds = [T.fill && 'fill', T.dnd && 'dnd', T.mc && 'mc'].filter(Boolean);
    let kind = kindWas && kinds.includes(kindWas) ? kindWas : pick(kinds.length ? kinds : [null]);
    if (!kind) return null;
    const opts = QS.options(b);
    if (kind === 'mc' && opts.length < 3) kind = T.fill ? 'fill' : null;
    if (kind === 'dnd' && QS.tiles(b).extras.length < 2) kind = T.fill ? 'fill' : null;
    if (!kind) return null;
    const forms = formList();
    if (!forms.length) return null;
    const form = formWas && forms.includes(formWas) ? formWas : pick(forms);
    const G = QS.GROUP[b.group];
    const q = audioForm({ qs: true, b, verb: { id: b.wordId || 'yn' }, study: { id: b.wordId || '' }, kind, form, label: G.topic, color: G.color,
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (kind === 'mc') { q.options = V.shuffle([b.blank].concat(opts)); q.correctIndex = q.options.indexOf(b.blank); }
    if (kind === 'dnd') q.tiles = QS.tiles(b);
    return q;
  }
  function finishQW(b) {
    if (b.tiles.extras.length < 2) return null;
    const G = QS.GROUP[b.group];
    return { qs: true, b, verb: { id: b.wordId || 'yn' }, study: { id: b.wordId || '' }, kind: b.mode, form: 'join', label: G.topic, color: G.color,
      ans: b.ans, before: '', after: '', english: b.english, tiles: Object.assign({}, b.tiles, { extras: V.shuffle(b.tiles.extras.slice()) }) };
  }
  function recordQ(q, ok) {
    const b = q.b, k = b.key, now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: b.group });
    const mk = [k, b.mode, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else data.missed[mk] = { v: b.wordId || 'yn', ii: b.it.i, mode: b.mode, reg: b.reg, srcReg: b.srcReg || null, kind: q.kind, form: q.form, full: q.ans.full, en: q.english, at: now };
    saveData();
  }

  /* ---------------- Adjectives & Adverbs ---------------- */
  // shade each linked word (nouns and verbs) in a line of French; returns whether any was found
  function shadeLinks(host, links) {
    let n = 0;
    links.forEach(l => {
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, { acceptNode: t => (t.parentElement.closest('.blank, .nslot, .lk, .spk') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
      const re = new RegExp(`(^|[\\s'’])(${l.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[\\s.,!?])`, 'i');
      for (let t = walker.nextNode(); t; t = walker.nextNode()) {
        const m = re.exec(t.data);
        if (!m) continue;
        const start = m.index + m[1].length, mid = t.splitText(start);
        mid.splitText(m[2].length);
        const span = document.createElement('span');
        span.className = 'lk'; span.textContent = mid.data;
        span.setAttribute('role', 'link'); span.tabIndex = 0;
        if (l.n) span.dataset.n = l.n; else span.dataset.v = l.v;
        span.onclick = e => { e.preventDefault(); e.stopPropagation(); if (l.n) { nounId = l.n; nounFrom = 'quiz'; go('noun'); } else { verbId = l.v; verbFrom = 'quiz'; go('verb'); } };
        mid.replaceWith(span); n++;
        break;
      }
    });
    return n > 0;
  }
  const AA_LABEL = { agree: ['adjectif', '#7A4A12'], place: ['place de l’adjectif', '#6A3A82'], adv: ['adverbe', '#1F6B5C'],
    a2dw: ['adjectif → adverbe', '#225D87'], d2aw: ['adverbe → adjectif', '#225D87'], a2ds: ['phrase : adjectif → adverbe', '#225D87'], d2as: ['phrase : adverbe → adjectif', '#225D87'] };
  // which words a question can be about, given the settings
  const aaWordOk = x => (x.t === 'a' ? settings.answerForms.adj : settings.answerForms.adv && (x.manner || x.w.endsWith('ment') ? settings.advs.ment : settings.advs.other));
  function buildAPool() {
    const src = settings.sources, ids = new Set();
    ['lessons', 'common', 'g1', 'g2', ...LV_KEYS].forEach(k => { if (src[k]) groupIds(k).forEach(id => ids.add(id)); });
    if (src.custom) data.custom.forEach(id => { if (A.BY_ID[id]) ids.add(id); });
    // conversion questions are asked about the answer word, so its partner joins the pool too
    const list = [...ids].filter(id => aaWordOk(A.BY_ID[id]) || (settings.types.conv && A.canConvert(A.BY_ID[id]))), extra = [];
    const formItems = keys => keys.forEach(k => { const p = A.parseKey(k); if (A.BY_ID[p.id]) extra.push({ id: p.id, f: p.f }); });
    if (src.review) formItems(reviewKeys());
    if (src.learned) formItems(learnedKeys());
    if (src.incorrect) missedKeys().forEach(k => extra.push({ id: data.missed[k].v, miss: k }));
    const L = list.length;
    return { size: L + extra.length, draw() { const r = Math.floor(Math.random() * (L + extra.length)); return r >= L ? extra[r - L] : { id: list[r] }; } };
  }
  function buildAQuestions(n) {
    const pool = buildAPool();
    if (!pool.size) return [];
    const out = [], used = new Set();
    for (let tries = 0; out.length < n && tries < n * 80; tries++) {
      const c = pool.draw(), k = c.miss || c.id;
      if (used.has(k) && used.size < Math.min(pool.size, n)) continue;
      const q = makeAQuestion(c);
      if (!q) continue;
      used.add(k); out.push(q);
    }
    return out;
  }
  function makeAQuestion(c) {
    const x = A.BY_ID[c.id];
    if (!x) return null;
    const m = c.miss && data.missed[c.miss];
    if (m) { // the exact question again
      if (!m.q) return null;
      const b = Object.assign({}, m.q, { word: A.BY_ID[m.q.wordId], from: m.q.fromId ? A.BY_ID[m.q.fromId] : null, noun: m.q.nounId ? N.BY_ID[m.q.nounId] : null });
      return b.word ? finishA(b, m.kind, m.form) : null;
    }
    const T = settings.types;
    // conversion: the word asked about is the answer; the other word is its partner
    const canConv = T.conv && A.canConvert(x);
    const convOk = canConv && (() => { const other = A.BY_ID[x.t === 'a' ? x.adv : x.adj]; return aaWordOk(other); })();
    const others = [T.fill && 'fill', T.dnd && 'dnd', T.mc && 'mc'].filter(Boolean);
    const kinds = (aaWordOk(x) ? others : []).concat(convOk ? ['conv'] : []);
    if (!kinds.length) return null;
    let kind = pick(kinds);
    let b;
    if (kind === 'conv') { b = A.build(x, 'conv'); if (!b) return null; kind = 'fill'; b.isConv = true; }
    else {
      const agree = x.t === 'a' ? settings.adjs.agree : true;
      const place = x.t === 'a' && settings.adjs.place && kind !== 'fill' && (!agree || Math.random() < 0.4);
      if (x.t === 'a' && !agree && !settings.adjs.place) return null;
      b = A.build(x, 'fill', { agree, place });
      if (!b && place) b = agree ? A.build(x, 'fill', { agree }) : null;
      if (!b) return null;
      if (c.f && b.f !== c.f && !b.place) { // Seen / Done: the same form again
        for (let i = 0; i < 12 && b && b.f !== c.f; i++) b = A.build(x, 'fill', { agree: true });
        if (!b || b.f !== c.f) return null;
      }
    }
    return finishA(b, kind);
  }
  function finishA(b, kind, formWas) {
    const enough = () => (kind === 'mc' ? A.options(b).length >= 3 : kind === 'dnd' ? A.tiles(b).extras.length >= 2 : true);
    if (!enough()) kind = settings.types.fill ? 'fill' : null;
    if (!kind) return null;
    // English only when there's an English sentence and the meaning is short and clear
    const forms = formList();
    let form = formWas || pick(forms);
    if (form === 'en' && (!b.english || !b.word.eok || b.isConv)) { const f = forms.filter(x => x !== 'en'); if (!f.length) return null; form = pick(f); }
    const lk = b.isConv ? (b.conv === 'a2d' ? (b.model ? 'a2ds' : 'a2dw') : (b.model ? 'd2as' : 'd2aw')) : b.place ? 'place' : b.word.t === 'a' ? 'agree' : 'adv';
    const q = audioForm({ aa: true, b, word: b.word, verb: { id: b.word.id }, study: { id: b.word.id }, kind, form, label: AA_LABEL[lk][0], color: AA_LABEL[lk][1], lk,
      ans: b.ans, before: b.before, after: b.after, english: b.english });
    if (b.isConv) q.audio = false; // a conversion shows its French anyway
    if (kind === 'mc') { q.options = V.shuffle([b.ans.blank].concat(A.options(b))); q.correctIndex = q.options.indexOf(b.ans.blank); }
    if (kind === 'dnd') q.tiles = A.tiles(b);
    return q;
  }
  function recordA(q, ok) {
    const b = q.b, k = A.formKey(b.word.id, b.f), now = Date.now();
    recordForm(k, ok, q.kind, q.ans.full, now);
    data.events.push({ t: now, k, ok: ok ? 1 : 0, ty: q.kind, dt: q.lk });
    const mk = [b.word.id, q.lk, q.ans.full].join('|');
    if (ok) delete data.missed[mk];
    else {
      const keep = Object.assign({}, b); delete keep.word; delete keep.from; delete keep.noun;
      data.missed[mk] = { v: b.word.id, kind: q.kind, form: q.form, full: q.ans.full, en: q.english, lk: q.lk, at: now,
        q: Object.assign(keep, { wordId: b.word.id, fromId: b.from ? b.from.id : null, nounId: b.noun ? b.noun.id : null }) };
    }
    saveData();
  }

  // drag and drop for a noun phrase: one blank (determiner or noun) or two (both)
  function renderNDnd(q, qa, aa, finishQ, linkVerb, nextLabel) {
    const T = q.tiles, slots = T.slots;
    const w = quiz.w || (quiz.w = { place: slots.map(() => null), status: slots.map(() => ''), chips: V.shuffle(slots.map(a => a[0]).concat(T.extras)), msg: null });
    const answered = quiz.state === 'answered';
    // the blanks go where the scaffold's blank was
    let host = q.form === 'fr' ? $('.q-text', qa) : $('.q-scaffold', qa);
    if (!host) { host = el('<p class="q-scaffold" lang="fr"></p>'); $('.q-text', qa).after(host); }
    const slotHtml = j => `<span class="nslot" data-j="${j}"></span>`;
    if (T.seps) { // a sentence: before + one blank per word + after
      const sepHtml = x => (x === '-' ? '<span class="nsep">-</span>' : x);
      host.innerHTML = (q.before ? esc(q.aa && q.b.tpl === 'convw' ? q.before : cap(q.before)) + (/['’-]$/.test(q.before) ? '' : ' ') : '') + slots.map((_, j) => (j ? sepHtml(T.seps[j]) : '') + slotHtml(j).replace('class="nslot"', 'class="nslot ws"')).join('')
        + (q.after ? (/^[-.,!?]/.test(q.after) ? '' : ' ') + esc(q.after) : '');
    } else host.innerHTML = q.mode === 'both' ? slotHtml(0) + ' ' + slotHtml(1)
      : q.mode === 'det' ? slotHtml(0) + ' ' + esc(q.after) : esc(q.before) + ' ' + slotHtml(0);
    aa.innerHTML = `
      <div class="a-inner vq-dnd nd-dnd">
        <p class="dnd-hint">${q.kind === 'join' ? 'Put the pieces in order to make one sentence. Tap a piece to place it, or drag it.' : q.kind === 'change' || q.kind === 'ask' ? 'Put the pieces in order to make the question. Tap a piece to place it, or drag it.' : q.kind === 'neg' || q.kind === 'cmp' ? `${DRILL[mod].cfg.whole.help} Tap a piece to place it, or drag it.` : 'Drag a word to its blank, or tap it to fill the next one.'}</p>
        <div class="bank">${w.chips.map((t, k) => `<span class="chip" data-c="${k}" lang="fr">${esc(t)}</span>`).join('')}</div>
        <div class="msg" aria-live="polite"><span class="msg-main"></span><span class="msg-sub"></span></div>
        <button class="btn primary" data-act="submit">${answered ? nextLabel : 'Submit'}</button>
      </div>`;
    const btn = $('[data-act="submit"]', aa);
    const showMsg = () => { const m = $('.msg', aa), x = w.msg; m.className = 'msg' + (x ? ' show ' + x.cls : ''); $('.msg-main', m).textContent = x ? x.main : ''; $('.msg-sub', m).textContent = x ? x.sub || '' : ''; };
    const setMsg = (main, cls, sub) => { w.msg = { main, cls, sub }; showMsg(); };
    const paint = () => {
      slots.forEach((acc, j) => {
        const sl = $(`.nslot[data-j="${j}"]`, host);
        sl.className = 'nslot' + (T.seps ? ' ws' : '') + (w.status[j] ? ' ' + w.status[j] : '');
        if (w.status[j] === 'fixed') sl.textContent = acc[0];
        else if (w.place[j] !== null) sl.innerHTML = w.status[j] ? esc(w.chips[w.place[j]]) : `<span class="chip placed" data-c="${w.place[j]}">${esc(w.chips[w.place[j]])}</span>`;
        else sl.textContent = '';
      });
      const used = new Set(w.place.filter(x => x !== null));
      $$('.bank .chip', aa).forEach(c => c.classList.toggle('ghost', used.has(+c.dataset.c)));
      if (quiz.state === 'ask') $$('.nslot .chip', host).forEach(wire);
    };
    const placeAt = (k, j) => { const f = w.place.indexOf(k); if (f >= 0) w.place[f] = null; w.place[j] = k; w.msg = null; showMsg(); paint(); };
    const unplace = k => { const f = w.place.indexOf(k); if (f >= 0) w.place[f] = null; paint(); };
    function wire(chipEl) {
      chipEl.onpointerdown = e => {
        if (quiz.state !== 'ask') return;
        const k = +chipEl.dataset.c, inBank = !!chipEl.closest('.bank');
        if (inBank && chipEl.classList.contains('ghost')) return;
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) { ghost = chipEl.cloneNode(true); ghost.classList.add('drag'); document.body.appendChild(ghost); chipEl.classList.add('lifted'); }
          if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
        };
        const up = ev => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          chipEl.classList.remove('lifted');
          if (!ghost) { if (inBank) { const j = w.place.indexOf(null); if (j >= 0) placeAt(k, j); } else unplace(k); return; }
          ghost.remove();
          const t = document.elementFromPoint(ev.clientX, ev.clientY), sl = t && t.closest('.nslot');
          if (sl) placeAt(k, +sl.dataset.j); else if (!inBank) unplace(k);
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      };
    }
    $$('.bank .chip', aa).forEach(wire);
    const lock = () => { $$('.chip', aa).forEach(c => { c.onpointerdown = null; }); $('.dnd-hint', aa).style.visibility = 'hidden'; btn.textContent = nextLabel; linkVerb(); };
    btn.onclick = () => {
      if (quiz.state === 'answered') return advance();
      if (w.place.some(x => x === null)) { setMsg('Fill every blank first.', 'warn'); return; }
      quiz.tries++;
      let good = slots.map((acc, j) => acc.map(V.norm).includes(V.norm(w.chips[w.place[j]])));
      if (T.whole) { // the sentence as a whole decides, so any accepted answer counts
        const said = slots.map((_, j) => (j ? T.seps[j] : '') + w.chips[w.place[j]]).join('');
        if (V.check(said, q.ans, 'fr') === 'correct') good = good.map(() => true);
      }
      if (good.every(Boolean)) { w.status = slots.map(() => 'good'); paint(); setMsg('Correct!', 'good'); finishQ(true); lock(); return; }
      if (quiz.tries >= 3) {
        // the right words in green, the wrong ones corrected in red
        w.status = good.map(g => (g ? 'good' : 'fixed')); paint(); setMsg('Not quite.', 'bad', MISSED_NOTE); finishQ(false); lock(); return;
      }
      const left = 3 - quiz.tries;
      setMsg('Not quite. Something is wrong.', 'warn', `Tap a placed word to send it back. ${left} ${left === 1 ? 'try' : 'tries'} left`);
    };
    paint(); showMsg();
    if (answered) lock();
  }

  const CREDIT = {
    lefff: '<p class="foot muted credits">Verb conjugations from the <a href="https://pauillac.inria.fr/~sagot/index.html#lefff">Lefff</a> by Benoît Sagot (Inria), used under the <a href="data/LICENSE-LGPLLR.txt">LGPL-LR licence</a>.</p>',
    wikt: '<p class="foot muted credits">Verb meanings and examples from the <a href="https://en.wiktionary.org/">English Wiktionary</a>, by Wiktionary contributors, via <a href="https://kaikki.org/">Wiktextract</a>, used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0 licence</a> (reformatted).</p>',
    flelex: '<p class="foot muted credits">CEFR levels of verbs and nouns from <a href="https://cental.uclouvain.be/flelex/">FLELex</a> (François, Gala, Watrin &amp; Fairon, 2014), used under the <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0 licence</a>. Levels of tenses, pronouns and determiners follow the usual order of French courses.</p>',
    adjadv: '<p class="foot muted credits">Adjectives and adverbs: frequencies from <a href="http://www.lexique.org/">Lexique 3.83</a> (New, Pallier et al.); forms, meanings and examples from the English Wiktionary; both used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0 licence</a> (adapted). Sentences use the app’s nouns and verbs (Wiktionary, and the <a href="https://pauillac.inria.fr/~sagot/index.html#lefff">Lefff</a> under the <a href="data/LICENSE-LGPLLR.txt">LGPL-LR licence</a>).</p>',
    nouns: '<p class="foot muted credits">Nouns: frequencies from <a href="http://www.lexique.org/">Lexique 3.83</a> (New, Pallier et al.); genders, plurals, meanings and examples from the English Wiktionary; both used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0 licence</a> (adapted).</p>',
  };

  // a week after the last backup (or once there's something to save), the home screen offers one
  function backupReminder() {
    let last = 0, snooze = 0;
    try { last = +localStorage.getItem('apprenez.lastBackup') || 0; snooze = +localStorage.getItem('apprenez.backupSnooze') || 0; } catch (e) { return ''; }
    const now = Date.now();
    if (snooze > now) return '';
    const hasData = MODS.some(m => { const d = load(KEYS[m].d, null); return d && d.events && d.events.length; });
    if (!hasData || (last && now - last < 7 * DAY)) return '';
    const days = last ? Math.floor((now - last) / DAY) : 0;
    return `<div class="bk-remind" role="status">
          <p><strong>Time for a backup</strong><br><span class="muted">${last ? `Your last backup was ${days} days ago.` : 'You haven’t saved a backup yet.'} It keeps your progress safe if something happens to this phone.</span></p>
          <div class="bk-btns"><button class="btn primary" data-act="bk-now">Back up now</button><button class="text-btn" data-act="bk-later">Later</button></div>
        </div>`;
  }

  /* ---------------- App settings (voice, speed, backup) ---------------- */
  const OS = (() => { const ua = navigator.userAgent; return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : /Mac/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'win' : 'other'; })();
  function viewAppSettings() {
    let lastBackup = null; try { lastBackup = +localStorage.getItem('apprenez.lastBackup') || null; } catch (e) { /* ignore */ }
    const how = (os, title, steps, note = '') => `<details class="how-to" data-os="${os}"${OS === os ? ' open' : ''}><summary>${title}</summary><ol>${steps.map(x => `<li>${x}</li>`).join('')}</ol>${note ? `<p class="muted small">${note}</p>` : ''}</details>`;
    const node = el(`
      <div class="screen page">
        <header class="bar">
          <button class="icon" data-act="back" aria-label="Back to home">${ICON.back}</button>
          <div class="bar-title">Settings</div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          <section class="group">
            <h2>Audio</h2>
            <h3>Voice</h3>
            <div class="sel-wrap"><select class="voice-sel" aria-label="French voice"></select></div>
            <p class="group-note muted voice-note"></p>
            <h3>Speed</h3>
            <div class="seg" role="radiogroup" aria-label="Speed">
              <button class="seg-b" role="radio" data-rate="0.75">Slow</button><button class="seg-b" role="radio" data-rate="1">Normal</button>
            </div>
            <button class="btn test-btn" data-act="sample">${ICON.spk}<span>Play a sample</span></button>
            ${OS === 'ios' ? '<p class="group-note muted">No sound? Turn off <b>Silent Mode</b> (the switch or Action button on the side, or Control Centre) and check the volume. iPhones mute web audio in Silent Mode.</p>' : ''}
          </section>
          <section class="group">
            <h2>Better Voices</h2>
            <p class="muted">Every device comes with a basic French voice. Most can download a much more natural one for free.</p>
            ${how('ios', 'iPhone and iPad <span class="muted">· iOS 26 and 27</span>', [
              'Open <b>Settings</b> → <b>Accessibility</b> → <b>Read &amp; Speak</b> → <b>Voices</b>.<br><span class="muted">Or search for “Voices” at the top of Settings.</span>',
              'Tap <b>French</b>, then <b>French (France)</b>.',
              'Download a voice marked <b>Premium</b> (best) or <b>Enhanced</b>. Use Wi-Fi: voices can be 100&nbsp;MB or more.',
              'Tap the voice you downloaded so it has the checkmark. This makes it your iPhone’s French voice.',
              'In this app, choose <b>Device default for French</b> under <b>Voice</b> (it’s the starting choice), then tap <b>Play a sample</b>.'], 'iOS doesn’t list Premium voices for web apps, so they work only through Device default. On iOS 18 and earlier, Read &amp; Speak is called Spoken Content. Siri voices can’t be used by web apps.')}
            ${how('mac', 'Mac', [
              'Choose Apple menu → <b>System Settings</b> → <b>Accessibility</b> → <b>Read &amp; Speak</b>.',
              'Click the <b>ⓘ</b> button next to <b>System voice</b>.',
              'Choose <b>French</b> on the left, then click a <b>Premium</b> or <b>Enhanced</b> voice to download it.',
              'Close and reopen this app in Safari or Chrome and choose the voice under <b>Voice</b>.'])}
            ${how('win', 'Windows', [
              'The easiest way: open this app in <b>Microsoft Edge</b>. Edge includes natural-sounding French voices (Denise, Henri and others, marked “Natural”) with no setup. They need an internet connection.',
              'For other browsers: open <b>Settings</b> → <b>Time &amp; language</b> → <b>Language &amp; region</b> → <b>Add a language</b>. Choose <b>French (France)</b> and make sure <b>Text-to-speech</b> is ticked.',
              'Sign out and back in, then choose the voice under <b>Voice</b>.'])}
            ${how('android', 'Android', [
              'Open <b>Settings</b> → <b>Accessibility</b> → <b>Text-to-speech output</b>. <span class="muted">On some phones it’s under General management or System → Languages.</span>',
              'Choose <b>Speech Services by Google</b> as the preferred engine.',
              'Tap the settings icon next to it → <b>Install voice data</b> → <b>French (France)</b>, and download a voice.',
              'Close and reopen this app and choose the voice under <b>Voice</b>.'])}
          </section>
          <section class="group">
            <h2>Backup</h2>
            <p class="muted">Saves your progress, lists and settings for <strong>all modules</strong> in one .zip file, for example in iCloud Drive, with a separate file inside for each module. Restore Backup takes that .zip, or one module’s file on its own.</p>
            <div class="row-btns">
              <button class="btn" data-act="backup">Save Backup</button>
              <button class="btn" data-act="restore">Restore Backup</button>
            </div>
            <p class="foot-note muted">${lastBackup ? 'Last backup: ' + fmtDate(lastBackup) : 'No backup saved yet.'}</p>
            <input type="file" id="restore-file" accept=".zip,.json,application/zip,application/json" hidden>
          </section>
          <p class="foot muted">Your progress is stored only on this device.</p>
          <p class="foot muted credits">App version ${APP_VERSION}</p>
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => go('home');
    const sel = $('.voice-sel', node), note = $('.voice-note', node);
    const fill = () => {
      const vs = Speech.list(), cur = Speech.current();
      sel.innerHTML = vs.length ? `<option value="system"${!cur ? ' selected' : ''}>Device default for French</option>` + vs.map((v, i) => `<option value="${i}"${v === cur ? ' selected' : ''}>${esc(v.name.replace(/\s*\((Enhanced|Premium|Natural)\)/i, ''))} · ${Speech.quality(v)[0]} · ${esc(v.lang.replace('_', '-'))}</option>`).join('')
        : `<option>${Speech.ok ? 'No French voice on this device yet' : 'This browser can’t speak'}</option>`;
      sel.disabled = !vs.length;
      note.textContent = !vs.length ? 'Audio is switched off until a French voice is installed. See Better Voices below.'
        : !cur ? 'Uses the French voice chosen in your device’s own settings. On iPhone: Settings → Accessibility → Read & Speak → Voices → French.'
        : Speech.quality(cur)[1] < 40 ? 'This is a basic voice. See Better Voices below for a more natural one.' : 'The app picks the best French voice on this device. You can choose another one here.';
    };
    let stale = false;
    fill();
    Speech.onChange(() => { if (view !== 'appsettings') return; if (document.activeElement === sel) stale = true; else fill(); });
    sel.addEventListener('blur', () => { if (stale) { stale = false; fill(); } });
    sel.onchange = () => {
      if (sel.value === 'system') appSet.voice = 'system';
      else { const v = Speech.list()[+sel.value]; if (!v) return; appSet.voice = v.voiceURI; }
      saveApp(); fill(); Speech.say([['Bonjour !', null]]);
    };
    const segs = $$('.seg-b', node);
    const paintSeg = () => segs.forEach(b => { const on = +b.dataset.rate === (appSet.rate || 1); b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    segs.forEach(b => b.onclick = () => { appSet.rate = +b.dataset.rate; saveApp(); paintSeg(); Speech.say([['Je parle à cette vitesse.', null]]); });
    paintSeg();
    $('[data-act="sample"]', node).onclick = () => Speech.say([['Bonjour ! Nous apprenons le français ensemble.', null]]);
    $('[data-act="backup"]', node).onclick = saveBackup;
    const fileIn = $('#restore-file', node);
    $('[data-act="restore"]', node).onclick = () => fileIn.click();
    fileIn.onchange = () => { const f = fileIn.files[0]; fileIn.value = ''; if (f) readBackup(f); };
    return node;
  }

  /* ---------------- Settings ---------------- */
  function check(id, label, checked, sub = '') {
    return `<label class="check"><input type="checkbox" data-id="${esc(id)}" ${checked ? 'checked' : ''}><span class="box">${ICON.check}</span>
      <span class="lbl"><span class="lbl-main">${label}</span>${sub ? `<small>${sub}</small>` : ''}</span></label>`;
  }
  const dots = n => `<span class="streak" aria-label="${n} of ${LEARN_AT} in a row">${[...Array(LEARN_AT).keys()].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  const typeName = t => (t === 'mc' ? 'Multiple choice' : t === 'dnd' ? 'Drag and drop' : t === 'join' ? 'Join the Sentences' : t === 'change' ? 'Change the Form' : t === 'ask' ? 'Ask the Question' : t === 'neg' ? 'Make it Negative' : t === 'cmp' ? 'Make the Comparison' : t === 'spot' ? 'Spot the Errors' : 'Fill in the blank');
  const fmtDate = t => new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtNum = n => n.toLocaleString('en-US');

  const SOURCES = {
    lessons: { label: 'From Lessons', sub: 'verbs from the lessons you’ve completed' },
    common: { label: 'Common Verbs', sub: 'the most useful everyday verbs', action: 'Exclude' },
    g1: { label: 'First Group', sub: '-er verbs', action: 'Exclude' },
    g2: { label: 'Second Group', sub: '-ir verbs like finir', action: 'Exclude' },
    g3: { label: 'Third Group', sub: 'irregular verbs', action: 'Exclude' },
    custom: { label: 'Custom', sub: 'verbs you starred', action: 'Remove' },
    review: { label: 'Seen', sub: 'forms you’ve been quizzed on', action: 'Remove' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row', action: 'Remove' },
    incorrect: { label: 'Incorrect Answers', sub: 'phrases you missed, until you get them right', action: 'Remove' },
  };
  const VB_SUB = { custom: 'verbs and tenses you starred', review: 'forms you’ve been quizzed on', incorrect: 'verbs and tenses you missed, until you get them right' };
  const ND_SOURCES = {
    lessons: { label: 'From Lessons', sub: 'nouns from the lessons you’ve completed' },
    common: { label: 'Common Nouns', sub: 'the 500 most frequent' },
    g1: { label: 'Frequent Nouns', sub: 'ranks 501–2,000' },
    g2: { label: 'Less Common Nouns', sub: 'ranks 2,001–5,000' },
    custom: { label: 'Custom', sub: 'nouns you starred' },
    review: { label: 'Seen', sub: 'forms you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'phrases you missed, until you get them right' },
  };
  const PR_SOURCES = Object.assign(Object.fromEntries(P.GROUPS.map(g => [g.id, { label: g.label, sub: g.sub, level: g.level }])), {
    custom: { label: 'Custom', sub: 'prepositions you starred' },
    review: { label: 'Seen', sub: 'uses you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'sentences you missed, until you get them right' },
  });
  const CJ_SOURCES = Object.assign(Object.fromEntries(CJ.GROUPS.map(g => [g.id, { label: g.label, sub: g.sub, level: g.level }])), {
    custom: { label: 'Custom', sub: 'conjunctions you starred' },
    review: { label: 'Seen', sub: 'conjunctions and verb forms you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'sentences you missed, until you get them right' },
  });
  const QS_SOURCES = Object.assign(Object.fromEntries(QS.GROUPS.map(g => [g.id, { label: g.label, sub: g.sub, level: g.level }])), {
    custom: { label: 'Custom', sub: 'question words you starred' },
    review: { label: 'Seen', sub: 'question words and forms you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'questions you missed, until you get them right' },
  });
  const drSources = m => Object.assign(Object.fromEntries(DRILL[m].GROUPS.map(g => [g.id, { label: g.label, sub: g.sub, level: g.level }])), {
    custom: { label: 'Custom', sub: `${DRILL[m].cfg.what}s you starred` },
    review: { label: 'Seen', sub: 'what you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'sentences you missed, until you get them right' },
  });
  const AA_SOURCES = {
    lessons: { label: 'From Lessons', sub: 'words from the lessons you’ve completed' },
    common: { label: 'Common Words', sub: 'the 500 most frequent adjectives and adverbs' },
    g1: { label: 'Frequent Words', sub: 'words 501–2,000' },
    g2: { label: 'Less Common Words', sub: 'words 2,001–5,000' },
    custom: { label: 'Custom', sub: 'words you starred' },
    review: { label: 'Seen', sub: 'forms you’ve been quizzed on' },
    learned: { label: 'Done', sub: 'answered correctly 3 times in a row' },
    incorrect: { label: 'Incorrect Answers', sub: 'questions you missed, until you get them right' },
  };
  const levelSources = what => Object.fromEntries(LV_LIST.map(l => ['lv' + l, { label: `${l} · ${LV_NAME[l]}`, sub: `${what} first met at ${l}`, level: l }]));
  const sourcesFor = () => isDrill(mod) ? drSources(mod) : mod === 'qs' ? Object.assign({}, QS_SOURCES) : mod === 'cj' ? Object.assign({}, CJ_SOURCES) : mod === 'pr' ? Object.assign({}, PR_SOURCES) : Object.assign({}, mod === 'aa' ? AA_SOURCES : mod === 'nd' ? ND_SOURCES : mod === 'vb' ? Object.fromEntries(Object.entries(SOURCES).map(([k, o]) => [k, VB_SUB[k] ? Object.assign({}, o, { sub: VB_SUB[k] }) : o])) : SOURCES,
    levelSources(mod === 'aa' ? 'words' : mod === 'nd' ? 'nouns' : 'verbs'));
  function sourceCount(key) {
    if (key === 'custom') return data.custom.length;
    if (key === 'review') return reviewKeys().length;
    if (key === 'learned') return learnedKeys().length;
    if (key === 'incorrect') return missedKeys().length;
    return groupIds(key).length;
  }

  const audioSub = what => `French ${what}s you can listen to: tap the ${what} or <span class="spk-inline">${ICON.spk}</span><span class="no-voice"> · No French voice on this device yet: see Settings on the home screen.</span>`;
  function viewSettings() {
    const s = settings, vb = mod === 'vb', nd = mod === 'nd', aa = mod === 'aa', cj = mod === 'cj', qs = mod === 'qs', dr = isDrill(mod), pr = mod === 'pr' || cj || qs || dr; // most Prepositions settings apply to the newer modules too
    const DC = dr ? DRILL[mod].cfg : null;
    const left = ['je', 'tu', 'il', 'elle', 'on'], right = ['nous', 'vous', 'ils', 'elles'];
    const node = el(`
      <div class="screen page">
        <header class="bar">
          <button class="icon" data-act="close" aria-label="Back to quiz">${ICON.close}</button>
          <div class="bar-title">Settings · ${esc(MOD_NAME[mod])}</div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          <section class="group">
            <h2>Number of Questions</h2>
            <div class="stepper">
              <button class="icon round" data-step="-1" aria-label="Fewer questions">−</button>
              <output id="num">${s.num}</output>
              <button class="icon round" data-step="1" aria-label="More questions">+</button>
              <span class="muted">questions per quiz</span>
            </div>
          </section>

          <section class="group">
            <h2>Question Format</h2>
            <h3>Question Type</h3>
            <div class="checks" data-set="types">
              ${check('fill', 'Fill in the blank', s.types.fill)}
              ${vb ? check('dnd', 'Drag and drop', s.types.dnd) + check('spot', 'Spot the Errors', s.types.spot, 'every blank is filled in, but some forms are wrong: fix them') : check('dnd', 'Drag and drop', s.types.dnd) + check('mc', 'Multiple choice', s.types.mc)}
              ${aa ? check('conv', 'Conversion', s.types.conv, 'adjective ↔ adverb, on its own or in a sentence: <span lang="fr">lent → lentement</span>') : ''}
              ${dr ? check('whole', DC.whole.label, s.types.whole, { ng: 'turn a sentence into its negative: <span lang="fr">J’ai une voiture. → Je n’ai pas de voiture.</span>', rl: 'two sentences that share a noun become one: <span lang="fr">J’ai un ami. Il habite à Paris. → J’ai un ami qui habite à Paris.</span>', cp: 'build a comparison from two or three facts: <span lang="fr">Paul 1,80 m, Marc 1,70 m → Paul est plus grand que Marc.</span>' }[mod]) : ''}
              ${qs ? check('change', 'Change the Form', s.types.change, 'ask the same question another way: <span lang="fr">Tu parles français ? → Parles-tu français ?</span>') + check('ask', 'Ask the Question', s.types.ask, 'build the question that asks for the highlighted words: <span lang="fr">Je vais à Paris. → Où est-ce que tu vas ?</span>') : ''}
              ${cj ? check('join', 'Join the Sentences', s.types.join, 'two sentences or phrases become one: <span lang="fr">Il pleut. Je prends le bus. → Quand il pleut, je prends le bus.</span>') : ''}
            </div>
            <p class="warn-note" data-warn="types">Select at least one question type.</p>
            ${pr ? `<h3>Question Form</h3>
            <div class="checks" data-set="forms">
              ${check('en', 'English', s.forms.en, 'Questions are shown in English; answer in French')}
              ${check('fr', 'French', s.forms.fr, 'Questions are French sentences with a blank')}
              ${check('au', 'Audio', s.forms.au, audioSub('sentence'))}
            </div>
            <p class="warn-note" data-warn="forms">Select at least one question form.</p>
            ${cj ? `<h3>Answer Form</h3>
            <div class="checks" data-set="answerForms">
              ${check('conj', 'Conjunction', s.answerForms.conj, 'Fill in the joining word: <span lang="fr">___ il pleut, je prends le bus → quand</span>')}
              ${check('form', 'Form Matching', s.answerForms.form, 'Fill in the verb in the form the conjunction needs: <span lang="fr">quand tu ___ grand (être) → seras</span>')}
            </div>
            <p class="warn-note" data-warn="answerForms">Select at least one answer form.</p>
            <p class="group-note muted">Answers include <span lang="fr">qu’</span>, <span lang="fr">s’</span> and <span lang="fr">d’</span> when the word meets the next one: <span lang="fr">parce qu’il, s’il</span>. Question Form and Answer Form don’t apply to Join the Sentences.</p>`
            : dr ? `<p class="group-note muted">Question Form doesn’t apply to ${DC.whole.label}.</p>`
            : qs ? '<p class="group-note muted">Question Form doesn’t apply to Change the Form or Ask the Question. Answers are accepted with or without the space before <span lang="fr">?</span></p>'
            : `<p class="group-note muted">Answers include <span lang="fr">au, aux, du, des</span> when <span lang="fr">à</span> or <span lang="fr">de</span> meets the article. “Nothing” (no preposition) is asked only in Drag and drop and Multiple choice.</p>`}` : aa ? `<h3>Question Form</h3>
            <div class="checks" data-set="forms">
              ${check('en', 'English', s.forms.en, 'Questions are shown in English; answer in French')}
              ${check('fr', 'French', s.forms.fr, 'Questions are French sentences with a blank')}
              ${check('au', 'Audio', s.forms.au, audioSub('sentence'))}
            </div>
            <p class="warn-note" data-warn="forms">Select at least one question form.</p>
            <h3>Answer Form</h3>
            <div class="checks" data-set="answerForms">
              ${check('adj', 'Adjectives', s.answerForms.adj, 'Fill in the adjective')}
              ${check('adv', 'Adverbs', s.answerForms.adv, 'Fill in the adverb')}
            </div>
            <p class="warn-note" data-warn="answerForms">Select at least one answer form.</p>` : vb ? '' : nd ? `<h3>Question Form</h3>
            <div class="checks" data-set="forms">
              ${check('en', 'English', s.forms.en, 'Questions are shown in English; answer in French')}
              ${check('fr', 'French', s.forms.fr, 'Questions are French phrases with a blank')}
              ${check('au', 'Audio', s.forms.au, audioSub('phrase'))}
            </div>
            <p class="warn-note" data-warn="forms">Select at least one question form.</p>
            <h3>Answer Form</h3>
            <div class="checks" data-set="answerForms">
              ${check('noun', 'Nouns', s.answerForms.noun, 'Fill in the noun')}
              ${check('det', 'Determiners', s.answerForms.det, 'Fill in the determiner')}
            </div>
            <p class="group-note muted">With both selected, you may be asked for the noun, the determiner, or both.</p>
            <p class="warn-note" data-warn="answerForms">Select at least one answer form.</p>` : `<h3>Question Form</h3>
            <div class="checks" data-set="forms">
              ${check('en', 'English', s.forms.en, 'Questions are shown in English; answer in French')}
              ${check('fr', 'French', s.forms.fr, 'Questions are French sentences with a blank')}
              ${check('au', 'Audio', s.forms.au, audioSub('sentence'))}
            </div>
            <p class="warn-note" data-warn="forms">Select at least one question form.</p>
            <h3>Answer Form</h3>
            <div class="checks" data-set="answerForms">
              ${check('verb', 'Verbs', s.answerForms.verb, 'Fill in the conjugated verb')}
              ${check('pron', 'Pronouns', s.answerForms.pron, 'Fill in the subject and the other pronouns')}
            </div>
            <p class="group-note muted">With both selected, you may be asked for the verb, the pronouns, or the whole sentence.</p>
            <p class="warn-note" data-warn="answerForms">Select at least one answer form.</p>`}
          </section>

          <section class="group">
            <h2>Question Content</h2>
            ${dr && DC.reg ? `<h3>Register</h3>
            <div class="checks" data-set="reg">
              ${check('std', 'Standard' + lvTag('A1'), s.reg.std, 'with <span lang="fr">ne</span>: <span lang="fr">Je ne sais pas.</span>')}
              ${check('fam', 'Familiar' + lvTag('A2'), s.reg.fam, 'without <span lang="fr">ne</span>, as people speak: <span lang="fr">Je sais pas. C’est pas grave.</span>')}
            </div>
            <p class="group-note muted">With Familiar ticked, some questions leave out <span lang="fr">ne</span> the way people do in speech.</p>
            <p class="warn-note" data-warn="reg">Select at least one register.</p>` : ''}
            ${dr && DC.tenses ? `<h3>Tenses</h3>
            <div class="checks" data-set="tenses">
              ${Object.entries(DC.tenses).map(([t, [lab, lv, eg]]) => check(t, lab + lvTag(lv), s.tenses[t], `<span lang="fr">${eg}</span>`)).join('')}
            </div>
            <p class="warn-note" data-warn="tenses">Select at least one tense.</p>` : ''}
            ${qs ? `<h3>Register</h3>
            <div class="checks" data-set="reg">
              ${check('fam', 'Familiar' + lvTag('A1'), s.reg.fam, 'intonation: <span lang="fr">Tu viens ? Tu vas où ?</span>')}
              ${check('std', 'Standard' + lvTag('A1'), s.reg.std, '<span lang="fr">est-ce que</span>: <span lang="fr">Est-ce que tu viens ? Où est-ce que tu vas ?</span>')}
              ${check('frm', 'Formal' + lvTag('A2'), s.reg.frm, 'inversion: <span lang="fr">Viens-tu ? Où vas-tu ? Parle-t-il ?</span>')}
            </div>
            <p class="group-note muted">Register decides how questions are asked everywhere in this module. With Formal unticked, there’s no inversion at all.</p>
            <p class="warn-note" data-warn="reg">Select at least one register.</p>` : ''}
            ${cj ? `<h3>Moods</h3>
            <div class="checks" data-set="moods">
              ${check('I', 'Indicative' + lvTag('A1'), s.moods.I, '<span lang="fr">parce qu’il pleut, quand tu seras grand</span>')}
              ${check('C', 'Conditional' + lvTag(GRAMMAR_LEVEL.cond), s.moods.C, '<span lang="fr">si j’étais riche, j’achèterais…; au cas où il pleuvrait</span>')}
              ${check('S', 'Subjunctive' + lvTag(GRAMMAR_LEVEL.subj), s.moods.S, '<span lang="fr">bien qu’il pleuve, pour que tu comprennes</span>')}
            </div>
            <p class="group-note muted">Sentences that need a mood you haven’t ticked are left out, and so are the conjunctions that always take it (<span lang="fr">bien que, pour que, au cas où</span>), even as wrong answers.</p>
            <p class="warn-note" data-warn="moods">Select at least one mood.</p>` : ''}
            ${nd ? `<h3>Determiners</h3>
            <div class="checks" data-set="dets">
              ${N.KINDS.map(k => check(k.id, `<span lang="fr">${k.set}</span>${lvTag(GRAMMAR_LEVEL[k.id])}`, s.dets[k.id], k.label)).join('')}
            </div>
            <p class="group-note muted">With all of these off, nouns appear with <span lang="fr">le, la, l’</span> or <span lang="fr">les</span>, and only the noun is tested.</p>
            <h3>Nouns</h3>
            <div class="checks" data-set="nouns">
              ${check('plural', 'Plural nouns' + lvTag('A1'), s.nouns.plural, 'otherwise nouns are singular')}
            </div>` : ''}
            ${aa ? `<h3>Adjectives</h3>
            <div class="checks" data-set="adjs">
              ${check('agree', 'Agreement' + lvTag(GRAMMAR_LEVEL.agree), s.adjs.agree, 'feminine and plural forms: <span lang="fr">vert, verte, verts, vertes</span>')}
              ${check('place', 'Position' + lvTag(GRAMMAR_LEVEL.place), s.adjs.place, 'before or after the noun: <span lang="fr">une belle maison, une maison verte</span>')}
            </div>
            <p class="group-note muted">Position is asked in Drag and drop and Multiple choice. With Agreement off, adjectives stay masculine singular.</p>
            <h3>Adverbs</h3>
            <div class="checks" data-set="advs">
              ${check('ment', '<span lang="fr">-ment</span> adverbs' + lvTag(GRAMMAR_LEVEL.ment), s.advs.ment, '<span lang="fr">lentement, prudemment, vraiment</span>')}
              ${check('other', 'Other adverbs' + lvTag(GRAMMAR_LEVEL.other), s.advs.other, '<span lang="fr">bien, vite, souvent, toujours</span>')}
            </div>` : ''}
            ${vb || nd || aa || pr ? '' : `<h3>Subject Pronouns${lvTag('A1')}</h3>
            <div class="checks two" data-set="pronouns">
              <div>${left.map(p => check(p, `<span lang="fr">${p}</span>`, s.pronouns[p])).join('')}</div>
              <div>${right.map(p => check(p, `<span lang="fr">${p}</span>`, s.pronouns[p])).join('')}</div>
            </div>
            <p class="warn-note" data-warn="pronouns">Select at least one pronoun.</p>`}
            ${nd || aa || pr ? '' : `<h3>Tenses</h3>
            <div class="checks" data-set="tenses">
              ${V.TENSES.map(t => check(t.id, `<span lang="fr">${t.label}</span>${lvTag(GRAMMAR_LEVEL[t.id])}`, s.tenses[t.id])).join('')}
            </div>
            <p class="warn-note" data-warn="tenses">Select at least one tense.</p>`}
            ${vb || nd || aa || pr ? '' : `<h3>Other Verbs</h3>
            <div class="checks" data-set="otherVerbs">
              ${check('modal', 'Modal verbs' + lvTag('A2'), s.otherVerbs.modal, '<span lang="fr">pouvoir, vouloir, devoir, savoir, falloir</span> + infinitive')}
            </div>
            <h3>Other Pronouns</h3>
            <div class="checks" data-set="objPron">
              ${check('do', 'Direct object' + lvTag('A2'), s.objPron.do, '<span lang="fr">me, te, le, la, nous, vous, les</span>')}
              ${check('io', 'Indirect object' + lvTag('A2'), s.objPron.io, '<span lang="fr">me, te, lui, nous, vous, leur</span>')}
              ${check('refl', 'Reflexive' + lvTag('A1'), s.objPron.refl, '<span lang="fr">me, te, se, nous, vous</span>')}
              ${check('y', '<span lang="fr">y</span>' + lvTag('A2'), s.objPron.y, 'there, about it, in it…')}
              ${check('en', '<span lang="fr">en</span>' + lvTag('A2'), s.objPron.en, 'some, about it, from there…')}
            </div>
            <p class="group-note muted">With all of these off, questions use only the subject and the verb. Two pronouns together (<span lang="fr">je le lui donne</span>) are usually taught at B1.</p>
            <h3>Past Participle Agreement</h3>
            <div class="checks" data-set="agree">
              ${check('focus', 'Agreement practice' + lvTag('B1'), s.agree.focus, 'only compound-tense sentences where the past participle agrees: <span lang="fr">elle est partie, je l’ai prise, nous nous sommes levés</span>')}
            </div>
            <p class="group-note muted">In compound tenses, <span lang="fr">je, tu, nous</span> and <span lang="fr">vous</span> come with their gender (<span lang="fr">I (f.)</span>), so the agreement can be checked.</p>`}
            <h3>Study Content</h3>
            <div class="checks sources" data-set="sources">
              ${Object.entries(sourcesFor()).map(([id, o]) => `${id === 'lvA1' ? '<p class="src-sub">By CEFR level <span class="muted">· from FLELex</span></p>' : ''}
                <div class="source">
                  <div class="source-row">
                    ${check(id, o.label + (o.level ? lvTag(o.level) : ''), s.sources[id], o.sub)}
                    <button class="disclose" data-list="${id}" aria-label="Show ${o.label} list">${fmtNum(sourceCount(id))}<span class="chev">${ICON.chev}</span></button>
                  </div>
                </div>`).join('')}
            </div>
            <p class="warn-note" data-warn="sources">Select at least one kind of study content.</p>
          </section>

          <section class="group danger-zone">
            <h2>Delete Data</h2>
            <p class="muted">Removes your results and your Custom, Seen, Done and Incorrect Answers lists for <strong>${esc(MOD_NAME[mod])}</strong> only. The other modules keep their data, and your settings and the verb lists are kept.</p>
            <button class="btn danger" data-act="delete">Delete Data</button>
          </section>
          ${nd || aa || pr ? '' : CREDIT.lefff + CREDIT.wikt}
          ${nd ? CREDIT.nouns : ''}
          ${aa ? CREDIT.adjadv : ''}
          ${pr ? '<p class="foot muted credits">The sentences and the guide of this module were written for this app.</p>' : CREDIT.flelex}
        </div>
      </div>`);

    $('[data-act="close"]', node).onclick = () => go('quiz');
    const num = $('#num', node);
    $$('[data-step]', node).forEach(b => b.onclick = () => {
      s.num = Math.min(50, Math.max(1, s.num + +b.dataset.step)); num.textContent = s.num; saveSettings();
    });
    const warn = () => {
      const none = o => !Object.values(o).some(Boolean);
      (vb ? ['types', 'tenses', 'sources'] : dr ? ['types', 'forms', 'sources'].concat(DC.reg ? ['reg'] : [], DC.tenses ? ['tenses'] : []) : qs ? ['types', 'forms', 'reg', 'sources'] : cj ? ['types', 'forms', 'answerForms', 'moods', 'sources'] : pr ? ['types', 'forms', 'sources'] : nd || aa ? ['types', 'forms', 'answerForms', 'sources'] : ['types', 'forms', 'answerForms', 'pronouns', 'tenses', 'sources']).forEach(k => $(`[data-warn="${k}"]`, node).classList.toggle('show', none(s[k])));
    };
    $$('[data-set]', node).forEach(set => {
      const key = set.dataset.set;
      $$('input[type=checkbox]', set).forEach(inp => inp.onchange = () => { s[key][inp.dataset.id] = inp.checked; saveSettings(); warn(); });
    });
    warn();
    $$('[data-list]', node).forEach(b => b.onclick = () => { listKey = b.dataset.list; listSearch = ''; listFrom = 'settings'; go('list'); });
    $('[data-act="delete"]', node).onclick = confirmDelete;
    if (settingsScroll) { const y = settingsScroll; settingsScroll = 0; requestAnimationFrame(() => window.scrollTo(0, y)); }
    return node;
  }

  /* ---------------- Modal ---------------- */
  function modal({ title, body, cancel = 'Cancel', confirm, danger = false, onConfirm }) {
    const m = el(`
      <div class="modal-back" role="presentation">
        <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="dlg-t" aria-describedby="dlg-d">
          <h3 id="dlg-t">${esc(title)}</h3>
          <p id="dlg-d">${esc(body)}</p>
          <div class="row">
            <button class="btn" data-act="cancel">${esc(cancel)}</button>
            <button class="btn ${danger ? 'danger solid' : 'primary'}" data-act="confirm">${esc(confirm)}</button>
          </div>
        </div>
      </div>`);
    document.body.appendChild(m);
    requestAnimationFrame(() => m.classList.add('show'));
    const close = () => { m.classList.remove('show'); setTimeout(() => m.remove(), 200); };
    $('[data-act="cancel"]', m).onclick = close;
    m.addEventListener('click', e => { if (e.target === m) close(); });
    $('[data-act="confirm"]', m).onclick = () => { close(); onConfirm(); };
    $('[data-act="cancel"]', m).focus();
  }

  function confirmDelete() {
    modal({
      title: 'Delete Data', danger: true, confirm: 'Delete Data',
      body: 'Are you sure you want to delete your data? This includes all of your results and custom lists. This data cannot be recovered.',
      onConfirm: () => {
        data = EMPTY_DATA(); saveData();
        if (quiz) quiz.sig = ''; // rebuild unanswered questions on return
        render(); toast('Your data has been deleted.');
      },
    });
  }

  /* ---------------- Backup ---------------- */
  /* A small .zip writer and reader (files stored uncompressed; the reader also opens compressed zips) */
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], central = [];
    let off = 0;
    const d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)), dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate());
    files.forEach(f => {
      const name = enc.encode(f.name), body = enc.encode(f.text), crc = crc32(body);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, dt, true); h.setUint16(12, dd, true); h.setUint32(14, crc, true); h.setUint32(18, body.length, true); h.setUint32(22, body.length, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, dt, true); c.setUint16(14, dd, true); c.setUint32(16, crc, true); c.setUint32(20, body.length, true); c.setUint32(24, body.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      parts.push(new Uint8Array(h.buffer), name, body); central.push(new Uint8Array(c.buffer), name);
      off += 30 + name.length + body.length;
    });
    const csize = central.reduce((a, x) => a + x.length, 0);
    const e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csize, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(e.buffer)]), { type: 'application/zip' });
  }
  async function readZip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), dec = new TextDecoder();
    let e = -1;
    for (let i = buf.byteLength - 22; i >= Math.max(0, buf.byteLength - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('not a zip');
    const n = dv.getUint16(e + 10, true);
    let p = dv.getUint32(e + 16, true);
    const out = [];
    for (let k = 0; k < n; k++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
      const nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), loc = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
      p += 46 + nlen + xlen + clen;
      const start = loc + 30 + dv.getUint16(loc + 26, true) + dv.getUint16(loc + 28, true);
      const raw = u8.subarray(start, start + csize);
      if (!/\.json$/i.test(name) || /(^|\/)(__MACOSX|\._)/.test(name)) continue;
      let bytes;
      if (method === 0) bytes = raw;
      else if (method === 8 && typeof DecompressionStream !== 'undefined') bytes = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
      else continue;
      out.push({ name, text: dec.decode(bytes) });
    }
    return out;
  }

  // Backup: one .zip with a file for each module
  const MOD_FILE = { vp: 'verbs-and-pronouns.json', vb: 'verbs.json', nd: 'nouns-and-determiners.json', aa: 'adjectives-and-adverbs.json', pr: 'prepositions.json', cj: 'conjunctions.json', qs: 'questions.json', ng: 'negation.json', rl: 'relative-pronouns.json', cp: 'comparisons.json' };
  async function saveBackup() {
    const now = new Date();
    const files = MODS.map(m => {
      const st = m === mod ? settings : settingsFor(m, load(KEYS[m].s, null));
      const dt = m === mod ? data : dataFor(load(KEYS[m].d, {}));
      return { name: MOD_FILE[m], text: JSON.stringify({ app: 'apprenez-le-francais', version: 2, module: m, moduleName: MOD_NAME[m], exportedAt: now.toISOString(), settings: st, data: dt }) };
    });
    // lesson progress goes in a file of its own
    files.push({ name: 'lessons.json', text: JSON.stringify({ app: 'apprenez-le-francais', version: 2, kind: 'lessons', exportedAt: now.toISOString(), lessons: LS }) });
    files.push({ name: 'README.txt', text: 'Apprenons le français ! backup, ' + now.toISOString().slice(0, 10) + '.\nOne file per module. Restore the whole .zip, or one module’s .json file, from Settings → Restore Backup.\n' });
    const blob = makeZip(files);
    const name = `apprenons-backup-${now.toISOString().slice(0, 10)}.zip`;
    const markSaved = () => { try { localStorage.setItem('apprenez.lastBackup', String(Date.now())); } catch (e) { /* ignore */ } render(); };
    let file = null;
    try { file = new File([blob], name, { type: 'application/zip' }); } catch (e) { /* old browser */ }
    // iPhone: the share sheet offers "Save to Files"
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'Apprenons le français ! backup' }); markSaved(); toast('Backup saved.'); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
      const url = URL.createObjectURL(blob);
      const a = el(`<a href="${url}" download="${name}"></a>`);
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      markSaved(); toast('Backup downloaded.');
    } catch (e) { toast('This browser could not save the file.'); }
  }

  async function readBackup(file) {
    let payloads = [];
    try {
      const buf = await file.arrayBuffer();
      const u8 = new Uint8Array(buf);
      const texts = u8[0] === 0x50 && u8[1] === 0x4B ? (await readZip(buf)).map(f => f.text) : [new TextDecoder().decode(u8)];
      texts.forEach(t => { try { payloads.push(JSON.parse(t)); } catch (e) { /* not JSON */ } });
    } catch (e) { payloads = []; }
    const lessonsBk = payloads.find(b => b && b.app === 'apprenez-le-francais' && b.kind === 'lessons' && b.lessons && typeof b.lessons.done === 'object');
    payloads = payloads.filter(b => b && b.app === 'apprenez-le-francais' && b.data && typeof b.data.forms === 'object')
      .map(b => Object.assign(b, { module: KEYS[b.module] ? b.module : 'vp' })); // backups from before the Verbs module are Verbs & Pronouns
    if (!payloads.length && !lessonsBk) { toast('That file isn’t an Apprenons backup.'); return; }
    const first = payloads[0] || lessonsBk;
    const when = first.exportedAt ? fmtDate(Date.parse(first.exportedAt)) : 'an unknown date';
    const nDone = lessonsBk ? Object.keys(lessonsBk.lessons.done).length : 0;
    const list = payloads.map(b => { const n = Object.keys(b.data.forms).length; return `${MOD_NAME[b.module]} (${fmtNum(n)} ${n === 1 ? 'form' : 'forms'} studied)`; })
      .concat(lessonsBk ? [`Lessons (${nDone} ${nDone === 1 ? 'lesson' : 'lessons'} done)`] : []).join(', ');
    modal({
      title: 'Restore Backup', confirm: 'Restore',
      body: `Restore the backup from ${when}: ${list}? It replaces the progress, lists and settings of ${payloads.length + (lessonsBk ? 1 : 0) > 1 ? 'those parts of the app' : 'that part of the app'}.`,
      onConfirm: () => {
        payloads.forEach(b => { save(KEYS[b.module].s, settingsFor(b.module, b.settings || null)); save(KEYS[b.module].d, dataFor(b.data)); });
        if (lessonsBk) { Object.assign(LS, { done: {}, last: null, score: {}, open: {} }, lessonsBk.lessons); LS.added = Object.assign({ nd: [], aa: [], v: [] }, LS.added); saveLS(); }
        settings = settingsFor(mod, load(KEYS[mod].s, null)); data = dataFor(load(KEYS[mod].d, {}));
        if (quiz) quiz.sig = '';
        render(); toast('Backup restored.');
      },
    });
  }

  /* ---------------- Verb list pages ---------------- */
  let listKey = 'common', listSearch = '', settingsScroll = 0, listFrom = 'settings';
  let listRestore = null, listShown = 0, verbId = null;
  const CHUNK = 80;

  function listItems() {
    const q = fold(listSearch);
    const textMatch = (...xs) => !q || xs.some(x => fold(x).includes(q));
    // a list item also shows when what was typed starts one of its forms (mangeons → manger, chevaux → cheval)
    const match = function (...xs) {
      if (textMatch(...xs)) return true;
      const it = this, k = it && (it.verb ? ['v', it.verb] : it.noun ? ['n', it.noun] : it.aa ? ['a', it.aa] : it.qs ? ['q', it.qs] : null);
      const h = k && formHit(k[0], k[1], q);
      if (h) { it.sub = h + ' · ' + it.sub; return true; }
      return false;
    };
    if (isDrill(mod)) {
      const D = DRILL[mod];
      const item = id => { const x = D.BY_ID[id]; return x && { key: id, dr: id, title: x.w, sub: `${x.en} · ${D.GROUP[x.group].label}`, fr: true, star: isCustom(id), match: x.w }; };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => { const f = data.forms[k], pk = D.parseKey(k);
          return { key: k, dr: pk.id, title: f.answer || pk.id, fr: true, sub: `${pk.id} · ${(D.GROUP[pk.g] || {}).label || ''}` + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`), right: listKey === 'review' ? dots(f.streak) : '', match: (f.answer || '') + ' ' + pk.id }; });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, dr: m.v, title: m.full, fr: true, sub: m.en, match: m.full }; });
      } else if (listKey === 'custom') it = data.custom.map(item).filter(Boolean);
      else it = groupIds(listKey).map(item).filter(Boolean);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    if (mod === 'qs') {
      const item = id => { const x = QS.BY_ID[id]; return x && { key: id, qs: id, title: x.w, sub: `${x.en} · ${QS.GROUP[x.group].label}`, fr: true, star: isCustom(id), match: x.w }; };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => { const f = data.forms[k], pk = QS.parseKey(k);
          return { key: k, qs: pk.id === 'yn' ? null : pk.id, title: f.answer || pk.id, fr: true, sub: QS.keyLabel(pk.id, pk.r) + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`), right: listKey === 'review' ? dots(f.streak) : '', match: (f.answer || '') + ' ' + pk.id }; });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, qs: m.v === 'yn' ? null : m.v, title: m.full, fr: true, sub: m.en, match: m.full }; });
      } else if (listKey === 'custom') it = data.custom.map(item).filter(Boolean);
      else it = groupIds(listKey).map(item).filter(Boolean);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    if (mod === 'cj') {
      const item = id => { const x = CJ.BY_ID[id]; return x && { key: id, cj: id, title: x.w, sub: `${x.en} · ${x.kind === 'p' ? 'preposition' : 'conjunction'}`, fr: true, star: isCustom(id), match: x.w }; };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => { const f = data.forms[k], pk = CJ.parseKey(k);
          return { key: k, cj: pk.id, title: pk.id, fr: true, sub: CJ.keyLabel(pk.m) + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`), right: listKey === 'review' ? dots(f.streak) : '', match: pk.id }; });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, cj: m.v, title: m.full, fr: true, sub: m.en, match: m.full }; });
      } else if (listKey === 'custom') it = data.custom.map(item).filter(Boolean);
      else it = groupIds(listKey).map(item).filter(Boolean);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    if (mod === 'pr') {
      const G = (window.GUIDE && window.GUIDE.preps) || [];
      const guideItem = gid => { const it = G.flatMap(g => g.items).find(x => x.id === gid); return it && { key: 'g:' + gid, guide: gid, title: it.title, sub: it.list, fr: false, match: it.list }; };
      const item = id => { if (id.startsWith('g:')) return guideItem(id.slice(2)); const x = P.BY_ID[id]; return x && { key: id, pr: id, title: x.w, sub: x.en, fr: true, star: isCustom(id), match: x.w }; };
      const useTitle = u => { const it = G.flatMap(g => g.items).find(x => x.id === u); return it ? it.title : P.topicOf(u); };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => { const f = data.forms[k], pk = P.parseKey(k);
          return { key: k, guide: pk.use, title: pk.ans, fr: true, sub: useTitle(pk.use) + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`), right: listKey === 'review' ? dots(f.streak) : '', match: pk.ans }; });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, guide: m.v, title: m.full, fr: true, sub: m.en, match: m.full }; });
      } else if (listKey === 'custom') it = data.custom.map(item).filter(Boolean);
      else it = groupIds(listKey).map(item).filter(Boolean);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    if (mod === 'aa') {
      const wordItem = id => { const x = A.BY_ID[id]; return x && { key: id, aa: id, title: x.w, sub: `${x.en} · ${x.t === 'a' ? 'adjective' : 'adverb'}`, fr: true, star: isCustom(id), match: x.w }; };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => {
          const f = data.forms[k], p = A.parseKey(k), x = A.BY_ID[p.id];
          return { key: k, aa: p.id, title: A.wordOf(x, p.f), fr: true,
            sub: `${x.w} · ${A.FORM_LABEL[p.f]}` + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`),
            right: listKey === 'review' ? dots(f.streak) : '', match: x.w };
        });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, aa: m.v, title: m.full, fr: true, sub: [m.en, (AA_LABEL[m.lk] || [''])[0]].filter(Boolean).join(' · '), match: m.v }; });
      } else if (listKey === 'custom') it = data.custom.map(wordItem).filter(Boolean);
      else it = groupIds(listKey).map(wordItem);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    if (mod === 'nd') {
      const withArt = n => N.join(N.determiner('def', n, n.pluralOnly ? 'p' : 's'), n.pluralOnly ? n.w : n.w);
      const nounItem = id => { const n = N.BY_ID[id]; return n && { key: id, noun: id, title: withArt(n), sub: n.en + (n.pluralOnly ? ' (plural)' : ''), fr: true, star: isCustom(id), match: n.w }; };
      let it;
      if (listKey === 'review' || listKey === 'learned') {
        const keys = listKey === 'review'
          ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
          : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
        it = keys.map(k => {
          const f = data.forms[k], p = N.parseKey(k), n = N.BY_ID[p.id];
          return { key: k, noun: p.id, title: N.join(N.determiner('def', n, p.v), N.wordOf(n, p.v)), fr: true,
            sub: `${N.nounEnglish(n, p.v)} · ${N.VARIANT_LABEL[p.v]}` + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`),
            right: listKey === 'review' ? dots(f.streak) : '', match: n.w };
        });
      } else if (listKey === 'incorrect') {
        it = missedKeys().map(k => { const m = data.missed[k]; return { key: k, noun: m.v, title: m.full, fr: true, sub: `${m.en} · ${(N.KIND[m.kind] || {}).label || ''}`, match: m.v }; });
      } else if (listKey === 'custom') it = data.custom.map(nounItem).filter(Boolean);
      else it = groupIds(listKey).map(nounItem);
      return it.filter(x => match.call(x, x.title, x.sub, x.match));
    }
    const verbItem = id => {
      const v = V.BY_ID[id];
      return v && { key: id, verb: id, title: id, sub: V.englishGloss(v), fr: true, star: isCustom(id) };
    };
    let items;
    if (listKey === 'review' || listKey === 'learned') {
      const keys = listKey === 'review'
        ? reviewKeys().sort((a, b) => (data.forms[b].last || 0) - (data.forms[a].last || 0))
        : learnedKeys().sort((a, b) => data.forms[b].learnedAt - data.forms[a].learnedAt);
      items = keys.map(k => {
        const f = data.forms[k], p = V.parseKey(k);
        return {
          key: k, verb: p.id, title: V.formLabel(k), fr: true,
          sub: `${p.id} · ${V.TENSE_LABEL[p.tense] || p.tense}` + (listKey === 'review' ? ` · ${typeName(f.type)}` : ` · done ${fmtDate(f.learnedAt)}`),
          right: listKey === 'review' ? dots(f.streak) : '', match: p.id,
        };
      });
    } else if (mod === 'vb' && (listKey === 'custom' || listKey === 'incorrect')) {
      // Verbs module: whole tenses ("prendre · passé composé")
      const keys = listKey === 'custom' ? data.custom.slice().reverse() : missedKeys();
      items = keys.map(k => {
        const [id, t] = listKey === 'custom' ? k.split('|') : [data.missed[k].v, data.missed[k].t];
        const v = V.BY_ID[id];
        return v && { key: k, verb: id, title: id, fr: true, sub: `${V.TENSE_LABEL[t] || t} · ${V.englishGloss(v)}`, match: id };
      }).filter(Boolean);
    } else if (listKey === 'incorrect') {
      items = missedKeys().map(k => {
        const m = data.missed[k];
        return { key: k, verb: m.v, title: cap(m.full), fr: true, sub: `${m.en} · ${V.TENSE_LABEL[m.t] || m.t}`, match: m.v };
      });
    } else if (listKey === 'custom') {
      items = data.custom.map(verbItem).filter(Boolean);
    } else {
      items = groupIds(listKey).map(verbItem);
    }
    return items.filter(it => match.call(it, it.title, it.sub, it.match));
  }

  function viewList() {
    const src = sourcesFor()[listKey];
    const canRemove = listKey === 'custom'; // only Custom lets you remove verbs
    const actionLabel = 'Remove';
    let items = listItems();
    const total = items.length;
    const node = el(`
      <div class="screen page list-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${listFrom === 'progress' ? 'Progress' : 'Settings'}">${ICON.back}<span>${listFrom === 'progress' ? 'Progress' : 'Settings'}</span></button>
          <div class="bar-title">${esc(src.label)}</div>
          <div class="bar-right">${canRemove ? '<button class="text-btn" data-act="edit">Edit</button>' : ''}</div>
        </header>
        <div class="list-tools">
          <label class="search"><span class="sr">Search</span>
            <input type="search" placeholder="Search ${esc(src.label)}" value="${esc(listSearch)}" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false">
          </label>
          <p class="list-count muted"><span data-count>${fmtNum(total)}</span> <span data-noun>${noun(total)}</span>${total && canRemove ? ' · swipe left to remove' : ''}</p>
        </div>
        <ul class="swipe-list" role="list"></ul>
        <div class="sentinel"></div>
        <p class="empty list-empty">${listSearch ? 'No matches.' : emptyText(listKey)}</p>
      </div>`);
    const ul = $('.swipe-list', node), sentinel = $('.sentinel', node), emptyP = $('.list-empty', node), countEl = $('[data-count]', node);
    emptyP.hidden = total > 0;
    let shown = 0;
    const renderMore = () => {
      const frag = document.createDocumentFragment();
      items.slice(shown, shown + CHUNK).forEach(it => frag.appendChild(row(it)));
      shown = Math.min(items.length, shown + CHUNK);
      listShown = shown;
      ul.appendChild(frag);
    };
    const row = it => {
      const li = el(`
        <li class="sw">
          ${canRemove ? `<button class="sw-act" tabindex="-1">${actionLabel}</button>` : ''}
          <div class="sw-main">
            <div class="sw-text"><span class="f" ${it.fr ? 'lang="fr"' : ''}>${esc(it.title)}${it.star ? `<span class="chip-star">${ICON.star}</span>` : ''}</span><span class="meta">${esc(it.sub)}</span></div>
            ${it.right || ''}<span class="row-chev">${ICON.chev}</span>
            ${canRemove ? `<button class="sw-inline" aria-label="${actionLabel} ${esc(it.title)}">${actionLabel}</button>` : ''}
          </div>
        </li>`);
      li._item = it;
      if (canRemove) {
        attachSwipe(li, () => act(li));
        $('.sw-act', li).onclick = () => act(li);
        $('.sw-inline', li).onclick = e => { e.stopPropagation(); act(li); };
      } else li.classList.add('fixed');
      $('.sw-main', li).addEventListener('click', e => {
        if (e.target.closest('.sw-inline') || li.classList.contains('open')) return;
        if (it.noun) { if (N.BY_ID[it.noun]) { nounId = it.noun; nounFrom = 'list'; go('noun'); } return; }
        if (it.aa) { if (A.BY_ID[it.aa]) openAA(it.aa, 'list'); return; }
        if (it.pr) { openPR(it.pr, 'list'); return; }
        if (it.cj) { openCJ(it.cj, 'list'); return; }
        if (mod === 'qs') { if (it.qs) openQS(it.qs, 'list'); return; }
        if (isDrill(mod)) { if (it.dr) openDR(it.dr, 'list'); return; }
        if (it.guide) { openGuide(it.guide); return; }
        if (!V.BY_ID[it.verb]) return;
        verbId = it.verb; verbFrom = 'list'; go('verb');
      });
      return li;
    };
    function act(li) {
      const it = li._item;
      const undo = perform(it.key);
      items = items.filter(x => x !== it); shown--;
      countEl.textContent = fmtNum(items.length); $('[data-noun]', node).textContent = noun(items.length);
      li.style.height = li.offsetHeight + 'px';
      li.classList.add('removing');
      requestAnimationFrame(() => { li.style.height = '0px'; });
      setTimeout(() => { li.remove(); emptyP.hidden = items.length > 0; }, 260);
      toastUndo(undoMessage(it), () => { undo(); render(); });
    }
    renderMore();
    if (listRestore) {
      const r = listRestore; listRestore = null;
      while (shown < Math.min(items.length, r.shown)) renderMore();
      requestAnimationFrame(() => window.scrollTo(0, r.y));
    }
    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(es => { if (es[0].isIntersecting && shown < items.length) renderMore(); }, { rootMargin: '600px' });
      io.observe(sentinel);
    } else { while (shown < items.length) renderMore(); }

    $('[data-act="back"]', node).onclick = () => go(listFrom);
    const editBtn = $('[data-act="edit"]', node);
    if (editBtn) editBtn.onclick = () => { const on = ul.classList.toggle('editing'); editBtn.textContent = on ? 'Done' : 'Edit'; closeOpenRow(); };
    const search = $('input[type=search]', node);
    let t;
    search.oninput = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        listSearch = search.value; items = listItems(); shown = 0; ul.innerHTML = '';
        countEl.textContent = fmtNum(items.length); $('[data-noun]', node).textContent = noun(items.length); emptyP.textContent = listSearch ? 'No matches.' : emptyText(listKey);
        emptyP.hidden = items.length > 0; renderMore();
      }, 120);
    };
    return node;
  }

  const noun = n => (mod === 'nd' ? (listKey === 'incorrect' ? (n === 1 ? 'phrase' : 'phrases') : listKey === 'review' || listKey === 'learned' ? (n === 1 ? 'form' : 'forms') : (n === 1 ? 'noun' : 'nouns')) : mod === 'vb' && (listKey === 'custom' || listKey === 'incorrect') ? (n === 1 ? 'verb tense' : 'verb tenses') : listKey === 'incorrect' ? (n === 1 ? 'phrase' : 'phrases') : listKey === 'review' || listKey === 'learned' ? (n === 1 ? 'form' : 'forms') : (n === 1 ? 'verb' : 'verbs'));
  /* ---------------- Verb page ---------------- */
  const GROUP_NAME = { 1: 'first group', 2: 'second group', 3: 'third group' };
  const AUX_NAME = { a: 'avoir', e: 'être', E: 'être or avoir' };
  function viewVerb() {
    const v = V.BY_ID[verbId];
    const backLabel = verbFrom === 'quiz' ? 'Quiz' : verbFrom === 'dict' ? 'Dictionary' : verbFrom === 'lesson' ? 'Lesson' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const slotLabel = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];
    const dotFor = (tense, slot) => {
      const f = data.forms[V.formKey(v.id, tense, slot)];
      if (!f) return '';
      return f.learnedAt ? '<i class="ldot" title="Done"></i>' : '<i class="rdot" title="Seen"></i>';
    };
    const impCell = slot => {
      const p = V.verbPart(v, 'imperatif', V.SLOT_PRONOUN[slot]);
      const label = `(${V.SLOT_PRONOUN[slot]})`;
      if (!p) return `<div class="vf missing"><span class="pr">${label}</span> —</div>`;
      const refl = v.refl ? '-' + { 1: 'toi', 3: 'nous', 4: 'vous' }[slot] : '';
      return `<div class="vf say" data-say="${esc(p.canon + refl)}"><span class="pr">${label}</span> <span class="fv">${esc(p.canon + refl)}</span>${dotFor('imperatif', slot)}</div>`;
    };
    const cell = (tense, slot) => {
      const pr = V.SLOT_PRONOUN[slot];
      const p = V.verbPart(v, tense, pr);
      if (!p) return `<div class="vf missing"><span class="pr">${slotLabel[slot]}</span> —</div>`;
      const a = V.assemble(pr, v, p.canon, tense);
      // split "j'ai" / "il se lève" into pronoun part and verb part
      let pron = a.prefix, rest = p.canon;
      if (slot === 2 && !v.impersonal) pron = pron.replace(/^il/, 'il/elle/on');
      if (slot === 5) pron = pron.replace(/^ils/, 'ils/elles');
      const alt = !['pc', 'pqp', 'fa', 'cp'].includes(tense) && p.alts.length > 1 ? `<span class="alt"> or ${esc(p.alts.slice(1).join(', '))}</span>` : '';
      const sep = pron.endsWith("'") ? '' : ' ';
      return `<div class="vf say" data-say="${esc(a.prefix + sep + rest)}"><span class="pr">${esc(pron)}</span>${sep}<span class="fv">${esc(rest)}</span>${alt}${dotFor(tense, slot)}</div>`;
    };
    const node = el(`
      <div class="screen page verb-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right">${mod === 'vb' || mod === 'aa' || mod === 'nd' ? '' : `<button class="icon star" data-act="star">${ICON.star}</button>`}<button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(v.id), v.id)}${spkBtn(v.id)}</h1>
          ${tapHint('form')}
          <p class="verb-sub">${hasDefs(v) ? `<a href="#" class="def-link" data-act="meanings">${esc(V.englishGloss(v))}</a>` : esc(V.englishGloss(v))} · ${GROUP_NAME[v.group]} · ${AUX_NAME[v.aux]}${lvTag(verbLevel(v))}</p>
          <p class="verb-legend"><span><i class="ldot"></i>form in Done</span><span><i class="rdot"></i>form in Seen</span></p>
          ${V.TENSES.map(t => `
            <section class="vt">
              <h2 lang="fr" style="color:${TENSE_COLOR[t.id]}">${esc(t.label)}</h2>
              <div class="q-rule"></div>
              <div class="vgrid" lang="fr">${t.id === 'imperatif' ? [1, 3, 4].map(impCell).join('') : [0, 3, 1, 4, 2, 5].map(s => cell(t.id, s)).join('')}</div>
            </section>`).join('')}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => go(verbFrom);
    $('[data-act="guide"]', node).onclick = () => openGuide();
    const ml = $('[data-act="meanings"]', node);
    if (ml) ml.onclick = e => { e.preventDefault(); verbScroll = window.scrollY; go('meanings'); };
    const star = $('[data-act="star"]', node);
    if (star) {
    const setStar = () => {
      const on = isCustom(v.id);
      star.classList.toggle('on', on); star.setAttribute('aria-pressed', on);
      star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list');
    };
    setStar();
    star.onclick = () => { const on = toggleCustom(v.id); setStar(); toast(on ? `${v.id} added to Custom` : `${v.id} removed from Custom`); };
    }
    return node;
  }

  /* ---------------- Meanings (Wiktionary) ---------------- */
  // definitions.js is large, so it loads in the background after the app starts
  let verbFrom = 'list', verbScroll = 0, defsState = window.DEFS ? 'ready' : 'idle';
  function loadDefs() {
    if (defsState !== 'idle') return;
    defsState = 'loading';
    const sc = document.createElement('script');
    sc.src = 'definitions.js';
    sc.onload = () => { defsState = window.DEFS ? 'ready' : 'failed'; if (view === 'meanings') render(); };
    sc.onerror = () => { defsState = 'failed'; if (view === 'meanings') render(); };
    document.head.appendChild(sc);
  }
  const defsOf = v => (window.DEFS && window.DEFS[v.id]) || null;
  // until the file has loaded, assume there are meanings (all but one verb has some)
  const hasDefs = v => (defsState === 'ready' ? !!defsOf(v) : defsState !== 'failed');
  function viewMeanings() {
    const v = V.BY_ID[verbId];
    loadDefs();
    const defs = defsOf(v) || [];
    const from = (window.DEFS_FROM && window.DEFS_FROM[v.id]) || null;
    const word = from || v.inf;
    const wikt = 'https://en.wiktionary.org/wiki/' + encodeURIComponent(word) + '#French';
    let body;
    if (defsState === 'loading' || defsState === 'idle') body = '<p class="muted">Loading meanings…</p>';
    else if (defsState === 'failed') body = '<p class="muted">The meanings file (definitions.js) couldn’t be loaded. Open the app once while online, or check that the file is on your site.</p>';
    else if (!defs.length) body = '<p class="muted">Wiktionary has no meanings listed for this verb yet.</p>';
    else body = `
          ${from ? `<p class="def-note muted">Wiktionary lists no separate meanings for <span lang="fr">${esc(v.id)}</span>, so these are the meanings of <span lang="fr">${esc(from)}</span>.</p>` : ''}
          <ol class="senses">
            ${defs.map(([gloss, tags, ex], i) => `
              <li class="sense">
                <div class="s-head"><span class="s-num">${i + 1}</span><span class="s-gloss">${esc(gloss)}</span></div>
                ${tags.length ? `<div class="s-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
                ${ex.length ? `<ul class="gd-ex">${ex.map(([fr, en]) => `<li><span class="fr say" lang="fr" data-say="${esc(fr)}">${esc(fr)}</span>${en ? `<span class="en">${esc(en)}</span>` : ''}</li>`).join('')}</ul>` : ''}
              </li>`).join('')}
          </ol>
          <p class="foot muted credits">Meanings and examples from the <a href="${wikt}" target="_blank" rel="noopener">Wiktionary entry for <span lang="fr">${esc(word)}</span></a>, by Wiktionary contributors, used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0 licence</a>. Reformatted for this app.</p>`;
    const node = el(`
      <div class="screen page meanings-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(v.id)}">${ICON.back}<span lang="fr">${esc(v.id)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(v.id), v.id)}${spkBtn(v.id)}</h1>
          ${defs.length ? tapHint('example') : ''}
          <p class="verb-sub">Meanings${defsState === 'ready' ? ` · ${defs.length} ${defs.length === 1 ? 'sense' : 'senses'}` : ''}</p>
          ${body}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { const y = verbScroll; go('verb'); requestAnimationFrame(() => window.scrollTo(0, y)); };
    return node;
  }

  /* ---------------- Noun pages ---------------- */
  let nounId = null, nounFrom = 'list', nounScroll = 0, ndefsState = window.NDEFS ? 'ready' : 'idle';
  function loadNDefs() {
    if (ndefsState !== 'idle') return;
    ndefsState = 'loading';
    const sc = document.createElement('script');
    sc.src = 'noun-defs.js';
    sc.onload = () => { ndefsState = window.NDEFS ? 'ready' : 'failed'; if (view === 'nmeanings') render(); };
    sc.onerror = () => { ndefsState = 'failed'; if (view === 'nmeanings') render(); };
    document.head.appendChild(sc);
  }
  const ndefsOf = n => (window.NDEFS && window.NDEFS[n.id]) || null;
  const GENDER_NAME = { m: 'masculine', f: 'feminine' };
  function viewNoun() {
    const n = N.BY_ID[nounId];
    loadNDefs();
    const backLabel = nounFrom === 'quiz' ? 'Quiz' : nounFrom === 'dict' ? 'Dictionary' : nounFrom === 'lesson' ? 'Lesson' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const dot = v => { const f = data.forms[N.formKey(n.id, v)]; return !f ? '' : f.learnedAt ? '<i class="ldot" title="Done"></i>' : '<i class="rdot" title="Seen"></i>'; };
    const cellFor = v => {
      const w = N.wordOf(n, v), alts = N.altsOf(n, v);
      const d = N.join(N.determiner('def', n, v), w), i = N.join(N.determiner('ind', n, v), w);
      return `<td lang="fr">${sayIt(esc(d), d)}${dot(v)}${alts.length > 1 ? `<span class="alt"> or ${esc(alts.slice(1).join(', '))}</span>` : ''}<small>${sayIt(esc(i), i)}</small></td>`;
    };
    const rows = [];
    const g0 = GENDER_NAME[n.g];
    if (n.pluralOnly) rows.push(`<tr><td class="g">${g0}</td><td class="na">—</td>${cellFor('p')}</tr>`);
    else {
      rows.push(`<tr><td class="g">${g0}</td>${cellFor('s')}${cellFor('p')}</tr>`);
      if (n.fem) rows.push(`<tr><td class="g">feminine</td>${cellFor('fs')}${cellFor('fp')}</tr>`);
    }
    // short notes that apply to this noun
    const notes = [];
    const el1 = N.elides(n, n.w);
    if (n.h) notes.push(`Starts with an aspirated <i>h</i>, so there’s no <i>l’</i>: <b lang="fr">${esc(N.join(N.determiner('def', n, 's'), n.w))}</b>, <b lang="fr">${esc(N.join(N.determiner('dem', n, 's'), n.w))}</b>.`);
    else if (el1 && !n.pluralOnly) {
      const ex = [N.join(N.determiner('def', n, 's'), n.w), N.join(N.determiner('dem', n, 's'), n.w)];
      if (n.g === 'f' || n.fem) ex.push(N.join(N.determiner('pos', n, n.g === 'f' ? 's' : 'fs', 'je'), n.g === 'f' ? n.w : n.fem) + (n.g === 'f' || n.fem ? '' : ''));
      notes.push(`Starts with a vowel sound, so: ${ex.map(x => `<b lang="fr">${esc(x)}</b>`).join(', ')}${n.g === 'f' || n.fem ? ' (not <i>ma</i>)' : ''}.`);
    }
    if (!n.pluralOnly && !n.nopl) {
      const reg = n.pl[0] === n.w + 's' || (/[sxz]$/.test(n.w) && n.pl[0] === n.w);
      if (!reg) notes.push(`Irregular plural: <b lang="fr">${esc(n.w)}</b> → <b lang="fr">${esc(n.pl.join(' or '))}</b>.`);
      else if (/[sxz]$/.test(n.w)) notes.push(`Ends in <i>-${esc(n.w.slice(-1))}</i>, so the plural doesn’t change: <b lang="fr">les ${esc(n.w)}</b>.`);
    }
    if (n.person) notes.push(n.fem === n.w
      ? `The same word for a man or a woman: only the determiner changes, <b lang="fr">${esc(N.join(N.determiner('ind', n, 's'), n.w))}</b> / <b lang="fr">${esc(N.join(N.determiner('ind', n, 'fs'), n.w))}</b>.`
      : `For people, the gender follows the person: <b lang="fr">${esc(N.join(N.determiner('ind', n, 's'), n.w))}</b> for a man, <b lang="fr">${esc(N.join(N.determiner('ind', n, 'fs'), n.fem))}</b> for a woman.`);
    if (n.mass) notes.push(`Often used for “some”: <b lang="fr">${esc(N.join(N.determiner('part', n, 's'), n.w))}</b>.`);
    if (n.pluralOnly) notes.push(`Used only in the plural: <b lang="fr">les ${esc(n.w)}</b>.`);
    const groupName = { common: 'Common Nouns', g1: 'Frequent Nouns', g2: 'Less Common Nouns' }[n.group];
    const hasLink = ndefsState !== 'failed';
    const node = el(`
      <div class="screen page verb-page noun-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right">${mod === 'nd' ? `<button class="icon star" data-act="star">${ICON.star}</button>` : ''}<button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(n.w), n.w)}${spkBtn(n.w)}</h1>
          ${tapHint('form')}
          <p class="verb-sub">${hasLink ? `<a href="#" class="def-link" data-act="meanings">${esc(n.en)}</a>` : esc(n.en)} · ${n.pluralOnly ? g0 + ' plural' : n.fem && n.fem !== n.w ? 'masculine and feminine' : n.person ? 'masculine or feminine' : g0} · ${groupName}, no. ${fmtNum(n.rank)}${lvTag(nounLevel(n))}</p>
          <p class="verb-legend"><span><i class="ldot"></i>form in Done</span><span><i class="rdot"></i>form in Seen</span></p>
          <table class="nf-table">
            <tr><th></th><th>Singular</th><th>Plural</th></tr>
            ${rows.join('')}
          </table>
          ${notes.map(x => `<p class="nnote">${x}</p>`).join('')}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => go(nounFrom);
    $('[data-act="guide"]', node).onclick = () => openGuide();
    const ml = $('[data-act="meanings"]', node);
    if (ml) ml.onclick = e => { e.preventDefault(); nounScroll = window.scrollY; go('nmeanings'); };
    const star = $('[data-act="star"]', node);
    if (star) {
      const setStar = () => { const on = isCustom(n.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
      setStar();
      star.onclick = () => { const on = toggleCustom(n.id); setStar(); toast(on ? `${n.w} added to Custom` : `${n.w} removed from Custom`); };
    }
    return node;
  }
  function viewNMeanings() {
    const n = N.BY_ID[nounId];
    loadNDefs();
    const defs = ndefsOf(n) || [];
    const wikt = 'https://en.wiktionary.org/wiki/' + encodeURIComponent(n.w) + '#French';
    let body;
    if (ndefsState === 'loading' || ndefsState === 'idle') body = '<p class="muted">Loading meanings…</p>';
    else if (ndefsState === 'failed') body = '<p class="muted">The meanings file (noun-defs.js) couldn’t be loaded. Open the app once while online, or check that the file is on your site.</p>';
    else body = `
          <ol class="senses">
            ${defs.map(([gloss, tags, ex], i) => `
              <li class="sense">
                <div class="s-head"><span class="s-num">${i + 1}</span><span class="s-gloss">${esc(gloss)}</span></div>
                ${tags.length ? `<div class="s-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
                ${ex.length ? `<ul class="gd-ex">${ex.map(([fr, en]) => `<li><span class="fr say" lang="fr" data-say="${esc(fr)}">${esc(fr)}</span>${en ? `<span class="en">${esc(en)}</span>` : ''}</li>`).join('')}</ul>` : ''}
              </li>`).join('')}
          </ol>
          <p class="foot muted credits">Meanings and examples from the <a href="${wikt}" target="_blank" rel="noopener">Wiktionary entry for <span lang="fr">${esc(n.w)}</span></a>, by Wiktionary contributors, used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0 licence</a>. Reformatted for this app.</p>`;
    const node = el(`
      <div class="screen page meanings-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(n.w)}">${ICON.back}<span lang="fr">${esc(n.w)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${(t => sayIt(esc(t), t) + spkBtn(t))(N.join(N.determiner('def', n, n.pluralOnly ? 'p' : 's'), n.w))}</h1>
          ${defs.length ? tapHint('example') : ''}
          <p class="verb-sub">Meanings${ndefsState === 'ready' ? ` · ${defs.length} ${defs.length === 1 ? 'sense' : 'senses'}` : ''}</p>
          ${body}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { const y = nounScroll; go('noun'); requestAnimationFrame(() => window.scrollTo(0, y)); };
    return node;
  }

  /* ---------------- Adjective and adverb pages ---------------- */
  let aaId = null, aaFrom = 'list', aaScroll = 0, adefsState = window.AADEFS ? 'ready' : 'idle';
  const aaExample = {};
  function loadADefs() {
    if (adefsState !== 'idle') return;
    adefsState = 'loading';
    const sc = document.createElement('script');
    sc.src = 'adjadv-defs.js';
    sc.onload = () => { adefsState = window.AADEFS ? 'ready' : 'failed'; if (view === 'aameanings') render(); };
    sc.onerror = () => { adefsState = 'failed'; if (view === 'aameanings') render(); };
    document.head.appendChild(sc);
  }
  function viewAWord() {
    const x = A.BY_ID[aaId];
    loadADefs();
    const backLabel = aaBack.length ? A.BY_ID[aaBack[aaBack.length - 1]].w : aaFrom === 'quiz' ? 'Quiz' : aaFrom === 'dict' ? 'Dictionary' : aaFrom === 'lesson' ? 'Lesson' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const dot = f => { const d = data.forms[A.formKey(x.id, f)]; return !d ? '' : d.learnedAt ? '<i class="ldot" title="Done"></i>' : '<i class="rdot" title="Seen"></i>'; };
    const sayW = (w, f) => `${sayIt(esc(w), w)}${f ? dot(f) : ''}`;
    const groupName = AA_SOURCES[x.group].label;
    const isA = x.t === 'a';
    const sections = [];
    const linkWord = (id, text) => `<a href="#" class="lk lk-a" data-aa="${esc(id)}" lang="fr">${esc(text)}</a>`;
    if (isA) {
      const table = `<table class="nf-table">
        <tr><th></th><th>Singular</th><th>Plural</th></tr>
        <tr><td class="g">masculine</td><td lang="fr">${sayW(x.ms, 'ms')}${x.mv ? `<small>before a vowel: ${sayW(x.mv, 'mv')}</small>` : ''}</td><td lang="fr">${sayW(x.mp, 'mp')}</td></tr>
        <tr><td class="g">feminine</td><td lang="fr">${sayW(x.fs, 'fs')}</td><td lang="fr">${sayW(x.fp, 'fp')}</td></tr>
      </table>`;
      sections.push(table);
      if (x.inv) sections.push('<p class="nnote">Doesn’t change: the same form for masculine, feminine, singular and plural.</p>');
      const noun = x.withs.map(id => N.BY_ID[id]).find(Boolean);
      const np = (n, nb) => { if (!n) return ''; const ph = A.joinAll([A.det('ind', n.g, nb, x.pos === 'b' ? x[n.g === 'f' ? 'fs' : (x.mv && A.startsVowel(n.w, n) ? 'mv' : 'ms')] : n.w, n), ...(x.pos === 'b' ? [n.g === 'f' ? x.fs : x.mv && A.startsVowel(n.w, n) ? x.mv : x.ms, n.w] : [n.w, n.g === 'f' ? x.fs : x.ms])]); return sayIt(esc(ph), ph); };
      if (x.pos === 'b') sections.push(`<h3 class="pg-h">Position</h3><p class="pg-p">Goes <b>before</b> the noun${noun ? `: <span lang="fr">${np(noun, 's')}</span>` : '.'}</p>`);
      else if (x.pos === 'a') sections.push(`<h3 class="pg-h">Position</h3><p class="pg-p">Goes <b>after</b> the noun${noun ? `: <span lang="fr">${np(noun, 's')}</span>` : '.'}</p>`);
      else if (['x', 'B', 'A'].includes(x.pos)) sections.push('<h3 class="pg-h">Position</h3><p class="pg-p">Before or after the noun, and the meaning changes: see the meanings.</p>');
      if (x.adv) sections.push(`<h3 class="pg-h">Adverb</h3><p class="pg-p">${linkWord(x.adv, A.BY_ID[x.adv].w)} <span class="muted">· ${esc(A.BY_ID[x.adv].en)}</span></p>`);
    } else {
      const a = x.adj && A.BY_ID[x.adj];
      if (a) {
        const how = x.w === a.fs + 'ment' && a.fs !== a.ms ? ` + <i>-ment</i>, using the feminine <span lang="fr">${sayW(a.fs)}</span>`
          : /amment$/.test(x.w) && /ant$/.test(a.ms) ? ': <i>-ant</i> becomes <i>-amment</i>' : /emment$/.test(x.w) && /ent$/.test(a.ms) ? ': <i>-ent</i> becomes <i>-emment</i>' : ' + <i>-ment</i>';
        sections.push(`<h3 class="pg-h">Made from</h3><p class="pg-p">${linkWord(a.id, a.ms)}${how}</p>`);
      }
    }
    // one example sentence, made the same way as the quiz
    if (!(x.id in aaExample)) { const b = A.build(x, 'fill', { agree: true }); aaExample[x.id] = b ? { fr: b.ans.full, en: b.english } : null; }
    const ex = aaExample[x.id];
    if (ex) sections.push(`<h3 class="pg-h">Example</h3><p class="pg-p">${sayIt(esc(ex.fr), ex.fr)}${ex.en ? `<br><span class="muted">${esc(ex.en)}</span>` : ''}</p>`);
    const hasLink = adefsState !== 'failed';
    const node = el(`
      <div class="screen page verb-page noun-page aa-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"><button class="icon star" data-act="star">${ICON.star}</button><button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${tapHint(isA ? 'form' : 'word')}
          <p class="verb-sub">${hasLink ? `<a href="#" class="def-link" data-act="meanings">${esc(x.en)}</a>` : esc(x.en)} · ${isA ? 'adjective' : 'adverb'} · ${groupName}, no. ${fmtNum(x.rank)}${lvTag(aaLevel(x))}</p>
          ${isA ? '<p class="verb-legend"><span><i class="ldot"></i>form in Done</span><span><i class="rdot"></i>form in Seen</span></p>' : ''}
          ${sections.join('')}
        </div>
      </div>`);
    // lent ↔ lentement: Back returns to the word you came from
    $('[data-act="back"]', node).onclick = () => { if (aaBack.length) { aaId = aaBack.pop(); render(); } else go(aaFrom); };
    $('[data-act="guide"]', node).onclick = () => openGuide();
    $$('[data-aa]', node).forEach(a => a.onclick = e => { e.preventDefault(); aaBack.push(aaId); aaId = a.dataset.aa; render(); window.scrollTo(0, 0); });
    const ml = $('[data-act="meanings"]', node);
    if (ml) ml.onclick = e => { e.preventDefault(); aaScroll = window.scrollY; go('aameanings'); };
    const star = $('[data-act="star"]', node);
    const setStar = () => { const on = isCustom(x.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
    setStar();
    star.onclick = () => { const on = toggleCustom(x.id); setStar(); toast(on ? `${x.w} added to Custom` : `${x.w} removed from Custom`); };
    return node;
  }
  const aaBack = [];
  const openAA = (id, from) => { aaId = id; aaFrom = from; aaBack.length = 0; go('aaword'); };
  function viewAMeanings() {
    const x = A.BY_ID[aaId];
    loadADefs();
    const defs = (window.AADEFS && window.AADEFS[x.id]) || [];
    const wikt = 'https://en.wiktionary.org/wiki/' + encodeURIComponent(x.w) + '#French';
    let body;
    if (adefsState === 'loading' || adefsState === 'idle') body = '<p class="muted">Loading meanings…</p>';
    else if (adefsState === 'failed') body = '<p class="muted">The meanings file (adjadv-defs.js) couldn’t be loaded. Open the app once while online, or check that the file is on your site.</p>';
    else body = `
          <ol class="senses">
            ${defs.map(([gloss, tags, ex], i) => `
              <li class="sense">
                <div class="s-head"><span class="s-num">${i + 1}</span><span class="s-gloss">${esc(gloss)}</span></div>
                ${tags.length ? `<div class="s-tags">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
                ${ex.length ? `<ul class="gd-ex">${ex.map(([fr, en]) => `<li><span class="fr say" lang="fr" data-say="${esc(fr)}">${esc(fr)}</span>${en ? `<span class="en">${esc(en)}</span>` : ''}</li>`).join('')}</ul>` : ''}
              </li>`).join('')}
          </ol>
          <p class="foot muted credits">Meanings and examples from the <a href="${wikt}" target="_blank" rel="noopener">Wiktionary entry for <span lang="fr">${esc(x.w)}</span></a>, by Wiktionary contributors, used under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0 licence</a>. Reformatted for this app.</p>`;
    const node = el(`
      <div class="screen page meanings-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(x.w)}">${ICON.back}<span lang="fr">${esc(x.w)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${defs.length ? tapHint('example') : ''}
          <p class="verb-sub">Meanings${adefsState === 'ready' ? ` · ${defs.length} ${defs.length === 1 ? 'sense' : 'senses'}` : ''}</p>
          ${body}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { const y = aaScroll; go('aaword'); requestAnimationFrame(() => window.scrollTo(0, y)); };
    return node;
  }

  /* ---------------- Preposition pages ---------------- */
  let prId = null, prFrom = 'list';
  const prBack = [];
  const openPR = (id, from) => { if (!P.BY_ID[id]) return; prId = id; prFrom = from; prBack.length = 0; go('prword'); };
  function viewPWord() {
    const x = P.BY_ID[prId];
    const G = (window.GUIDE && window.GUIDE.preps) || [];
    const items = G.flatMap(g => g.items);
    const backLabel = prBack.length ? prBack[prBack.length - 1] : prFrom === 'quiz' ? 'Quiz' : prFrom === 'dict' ? 'Dictionary' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    // à and de join with le and les; so do compound prepositions ending in de
    const joins = /(^|\s)(à|de)$/.test(x.w) ? ['le', 'la', "l'", 'les'].map(a => P.contract(x.w, a)) : null;
    const egN = { le: 'cinéma', la: 'gare', "l'": 'école', les: 'toilettes' };
    const forms = joins ? `<table class="nf-table"><tr><th></th><th>with le / la / l’ / les</th></tr>
      ${[['masculine', 0, 'le'], ['feminine', 1, 'la'], ['vowel', 2, "l'"], ['plural', 3, 'les']].map(([lab, i, a]) => `<tr><td class="g">${lab}</td><td lang="fr">${sayIt(esc(joins[i]), joins[i])} <small>${esc(joins[i])}${/'$/.test(joins[i]) ? '' : ' '}${egN[a]}</small></td></tr>`).join('')}
    </table>` : '';
    const uses = x.uses.map(u => items.find(it => it.id === u)).filter(Boolean)
      .map(it => `<li><a href="#" class="use-t" data-guide="${esc(it.id)}">${esc(it.title)}</a><span class="use-ex" lang="fr">${sayIt(esc(firstEx(it)[0]), firstEx(it)[0])}</span><span class="use-en">${esc(firstEx(it)[1])}</span></li>`).join('');
    const conf = x.confused.map(c => (P.BY_ID[c] ? `<a href="#" class="lk lk-a" data-pr="${esc(c)}" lang="fr">${esc(c)}</a>` : `<span lang="fr">${esc(c)}</span>`)).join(' · ');
    const G0 = P.GROUP[x.group];
    const node = el(`
      <div class="screen page verb-page noun-page pr-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"><button class="icon star" data-act="star">${ICON.star}</button><button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${tapHint('example')}
          <p class="verb-sub">${esc(x.en)} · preposition · ${esc(G0.label)}${lvTag(G0.level)}</p>
          ${forms}
          <h3 class="pg-h">Uses</h3>
          <ul class="uses">${uses}</ul>
          ${conf ? `<h3 class="pg-h">Often confused with</h3><p class="pg-p">${conf}</p>` : ''}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { if (prBack.length) { prId = prBack.pop(); render(); } else go(prFrom); };
    $('[data-act="guide"]', node).onclick = () => openGuide(x.uses[0]);
    $$('[data-guide]', node).forEach(a => a.onclick = e => { e.preventDefault(); openGuide(a.dataset.guide); });
    $$('[data-pr]', node).forEach(a => a.onclick = e => { e.preventDefault(); prBack.push(prId); prId = a.dataset.pr; render(); window.scrollTo(0, 0); });
    const star = $('[data-act="star"]', node);
    const setStar = () => { const on = isCustom(x.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
    setStar();
    star.onclick = () => { const on = toggleCustom(x.id); setStar(); toast(on ? `${x.w} added to Custom` : `${x.w} removed from Custom`); };
    return node;
  }

  /* ---------------- Conjunction pages ---------------- */
  let cjId = null, cjFrom = 'list';
  const cjBack = [];
  const openCJ = (id, from) => { if (!CJ.BY_ID[id]) return; cjId = id; cjFrom = from; cjBack.length = 0; go('cjword'); };
  function viewCWord() {
    const x = CJ.BY_ID[cjId];
    const G = (window.GUIDE && window.GUIDE.conj) || [];
    const items = G.flatMap(g => g.items);
    const backLabel = cjBack.length ? cjBack[cjBack.length - 1] : cjFrom === 'quiz' ? 'Quiz' : cjFrom === 'dict' ? 'Dictionary' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const G0 = CJ.GROUP[x.group];
    const isP = x.kind === 'p';
    const mood = isP ? 'Followed by a noun or an infinitive' : x.mood === '-' ? 'Joins words, phrases or sentences' : `Followed by the <b>${CJ.MOOD_NAME[x.mood]}</b>`;
    // qu', s' and d' before a vowel
    const el2 = /que$/.test(x.w) ? [x.w.slice(0, -1) + '’', 'il', 'tu'] : /(^|\s)si$/.test(x.w) ? [x.w.slice(0, -1) + '’', 'il', 'elle'] : /(^|\s)de$/.test(x.w) ? [x.w.slice(0, -1) + '’', 'être', 'partir'] : null;
    const forms = el2 ? `<table class="nf-table"><tr><th></th><th>form</th></tr>
      <tr><td class="g">${/si$/.test(x.w) ? 'usually' : 'before a consonant'}</td><td lang="fr">${sayIt(esc(x.w), x.w)} <small>${esc(x.w + ' ' + el2[2])}</small></td></tr>
      <tr><td class="g">${/si$/.test(x.w) ? 'before il, ils' : 'before a vowel'}</td><td lang="fr">${sayIt(esc(el2[0]), el2[0] + el2[1])} <small>${esc(el2[0] + el2[1])}</small></td></tr></table>` : '';
    // guide topics that mention it
    // whole entries of a topic's title and list: "bien que" matches "bien que, quoique", not "si bien que"
    const terms = it => (it.title + ' · ' + (it.list || '')).toLowerCase().replace(/’/g, "'").split(/[,·/:]| or | and /).map(t => t.trim());
    const tops = items.filter(it => terms(it).some(t => t === x.w || t.startsWith(x.w + ' ') || (/que$/.test(x.w) && t.startsWith(x.w.slice(0, -1) + "'")))).slice(0, 3);
    const uses = tops.map(it => `<li><a href="#" class="use-t" data-guide="${esc(it.id)}">${esc(it.title)}</a><span class="use-ex" lang="fr">${sayIt(esc(firstEx(it)[0]), firstEx(it)[0])}</span><span class="use-en">${esc(firstEx(it)[1])}</span></li>`).join('');
    // example sentences from the quiz
    const exs = CJ.examplesOf(x.id).slice(0, 3).map(p => CJ.build(p, { mode: 'c' }));
    const exHtml = exs.map(b => `<li><span class="use-ex" lang="fr">${sayIt(esc(b.ans.full), b.ans.full)}</span><span class="use-en">${esc(b.english)}</span></li>`).join('');
    const wl = id => (CJ.BY_ID[id] ? `<a href="#" class="lk lk-a" data-cj="${esc(id)}" lang="fr">${esc(id)}</a>` : `<span lang="fr">${esc(id)}</span>`);
    const conf = x.confused.map(wl).join(' · ');
    const node = el(`
      <div class="screen page verb-page noun-page pr-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"><button class="icon star" data-act="star">${ICON.star}</button><button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${tapHint('example')}
          <p class="verb-sub">${esc(x.en)} · ${isP ? 'preposition' : 'conjunction'} · ${esc(G0.label)}${lvTag(x.level)}</p>
          <p class="mood-badge mood-${esc(x.mood)}">${mood}</p>
          ${forms}
          ${uses ? `<h3 class="pg-h">In the guide</h3><ul class="uses">${uses}</ul>` : ''}
          ${exHtml ? `<h3 class="pg-h">Examples</h3><ul class="uses">${exHtml}</ul>` : ''}
          ${x.twin ? `<h3 class="pg-h">Its ${isP ? 'conjunction' : 'preposition'} twin</h3><p class="pg-p">${wl(x.twin)}</p>` : ''}
          ${conf ? `<h3 class="pg-h">Often confused with</h3><p class="pg-p">${conf}</p>` : ''}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { if (cjBack.length) { cjId = cjBack.pop(); render(); } else go(cjFrom); };
    $('[data-act="guide"]', node).onclick = () => openGuide(tops.length ? tops[0].id : null);
    $$('[data-guide]', node).forEach(a => a.onclick = e => { e.preventDefault(); openGuide(a.dataset.guide); });
    $$('[data-cj]', node).forEach(a => a.onclick = e => { e.preventDefault(); cjBack.push(cjId); cjId = a.dataset.cj; render(); window.scrollTo(0, 0); });
    const star = $('[data-act="star"]', node);
    const setStar = () => { const on = isCustom(x.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
    setStar();
    star.onclick = () => { const on = toggleCustom(x.id); setStar(); toast(on ? `${x.w} added to Custom` : `${x.w} removed from Custom`); };
    return node;
  }

  /* ---------------- Question-word pages ---------------- */
  let qsId = null, qsFrom = 'list';
  const qsBack = [];
  const openQS = (id, from) => { if (!QS.BY_ID[id]) return; qsId = id; qsFrom = from; qsBack.length = 0; go('qsword'); };
  function viewQWord() {
    const x = QS.BY_ID[qsId];
    const G = (window.GUIDE && window.GUIDE.ques) || [];
    const items = G.flatMap(g => g.items);
    const backLabel = qsBack.length ? qsBack[qsBack.length - 1] : qsFrom === 'quiz' ? 'Quiz' : qsFrom === 'dict' ? 'Dictionary' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const G0 = QS.GROUP[x.group];
    const kindName = x.group === 'answer' ? 'answer' : x.group === 'yn' ? 'question marker' : 'question word';
    const FORMS = { quel: [['masculine', 'quel', 'Quel âge as-tu ?'], ['feminine', 'quelle', 'Quelle heure est-il ?'], ['masc. plural', 'quels', 'Quels films aimes-tu ?'], ['fem. plural', 'quelles', 'Quelles langues parles-tu ?']],
      lequel: [['masculine', 'lequel', 'Lequel préfères-tu ?'], ['feminine', 'laquelle', 'Laquelle veux-tu ?'], ['masc. plural', 'lesquels', 'Lesquels prends-tu ?'], ['fem. plural', 'lesquelles', 'Lesquelles voulez-vous ?']],
      que: [['usually', 'que', 'Que fais-tu ?'], ['before a vowel', 'qu’', 'Qu’as-tu fait ?'], ['at the end, or after a preposition', 'quoi', 'Tu fais quoi ? De quoi parles-tu ?']],
      'est-ce que': [['before a consonant', 'est-ce que', 'Est-ce que tu viens ?'], ['before a vowel', 'est-ce qu’', 'Est-ce qu’il vient ?']] };
    const forms = FORMS[x.id] ? `<table class="nf-table"><tr><th></th><th>form</th></tr>${FORMS[x.id].map(([g, f, e]) => `<tr><td class="g">${g}</td><td lang="fr">${sayIt(esc(f), f)} <small>${sayIt(esc(e), e)}</small></td></tr>`).join('')}</table>` : '';
    const ex = QS.exampleOf(x.id);
    const regs = ex ? `<h3 class="pg-h">In three registers</h3><ul class="uses">${QS.REGS.map(r => { const t = QS.strip(ex.forms[r][0]); return `<li><span class="use-t reg-t">${cap(QS.REG[r].label)} <span class="muted">(${QS.REG[r].how})</span></span><span class="use-ex" lang="fr">${sayIt(esc(t), t)}</span></li>`; }).join('')}<li><span class="use-en">${esc(ex.en)}</span></li></ul>` : '';
    const terms = it => (it.title + ' · ' + (it.list || '')).toLowerCase().replace(/’/g, "'").replace(/[?!.]/g, ' ').split(/[,·/:]| or | and /).map(t => t.trim());
    const tops = items.filter(it => terms(it).some(t => t === x.w || t.startsWith(x.w + ' ') || t.endsWith(' ' + x.w))).slice(0, 3);
    const uses = tops.map(it => `<li><a href="#" class="use-t" data-guide="${esc(it.id)}">${esc(it.title)}</a><span class="use-ex" lang="fr">${sayIt(esc(firstEx(it)[0]), firstEx(it)[0])}</span><span class="use-en">${esc(firstEx(it)[1])}</span></li>`).join('');
    const wl = id => (QS.BY_ID[id] ? `<a href="#" class="lk lk-a" data-qs="${esc(id)}" lang="fr">${esc(id)}</a>` : `<span lang="fr">${esc(id)}</span>`);
    const conf = x.confused.filter(c => !(FORMS[x.id] || []).some(f => f[1] === c)).map(wl).join(' · ');
    const node = el(`
      <div class="screen page verb-page noun-page pr-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"><button class="icon star" data-act="star">${ICON.star}</button><button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${tapHint('example')}
          <p class="verb-sub">${esc(x.en)} · ${kindName} · ${esc(G0.label)}${lvTag(x.level)}</p>
          ${forms}
          ${regs}
          ${uses ? `<h3 class="pg-h">In the guide</h3><ul class="uses">${uses}</ul>` : ''}
          ${conf ? `<h3 class="pg-h">Often confused with</h3><p class="pg-p">${conf}</p>` : ''}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { if (qsBack.length) { qsId = qsBack.pop(); render(); } else go(qsFrom); };
    $('[data-act="guide"]', node).onclick = () => openGuide(tops.length ? tops[0].id : null);
    $$('[data-guide]', node).forEach(a => a.onclick = e => { e.preventDefault(); openGuide(a.dataset.guide); });
    $$('[data-qs]', node).forEach(a => a.onclick = e => { e.preventDefault(); qsBack.push(qsId); qsId = a.dataset.qs; render(); window.scrollTo(0, 0); });
    const star = $('[data-act="star"]', node);
    const setStar = () => { const on = isCustom(x.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
    setStar();
    star.onclick = () => { const on = toggleCustom(x.id); setStar(); toast(on ? `${x.w} added to Custom` : `${x.w} removed from Custom`); };
    return node;
  }

  /* ---------------- Word pages for Negation, Relative Pronouns and Comparisons ---------------- */
  let drId = null, drFrom = 'list';
  const drBack = [];
  const openDR = (id, from) => { if (!DRILL[mod] || !DRILL[mod].BY_ID[id]) return; drId = id; drFrom = from; drBack.length = 0; go('drword'); };
  function viewDWord() {
    const D = DRILL[mod], x = D.BY_ID[drId];
    const G = (window.GUIDE && window.GUIDE[{ ng: 'neg', rl: 'rel', cp: 'comp' }[mod]]) || [];
    const items = G.flatMap(g => g.items);
    const backLabel = drBack.length ? drBack[drBack.length - 1] : drFrom === 'quiz' ? 'Quiz' : drFrom === 'dict' ? 'Dictionary' : sourcesFor()[listKey] ? sourcesFor()[listKey].label : 'Back';
    const G0 = D.GROUP[x.group];
    const terms = it => (it.title + ' · ' + (it.list || '')).toLowerCase().replace(/’/g, "'").replace(/[?!.():]/g, ' ').split(/[,·/→+]| or | and /).map(t => t.trim());
    const w = x.w.toLowerCase();
    const has = t => t === w || t.startsWith(w + ' ') || t.endsWith(' ' + w) || t.includes(' ' + w + ' ') || t.includes('… ' + w);
    const tops = items.filter(it => terms(it).some(has)).slice(0, 3);
    const uses = tops.map(it => `<li><a href="#" class="use-t" data-guide="${esc(it.id)}">${esc(it.title)}</a><span class="use-ex" lang="fr">${sayIt(esc(firstEx(it)[0]), firstEx(it)[0])}</span><span class="use-en">${esc(firstEx(it)[1])}</span></li>`).join('');
    const exs = D.examplesOf(x.id).slice(0, 4).map(it => D.build(it));
    const exHtml = exs.map(b => `<li><span class="use-ex" lang="fr">${sayIt(esc(b.ans.full), b.ans.full)}</span><span class="use-en">${esc(b.english)}</span></li>`).join('');
    const wl = id => (D.BY_ID[id] ? `<a href="#" class="lk lk-a" data-dr="${esc(id)}" lang="fr">${esc(id)}</a>` : `<span lang="fr">${esc(id)}</span>`);
    const conf = x.confused.map(wl).join(' · ');
    const node = el(`
      <div class="screen page verb-page noun-page pr-page">
        <header class="bar">
          <button class="icon back-text" data-act="back" aria-label="Back to ${esc(backLabel)}">${ICON.back}<span>${esc(backLabel)}</span></button>
          <div class="bar-title"></div>
          <div class="bar-right"><button class="icon star" data-act="star">${ICON.star}</button><button class="icon" data-act="guide" aria-label="Grammar guide">${ICON.book}</button></div>
        </header>
        <div class="content">
          <h1 class="verb-title" lang="fr">${sayIt(esc(x.w), x.w)}${spkBtn(x.w)}</h1>
          ${tapHint('example')}
          <p class="verb-sub">${esc(x.en)} · ${D.cfg.what} · ${esc(G0.label)}${lvTag(x.level)}</p>
          ${exHtml ? `<h3 class="pg-h">Examples</h3><ul class="uses">${exHtml}</ul>` : ''}
          ${uses ? `<h3 class="pg-h">In the guide</h3><ul class="uses">${uses}</ul>` : ''}
          ${conf ? `<h3 class="pg-h">Often confused with</h3><p class="pg-p">${conf}</p>` : ''}
        </div>
      </div>`);
    $('[data-act="back"]', node).onclick = () => { if (drBack.length) { drId = drBack.pop(); render(); } else go(drFrom); };
    $('[data-act="guide"]', node).onclick = () => openGuide(tops.length ? tops[0].id : null);
    $$('[data-guide]', node).forEach(a => a.onclick = e => { e.preventDefault(); openGuide(a.dataset.guide); });
    $$('[data-dr]', node).forEach(a => a.onclick = e => { e.preventDefault(); drBack.push(drId); drId = a.dataset.dr; render(); window.scrollTo(0, 0); });
    const star = $('[data-act="star"]', node);
    const setStar = () => { const on = isCustom(x.id); star.classList.toggle('on', on); star.setAttribute('aria-pressed', on); star.setAttribute('aria-label', on ? 'Remove from Custom list' : 'Add to Custom list'); };
    setStar();
    star.onclick = () => { const on = toggleCustom(x.id); setStar(); toast(on ? `${x.w} added to Custom` : `${x.w} removed from Custom`); };
    return node;
  }

  function emptyText(key) {
    return {
      custom: isDrill(mod) ? 'Tap the star on a quiz question or word page to add it here.' : mod === 'qs' ? 'Tap the star on a quiz question or question-word page to add it here.' : mod === 'cj' ? 'Tap the star on a quiz question or conjunction page to add it here.' : mod === 'pr' ? 'Tap the star on a quiz question or preposition page to add the preposition here.' : mod === 'aa' ? 'Tap the star on a quiz question or word page to add the word here.' : mod === 'nd' ? 'Tap the star on a quiz question or noun page to add the noun here.' : 'Tap the star on a quiz question or verb page to add the verb here.',
      review: 'Forms appear here after you answer them in a quiz.',
      learned: 'Nothing here yet. Answer a form correctly three times in a row to move it here.',
      incorrect: 'Nothing here. Questions you miss appear here, and leave once you answer them correctly.',
    }[key] || 'No verbs in this list.';
  }
  function undoMessage(it) { return `Removed ${it.title} from Custom`; }
  // Remove a verb from Custom and return an undo function
  function perform(key) {
    const i = data.custom.indexOf(key); data.custom.splice(i, 1); saveData();
    return () => { data.custom.splice(i, 0, key); saveData(); };
  }

  /* Swipe left on a row to reveal its action; a long swipe performs it. */
  let openRow = null;
  function closeOpenRow() { if (openRow) { openRow.classList.remove('open'); $('.sw-main', openRow).style.transform = ''; openRow = null; } }
  document.addEventListener('pointerdown', e => { if (openRow && !openRow.contains(e.target)) closeOpenRow(); }, true);
  function attachSwipe(li, perform) {
    const main = $('.sw-main', li), W = 92;
    let x0 = 0, y0 = 0, dx = 0, base = 0, down = false, decided = false, horiz = false, moved = false;
    li.addEventListener('pointerdown', e => {
      if (e.button > 0 || li.parentElement.classList.contains('editing')) return;
      down = true; decided = false; horiz = false; moved = false; x0 = e.clientX; y0 = e.clientY;
      base = li.classList.contains('open') ? -W : 0; dx = base;
    });
    li.addEventListener('pointermove', e => {
      if (!down) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if (!decided) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        decided = true; horiz = Math.abs(mx) > Math.abs(my);
        if (horiz) { try { li.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } if (openRow && openRow !== li) closeOpenRow(); main.style.transition = 'none'; }
      }
      if (!horiz) return;
      moved = true;
      dx = Math.min(0, base + mx);
      main.style.transform = `translateX(${dx}px)`;
      li.classList.toggle('full', dx < -li.offsetWidth * 0.6);
    });
    const end = () => {
      if (!down) return;
      down = false; main.style.transition = '';
      if (!horiz) return;
      if (dx < -li.offsetWidth * 0.6) { main.style.transform = `translateX(-100%)`; perform(); return; }
      if (dx < -W / 2) { li.classList.add('open'); main.style.transform = `translateX(-${W}px)`; openRow = li; }
      else { li.classList.remove('open', 'full'); main.style.transform = ''; if (openRow === li) openRow = null; }
    };
    li.addEventListener('pointerup', end);
    li.addEventListener('pointercancel', end);
    li.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  let undoTimer;
  function toastUndo(msg, undo) {
    let t = $('#toast');
    if (!t) { t = el('<div id="toast" role="status"></div>'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(msg)}</span><button class="undo">Undo</button>`;
    t.classList.add('show', 'has-action');
    clearTimeout(toastTimer); clearTimeout(undoTimer);
    const hide = () => { t.classList.remove('show', 'has-action'); };
    $('.undo', t).onclick = () => { hide(); undo(); };
    undoTimer = setTimeout(hide, 5000);
  }

  /* ---------------- Grammar guide ---------------- */
  let guideFrom = 'quiz', guideScroll = 0;
  let guideTarget = null;
  function openGuide(target) { guideFrom = view; guideScroll = window.scrollY; guideTarget = typeof target === 'string' ? target : null; go('guide'); }
  // keep endings like "-eau" or "-s" on one line
  const nw = h => h.replace(/(^|[\s(/·])(-[a-zàâäçéèêëîïôöùûü]+)/g, '$1<span class="nw">$2</span>');
  // A guide item’s explanation (use) and "How it’s formed" (form) can each be one sentence, or a list of
  // sentences, each followed by its example ({ ex: [fr, en] }), and tables ({ table: [head, …rows] }).
  // Examples left in the item’s ex list appear at the end, under "Other examples".
  const gdBlocks = f => (f == null ? [] : Array.isArray(f) ? f : [f]);
  const hasInlineEx = it => Array.isArray(it.use) || Array.isArray(it.form); // explanation broken into parts
  const firstEx = it => { const b = gdBlocks(it.use).concat(gdBlocks(it.form)).find(b => b && b.ex); return b ? b.ex : (it.ex && it.ex[0]) || ['', '']; };
  function textBlocks(f, cls, lead) {
    return `<div class="${cls}">` + gdBlocks(f).map((b, i) => {
      if (typeof b === 'string') return `<p>${i || !lead ? '' : lead}${esc(b)}</p>`;
      if (b.table) { const [head, ...rows] = b.table; return `<table class="gd-table" lang="fr"><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, k) => k ? `<td>${sayIt(esc(c), c)}</td>` : `<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table>`; }
      if (b.ex) return `<p class="gd-form-ex"><span class="fr" lang="fr">${sayIt(esc(b.ex[0]), b.ex[0])}</span><span class="en">${esc(b.ex[1])}</span></p>`;
      return '';
    }).join('') + '</div>';
  }
  const formBlocks = f => textBlocks(f, 'gd-form', '<strong>How it’s formed.</strong> ');
  function viewGuide() {
    const G = window.GUIDE;
    const item = (x, color) => `
      <section class="gd" id="gi-${esc(x.id)}">
        <h3 lang="fr"${color ? ` style="color:${color}"` : ''}>${esc(x.title)}${mod === 'pr' || mod === 'cj' || mod === 'qs' || isDrill(mod) ? '' : lvTag(GRAMMAR_LEVEL[x.id === 'subj' && !color ? 'subj_pron' : x.id])}</h3>
        <div class="q-rule"></div>
        ${x.list ? `<p class="gd-list" lang="fr">${esc(x.list)}</p>` : ''}
        ${textBlocks(x.use, 'gd-use')}
        ${x.form ? formBlocks(x.form) : ''}
        ${x.rules ? `<dl class="gd-rules">${x.rules.map(([a, b]) => `<dt>${nw(esc(a))}</dt><dd lang="fr">${nw(esc(b))}</dd>`).join('')}</dl>` : ''}
        ${x.ex && x.ex.length && hasInlineEx(x) ? '<h4 class="gd-more">Other examples</h4>' : ''}
        <ul class="gd-ex">${(x.ex || []).map(([fr, en]) => `<li><span class="fr" lang="fr">${esc(fr)}</span><span class="en">${esc(en)}</span></li>`).join('')}</ul>
      </section>`;
    const node = el(`
      <div class="screen page guide-page">
        <header class="bar">
          <button class="icon" data-act="close" aria-label="Close guide">${ICON.close}</button>
          <div class="bar-title">Grammar Guide</div>
          <div class="bar-right"></div>
        </header>
        <div class="content">
          ${mod === 'cj' || mod === 'qs' || isDrill(mod) ? (() => {
            const CG = (mod === 'qs' ? G.ques : mod === 'ng' ? G.neg : mod === 'rl' ? G.rel : mod === 'cp' ? G.comp : G.conj) || [];
            const short = { 'neg-register': 'Dropping ne', 'neg-small': 'Small points', others: 'Other words', more: 'Less common', order: 'Word order', short: 'Short answers', basic: 'Basic', place: 'Places, times', de: 'Of which, whose', what: 'Without a noun', prep: 'Prepositions', agree: 'Agreement', 'rel-choose': 'Choosing', 'rel-small': 'Small points', adj: 'Qualities', adv: 'Actions', noun: 'Amounts', sup: 'Most and least', irreg: 'Irregular', same: 'Same, different', 'good-well': 'Good and well', 'comp-small': 'Small points', inton: 'Intonation', estce: 'Est-ce que', inv: 'Inversion', qwords: 'Question words', answer: 'Answering', indirect: 'Indirect', register: 'Registers', qsmall: 'Small points', join: 'Joining', time: 'Time', cause: 'Cause', contrast: 'Contrast', cond: 'Condition', purpose: 'Purpose', que: 'Saying', pairs: 'Pairs', moods: 'Moods', small: 'Small points' };
            const sec = g => `<h2 class="gd-h" id="g-${g.id}">${esc(g.title)}${g.level ? lvTag(g.level) : ' <span class="ref-tag">reference</span>'}</h2><p class="gd-intro">${esc(g.intro)}</p>` + g.items.map(x => item(x, g.color)).join('');
            return `<nav class="gd-jump wrap">${CG.map(g => `<a href="#" data-jump="g-${g.id}">${short[g.id] || esc(g.title)}</a>`).join('')}</nav>${CG.map(sec).join('')}`;
          })() : mod === 'pr' ? (() => {
            const B = ['a', 'de', 'en'], PG = G.preps || [];
            const short = { place: 'Place', time: 'Time', other: 'Others', comp: 'Compound', verbs: 'Verbs', adjs: 'Adjectives' };
            const sec = g => (B.includes(g.id) ? `<h3 class="gd-sub" id="g-${g.id}" lang="fr">${esc(g.title)}</h3>` : `<h2 class="gd-h" id="g-${g.id}">${esc(g.title)}${lvTag(g.level)}</h2>`)
              + `<p class="gd-intro">${esc(g.intro)}</p>` + g.items.map(x => item(x, g.color)).join('');
            return `<nav class="gd-jump wrap"><a href="#" data-jump="g-basic">Basic</a>${PG.filter(g => !B.includes(g.id)).map(g => `<a href="#" data-jump="g-${g.id}">${short[g.id] || esc(g.title)}</a>`).join('')}</nav>
              <h2 class="gd-h" id="g-basic">Basic prepositions${lvTag('A1')}</h2>
              <p class="gd-intro">À, de and en are the three most common prepositions, and the hardest to choose between. Each has its own section below.</p>
              <nav class="gd-jump"><a href="#" data-jump="g-a" lang="fr">à</a><a href="#" data-jump="g-de" lang="fr">de</a><a href="#" data-jump="g-en" lang="fr">en</a></nav>
              ${PG.map(sec).join('')}`;
          })() : mod === 'aa' ? `<nav class="gd-jump"><a href="#" data-jump="g-adjs">Adjectives</a><a href="#" data-jump="g-advs">Adverbs</a></nav>
          <h2 class="gd-h" id="g-adjs">Adjectives</h2>
          ${G.adjs.map(x => item(x, x.id === 'place' ? '#6A3A82' : '#7A4A12')).join('')}
          <h2 class="gd-h" id="g-advs">Adverbs</h2>
          ${G.advs.map(x => item(x, '#1F6B5C')).join('')}` : mod === 'nd' ? `<nav class="gd-jump"><a href="#" data-jump="g-nouns">Nouns</a><a href="#" data-jump="g-dets">Determiners</a></nav>
          <h2 class="gd-h" id="g-nouns">Nouns</h2>
          ${G.nouns.map(x => item(x)).join('')}
          <h2 class="gd-h" id="g-dets">Determiners</h2>
          ${G.dets.map(x => item(x, N.KIND[x.id].color)).join('')}` : `
          ${mod === 'vb' ? '' : '<nav class="gd-jump"><a href="#" data-jump="g-verbs">Verbs</a><a href="#" data-jump="g-pron">Pronouns</a></nav>'}
          <h2 class="gd-h" id="g-verbs">Verbs</h2>
          ${G.verbs.map(x => item(x, TENSE_COLOR[x.id])).join('')}
          ${mod === 'vb' ? '' : `<h2 class="gd-h" id="g-pron">Pronouns</h2>
          ${G.pronouns.map(x => item(x)).join('')}`}`}
        </div>
      </div>`);
    $('[data-act="close"]', node).onclick = () => { const y = guideScroll; go(guideFrom); if (guideFrom !== 'quiz') requestAnimationFrame(() => window.scrollTo(0, y)); };
    $$('[data-jump]', node).forEach(a => a.onclick = e => { e.preventDefault(); const t = $('#' + a.dataset.jump, node); window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' }); });
    // opened at one topic (from a preposition page or a list)
    if (guideTarget) { const id = guideTarget; guideTarget = null; requestAnimationFrame(() => { const t = $('#gi-' + CSS.escape(id), node); if (t) window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 64); }); }
    return node;
  }

  /* ---------------- Progress ---------------- */
  let range = '30';
  function stats() {
    const since = range === '30' ? Date.now() - 30 * DAY : 0;
    const ev = data.events.filter(e => e.t >= since);
    const vs = verbStats();
    return {
      forms: new Set(ev.flatMap(e => e.fk || [e.k])).size,
      answered: ev.length,
      wrong: ev.filter(e => !e.ok).length,
      complete: mod === 'pr' || mod === 'cj' || mod === 'qs' || isDrill(mod) ? learnedKeys().filter(k => data.forms[k].learnedAt >= since).length
        : mod === 'aa'
        ? Object.keys(vs).filter(id => A.BY_ID[id] && vs[id].learned >= A.formsOf(A.BY_ID[id]).length && vs[id].lastLearned >= since).length
        : mod === 'nd'
        ? Object.keys(vs).filter(id => N.BY_ID[id] && vs[id].learned >= N.nForms(N.BY_ID[id]) && vs[id].lastLearned >= since).length
        : Object.keys(vs).filter(id => V.BY_ID[id] && vs[id].learned >= V.nForms(V.BY_ID[id]) && vs[id].lastLearned >= since).length,
      review: reviewKeys().length, learned: learnedKeys().length,
    };
  }
  /* Charts: plain SVG, sized by viewBox so they fill the column */
  const CORRECT_C = '#4f9f6f', WRONG_C = '#9e2f25'; // checked for colour-blind separation
  const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const addDays = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
  const weekStart = t => { const d = new Date(dayStart(t)); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); };
  const monthStart = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), 1).getTime(); };
  const fmtDay = (t, o) => new Date(t).toLocaleDateString(undefined, o || { day: 'numeric', month: 'short' });
  function niceMax(m) {
    if (m <= 4) return 4;
    const p = Math.pow(10, Math.floor(Math.log10(m))), f = m / p;
    return [1.2, 1.6, 2, 3, 4, 5, 6, 8, 10].find(x => f <= x) * p; // the top is a round number with a round half
  }
  const TENSE_SHORT = { present: 'présent', fproche: 'f. proche', precent: 'p. récent', pc: 'p. composé', imparfait: 'imparfait', futur: 'futur', cond: 'conditionnel', pqp: 'p.-q.-parfait',
    fa: 'f. antérieur', subj: 'subjonctif', cp: 'cond. passé', ps: 'p. simple', imperatif: 'impératif' };
  // time buckets for the daily chart: days (up to 60), else weeks (up to two years), else months
  function timeBuckets(ev) {
    const today = dayStart(Date.now());
    let unit = 'day', first = range === '30' ? addDays(today, -29) : (ev.length ? dayStart(Math.min(...ev.map(e => e.t))) : today);
    if (range !== '30') first = Math.min(first, addDays(today, -6)); // at least a week wide
    const spanDays = Math.round((today - first) / DAY) + 1;
    if (range !== '30' && spanDays > 730) unit = 'month';
    else if (range !== '30' && spanDays > 60) unit = 'week';
    const startOf = unit === 'day' ? dayStart : unit === 'week' ? weekStart : monthStart;
    const next = t => (unit === 'month' ? new Date(new Date(t).getFullYear(), new Date(t).getMonth() + 1, 1).getTime() : addDays(t, unit === 'week' ? 7 : 1));
    const buckets = [];
    for (let t = startOf(first); t <= today; t = next(t)) buckets.push({ t, ok: 0, bad: 0 });
    const idx = new Map(buckets.map((b, i) => [b.t, i]));
    ev.forEach(e => { const i = idx.get(startOf(e.t)); if (i !== undefined) buckets[i][e.ok ? 'ok' : 'bad']++; });
    return { buckets, unit };
  }
  // A vertical bar chart. bars: [{ segs: [{ v, c }] (bottom first), label, tip, value? }]
  function barChart(bars, { xLabel = (b, i) => '', rotate = false, values = false, h = 190 } = {}) {
    const W = 340, padL = 34, padR = 6, padT = values ? 18 : 10, padB = rotate ? 74 : 24;
    const plotW = W - padL - padR, plotH = h - padT - padB;
    const max = niceMax(Math.max(1, ...bars.map(b => b.segs.reduce((a, x) => a + x.v, 0))));
    const step = plotW / bars.length, bw = Math.max(2, Math.min(22, step * 0.68));
    const y = v => padT + plotH - (v / max) * plotH;
    let out = '';
    [0, max / 2, max].forEach(v => {
      out += `<line x1="${padL}" x2="${W - padR}" y1="${y(v)}" y2="${y(v)}" class="${v ? 'grid' : 'base'}"/>` +
        `<text x="${padL - 6}" y="${y(v) + 3.5}" class="ax" text-anchor="end">${fmtNum(Math.round(v * 10) / 10)}</text>`;
    });
    bars.forEach((b, i) => {
      const cx = padL + step * i + step / 2, x = cx - bw / 2;
      const total = b.segs.reduce((a, s) => a + s.v, 0);
      let base = 0, g = '';
      const shown = b.segs.filter(sg => sg.v > 0);
      shown.forEach((sg, j) => {
        const top = j === shown.length - 1;
        const y0 = y(base), y1 = y(base + sg.v) + (j > 0 ? 0 : 0);
        const gap = j > 0 ? 2 : 0; // a 2px white gap between correct and incorrect
        const hh = Math.max(0, y0 - y1 - gap), yy = y1;
        const r = top ? Math.min(4, bw / 2, hh) : 0;
        g += r ? `<path d="M${x},${yy + hh} V${yy + r} Q${x},${yy} ${x + r},${yy} H${x + bw - r} Q${x + bw},${yy} ${x + bw},${yy + r} V${yy + hh} Z" fill="${sg.c}"/>`
          : `<rect x="${x}" y="${yy}" width="${bw}" height="${hh}" fill="${sg.c}"/>`;
        base += sg.v;
      });
      if (values && total) g += `<text x="${cx}" y="${y(total) - 5}" class="val" text-anchor="middle">${fmtNum(total)}</text>`;
      const lab = xLabel(b, i);
      if (lab) g += rotate
        ? `<text class="ax xl" transform="translate(${cx + 3},${padT + plotH + 10}) rotate(-45)" text-anchor="end">${esc(lab)}</text>`
        : `<text class="ax" x="${cx}" y="${padT + plotH + 16}" text-anchor="middle">${esc(lab)}</text>`;
      out += `<g class="bar" data-i="${i}">${g}<rect class="hit" x="${padL + step * i}" y="${padT}" width="${step}" height="${plotH}"/></g>`;
    });
    return `<svg class="chart-svg" viewBox="0 0 ${W} ${h}" role="img">${out}</svg>`;
  }
  // tap (or hover) a bar to see its numbers in the line under the chart
  function wireChart(box, bars, fallback) {
    const cap = $('.chart-cap', box);
    const set = i => {
      $$('.bar', box).forEach(g => g.classList.toggle('dim', i !== null && +g.dataset.i !== i));
      cap.textContent = i === null ? fallback : bars[i].tip;
    };
    $$('.bar', box).forEach(g => {
      g.addEventListener('click', e => { e.stopPropagation(); set(+g.dataset.i); });
      g.addEventListener('mouseenter', () => set(+g.dataset.i));
    });
    $('.chart-svg', box).addEventListener('mouseleave', () => set(null));
    set(null);
  }

  function viewProgress() {
    const st = stats();
    const since = range === '30' ? Date.now() - 30 * DAY : 0;
    const ev = data.events.filter(e => e.t >= since && knownKey(e.k));
    // chart 1: questions answered per day, correct (bottom) and incorrect (top)
    const { buckets, unit } = timeBuckets(ev);
    const unitWord = { day: 'day', week: 'week', month: 'month' }[unit];
    const label = t => (unit === 'month' ? fmtDay(t, { month: 'short', year: '2-digit' }) : unit === 'week' ? 'Week of ' + fmtDay(t) : fmtDay(t, { weekday: 'short', day: 'numeric', month: 'short' }));
    const dayBars = buckets.map(b => ({ t: b.t, segs: [{ v: b.ok, c: CORRECT_C }, { v: b.bad, c: WRONG_C }],
      tip: `${label(b.t)}: ${fmtNum(b.ok + b.bad)} answered · ${fmtNum(b.ok)} correct · ${fmtNum(b.bad)} incorrect` }));
    const nb = dayBars.length, every = Math.max(1, Math.ceil(nb / 5));
    const dayX = (b, i) => ((nb - 1 - i) % every === 0 ? (unit === 'month' ? fmtDay(b.t, { month: 'short' }) : fmtDay(b.t)) : '');
    // chart 2: questions answered per tense
    // second chart: by tense, or by kind of determiner in Nouns & Determiners
    const nd = mod === 'nd', aa = mod === 'aa', cj = mod === 'cj', qs = mod === 'qs', dr = isDrill(mod), pr = mod === 'pr' || cj || qs || dr;
    const perTense = {}; ev.forEach(e => { const t = nd || aa || pr ? (aa && /^[ad]2d|^[ad]2a/.test(e.dt) ? 'conv' : e.dt) : V.parseKey(e.k).tense; perTense[t] = (perTense[t] || 0) + 1; });
    const cats = dr ? DRILL[mod].GROUPS.map(g => ({ id: g.id, label: g.label, short: g.topic, color: g.color }))
      : qs ? QS.GROUPS.map(g => ({ id: g.id, label: g.label, short: { yn: 'oui ou non', qw: 'mots', answer: 'répondre', indirect: 'indirectes' }[g.id], color: g.color }))
      : cj ? CJ.GROUPS.map(g => ({ id: g.id, label: g.label, short: { join: 'liaison', time: 'temps', cause: 'cause', contrast: 'opposition', cond: 'condition', purpose: 'but', que: 'dire, comparer', pairs: 'paires' }[g.id], color: g.color }))
      : pr ? P.GROUPS.map(g => ({ id: g.id, label: g.label, short: { basic: 'à, de, en', place: 'lieu', time: 'temps', other: 'autres', comp: 'composées', verbs: 'verbes', adjs: 'adjectifs' }[g.id], color: g.color }))
      : aa ? [{ id: 'agree', label: 'Adjective agreement', short: 'accord', color: '#7A4A12' }, { id: 'place', label: 'Adjective position', short: 'place', color: '#6A3A82' },
      { id: 'adv', label: 'Adverbs', short: 'adverbe', color: '#1F6B5C' }, { id: 'conv', label: 'Conversion', short: 'conversion', color: '#225D87' }]
      : nd ? N.KINDS.map(k => ({ id: k.id, label: k.label, short: { def: 'défini', ind: 'indéfini', part: 'partitif', pos: 'possessif', dem: 'démonstratif' }[k.id], color: k.color }))
      : V.TENSES.map(t => ({ id: t.id, label: t.label, short: TENSE_SHORT[t.id], color: TENSE_COLOR[t.id] }));
    const tenseBars = cats.map(t => ({ segs: [{ v: perTense[t.id] || 0, c: t.color }], name: t.short,
      tip: `${t.label}: ${fmtNum(perTense[t.id] || 0)} ${perTense[t.id] === 1 ? 'question' : 'questions'}` }));
    const empty = !ev.length;
    const node = el(`
      <div class="screen page">
        <header class="bar">
          <button class="icon" data-act="close" aria-label="Back to quiz">${ICON.close}</button>
          <div class="bar-title"></div>
          <div class="bar-right">
            <div class="seg" role="tablist" aria-label="Date range">
              <button role="tab" data-r="30" aria-selected="${range === '30'}">30 days</button>
              <button role="tab" data-r="all" aria-selected="${range === 'all'}">Lifetime</button>
            </div>
          </div>
        </header>
        <div class="content">
          <h1 class="page-h1">Progress</h1>
          <p class="range-note muted">${range === '30' ? 'Last 30 days' : 'All time'}</p>
          <div class="tiles">
            <button class="tile" data-to="review">
              <span class="t-chev">${ICON.chev}</span>
              <div class="t-num">${fmtNum(st.forms)}</div>
              <div class="t-label">${dr ? 'Sentences and forms studied' : qs ? 'Question forms studied' : cj ? 'Conjunctions and forms studied' : pr ? 'Uses studied' : aa ? 'Word forms studied' : nd ? 'Noun forms studied' : 'Verb forms studied'}</div>
              <div class="t-note">${fmtNum(st.answered)} ${st.answered === 1 ? 'question' : 'questions'} answered · listed in Seen</div>
            </button>
            <button class="tile" data-to="learned">
              <span class="t-chev">${ICON.chev}</span>
              <div class="t-num">${fmtNum(st.complete)}</div>
              <div class="t-label">${dr ? 'Sentences and forms learnt' : qs ? 'Question forms learnt' : cj ? 'Conjunctions and forms learnt' : pr ? 'Uses learnt' : aa ? 'Complete words learnt' : nd ? 'Complete nouns learnt' : 'Complete verbs learnt'}</div>
              <div class="t-note">${pr ? 'answered right 3 times in a row' : aa ? 'every form of an adjective, or an adverb' : nd ? 'every form: singular, plural, feminine' : `every form, in all ${V.TENSES.length} tenses`} · listed in Done</div>
            </button>
            <button class="tile" data-to="incorrect">
              <span class="t-chev">${ICON.chev}</span>
              <div class="t-num">${fmtNum(st.wrong)}</div>
              <div class="t-label">Incorrect answers</div>
              <div class="t-note">still wrong after all tries · see Incorrect Answers</div>
            </button>
          </div>

          <section class="chart" data-chart="days">
            <h2 class="chart-h">Questions per ${unitWord}</h2>
            <div class="legend"><span><i style="background:${CORRECT_C}"></i>Correct</span><span><i style="background:${WRONG_C}"></i>Incorrect</span></div>
            ${barChart(dayBars, { xLabel: dayX })}
            <p class="chart-cap muted"></p>
          </section>

          <section class="chart" data-chart="tenses">
            <h2 class="chart-h">${pr ? 'Questions by group' : aa ? 'Questions by kind' : nd ? 'Questions by determiner' : 'Questions by tense'}</h2>
            ${barChart(tenseBars, { xLabel: b => b.name, rotate: true, values: true, h: 230 })}
            <p class="chart-cap muted"></p>
          </section>
        </div>
      </div>`);
    $('[data-act="close"]', node).onclick = () => go('quiz');
    $$('[data-r]', node).forEach(b => b.onclick = () => { range = b.dataset.r; render(); });
    $$('[data-to]', node).forEach(b => b.onclick = () => { listKey = b.dataset.to; listSearch = ''; listFrom = 'progress'; go('list'); });
    const total = st.answered;
    wireChart($('[data-chart="days"]', node), dayBars, empty ? 'No questions answered yet.' : `Tap a bar to see that ${unitWord}. ${fmtNum(total)} answered in all.`);
    wireChart($('[data-chart="tenses"]', node), tenseBars, empty ? 'No questions answered yet.' : pr ? 'Tap a bar to see that group.' : aa ? 'Tap a bar to see that kind.' : nd ? 'Tap a bar to see that determiner.' : 'Tap a bar to see that tense.');
    return node;
  }

  /* ---------------- Boot ---------------- */
  // If an update was only partly uploaded, say which file is missing instead of failing silently
  function missingFiles() {
    const out = [];
    if (!window.VERB_DATA) out.push('verbs-data.js');
    if (!window.AA_DATA) out.push('adjadv-data.js');
    if (!window.GUIDE || !window.GUIDE.adjs) out.push('guide.js');
    if (!window.AdjAdv) out.push('adjadv.js');
    if (!window.PREP_DATA) out.push('preps-data.js');
    if (!window.Preps) out.push('preps.js');
    if (!window.GUIDE || !window.GUIDE.preps) out.push('guide-preps.js');
    if (!window.CONJ_DATA) out.push('conj-data.js');
    if (!window.Conj) out.push('conj.js');
    if (!window.GUIDE || !window.GUIDE.conj) out.push('guide-conj.js');
    if (!window.QUES_DATA) out.push('ques-data.js');
    if (!window.Ques) out.push('ques.js');
    if (!window.GUIDE || !window.GUIDE.ques) out.push('guide-ques.js');
    if (!window.Drills) out.push('drills.js');
    if (!window.NEG_DATA) out.push('neg-data.js');
    if (!window.REL_DATA) out.push('rel-data.js');
    if (!window.COMP_DATA) out.push('comp-data.js');
    if (!window.GUIDE || !window.GUIDE.neg) out.push('guide-neg.js');
    if (!window.GUIDE || !window.GUIDE.rel) out.push('guide-rel.js');
    if (!window.GUIDE || !window.GUIDE.comp) out.push('guide-comp.js');
    if (!window.LESSONS) out.push('lessons-data.js');
    if (!window.Verbs) out.push('verbs.js');
    if (!window.Sentences) out.push('sentences.js');
    if (!window.GUIDE) out.push('guide.js');
    if (!window.NOUN_DATA) out.push('nouns-data.js');
    if (!window.Nouns) out.push('nouns.js');
    if (!window.LEVELS) out.push('levels.js');
    if (window.GUIDE && !window.GUIDE.nouns) out.push('guide.js (an older version is on the site)');
    if (window.Verbs && window.Verbs.VERBS.length && !window.Verbs.VERBS.some(v => v.pats)) out.push('verbs-data.js (an older version is on the site)');
    return out;
  }
  // Service worker: check for a new version every time the app is opened or brought back,
  // and reload once when a new version takes over.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    const hadController = !!navigator.serviceWorker.controller;
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !reloaded) { reloaded = true; location.reload(); }
    });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
  }
  const missing = missingFiles();
  if (missing.length) {
    document.getElementById('app').innerHTML = `<main class="screen home"><header class="home-head"><h1>Apprenons le français&nbsp;!</h1><div class="rule"></div></header>
      <p><strong>Some app files are missing or out of date:</strong></p><ul>${missing.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
      <p class="muted">Upload all the files from the latest zip to your site, then open the app again while online.</p></main>`;
    return;
  }
  render();
  setTimeout(loadDefs, 1500); // meanings load quietly once the app is up
  setTimeout(loadNDefs, 2500);
})();
