/* Apprenons le français ! — grammar guide for the Relative Pronouns module (edit freely; MIT licence)
   Groups 1–6 are Study Content groups; "rel-choose" and "rel-small" are guide-only reference sections.
   Group titles name the job, never the pronoun, so they don't give answers away. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.rel = [
  /* ---------------------------------------------------------------- qui, que */
  {
    id: 'basic', title: 'Basic Relatives', level: 'A2', color: '#872222',
    intro: 'A relative pronoun joins two sentences that share a noun: J’ai un ami. Il habite à Paris. → J’ai un ami qui habite à Paris. Unlike English “that” or “who”, it can never be left out.',
    items: [
      {
        id: 'qui', title: 'qui: the subject', list: 'l’ami qui habite à Paris · le train qui part',
        use: [
          'Use qui when the noun is the subject of the next verb: it does the action.',
          { ex: ['C’est le train qui va à Lyon.', 'It’s the train that goes to Lyon.'] },
          'Qui is for people and things, and it never becomes qu’.',
          { ex: ['J’ai un ami qui habite à Rome.', 'I have a friend who lives in Rome.'] },
        ],
        rules: [
          ['Followed by a verb', 'J’ai un ami qui habite à Paris. (the friend lives)'],
          ['People and things', 'la femme qui parle · le bus qui arrive'],
          ['Never shortened', 'l’homme qui est là (never *qu’est là)'],
        ],
        ex: [['Je connais quelqu’un qui parle japonais.', 'I know someone who speaks Japanese.']],
      },
      {
        id: 'que', title: 'que: the object', list: 'le livre que je lis · la femme qu’il aime',
        use: [
          'Use que when the noun is the object of the next verb: someone else does the action to it. Que is followed by a subject (je, il, Marie…).',
          { ex: ['Voici la maison que nous avons achetée.', 'Here’s the house we bought.'] },
          'Que becomes qu’ before a vowel.',
          { ex: ['Le gâteau qu’elle fait est délicieux.', 'The cake she makes is delicious.'] },
        ],
        rules: [
          ['Followed by a subject', 'Le livre que je lis est super. (I read the book)'],
          ['qu’ before a vowel', 'la femme qu’il aime · le film qu’on a vu'],
          ['Never left out', 'the book I’m reading = le livre que je lis'],
          ['Quick test', 'a verb comes next → qui; a subject comes next → que'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- où */
  {
    id: 'place', title: 'Places and Times', level: 'A2', color: '#542287',
    intro: 'One relative pronoun stands for “where” and also for “when” after a word for a time.',
    items: [
      {
        id: 'ou-place', title: 'où for a place', list: 'la ville où je suis né · le café où on s’est rencontrés',
        use: [
          'Où replaces a place, where English says “where”, “in which” or “at which”.',
          { ex: ['Le restaurant où nous avons dîné était excellent.', 'The restaurant where we had dinner was excellent.'] },
        ],
        rules: [
          ['Places', 'C’est la ville où je suis né.'],
          ['Instead of dans, à, sur + place', 'J’ai grandi dans cette maison. → C’est la maison où j’ai grandi.'],
          ['Also possible', 'la maison dans laquelle j’ai grandi (more formal)'],
        ],
        ex: [],
      },
      {
        id: 'ou-time', title: 'où for a time', list: 'le jour où je t’ai rencontré · l’année où il est né',
        use: [
          'After a word for a time (le jour, le moment, l’année, la semaine), où means “when”.',
          { ex: ['Je me souviens du jour où on s’est rencontrés.', 'I remember the day we met.'] },
          'English often says “when” or nothing; French never uses quand here.',
          { ex: ['Le jour où il est né, il neigeait.', 'The day he was born, it was snowing.'] },
        ],
        rules: [
          ['After a time', 'le jour où je suis arrivé (never *le jour quand)'],
          ['Common', 'au moment où · l’année où · la fois où'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- dont */
  {
    id: 'de', title: 'Of Which and Whose', level: 'B1', color: '#225D87',
    intro: 'One relative pronoun replaces de + a noun. It’s used with verbs and expressions that take de, and for possession (“whose”).',
    items: [
      {
        id: 'dont-verb', title: 'dont with verbs + de', list: 'le livre dont je t’ai parlé · ce dont j’ai besoin',
        use: [
          'With verbs and expressions followed by de (parler de, avoir besoin de, avoir peur de, se souvenir de, être fier de), dont replaces de + the noun.',
          { ex: ['C’est le film dont tout le monde parle.', 'It’s the film everyone’s talking about.'] },
        ],
        rules: [
          ['parler de', 'Je t’ai parlé de ce livre. → le livre dont je t’ai parlé'],
          ['avoir besoin de', 'J’ai besoin de cet outil. → l’outil dont j’ai besoin'],
          ['avoir peur de', 'le chien dont il a peur'],
          ['être fier de', 'le travail dont elle est fière'],
        ],
        ex: [],
      },
      {
        id: 'dont-poss', title: 'dont for “whose”', list: 'l’ami dont le père est médecin',
        use: [
          'Dont also means “whose”.',
          { ex: ['J’ai un ami dont le père est pilote.', 'I have a friend whose father is a pilot.'] },
          'Unlike English, the word order after dont stays normal and the noun keeps its article.',
          { ex: ['C’est l’écrivain dont j’ai lu tous les livres.', 'He’s the writer whose books I’ve read all of.'] },
        ],
        rules: [
          ['Whose', 'J’ai un ami. Son père est médecin. → J’ai un ami dont le père est médecin.'],
          ['Article stays', 'la fille dont le frère est pilote (whose brother)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- ce qui, ce que, ce dont */
  {
    id: 'what', title: 'What, Without a Noun', level: 'B1', color: '#874C22',
    intro: 'When there’s no noun to refer back to, French adds ce: “what” in “I know what you want”.',
    items: [
      {
        id: 'ce-qui-que', title: 'ce qui, ce que, ce dont', list: 'ce qui me plaît · ce que je veux · ce dont j’ai besoin',
        use: [
          'Ce qui, ce que and ce dont often mean “what” or “the thing that”. Ce qui is the subject: a verb follows.',
          { ex: ['Je ne comprends pas ce qui se passe.', 'I don’t understand what’s happening.'] },
          'Ce que is the object: a subject follows.',
          { ex: ['Fais ce que tu veux.', 'Do what you like.'] },
          'Ce dont goes with verbs + de.',
          { ex: ['C’est ce dont j’ai besoin.', 'It’s what I need.'] },
        ],
        rules: [
          ['ce qui + verb', 'Ce qui me plaît, c’est la mer.'],
          ['ce que + subject', 'Dis-moi ce que tu veux. (ce qu’ before a vowel)'],
          ['ce dont', 'C’est ce dont j’ai besoin.'],
          ['Starting a sentence', 'Ce que j’aime, c’est voyager.'],
        ],
        ex: [],
      },
      {
        id: 'tout-ce', title: 'tout ce qui, tout ce que', list: 'tout ce que tu veux · tout ce qui brille',
        use: [
          'Tout ce que and tout ce qui mean “everything that”, “all that”.',
          { ex: ['C’est tout ce que je sais.', 'That’s all I know.'] },
        ],
        rules: [
          ['tout ce que', 'Prends tout ce que tu veux.'],
          ['tout ce qui', 'Tout ce qui brille n’est pas or.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- after a preposition */
  {
    id: 'prep', title: 'After a Preposition', level: 'B2', color: '#4C8722',
    intro: 'After a preposition (avec, pour, dans, sur, à…), French uses qui for people and a form of lequel for things.',
    items: [
      {
        id: 'prep-qui', title: 'Preposition + qui for people', list: 'l’ami avec qui je pars · la personne à qui j’ai parlé',
        use: [
          'For a person after a preposition, use qui. In English, the preposition often goes to the end (“the friend I’m leaving with”); in French it stays in front.',
          { ex: ['C’est la femme avec qui il vit.', 'She’s the woman he lives with.'] },
        ],
        rules: [
          ['avec qui', 'l’ami avec qui je pars'],
          ['à qui', 'la personne à qui j’ai parlé'],
          ['pour qui', 'le patron pour qui je travaille'],
        ],
        ex: [],
      },
      {
        id: 'lequel', title: 'lequel for things', list: 'la table sur laquelle · le stylo avec lequel',
        use: [
          'For a thing, use lequel, laquelle, lesquels or lesquelles, agreeing with the noun.',
          { ex: ['Voici la table sur laquelle j’ai posé mes clés.', 'Here’s the table I put my keys on.'] },
          'With à and de they join like le and les: auquel, auxquels, duquel, desquels.',
          { ex: ['C’est le projet auquel je pense.', 'It’s the project I’m thinking about.'] },
        ],
        rules: [
          ['Agrees with the noun', 'le stylo avec lequel · la table sur laquelle · les raisons pour lesquelles'],
          ['à + lequel', 'auquel, à laquelle, auxquels, auxquelles: le problème auquel je pense'],
          ['de + lequel', 'duquel, de laquelle, desquels: le parc près duquel j’habite'],
        ],
        ex: [['Ce sont les raisons pour lesquelles je pars.', 'Those are the reasons why I’m leaving.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- agreement after que */
  {
    id: 'agree', title: 'Past Participle Agreement', level: 'B1', color: '#1F6B5C',
    intro: 'In the passé composé with avoir, the past participle agrees with a direct object that comes before it, which happens after que.',
    items: [
      {
        id: 'agree-que', title: 'que + avoir', list: 'les pommes que j’ai mangées · la robe qu’elle a achetée',
        use: [
          'Que stands for a direct object placed before the verb, so the past participle agrees with that noun: add -e for feminine, -s for plural.',
          { ex: ['Où sont les clés que j’ai laissées ici ?', 'Where are the keys I left here?'] },
        ],
        rules: [
          ['Feminine', 'la lettre que j’ai écrite'],
          ['Plural', 'les livres que tu as lus'],
          ['Feminine plural', 'les photos qu’il a prises'],
          ['Not with qui', 'les filles qui ont chanté (the object isn’t before the verb)'],
          ['With être', 'agreement is with the subject as usual: la fille qui est partie'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: choosing */
  {
    id: 'rel-choose', title: 'Choosing the Pronoun', guideOnly: true, color: '#225D87',
    intro: 'Look at what comes after the gap and what the noun is doing.',
    items: [
      {
        id: 'rel-table', title: 'Which pronoun goes where', list: 'qui · que · où · dont · lequel · ce qui · ce que',
        use: 'Ask: is there a noun before the gap? Does a verb or a subject come next? Is there a preposition?',
        rules: [
          ['A verb comes next', 'qui: l’homme qui parle'],
          ['A subject comes next', 'que: l’homme que je vois'],
          ['A place or a time', 'où: la ville où j’habite · le jour où il est venu'],
          ['A verb + de', 'dont: le livre dont je parle'],
          ['After a preposition', 'qui (people), lequel (things): l’ami avec qui · la table sur laquelle'],
          ['No noun before', 'ce qui, ce que, ce dont: ce que je veux'],
        ],
        ex: [['La ville où j’habite, les gens que je connais, le travail dont je rêve…', 'The town I live in, the people I know, the job I dream of…']],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: small points */
  {
    id: 'rel-small', title: 'Small Points', guideOnly: true, color: '#1F6B5C',
    intro: 'Details that come up with relative pronouns.',
    items: [
      {
        id: 'rel-cest', title: 'C’est … qui, c’est … que', list: 'C’est moi qui paie. · C’est Paul que je cherche.',
        use: [
          'To stress one part of a sentence, put it between c’est and qui or que.',
          { ex: ['C’est Marie que j’ai vue.', 'It was Marie I saw.'] },
          'After c’est moi qui (or toi qui…), the verb agrees with that pronoun.',
          { ex: ['C’est toi qui as gagné !', 'You’re the one who won!'] },
        ],
        rules: [
          ['Stressing the subject', 'C’est moi qui ai raison. (ai, not a)'],
          ['Stressing the object', 'C’est ce film que je veux voir.'],
        ],
        ex: [],
      },
      {
        id: 'rel-commas', title: 'Commas', list: 'Mon frère, qui habite à Lyon, est médecin.',
        use: [
          'Commas around the relative clause mean it adds extra information.',
          { ex: ['Paris, où j’ai grandi, est une belle ville.', 'Paris, where I grew up, is a beautiful city.'] },
          'Without commas, it says which one you mean. The pronoun is the same either way.',
          { ex: ['La ville où j’ai grandi est très petite.', 'The town where I grew up is very small.'] },
        ],
        rules: [
          ['Extra information', 'Mon frère, qui habite à Lyon, est médecin. (I have one brother)'],
          ['Which one', 'Mon frère qui habite à Lyon est médecin. (the one in Lyon)'],
        ],
        ex: [],
      },
    ],
  },
];
