"""Build the word list for the Adjectives & Adverbs module.

Frequency (which words, and their rank): Lexique 3.83 (lexique.org, CC BY-SA 4.0).
Forms, meanings, examples, adverb origins: the English Wiktionary via kaikki.org (CC BY-SA 4.0).
Which noun or verb goes with each word: hand-picked for common words (tools/aa_pairs.txt), otherwise found in
Wiktionary example sentences ("une robe verte", "il parle lentement.").
Usage: python3 extract_adjadv.py Lexique383.tsv adj.jsonl adv.jsonl corpus.txt vforms.json app_dir"""
import csv, json, re, sys, collections

lex_f, adj_f, adv_f, corpus_f, vforms_f, app = sys.argv[1:7]
N = 5000
HERE = __file__.rsplit('/', 1)[0]

# ---------------- frequency ----------------
freq = {'ADJ': collections.defaultdict(float), 'ADV': collections.defaultdict(float)}
lexforms = collections.defaultdict(dict)  # adjective lemma -> {ms, fs, mp, fp}
for r in csv.DictReader(open(lex_f, encoding='utf-8'), delimiter='\t'):
    c = r['cgram']
    if c not in freq: continue
    f = (float(r['freqlemfilms2'] or 0) + float(r['freqlemlivres'] or 0)) / 2
    l = r['lemme']
    freq[c][l] = max(freq[c][l], f)
    if c == 'ADJ':
        k = (r['genre'] or 'm') + (r['nombre'] or 's')
        key = {'ms': 'ms', 'fs': 'fs', 'mp': 'mp', 'fp': 'fp'}.get(k)
        if key and (float(r['freqfilms2'] or 0) + float(r['freqlivres'] or 0)) > 0: lexforms[l].setdefault(key, r['ortho'])

# ---------------- hand-made lists ----------------
SKIP_ADJ = set('''bien tout autre même seul quel tel certain chaque plusieurs aucun nul divers différents maint quelque tels
quelconque ledit dudit audit lequel premier deuxième troisième second ok mille cent'''.split())
SKIP_ADV = set('''ne pas plus non oui si alors aussi encore quoi peut-être pourquoi est-ce que comment combien comme tant autant
en avant après depuis autour près au-dessus au-dessous ok ouais là voici voilà ainsi puis ensuite enfin pourtant cependant
d'abord surtout même tout moins y oh ah eh hein bon quand où donc ni plutôt quasi environ tellement si trop presque
seulement notamment non-plus pis jusque dessus dessous dedans dehors par-dessus ci ça desormais désormais d'ailleurs
au-delà là-dessus là-haut là-dedans là-dessous ci-dessus ci-dessous ci-contre au-devant par-là par-ci auprès afin lorsque
puisque tantôt pourvu néanmoins toutefois quoique sinon aussitôt sitôt jadis naguère'''.split())
# adjectives that go before the noun (BAGS: beauty, age, goodness, size) and ones whose meaning changes with position
BEFORE = set('''beau bon grand petit jeune vieux nouveau joli mauvais gros long haut meilleur pire gentil vilain bref double
excellent énorme immense minuscule large court'''.split())
BEFORE_STRICT = set('beau bon grand petit jeune vieux nouveau joli mauvais gros long haut meilleur pire vilain'.split())
SHIFT = set('''ancien cher propre dernier prochain pauvre seul certain même pur simple sale vrai brave curieux drôle
grand différent unique nul faux franc fameux sacré seul triste véritable'''.split())
# English meanings of adverbs that comment on the whole sentence or modify another word: no "Il agit ___."
SENTENCE_ADV = set('''fortunately unfortunately obviously evidently probably certainly surely absolutely really actually
only especially particularly simply completely totally entirely fully currently finally lastly also likewise equally
recently apparently naturally of course indeed exactly precisely approximately nearly almost hardly barely merely
mainly mostly generally usually normally essentially basically clearly definitely possibly perhaps maybe truly
literally virtually practically originally initially subsequently previously formerly presently immediately suddenly
eventually ultimately necessarily absolutely extremely very quite rather highly deeply perfectly relatively
sufficiently largely slightly somewhat increasingly respectively thus therefore consequently however moreover
nevertheless furthermore otherwise instead meanwhile namely solely purely merely partly partially already soon
later earlier today tomorrow yesterday now then still yet always never often sometimes rarely seldom frequently
here there everywhere elsewhere together alone ahead behind early late'''.split())

