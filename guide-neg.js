/* Apprenons le français ! — grammar guide for the Negation module (edit freely; MIT licence)
   Groups 1–5 are Study Content groups; "neg-register" and "neg-small" are guide-only reference sections. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.neg = [
  /* ---------------------------------------------------------------- ne … pas */
  {
    id: 'pas', title: 'Basic Negation', level: 'A1', color: '#872222',
    intro: 'A French negative has two parts that go around the verb: ne before it and pas after it.',
    items: [
      {
        id: 'ne-pas', title: 'ne … pas around the verb', list: 'Je ne parle pas. · Il n’aime pas le café.',
        use: [
          'Put ne before the conjugated verb and pas after it.',
          { ex: ['Je ne comprends pas.', 'I don’t understand.'] },
          'Ne becomes n’ before a vowel or a silent h.',
          { ex: ['Elle n’habite pas à Paris.', 'She doesn’t live in Paris.'] },
        ],
        rules: [
          ['ne + verb + pas', 'Je parle → Je ne parle pas.'],
          ['n’ before a vowel', 'Il aime → Il n’aime pas. J’habite → Je n’habite pas ici.'],
          ['Questions', 'Tu ne viens pas ? Ne viens-tu pas ?'],
          ['Commands', 'Ne touche pas ! Ne parlez pas si vite.'],
        ],
        ex: [],
      },
      {
        id: 'pas-de', title: 'pas de instead of un, une, du, des', list: 'J’ai une voiture. → Je n’ai pas de voiture.',
        use: [
          'After a negative, un, une, du, de la and des all become de (d’ before a vowel), because you are saying there is none.',
          { ex: ['Il n’y a pas de pain.', 'There’s no bread.'] },
        ],
        rules: [
          ['un, une → de', 'J’ai un chien. → Je n’ai pas de chien.'],
          ['du, de la, des → de', 'Il boit du café. → Il ne boit pas de café. Elle a des amis. → Elle n’a pas d’amis.'],
          ['le, la, les stay', 'J’aime le café. → Je n’aime pas le café.'],
          ['After être, no change', 'C’est un chat. → Ce n’est pas un chat.'],
        ],
        ex: [['Je ne mange pas de viande.', 'I don’t eat meat.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- other negative words */
  {
    id: 'others', title: 'Other Negative Words', level: 'A2', color: '#542287',
    intro: 'Pas can be replaced by other words that make the negative more precise. Ne stays in the same place.',
    items: [
      {
        id: 'jamais', title: 'ne … jamais, ne … plus, ne … pas encore', list: 'never · no longer · not yet',
        use: [
          'These say when something doesn’t happen. Like pas, they come straight after the conjugated verb.',
          { ex: ['Nous n’allons jamais au cinéma.', 'We never go to the cinema.'] },
        ],
        rules: [
          ['ne … jamais', 'never: Je ne bois jamais de café.'],
          ['ne … plus', 'no longer, not any more: Il ne fume plus.'],
          ['ne … pas encore', 'not yet: Le film n’a pas encore commencé.'],
          ['Opposites', 'toujours, souvent ↔ jamais · encore ↔ plus · déjà ↔ pas encore'],
        ],
        ex: [['Je n’habite plus à Lyon.', 'I don’t live in Lyon any more.']],
      },
      {
        id: 'rien', title: 'ne … rien, ne … personne', list: 'nothing · nobody',
        use: [
          'Rien (nothing) and personne (nobody) replace a thing or a person.',
          { ex: ['Il ne dit rien.', 'He isn’t saying anything.'] },
          'They can also start the sentence as the subject.',
          { ex: ['Personne ne répond.', 'Nobody is answering.'] },
        ],
        rules: [
          ['ne … rien', 'Je ne vois rien. (I can’t see anything.)'],
          ['ne … personne', 'Je ne connais personne ici.'],
          ['As the subject', 'Rien ne marche. Personne n’est venu. (ne still goes before the verb, with no pas)'],
          ['Opposites', 'quelque chose ↔ rien · quelqu’un ↔ personne'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- more negatives */
  {
    id: 'more', title: 'Less Common Negatives', level: 'B1', color: '#225D87',
    intro: 'Less common negatives, and one that isn’t really negative at all.',
    items: [
      {
        id: 'ne-que', title: 'ne … que (only)', list: 'Je n’ai que dix euros.',
        use: [
          'Ne … que means “only”.',
          { ex: ['Il ne parle que français.', 'He only speaks French.'] },
          'It isn’t a negative, so un, une and des don’t change to de after it.',
          { ex: ['Je n’ai qu’une sœur.', 'I only have one sister.'] },
          'Que goes right before the word it limits.',
          { ex: ['Il ne mange que le soir.', 'He only eats in the evening.'] },
        ],
        rules: [
          ['Only', 'Je n’ai que dix euros. (= J’ai seulement dix euros.)'],
          ['Articles stay', 'Il ne boit que de l’eau. Elle n’a qu’un frère.'],
          ['Before the word it limits', 'Je ne travaille que le lundi. Je n’ai mangé qu’une pomme.'],
        ],
        ex: [],
      },
      {
        id: 'aucun', title: 'ne … aucun, ne … nulle part', list: 'not any · nowhere',
        use: [
          'Aucun (aucune) means “not a single one” and agrees with its noun.',
          { ex: ['Je n’ai aucune idée.', 'I have no idea.'] },
          'Nulle part means “nowhere”.',
          { ex: ['Je ne trouve mes lunettes nulle part.', 'I can’t find my glasses anywhere.'] },
        ],
        rules: [
          ['ne … aucun(e)', 'Je n’ai aucune idée. Il n’y a aucun problème.'],
          ['As the subject', 'Aucun élève n’est venu.'],
          ['ne … nulle part', 'Je ne trouve mes clés nulle part.'],
        ],
        ex: [],
      },
      {
        id: 'ni-ni', title: 'ne … ni … ni', list: 'Je ne bois ni thé ni café.',
        use: [
          'Ni … ni (neither … nor) takes ne before the verb and no pas.',
          { ex: ['Je n’aime ni le thé ni le café.', 'I like neither tea nor coffee.'] },
          'Un, une, du and des disappear after ni.',
          { ex: ['Il n’a ni frère ni sœur.', 'He has neither a brother nor a sister.'] },
        ],
        rules: [
          ['Two things', 'Je ne bois ni thé ni café.'],
          ['le, la, les stay', 'Je n’aime ni le thé ni le café.'],
          ['See also', 'Joining words in the Conjunctions module'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- word order */
  {
    id: 'order', title: 'Where the Words Go', level: 'A2', color: '#874C22',
    intro: 'With pronouns, compound tenses and infinitives, ne and pas move. These are the rules that cause the most mistakes.',
    items: [
      {
        id: 'order-pc', title: 'Passé composé and other compound tenses', list: 'Je n’ai pas mangé. · Je n’ai vu personne.',
        use: [
          'Ne and pas go around the helper verb (avoir or être), not the past participle.',
          { ex: ['Nous ne sommes pas allés à la plage.', 'We didn’t go to the beach.'] },
          'Personne, aucun and nulle part go after the participle.',
          { ex: ['Je n’ai rencontré personne.', 'I didn’t meet anyone.'] },
        ],
        rules: [
          ['Around the helper', 'Je n’ai pas mangé. Elle n’est jamais venue.'],
          ['rien, jamais, plus', 'like pas: Je n’ai rien vu. Il n’a plus travaillé.'],
          ['personne, aucun, nulle part', 'after the participle: Je n’ai vu personne. Je ne l’ai trouvé nulle part.'],
        ],
        ex: [],
      },
      {
        id: 'order-pron', title: 'With object pronouns', list: 'Je ne le vois pas. · Il ne lui a rien dit.',
        use: [
          'Object pronouns (le, la, lui, y, en…) stay right before the verb, so ne goes before the pronouns.',
          { ex: ['Je ne te crois pas.', 'I don’t believe you.'] },
        ],
        rules: [
          ['ne + pronouns + verb + pas', 'Je le vois → Je ne le vois pas.'],
          ['Compound tenses', 'Je ne l’ai pas vu. Il ne lui a rien dit.'],
          ['Reflexive verbs', 'Je ne me lève pas tôt. Elle ne s’est pas réveillée.'],
          ['Commands', 'Ne le touche pas ! (the pronoun goes back before the verb)'],
        ],
        ex: [['Il n’y en a plus.', 'There isn’t any left.']],
      },
      {
        id: 'order-inf', title: 'With an infinitive', list: 'ne pas fumer · Il préfère ne rien dire.',
        use: [
          'To make an infinitive negative, put ne and pas (or jamais, rien, plus) together before it.',
          { ex: ['Attention à ne pas tomber !', 'Be careful not to fall!'] },
          'Personne still goes after.',
          { ex: ['Il a décidé de ne voir personne.', 'He decided not to see anyone.'] },
        ],
        rules: [
          ['ne pas + infinitive', 'Prière de ne pas fumer. Je préfère ne pas sortir.'],
          ['ne rien, ne jamais, ne plus', 'Il essaie de ne rien oublier. J’ai décidé de ne plus fumer.'],
          ['ne … personne', 'Je préfère ne voir personne.'],
          ['Negating the first verb', 'Je ne veux pas partir. (I don’t want to leave) / Je veux ne pas partir. (I want not to leave)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- short answers */
  {
    id: 'short', title: 'Short Answers', level: 'A2', color: '#4C8722',
    intro: 'Negative words can be answers on their own, without ne.',
    items: [
      {
        id: 'short-alone', title: 'jamais, rien, personne on their own', list: 'Qui est là ? — Personne.',
        use: [
          'Answering with just the negative word is natural and correct. Ne disappears because there’s no verb.',
          { ex: ['Tu as vu quelqu’un ? — Non, personne.', 'Did you see anyone? — No, nobody.'] },
        ],
        rules: [
          ['Personne', 'Qui a appelé ? — Personne.'],
          ['Rien', 'Qu’est-ce que tu fais ? — Rien.'],
          ['Jamais', 'Tu fumes ? — Jamais !'],
          ['Pas du tout', 'Tu es fatigué ? — Pas du tout. (not at all)'],
          ['Pas encore', 'Tu as fini ? — Pas encore.'],
        ],
        ex: [],
      },
      {
        id: 'short-moi', title: 'moi non plus, pas moi', list: 'Je n’aime pas ça. — Moi non plus.',
        use: [
          'To agree with a negative, say moi non plus (me neither). See Answering in the Questions module for oui, si and non.',
          { ex: ['Je ne comprends rien. — Moi non plus !', 'I don’t understand anything. — Me neither!'] },
        ],
        rules: [
          ['Agree with a negative', 'Je ne fume pas. — Moi non plus.'],
          ['Disagree with a positive', 'J’ai faim. — Pas moi.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: register */
  {
    id: 'neg-register', title: 'Dropping ne in Speech', guideOnly: true, color: '#225D87',
    intro: 'In everyday spoken French, ne is very often left out. The Register setting chooses whether the quiz includes these familiar forms.',
    items: [
      {
        id: 'neg-drop', title: 'Je sais pas', list: 'Je ne sais pas → Je sais pas · Il n’y a pas de souci → Y a pas de souci',
        use: [
          'Pas, jamais, rien and personne carry the meaning, so ne can go in relaxed speech.',
          { ex: ['C’est pas grave.', 'It doesn’t matter. (familiar)'] },
          'In writing and careful speech, always keep ne.',
          { ex: ['Ce n’est pas grave.', 'It doesn’t matter.'] },
        ],
        rules: [
          ['Standard', 'Je ne sais pas. Il n’y a rien. Je n’ai jamais vu ça.'],
          ['Familiar', 'Je sais pas. Y a rien. J’ai jamais vu ça.'],
          ['Often contracted', 'Je sais pas sounds like “chais pas”; il y a pas like “y a pas”'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: small points */
  {
    id: 'neg-small', title: 'Small Points', guideOnly: true, color: '#1F6B5C',
    intro: 'Details that often come up with negatives.',
    items: [
      {
        id: 'neg-si', title: 'Answering a negative question', list: 'Tu ne viens pas ? — Si !',
        use: [
          'To say yes to a negative question, use si, not oui.',
          { ex: ['Il n’est pas là ? — Si, il arrive.', 'Isn’t he here? — Yes, he’s coming.'] },
        ],
        rules: [['Yes', 'Tu n’as pas faim ? — Si, j’ai faim.'], ['No', 'Tu n’as pas faim ? — Non, merci.']],
        ex: [],
      },
      {
        id: 'neg-plus', title: 'Saying plus', list: 'Je n’en veux plus · J’en veux plus',
        use: [
          'In ne … plus (no more), the s of plus is silent.',
          { ex: ['Il n’y a plus de lait.', 'There’s no more milk.'] },
          'In plus (more), it’s often said: j’en veux plus [plys]. In familiar speech, the sound is what tells them apart.',
          { ex: ['Ce gâteau est délicieux, j’en veux plus !', 'This cake is delicious, I want more!'] },
        ],
        rules: [['No more', 'Je n’en veux plus. [ply]'], ['More', 'J’en veux plus. [plys]']],
        ex: [],
      },
    ],
  },
];
