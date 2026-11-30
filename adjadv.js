/* Apprenons le français ! — adjectives and adverbs (MIT licence; the data in adjadv-data.js is CC BY-SA 4.0)
   Builds the questions of the Adjectives & Adverbs module: noun phrases (une robe verte), sentences with être (La robe est
   verte. Elle est verte.), avoir or aimer (J'ai une robe verte. J'aime ces robes vertes.), adverbs after a verb (Il parle
   lentement.), conversions (lent → lentement; Elle est prudente. → Elle agit prudemment.), with English, tiles and choices. */
(function (root) {
  'use strict';
  const V = root.Verbs || (typeof require !== 'undefined' ? require('./verbs.js') : null);
  const N = root.Nouns || (typeof require !== 'undefined' ? require('./nouns.js') : null);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => (s ? s[0].toUpperCase() + s.slice(1) : s);

  /* ---------- Data ---------- */
  const WORDS = [], BY_ID = {};
  (root.AA_DATA ? root.AA_DATA.L : '').split('\n').forEach((line, i) => {
    if (!line) return;
    const p = line.split('\t');
    let x;
    if (p[0] === 'a') {
      const [, id, ms, fs, mp, fp, mv, pos, flags, en, withs, adv] = p;
      x = { t: 'a', id, w: ms, ms, fs, mp, fp, mv: mv || null, pos, inv: flags.includes('I'), person: flags.includes('P'), nopred: flags.includes('N'),
        noattr: flags.includes('A'), uq: flags.includes('U'), eok: flags.includes('E'), sing: flags.includes('S'), noverb: flags.includes('V'), en, withs: withs ? withs.split(' ').filter(id => N.BY_ID[id]) : [], adv: adv || null };
    } else {
      const [, id, w, flags, en, withs, adj] = p;
      x = { t: 'd', id, w, manner: flags.includes('M'), uq: flags.includes('U'), eok: flags.includes('E'), ne: flags.includes('J'), plural: flags.includes('L'), en,
        withs: withs ? withs.split(' ').filter(v => V.BY_ID[v]) : [], adj: adj || null };
    }
    x.rank = i + 1;
    x.group = x.rank <= 500 ? 'common' : x.rank <= 2000 ? 'g1' : 'g2';
    WORDS.push(x); BY_ID[x.id] = x;
  });
  WORDS.forEach(x => { if (x.adv && !BY_ID[x.adv]) x.adv = null; if (x.adj && !BY_ID[x.adj]) x.adj = null; });

  /* ---------- Forms ---------- */
  // ms masculine singular, mv masculine singular before a vowel (bel), fs, mp, fp
  const FORM_LABEL = { ms: 'masculine singular', mv: 'masculine before a vowel', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural', adv: 'adverb' };
  const formKey = (id, f) => id + '|' + f;
  const parseKey = k => { const [id, f] = k.split('|'); return { id, f }; };
  const formsOf = a => (a.t === 'd' ? ['adv'] : ['ms', 'fs', 'mp', 'fp'].concat(a.mv ? ['mv'] : []));
  const nForms = a => new Set(formsOf(a).map(f => wordOf(a, f))).size;
  const wordOf = (a, f) => (a.t === 'd' ? a.w : a[f]);
  const keyFor = (g, nb) => (nb === 'p' ? (g === 'f' ? 'fp' : 'mp') : g === 'f' ? 'fs' : 'ms');

  /* ---------- Sounds ---------- */
  const VOWEL = /^[aeiouyàâäéèêëîïôöùûüœæ]/i;
  const H_ASPIRE = new Set(['haut', 'hardi', 'hideux', 'hautain', 'honteux', 'hagard', 'hâtif', 'haineux', 'hargneux', 'hasardeux', 'héroïque', 'hollandais', 'hongrois', 'huit', 'hurlant']);
  const startsVowel = (word, noun) => VOWEL.test(word) || (/^h/i.test(word) && !(noun ? noun.h : H_ASPIRE.has(word.toLowerCase())));
  const join = (a, b) => (!a ? b : !b ? a : /['’]$/.test(a) ? a + b : a + ' ' + b);
  const joinAll = parts => parts.filter(Boolean).reduce((s, x) => (/^[.,!?]/.test(x) ? s + x : join(s, x)), '');

  /* ---------- Nouns ---------- */
  const nounEn = (n, nb) => (nb === 'p' ? n.enpl : n.en).replace(/\s*\(.*\)$/, '');
  const nounForm = (n, nb) => (nb === 'p' ? (n.pluralOnly ? n.w : n.pl[0]) : n.w);
  const NO_PLURAL = n => n.nopl || n.mass;
  // determiner before the next word (the adjective if it comes first: "le bel arbre", "cet énorme arbre")
  function det(kind, g, nb, next, noun) {
    const el = startsVowel(next, noun);
    if (kind === 'def') return nb === 'p' ? 'les' : el ? "l'" : g === 'f' ? 'la' : 'le';
    if (kind === 'ind') return nb === 'p' ? 'des' : g === 'f' ? 'une' : 'un';
    if (kind === 'dem') return nb === 'p' ? 'ces' : g === 'f' ? 'cette' : el ? 'cet' : 'ce';
    return '';
  }
  const anA = w => (/^(hour|honest|heir|honou?r)/i.test(w) || (/^[aeiou]/i.test(w) && !/^(uni|use|usu|eu|one|once)/i.test(w)) ? 'an' : 'a');
  function detEn(kind, nb, next) {
    if (kind === 'def') return 'the';
    if (kind === 'dem') return nb === 'p' ? 'these' : 'this';
    return nb === 'p' ? '' : anA(next);
  }

  /* ---------- Adjective in a noun phrase ---------- */
  // the adjective's form next to this noun: une belle maison, un bel arbre, de vieux amis
  function adjForm(a, g, nb, noun, before) {
    const k = keyFor(g, nb);
    if (k === 'ms' && before && a.mv && startsVowel(nounForm(noun, nb), noun)) return { f: 'mv', w: a.mv };
    return { f: k, w: a[k] };
  }
  const isBefore = a => a.pos === 'b' || a.pos === 'B';
  // une robe verte / une belle robe, with its English (a green dress)
  function phrase(a, noun, nb, kind) {
    const g = noun.g, before = isBefore(a);
    const af = adjForm(a, g, nb, noun, before);
    const nf = nounForm(noun, nb);
    const d = det(kind, g, nb, before ? af.w : nf, before ? null : noun);
    const ae = a.en, ne = nounEn(noun, nb), de = detEn(kind, nb, ae);
    return { d, af, nf, before, en: joinAll([de, ae, ne]) };
  }

  /* ---------- Sentences ---------- */
  const PRON = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'];
  const PRON_EN = { je: 'I', tu: 'you', il: 'he', elle: 'she', nous: 'we', vous: 'you', ils: 'they', elles: 'they' };
  const PRON_CUE = { tu: 'you (sing.)', vous: 'you (pl.)', ils: 'they (m.)', elles: 'they (f.)' };
  const ETRE = { je: 'suis', tu: 'es', il: 'est', elle: 'est', nous: 'sommes', vous: 'êtes', ils: 'sont', elles: 'sont' };
  const BE = { je: 'am', tu: 'are', il: 'is', elle: 'is', nous: 'are', vous: 'are', ils: 'are', elles: 'are' };
  const subj = (p, next) => (p === 'je' && VOWEL.test(next) ? "j'" : p);
  function conj(verbId, p) { const v = V.BY_ID[verbId]; const x = V.verbPart(v, 'present', p); return x ? x.canon : null; }
  function enVerb(verbId, p) {
    // "He speaks." → "speaks"
    const s = V.english(V.BY_ID[verbId], 'present', p === 'elle' ? 'il' : p === 'elles' ? 'ils' : p).replace(/\.$/, '').replace(/\s*\([^)]*\)/g, '');
    return s.split(' ').slice(1).join(' ');
  }
  const EN_FIX = { avoir: { s3: 'has', base: 'have' }, aimer: { s3: 'likes', base: 'like' } };
  const enSimple = (verbId, p) => (EN_FIX[verbId] ? (p === 'il' || p === 'elle' ? EN_FIX[verbId].s3 : EN_FIX[verbId].base) : enVerb(verbId, p));
  // English pronoun shown to the learner, with (m.)/(f.)/(pl.) where French needs it
  const pronEn = (p, it) => (it && (p === 'il' || p === 'elle') ? 'it' : PRON_EN[p]);

  // build a question: French before + blank + after, its English, what links where
  function make(o) {
    const full = joinAll([o.before, o.blank, o.after]);
    return Object.assign(o, {
      ans: { blank: o.blank, full: cap(full), acceptBlank: [o.blank].concat(o.alts || []), acceptFull: [cap(full)].concat((o.alts || []).map(x => cap(joinAll([o.before, x, o.after])))) },
    });
  }

  /* Adjective questions. opts: { agree: bool, place: bool (both words are blanks), noun ok } */
  function adjQuestion(a, opts) {
    const agree = opts.agree !== false;
    const nouns = a.withs.map(id => N.BY_ID[id]).filter(Boolean);
    const tpls = [];
    if (!a.noattr && nouns.length) { tpls.push('np', 'np'); if (!a.noverb) tpls.push('verb', 'verb'); if (!a.nopred) tpls.push('pred'); }
    if (!a.nopred && (!nouns.length || a.person || a.noattr)) tpls.push('pron', 'pron');
    if (opts.place) { if (a.noattr || !nouns.length || (a.pos !== 'a' && a.pos !== 'b')) return null; }
    const tpl = opts.place ? pick(a.noverb ? ['np'] : ['np', 'verb']) : pick(tpls.length ? tpls : ['none']);
    if (tpl === 'none') return null;
    if (tpl === 'pron') {
      let ps = a.person ? ['il', 'elle', 'ils', 'elles', 'nous', 'vous', 'je', 'tu'] : ['il', 'elle', 'ils', 'elles'];
      if (!agree) ps = ['il'];
      if (a.sing) ps = ps.filter(x => !['nous', 'vous', 'ils', 'elles'].includes(x));
      const p = pick(ps);
      // je/tu/nous/vous: say who it is in English, because the ending depends on it
      const g = p === 'elle' || p === 'elles' ? 'f' : p === 'il' || p === 'ils' ? 'm' : pick(['m', 'f']);
      const nb = ['nous', 'vous', 'ils', 'elles'].includes(p) ? 'p' : 's';
      const k = keyFor(g, nb), w = a[k];
      const it = !a.person;
      const who = PRON_EN[p];
      let subjEn = cap(pronEn(p, it));
      const tag = ['je', 'tu', 'nous', 'vous'].includes(p) ? ` (${g === 'f' ? 'f.' : 'm.'}${p === 'vous' ? ' pl.' : ''})` : p === 'ils' || p === 'elles' ? ` (${g === 'f' ? 'f.' : 'm.'})` : '';
      const before = joinAll([subj(p, ETRE[p]), ETRE[p]]);
      return make({ tpl, word: a, f: k, before, blank: w, after: '.', english: `${subjEn}${tag} ${BE[p]} ${a.en}.`,
        cueEn: a.en, who: who + tag, links: [{ w: ETRE[p], v: 'être' }], gender: g, nb, p });
    }
    let nb = agree && opts.nb !== 's' && !a.sing ? pick(['s', 's', 'p']) : 's';
    const cands = nouns.filter(n => (agree ? true : n.g === 'm' && !n.pluralOnly));
    if (!cands.length) return null;
    const noun = pick(cands);
    if (noun.pluralOnly) nb = 'p';
    if (nb === 'p' && NO_PLURAL(noun) && !noun.pluralOnly) nb = 's';
    if (tpl === 'pred') {
      const nf = nounForm(noun, nb);
      const k = keyFor(noun.g, nb);
      const etre = nb === 'p' ? 'sont' : 'est';
      const before = joinAll([det('def', noun.g, nb, nf, noun), nf, etre]);
      const ph = { nf };
      return make({ tpl, word: a, f: k, before, blank: a[k], after: '.', english: cap(`the ${nounEn(noun, nb)} ${nb === 'p' ? 'are' : 'is'} ${a.en}.`),
        cueEn: a.en, links: [{ w: ph.nf, n: noun.id }, { w: etre, v: 'être' }], noun, nb });
    }
    // noun phrase on its own, or after avoir / aimer
    let kind, verb = null, p = null;
    const noInd = (nb === 'p' && isBefore(a)) || (N.NO_IND && N.NO_IND.has(noun.id)); // "des belles" is "de belles"; "une eau"
    if (tpl === 'verb') {
      p = pick(PRON);
      verb = noInd ? 'aimer' : pick(['avoir', 'aimer']);
      kind = verb === 'avoir' ? 'ind' : pick(['def', 'dem']);
    } else kind = noInd || a.noverb ? pick(['def', 'dem']) : pick(['def', 'ind', 'dem']); // "le dernier jour", not "un dernier jour"
    const ph = phrase(a, noun, nb, kind);
    let lead = '', leadEn = '', links = [{ w: ph.nf, n: noun.id }];
    if (verb) {
      const vf = conj(verb, p);
      lead = joinAll([subj(p, vf), vf]);
      leadEn = `${pronEn(p)} ${enSimple(verb, p)}`;
      links.unshift({ w: vf, v: verb });
    }
    const en = cap(joinAll([leadEn, ph.en])) + (verb ? '.' : '');
    const end = verb ? '.' : '';
    if (opts.place) {
      // both words are blanks: the order is the question
      const order = ph.before ? [ph.af.w, ph.nf] : [ph.nf, ph.af.w];
      const before = joinAll([lead, ph.d]);
      return make({ tpl, place: true, word: a, f: ph.af.f, before, blank: order.join(' '), after: end, english: en, cueEn: a.en,
        links: links.filter(l => !l.n), noun, nb, slots: order, adjFirst: ph.before, verb, p });
    }
    const before = ph.before ? joinAll([lead, ph.d]) : joinAll([lead, ph.d, ph.nf]);
    const after = ph.before ? joinAll([ph.nf, end]) : end;
    return make({ tpl, word: a, f: ph.af.f, before, blank: ph.af.w, after, english: en, cueEn: a.en, links, noun, nb, verb, p, who: p ? PRON_CUE[p] : null });
  }

  /* Adverb questions: Il parle lentement. / Il ne travaille jamais. */
  const FRONT_EN = new Set(['always', 'often', 'sometimes', 'never', 'rarely', 'usually', 'already', 'seldom']);
  function advSentence(d, p, verb) {
    const vf = conj(verb, p);
    if (!vf) return null;
    const neg = d.ne;
    const s = subj(p, neg ? 'n' : vf);
    const before = neg ? joinAll([s, VOWEL.test(vf) ? "n'" + vf : 'ne ' + vf]) : joinAll([s, vf]);
    const ve = enSimple(verb, p);
    const sub = cap(pronEn(p));
    const english = FRONT_EN.has(d.en) ? `${sub} ${d.en} ${neg ? ve : ve}.` : `${sub} ${ve} ${d.en}.`;
    return { before, vf, english };
  }
  // "agir" (to act) is the fallback verb for manner adverbs: it only makes sense for words that describe people
  const verbsFor = d => { const a = BY_ID[d.adj]; return d.withs.filter(v => v !== 'agir' || (a && a.person)); };
  function advQuestion(d) {
    const vs = verbsFor(d);
    if (!vs.length) return null;
    const verb = pick(vs), p = pick(d.plural ? ['nous', 'vous', 'ils', 'elles'] : PRON);
    const s = advSentence(d, p, verb);
    if (!s) return null;
    return make({ tpl: 'adv', word: d, f: 'adv', before: s.before, blank: d.w, after: '.', english: s.english, cueEn: d.en,
      links: [{ w: s.vf, v: verb }], verb, p, who: PRON_CUE[p] || null });
  }

  /* Conversions */
  function convWord(x) {
    const other = BY_ID[x.t === 'a' ? x.adv : x.adj];
    if (!other) return null;
    // the answer is the other word: lent → lentement, lentement → lent
    const ans = other.t === 'a' ? other.ms : other.w;
    return make({ tpl: 'convw', conv: x.t === 'a' ? 'a2d' : 'd2a', word: other, from: x, f: other.t === 'a' ? 'ms' : 'adv', before: x.t === 'a' ? x.ms + ' →' : x.w + ' →', blank: ans, after: '',
      english: '', cueFrom: x.en, cueEn: other.en, links: [] });
  }
  const SENT_OK = new Set(['doucement', 'gentiment', 'prudemment', 'poliment', 'rapidement', 'calmement', 'tranquillement', 'sérieusement']);
  function convSentence(x) {
    const a = x.t === 'a' ? x : BY_ID[x.adj], d = x.t === 'd' ? x : BY_ID[x.adv];
    if (!a || !d || a.nopred || !d.withs.length) return null;
    // only when the adverb means "in a <adjective> way": lent → lentement, not grand → grandement (greatly)
    const stem = d.en.replace(/ily$/, 'y').replace(/ically$/, 'ic').replace(/ly$/, '').toLowerCase();
    if (!SENT_OK.has(d.w) && !(stem.length >= 3 && a.en.toLowerCase().startsWith(stem.slice(0, Math.max(4, stem.length - 2))))) return null;
    const p = pick(['il', 'elle', 'ils', 'elles']);
    const g = p.startsWith('elle') ? 'f' : 'm', nb = p.endsWith('s') ? 'p' : 's';
    const k = keyFor(g, nb);
    const vs = verbsFor(d);
    if (!vs.length) return null;
    const verb = pick(vs);
    const s = advSentence(d, p, verb);
    if (!s) return null;
    const etre = ETRE[p];
    const adjLine = joinAll([p, etre, a[k], '.']), advLine = joinAll([s.before, d.w, '.']);
    if (x.t === 'a') // Elle est prudente. → Elle agit ___.
      return make({ tpl: 'convs', conv: 'a2d', word: d, from: a, f: 'adv', model: cap(adjLine), before: s.before, blank: d.w, after: '.', english: '',
        cueFrom: a.en, cueEn: d.en, links: [{ w: s.vf, v: verb }], modelLinks: [{ w: etre, v: 'être' }], verb, p });
    return make({ tpl: 'convs', conv: 'd2a', word: a, from: d, f: k, model: cap(advLine), before: joinAll([p, etre]), blank: a[k], after: '.', english: '',
      cueFrom: d.en, cueEn: a.en, links: [{ w: etre, v: 'être' }], modelLinks: [{ w: s.vf, v: verb }], verb, p });
  }

  /* ---------- Wrong answers: other agreements and common misspellings ---------- */
  const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  // spelling slips French learners make: accents, double letters, sounds spelled another way, silent endings
  function slips(w) {
    const out = [];
    if (strip(w) !== w) out.push(strip(w));
    const dbl = w.match(/([bcdfglmnprst])\1/);
    if (dbl) out.push(w.replace(dbl[0], dbl[1]));
    const sgl = [...w.matchAll(/[aeiouéèêâîôû]([lnmtrsfp])[aeiouéèê]/g)];
    if (sgl.length) { const m = sgl[sgl.length - 1]; out.push(w.slice(0, m.index + 1) + m[1] + w.slice(m.index + 1)); }
    [[/ai/, 'è'], [/è/, 'ai'], [/ê/, 'è'], [/en(?=[^aeiouy]|$)/, 'an'], [/an(?=[^aeiouy]|$)/, 'en'], [/eau/, 'au'], [/au/, 'o'], [/qu/, 'k'],
      [/ç/, 'c'], [/ph/, 'f'], [/é$/, 'er'], [/ai$/, 'é'], [/ais$/, 'ait'], [/ois$/, 'oit']].forEach(([re, to]) => { if (re.test(w)) out.push(w.replace(re, to)); });
    if (/[tsxd]$/.test(w) && w.length > 4) out.push(w.slice(0, -1));
    else if (!/e$/.test(w)) out.push(w + (/[aiou]$/.test(w) ? 's' : 'e'));
    return out;
  }
  function misspellAdj(a, w) {
    const out = [];
    if (strip(w) !== w) out.push(strip(w));
    out.push(w.replace(/([lnts])\1/, '$1'));                    // gentille → gentile, bonne → bone
    out.push(w.replace(/([aeiouéè])([lnt])(e)/, '$1$2$2$3'));   // fine → finne
    out.push(w.replace(/euse(s?)$/, 'eus$1e'), w.replace(/ive(s?)$/, 'ife$1'), w.replace(/ère(s?)$/, 'ere$1'));
    if (w === a.fs || w === a.fp) out.push(a.ms + 'e' + (w === a.fp ? 's' : ''));    // heureuse → heureuxe
    if (w === a.mp) out.push(a.ms + 's');                        // beaux → beaus, heureux → heureuxs
    return out;
  }
  // slips for short adverbs, where spelling rules give little
  const ADV_SLIPS = { vite: ['vitement', 'rapide', 'vît'], ici: ['issi', 'isi', 'icie'], bien: ['bon', 'bient', 'biens'], mal: ['mauvais', 'male', 'mals'],
    souvent: ['souvant', 'souvents', 'souven'], peu: ['peut', 'peux', 'peus'], loin: ['loins', 'louin', 'loint'], tard: ['tar', 'tards', 'tare'],
    tôt: ['tot', 'tôts', 'tôtte'], demain: ['demin', 'deumain', 'demains'], "aujourd'hui": ['aujourdhui', "aujour d'hui", 'aujourd’ui'],
    toujours: ['toujour', 'tous jours', 'toujoure'], parfois: ['parfoi', 'par fois', 'parfoie'], ensemble: ['ensembles', 'ansemble', 'ensembe'],
    fort: ['forts', 'forte', 'fore'], partout: ['par tout', 'partous', 'partoute'], 'là-bas': ['la-bas', 'là bas', 'labas'], bientôt: ['bien tôt', 'bientot', 'bientôts'],
    maintenant: ['maintenan', 'maintenent', 'maintenants'], déjà: ['deja', 'déja', 'dejà'], longtemps: ['long temps', 'longtemp', 'longtant'],
    ailleurs: ['ailleur', 'aillieurs', 'ailleure'], devant: ['devan', 'devent', 'devants'], quelquefois: ['quelques fois', 'quelquefoi', 'quelque fois'],
    droit: ['droite', 'drois', 'droits'], haut: ['hau', 'hot', 'haute'], bas: ['bat', 'base', 'basse'], jamais: ['jamai', 'jamès', 'jammais'], beaucoup: ['beaucoups', 'baucoup', 'beaucou'] };
  function misspellAdv(d) {
    const w = d.w, out = (ADV_SLIPS[w] || []).slice();
    out.push(w.replace(/ement$/, 'ment'), w.replace(/ment$/, 'mant'), w.replace(/amment$/, 'emment'), w.replace(/emment$/, 'amment'),
      w.replace(/mm/, 'm'), w.replace(/ément$/, 'ement'), strip(w), w.replace(/ent$/, 'ant'));
    const a = BY_ID[d.adj];
    if (a) out.push(a.ms, a.fs, a.ms + 'ment');
    return out;
  }
  function wrongs(q, n) {
    const w = q.blank, out = [], seen = new Set([V.norm(w)].concat(q.ans.acceptBlank.map(V.norm)));
    const t = q.word;
    const take = x => { if (x && !seen.has(V.norm(x)) && x.length > 1 && (t.t === 'd' || !/\s/.test(x))) { seen.add(V.norm(x)); out.push(x); } };
    if (t.t === 'a') {
      // mostly wrong agreements, plus one spelling slip
      const forms = V.shuffle(['ms', 'fs', 'mp', 'fp', 'mv'].map(f => t[f]).filter(Boolean));
      forms.slice(0, n - 1).forEach(take);
      take(V.shuffle(misspellAdj(t, w).concat(slips(w))).find(x => x && !seen.has(V.norm(x)) && x.length > 1));
      forms.forEach(take);
      V.shuffle(slips(w)).forEach(take);
    } else {
      V.shuffle(misspellAdv(t)).forEach(take);
      V.shuffle(slips(w)).forEach(take);
    }
    return out.slice(0, n);
  }
  // multiple choice: 3 wrong answers (for position questions, whole phrases)
  function options(q) {
    if (q.place) {
      const [x, y] = q.slots, other = q.adjFirst ? y : x, adj = q.adjFirst ? x : y;
      const alts = wrongs(Object.assign({}, q, { blank: adj, ans: { acceptBlank: [adj] } }), 3);
      const out = [[y, x].join(' ')];
      alts.forEach(f => out.push(q.adjFirst ? `${f} ${other}` : `${other} ${f}`, q.adjFirst ? `${other} ${f}` : `${f} ${other}`));
      return [...new Set(out)].filter(o => V.norm(o) !== V.norm(q.blank)).slice(0, 3);
    }
    return wrongs(q, 3);
  }
  function tiles(q) {
    if (q.place) return { slots: q.slots.map(s => [s]), seps: ['', ' '], whole: true, extras: wrongs(Object.assign({}, q, { blank: q.adjFirst ? q.slots[0] : q.slots[1] }), 3) };
    return { slots: [q.ans.acceptBlank], seps: [''], whole: true, extras: wrongs(q, 4) };
  }

  /* ---------- One question for a word ----------
     what: 'fill' | 'conv'; opts: { agree, place, convKinds: ['a2d','d2a'], answer: 'a'|'d' } */
  function build(x, what, opts) {
    opts = opts || {};
    if (what === 'conv') {
      const tries = V.shuffle(['w', 's']);
      for (const t of tries) { const q = t === 'w' ? convWord(x) : convSentence(x); if (q) return q; }
      return null;
    }
    return x.t === 'a' ? adjQuestion(x, opts) : advQuestion(x);
  }
  const canConvert = x => !!(x.t === 'a' ? x.adv : x.adj);

  const API = { WORDS, BY_ID, FORM_LABEL, formKey, parseKey, formsOf, nForms, wordOf, build, options, tiles, canConvert, det, startsVowel, joinAll, PRON_CUE };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.AdjAdv = API;
})(typeof window !== 'undefined' ? window : globalThis);