# hand-picked pairs for common words: "adj | nouns | flags" and "adv | verbs | flags"
PAIRS_A, PAIRS_D = {}, {}
cur = PAIRS_A
for line in open(HERE + '/aa_pairs.txt', encoding='utf-8'):
    if line.startswith('# ---- adverbs'): cur = PAIRS_D
    if not line.strip() or line.startswith('#'): continue
    p = [x.strip() for x in line.rstrip('\n').split('|')] + ['', '', '']
    cur[p[0]] = {'with': [x for x in p[1].split() if x != '-'], 'flags': set(p[2].split()), 'en': p[3]}

# ---------------- Wiktionary ----------------
def load(path, want):
    ents = collections.defaultdict(list)
    for line in open(path, encoding='utf-8'):
        d = json.loads(line)
        if d.get('word') in want: ents[d['word']].append(d)
    return ents
BAD = {'vulgar', 'offensive', 'derogatory', 'ethnic', 'slur'}
adj_e = load(adj_f, set(freq['ADJ']))
adv_all = load(adv_f, set(freq['ADV']))
adv_words = set()
for line in open(adv_f, encoding='utf-8'):
    try: adv_words.add(json.loads(line)['word'])
    except Exception: pass

NORMAL = {'figuratively': 'figurative', 'literally': 'literal'}
def labels(s):
    raw = (s.get('raw_glosses') or [''])[-1]
    m = re.match(r'^\(([^)]*)\)', raw)
    out = [x.strip() for x in re.split(r'[,;]', m.group(1)) if x.strip()] if m else \
          [t for t in s.get('tags', []) if t not in ('masculine', 'feminine', 'plural', 'singular', 'invariable', 'not-comparable') and not t.startswith('error')]
    res = []
    for x in out:
        x = NORMAL.get(x, x)
        if x not in res: res.append(x)
    return res
def examples(s):
    out = []
    for x in s.get('examples', []):
        t = (x.get('text') or '').strip(); en = (x.get('translation') or x.get('english') or '').strip()
        if not t or (x.get('type') == 'quotation' and (len(t) > 220 or not en)): continue
        out.append([t, en] if en else [t])
        if len(out) == 3: break
    return out
def short(gl):
    g = re.sub(r'^(a|an|the|to|in a|in an) ', '', gl.strip())
    g = re.split(r'\s*[,;:(]|\s+[–—-]\s+', g)[0].strip()
    return re.sub(r'\.$', '', g)
def senses_of(ents):
    out, seen = [], set()
    for d in ents:
        for s in d.get('senses', []):
            if not s.get('glosses') or s.get('form_of') or 'form-of' in s.get('tags', []) or set(s.get('tags', [])) & BAD: continue
            gl = s['glosses'][-1].strip(); lab = labels(s)
            if (gl, tuple(lab)) in seen: continue
            seen.add((gl, tuple(lab))); out.append([gl, lab, examples(s)])
    return out

