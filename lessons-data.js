/* Apprenons le français ! — lessons.
 *
 * Each lesson: id, level, type ('lesson' | 'review' | 'conversation'), theme, title (French), sub (English),
 *   learn:    the explanation, as blocks: a sentence, { ex: [fr, en] }, { table: [head, …rows] }, { words: [w, …] },
 *             { ipa: true } (the standard note on sound symbols)
 *   passage:  { title, lines: [[fr, en], …] }, read and heard in Practice
 *   practice: exercises with no score;  quiz: the scored exercises
 *   words:    the lesson's new words: { w, en, nd: noun id } (a Nouns & Determiners page), or { w, en, ex: [fr, en] } (a lesson page)
 *   adds:     what a completed lesson adds to the drills' From Lessons group: { nd: [noun ids], aa: [ids], v: ['verb|tense'] }
 *
 * In French text, {x} marks silent letters (shown faded) and [x] marks the sound being taught (highlighted).
 *
 * Exercises:
 *   { t: 'listen', say, opts: [...], a: index }            Listen and choose: hear it, pick the spelling
 *   { t: 'same', a, b, same: true|false, why }              Same or different?
 *   { t: 'sound', w: 'le p[â]té', opts: ['a', 'i'], a: 'a' } Select the sound (keys of SOUNDS in app.js)
 *   { t: 'silent', w: 'le cha{t}' }                         Tap the silent letters
 *   { t: 'find', snd: 'a', s: 'Le [chat] [a] une [salade].' } Find the sound: tap the words in brackets
 *   { t: 'dict', say, acc: [...] }                           Dictation: hear it, type it
 *   { t: 'mc', q, opts: [...], a: index }                    Multiple choice
 * Any exercise can have why: a sentence shown once it's answered.
 */
