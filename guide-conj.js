/* Apprenons le français ! — grammar guide for the Conjunctions module (edit freely; MIT licence)
   Groups 1–8 are Study Content groups; "moods" and "small" are guide-only reference sections. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.conj = [
  /* ---------------------------------------------------------------- joining words */
  {
    id: 'join', title: 'Joining words', level: 'A1', color: '#872222',
    intro: 'These link two words, two phrases or two sentences of the same kind. French learners remember them with “Mais où est donc Ornicar ?”: mais, ou, et, donc, or, ni, car.',
    items: [
      {
        id: 'et-ou-mais', title: 'et, ou, mais', list: 'and · or · but',
        use: [
          'Et adds.',
          { ex: ['Je voudrais un café et un croissant.', 'I’d like a coffee and a croissant.'] },
          'Ou gives a choice.',
          { ex: ['Tu veux du thé ou du café ?', 'Do you want tea or coffee?'] },
          'Mais introduces something unexpected or opposite. All three join nouns, adjectives, verbs or whole sentences.',
          { ex: ['Il est petit mais très fort.', 'He’s small but very strong.'] },
        ],
        rules: [
          ['et', 'du pain et du fromage; Elle chante et elle danse.'],
          ['ou (ou bien)', 'du thé ou du café ? Tu viens ou tu restes ?'],
          ['mais', 'C’est cher, mais c’est bon.'],
          ['Two subjects with et', 'the verb is plural: Paul et Marie sont là.'],
        ],
        ex: [],
      },
      {
        id: 'donc-car', title: 'donc, car, or', list: 'so · because · now, yet',
        use: [
          'Donc gives a result.',
          { ex: ['Je pense, donc je suis.', 'I think, therefore I am.'] },
          'Car gives a reason, mostly in writing; when speaking, people say parce que.',
          { ex: ['Elle est fatiguée, car elle a mal dormi.', 'She’s tired, because she slept badly.'] },
          'Or (“now”, “yet”) brings in a new fact in an argument and is mostly written.',
          { ex: ['Tous les hommes sont mortels. Or, Socrate est un homme.', 'All men are mortal. Now, Socrates is a man.'] },
        ],
        rules: [
          ['donc', 'result: Il pleut, donc je prends un parapluie.'],
          ['car', 'reason, after a comma: Je reste ici, car il pleut.'],
          ['or', 'Il devait venir. Or, il n’est pas venu.'],
        ],
        ex: [],
      },
      {
        id: 'ni', title: 'ni … ni', list: 'neither … nor',
        use: [
          'Ni … ni joins two negative ideas. It needs ne before the verb, and pas disappears.',
          { ex: ['Il ne parle ni anglais ni espagnol.', 'He speaks neither English nor Spanish.'] },
        ],
        rules: [
          ['With ne', 'Je ne bois ni thé ni café.'],
          ['Articles', 'du, de la, des disappear: ni thé ni café; le, la, les stay: Je n’aime ni le thé ni le café.'],
          ['As subjects', 'Ni Paul ni Marie ne sont venus.'],
          ['Also', 'et … et (both … and), soit … soit (either … or), ou … ou'],
        ],
        ex: [['Je n’ai ni frère ni sœur.', 'I have no brothers or sisters.']],
      },
      {
        id: 'join-np', title: 'Joining words and phrases', list: 'à Paris et à Lyon · le thé et le café',
        use: [
          'When two phrases are joined, French usually repeats the small words in front of each one: articles, possessives and prepositions.',
          { ex: ['J’ai invité mes cousins et mes voisins.', 'I invited my cousins and neighbours.'] },
        ],
        rules: [
          ['Articles and possessives', 'le frère et la sœur; mon père et ma mère'],
          ['Prepositions', 'à Paris et à Lyon; de la viande et du poisson'],
          ['Join the Sentences', 'J’aime le thé. J’aime le café. → J’aime le thé et le café.'],
        ],
        ex: [['Il habite entre Paris et Lyon.', 'He lives between Paris and Lyon.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- time */
  {
    id: 'time', title: 'Time', level: 'A2', color: '#542287',
    intro: 'These say when one action happens compared with another. Most are followed by the indicative; avant que and jusqu’à ce que take the subjunctive.',
    items: [
      {
        id: 'quand', title: 'quand, lorsque', list: 'when',
        use: [
          'Quand and lorsque both mean “when”; lorsque is a little more formal.',
          { ex: ['Quand j’étais petit, j’habitais à Lyon.', 'When I was little, I lived in Lyon.'] },
          'If the action is in the future, French uses the future after quand, where English uses the present.',
          { ex: ['Je t’appellerai quand je serai à la gare.', 'I’ll call you when I’m at the station.'] },
        ],
        rules: [
          ['Indicative', 'Quand il pleut, je prends le bus.'],
          ['Future after quand', 'Quand tu arriveras, appelle-moi. (When you arrive…)'],
          ['qu’ before a vowel', 'lorsqu’il, lorsqu’elle (but quand il)'],
        ],
        ex: [],
      },
      {
        id: 'pendant-que', title: 'pendant que, tandis que', list: 'while',
        use: [
          'Pendant que means “while”: two things at the same time.',
          { ex: ['Il écoute de la musique pendant qu’il travaille.', 'He listens to music while he works.'] },
          'Tandis que also means “while”, often with a contrast (see Contrast).',
          { ex: ['Il travaille tandis que son frère se repose.', 'He works while his brother rests.'] },
        ],
        rules: [
          ['Same time', 'Je cuisine pendant que tu mets la table.'],
          ['Contrast', 'Il aime la mer, tandis que sa femme préfère la montagne.'],
        ],
        ex: [],
      },
      {
        id: 'des-que', title: 'dès que, depuis que', list: 'as soon as · since',
        use: [
          'Dès que (or aussitôt que) means “as soon as”; like quand, it takes the future for future actions.',
          { ex: ['Appelle-moi dès que tu pourras.', 'Call me as soon as you can.'] },
          'Depuis que means “since” a moment, for something still going on.',
          { ex: ['Depuis qu’elle fait du sport, elle dort mieux.', 'Since she started exercising, she sleeps better.'] },
        ],
        rules: [
          ['dès que', 'Je pars dès que j’ai fini. Je t’écris dès que j’arriverai.'],
          ['depuis que', 'Depuis qu’il habite ici, il est heureux.'],
        ],
        ex: [],
      },
      {
        id: 'avant-que', title: 'avant que, après que, jusqu’à ce que', list: 'before · after · until',
        use: [
          'A classic trap: avant que takes the subjunctive…',
          { ex: ['Finis tes devoirs avant que ta mère rentre.', 'Finish your homework before your mother gets home.'] },
          '…but après que takes the indicative.',
          { ex: ['Il est arrivé après que nous sommes partis.', 'He arrived after we left.'] },
          'Jusqu’à ce que (until) and en attendant que (until, while waiting) take the subjunctive.',
          { ex: ['On reste jusqu’à ce que la pluie s’arrête.', 'We’re staying until the rain stops.'] },
        ],
        rules: [
          ['avant que + subjunctive', 'Rentre avant qu’il fasse nuit. (A ne may be added: avant qu’il ne fasse nuit.)'],
          ['après que + indicative', 'Il est parti après que tu es arrivé.'],
          ['jusqu’à ce que + subjunctive', 'Attends jusqu’à ce que je revienne.'],
          ['Same subject', 'use the infinitive: avant de partir, après être parti (see Preposition and Conjunction Pairs)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- cause and result */
  {
    id: 'cause', title: 'Cause and result', level: 'A2', color: '#874C22',
    intro: 'French has several words for “because”. They aren’t interchangeable: each fits a different place and situation.',
    items: [
      {
        id: 'parce-que', title: 'parce que, puisque, comme, car', list: 'because · since · as',
        use: [
          'Parce que gives the reason and answers “Pourquoi ?”.',
          { ex: ['Je ne sors pas parce qu’il fait froid.', 'I’m not going out because it’s cold.'] },
          'Puisque gives a reason the listener already knows.',
          { ex: ['Puisque tu insistes, je viens.', 'Since you insist, I’ll come.'] },
          'Comme gives the reason at the start of the sentence.',
          { ex: ['Comme il est tard, je rentre.', 'As it’s late, I’m going home.'] },
          'Car is the written “because”, after a comma.',
          { ex: ['Il est resté chez lui, car il était malade.', 'He stayed at home, because he was ill.'] },
        ],
        rules: [
          ['parce que', 'answers why: — Pourquoi tu pars ? — Parce que je suis fatigué.'],
          ['puisque', 'known reason: Puisque tu es là, aide-moi !'],
          ['comme', 'first in the sentence: Comme il pleut, on reste à la maison.'],
          ['car', 'written, never first: Le match est annulé, car il pleut.'],
          ['Also', 'étant donné que, vu que (given that); à cause de / grâce à + noun (see Preposition and Conjunction Pairs)'],
        ],
        ex: [],
      },
      {
        id: 'donc-alors', title: 'donc, alors, c’est pourquoi, si bien que', list: 'so · that’s why',
        use: [
          'These give the result. Donc and alors are everyday words.',
          { ex: ['J’ai raté le bus, alors je suis venu à pied.', 'I missed the bus, so I walked.'] },
          'C’est pourquoi starts a new sentence.',
          { ex: ['Il pleuvait. C’est pourquoi nous sommes restés.', 'It was raining. That’s why we stayed.'] },
          'Si bien que and de sorte que join the result to the cause.',
          { ex: ['Elle était malade, si bien qu’elle n’est pas venue.', 'She was ill, so she didn’t come.'] },
        ],
        rules: [
          ['donc / alors', 'Il pleut, alors on reste à la maison.'],
          ['c’est pourquoi', 'Il pleuvait. C’est pourquoi nous sommes restés.'],
          ['si bien que + indicative', 'Il a beaucoup travaillé, si bien qu’il a réussi.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- contrast */
  {
    id: 'contrast', title: 'Contrast', level: 'B1', color: '#225D87',
    intro: 'These set two ideas against each other. Bien que and quoique take the subjunctive; même si, alors que and tandis que take the indicative.',
    items: [
      {
        id: 'pourtant', title: 'mais, pourtant, cependant', list: 'but · yet · however',
        use: [
          'Mais joins two parts of a sentence.',
          { ex: ['C’est cher, mais c’est bon.', 'It’s expensive, but it’s good.'] },
          'Pourtant (yet) and cependant (however, more formal) can also start a new sentence or sit after the verb.',
          { ex: ['C’est simple, et pourtant personne ne comprend.', 'It’s simple, and yet nobody understands.'] },
        ],
        rules: [
          ['mais', 'Il fait beau, mais il fait froid.'],
          ['pourtant', 'Il a beaucoup travaillé. Pourtant, il a échoué. / Il a pourtant échoué.'],
          ['cependant', 'Le projet est intéressant. Cependant, il coûte cher.'],
        ],
        ex: [],
      },
      {
        id: 'alors-que', title: 'alors que, tandis que', list: 'whereas, while',
        use: [
          'Alors que and tandis que compare two facts that are both true but different. They take the indicative.',
          { ex: ['Il fait chaud à Nice alors qu’il neige à Paris.', 'It’s warm in Nice whereas it’s snowing in Paris.'] },
        ],
        rules: [
          ['alors que', 'Il travaille, alors que son frère dort.'],
          ['tandis que', 'Moi, j’aime le thé, tandis que lui préfère le café.'],
        ],
        ex: [],
      },
      {
        id: 'bien-que', title: 'bien que, quoique, même si', list: 'although · even if',
        use: [
          'Bien que and quoique mean “although” and take the subjunctive.',
          { ex: ['Bien qu’il fasse froid, les enfants jouent dehors.', 'Although it’s cold, the children are playing outside.'] },
          'Même si means “even if” and takes the indicative, never the subjunctive.',
          { ex: ['Même si tu cours, tu vas rater le train.', 'Even if you run, you’ll miss the train.'] },
        ],
        rules: [
          ['bien que + subjunctive', 'Bien qu’il soit fatigué, il continue.'],
          ['quoique + subjunctive', 'Quoiqu’elle soit riche, elle vit simplement.'],
          ['même si + indicative', 'Même s’il pleut, je sors.'],
          ['With a noun', 'malgré: malgré la pluie (see Preposition and Conjunction Pairs)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- condition */
  {
    id: 'cond', title: 'Condition', level: 'B1', color: '#4C8722',
    intro: 'Si is the main word for “if”, with strict tense rules. Other conditions take the subjunctive or the conditional.',
    items: [
      {
        id: 'si', title: 'si: the tense rules', list: 'si + présent → futur · si + imparfait → conditionnel',
        use: [
          'After si (if), French never uses the future or the conditional.',
          { ex: ['S’il fait beau demain, nous irons à la plage.', 'If it’s nice tomorrow, we’ll go to the beach.'] },
          'The tense after si decides the tense in the other half of the sentence.',
          { ex: ['Si j’étais riche, j’achèterais une maison.', 'If I were rich, I’d buy a house.'] },
        ],
        rules: [
          ['Real possibility', 'si + présent → futur (or présent, impératif): Si tu viens, on ira au cinéma.'],
          ['Imagined', 'si + imparfait → conditionnel: Si j’avais le temps, je voyagerais.'],
          ['Too late (B2)', 'si + plus-que-parfait → conditionnel passé: Si j’avais su, je serais venu.'],
          ['s’il, but si elle', 'si drops its i only before il and ils: s’il pleut, si elle veut'],
        ],
        ex: [],
      },
      {
        id: 'a-condition', title: 'à condition que, à moins que, au cas où, sauf si', list: 'provided that · unless · in case',
        use: [
          'Each of these takes a different mood. À condition que and à moins que take the subjunctive.',
          { ex: ['Je te prête ma voiture à condition que tu fasses attention.', 'I’ll lend you my car provided you’re careful.'] },
          'Au cas où takes the conditional.',
          { ex: ['Appelle-moi au cas où tu aurais un problème.', 'Call me in case you have a problem.'] },
          'Sauf si takes the indicative.',
          { ex: ['On mangera dehors, sauf s’il pleut.', 'We’ll eat outside, unless it rains.'] },
        ],
        rules: [
          ['à condition que + subjunctive', 'Je viens, à condition que tu conduises.'],
          ['à moins que + subjunctive', 'On sort, à moins qu’il (ne) pleuve.'],
          ['au cas où + conditional', 'Prends un parapluie au cas où il pleuvrait.'],
          ['sauf si + indicative', 'On sort, sauf s’il pleut.'],
          ['pourvu que + subjunctive', 'provided that, or “let’s hope”: Pourvu qu’il fasse beau !'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- purpose */
  {
    id: 'purpose', title: 'Purpose', level: 'B1', color: '#1F6B5C',
    intro: 'These say why someone does something: “so that”. They all take the subjunctive. When both halves have the same subject, use pour or afin de + infinitive instead.',
    items: [
      {
        id: 'pour-que', title: 'pour que, afin que', list: 'so that',
        use: [
          'Pour que and afin que (more formal) mean “so that”, with the subjunctive.',
          { ex: ['Je t’explique pour que tu saches.', 'I’m explaining so that you know.'] },
        ],
        rules: [
          ['Different subjects', 'Je parle lentement pour que tu comprennes.'],
          ['Same subject', 'pour + infinitive: Je parle lentement pour être compris.'],
          ['afin que', 'Nous vous écrivons afin que vous soyez informés.'],
        ],
        ex: [['Parle plus fort pour qu’on t’entende.', 'Speak louder so we can hear you.']],
      },
      {
        id: 'de-peur-que', title: 'de peur que, de crainte que', list: 'for fear that',
        use: [
          'These mean “for fear that”, “so that … not”, and take the subjunctive.',
          { ex: ['Je ferme la fenêtre de peur qu’il fasse froid.', 'I’m closing the window in case it gets cold.'] },
          'There is often a ne that doesn’t make the sentence negative.',
          { ex: ['Il parle bas de peur que le bébé ne se réveille.', 'He speaks quietly so that the baby doesn’t wake up.'] },
        ],
        rules: [
          ['de peur que + subjunctive', 'Il se cache de peur qu’on (ne) le voie.'],
          ['Same subject', 'de peur de + infinitive: Il court de peur d’être en retard.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- que and comparisons */
  {
    id: 'que', title: 'Saying, Thinking and Comparing', level: 'A2', color: '#7A4A12',
    intro: 'Que joins a verb to a whole sentence (“that”), and it builds comparisons. It becomes qu’ before a vowel, and unlike English “that”, it can never be left out.',
    items: [
      {
        id: 'que-verb', title: 'Verb + que', list: 'je pense que · je veux que',
        use: [
          'Verbs of saying, thinking and knowing take que + indicative.',
          { ex: ['Elle dit qu’elle est malade.', 'She says she’s ill.'] },
          'Verbs of wanting, feeling and necessity take que + subjunctive.',
          { ex: ['Il faut que tu partes.', 'You have to leave.'] },
        ],
        rules: [
          ['que + indicative', 'dire, penser, croire, savoir, espérer: Je pense qu’il viendra.'],
          ['que + subjunctive', 'vouloir, aimer, préférer, il faut, être content: Je veux que tu viennes.'],
          ['Never left out', 'Je sais qu’il est là. (I know he’s there.)'],
          ['Negative thinking (B2)', 'Je ne pense pas qu’il vienne (subjunctive).'],
        ],
        ex: [],
      },
      {
        id: 'compare', title: 'Comparisons: plus … que, comme', list: 'more … than · as … as · like',
        use: [
          'Que also means “than” and “as” in comparisons.',
          { ex: ['Paris est plus grand que Lyon.', 'Paris is bigger than Lyon.'] },
          'Comme means “like” or “as”.',
          { ex: ['Fais comme moi !', 'Do as I do!'] },
        ],
        rules: [
          ['plus / moins … que', 'Il est plus grand que moi. C’est moins cher que l’autre.'],
          ['aussi … que', 'Elle est aussi rapide que son frère.'],
          ['autant que', 'Je travaille autant que toi.'],
          ['comme', 'like: Il chante comme un oiseau. Fais comme tu veux.'],
          ['ainsi que', 'as well as: le directeur ainsi que les professeurs'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- pairs */
  {
    id: 'pairs', title: 'Preposition and Conjunction Pairs', level: 'B1', color: '#6A3A82',
    intro: 'Many conjunctions have a twin preposition. The preposition is followed by a noun or an infinitive; the conjunction by a whole sentence with its own subject and verb.',
    items: [
      {
        id: 'pair-table', title: 'The pairs', list: 'avant de / avant que · pour / pour que · malgré / bien que',
        use: [
          'Use the preposition with a noun.',
          { ex: ['Nous sortons malgré la pluie.', 'We’re going out despite the rain.'] },
          'Use it with an infinitive when both halves have the same subject.',
          { ex: ['Je bois un café avant de partir.', 'I have a coffee before leaving.'] },
          'Use the conjunction when the second half has its own subject.',
          { ex: ['Je bois un café avant qu’il parte.', 'I have a coffee before he leaves.'] },
        ],
        rules: [
          ['avant / avant que', 'avant le dîner, avant de manger / avant qu’il mange (subjunctive)'],
          ['après / après que', 'après le film, après avoir mangé / après qu’il a mangé (indicative)'],
          ['pour / pour que', 'pour toi, pour réussir / pour que tu réussisses (subjunctive)'],
          ['sans / sans que', 'sans argent, sans parler / sans que je le sache (subjunctive)'],
          ['pendant / pendant que', 'pendant le cours / pendant que tu dors'],
          ['depuis / depuis que', 'depuis lundi / depuis qu’il est parti'],
          ['jusqu’à / jusqu’à ce que', 'jusqu’à demain / jusqu’à ce qu’il revienne (subjunctive)'],
          ['à cause de / parce que', 'à cause de la pluie / parce qu’il pleut'],
          ['malgré / bien que', 'malgré la pluie / bien qu’il pleuve (subjunctive)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: moods */
  {
    id: 'moods', title: 'Moods after Conjunctions', guideOnly: true, color: '#225D87',
    intro: 'The conjunction decides the mood of the verb after it. This table brings together all the rules above.',
    items: [
      {
        id: 'mood-table', title: 'Indicative, subjunctive or conditional', list: 'parce qu’il pleut · bien qu’il pleuve · au cas où il pleuvrait',
        use: [
          'Most conjunctions take the indicative.',
          { ex: ['Je reste parce qu’il pleut.', 'I’m staying because it’s raining.'] },
          'The subjunctive comes after conjunctions of wanting, purpose, condition, concession and “before”.',
          { ex: ['Je sors bien qu’il pleuve.', 'I’m going out although it’s raining.'] },
          'Only au cas où takes the conditional.',
          { ex: ['Prends un parapluie au cas où il pleuvrait.', 'Take an umbrella in case it rains.'] },
        ],
        rules: [
          ['Indicative', 'et, mais, ou, donc, car, quand, lorsque, pendant que, dès que, depuis que, après que, parce que, puisque, comme, alors que, tandis que, même si, si, sauf si, si bien que'],
          ['Subjunctive', 'avant que, jusqu’à ce que, en attendant que, bien que, quoique, pour que, afin que, à condition que, à moins que, pourvu que, de peur que, sans que'],
          ['Conditional', 'au cas où'],
          ['Future for the future', 'after quand, lorsque, dès que, aussitôt que: Quand tu seras grand…'],
          ['Never after si', 'the future or the conditional: Si tu viens (not *si tu viendras)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: small points */
  {
    id: 'small', title: 'Small points', guideOnly: true, color: '#1F6B5C',
    intro: 'Spelling and punctuation details that come up with conjunctions.',
    items: [
      {
        id: 'elision', title: 'qu’ and s’il', list: 'parce qu’il · lorsqu’elle · s’il · si elle',
        use: [
          'Que and every conjunction ending in que become qu’ before a vowel.',
          { ex: ['Je pars parce qu’il est tard.', 'I’m leaving because it’s late.'] },
          'Si becomes s’ only before il and ils.',
          { ex: ['S’il fait beau, on sort.', 'If it’s nice, we’ll go out.'] },
        ],
        rules: [
          ['qu’', 'parce qu’il, puisqu’elle, lorsqu’on, bien qu’il, quoiqu’il'],
          ['s’il, s’ils', 's’il pleut, s’ils viennent'],
          ['si elle, si on', 'no change: si elle veut, si on part'],
        ],
        ex: [],
      },
      {
        id: 'ne-expl', title: 'The ne that isn’t negative', list: 'avant qu’il ne parte · à moins qu’il ne pleuve',
        use: [
          'After avant que, à moins que, de peur que and de crainte que, careful French may add ne before the verb. It doesn’t make the sentence negative, and it can be left out.',
          { ex: ['Rentrons avant qu’il ne pleuve.', 'Let’s go home before it rains.'] },
        ],
        rules: [
          ['Optional ne', 'Pars avant qu’il ne soit trop tard = Pars avant qu’il soit trop tard.'],
          ['Not negative', 'there’s no pas: à moins qu’il ne pleuve = unless it rains'],
        ],
        ex: [],
      },
      {
        id: 'comma', title: 'Commas', list: 'Comme il pleut, … · …, car il pleut',
        use: [
          'When the conjunction’s half comes first, put a comma after it.',
          { ex: ['Si tu veux, on peut partir.', 'If you like, we can leave.'] },
          'Car and donc usually follow a comma; et, ou and ni usually don’t.',
          { ex: ['Il est tard, donc je rentre.', 'It’s late, so I’m going home.'] },
        ],
        rules: [
          ['First half first', 'Quand il pleut, je reste. / Je reste quand il pleut.'],
          ['car, mais', 'after a comma: Je reste, car il pleut.'],
        ],
        ex: [],
      },
    ],
  },
];