# ---------------- adjective forms ----------------
okf = lambda f: not set(f.get('tags', [])) & {'alternative', 'nonstandard', 'obsolete', 'archaic', 'rare', 'dated', 'proscribed', 'Louisiana'}
def adj_forms(w, ents):
    """ms, fs, mp, fp, before-vowel masculine (bel), invariable?"""
    main = None
    for d in ents:  # the entry whose first sense isn't regional
        if d.get('senses') and not set(d['senses'][0].get('tags', [])) & {'Antilles', 'Quebec', 'Belgium', 'Switzerland', 'Africa'}:
            main = d; break
    main = main or ents[0]
    args = {}
    for h in main.get('head_templates', []): args.update(h.get('args', {}))
    inv = args.get('inv') == '1' or any('invariable' in s.get('tags', []) for s in main.get('senses', [])[:1])
    fs = mp = fp = mv = None
    for f in main.get('forms', []):
        if not okf(f): continue
        t = set(f.get('tags', []))
        if 'before-vowel' in t: mv = mv or f['form']
        elif t >= {'feminine', 'plural'}: fp = fp or f['form']
        elif 'feminine' in t: fs = fs or f['form']
        elif 'plural' in t: mp = mp or f['form']
    if inv: return dict(ms=w, fs=w, mp=w, fp=w, mv=None, inv=True)
    L = lexforms.get(w, {})
    if not fs: fs = L.get('fs') or (w if w.endswith('e') else w + 'e')
    if not mp: mp = L.get('mp') or (w if re.search(r'[sx]$', w) else w + 's')
    if not fp: fp = L.get('fp') or (fs + 's' if not fs.endswith('s') else fs)
    # a plural without feminine marked ("rapides") is both plurals
    if fs == w and not fp: fp = mp
    return dict(ms=w, fs=fs, mp=mp, fp=fp, mv=mv, inv=False)

# ---------------- items ----------------
cand = []
for w, f in freq['ADJ'].items():
    if w in SKIP_ADJ or 'skip' in PAIRS_A.get(w, {}).get('flags', ()) or w not in adj_e or not re.match(r"^[a-zàâäçéèêëîïôöùûüÿœæ'-]+$", w): continue
    cand.append((f, w, 'a'))
for w, f in freq['ADV'].items():
    if w in SKIP_ADV or 'skip' in PAIRS_D.get(w, {}).get('flags', ()) or w not in adv_all or (w in freq['ADJ'] and w in adj_e and w not in PAIRS_D) or ' ' in w or not re.match(r"^[a-zàâäçéèêëîïôöùûüÿœæ'-]+$", w): continue
    cand.append((f, w, 'd'))
cand.sort(reverse=True)
items = []
for f, w, t in cand:
    if len(items) >= N: break
    ents = adj_e[w] if t == 'a' else adv_all[w]
    sens = senses_of(ents)
    if not sens: continue
    it = {'w': w, 't': t, 'freq': round(f, 2), 'senses': sens}
    if t == 'a': it.update(adj_forms(w, ents))
    else:
        ety = ' '.join(d.get('etymology_text') or '' for d in ents)
        m = re.search(r"From ([a-zàâäçéèêëîïôöùûüÿœæ'-]+) \+ -ment", ety)
        it['from'] = m.group(1) if m else None
    items.append(it)
words_a = {it['w'] for it in items if it['t'] == 'a'}
words_d = {it['w'] for it in items if it['t'] == 'd'}
for it in items:
    it['id'] = it['w'] + ('#adv' if it['t'] == 'd' and it['w'] in words_a else '')

# ---------------- adjective <-> adverb ----------------
by_form = {}
for it in items:
    if it['t'] == 'a':
        for k in ('ms', 'fs'): by_form.setdefault(it[k], it)
adv_by_w = {it['w']: it for it in items if it['t'] == 'd'}
def rule_adverbs(a):
    ms, fs = a['ms'], a['fs']
    out = []
    if ms.endswith('ant'): out.append(ms[:-3] + 'amment')
    if ms.endswith('ent'): out.append(ms[:-3] + 'emment')
    out += [fs + 'ment', ms + 'ment', fs[:-1] + 'ément' if fs.endswith('e') else None]
    return [x for x in out if x]
for d in adv_by_w.values():
    a = by_form.get(d.get('from') or '')
    if a and d['w'].endswith('ment'): d['adj'] = a['id']; a.setdefault('adv', d['id'])
for a in [it for it in items if it['t'] == 'a']:
    if a.get('adv'): continue
    for c in rule_adverbs(a):
        if c in adv_by_w and not adv_by_w[c].get('adj'):
            a['adv'] = adv_by_w[c]['id']; adv_by_w[c]['adj'] = a['id']; break

