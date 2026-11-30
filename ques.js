/* Apprenons le français ! — questions (MIT licence)
   Turns ques-data.js into questions in three registers (familiar, standard, formal): blanks, wrong answers, tiles,
   Change the Form and Ask the Question. */
(function (root) {
  'use strict';
  const V = root.Verbs || (typeof require !== 'undefined' ? require('./verbs.js') : null);
  const PR = root.Preps || (typeof require !== 'undefined' ? require('./preps.js') : null);
  const D = root.QUES_DATA || { W: '', Q: '', A: '' };
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const ap = s => s.replace(/’/g, "'");
  const low = s => ap(s).toLowerCase();
  const enq = s => s.replace(/'/g, '’'); // English apostrophes

  /* ---------- Groups and registers ---------- */
  const GROUPS = [
    { id: 'yn', label: 'Yes or no questions', sub: 'Tu viens ? · Est-ce que tu viens ? · Viens-tu ?', level: 'A1', color: '#542287', topic: 'oui ou non' },
    { id: 'qw', label: 'Question words', sub: 'qui, que, où, quand, comment, pourquoi, combien, quel', level: 'A1', color: '#874C22', topic: 'mots interrogatifs' },
    { id: 'answer', label: 'Answering', sub: 'oui, si, non · moi aussi, moi non plus', level: 'A1', color: '#4C8722', topic: 'répondre' },
    { id: 'indirect', label: 'Indirect questions', sub: 'Je me demande s’il vient · Dis-moi où tu habites', level: 'B1', color: '#1F6B5C', topic: 'questions indirectes' },
  ];
  const GROUP = Object.fromEntries(GROUPS.map(g => [g.id, g]));
  const REGS = ['fam', 'std', 'frm'];
  const REG = {
    fam: { label: 'familiar', how: 'intonation', level: 'A1' },
    std: { label: 'standard', how: 'est-ce que', level: 'A1' },
    frm: { label: 'formal', how: 'inversion', level: 'A2' },
  };

  /* ---------- Words ---------- */
  const WORDS = [], BY_ID = {};
  D.W.split('\n').forEach(line => {
    if (!line.trim()) return;
    const [w, en, group, level, conf] = line.split('|').map(x => x.trim());
    const x = { id: ap(w), w: ap(w), en: enq(en), group, level, confused: conf ? conf.split(',').map(s => ap(s.trim())).filter(Boolean) : [] };
    WORDS.push(x); BY_ID[x.id] = x;
  });
  const QUEL = ['quel', 'quelle', 'quels', 'quelles'], LEQUEL = ['lequel', 'laquelle', 'lesquels', 'lesquelles'];
  // the word a blank practises: "Quelle" → quel, "est-ce qu'" → est-ce que, "s'" → si
  function wordOf(blank) {
    let w = low(blank).trim();
    if (QUEL.includes(w)) return 'quel';
    if (LEQUEL.includes(w)) return 'lequel';
    w = w.replace(/qu'$/, 'que').replace(/ d'$/, ' de').replace(/^d'où$/, 'où').replace(/^s'$/, 'si');
    return BY_ID[w] ? w : null;
  }

  /* ---------- Items ---------- */
  const strip = s => s.replace(/[[\]]/g, '');
  const ITEMS = [];
  D.Q.split('\n').forEach(line => {
    if (!line.trim() || line.startsWith('#')) return;
    line = line.replace(/\s*\|\s*$/, '');
    const [group, wordCue, to, en, fam, std, frm, answer] = line.split(' | ').map(x => (x || '').trim());
    const [word, cue] = wordCue.split(':');
    const forms = {};
    [['fam', fam], ['std', std], ['frm', frm]].forEach(([r, f]) => { forms[r] = !f || f === '-' ? null : f.split(' / ').map(ap); });
    ITEMS.push({ i: ITEMS.length, src: 'Q', group, word: word === '-' ? null : ap(word), cue: cue || (BY_ID[ap(word)] || {}).en || '', to: to === '-' ? null : to, en: enq(en),
      forms, answer: answer ? ap(answer) : null });
  });
  D.A.split('\n').forEach(line => {
    if (!line.trim() || line.startsWith('#')) return;
    const [group, word, cue, fr, en, wrong] = line.split(' | ').map(x => (x || '').trim());
    ITEMS.push({ i: ITEMS.length, src: 'A', group, word: ap(word), cue: enq(cue), en: enq(en), fr: ap(fr), wrong: wrong ? wrong.split(',').map(x => ap(x.trim())) : [] });
  });
  // the registers an item can be asked in (with a blank, or as a whole question)
  const blankRegs = it => (it.src === 'A' ? [null] : REGS.filter(r => it.forms[r] && /\[/.test(it.forms[r][0])));
  const wholeRegs = it => (it.src === 'A' ? [] : REGS.filter(r => it.forms[r]));

  /* ---------- Fill in the blank, Multiple choice, Drag and drop ---------- */
  const join = (a, b) => (!a ? b : !b ? a : /'$/.test(a) || /^[-.,)]/.test(b) ? a + b : a + ' ' + b);
  function build(it, reg) {
    const text = it.src === 'A' ? it.fr : it.forms[reg][0];
    const m = text.match(/\[([^\]]+)\]/);
    const before = text.slice(0, m.index).trim(), after = text.slice(m.index + m[0].length).trim();
    const blank = m[1];
    const sp = (a, b) => (!a ? b : !b ? a : /'$/.test(a) ? a + b : a + ' ' + b);
    const full = sp(sp(before, blank), after);
    const acc = [blank, blank.replace(/'/g, '’')];
    const wordId = wordOf(blank) || (it.word && BY_ID[it.word] ? it.word : null);
    const o = { it, mode: 'b', reg, group: it.group, before, blank, after, english: it.en, cue: it.cue, wordId, word: BY_ID[wordId],
      key: (wordId || 'yn') + '|' + (reg || '-'),
      ans: { blank, full, acceptBlank: [...new Set(acc)], acceptFull: [...new Set(acc.map(x => sp(sp(before, x), after)))] } };
    // a formal yes-or-no question shows the familiar one as its hint
    if (it.src === 'Q' && !wordId && it.forms.fam) o.same = it.forms.fam[0];
    o.links = PR ? PR.links({ before, after }) : [];
    return o;
  }
  const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœæh]/i;
  const elide = (w, next) => (/que$/i.test(w) && VOWEL.test(next || '') ? w.slice(0, -1) + "'" : /(^|\s)de$/i.test(w) && VOWEL.test(next || '') ? w.slice(0, -1) + "'" : w);
  // wrong inversions: "Parle-t-il" → "Parle-il", "Parle-t'il", "Il-parle"
  function badInversions(x) {
    const m = x.match(/^(.*?)(-t-|-)(je|tu|il|elle|on|nous|vous|ils|elles)$/i);
    if (!m) return [];
    const [, verb, mid, pro] = m, isCap = /^[A-ZÀ-Ý]/.test(x);
    const c = s => (isCap ? cap(s) : s);
    return [mid === '-t-' ? verb + '-' + pro : verb + '-t-' + pro, verb + "-t'" + pro, c(pro.toLowerCase() + '-' + verb.toLowerCase())];
  }
  function options(q, n = 3) {
    const out = [], seen = new Set(q.ans.acceptBlank.map(V.norm));
    const take = x => { if (!x) return; const k = V.norm(x); if (!seen.has(k)) { seen.add(k); out.push(x); } };
    const lead = !q.before || /^[—-]\s*$/.test(q.before.split(' ').pop()) || /[?!.]\s*—?$/.test(q.before);
    const style = x => (lead ? cap(x) : x);
    const b = low(q.blank);
    if (QUEL.includes(b)) QUEL.forEach(x => take(style(x)));
    else if (LEQUEL.includes(b)) LEQUEL.forEach(x => take(style(x)));
    else if (/-/.test(q.blank) && !q.wordId) badInversions(q.blank).forEach(take);
    if (q.it.wrong) q.it.wrong.forEach(x => take(style(x)));
    (q.word ? q.word.confused : []).forEach(c => { if (out.length < n) take(style(elide(c, q.after))); });
    const fallback = q.group === 'answer' ? ['oui', 'si', 'non', 'moi aussi', 'moi non plus'] : ['quoi', 'qui', 'où', 'quand', 'comment'];
    if (out.length < n) fallback.forEach(c => { if (out.length < n) take(style(elide(c, q.after))); });
    return out.slice(0, n);
  }
  // tiles: words of the answer, with the inverted pronoun as its own tile ("Parle", "-t-", "il")
  function toks(s) {
    const out = [];
    s.split(' ').forEach((w, i) => {
      const inv = w.match(/^(.+?)(-t-|-)(je|tu|il|elle|on|nous|vous|ils|elles)$/i);
      const parts = inv ? [inv[1], inv[2] === '-t-' ? '-t-' : '-' + inv[3]].concat(inv[2] === '-t-' ? [inv[3]] : []) : (w.match(/[^']+'|[^']+$/g) || [w]);
      parts.forEach((t, j) => out.push({ t, sep: j || !i ? '' : ' ' }));
    });
    return out;
  }
  function tiles(q) {
    const tk = toks(q.blank);
    const have = new Set(tk.map(x => V.norm(x.t))), extras = [];
    options(q, 6).forEach(o => toks(o).forEach(x => { const k = V.norm(x.t); if (!have.has(k)) { have.add(k); extras.push(x.t); } }));
    if (tk.length > 1 && !q.wordId && /-/.test(q.blank)) ["-t'", '-t-'].forEach(t => { if (!have.has(t)) { have.add(t); extras.push(t); } });
    return { slots: tk.map(x => [x.t]), seps: tk.map(x => x.sep), whole: true, extras: V.shuffle(extras).slice(0, tk.length >= 3 ? 3 : 4) };
  }

  /* ---------- Change the Form and Ask the Question: the question in pieces ---------- */
  const UNITS = ["qu'est-ce que", "qu'est-ce qu'", "qu'est-ce qui", "qui est-ce que", "qui est-ce qu'", "qui est-ce qui", "est-ce que", "est-ce qu'", 'combien de', "combien d'"];
  const SPECIAL = new Set(UNITS.concat(['qui', 'que', 'quoi', 'où', "d'où", 'quand', 'comment', 'pourquoi', 'combien', 'à', 'de', 'avec', 'dans']).concat(QUEL, LEQUEL));
  const glue = ws => ws.reduce((a, x) => (!a ? x : /'$/.test(a) ? a + x : a + ' ' + x), '');
  function chunks(sentence) {
    // words; qu' and d' come apart from the next word so that est-ce qu' is one piece
    let w = [];
    sentence.split(' ').forEach(x => { const m = x.match(/^(.*\b(?:qu|d)')(.+)$/i); if (m && !/^d'où$/i.test(x)) w.push(m[1], m[2]); else w.push(x); });
    // glue the multi-word units: est-ce que, qu'est-ce que, combien de
    const out = [];
    for (let i = 0; i < w.length; i++) {
      // try units of 2 to 4 words, joined without a space after an apostrophe
      let hit = 0;
      for (let p = 4; p >= 2 && !hit; p--) { const cand = glue(w.slice(i, i + p)); if (w.length - i >= p && UNITS.includes(low(cand))) { out.push(cand); hit = p; } }
      if (hit) i += hit - 1; else out.push(w[i]);
    }
    // the question mark goes with the word before it
    for (let i = out.length - 1; i > 0; i--) if (/^[?!]$/.test(out[i])) { out[i - 1] += ' ' + out[i]; out.splice(i, 1); }
    // at most six pieces: join the end of the sentence together
    while (out.length > 6) {
      const a = out[out.length - 2];
      if (SPECIAL.has(low(a)) || /-(t-)?(je|tu|il|elle|on|nous|vous|ils|elles)\b/i.test(a)) break;
      out.splice(out.length - 2, 2, a + ' ' + out[out.length - 1]);
    }
    return out;
  }
  const sepsOf = cs => cs.map((c, i) => (!i || /^[?!,.]/.test(c) || /'$/.test(cs[i - 1]) ? '' : ' '));
  function pieces(it, target, regs) {
    const sent = strip(it.forms[target][0]);
    const cs = chunks(sent);
    const have = new Set(cs.map(c => low(c)));
    const other = [], mist = [];
    regs.filter(r => r !== target && it.forms[r]).forEach(r => it.forms[r].forEach(f => chunks(strip(f)).forEach(c => { if (!have.has(low(c))) { have.add(low(c)); other.push(c); } })));
    cs.forEach(c => {
      badInversions(c.replace(/ [?!]$/, '')).forEach(b => { const x = /[?!]$/.test(c) ? b + ' ?' : b; if (!have.has(low(x))) { have.add(low(x)); mist.push(x); } });
      const swaps = { 'est-ce que': "qu'est-ce que", "est-ce qu'": "qu'est-ce qu'", "qu'est-ce que": 'est-ce que', "qu'est-ce qui": "qu'est-ce que", quoi: 'que', que: 'quoi' };
      const l = low(c);
      if (swaps[l]) { const x = /^[A-ZÀ-Ý]/.test(c) ? cap(swaps[l]) : swaps[l]; if (!have.has(low(x))) { have.add(low(x)); mist.push(x); } }
    });
    const extras = V.shuffle(other).slice(0, 3).concat(V.shuffle(mist).slice(0, 3));
    if (extras.length < 3) ['est-ce', 'quoi', 'que'].forEach(x => { if (extras.length < 3 && !have.has(x)) { have.add(x); extras.push(x); } });
    return { slots: cs.map(c => [c]), seps: sepsOf(cs), whole: true, extras };
  }
  function asWhole(it, target, regs, mode, srcReg) {
    const full = strip(it.forms[target][0]);
    const acceptFull = it.forms[target].map(strip);
    const src = mode === 'change' ? [strip(it.forms[srcReg][0])] : [it.answer];
    const o = { it, mode, reg: target, srcReg, group: it.group, src, english: it.en, to: it.to, cue: '', wordId: it.word && BY_ID[it.word] ? it.word : null,
      before: '', after: '', blank: full, ans: { blank: full, full, acceptBlank: acceptFull, acceptFull }, tiles: pieces(it, target, regs) };
    o.word = BY_ID[o.wordId];
    o.key = (o.wordId || 'yn') + '|' + target;
    o.links = PR ? PR.links({ before: strip(src.join(' ')), after: '' }) : [];
    return o;
  }
  const buildChange = (it, srcReg, target, regs) => asWhole(it, target, regs, 'change', srcReg);
  const buildAsk = (it, target, regs) => asWhole(it, target, regs, 'ask');

  /* ---------- Keys ---------- */
  const parseKey = k => { const [id, r] = k.split('|'); return { id, r }; };
  const keyLabel = (id, r) => (id === 'yn' ? 'yes or no question' : id) + (REG[r] ? ' · ' + REG[r].label : '');
  // a question word's example in all three registers (for its page)
  const exampleOf = id => ITEMS.find(it => it.src === 'Q' && REGS.every(r => it.forms[r]) && it.group === 'qw'
    && REGS.some(r => wordOf((it.forms[r][0].match(/\[([^\]]+)\]/) || [])[1] || '') === id));

  const API = { GROUPS, GROUP, REGS, REG, WORDS, BY_ID, ITEMS, wordOf, blankRegs, wholeRegs, build, options, tiles, buildChange, buildAsk, chunks, parseKey, keyLabel, exampleOf, strip, QUEL, LEQUEL };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Ques = API;
})(typeof window !== 'undefined' ? window : globalThis);
