/* Apprenons le français ! — grammar guide for the Comparisons module (edit freely; MIT licence)
   Groups 1–6 are Study Content groups; "good-well" and "comp-small" are guide-only reference sections.
   Group titles describe what is compared, never the French word, so they don't give answers away. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.comp = [
  /* ---------------------------------------------------------------- adjectives */
  {
    id: 'adj', title: 'Comparing Qualities', level: 'A2', color: '#872222',
    intro: 'To compare two people or things, put plus (more), moins (less) or aussi (as) before the adjective, and que (than, as) after it.',
    items: [
      {
        id: 'adj-comp', title: 'plus, moins, aussi + adjective + que', list: 'plus grand que · moins cher que · aussi rapide que',
        use: [
          'French has no -er ending like English “taller”: it always uses plus.',
          { ex: ['Paul est plus grand que Marc.', 'Paul is taller than Marc.'] },
          'The adjective still agrees with the noun it describes.',
          { ex: ['Ma sœur est plus âgée que moi.', 'My sister is older than me.'] },
        ],
        rules: [
          ['More', 'Paul est plus grand que Marc. (taller than)'],
          ['Less', 'Ce livre est moins cher que l’autre. (cheaper = less expensive)'],
          ['As … as', 'Elle est aussi rapide que son frère.'],
          ['Agreement', 'Marie est plus grande que Paul. Ces maisons sont plus belles.'],
          ['que + pronoun', 'que moi, que toi, que lui, qu’elle, que nous, que vous, qu’eux'],
        ],
        ex: [['Lyon est moins grand que Paris.', 'Lyon is smaller than Paris.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- adverbs and verbs */
  {
    id: 'adv', title: 'Comparing Actions', level: 'A2', color: '#542287',
    intro: 'To compare how people do things, put plus, moins or aussi before an adverb. To compare how much, put plus, moins or autant after the verb.',
    items: [
      {
        id: 'adv-comp', title: 'plus, moins, aussi + adverb + que', list: 'plus vite que · moins souvent que · aussi bien que',
        use: [
          'Adverbs don’t agree, so the word never changes.',
          { ex: ['Tu conduis plus prudemment que ton frère.', 'You drive more carefully than your brother.'] },
        ],
        rules: [
          ['How', 'Il court plus vite que moi.'],
          ['How often', 'Je vais au cinéma moins souvent que toi.'],
          ['As … as', 'Elle parle aussi lentement que son père.'],
        ],
        ex: [],
      },
      {
        id: 'verb-comp', title: 'verb + plus, moins, autant + que', list: 'Il travaille plus que moi. · Je dors autant que toi.',
        use: [
          'To compare how much someone does something, put the word after the verb.',
          { ex: ['Les enfants dorment plus que les adultes.', 'Children sleep more than adults.'] },
          '“As much as” is autant que, not aussi.',
          { ex: ['Il travaille autant que moi.', 'He works as much as I do.'] },
        ],
        rules: [
          ['More', 'Il travaille plus que moi.'],
          ['Less', 'Je mange moins que toi.'],
          ['As much as', 'Elle lit autant que sa mère. (never *aussi que)'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- nouns */
  {
    id: 'noun', title: 'Comparing Amounts', level: 'A2', color: '#225D87',
    intro: 'To compare amounts of something, use plus de, moins de or autant de before the noun. Like other quantity words, they take de with no article.',
    items: [
      {
        id: 'noun-comp', title: 'plus de, moins de, autant de + noun + que', list: 'plus de livres que · moins d’argent que · autant d’amis que',
        use: [
          'De stays de (or d’) whatever the noun: no du, de la or des.',
          { ex: ['Il y a plus de touristes en été qu’en hiver.', 'There are more tourists in summer than in winter.'] },
        ],
        rules: [
          ['More', 'Léa a plus de livres que Tom.'],
          ['Fewer, less', 'J’ai moins d’argent que toi.'],
          ['As many, as much', 'Il a autant d’amis que son frère.'],
          ['With numbers', 'plus de dix personnes (more than ten), moins de cinq euros'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- superlatives */
  {
    id: 'sup', title: 'The Most and the Least', level: 'B1', color: '#874C22',
    intro: 'The superlative adds le, la or les before plus or moins. After it, “in” is de, not dans.',
    items: [
      {
        id: 'sup-adj', title: 'le plus, la moins … de', list: 'le plus grand · la moins chère · les plus beaux',
        use: [
          'Le, la or les agrees with the noun, and so does the adjective.',
          { ex: ['C’est la plus belle plage de la région.', 'It’s the most beautiful beach in the region.'] },
          '“In the world”, “in the class” use de: du monde, de la classe.',
          { ex: ['C’est le plus beau jour de ma vie.', 'It’s the most beautiful day of my life.'] },
        ],
        rules: [
          ['The most', 'C’est le plus grand magasin de la ville.'],
          ['The least', 'C’est la robe la moins chère.'],
          ['in = de', 'la plus haute montagne du monde (never *dans le monde)'],
          ['Of the …', 'le plus long des trois'],
        ],
        ex: [],
      },
      {
        id: 'sup-place', title: 'Before or after the noun', list: 'la plus belle ville · la ville la plus intéressante',
        use: [
          'The superlative goes where the adjective usually goes.',
          { ex: ['C’est la plus grande maison du village.', 'It’s the biggest house in the village.'] },
          'Adjectives that come after the noun repeat the article: la ville la plus intéressante.',
          { ex: ['C’est l’élève le plus sérieux de la classe.', 'He’s the most serious pupil in the class.'] },
        ],
        rules: [
          ['Before the noun', 'beau, grand, petit, bon…: la plus belle ville'],
          ['After the noun', 'most adjectives: la ville la plus intéressante (le, la, les twice)'],
          ['With an adverb', 'le plus is always masculine: C’est elle qui court le plus vite.'],
          ['With a verb or a noun', 'C’est lui qui travaille le plus. C’est elle qui a le plus de livres.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- irregular */
  {
    id: 'irreg', title: 'Irregular Forms', level: 'B1', color: '#4C8722',
    intro: 'Good, well and bad have their own comparative forms, like English “better” and “worse”.',
    items: [
      {
        id: 'meilleur', title: 'bon → meilleur', list: 'meilleur, meilleure, meilleurs, meilleures',
        use: [
          'Bon (good) is an adjective, so “better” is meilleur, which agrees. Never say plus bon.',
          { ex: ['Ta soupe est meilleure que la mienne.', 'Your soup is better than mine.'] },
        ],
        rules: [
          ['Better', 'Ce gâteau est meilleur que l’autre. Cette tarte est meilleure.'],
          ['The best', 'C’est le meilleur restaurant de la ville. Ce sont les meilleures amies.'],
          ['Not plus bon', 'meilleur (but moins bon and aussi bon are fine)'],
        ],
        ex: [],
      },
      {
        id: 'mieux', title: 'bien → mieux', list: 'Elle chante mieux que moi. · C’est mieux.',
        use: [
          'Bien (well) is an adverb, so “better” is mieux, which never changes. Use it after a verb.',
          { ex: ['Tu vas mieux ?', 'Are you feeling better?'] },
          'Use it after c’est too.',
          { ex: ['C’est mieux comme ça.', 'It’s better like that.'] },
        ],
        rules: [
          ['Better (how)', 'Elle chante mieux que moi.'],
          ['The best', 'C’est lui qui danse le mieux.'],
          ['C’est mieux', 'It’s better: C’est mieux comme ça.'],
          ['Not plus bien', 'mieux'],
        ],
        ex: [],
      },
      {
        id: 'pire', title: 'mauvais → pire, plus mauvais', list: 'pire · le pire · plus mal',
        use: [
          'Mauvais (bad) has two forms for “worse”. Plus mauvais is for things you can taste or judge.',
          { ex: ['Ce café est plus mauvais que l’autre.', 'This coffee is worse than the other one.'] },
          'Pire is more often for abstract things.',
          { ex: ['C’est encore pire !', 'It’s even worse!'] },
          'Mal (badly) becomes plus mal.',
          { ex: ['Il chante plus mal que moi.', 'He sings worse than I do.'] },
        ],
        rules: [
          ['Worse', 'Ce café est plus mauvais que l’autre. La situation est pire qu’avant.'],
          ['The worst', 'C’est le pire jour de ma vie.'],
          ['Badly → worse', 'Il chante plus mal que moi.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- same and different */
  {
    id: 'same', title: 'Same and Different', level: 'B1', color: '#1F6B5C',
    intro: 'Other ways to compare: saying two things are the same, alike or different, and saying something keeps changing.',
    items: [
      {
        id: 'meme', title: 'le même que, comme, différent de', list: 'le même âge que moi · comme toi · différent de',
        use: [
          'Le même (la même, les mêmes) … que means “the same … as”.',
          { ex: ['Nous avons les mêmes goûts.', 'We have the same tastes.'] },
          'Comme means “like”.',
          { ex: ['Elle chante comme sa mère.', 'She sings like her mother.'] },
          'Différent de means “different from”.',
          { ex: ['Ton avis est différent du mien.', 'Your opinion is different from mine.'] },
        ],
        rules: [
          ['The same as', 'Il a le même âge que moi. J’ai la même voiture que toi.'],
          ['Like', 'Elle chante comme sa mère.'],
          ['Different from', 'Ce livre est différent du film.'],
        ],
        ex: [],
      },
      {
        id: 'de-plus-en-plus', title: 'de plus en plus, plus … plus', list: 'de plus en plus cher · Plus je lis, plus j’apprends.',
        use: [
          'De plus en plus means “more and more”; de moins en moins, “less and less”.',
          { ex: ['Les prix sont de plus en plus élevés.', 'Prices are higher and higher.'] },
          'Plus … plus means “the more … the more”.',
          { ex: ['Plus je lis, plus j’apprends.', 'The more I read, the more I learn.'] },
        ],
        rules: [
          ['More and more', 'Il fait de plus en plus chaud.'],
          ['Less and less', 'Je le vois de moins en moins.'],
          ['The more … the more', 'Plus je travaille, plus je suis fatigué.'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: good and well */
  {
    id: 'good-well', title: 'Good and Well Compared', guideOnly: true, color: '#225D87',
    intro: 'The forms of bon, bien, mauvais and mal side by side.',
    items: [
      {
        id: 'gw-table', title: 'Comparative and superlative', list: 'bon, meilleur, le meilleur · bien, mieux, le mieux',
        use: [
          'Adjectives (describing a noun) agree; adverbs (describing a verb) don’t.',
          { ex: ['Ce vin est meilleur, et il vieillit mieux.', 'This wine is better, and it ages better.'] },
        ],
        rules: [
          ['bon (good)', 'meilleur · le meilleur, la meilleure, les meilleurs'],
          ['bien (well)', 'mieux · le mieux'],
          ['mauvais (bad)', 'pire or plus mauvais · le pire, le plus mauvais'],
          ['mal (badly)', 'plus mal · le plus mal'],
          ['Quick test', 'describing a noun → meilleur; after a verb or c’est → mieux'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: small points */
  {
    id: 'comp-small', title: 'Small Points', guideOnly: true, color: '#1F6B5C',
    intro: 'Details that come up with comparisons.',
    items: [
      {
        id: 'cs-pron', title: 'que moi, not que je', list: 'plus grand que moi · aussi riche qu’eux',
        use: [
          'After que in a comparison, use the stressed pronouns: moi, toi, lui, elle, nous, vous, eux, elles.',
          { ex: ['Tu es aussi têtu que lui !', 'You’re as stubborn as he is!'] },
        ],
        rules: [['Stressed pronouns', 'Il est plus grand que moi. (never *que je)'], ['qu’ before a vowel', 'qu’elle, qu’eux, qu’à Paris']],
        ex: [],
      },
      {
        id: 'cs-ne', title: 'The extra ne (B2)', list: 'Il est plus grand que je ne pensais.',
        use: [
          'In careful French, a ne that isn’t negative can come after plus … que or moins … que before a verb.',
          { ex: ['Il est plus tard que tu ne penses.', 'It’s later than you think.'] },
          'It can be left out.',
          { ex: ['Il est plus tard que tu penses.', 'It’s later than you think.'] },
        ],
        rules: [['With ne', 'C’est plus cher que je ne croyais.'], ['Without', 'C’est plus cher que je croyais.']],
        ex: [],
      },
    ],
  },
];