# keep an adjective–adverb pair only when the adverb means "in a <adjective> way": slow → slowly, careful → carefully
CONV_OK = {('doux', 'doucement'), ('gentil', 'gentiment'), ('prudent', 'prudemment'), ('bref', 'brièvement'), ('vrai', 'vraiment')}
def ly_stem(e):
    e = e.split()[0] if e else ''
    for a, b in (('ically', 'ic'), ('ably', 'able'), ('ibly', 'ible'), ('ily', 'y'), ('lly', 'l'), ('ly', '')):
        if e.endswith(a): return e[:-len(a)] + b
    return None
for d in [it for it in items if it['t'] == 'd' and it.get('adj')]:
    a = next(x for x in items if x['id'] == d['adj'])
    st = ly_stem(short(next((s[0] for s in d['senses'] if not s[1]), d['senses'][0][0])))
    aglosses = ' '.join(s[0] for s in a['senses'][:4]).lower()
    ok = (a['w'], d['w']) in CONV_OK or (st and len(st) >= 3 and re.search(r'\b' + re.escape(st[:max(4, len(st) - 2)]), aglosses))
    if not ok:
        d['adj'] = None
        if a.get('adv') == d['id']: a['adv'] = None

# ---------------- what goes with what ----------------
nouns = [l.split('\t') for l in json.loads(open(app + '/nouns-data.js', encoding='utf-8').read().split('window.NOUN_DATA = ', 1)[1].rstrip().rstrip(';'))['N'].split('\n')]
noun_form = {}   # form -> (noun id, gender, number)
noun_rank = {}
for r, n in enumerate(nouns):
    nid, w, g, pl = n[0], n[1], n[2], n[3].split(';')
    noun_rank[nid] = r + 1
    gg = g[0]
    if g.endswith('-p'):
        noun_form.setdefault(w, (nid, gg, 'p')); continue
    noun_form.setdefault(w, (nid, gg, 's'))
    for p in pl: noun_form.setdefault(p, (nid, gg, 'p'))
COMMON_N = {n[0] for n in nouns[:500]} - {'blanc', 'jeu', 'est', 'fait', 'pas', 'point', 'son', 'été', 'tour', 'bout', 'genre', 'sorte', 'espèce', 'type', 'mec', 'gars', 'fric', 'bordel', 'pote', 'gosse', 'boulot', 'dieu', 'diable', 'seigneur', 'enfer', 'mal', 'reste', 'suite', 'cas', 'compte', 'cours', 'lieu', 'fond', 'part', 'peine'}
# verbs that make sense on their own, with nothing after them but the adverb
INTRANS = set('''marcher parler travailler dormir manger chanter danser courir répondre partir arriver vivre habiter agir réagir
écrire lire conduire voyager sortir rentrer revenir attendre jouer rire pleurer sourire nager respirer tomber tourner avancer
bouger rouler grandir vieillir changer réfléchir penser expliquer descendre monter entrer rester venir dîner déjeuner
discuter cuisiner étudier crier frapper payer'''.split())
vf = json.load(open(vforms_f))
verb_form, COMMON_V = vf['forms'], set(vf['common'])
adj_form = {}  # form -> (adj id, gender, number)
for it in items:
    if it['t'] != 'a': continue
    for k, g, nb in (('ms', 'm', 's'), ('mv', 'm', 's'), ('fs', 'f', 's'), ('mp', 'm', 'p'), ('fp', 'f', 'p')):
        if it.get(k): adj_form.setdefault(it[k], []).append((it['id'], g, nb))
