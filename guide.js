/* Apprenons le français ! — grammar guide content (edit freely) */
window.GUIDE = {
  verbs: [
    {
      id: 'present', title: 'présent',
      use: 'What is happening now, what happens regularly, and things that are always true. French has no separate "-ing" form, so the présent covers both "I eat" and "I am eating". It is also used with depuis for something that started in the past and is still going on.',
      form: [
        'Stem + present ending. Regular verbs follow one of three patterns:',
        { table: [['', '-er: parler', '-ir: finir', '-re: vendre'],
          ['je', 'parle', 'finis', 'vends'], ['tu', 'parles', 'finis', 'vends'], ['il, elle, on', 'parle', 'finit', 'vend'],
          ['nous', 'parlons', 'finissons', 'vendons'], ['vous', 'parlez', 'finissez', 'vendez'], ['ils, elles', 'parlent', 'finissent', 'vendent']] },
        'Many common verbs are irregular (être, avoir, aller, faire).',
      ],
      ex: [['Je mange une pomme.', 'I am eating an apple.'], ['Elle travaille le lundi.', 'She works on Mondays.'], ['J’habite ici depuis deux ans.', 'I have lived here for two years.']],
    },
    {
      id: 'imperatif', title: 'impératif',
      use: 'Commands, instructions and suggestions. It has only three forms: tu (one person you know well), nous ("let’s") and vous (several people, or politely to one). There is no subject pronoun.',
      form: 'The present tense forms without the subject. -er verbs (and aller, offrir, ouvrir) drop the s of the tu form: mange, va. Object pronouns come after the verb, joined by hyphens, and me/te become moi/toi: donne-le-moi, lève-toi. The s comes back before y and en: vas-y, manges-en.',
      ex: [['Finis tes légumes !', 'Finish your vegetables!'], ['Allons-y !', 'Let’s go!'], ['Donnez-le-moi, s’il vous plaît.', 'Give it to me, please.']],
    },
    {
      id: 'fproche', title: 'futur proche',
      use: [
        'What is going to happen: plans, intentions, and things about to happen. In everyday speech it is more common than the futur simple.',
        { ex: ['Ce soir, je vais regarder un film.', 'Tonight I’m going to watch a film.'] },
        'It also says that something is about to happen, judging by what you can see.',
        { ex: ['Attention, tu vas tomber !', 'Careful, you’re going to fall!'] },
      ],
      form: [
        'Aller in the présent + the infinitive.',
        { table: [['', 'partir'], ['je', 'vais partir'], ['tu', 'vas partir'], ['il, elle, on', 'va partir'], ['nous', 'allons partir'], ['vous', 'allez partir'], ['ils, elles', 'vont partir']] },
        'Reflexive and object pronouns go in front of the infinitive, not in front of aller.',
        { ex: ['Je vais me lever. Je vais le faire.', 'I’m going to get up. I’m going to do it.'] },
        'In the negative, ne … pas goes around aller.',
        { ex: ['Nous n’allons pas rester longtemps.', 'We aren’t going to stay long.'] },
      ],
      ex: [['Il va pleuvoir cet après-midi.', 'It’s going to rain this afternoon.'], ['Qu’est-ce que vous allez faire ce week-end ?', 'What are you going to do this weekend?']],
    },
    {
      id: 'precent', title: 'passé récent',
      use: [
        'Something that has just happened, a moment ago. English uses “have just” + the past participle.',
        { ex: ['Je viens de finir mes devoirs.', 'I’ve just finished my homework.'] },
      ],
      form: [
        'Venir in the présent + de + the infinitive. De becomes d’ before a vowel or a silent h.',
        { table: [['', 'arriver'], ['je', 'viens d’arriver'], ['tu', 'viens d’arriver'], ['il, elle, on', 'vient d’arriver'], ['nous', 'venons d’arriver'], ['vous', 'venez d’arriver'], ['ils, elles', 'viennent d’arriver']] },
        'Reflexive and object pronouns go between de and the infinitive. De becomes d’ before y and en too.',
        { ex: ['Elle vient de se lever. Je viens d’y aller.', 'She has just got up. I’ve just been there.'] },
      ],
      ex: [['Le train vient de partir.', 'The train has just left.'], ['Nous venons de lui téléphoner.', 'We’ve just phoned him.']],
    },
    {
      id: 'pc', title: 'passé composé',
      use: 'A completed action or event in the past, the everyday spoken past tense. Use it for what happened, especially one-off events or a sequence of events.',
      form: [
        'Present of avoir or être + past participle.',
        { ex: ['J’ai mangé. Tu as fini tes devoirs.', 'I ate. You finished your homework.'] },
        'Verbs of movement and change of state (aller, venir, partir, naître…) use être, and their participle agrees with the subject.',
        { ex: ['Elle est partie. Ils sont nés à Lyon.', 'She left. They were born in Lyon.'] },
        'All reflexive verbs use être too.',
        { ex: ['Nous nous sommes levés tôt.', 'We got up early.'] },
        'With avoir, the participle doesn’t agree with the subject, but it agrees with a direct object pronoun placed before it.',
        { ex: ['Elle a acheté la robe. Elle l’a achetée.', 'She bought the dress. She bought it.'] },
      ],
      ex: [['J’ai fini mes devoirs.', 'I finished my homework.'], ['Nous sommes allés à Paris.', 'We went to Paris.'], ['Elle s’est levée tôt.', 'She got up early.']],
    },
    {
      id: 'imparfait', title: 'imparfait',
      use: 'Background and description in the past: what was going on, what things were like, and what used to happen regularly. It often sets the scene for an event in the passé composé.',
      form: [
        'Take the nous form of the présent, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient.',
        { ex: ['nous parlons → je parlais, nous parlions', 'we speak → I was speaking, we were speaking'] },
        'Only être is irregular. Its stem is ét-:',
        { table: [['', 'être'], ['je', 'étais'], ['tu', 'étais'], ['il, elle, on', 'était'], ['nous', 'étions'], ['vous', 'étiez'], ['ils, elles', 'étaient']] },
      ],
      ex: [['Il pleuvait quand je suis sorti.', 'It was raining when I went out.'], ['Quand j’étais petit, je jouais au foot.', 'When I was little, I used to play football.']],
    },
    {
      id: 'futur', title: 'futur simple',
      use: 'What will happen. After quand (when) and dès que (as soon as) referring to the future, French uses the futur where English uses the present.',
      form: 'Infinitive (drop the final -e of -re verbs) + -ai, -as, -a, -ons, -ez, -ont. Some stems are irregular: ir- (aller), ser- (être), aur- (avoir), fer- (faire), pourr- (pouvoir).',
      ex: [['Demain, nous partirons à huit heures.', 'Tomorrow we will leave at eight.'], ['Je t’appellerai quand j’arriverai.', 'I will call you when I arrive. (futur after quand: “when I arrive”)'], ['Je te répondrai dès que je pourrai.', 'I will answer you as soon as I can. (futur after dès que: “as soon as I can”)']],
    },
    {
      id: 'cond', title: 'conditionnel présent',
      use: 'What would happen: hypotheses after si + imparfait, polite requests and wishes, and the future seen from the past.',
      form: 'The futur stem + the imparfait endings: -ais, -ais, -ait, -ions, -iez, -aient.',
      ex: [['Si j’avais le temps, je voyagerais.', 'If I had the time, I would travel.'], ['Je voudrais un café, s’il vous plaît.', 'I would like a coffee, please.']],
    },
    {
      id: 'pqp', title: 'plus-que-parfait',
      use: 'An action that had already happened before another past moment — "had done".',
      form: 'Imparfait of avoir or être + past participle, with the same agreement rules as the passé composé.',
      ex: [['Quand je suis arrivé, le film avait déjà commencé.', 'When I arrived, the film had already started.'], ['Elle était partie avant midi.', 'She had left before noon.']],
    },
    {
      id: 'subj', title: 'subjonctif présent',
      use: 'Used after que when the main clause expresses wanting, necessity, feeling, doubt or possibility (je veux que, il faut que, je suis content que, je doute que), and after some conjunctions (pour que, avant que, bien que).',
      form: 'Take the ils form of the présent, drop -ent, add -e, -es, -e, -ions, -iez, -ent. Common irregulars: être (que je sois), avoir (que j’aie), aller (que j’aille), faire (que je fasse), pouvoir (que je puisse).',
      ex: [['Il faut que tu partes.', 'You have to leave.'], ['Je veux qu’elle vienne.', 'I want her to come.'], ['Bien qu’il soit fatigué, il travaille.', 'Although he is tired, he is working.']],
    },
    {
      id: 'cp', title: 'conditionnel passé',
      use: 'What would have happened but didn’t: after si + plus-que-parfait, and for regrets and reproaches.',
      form: 'Conditionnel of avoir or être + past participle.',
      ex: [['Si tu m’avais appelé, je serais venu.', 'If you had called me, I would have come.'], ['J’aurais dû partir plus tôt.', 'I should have left earlier.']],
    },
    {
      id: 'fa', title: 'futur antérieur',
      use: 'An action that will be finished before a moment in the future — "will have done". Often used after quand or dès que.',
      form: 'Futur of avoir or être + past participle.',
      ex: [['J’aurai fini avant ce soir.', 'I will have finished before this evening.'], ['Dès qu’il sera rentré, nous mangerons.', 'As soon as he is (will have) come home, we will eat.']],
    },
    {
      id: 'ps', title: 'passé simple',
      use: 'The literary past tense. It does the same job as the passé composé but is used in novels, history and formal writing, not in conversation. You mostly need to recognise it.',
      form: '-er verbs: -ai, -as, -a, -âmes, -âtes, -èrent. Most -ir and -re verbs: -is, -is, -it, -îmes, -îtes, -irent. Some verbs use -us (avoir: il eut, être: il fut).',
      ex: [['Il ouvrit la porte et sortit.', 'He opened the door and went out.'], ['Ils vécurent heureux.', 'They lived happily.']],
    },
  ],
  pronouns: [
    {
      id: 'subj', title: 'Subject pronouns',
      list: 'je, tu, il, elle, on, nous, vous, ils, elles',
      use: [
        'Who does the action. Use tu for one person you know well, and vous for several people or politely for one.',
        { ex: ['Vous parlez français ?', 'Do you speak French?'] },
        'On means “one” or, in everyday speech, “we”.',
        { ex: ['On va au cinéma ?', 'Shall we go to the cinema?'] },
        'Ils is used for a mixed group; elles only for an all-female group.',
        { ex: ['Paul et Marie ? Ils sont au travail.', 'Paul and Marie? They’re at work.'] },
        'Je becomes j’ before a vowel or a silent h.',
        { ex: ['J’habite à Nice.', 'I live in Nice.'] },
      ],
      ex: [],
    },
    {
      id: 'do', title: 'Direct object pronouns',
      list: 'me, te, le, la, nous, vous, les',
      use: [
        'Replace a person or thing that follows the verb directly, without a preposition (je vois Marie → je la vois).',
        { ex: ['Tu prends le livre ? — Oui, je le prends.', 'Are you taking the book? — Yes, I’m taking it.'] },
        'They go before the verb, and before the auxiliary in compound tenses.',
        { ex: ['Ce livre ? Je l’ai lu hier.', 'This book? I read it yesterday.'] },
        'Le and la become l’ before a vowel.',
        { ex: ['Cette chanson ? Je l’adore.', 'That song? I love it.'] },
        'In compound tenses with avoir, the past participle agrees with a direct object pronoun: la → -e, les → -s or -es.',
        { ex: ['J’ai vu tes sœurs. Je les ai vues hier.', 'I saw your sisters. I saw them yesterday.'] },
      ],
      ex: [['Il nous regarde.', 'He is looking at us.']],
    },
    {
      id: 'io', title: 'Indirect object pronouns',
      list: 'me, te, lui, nous, vous, leur',
      use: [
        'Replace à + a person (je parle à Paul → je lui parle).',
        { ex: ['Je téléphone à ma mère. Je lui téléphone.', 'I’m phoning my mother. I’m phoning her.'] },
        'Common verbs: parler à, donner à, téléphoner à, écrire à, obéir à, plaire à, ressembler à.',
        { ex: ['Ce film plaît à mes parents. Il leur plaît.', 'My parents like this film. They like it.'] },
        'Lui means “to him” and “to her”; leur means “to them”.',
        { ex: ['Il leur a écrit.', 'He wrote to them.'] },
        'There is no agreement with indirect objects.',
        { ex: ['Mes sœurs ? Je leur ai parlé hier.', 'My sisters? I spoke to them yesterday.'] },
      ],
      ex: [],
    },
    {
      id: 'refl', title: 'Reflexive pronouns',
      list: 'me, te, se, nous, vous, se',
      use: [
        'Used with reflexive (pronominal) verbs, where the action comes back to the subject or is part of the verb’s meaning: se lever (to get up), se souvenir (to remember).',
        { ex: ['Tu te souviens de moi ?', 'Do you remember me?'] },
        'The pronoun matches the subject.',
        { ex: ['Je me réveille à sept heures.', 'I wake up at seven.'] },
        'In compound tenses these verbs use être, and the participle usually agrees with the subject.',
        { ex: ['Elles se sont amusées.', 'They had fun.'] },
        'In the imperative, te becomes toi: lève-toi.',
        { ex: ['Lève-toi, il est tard !', 'Get up, it’s late!'] },
      ],
      ex: [['Dépêchez-vous !', 'Hurry up!']],
    },
    {
      id: 'y', title: 'y',
      list: 'y',
      use: [
        'Replaces a place (à, en, dans, chez + place): “there”.',
        { ex: ['Tu vas à Paris ? — Oui, j’y vais.', 'Are you going to Paris? — Yes, I’m going there.'] },
        'It also replaces à + a thing or idea (penser à quelque chose → y penser).',
        { ex: ['Je pense à mon examen. J’y pense.', 'I’m thinking about my exam. I’m thinking about it.'] },
        'It is not used for people: for à + a person, use lui or leur.',
        { ex: ['Je réponds à la lettre : j’y réponds. Je réponds à Paul : je lui réponds.', 'I answer the letter: I answer it. I answer Paul: I answer him.'] },
        'Before the futur and conditionnel of aller, y is left out (j’irai, not j’y irai).',
        { ex: ['Tu vas à Rome cet été ? — Oui, j’irai en juillet.', 'Are you going to Rome this summer? — Yes, I’ll go in July.'] },
      ],
      ex: [],
    },
    {
      id: 'en', title: 'en',
      list: 'en',
      use: [
        'Replaces de + a thing. It replaces a partitive (du, de la, des: “some”).',
        { ex: ['Tu veux du café ? — Oui, j’en veux.', 'Do you want some coffee? — Yes, I want some.'] },
        'It replaces a quantity: the number stays at the end.',
        { ex: ['Tu as des frères ? — Oui, j’en ai deux.', 'Do you have brothers? — Yes, I have two.'] },
        'It replaces complements with de (parler de, se souvenir de, venir de).',
        { ex: ['Il parle de son voyage. Il en parle.', 'He is talking about his trip. He is talking about it.'] },
        'The past participle never agrees with en.',
        { ex: ['Des pommes ? J’en ai mangé trois.', 'Apples? I ate three.'] },
      ],
      ex: [['Elle revient de Lyon. Elle en revient.', 'She is coming back from Lyon. She is coming back from there.']],
    },
    {
      id: 'order', title: 'Pronoun order',
      list: 'me te se nous vous → le la les → lui leur → y → en',
      use: [
        'When there are several pronouns before the verb, they always come in this order.',
        { ex: ['Il me le donne.', 'He gives it to me.'] },
        'Me, te, nous, vous and lui, leur can’t be used together: use à + a stressed pronoun instead.',
        { ex: ['Il me présente à elle.', 'He introduces me to her.'] },
        'In affirmative commands, pronouns go after the verb: direct object before indirect, then y, then en (donne-le-moi, donnez-leur-en).',
        { ex: ['Ton stylo ? Prête-le-moi, s’il te plaît.', 'Your pen? Lend it to me, please.'] },
      ],
      ex: [['Je la lui ai prêtée.', 'I lent it to him.'], ['Je leur en parlerai.', 'I will talk to them about it.']],
    },
  ],
};