window.LESSONS = [
  {
    id: 'a1-01', level: 'A1', type: 'lesson', theme: 'Prononciation', title: 'Les lettres muettes', sub: 'Silent letters at the end of words',
    learn: [
      'In French, many letters at the end of a word are written but not said.',
      { words: ['le cha{t}', 'le li{t}', 'le ri{z}', 'le ni{d}'] },
      'Most final consonants are silent: d, p, s, t, x and z.',
      { ex: ['Le cha{t} dor{t} sur le li{t}.', 'The cat is sleeping on the bed.'] },
      'A final -e is silent too, but it makes you say the consonant before it.',
      { table: [['', 'without -e', 'with -e'], ['petit / petite', 'peti{t}', 'petit{e}'], ['grand / grande', 'gran{d}', 'grand{e}']] },
      { ex: ['La port{e} es{t} petit{e}.', 'The door is small.'] },
      'The plural -s is silent, so le chat and les chats sound almost the same. Only le / les tells you it’s plural.',
      { ex: ['le cha{t}, le{s} cha{ts}', 'the cat, the cats'] },
      'A few final consonants are often heard: c, r, f and l. You’ll meet them in “Les lettres qui changent”. A silent letter can also be heard when the next word starts with a vowel (a liaison): that comes later too.',
      { ex: ['le sac, la mer', 'the bag, the sea'] },
    ],
    passage: {
      title: 'Le chat de Paris',
      lines: [
        ['Le cha{t} dor{t} sur le li{t}.', 'The cat is sleeping on the bed.'],
        ['Je mang{e} du ri{z} chau{d}.', 'I’m eating hot rice.'],
        ['La port{e} es{t} fermé{e}.', 'The door is closed.'],
        ['Voilà le ni{d} du cha{t} !', 'There’s the cat’s nest!'],
        ['J’aim{e} Pari{s}.', 'I love Paris.'],
      ],
    },
    practice: [
      { t: 'silent', w: 'le cha{t}', why: 'The t of chat is silent: you only say “cha”.' },
      { t: 'same', a: 'chat', b: 'chats', same: true, why: 'The plural -s is silent, so chat and chats sound exactly the same.' },
      { t: 'silent', w: 'la tabl{e}', why: 'The final -e is silent, but it makes you say the l before it.' },
      { t: 'same', a: 'petit', b: 'petite', same: false, why: 'In petit, the t is silent. In petite, the final -e makes you say the t.' },
      { t: 'silent', w: 'Pari{s}', why: 'The s of Paris is silent.' },
    ],
    quiz: [
      { t: 'silent', w: 'le ni{d}' },
      { t: 'listen', say: 'petite', opts: ['petit', 'petite'], a: 1, why: 'You can hear the t, so it’s petite.' },
      { t: 'silent', w: 'la port{e}' },
      { t: 'mc', q: 'In « les chats », which letters are silent?', opts: ['the s of les, and the t and s of chats', 'only the s of chats', 'none of them', 'the h of chats'], a: 0, why: 'Les chats: the s of les, and the t and s of chats. The e of les is said, like é.' },
      { t: 'listen', say: 'petit', opts: ['petit', 'petite'], a: 0, why: 'The t is silent, so it’s petit.' },
      { t: 'dict', say: 'le riz', acc: ['le riz', 'riz'] },
      { t: 'silent', w: 'le{s} tabl{es}' },
    ],
    words: [
      { w: 'le chat', en: 'cat', nd: 'chat' },
      { w: 'le lit', en: 'bed', nd: 'lit' },
      { w: 'le riz', en: 'rice', nd: 'riz' },
      { w: 'la porte', en: 'door', nd: 'porte' },
      { w: 'le nid', en: 'nest', nd: 'nid' },
      { w: 'Paris', en: 'Paris', ex: ['J’aime Paris.', 'I love Paris.'] },
    ],
    adds: { nd: ['chat', 'lit', 'riz', 'porte', 'nid'] },
  },
  {
    id: 'a1-02', level: 'A1', type: 'lesson', theme: 'Prononciation', title: 'Le son [a] : a, à, â', sub: 'The French a',
    learn: [
      { ipa: true },
      'The French a is open and short, a little like the a in “father”, but quicker. Open your mouth wide.',
      { ex: ['p[a]p[a]', 'dad'] },
      'à and â sound exactly the same as a.',
      { table: [['Spelling', 'Example'], ['a', 'la v[a]che'], ['à', 'l[à]'], ['â', 'la p[â]te']] },
      'The accent changes the meaning, not the sound: la (the) and là (there) are said the same way.',
      { ex: ['L[a] v[a]che est l[à].', 'The cow is there.'] },
      'Watch out for ai and au: they make other sounds, which you’ll meet soon.',
      { ex: ['la vache — mais la maison, l’auto', 'the cow — but the house, the car'] },
    ],
    passage: {
      title: 'À la ferme',
      lines: [
        ['P[a]p[a] [a] une v[a]che et un c[a]n[a]rd.', 'Dad has a cow and a duck.'],
        ['L[a] v[a]che est l[à], [à] côté de l[a] s[a]l[a]de.', 'The cow is there, next to the salad.'],
        ['Le c[a]n[a]rd v[a] [à] l[a] g[a]re !', 'The duck is going to the station!'],
        ['P[a]p[a] mange du p[â]té.', 'Dad is eating pâté.'],
      ],
    },
    practice: [
      { t: 'find', snd: 'a', s: 'Le [chat] [a] une [salade].', why: 'chat, a and salade all have the [a] sound.' },
      { t: 'sound', w: 'le p[â]té', opts: ['a', 'i', 'u'], a: 'a', why: 'â sounds the same as a.' },
      { t: 'same', a: 'la', b: 'là', same: true, why: 'The accent on là doesn’t change the sound. Only the meaning changes: la = the, là = there.' },
      { t: 'listen', say: 'la vache', opts: ['la vache', 'la vie'], a: 0 },
    ],
    quiz: [
      { t: 'listen', say: 'le canard', opts: ['le canard', 'le pâté', 'la salade'], a: 0 },
      { t: 'sound', w: 'p[a]pa', opts: ['a', 'e', 'u'], a: 'a' },
      { t: 'sound', w: 'l[à]', opts: ['a', 'e', 'y'], a: 'a', why: 'à sounds the same as a.' },
      { t: 'same', a: 'la pâte', b: 'la patte', same: true, why: 'â and a sound the same: la pâte (dough) and la patte (paw) are said the same way.' },
      { t: 'dict', say: 'papa', acc: ['papa'] },
      { t: 'mc', q: 'Which of these words ends in a consonant you don’t hear?', opts: ['le canard', 'la salade', 'papa', 'la vache'], a: 0, why: 'The d of canard is silent. Salade and vache end in a silent -e, but you hear the d and the ch before it. Papa ends in a vowel.' },
      { t: 'find', snd: 'a', s: '[Papa] [a] une [vache].' },
    ],
    words: [
      { w: 'le canard', en: 'duck', nd: 'canard' },
      { w: 'la salade', en: 'salad; lettuce', nd: 'salade' },
      { w: 'la vache', en: 'cow', nd: 'vache' },
      { w: 'la pâte', en: 'dough; pastry', nd: 'pâte' },
      { w: 'le pâté', en: 'pâté', nd: 'pâté' },
      { w: 'papa', en: 'dad', ex: ['Papa mange du pâté.', 'Dad is eating pâté.'] },
    ],
    adds: { nd: ['canard', 'salade', 'vache', 'pâte', 'pâté'] },
  },
  {
    id: 'a1-03', level: 'A1', type: 'lesson', theme: 'Prononciation', title: 'Les sons [i] et [y] : i, î, y et u, û', sub: 'The ee sound and the French u',
    learn: [
      { ipa: true },
      'i, î and y make the sound [i], like the ee in “see”, but shorter, with no glide at the end.',
      { ex: ['le st[y]lo, l’[î]le', 'the pen, the island'] },
      'u and û make the sound [y]. English doesn’t have it: say [i], then round your lips as if to whistle, keeping your tongue where it was.',
      { ex: ['la r[u]e, le j[u]s', 'the street, the juice'] },
      { table: [['Sound', 'Spellings', 'Example'], ['[i]', 'i, î, y', 'la v[i]e'], ['[y]', 'u, û', 'la l[u]ne']] },
      'The two sounds make different words: la vie (life) and la vue (the view) differ only in this sound.',
      { ex: ['la v[i]e, la v[u]e', 'life, the view'] },
      'Silent final letters stay silent: lit sounds like li, and jus like ju.',
      { ex: ['le l[i]{t}, le j[u]{s}', 'the bed, the juice'] },
    ],
    passage: {
      title: 'Sur l’île',
      lines: [
        ['L[u]c[i]e hab[i]te s[u]r [u]ne [î]le.', 'Lucie lives on an island.'],
        ['Le soir, elle regarde la l[u]ne.', 'In the evening, she looks at the moon.'],
        ['Elle écr[i]t avec un st[y]lo.', 'She writes with a pen.'],
        ['Elle aime la v[i]e et le j[u]s.', 'She loves life and juice.'],
      ],
    },
    practice: [
      { t: 'same', a: 'la vie', b: 'la vue', same: false, why: 'La vie has [i]; la vue has [y], with rounded lips.' },
      { t: 'listen', say: 'la rue', opts: ['la rue', 'le riz'], a: 0, why: 'La rue has [y]; le riz has [i].' },
      { t: 'sound', w: 'la l[u]ne', opts: ['i', 'y', 'u'], a: 'y' },
      { t: 'find', snd: 'y', s: '[Lucie] a [du] [jus].', why: 'Lucie, du and jus all have [y].' },
    ],
    quiz: [
      { t: 'listen', say: 'lu', opts: ['lit', 'lu'], a: 1 },
      { t: 'sound', w: 'le st[y]lo', opts: ['i', 'y', 'a'], a: 'i', why: 'Here y is a vowel and sounds like i.' },
      { t: 'sound', w: 'le j[u]s', opts: ['i', 'y', 'u'], a: 'y' },
      { t: 'same', a: 'sur', b: 'sûr', same: true, why: 'sur (on) and sûr (sure) sound the same: û is u with a hat.' },
      { t: 'listen', say: 'la vue', opts: ['la vie', 'la vue'], a: 1 },
      { t: 'dict', say: 'la lune', acc: ['la lune', 'lune'] },
      { t: 'mc', q: 'Which word has the [y] sound?', opts: ['le riz', 'la rue', 'le lit', 'la vie'], a: 1 },
    ],
    words: [
      { w: 'l’île', en: 'island', nd: 'île' },
      { w: 'le stylo', en: 'pen', nd: 'stylo' },
      { w: 'la vie', en: 'life', nd: 'vie' },
      { w: 'la rue', en: 'street', nd: 'rue' },
      { w: 'le jus', en: 'juice', nd: 'jus' },
      { w: 'la lune', en: 'moon', nd: 'lune' },
    ],
    adds: { nd: ['île', 'stylo', 'vie', 'rue', 'jus', 'lune'] },
  },
  {
    id: 'a1-04', level: 'A1', type: 'lesson', theme: 'Prononciation', title: 'Le son [u] : ou, où, oû', sub: 'The oo sound',
    learn: [
      { ipa: true },
      'The letters ou together make the sound [u], like the oo in “food”, with your lips very rounded.',
      { ex: ['la s[ou]pe, le l[ou]p', 'the soup, the wolf'] },
      'où (where) and oû sound the same: the accent doesn’t change the sound.',
      { table: [['Spelling', 'Example'], ['ou', 'la r[ou]e'], ['où', '[où] ?'], ['oû', 'le g[oû]t']] },
      { ex: ['[Où] est le l[ou]p ?', 'Where is the wolf?'] },
      'Don’t mix it up with u [y]: la rue and la roue differ only in this sound.',
      { ex: ['la r[u]e, la r[ou]e', 'the street, the wheel'] },
      'Silent final letters stay silent, as in the first lesson.',
      { ex: ['le l[ou]{p}, le g[oû]{t}', 'the wolf, the taste'] },
    ],
    passage: {
      title: 'Le loup et la soupe',
      lines: [
        ['Le l[ou]p a faim.', 'The wolf is hungry.'],
        ['Il tr[ou]ve une s[ou]pe aux ch[ou]x.', 'He finds a cabbage soup.'],
        ['Il g[oû]te la s[ou]pe… beurk !', 'He tastes the soup… yuck!'],
        ['Alors il j[ou]e avec une p[ou]pée.', 'So he plays with a doll instead.'],
      ],
    },
    practice: [
      { t: 'same', a: 'la rue', b: 'la roue', same: false, why: 'La rue has [y] (u); la roue has [u] (ou).' },
      { t: 'listen', say: 'la roue', opts: ['la rue', 'la roue'], a: 1 },
      { t: 'find', snd: 'u', s: 'Le [loup] [joue] [sous] la [roue].', why: 'loup, joue, sous and roue all have [u].' },
      { t: 'sound', w: 'le g[oû]t', opts: ['u', 'y', 'a'], a: 'u' },
    ],
    quiz: [
      { t: 'listen', say: 'dessous', opts: ['dessus', 'dessous'], a: 1, why: 'dessous (under) has [u]; dessus (on top) has [y].' },
      { t: 'listen', say: 'la rue', opts: ['la rue', 'la roue'], a: 0 },
      { t: 'sound', w: 'la s[ou]pe', opts: ['y', 'u', 'i'], a: 'u' },
      { t: 'sound', w: 'la r[u]e', opts: ['u', 'y', 'a'], a: 'y' },
      { t: 'same', a: 'où', b: 'ou', same: true, why: 'où (where) and ou (or) sound the same.' },
      { t: 'dict', say: 'le loup', acc: ['le loup', 'loup'] },
      { t: 'silent', w: 'le lou{p}', why: 'The p of loup is silent. The o and u together make the sound [u], so neither is silent.' },
    ],
    words: [
      { w: 'la soupe', en: 'soup', nd: 'soupe' },
      { w: 'la roue', en: 'wheel', nd: 'roue' },
      { w: 'le loup', en: 'wolf', nd: 'loup' },
      { w: 'le goût', en: 'taste', nd: 'goût' },
      { w: 'le chou', en: 'cabbage', nd: 'chou' },
      { w: 'la poupée', en: 'doll', nd: 'poupée' },
    ],
    adds: { nd: ['soupe', 'roue', 'loup', 'goût', 'chou', 'poupée'] },
  },
  {
    id: 'a1-05', level: 'A1', type: 'lesson', theme: 'Prononciation', title: 'Le son [e] : é, -er, -ez, -et', sub: 'The closed e',
    learn: [
      { ipa: true },
      'The sound [e] is a little like the ay in “day”, but short and steady: your mouth doesn’t move while you say it.',
      { ex: ['le b[é]b[é]', 'the baby'] },
      'é always makes this sound.',
      { ex: ['l’[é]t[é]', 'summer'] },
      'At the end of a word, -er and -ez sound like é: the r and the z are silent.',
      { table: [['Spelling', 'Example'], ['é', 'l’[é]t[é]'], ['-er', 'le dîn[er]'], ['-ez', 'vous parl[ez]'], ['et', 'le pain [et] le lait']] },
      { ex: ['le boulang[er], le pommi[er]', 'the baker, the apple tree'] },
      'The word et (and) is said [e]: its t is always silent.',
      { ex: ['le b[é]b[é] [et] le boulang[er]', 'the baby and the baker'] },
      'In a few short words, -er is said differently and the r is heard. You’ll meet them later.',
      { ex: ['la mer, hier', 'the sea, yesterday'] },
    ],
    passage: {
      title: 'En été',
      lines: [
        ['En [é]t[é], le b[é]b[é] dort sous le pommi[er].', 'In summer, the baby sleeps under the apple tree.'],
        ['Le boulang[er] arrive avec le dîn[er].', 'The baker arrives with dinner.'],
        ['Il pose le pani[er] sur le roch[er].', 'He puts the basket on the rock.'],
        ['Le b[é]b[é] [et] le boulang[er] mangent.', 'The baby and the baker eat.'],
      ],
    },
    practice: [
      { t: 'find', snd: 'e', s: 'Le [bébé] [et] le [boulanger].', why: 'bébé, et and boulanger have [e]. Le has a different, lighter e.' },
      { t: 'silent', w: 'le boulange{r}', why: 'At the end of boulanger, the r is silent: -er sounds like é.' },
      { t: 'sound', w: 'le dîn[er]', opts: ['e', 'i', 'a'], a: 'e' },
      { t: 'same', a: 'parler', b: 'parlé', same: true, why: '-er and é sound the same at the end of a word.' },
    ],
    quiz: [
      { t: 'sound', w: 'le roch[er]', opts: ['e', 'u', 'y'], a: 'e' },
      { t: 'sound', w: 'l’[é]té', opts: ['a', 'e', 'i'], a: 'e' },
      { t: 'listen', say: 'le bébé', opts: ['le bébé', 'le pâté', 'le dîner'], a: 0 },
      { t: 'silent', w: 'le pommie{r}' },
      { t: 'dict', say: 'l’été', acc: ['l’été', "l'été", 'été'] },
      { t: 'mc', q: 'In which word is the end NOT said [e]?', opts: ['le dîner', 'vous parlez', 'et', 'la mer'], a: 3, why: 'In la mer, the r is heard and the vowel is more open.' },
      { t: 'find', snd: 'e', s: 'Le [boulanger] [et] le [bébé].' },
    ],
    words: [
      { w: 'le bébé', en: 'baby', nd: 'bébé' },
      { w: 'le dîner', en: 'dinner', nd: 'dîner' },
      { w: 'l’été', en: 'summer', nd: 'été' },
      { w: 'le boulanger', en: 'baker', nd: 'boulanger' },
      { w: 'le pommier', en: 'apple tree', nd: 'pommier' },
      { w: 'le rocher', en: 'rock', nd: 'rocher' },
    ],
    adds: { nd: ['bébé', 'dîner', 'été', 'boulanger', 'pommier', 'rocher'] },
  },
  {
    id: 'a1-06', level: 'A1', type: 'review', theme: 'Révision', title: 'Révision 1', sub: 'Silent letters, [a], [i], [y], [u] and [e]',
    learn: [
      { ipa: true },
      'Final consonants and a final -e are usually silent.',
      { ex: ['le cha{t}, la port{e}', 'the cat, the door'] },
      'a, à and â all make the open [a].',
      { ex: ['la t[a]sse', 'the cup'] },
      'i, î and y make [i]; u and û make [y], with rounded lips.',
      { ex: ['la p[i]le, le m[u]r', 'the pile, the wall'] },
      'ou, où and oû make [u].',
      { ex: ['la p[ou]le', 'the hen'] },
      'é, and -er, -ez at the end of a word, make [e]. So does et.',
      { ex: ['le d[é], la pur[é]e', 'the dice, the mash'] },
      { table: [['Sound', 'Spellings', 'Example'], ['[a]', 'a, à, â', 'la t[a]sse'], ['[i]', 'i, î, y', 'la p[i]le'], ['[y]', 'u, û', 'le m[u]r'], ['[u]', 'ou, où, oû', 'la p[ou]le'], ['[e]', 'é, -er, -ez, et', 'le d[é]']] },
    ],
    passage: {
      title: 'Au café',
      lines: [
        ['La p[ou]le boit du j[u]s dans une t[a]sse.', 'The hen is drinking juice from a cup.'],
        ['Près du m[u]r, il [y] a une p[i]le de livres.', 'Near the wall, there’s a pile of books.'],
        ['Le b[é]b[é] mange de la pur[é]e.', 'The baby is eating mashed potatoes.'],
        ['P[a]p[a] j[ou]e aux d[é]s.', 'Dad is playing dice.'],
      ],
    },
    practice: [
      { t: 'same', a: 'la poule', b: 'la pile', same: false, why: 'La poule has [u]; la pile has [i].' },
      { t: 'find', snd: 'y', s: 'Le [mur] est [dur].', why: 'mur and dur have [y]. Here the final r is heard.' },
      { t: 'silent', w: 'le{s} dé{s}' },
      { t: 'sound', w: 'la t[a]sse', opts: ['a', 'e', 'u'], a: 'a' },
      { t: 'listen', say: 'la purée', opts: ['la purée', 'la poupée'], a: 0, why: 'La purée has [y]; la poupée has [u].' },
    ],
    quiz: [
      { t: 'listen', say: 'la poule', opts: ['la pile', 'la poule', 'la pâte'], a: 1 },
      { t: 'sound', w: 'le m[u]r', opts: ['u', 'y', 'i'], a: 'y' },
      { t: 'sound', w: 'la p[ou]le', opts: ['u', 'y', 'e'], a: 'u' },
      { t: 'sound', w: 'le d[é]', opts: ['a', 'e', 'i'], a: 'e' },
      { t: 'silent', w: 'le cha{t}' },
      { t: 'same', a: 'la rue', b: 'la roue', same: false, why: 'la rue has [y]; la roue has [u].' },
      { t: 'dict', say: 'la tasse', acc: ['la tasse', 'tasse'] },
      { t: 'mc', q: 'Which word has the [i] sound?', opts: ['la pile', 'la poule', 'le mur', 'le dé'], a: 0 },
    ],
    words: [
      { w: 'le mur', en: 'wall', nd: 'mur' },
      { w: 'la poule', en: 'hen', nd: 'poule' },
      { w: 'la tasse', en: 'cup', nd: 'tasse' },
      { w: 'le dé', en: 'dice (one of a pair)', nd: 'dé' },
      { w: 'la pile', en: 'pile; battery', nd: 'pile' },
      { w: 'la purée', en: 'mash; purée', nd: 'purée' },
    ],
    adds: { nd: ['mur', 'poule', 'tasse', 'dé', 'pile', 'purée'] },
  },
];