DETS = set("le la les l' un une des ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs du de".split())
tok = lambda s: re.findall(r"[a-zàâäçéèêëîïôöùûüÿœæ]+'|[a-zàâäçéèêëîïôöùûüÿœæ-]+|[.!?;:,]", s.lower().replace('’', "'"))
pre, post = collections.Counter(), collections.Counter()
npairs = collections.defaultdict(collections.Counter)
vpairs = collections.defaultdict(collections.Counter)
for line in open(corpus_f, encoding='utf-8'):
    t = tok(line.split('\t')[0])
    for i in range(1, len(t) - 1):
        if t[i - 1] not in DETS: continue
        a, b = t[i], t[i + 1]
        if a in noun_form and b in adj_form:      # la robe verte
            nid, g, nb = noun_form[a]
            for aid, ag, anb in adj_form[b]:
                if ag == g and anb == nb: post[aid] += 1; npairs[aid][nid] += 1
        if a in adj_form and b in noun_form:      # une belle robe
            nid, g, nb = noun_form[b]
            for aid, ag, anb in adj_form[a]:
                if ag == g and anb == nb: pre[aid] += 1; npairs[aid][nid] += 1
    for i in range(len(t) - 1):                   # il parle lentement.
        if t[i] in verb_form and t[i + 1] in words_d and (i + 2 == len(t) or t[i + 2] in '.!?;:,'):
            for v in verb_form[t[i]]:
                if v in COMMON_V and v not in ('être', 'avoir', 'aller', 'faire', 'pouvoir', 'vouloir', 'devoir', 'savoir', 'falloir', 'sembler', 'paraître', 'rester', 'devenir'):
                    vpairs[t[i + 1]][v] += 1

PAIRS = PAIRS_A
def plain_en(it):
    # the first everyday meaning: no labels like (music), (botany), (slang)
    bad = lambda g: re.match(r'^(synonym|alternative|abbreviation|form|plural|feminine|masculine|obsolete|archaic) (of|form|spelling)', g, re.I)
    s = next((s for s in it['senses'] if not s[1] and not bad(s[0])), None) or next((s for s in it['senses'] if not bad(s[0])), it['senses'][0])
    return short(s[0])
PERSON_N = {'homme', 'femme', 'enfant', 'fille', 'garçon', 'ami', 'amie', 'gens', 'père', 'mère', 'fils', 'frère', 'sœur', 'personne', 'monsieur', 'madame', 'type', 'mec', 'gars', 'docteur', 'professeur', 'patron', 'roi', 'reine', 'mari'}
def nid_ok(nid):
    return nid in COMMON_N
out_items = []
for it in items:
    if it['t'] == 'a':
        hand = PAIRS_A.get(it['w'])
        if hand and hand['with']:
            withs = [x for x in hand['with'] if x in noun_rank]
        else:
            withs = [n for n, c in npairs[it['id']].most_common() if nid_ok(n) and c >= 2][:4]  # once could be chance
        flags = hand['flags'] if hand else set()
        p, q = pre[it['id']], post[it['id']]
        pos = 'x' if it['w'] in SHIFT else 'b' if it['w'] in BEFORE_STRICT else 'b' if (p >= 3 and p >= 3 * q) else 'a' if (q >= 3 and q >= 3 * p) else '?'
        if 'b' in flags: pos = 'b'
        if 'a' in flags: pos = 'a'
        if 'x' in flags: pos = 'x'
        if 'xb' in flags: pos = 'B'  # meaning changes with position; in sentences it goes before
        if 'xa' in flags: pos = 'A'
        person = 'p' in flags if hand else any(n in PERSON_N for n in npairs[it['id']])
        it.update(withs=withs, pos=pos, person=person, nopred='np' in flags, noattr='na' in flags, sing='S' in flags, noverb='nv' in flags, en=(hand or {}).get('en') or plain_en(it))
    else:
        hand = PAIRS_D.get(it['w'])
        if hand and hand['with']: withs = [x for x in hand['with'] if x in COMMON_V]
        else: withs = [v for v, c in vpairs[it['w']].most_common() if v in INTRANS][:3]
        en = (hand or {}).get('en') or plain_en(it)
        flags = hand['flags'] if hand else set()
        manner = it['w'].endswith('ment') and en.endswith('ly') and en not in SENTENCE_ADV and 'ns' not in flags and not hand
        if 'agir' in flags or (manner and not withs): withs = withs or ['agir']
        if 'ns' in flags: withs = []
        if not hand and not manner: withs = []  # time, place and degree adverbs need hand-picked verbs
        it.update(withs=withs, en=en, manner=manner, ne='ne' in flags, plural='pl' in flags)
    out_items.append(it)
