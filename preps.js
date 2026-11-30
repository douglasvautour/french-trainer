/* Apprenons le français ! — prepositions (MIT licence)
   Turns the sentence patterns in preps-data.js into questions: picks the choices, joins à and de with the article
   (au, du, au bord du), chooses en / au / aux / à for countries and cities, and makes wrong answers and tiles. */
(function (root) {
  'use strict';
  const V = root.Verbs || (typeof require !== 'undefined' ? require('./verbs.js') : null);
  const N = root.Nouns || (typeof require !== 'undefined' ? require('./nouns.js') : null);
  const D = root.PREP_DATA || { P: '', C: '', V: '', S: '' };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
  const ap = s => s.replace(/’/g, "'");
  const NONE = '— (nothing)';

  /* ---------- Groups and uses ---------- */
  const GROUPS = [
    { id: 'basic', label: 'Basic Prepositions', sub: 'à, de and en for places, time and more', level: 'A1', color: '#872222' },
    { id: 'place', label: 'Place', sub: 'dans, sur, sous, devant, derrière, entre, chez, contre, vers', level: 'A1', color: '#225D87' },
    { id: 'time', label: 'Time', sub: 'avant, après, pendant, depuis, jusqu’à', level: 'A2', color: '#542287' },
    { id: 'other', label: 'Other prepositions', sub: 'avec, sans, pour, par, sauf, voici', level: 'A1', color: '#1F6B5C' },
    { id: 'comp', label: 'Compound prepositions', sub: 'au bord de, au fond de, au milieu de, à cause de…', level: 'A2', color: '#7A4A12' },
    { id: 'verbs', label: 'Verbs + à, de or nothing', sub: 'commencer à, essayer de, aimer + infinitive…', level: 'A2', color: '#225D87' },
    { id: 'adjs', label: 'Adjectives + à or de', sub: 'content de, prêt à, facile à / facile de', level: 'B1', color: '#6A3A82' },
  ];
  const GROUP = Object.fromEntries(GROUPS.map(g => [g.id, g]));
  const groupOfUse = u => (/^(a|de|en)-/.test(u) ? 'basic' : /^comp-/.test(u) ? 'comp' : /^v-/.test(u) ? 'verbs' : /^adj-/.test(u) ? 'adjs'
    : ['dans', 'sur-sous', 'devant', 'entre', 'chez', 'contre-vers'].includes(u) ? 'place' : ['avant-apres', 'pendant', 'depuis', 'jusque'].includes(u) ? 'time' : 'other');
  // the label above a question names the topic, never the preposition
  const TOPIC = { 'a-place': 'lieux', 'a-contr': 'contractions', 'a-time': 'heures et moments', 'a-trans': 'moyens de transport', 'a-desc': 'appartenance et usage',
    'a-obj': 'à qui ?', 'de-from': 'provenance', 'de-contr': 'contractions', 'de-poss': 'appartenance', 'de-qty': 'quantités', 'de-other': 'début, cause, manière',
    'en-country': 'pays et villes', 'en-time': 'mois, années, saisons', 'en-trans': 'moyens de transport', 'en-lang': 'langues et matières', 'en-dur': 'durée',
    'en-state': 'expressions', place: 'lieu', time: 'temps', other: 'autres', comp: 'prépositions composées', verbs: 'verbe + préposition', adjs: 'adjectif + préposition' };
  const topicOf = u => TOPIC[u] || TOPIC[groupOfUse(u)];

  /* ---------- Prepositions ---------- */
  const WORDS = [], BY_ID = {};
  D.P.split('\n').forEach(line => {
    if (!line.trim()) return;
    const [id, w, en, group, uses, conf] = line.split('|').map(x => x.trim());
    const x = { id: ap(id), w: ap(w), en, group, uses: uses.split(' '), confused: [] };
    // "confused with" lists single words; rebuild multi-word prepositions from the list of ids
    x.confusedRaw = conf;
    WORDS.push(x); BY_ID[x.id] = x;
  });
  const IDS = WORDS.map(x => x.id).sort((a, b) => b.length - a.length);
  WORDS.forEach(x => {
    let s = ' ' + ap(x.confusedRaw) + ' ';
    IDS.forEach(id => { if (s.includes(' ' + id + ' ')) { x.confused.push(id); s = s.replace(' ' + id + ' ', ' '); } });
    s.trim().split(/\s+/).filter(Boolean).forEach(w => x.confused.push(w)); // parmi, voilà, grâce à…
    delete x.confusedRaw;
  });
  const COUNTRIES = D.C.split('\n').filter(Boolean).map(l => { const [w, g, en] = l.split('|'); return { w, g, en }; });
  const CITIES = D.V.split('|').map(x => { const [w, en] = x.split(':'); return { w, en: en || w }; });

  /* ---------- Patterns ---------- */
  const PATTERNS = [];
  D.S.split('\n').forEach(line => {
    if (!line.trim() || line.startsWith('#')) return;
    const [use, cue, fr, en, wrong] = line.split(' | ').map(x => x.trim());
    PATTERNS.push({ i: PATTERNS.length, use, group: groupOfUse(use), cue: cue === '–' ? '' : cue, fr, en, wrong: wrong ? wrong.split(',').map(x => x.trim()).map(x => (x === '-' ? NONE : x)) : null });
  });

  /* ---------- Joining ---------- */
  const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœæh]/i;
  const join = (a, b) => (!a ? b : !b ? a : /['’]$/.test(a) || /^[.,!?]/.test(b) ? a + b : a + ' ' + b);
  // à + le = au, de + les = des, au bord de + le = au bord du
  function contract(base, art) {
    if (/à$/.test(base)) { const st = base.slice(0, -1); return art === 'le' ? st + 'au' : art === 'les' ? st + 'aux' : base + ' ' + art; }
    if (/(^|\s)de$/.test(base)) { const st = base.slice(0, -2); return art === 'le' ? st + 'du' : art === 'les' ? st + 'des' : base + ' ' + art; }
    return base + ' ' + art;
  }
  const deElide = (base, next) => (/(^|\s)de$/.test(base) && VOWEL.test(next) && !/^h(a|é|o|u)/i.test(next) ? base.slice(0, -2) + "d'" : base);
  function inPrep(x, city) { if (city) return 'à'; if (x.g === 'p') return 'aux'; if (x.g === 'f' || VOWEL.test(x.w)) return 'en'; return 'au'; }
  function fromPrep(x, city) { if (x.g === 'p') return 'des'; if (VOWEL.test(x.w)) return "d'"; if (city || x.g === 'f') return 'de'; return 'du'; }

  // pick the choices of a pattern: { before, blank, after, english, … }
  function build(p, choice, placeW) {
    let fr = p.fr, en = p.en, alt = choice;
    // every {a|b|c} takes the same choice, in the French and in the English
    const groups = [...fr.matchAll(/\{([^}]*)\}/g)].filter(g => g[1] !== 'C' && g[1] !== 'V');
    if (groups.length) {
      const nOpts = groups[0][1].split('|').length;
      if (alt == null || alt >= nOpts) alt = Math.floor(Math.random() * nOpts);
      fr = fr.replace(/\{([^}]*)\}/g, (all, g) => (g === 'C' || g === 'V' ? all : g.split('|')[Math.min(alt, g.split('|').length - 1)]));
      en = en.replace(/\{([^}]*)\}/g, (all, g) => (g === 'C' || g === 'V' ? all : g.split('|')[Math.min(alt, g.split('|').length - 1)]));
    } else alt = null;
    let place = null, city = false;
    const find = (list) => (placeW && list.find(x => x.w === placeW)) || pick(list);
    if (/\{C\}/.test(fr)) { place = find(COUNTRIES); fr = fr.replace('{C}', place.w); en = en.replace('{C}', place.en); }
    if (/\{V\}/.test(fr)) { place = find(CITIES); city = true; fr = fr.replace('{V}', place.w); en = en.replace('{V}', place.en); }
    const m = fr.match(/\[([^\]]+)\]/);
    let before = fr.slice(0, m.index).trim(), after = fr.slice(m.index + m[0].length).trim();
    let base = m[1], blank, none = false, word;
    if (base === 'IN') { blank = inPrep(place, city); word = blank === 'en' ? 'en' : 'à'; }
    else if (base === 'FROM') { blank = fromPrep(place, city); word = 'de'; }
    else if (base === '-') { blank = NONE; none = true; word = null; }
    else if (base.endsWith('+')) {
      base = base.slice(0, -1);
      const am = after.match(/^(le|la|les|l['’])\s*/i);
      if (am) { blank = contract(base, ap(am[1]).toLowerCase()); after = after.slice(am[0].length); }
      else blank = deElide(base, after);
      word = base;
    } else { blank = base; word = base; }
    // which preposition this practises (for stars, lists and pages)
    const wid = word && ap(word).toLowerCase().replace(/^d'$/, 'de').replace(/^au$|^aux$/, 'à').replace(/^avant de$/, 'avant').replace(/^voilà$/, 'voici');
    const wordId = wid && (BY_ID[wid] ? wid : BY_ID[wid.replace(/^au /, 'au ')] ? wid : null);
    const full = cap(join(join(before, none ? '' : blank), after));
    const alts = [blank, blank.replace(/'/g, '’')];
    const o = { p, use: p.use, group: p.group, alt, before, blank, after, english: en, cue: p.cue, none, place, city, wordId, base,
      key: p.use + '|' + ap(blank).toLowerCase(),
      ans: { blank, full, acceptBlank: alts, acceptFull: alts.map(x => cap(join(join(before, x), after))) } };
    o.links = links(o);
    return o;
  }

  /* ---------- Wrong answers ---------- */
  const ARTS = ['le', 'la', "l'", 'les'];
  function options(q, n = 3) {
    const out = [], seen = new Set([V.norm(q.blank)]);
    const take = x => { if (!x) return; const k = V.norm(x); if (!seen.has(k)) { seen.add(k); out.push(x); } };
    const capIt = x => (q.before ? x : cap(x));
    if (q.p.wrong) V.shuffle(q.p.wrong.slice()).forEach(x => take(capIt(x)));
    else if (q.base === 'IN') V.shuffle(['en', 'au', 'aux', 'à']).forEach(take);
    else if (q.base === 'FROM') V.shuffle(['de', "d'", 'du', 'des', 'en'].filter(x => (x === "d'") === VOWEL.test(q.place.w) || x === 'du' || x === 'des' || x === 'en')).forEach(take);
    else if (q.p.fr.includes('+]')) {
      // the other articles first (au / à la / aux), then a neighbouring preposition
      const art = ARTS.find(a => q.blank.endsWith(' ' + a)) || (/(^|\s)(au|aux|du|des)$/.test(q.blank) ? null : null);
      const fam = ARTS.map(a => contract(q.base, a));
      V.shuffle(fam).slice(0, 4).forEach(x => { if (out.length < n - 1) take(capIt(x)); });
      const w = BY_ID[q.base];
      const near = (w ? w.confused : []).concat(q.base === 'à' ? ['en', 'dans', 'de'] : q.base === 'de' ? ['à', 'en', 'par'] : ['dans', 'à']);
      for (const c of near) { if (out.length >= n) break; take(capIt(/(à|de)$/.test(c) && art ? contract(c, art) : c)); }
      V.shuffle(fam).forEach(x => take(capIt(x)));
    }
    if (out.length < n) V.shuffle(['à', 'de', 'en', 'dans', 'pour', 'sur']).forEach(x => take(capIt(x)));
    return out.slice(0, n);
  }
  // tiles: one per word of the answer ("au", "fond", "du"), plus words from the wrong answers
  function tiles(q) {
    if (q.none) return { slots: [[NONE]], seps: [''], whole: true, extras: options(q, 3) };
    const toks = [];
    q.blank.split(' ').forEach((w, i) => (w.match(/[^']+'|[^']+$/g) || [w]).forEach((t, j) => toks.push({ t, sep: j ? '' : i ? ' ' : '' })));
    const have = new Set(toks.map(x => V.norm(x.t))), extras = [];
    options(q, 6).forEach(o => (o === NONE ? [o] : o.split(' ')).forEach(w => (w.match(/[^']+'|[^']+$/g) || [w]).forEach(t => { const k = V.norm(t); if (!have.has(k)) { have.add(k); extras.push(t); } })));
    return { slots: toks.map(x => [x.t]), seps: toks.map(x => x.sep), whole: true, extras: V.shuffle(extras).slice(0, toks.length >= 3 ? 3 : 4) };
  }

  /* ---------- Nouns and verbs to shade ---------- */
  let VI = null, NI = null;
  const NOUN_SKIP = new Set(['marie', 'paul', 'julie', 'marc', 'léa', 'tom', 'léo', 'est', 'pas', 'fait', 'son', 'été', 'point', 'mal', 'part', 'tour', 'bout', 'fond', 'milieu', 'côté', 'face', 'cause', 'bord', 'fois', 'heure', 'heures', 'sorte', 'genre', 'peu', 'ton', 'monde', 'or', 'est-ce', 'cours', 'avis']);
  const VERB_SKIP = new Set(['est-ce', 'as', 'or', 'son', 'sens', 'fils', 'pas', 'été', 'livre', 'porte', 'garde', 'marche', 'place', 'tour', 'pièce', 'voile']);
  function index() {
    if (VI) return;
    VI = {}; NI = {};
    V.VERBS.filter(v => v.common && !v.refl).forEach(v => {
      VI[v.inf] = VI[v.inf] || v.id;
      const S = V.forms(v); for (const t in S) S[t].forEach(a => a.forEach(f => { if (!VI[f]) VI[f] = v.id; }));
      (v.ppA || []).forEach(f => { if (!VI[f]) VI[f] = v.id; });
    });
    N.NOUNS.filter(n => n.group === 'common').forEach(n => { [n.w].concat(n.pluralOnly ? [] : n.pl).forEach(f => { if (!NI[f]) NI[f] = n.id; }); });
  }
  const SUBJ = /^(je|j'|tu|il|elle|on|nous|vous|ils|elles|qui|ne|n'|me|m'|te|t'|se|s')$/;
  const ARTICLE = /^(le|la|les|l'|un|une|des|du|ce|cet|cette|ces|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|au|aux)$/;
  function links(q) {
    index();
    const out = [];
    const scan = text => {
      const toks = ap(text).replace(/[.,!?:;]/g, ' ').split(/\s+/).flatMap(w => w.match(/[^']+'|[^']+$/g) || [w]);
      toks.forEach((t, i) => {
        const w = t.toLowerCase(), prev = (toks[i - 1] || '').toLowerCase();
        if (w.endsWith("'") || w.length < 2) return;
        if (NI[w] && !NOUN_SKIP.has(w) && (!VI[w] || !SUBJ.test(prev))) out.push({ w: t, n: NI[w] });
        else if (VI[w] && !VERB_SKIP.has(w)) out.push({ w: t, v: VI[w] });
      });
    };
    scan(q.before); scan(q.after);
    return out.filter((l, i) => out.findIndex(x => x.w === l.w) === i);
  }

  /* ---------- Keys ---------- */
  const parseKey = k => { const [use, ans] = k.split('|'); return { use, ans }; };
  const patternsFor = (groups, wordIds) => PATTERNS.filter(p => (!groups || groups.has(p.group)) && (!wordIds || wordIdsOf(p).some(w => wordIds.has(w))));
  // the prepositions a pattern can practise
  function wordIdsOf(p) {
    if (p._w) return p._w;
    const m = p.fr.match(/\[([^\]]+)\]/)[1].replace(/\+$/, '');
    const s = m === 'IN' ? ['en', 'à'] : m === 'FROM' ? ['de'] : m === '-' ? [] : [ap(m).toLowerCase().replace(/^d'$/, 'de').replace(/^au$|^aux$/, 'à').replace(/^avant de$/, 'avant').replace(/^voilà$/, 'voici')];
    return (p._w = s.filter(w => BY_ID[w]));
  }

  const API = { GROUPS, GROUP, WORDS, BY_ID, PATTERNS, COUNTRIES, CITIES, NONE, topicOf, groupOfUse, build, options, tiles, parseKey, patternsFor, wordIdsOf, contract, links };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Preps = API;
})(typeof window !== 'undefined' ? window : globalThis);
