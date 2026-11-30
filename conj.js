/* Apprenons le français ! — conjunctions (MIT licence)
   Turns the patterns in conj-data.js into questions: the conjunction (with qu', s' and d' where needed) or the verb
   after it (Form Matching), wrong answers, tiles, and the pieces of Join the Sentences. */
(function (root) {
  'use strict';
  const V = root.Verbs || (typeof require !== 'undefined' ? require('./verbs.js') : null);
  const PR = root.Preps || (typeof require !== 'undefined' ? require('./preps.js') : null);
  const D = root.CONJ_DATA || { W: '', S: '', J: '' };
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const ap = s => s.replace(/’/g, "'");
  const low = s => ap(s).toLowerCase();

  /* ---------- Groups ---------- */
  const GROUPS = [
    { id: 'join', label: 'Joining words', sub: 'et, ou, mais, donc, car, ni … ni', level: 'A1', color: '#872222', topic: 'liaison' },
    { id: 'time', label: 'Time', sub: 'quand, pendant que, dès que, avant que…', level: 'A2', color: '#542287', topic: 'temps' },
    { id: 'cause', label: 'Cause and result', sub: 'parce que, puisque, comme, donc, alors', level: 'A2', color: '#874C22', topic: 'cause et conséquence' },
    { id: 'contrast', label: 'Contrast', sub: 'pourtant, alors que, bien que, même si', level: 'B1', color: '#225D87', topic: 'opposition' },
    { id: 'cond', label: 'Condition', sub: 'si, à condition que, à moins que, au cas où', level: 'B1', color: '#4C8722', topic: 'condition' },
    { id: 'purpose', label: 'Purpose', sub: 'pour que, afin que, de peur que', level: 'B1', color: '#1F6B5C', topic: 'but' },
    { id: 'que', label: 'Saying, Thinking and Comparing', sub: 'je pense que…, plus … que, comme', level: 'A2', color: '#7A4A12', topic: 'dire, penser, comparer' },
    { id: 'pairs', label: 'Preposition and Conjunction Pairs', sub: 'avant de / avant que, malgré / bien que…', level: 'B1', color: '#6A3A82', topic: 'préposition et conjonction' },
  ];
  const GROUP = Object.fromEntries(GROUPS.map(g => [g.id, g]));
  const USE_GROUP = {
    'et-ou-mais': 'join', 'donc-car': 'join', ni: 'join', 'join-np': 'join',
    quand: 'time', 'pendant-que': 'time', 'des-que': 'time', 'avant-que': 'time',
    'parce-que': 'cause', 'donc-alors': 'cause',
    pourtant: 'contrast', 'alors-que': 'contrast', 'bien-que': 'contrast',
    si: 'cond', 'a-condition': 'cond', 'pour-que': 'purpose', 'de-peur-que': 'purpose',
    'que-verb': 'que', compare: 'que', 'pair-table': 'pairs',
  };
  const MOOD_NAME = { I: 'indicative', S: 'subjunctive', C: 'conditional' };

  /* ---------- Words ---------- */
  const WORDS = [], BY_ID = {};
  D.W.split('\n').forEach(line => {
    if (!line.trim()) return;
    const [w, kind, en, group, mood, level, twin, conf] = line.split('|').map(x => x.trim());
    const x = { id: ap(w), w: ap(w), kind, en, group, mood, level, twin: twin ? ap(twin) : '', confused: conf ? conf.split(',').map(s => ap(s.trim())).filter(Boolean) : [] };
    WORDS.push(x); BY_ID[x.id] = x;
  });

  /* ---------- Joining to the next word: qu', s', d' ---------- */
  const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœæ]/i;
  function elide(w, next) {
    next = (next || '').trim();
    if (/que$/i.test(w) && VOWEL.test(next)) return w.slice(0, -1) + "'";
    if (/(^|\s)si$/i.test(w) && /^ils?\b/i.test(next)) return w.slice(0, -1) + "'";
    if (/(^|\s)de$/i.test(w) && VOWEL.test(next)) return w.slice(0, -1) + "'";
    return w;
  }
  const join = (a, b) => (!a ? b : !b ? a : /'$/.test(a) || /^[-.,!?)]/.test(b) || /^-/.test(b) ? a + b : a + ' ' + b);

  /* ---------- Patterns ---------- */
  const TAG = /<([^|>]+)\|([^|>]+)\|([^|>]+)>/g;
  const PATTERNS = [];
  D.S.split('\n').forEach(line => {
    if (!line.trim() || line.startsWith('#')) return;
    const [use, mood, cue, fr, en, wrong] = line.split(' | ').map(x => x.trim());
    const m = fr.match(/\[([^\]]+)\]/);
    const acc = m[1].split('/').map(x => ap(x.trim()));
    const wordId = low(acc[0]);
    const tags = [...fr.matchAll(TAG)].map(t => ({ inf: t[1], tense: t[2], pron: t[3] }));
    PATTERNS.push({ i: PATTERNS.length, use, group: USE_GROUP[use], mood, cue, fr: ap(fr), en, acc, wordId,
      tags, wrong: wrong ? wrong.split(',').map(x => ap(x.trim())).filter(Boolean) : null });
  });
  // a piece that starts with a conjunction needing the subjunctive or conditional (bien qu'il, au cas où)
  const MOODED = () => WORDS.filter(x => x.mood === 'S' || x.mood === 'C').sort((a, b) => b.w.length - a.w.length);
  function moodOfPiece(t) {
    const l = low(t);
    const x = MOODED().find(w => l === w.w || l.startsWith(w.w + ' ') || (/que$/.test(w.w) && l.startsWith(w.w.slice(0, -1) + "'")));
    return x ? x.mood : 'I';
  }
  const JOINS = [];
  D.J.split('\n').forEach(line => {
    if (!line.trim() || line.startsWith('#')) return;
    const [w, use, mood, cue, src, ans, extra, en, alts] = line.split(' | ').map(x => x.trim());
    JOINS.push({ i: JOINS.length, wordId: ap(w), use, group: USE_GROUP[use], mood, cue, src: src.split(' / ').map(ap), chunks: ans.split(' + ').map(ap),
      extras: extra.split(' + ').map(x => { const m = ap(x).match(/^(.*?)\^([SC])$/); return m ? { t: m[1], mood: m[2] } : { t: ap(x), mood: moodOfPiece(ap(x)) }; }), en, alts: alts ? alts.split(' / ').map(ap) : [] });
  });

  /* ---------- Verbs ---------- */
  const PART_EXC = { avoir: 'ayant', savoir: 'sachant', être: 'étant' };
  function participle(v) {
    if (PART_EXC[v.inf]) return PART_EXC[v.inf];
    const f = V.forms(v).imparfait[2][0];
    return f ? f.replace(/ait$/, 'ant') : null;
  }
  const AUX_SUBJ = { ai: 'aie', as: 'aies', a: 'ait', avons: 'ayons', avez: 'ayez', ont: 'aient', suis: 'sois', es: 'sois', est: 'soit', sommes: 'soyons', êtes: 'soyez', sont: 'soient' };
  function formOf(v, tense, pron) {
    if (tense === 'inf') return v.inf;
    if (tense === 'part') return participle(v);
    if (tense.startsWith('person:')) { const p = V.verbPart(v, tense.slice(7), OTHER_PERSON[pron]); return p ? p.canon : null; }
    if (tense === 'subjpast') { const p = V.verbPart(v, 'pc', pron); if (!p) return null; const [aux, ...rest] = p.canon.split(' '); return AUX_SUBJ[aux] ? [AUX_SUBJ[aux]].concat(rest).join(' ') : null; }
    const p = V.verbPart(v, tense, pron);
    return p ? p.canon : null;
  }
  // wrong forms for each answer: other moods first, then the classic mistakes
  const WRONG_TENSES = {
    present: ['subj', 'part', 'inf', 'person'], imparfait: ['subj', 'part', 'inf', 'person'], futur: ['subj', 'cond', 'inf', 'imparfait', 'person'],
    pc: ['subjpast', 'fa', 'inf', 'person'], subj: ['present', 'futur', 'cond', 'inf', 'person'], cond: ['present', 'futur', 'imparfait', 'subj', 'inf'],
  };
  const SI_WRONG = { present: ['futur', 'cond', 'subj', 'person', 'inf'], imparfait: ['cond', 'futur', 'subj', 'person', 'inf'] };
  // the same tense with the wrong person: "tu est", "il font"
  const OTHER_PERSON = { je: 'il', tu: 'il', il: 'ils', elle: 'elles', on: 'ils', nous: 'vous', vous: 'nous', ils: 'il', elles: 'elle' };
  const MOOD_OF_TENSE = { subj: 'S', subjpast: 'S', cond: 'C', cp: 'C' };

  /* ---------- Building a question ---------- */
  // opts: { mode: 'c' (the conjunction) or 'v' (Form Matching), tag: which verb }
  function build(p, opts = {}) {
    const mode = opts.mode === 'v' && p.tags.length ? 'v' : 'c';
    const tagI = mode === 'v' ? (opts.tag != null && opts.tag < p.tags.length ? opts.tag : Math.floor(Math.random() * p.tags.length)) : null;
    // split at the conjunction and the verbs
    const parts = [];
    let rest = p.fr;
    const re = /\[([^\]]+)\]|<([^|>]+)\|([^|>]+)\|([^|>]+)>/g;
    let last = 0, k = 0, mm;
    while ((mm = re.exec(rest))) {
      parts.push({ t: 'text', s: rest.slice(last, mm.index) });
      if (mm[1]) parts.push({ t: 'conj' });
      else parts.push({ t: 'verb', k: k++, inf: mm[2], tense: mm[3], pron: mm[4] });
      last = mm.index + mm[0].length;
    }
    parts.push({ t: 'text', s: rest.slice(last) });
    // the text after each piece, to join que / si / de to it
    const after = i => parts.slice(i + 1).map(x => (x.t === 'text' ? x.s : x.t === 'verb' ? formOf(V.BY_ID[x.inf], x.tense, x.pron) || '' : 'x')).join('');
    const strs = parts.map((x, i) => {
      if (x.t === 'text') return x.s;
      if (x.t === 'conj') return elide(p.acc[0], after(i));
      const v = V.BY_ID[x.inf]; return formOf(v, x.tense, x.pron);
    });
    const bi = parts.findIndex(x => (mode === 'c' ? x.t === 'conj' : x.t === 'verb' && x.k === tagI));
    // glue the pieces with the right spaces
    const glue = arr => arr.filter(x => x != null).join('').replace(/' +/g, "'").replace(/\s+/g, ' ');
    const before = glue(strs.slice(0, bi)).trim(), afterS = glue(strs.slice(bi + 1)).trim();
    const blank = strs[bi];
    const full = cap(join(join(before, blank), afterS)).replace(/\s+([,.])/g, '$1');
    let acceptBlank, verb = null, tense = null;
    if (mode === 'c') acceptBlank = p.acc.map(a => elide(a, afterS));
    else {
      const t = parts[bi]; verb = V.BY_ID[t.inf]; tense = t.tense;
      const vp = V.verbPart(verb, t.tense, t.pron); acceptBlank = vp ? vp.alts : [blank];
    }
    acceptBlank = [...new Set(acceptBlank.concat(acceptBlank.map(x => x.replace(/'/g, '’'))))];
    const capB = x => (before ? x : cap(x));
    const acceptFull = acceptBlank.map(x => cap(join(join(before, capB(x)), afterS)).replace(/\s+([,.])/g, '$1'));
    const word = BY_ID[p.wordId];
    const o = { p, use: p.use, group: p.group, mood: p.mood, mode, tag: tagI, before, blank: capB(blank), after: afterS, english: p.en,
      cue: p.cue, wordId: p.wordId, word, verb, tense, pron: mode === 'v' ? parts[bi].pron : null,
      key: p.wordId + '|' + (mode === 'v' ? tense : 'c'),
      ans: { blank: capB(blank), full, acceptBlank: acceptBlank.map(capB), acceptFull } };
    o.links = PR ? PR.links({ before, after: afterS }) : [];
    return o;
  }

  /* ---------- Wrong answers ---------- */
  // moods: which moods may appear ({ I, S, C }); words that need a mood that's switched off are left out
  function options(q, n = 3, moods = { I: true, S: true, C: true }) {
    const out = [], seen = new Set(q.ans.acceptBlank.map(V.norm));
    const take = x => { if (!x) return; const k = V.norm(x); if (!seen.has(k)) { seen.add(k); out.push(x); } };
    const capIt = x => (q.before ? x : cap(x));
    if (q.mode === 'v') {
      const t = q.tense, isSi = /^si$|^sauf si$/.test(q.wordId) && q.p.tags.length && q.p.mood !== 'S';
      const list = (isSi && SI_WRONG[t]) || WRONG_TENSES[t] || ['present', 'subj', 'inf'];
      const present = formOf(q.verb, 'present', q.pron);
      // forms in a mood that's switched off aren't shown, even as wrong answers
      const allowed = tt => moods[MOOD_OF_TENSE[tt]] !== false;
      const add = tt => { if (out.length >= n || !allowed(tt)) return; const f = formOf(q.verb, tt === 'person' ? 'person:' + t : tt, q.pron); if (t === 'futur' && f === present) return; take(capIt(f)); };
      list.forEach(add);
      ['inf', 'part', 'person', 'imparfait'].forEach(add);
      return out.slice(0, n);
    }
    const ok = w => { const x = BY_ID[low(w)]; return !x || x.mood === '-' || moods[x.mood] !== false; };
    const cands = (q.p.wrong || []).concat(q.word ? q.word.confused : []);
    cands.forEach(c => { if (out.length < n && ok(c)) take(capIt(elide(c, q.after))); });
    if (out.length < n) ['parce que', 'pour que', 'mais', 'donc', 'quand', 'bien que'].forEach(c => { if (out.length < n && ok(c)) take(capIt(elide(c, q.after))); });
    return out.slice(0, n);
  }
  // tiles: one per word of the answer ("parce", "qu'"), plus words from the wrong answers
  const split = s => s.split(' ').flatMap(w => w.match(/[^']+'|[^']+$/g) || [w]);
  function tiles(q, moods) {
    const toks = [];
    q.blank.split(' ').forEach((w, i) => (w.match(/[^']+'|[^']+$/g) || [w]).forEach((t, j) => toks.push({ t, sep: j ? '' : i ? ' ' : '' })));
    const have = new Set(toks.map(x => V.norm(x.t))), extras = [];
    options(q, 6, moods).forEach(o => split(o).forEach(t => { const k = V.norm(t); if (!have.has(k)) { have.add(k); extras.push(t); } }));
    return { slots: toks.map(x => [x.t]), seps: toks.map(x => x.sep), whole: true, extras: V.shuffle(extras).slice(0, toks.length >= 3 ? 3 : 4) };
  }

  /* ---------- Join the Sentences ---------- */
  function buildJoin(j, moods = { I: true, S: true, C: true }) {
    const chunks = j.chunks;
    const seps = chunks.map((c, i) => (!i || /^[,.!?]/.test(c) || /'$/.test(chunks[i - 1]) ? '' : ' '));
    const full = chunks.map((c, i) => seps[i] + c).join('');
    const acceptFull = [full].concat(j.alts);
    const o = { j, use: j.use, group: j.group, mood: j.mood, mode: 'j', wordId: j.wordId, word: BY_ID[j.wordId], cue: j.cue, src: j.src,
      english: j.en, before: '', after: '', blank: full, key: j.wordId + '|j',
      ans: { blank: full, full, acceptBlank: acceptFull, acceptFull },
      tiles: { slots: chunks.map(c => [c]), seps, whole: true, extras: j.extras.filter(x => moods[x.mood] !== false).map(x => x.t) } };
    o.links = PR ? PR.links({ before: j.src.join(' '), after: '' }) : [];
    return o;
  }

  /* ---------- Keys and lists ---------- */
  const parseKey = k => { const [id, m] = k.split('|'); return { id, m }; };
  const MODE_LABEL = { c: 'the conjunction', j: 'Join the Sentences', present: 'présent', imparfait: 'imparfait', futur: 'futur', pc: 'passé composé', subj: 'subjonctif', cond: 'conditionnel' };
  const keyLabel = m => MODE_LABEL[m] ? (m === 'c' || m === 'j' ? MODE_LABEL[m] : 'Form Matching · ' + MODE_LABEL[m]) : m;
  const topicOf = g => (GROUP[g] || {}).topic || '';
  // a word's examples (for its page)
  const examplesOf = id => PATTERNS.filter(p => p.wordId === id || p.acc.some(a => low(a) === id));

  const API = { GROUPS, GROUP, USE_GROUP, WORDS, BY_ID, PATTERNS, JOINS, MOOD_NAME, build, buildJoin, options, tiles, elide, parseKey, keyLabel, topicOf, examplesOf, formOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Conj = API;
})(typeof window !== 'undefined' ? window : globalThis);