for n, it in enumerate(out_items): it['rank'] = n + 1

# English meanings shared by two words can't be asked from English
cnt = collections.Counter((it['t'], it['en'].lower()) for it in out_items)
for it in out_items:
    e = it['en']
    it['eok'] = len(e.split()) <= 3 and not re.match(r'^(of|relating|pertaining|that|which|who|having|being|in|on|at|with|without|not|very|used|characteristic|resembling|made|belonging)\b', e) and not re.search(r'[()/]', e)
for it in out_items: it['uq'] = cnt[(it['t'], it['en'].lower())] == 1

json.dump(out_items, open('/tmp/aa_items.json', 'w'), ensure_ascii=False)
stats = collections.Counter()
for it in out_items:
    stats[it['t']] += 1
    stats[it['t'] + (':with' if it['withs'] else ':none')] += 1
    if it['t'] == 'a': stats['pos:' + it['pos']] += 1; stats['adv-link'] += bool(it.get('adv'))
print(dict(stats))

# ---------------- files for the app ----------------
lines = []
for it in out_items:
    if it['t'] == 'a':
        flags = ''.join(c for c, on in [('I', it['inv']), ('P', it['person']), ('N', it['nopred']), ('A', it['noattr']), ('U', it['uq']), ('E', it['eok']), ('S', it['sing']), ('V', it['noverb'])] if on)
        lines.append('\t'.join(['a', it['id'], it['ms'], it['fs'], it['mp'], it['fp'], it['mv'] or '', it['pos'], flags, it['en'], ' '.join(it['withs']), it.get('adv') or '']))
    else:
        flags = ''.join(c for c, on in [('M', it['manner']), ('U', it['uq']), ('E', it['eok']), ('J', it['ne']), ('L', it['plural'])] if on)
        lines.append('\t'.join(['d', it['id'], it['w'], flags, it['en'], ' '.join(it['withs']), it.get('adj') or '']))
head = ('/* Apprenons le français ! — adjectives and adverbs, most frequent first. Frequency: Lexique 3.83 (lexique.org, CC BY-SA 4.0).\n'
        '   Forms, meanings and adverb origins: English Wiktionary via Wiktextract/kaikki.org (CC BY-SA 4.0). Nouns and verbs that go\n'
        '   with each word: hand-picked (tools/aa_pairs.txt) or found in Wiktionary examples. This file is CC BY-SA 4.0: see\n'
        '   data/ADJADV-NOTICE.txt.\n'
        '   Adjective line: a, id, masc. sing., fem. sing., masc. pl., fem. pl., before-vowel masc. (bel), position (b before the noun,\n'
        '   a after, x meaning changes, B/A meaning changes but goes before/after in sentences, ? unknown), flags, English, nouns it goes with, its adverb.\n'
        '   Flags: I invariable, P describes people, N not after être, A not next to a noun, U English meaning is unique,\n'
        '   E English meaning is short enough for English sentences, S singular only, V only in noun phrases.\n'
        '   Adverb line: d, id, word, flags (M manner adverb, U unique English, E short English, J needs ne: il ne … jamais, L plural subjects only),\n'
        '   English, verbs it goes with, its adjective. */\n')
open(app + '/adjadv-data.js', 'w', encoding='utf-8').write(head + 'window.AA_DATA = ' + json.dumps({'L': '\n'.join(lines)}, ensure_ascii=False) + ';\n')
open(app + '/adjadv-defs.js', 'w', encoding='utf-8').write(
    '/* Apprenons le français ! — adjective and adverb meanings and examples from the English Wiktionary (https://en.wiktionary.org),\n'
    '   by Wiktionary contributors, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), via Wiktextract (kaikki.org);\n'
    '   reformatted. This file is CC BY-SA 4.0: see data/ADJADV-NOTICE.txt. Format: id: [[meaning, [labels], [[French, English], …]], …] */\n'
    'window.AADEFS = ' + json.dumps({it['id']: it['senses'] for it in out_items}, ensure_ascii=False, separators=(',', ':')) + ';\n')