/* Nouns & Determiners module */
window.GUIDE.nouns = [
  {
    id: 'plural', title: 'Making nouns plural',
    use: [
      'Most nouns add -s. The -s (or -x) is usually silent, so in speech the determiner (les, des, mes…) is what tells you it’s plural.',
      { ex: ['J’ai lu le livre. J’ai lu les livres.', 'I read the book. I read the books.'] },
    ],
    rules: [
      ['Most nouns: add -s', 'un livre → des livres'],
      ['-s, -x, -z: no change', 'un bras → des bras · une voix → des voix · un nez → des nez'],
      ['-eau, -au, -eu: add -x', 'un bateau → des bateaux · un jeu → des jeux (but des pneus, des bleus)'],
      ['-al: becomes -aux', 'un cheval → des chevaux (but des bals, des festivals, des carnavals)'],
      ['-ou: add -s', 'un trou → des trous, except seven that take -x: bijoux, cailloux, choux, genoux, hiboux, joujoux, poux'],
      ['-ail: add -s', 'un détail → des détails (but un travail → des travaux, un vitrail → des vitraux)'],
      ['Irregular', 'un œil → des yeux · monsieur → messieurs · madame → mesdames · le ciel → les cieux'],
      ['Compound nouns', 'un grand-père → des grands-pères · un rendez-vous → des rendez-vous'],
    ],
    ex: [['Les chevaux sont dans le champ.', 'The horses are in the field.'], ['J’ai mal aux yeux.', 'My eyes hurt.']],
  },
  {
    id: 'gender', title: 'Guessing the gender from the ending',
    use: [
      'Every noun is masculine or feminine, and no rule covers them all, so it’s best to learn each noun with its determiner (un livre, une table).',
      { ex: ['Le fromage et la viande', 'Cheese and meat'] },
      'Endings are a good guide, though.',
    ],
    rules: [
      ['Usually masculine', '-age (le voyage), -ment (le moment), -eau (le bateau), -isme (le tourisme), -oir (le miroir), -et (le jouet), -ier (le cahier), -al (le journal), -in (le jardin), -o (le vélo)'],
      ['Exceptions', 'la page, la plage, l’image, la cage · l’eau, la peau · la fin, la main · la photo, la radio, la moto'],
      ['Usually feminine', '-tion / -sion (la nation), -té (la liberté), -ure (la voiture), -ette (la baguette), -ance / -ence (la chance), -ie (la vie), -ée (l’année), -ade (la salade), -ude (l’habitude), -esse (la jeunesse), -ise (la surprise)'],
      ['Exceptions', 'l’été, le côté · le silence · le génie, l’incendie · le musée, le lycée · l’avion, le camion · le squelette'],
      ['-eur', 'qualities are feminine (la peur, la couleur, la chaleur) but le bonheur, le malheur, l’honneur; people and machines are masculine (le docteur, le moteur)'],
      ['Always masculine', 'days, months and seasons (le lundi, le printemps), languages (le français), trees, metals and colours (le rouge)'],
    ],
    ex: [['Une décision importante', 'An important decision']],
  },
  {
    id: 'people', title: 'Nouns for people: when the gender changes',
    use: 'For people, the noun usually follows the person’s gender, in one of three ways.',
    rules: [
      ['The word changes', 'ami → amie, cousin → cousine · -eur → -euse (vendeur, vendeuse) · -teur → -trice (acteur, actrice) · -er → -ère (boulanger, boulangère) · -ien → -ienne (musicien, musicienne) · -on → -onne (patron, patronne) · -e → -esse (prince, princesse)'],
      ['Different words', 'homme / femme · frère / sœur · oncle / tante · roi / reine · neveu / nièce'],
      ['Only the determiner changes', 'un / une élève · un / une enfant · un / une journaliste · un / une collègue · un / une touriste (many end in -e)'],
      ['The gender never changes', 'une personne, une victime, une vedette, une star (even for a man) · un témoin, un bébé, un individu, un génie (even for a woman)'],
      ['Animals', 'many have one gender for both sexes (une souris, une girafe, un serpent); some have pairs (chien / chienne, lion / lionne) or two words (cheval / jument)'],
    ],
    ex: [['Mon voisin est boulanger ; sa femme est boulangère aussi.', 'My neighbour is a baker; his wife is a baker too.'], ['C’est une personne très gentille.', 'He’s (or she’s) a very kind person.']],
  },
  {
    id: 'two', title: 'Same word, two genders, two meanings',
    use: [
      'A few nouns mean something different in the masculine and the feminine. The app treats them as separate nouns.',
      { ex: ['On fait un tour près de la tour Eiffel ?', 'Shall we take a walk near the Eiffel Tower?'] },
    ],
    rules: [
      ['le livre / la livre', 'book / pound'],
      ['le tour / la tour', 'turn, trip / tower'],
      ['le poste / la poste', 'job, set (TV) / post office'],
      ['le mode / la mode', 'method, mood / fashion'],
      ['le voile / la voile', 'veil / sail'],
      ['le manche / la manche', 'handle / sleeve'],
      ['le mémoire / la mémoire', 'dissertation / memory'],
    ],
    ex: [['Il habite près de la tour Eiffel.', 'He lives near the Eiffel Tower.'], ['On fait un tour ?', 'Shall we go for a walk?']],
  },
  {
    id: 'other', title: 'Other useful things to know',
    use: 'A few more patterns that come up often.',
    rules: [
      ['Only plural', 'les gens (people), les vacances (holidays), les fiançailles, les environs · some change meaning: une vacance (a vacancy) / les vacances'],
      ['Aspirated h', 'some words starting with h behave as if they started with a consonant: le héros, la haine, le hasard, la honte, le haricot (no l’, no liaison). Most are silent: l’homme, l’heure, l’hôtel'],
      ['Capitals', 'people from a country take a capital, languages and adjectives don’t: un Français parle français'],
      ['Nouns after numbers', 'there’s no extra word for “of”: trois livres, mille euros, but un million de personnes'],
    ],
    ex: [['Les gens sont partis en vacances.', 'People have gone on holiday.'], ['Le héros est arrivé à l’heure.', 'The hero arrived on time.']],
  },
];
window.GUIDE.dets = [
  {
    id: 'def', title: 'Definite articles', list: 'le, la, l’, les',
    use: [
      '“The”, for something specific.',
      { ex: ['Le livre est sur la table.', 'The book is on the table.'] },
      'French also uses them for things in general, where English uses no article: J’aime le café (I like coffee).',
      { ex: ['J’aime le chocolat.', 'I like chocolate.'] },
      'They’re also used for languages, countries and body parts.',
      { ex: ['Elle a mal à la tête.', 'She has a headache.'] },
      'And for habits on days of the week (le lundi = on Mondays).',
      { ex: ['Le lundi, je vais à la piscine.', 'On Mondays I go to the swimming pool.'] },
    ],
    rules: [
      ['Before a vowel or silent h', 'le / la → l’: l’école, l’homme (but le héros, with an aspirated h)'],
      ['à and de join with le and les', 'à + le = au, à + les = aux · de + le = du, de + les = des (au cinéma, le livre du professeur)'],
    ],
    ex: [],
  },
  {
    id: 'ind', title: 'Indefinite articles', list: 'un, une, des',
    use: [
      '“A” or “an”, and des for more than one, where English often uses “some” or nothing at all: J’ai des amis (I have friends).',
      { ex: ['Il y a un chat dans le jardin.', 'There’s a cat in the garden.'] },
    ],
    rules: [
      ['After a negative', 'un, une, des → de (d’): Je n’ai pas de voiture (but with être they stay: Ce n’est pas une voiture)'],
      ['Before a plural adjective', 'des → de when the adjective comes first, in careful French: de beaux jours, de grandes maisons'],
      ['Jobs after être', 'no article: Elle est médecin (but C’est un bon médecin)'],
    ],
    ex: [['Je n’ai pas de frère.', 'I don’t have a brother.']],
  },
  {
    id: 'part', title: 'Partitive articles', list: 'du, de la, de l’',
    use: [
      '“Some” or “any”, often nothing in English, for an amount of something you don’t count: food and drink (du pain, de l’eau), materials, and things like courage or patience.',
      { ex: ['Il faut de la patience.', 'It takes patience.'] },
      'Common after manger, boire, vouloir, acheter, avoir, il y a, and faire du sport.',
      { ex: ['Tu veux du café ?', 'Do you want some coffee?'] },
    ],
    rules: [
      ['Before a vowel or silent h', 'du / de la → de l’: de l’eau, de l’argent'],
      ['After a negative', '→ de (d’): Je ne bois pas de café · Il n’y a plus d’eau'],
      ['With amounts', '→ de: beaucoup de pain, un verre d’eau, un peu de sel, assez d’argent'],
      ['Likes and dislikes', 'aimer, adorer, préférer, détester talk about things in general, so they take le / la: J’aime le pain (but Je mange du pain)'],
    ],
    ex: [['Je ne mange pas de viande.', 'I don’t eat meat.']],
  },
  {
    id: 'pos', title: 'Possessive determiners', list: 'mon, ma, mes · ton, ta, tes · son, sa, ses · notre, nos · votre, vos · leur, leurs',
    use: [
      '“My, your, his, her, our, their.” The determiner agrees with the thing owned, not the owner: son père and sa mère can both mean his or her father and mother.',
      { ex: ['Sa voiture est rouge.', 'His (or her) car is red.'] },
    ],
    rules: [
      ['je', 'mon (m.) · ma (f.) · mes (pl.)'], ['tu', 'ton · ta · tes'], ['il, elle, on', 'son · sa · ses'],
      ['nous', 'notre · nos'], ['vous', 'votre · vos'], ['ils, elles', 'leur · leurs'],
      ['Before a vowel or silent h', 'ma, ta, sa → mon, ton, son even for feminine nouns: mon amie, son école, ton histoire'],
      ['Body parts', 'with a reflexive verb, use le / la / les instead: Je me lave les mains (not mes mains)'],
    ],
    ex: [['Mon amie Claire arrive demain.', 'My friend Claire arrives tomorrow.']],
  },
  {
    id: 'dem', title: 'Demonstrative determiners', list: 'ce, cet, cette, ces',
    use: [
      '“This, that, these, those.” French uses the same word for “this” and “that”.',
      { ex: ['Cet hôtel est trop cher.', 'This hotel is too expensive.'] },
    ],
    rules: [
      ['ce', 'masculine: ce livre'], ['cet', 'masculine before a vowel or silent h: cet homme, cet arbre (but ce héros)'],
      ['cette', 'feminine: cette maison'], ['ces', 'plural: ces livres, ces maisons'],
      ['-ci and -là', 'add them to the noun to make the difference: ce livre-ci (this book) / ce livre-là (that book)'],
    ],
    ex: [['Tu préfères cette robe-ci ou cette robe-là ?', 'Do you prefer this dress or that one?']],
  },
];

