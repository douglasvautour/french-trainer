/* Apprenons le français ! — the engine behind Negation, Relative Pronouns and Comparisons (MIT licence).
   Each module's data (neg-data.js, rel-data.js, comp-data.js) has sentences with a blank and one "whole sentence"
   question type: Make it Negative, Join the Sentences or Make the Comparison. */
(function (root) {
  'use strict';
  const V = root.Verbs || (typeof require !== 'undefined' ? require('./verbs.js') : null);
  const PR = root.Preps || (typeof require !== 'undefined' ? require('./preps.js') : null);
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const ap = s => s.replace(/’/g, "'");
  const enq = s => s.replace(/'/g, '’');

  const CONFIG = {
    ng: {
      data: 'NEG_DATA', name: 'Negation', what: 'negative word', tag: 'neg',
      whole: { id: 'neg', label: 'Make it Negative', help: 'Put the pieces in order to make the sentence.' },
      tenses: { pres: ['Present', 'A1', 'Je ne mange pas.'], pc: ['Passé composé', 'A1', 'Je n’ai pas mangé. Je n’ai vu personne.'], fut: ['Futur and futur proche', 'A2', 'Je ne viendrai pas. Je ne vais pas venir.'] },
      reg: true,
      groups: [
        { id: 'pas', label: 'Basic Negation', sub: 'not, not any', level: 'A1', color: '#872222', topic: 'négation de base' },
        { id: 'others', label: 'Other Negative Words', sub: 'never, no longer, not yet, nothing, nobody', level: 'A2', color: '#542287', topic: 'autres négations' },
        { id: 'more', label: 'Less Common Negatives', sub: 'only, not a single, nowhere, neither … nor', level: 'B1', color: '#225D87', topic: 'négations moins courantes' },
        { id: 'order', label: 'Where the Words Go', sub: 'compound tenses, pronouns, infinitives', level: 'A2', color: '#874C22', topic: 'ordre des mots' },
        { id: 'short', label: 'Short Answers', sub: 'Nobody. Never! Me neither.', level: 'A2', color: '#4C8722', topic: 'réponses courtes' },
      ],
    },
    rl: {
      data: 'REL_DATA', name: 'Relative Pronouns', what: 'relative pronoun', tag: 'rel',
      whole: { id: 'join', label: 'Join the Sentences', help: 'Put the pieces in order to make one sentence.' },
      tenses: { pres: ['Present', 'A1', 'le livre que je lis'], pc: ['Passé composé', 'A1', 'le livre que j’ai lu'], other: ['Imparfait and futur', 'A2', 'le parc où je jouais, le moment où tu arriveras'] },
      groups: [
        { id: 'basic', label: 'Basic Relatives', sub: 'the friend who…, the book that…', level: 'A2', color: '#872222', topic: 'relatifs de base' },
        { id: 'place', label: 'Places and Times', sub: 'the town where…, the day when…', level: 'A2', color: '#542287', topic: 'lieux et moments' },
        { id: 'de', label: 'Of Which and Whose', sub: 'the book I talked about, the friend whose father…', level: 'B1', color: '#225D87', topic: 'possession et compléments' },
        { id: 'what', label: 'What, Without a Noun', sub: 'what I want, what’s happening', level: 'B1', color: '#874C22', topic: 'sans nom' },
        { id: 'prep', label: 'After a Preposition', sub: 'the friend I’m leaving with, the table I put it on', level: 'B2', color: '#4C8722', topic: 'après une préposition' },
        { id: 'agree', label: 'Past Participle Agreement', sub: 'the apples (that) I ate', level: 'B1', color: '#1F6B5C', topic: 'accord' },
      ],
    },
    cp: {
      data: 'COMP_DATA', name: 'Comparisons', what: 'comparison word', tag: 'comp',
      whole: { id: 'cmp', label: 'Make the Comparison', help: 'Put the pieces in order to make the comparison.' },
      groups: [
        { id: 'adj', label: 'Comparing Qualities', sub: 'taller than, as fast as', level: 'A2', color: '#872222', topic: 'qualités' },
        { id: 'adv', label: 'Comparing Actions', sub: 'faster than, as much as', level: 'A2', color: '#542287', topic: 'actions' },
        { id: 'noun', label: 'Comparing Amounts', sub: 'more books than, as many friends as', level: 'A2', color: '#225D87', topic: 'quantités' },
        { id: 'sup', label: 'The Most and the Least', sub: 'the tallest, the most interesting', level: 'B1', color: '#874C22', topic: 'superlatifs' },
        { id: 'irreg', label: 'Irregular Forms', sub: 'better, the best, worse', level: 'B1', color: '#4C8722', topic: 'formes irrégulières' },
        { id: 'same', label: 'Same and Different', sub: 'the same as, more and more', level: 'B1', color: '#1F6B5C', topic: 'égalité et différence' },
      ],
    },
  };
  // hint tags and their short labels
  const TAGS = { neg: ['negative word', 'neg'], rel: ['relative pronoun', 'rel'], comp: ['comparison', 'comp'], adj: ['adjective', 'adj'], noun: ['noun', 'noun'],
    verb: ['verb', 'verb'], pron: ['pronoun', 'pron'], inf: ['infinitive', 'inf'] };
  const parseHint = h => (!h || h === '-' ? [] : h.split(' ; ').map(p => { const m = p.match(/^(\w+):(.*)$/); return m && TAGS[m[1]] ? { tag: m[1], text: enq(m[2]) } : { tag: null, text: enq(p) }; }));
  const join = (a, b) => (!a ? b : !b ? a : /'$/.test(a) ? a + b : a + ' ' + b);
  const glueChunks = cs => cs.map((c, i) => (!i || /^[,.!?]/.test(c) || /'$/.test(cs[i - 1]) ? '' : ' '));

  function make(key) {
    const cfg = CONFIG[key];
    const D = root[cfg.data] || { W: '', B: '', J: '' };
    const GROUPS = cfg.groups, GROUP = Object.fromEntries(GROUPS.map(g => [g.id, g]));
    const WORDS = [], BY_ID = {};
    D.W.split('\n').forEach(line => {
      if (!line.trim()) return;
      const [w, en, group, level, conf] = line.split('|').map(x => x.trim());
      const x = { id: ap(w), w: ap(w), en: enq(en), group, level, confused: conf ? conf.split(',').map(s => ap(s.trim())).filter(Boolean) : [] };
      WORDS.push(x); BY_ID[x.id] = x;
    });
    const tagsOf = t => (t && t !== '-' ? t.split(/\s+/) : []);
    const ITEMS = [];
    D.B.split('\n').forEach(line => {
      if (!line.trim() || line.startsWith('#')) return;
      const [group, word, tags, hint, fr, en, wrong] = line.split(' | ').map(x => (x || '').trim());
      ITEMS.push({ i: ITEMS.length, kind: 'b', group, word: ap(word), tags: tagsOf(tags), hint: parseHint(hint), fr: ap(fr), en: enq(en), wrong: wrong ? wrong.split(',').map(x => ap(x.trim())) : [] });
    });
    D.J.split('\n').forEach(line => {
      if (!line.trim() || line.startsWith('#')) return;
      const [word, group, tags, instr, src, ans, extra, en, alts] = line.split(' | ').map(x => (x || '').trim());
      const [iw, ien, say] = instr.split('|');
      const it = { i: ITEMS.length, kind: 'w', group, word: ap(word), tags: tagsOf(tags), instr: { w: iw, en: enq(ien || ''), say: say === 'say' }, en: enq(en),
        chunks: ans.split(' + ').map(ap), extras: extra.split(' + ').map(ap), alts: alts ? alts.split(' / ').map(ap) : [] };
      if (key === 'cp') it.facts = src.split(' ; ').map(f => { const [n, v] = f.split(' = '); return { n: ap(n.trim()), v: (v || '').trim() }; });
      else it.src = src.split(' / ').map(ap);
      ITEMS.push(it);
    });

    // a sentence with a blank
    function build(it) {
      const m = it.fr.match(/\[([^\]]+)\]/);
      const before = it.fr.slice(0, m.index).trim(), after = it.fr.slice(m.index + m[0].length).trim();
      const acc = m[1].split('/');
      const blank = acc[0];
      const sp = (a, b) => (!a ? b : !b ? a : /'$/.test(a) || /^[.,!?]/.test(b) && b.length === 1 ? a + b : a + ' ' + b);
      const accept = [...new Set(acc.concat(acc.map(x => x.replace(/'/g, '’'))))];
      const o = { it, mode: 'b', group: it.group, before, blank, after, english: it.en, hint: it.hint, wordId: BY_ID[it.word] ? it.word : null, word: BY_ID[it.word],
        key: it.word + '|' + it.group,
        ans: { blank, full: sp(sp(before, blank), after), acceptBlank: accept, acceptFull: accept.map(x => sp(sp(before, x), after)) } };
      o.links = PR ? PR.links({ before, after }) : [];
      return o;
    }
    function options(q, n = 3) {
      const out = [], seen = new Set(q.ans.acceptBlank.map(V.norm));
      const take = x => { if (!x) return; const k = V.norm(x); if (!seen.has(k)) { seen.add(k); out.push(x); } };
      const lead = !q.before || /—\s*$/.test(q.before);
      q.it.wrong.forEach(take);
      (q.word ? q.word.confused : []).forEach(c => { if (out.length < n) take(lead ? cap(c) : c); });
      return out.slice(0, n);
    }
    const toks = s => s.split(' ').flatMap((w, i) => (w.match(/[^']+'|[^']+$/g) || [w]).map((t, j) => ({ t, sep: j || !i ? '' : ' ' })));
    function tiles(q) {
      const tk = toks(q.blank);
      const have = new Set(tk.map(x => V.norm(x.t))), extras = [];
      options(q, 6).forEach(o => toks(o).forEach(x => { const k = V.norm(x.t); if (!have.has(k)) { have.add(k); extras.push(x.t); } }));
      return { slots: tk.map(x => [x.t]), seps: tk.map(x => x.sep), whole: true, extras: V.shuffle(extras).slice(0, tk.length >= 3 ? 4 : 4) };
    }
    // a whole sentence built from pieces
    function buildWhole(it) {
      const seps = glueChunks(it.chunks);
      const full = it.chunks.map((c, i) => seps[i] + c).join('');
      const acceptFull = [full].concat(it.alts);
      const o = { it, mode: cfg.whole.id, group: it.group, before: '', after: '', blank: full, english: it.en, wordId: BY_ID[it.word] ? it.word : null, word: BY_ID[it.word],
        src: it.src || null, facts: it.facts || null, instr: it.instr, key: it.word + '|' + it.group,
        ans: { blank: full, full, acceptBlank: acceptFull, acceptFull },
        tiles: { slots: it.chunks.map(c => [c]), seps, whole: true, extras: it.extras.slice() } };
      o.links = PR ? PR.links({ before: (it.src || []).join(' '), after: '' }) : [];
      return o;
    }
    const parseKey = k => { const [id, g] = k.split('|'); return { id, g }; };
    const examplesOf = id => ITEMS.filter(it => it.kind === 'b' && it.word === id && !it.tags.includes('fam'));
    return { key, cfg, GROUPS, GROUP, WORDS, BY_ID, ITEMS, TAGS, build, options, tiles, buildWhole, parseKey, examplesOf };
  }

  const API = { CONFIG, TAGS, make };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Drills = API;
})(typeof window !== 'undefined' ? window : globalThis);