/* ---------------- Adjectives & Adverbs ---------------- */
window.GUIDE.adjs = [
  {
    id: 'agree', title: 'Agreement', list: 'vert, verte, verts, vertes',
    use: [
      'An adjective takes the gender and number of the noun or pronoun it describes: masculine or feminine, singular or plural.',
      { ex: ['Elle porte une robe verte.', 'She is wearing a green dress.'] },
      'It agrees after être too: la robe est verte, elles sont contentes.',
      { ex: ['Nous sommes contentes.', 'We (f.) are happy.'] },
    ],
    rules: [
      ['Feminine: add -e', 'vert → verte, grand → grande; no change if it already ends in -e: rapide, rouge'],
      ['Plural: add -s', 'vert → verts, verte → vertes; no change after -s or -x: français, heureux'],
      ['-eux → -euse', 'heureux → heureuse, sérieux → sérieuse'],
      ['-if → -ive', 'actif → active, naïf → naïve'],
      ['-er → -ère', 'cher → chère, léger → légère'],
      ['Double the consonant', 'bon → bonne, gentil → gentille, cruel → cruelle, ancien → ancienne'],
      ['-al → -aux', 'normal → normaux (but normale, normales in the feminine)'],
      ['Masculine and feminine together', 'the masculine plural: Paul et Marie sont contents'],
      ['Some never change', 'marron, orange, super, cool: des chaussures marron'],
    ],
    ex: [['Les enfants sont heureux.', 'The children are happy.']],
  },
  {
    id: 'beau', title: 'beau, nouveau, vieux', list: 'beau / bel / belle · nouveau / nouvel / nouvelle · vieux / vieil / vieille',
    use: [
      'Five adjectives have a special masculine form before a noun that starts with a vowel or a silent h, so that they flow into the noun: bel, nouvel, vieil, fol, mol.',
      { ex: ['C’est un bel appartement.', 'It’s a beautiful apartment.'] },
    ],
    rules: [
      ['Before a vowel', 'un bel arbre, un nouvel ami, un vieil homme'],
      ['Before a consonant', 'un beau jardin, un nouveau livre, un vieux chien'],
      ['Feminine', 'belle, nouvelle, vieille: une belle maison'],
      ['Plural', 'beaux, nouveaux, vieux: de beaux arbres'],
    ],
    ex: [['J’ai un nouvel ami.', 'I have a new friend.']],
  },
  {
    id: 'place', title: 'Position', list: 'une maison verte · une belle maison',
    use: [
      'Most adjectives go after the noun: colours, nationalities, shapes, and longer adjectives (une voiture rouge, un film intéressant).',
      { ex: ['C’est un film intéressant.', 'It’s an interesting film.'] },
      'A few short, common ones go before it.',
      { ex: ['Nous avons une belle maison.', 'We have a beautiful house.'] },
    ],
    rules: [
      ['BAGS: before the noun', 'Beauty (beau, joli), Age (jeune, vieux, nouveau), Goodness (bon, mauvais, gentil), Size (grand, petit, gros, long)'],
      ['Some change meaning', 'un ancien ami (a former friend) / une maison ancienne (an old house); ma propre chambre (my own room) / une chambre propre (a clean room)'],
      ['des → de before an adjective', 'in careful French: de belles maisons (des belles maisons is common when speaking)'],
    ],
    ex: [['Il a un petit chien noir.', 'He has a small black dog.']],
  },
];
window.GUIDE.advs = [
  {
    id: 'ment', title: 'Adverbs in -ment', list: 'lent → lentement',
    use: [
      'Most adverbs of manner (how something is done) are made from an adjective, like English -ly.',
      { ex: ['Il parle lentement.', 'He speaks slowly.'] },
      'They never change: no agreement.',
      { ex: ['Elles parlent lentement.', 'They (f.) speak slowly.'] },
    ],
    rules: [
      ['Feminine + -ment', 'lent → lente → lentement, heureux → heureuse → heureusement'],
      ['After a vowel: masculine + -ment', 'vrai → vraiment, poli → poliment, absolu → absolument'],
      ['-ant → -amment', 'constant → constamment, bruyant → bruyamment'],
      ['-ent → -emment', 'prudent → prudemment, récent → récemment (both said “-amment”)'],
      ['Some take -ément', 'précis → précisément, profond → profondément, énorme → énormément'],
      ['Irregular', 'bon → bien, mauvais → mal, gentil → gentiment, bref → brièvement'],
    ],
    ex: [['Elle conduit prudemment.', 'She drives carefully.']],
  },
  {
    id: 'other', title: 'Other adverbs', list: 'bien, mal, vite, souvent, toujours, beaucoup, ici…',
    use: [
      'Many common adverbs don’t end in -ment. They say how (bien, mal, vite), how often (souvent, parfois, toujours), how much (beaucoup, peu, trop), when (demain, bientôt, tard) or where (ici, loin, partout).',
      { ex: ['Nous voyageons souvent.', 'We often travel.'] },
    ],
    rules: [
      ['Position', 'usually right after the verb: Il travaille beaucoup. Elle chante bien.'],
      ['ne … jamais', 'jamais needs ne before the verb: Il ne travaille jamais.'],
      ['Compound tenses', 'short adverbs go between the auxiliary and the participle: J’ai bien dormi.'],
    ],
    ex: [['Tu marches vite.', 'You walk fast.'], ['Elle ne mange jamais ici.', 'She never eats here.']],
  },
];
