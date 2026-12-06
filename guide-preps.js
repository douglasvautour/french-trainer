/* Apprenons le français ! — grammar guide for the Prepositions module (edit freely; MIT licence)
   Each group is a Study Content group in the module; each item is one use, with rules and examples. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.preps = [
  /* ---------------------------------------------------------------- à */
  {
    id: 'a', title: 'à', level: 'A1', color: '#872222',
    intro: 'À is the most common preposition after de. It usually means “at”, “in” or “to”, and it joins with le and les: au, aux.',
    items: [
      {
        id: 'a-place', title: 'Places and cities', list: 'à Paris · au cinéma · à la plage · à l’école · aux toilettes',
        use: [
          'À says where someone is or where they’re going, for cities and for places in town.',
          { ex: ['Nous habitons à Lyon.', 'We live in Lyon.'] },
          'French uses the same word for “at”, “in” and “to”.',
          { ex: ['Je suis à la gare. Je vais à la gare.', 'I’m at the station. I’m going to the station.'] },
        ],
        rules: [
          ['Cities', 'à Paris, à Montréal, à Dakar (no article)'],
          ['Places', 'with the article: à la banque, à l’hôpital, au marché, aux Galeries Lafayette'],
          ['Small islands', 'à Cuba, à Tahiti, à Malte'],
          ['A person’s home or shop', 'not à but chez: chez moi, chez le médecin (see chez)'],
        ],
        ex: [['Je vais à la boulangerie.', 'I’m going to the bakery.'], ['Les enfants sont à l’école.', 'The children are at school.']],
      },
      {
        id: 'a-contr', title: 'Contractions: au, aux', list: 'à + le = au · à + les = aux',
        use: [
          'À can’t stand next to le or les: they join into one word.',
          { ex: ['On se retrouve au café ?', 'Shall we meet at the café?'] },
          'À la and à l’ don’t change.',
          { ex: ['Il travaille à l’hôpital.', 'He works at the hospital.'] },
        ],
        rules: [
          ['à + le → au', 'au cinéma, au parc, au Canada'],
          ['à + les → aux', 'aux toilettes, aux États-Unis, aux enfants'],
          ['à + la, à + l’', 'no change: à la piscine, à l’aéroport, à l’hôtel'],
          ['Aspirated h', 'au, not à l’: au haricot, au héros'],
        ],
        ex: [['Elle parle aux enfants.', 'She’s talking to the children.']],
      },
      {
        id: 'a-time', title: 'Clock time and moments', list: 'à 8 heures · à midi · à demain · au printemps',
        use: [
          'À gives an exact time, and a few moments and goodbyes.',
          { ex: ['Le film commence à 21 heures.', 'The film starts at 9 p.m.'] },
        ],
        rules: [
          ['Clock time', 'à 8 heures, à 20 h 30, à midi, à minuit'],
          ['Goodbyes', 'à demain, à bientôt, à lundi, à plus tard'],
          ['Spring and centuries', 'au printemps (but en été, en automne, en hiver), au XXe siècle'],
          ['Age', 'à 18 ans (at 18)'],
        ],
        ex: [['À demain !', 'See you tomorrow!'], ['Il a appris à nager à six ans.', 'He learned to swim at six.']],
      },
      {
        id: 'a-trans', title: 'Travelling on something', list: 'à pied · à vélo · à cheval · à moto',
        use: [
          'À is for ways of travelling where you’re on top of something, or on foot.',
          { ex: ['Je vais au travail à vélo.', 'I cycle to work.'] },
          'If you sit inside the vehicle, use en.',
          { ex: ['Je vais au travail en voiture.', 'I go to work by car.'] },
        ],
        rules: [
          ['On foot or astride', 'à pied, à vélo, à cheval, à moto, à trottinette'],
          ['Inside', 'en voiture, en bus, en train, en avion (see en)'],
        ],
        ex: [['Ils rentrent à pied.', 'They’re walking home.']],
      },
      {
        id: 'a-desc', title: 'Belonging, purpose and features', list: 'c’est à moi · une tasse à café · un gâteau au chocolat',
        use: [
          'À also says who something belongs to.',
          { ex: ['Ce sac est à toi ?', 'Is this bag yours?'] },
          'It says what an object is for.',
          { ex: ['Où est ma brosse à dents ?', 'Where’s my toothbrush?'] },
          'And it says what makes a thing or person stand out.',
          { ex: ['Je voudrais une crêpe au sucre.', 'I’d like a crêpe with sugar.'] },
        ],
        rules: [
          ['Belonging', 'C’est à moi (it’s mine), ce livre est à Paul, un ami à moi'],
          ['What it’s for', 'une tasse à café (a coffee cup), une brosse à dents, une machine à laver, un sac à dos'],
          ['Flavour or main feature', 'un gâteau au chocolat, une glace à la vanille, la fille aux cheveux longs'],
          ['à and de', 'une tasse à café is made for coffee; une tasse de café is full of coffee'],
        ],
        ex: [],
      },
      {
        id: 'a-obj', title: 'To someone: indirect objects', list: 'donner à · parler à · téléphoner à · répondre à',
        use: [
          'Many verbs take à before the person who receives something or is spoken to, often where English uses “to” or nothing at all.',
          { ex: ['J’ai offert des fleurs à ma mère.', 'I gave my mother flowers.'] },
        ],
        rules: [
          ['Giving and saying', 'donner, offrir, prêter, dire, écrire, montrer quelque chose à quelqu’un'],
          ['Verbs with à where English has none', 'téléphoner à (call), répondre à (answer), obéir à (obey), ressembler à (look like)'],
          ['As a pronoun', 'à + a person becomes lui or leur: Je téléphone à Marie → Je lui téléphone'],
        ],
        ex: [['Tu ressembles à ton père.', 'You look like your father.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- de */
  {
    id: 'de', title: 'de', level: 'A1', color: '#874C22',
    intro: 'De usually means “of” or “from”. It becomes d’ before a vowel, and it joins with le and les: du, des.',
    items: [
      {
        id: 'de-from', title: 'Where from', list: 'de Paris · d’Italie · du Canada · des États-Unis',
        use: [
          'De says where someone or something comes from, after verbs like venir, arriver, sortir and partir.',
          { ex: ['Je viens de Bordeaux.', 'I’m from Bordeaux.'] },
        ],
        rules: [
          ['Cities', 'de Paris, de Rome, d’Avignon'],
          ['Feminine countries', 'no article: de France, d’Espagne, d’Italie'],
          ['Masculine and plural countries', 'du Canada, du Japon, des États-Unis'],
          ['Places in town', 'du cinéma, de la gare, de l’école, des toilettes'],
        ],
        ex: [['Elle rentre du travail à 18 heures.', 'She gets home from work at 6.'], ['Ce vin vient d’Italie.', 'This wine comes from Italy.']],
      },
      {
        id: 'de-contr', title: 'Contractions: du, des', list: 'de + le = du · de + les = des',
        use: [
          'Like à, de joins with le and les.',
          { ex: ['C’est la fin du film.', 'It’s the end of the film.'] },
          'De la and de l’ don’t change.',
          { ex: ['Voici la clé de la chambre.', 'Here’s the key to the room.'] },
          'Before a vowel or silent h, de becomes d’.',
          { ex: ['Il vient d’Espagne.', 'He comes from Spain.'] },
        ],
        rules: [
          ['de + le → du', 'le livre du professeur, je sors du magasin'],
          ['de + les → des', 'la voiture des voisins, il parle des vacances'],
          ['de + la, de + l’', 'no change: la porte de la maison, le nom de l’hôtel'],
          ['Before a vowel', 'de → d’: d’abord, une tasse d’eau, le livre d’Anne'],
        ],
        ex: [['Il parle souvent des enfants.', 'He often talks about the children.']],
      },
      {
        id: 'de-poss', title: 'Belonging and relations', list: 'le livre de Marie · la porte de la maison',
        use: [
          'De links two nouns when the second one owns, includes or describes the first. English uses ’s or “of”.',
          { ex: ['C’est le vélo de ma sœur.', 'It’s my sister’s bike.'] },
        ],
        rules: [
          ['Owner', 'le chien de Paul (Paul’s dog), la voiture de mes parents'],
          ['Part of', 'le centre de la ville, le bout du doigt, la fin de l’année'],
          ['Kind of thing', 'un professeur de français, une salle de bains, un livre d’histoire, un jus d’orange'],
        ],
        ex: [['La cuisine de l’appartement est petite.', 'The flat’s kitchen is small.'], ['J’ai un cours de piano le mardi.', 'I have a piano lesson on Tuesdays.']],
      },
      {
        id: 'de-qty', title: 'Quantities', list: 'beaucoup de · un peu de · un kilo de · une bouteille de',
        use: [
          'After a word of quantity, de stands alone, with no le, la or les, and it doesn’t contract.',
          { ex: ['Il y a beaucoup de monde.', 'There are a lot of people.'] },
        ],
        rules: [
          ['Amounts', 'beaucoup de, peu de, un peu de, trop de, assez de, plus de, moins de, combien de'],
          ['Measures and containers', 'un kilo de pommes, un litre de lait, une bouteille d’eau, un verre de vin, une tasse de thé'],
          ['After a negative', 'pas de, plus de, jamais de: Je n’ai pas de voiture'],
          ['Exception', 'la plupart des, bien des: la plupart des gens'],
        ],
        ex: [['Achète un kilo de tomates, s’il te plaît.', 'Buy a kilo of tomatoes, please.'], ['Nous n’avons plus de pain.', 'We have no more bread.']],
      },
      {
        id: 'de-other', title: 'From … to, causes and manner', list: 'de 9 h à 17 h · mourir de faim · d’une voix douce',
        use: [
          'De also marks a starting point in time or space.',
          { ex: ['Le magasin est ouvert du lundi au samedi.', 'The shop is open Monday to Saturday.'] },
          'It gives the cause of a feeling.',
          { ex: ['Je meurs de faim !', 'I’m starving!'] },
          'And it gives the way something is done.',
          { ex: ['Il me regarde d’un air triste.', 'He looks at me sadly.'] },
        ],
        rules: [
          ['From … to', 'de 9 heures à 17 heures, de Paris à Lyon, du lundi au vendredi'],
          ['Cause', 'mourir de faim, trembler de peur, pleurer de joie'],
          ['Manner', 'd’une voix douce, d’un air triste'],
          ['Plural adjective before a noun', 'des → de in careful French: de belles fleurs'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- en */
  {
    id: 'en', title: 'en', level: 'A1', color: '#4C8722',
    intro: 'En is used with no article after it. It’s for feminine countries, months, years and seasons, vehicles you sit in, languages and materials. (The pronoun en, as in J’en veux, is a different word.)',
    items: [
      {
        id: 'en-country', title: 'Countries and continents: en, au and aux', list: 'en France · au Canada · aux États-Unis · à Paris',
        use: [
          'For countries, the gender decides: most countries ending in -e are feminine. For “in” or “to”, use en before a feminine country.',
          { ex: ['Ils passent l’été en Espagne.', 'They spend the summer in Spain.'] },
          'Use au before a masculine country.',
          { ex: ['Mon frère habite au Portugal.', 'My brother lives in Portugal.'] },
          'Use aux before a plural one.',
          { ex: ['Nous partons aux États-Unis.', 'We’re leaving for the United States.'] },
          'Cities take à.',
          { ex: ['Elle habite à Madrid, en Espagne.', 'She lives in Madrid, in Spain.'] },
        ],
        rules: [
          ['Feminine country', 'en: en France, en Italie, en Chine, en Belgique'],
          ['Starts with a vowel', 'en, even if masculine: en Iran, en Israël, en Équateur'],
          ['Masculine country', 'au: au Canada, au Japon, au Brésil, au Maroc, au Mexique (masculine, though it ends in -e)'],
          ['Plural country', 'aux: aux États-Unis, aux Pays-Bas, aux Philippines'],
          ['Continents and regions', 'en: en Europe, en Afrique, en Bretagne, en Provence'],
          ['Coming from', 'de France, d’Italie, du Canada, des États-Unis'],
        ],
        ex: [],
      },
      {
        id: 'en-time', title: 'Months, years and seasons', list: 'en mai · en 2026 · en été · au printemps',
        use: [
          'En gives the month, the year or the season something happens in.',
          { ex: ['Je suis né en avril.', 'I was born in April.'] },
        ],
        rules: [
          ['Months', 'en janvier, en mai (or au mois de mai)'],
          ['Years', 'en 2026, en 1789'],
          ['Seasons', 'en été, en automne, en hiver, but au printemps'],
          ['Days and dates', 'no preposition: lundi, le 14 juillet'],
        ],
        ex: [['En hiver, il neige beaucoup.', 'In winter, it snows a lot.'], ['Au printemps, les arbres fleurissent.', 'In spring, the trees blossom.']],
      },
      {
        id: 'en-trans', title: 'Vehicles you sit in', list: 'en voiture · en bus · en train · en avion',
        use: [
          'En is for transport you get into.',
          { ex: ['Nous allons à Marseille en train.', 'We’re going to Marseille by train.'] },
          'À is for what you sit on or for walking.',
          { ex: ['Elle va à l’école à pied.', 'She walks to school.'] },
        ],
        rules: [
          ['Inside', 'en voiture, en taxi, en bus, en métro, en train, en avion, en bateau'],
          ['On top, or on foot', 'à pied, à vélo, à cheval, à moto'],
          ['Also heard', 'par le train, prendre le bus'],
        ],
        ex: [['Elle va au bureau en métro.', 'She takes the metro to the office.']],
      },
      {
        id: 'en-lang', title: 'Languages, subjects and materials', list: 'en français · bon en maths · en bois',
        use: [
          'En says which language something is in.',
          { ex: ['Ce livre est écrit en espagnol.', 'This book is written in Spanish.'] },
          'It says which school subject you’re good at.',
          { ex: ['Il est fort en maths.', 'He’s good at maths.'] },
          'And it says what something is made of.',
          { ex: ['J’ai acheté une veste en cuir.', 'I bought a leather jacket.'] },
        ],
        rules: [
          ['Languages', 'en français, en anglais: Dis-le en français !'],
          ['Subjects', 'être bon en maths, nul en histoire'],
          ['Materials', 'une table en bois, un pull en laine, une bague en or'],
        ],
        ex: [],
      },
      {
        id: 'en-dur', title: 'How long it takes: en and dans', list: 'en deux heures · dans deux heures',
        use: [
          'En gives the time needed to do something.',
          { ex: ['Elle a fini l’exercice en dix minutes.', 'She finished the exercise in ten minutes.'] },
          'Dans gives the time from now until something happens.',
          { ex: ['Le train part dans dix minutes.', 'The train leaves in ten minutes.'] },
        ],
        rules: [
          ['en + time', 'how long it takes: J’ai lu le livre en deux jours (it took me two days)'],
          ['dans + time', 'how long until: Je pars dans deux jours (in two days from now)'],
        ],
        ex: [],
      },
      {
        id: 'en-state', title: 'States, clothes and set phrases', list: 'en colère · en vacances · en retard · en train de',
        use: [
          'En begins many set phrases about how someone is or what they’re doing.',
          { ex: ['Désolé, je suis en retard !', 'Sorry, I’m late!'] },
        ],
        rules: [
          ['States', 'en colère (angry), en forme (fit), en bonne santé, en vacances, en retard, en avance'],
          ['Clothes', 'en jean, en robe, en pyjama'],
          ['In the middle of', 'être en train de + infinitive: Je suis en train de manger'],
          ['While doing (B1)', 'en + -ant: Il chante en cuisinant'],
        ],
        ex: [['Ils sont en vacances en Grèce.', 'They’re on holiday in Greece.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- place */
  {
    id: 'place', title: 'Place', level: 'A1', color: '#225D87',
    intro: 'These say where something is. They’re followed by a noun with its article: dans la boîte, sur la table.',
    items: [
      {
        id: 'dans', title: 'dans', list: 'in, inside',
        use: [
          'Dans means inside something with limits: a box, a room, a building, a book.',
          { ex: ['Les clés sont dans mon sac.', 'The keys are in my bag.'] },
          'With time, it means “in … from now”.',
          { ex: ['Je reviens dans cinq minutes.', 'I’ll be back in five minutes.'] },
        ],
        rules: [
          ['Inside', 'dans la boîte, dans la cuisine, dans le jardin, dans le train'],
          ['dans and à', 'à for the place in general, dans to stress inside it: à l’école / dans l’école'],
          ['Time from now', 'dans dix minutes, dans une semaine'],
        ],
        ex: [['Il y a un chat dans le jardin.', 'There’s a cat in the garden.']],
      },
      {
        id: 'sur-sous', title: 'sur and sous', list: 'on · under',
        use: [
          'Sur means on top of and touching.',
          { ex: ['Ton téléphone est sur le canapé.', 'Your phone is on the sofa.'] },
          'Sous means under.',
          { ex: ['Le chien dort sous la table.', 'The dog is sleeping under the table.'] },
          'Sur also means “about” a subject.',
          { ex: ['C’est un livre sur l’histoire de Paris.', 'It’s a book about the history of Paris.'] },
        ],
        rules: [
          ['On', 'sur la table, sur le mur, sur la photo'],
          ['Under', 'sous le lit, sous la pluie, sous l’arbre'],
          ['About', 'un livre sur Paris, un film sur la guerre'],
          ['Not touching', 'au-dessus de, au-dessous de (see compound prepositions)'],
        ],
        ex: [],
      },
      {
        id: 'devant', title: 'devant and derrière', list: 'in front of · behind',
        use: [
          'Devant means in front of.',
          { ex: ['Je t’attends devant le cinéma.', 'I’ll wait for you in front of the cinema.'] },
          'Derrière means behind. Neither is followed by de.',
          { ex: ['Le jardin est derrière la maison.', 'The garden is behind the house.'] },
        ],
        rules: [
          ['In front of', 'devant la maison, devant moi'],
          ['Behind', 'derrière la porte, derrière l’église'],
        ],
        ex: [],
      },
      {
        id: 'entre', title: 'entre … et', list: 'between … and',
        use: [
          'Entre places something between two others, in space or time.',
          { ex: ['La pharmacie est entre la boulangerie et la banque.', 'The chemist is between the bakery and the bank.'] },
          'With a plural noun, there’s no et.',
          { ex: ['La rivière passe entre les deux maisons.', 'The river runs between the two houses.'] },
        ],
        rules: [
          ['Space', 'entre la banque et la poste'],
          ['Time', 'entre 8 et 9 heures'],
          ['Among', 'entre amis, entre nous'],
        ],
        ex: [['Appelle-moi entre midi et deux.', 'Call me between twelve and two.']],
      },
      {
        id: 'chez', title: 'chez', list: 'at / to someone’s home or shop',
        use: [
          'Chez is used with people, not places. It means at someone’s home.',
          { ex: ['On dîne chez moi ce soir ?', 'Shall we have dinner at my place tonight?'] },
          'It also means at the shop or office of the person who works there.',
          { ex: ['Je vais chez le dentiste demain.', 'I’m going to the dentist’s tomorrow.'] },
        ],
        rules: [
          ['Homes', 'chez moi, chez toi, chez Marie, chez mes parents'],
          ['Shops and offices', 'chez le médecin, chez le coiffeur, chez le boulanger (= à la boulangerie)'],
        ],
        ex: [],
      },
      {
        id: 'contre-vers', title: 'contre and vers', list: 'against · towards',
        use: [
          'Contre means against, touching or opposing.',
          { ex: ['Le vélo est contre le mur.', 'The bike is against the wall.'] },
          'Vers means towards a place.',
          { ex: ['Elle marche vers la plage.', 'She’s walking towards the beach.'] },
          'With a time, vers means around.',
          { ex: ['J’arrive vers 19 heures.', 'I’ll get there around 7.'] },
        ],
        rules: [
          ['Against', 'contre le mur, jouer contre une équipe, être contre une idée'],
          ['Towards', 'vers la gare, vers la mer'],
          ['Around (time)', 'vers midi, vers 8 heures'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- time */
  {
    id: 'time', title: 'Time', level: 'A2', color: '#542287',
    intro: 'These place an action in time: before, after, during, since, until.',
    items: [
      {
        id: 'avant-apres', title: 'avant and après', list: 'before · after',
        use: [
          'Avant means before.',
          { ex: ['Rentre avant minuit !', 'Be home before midnight!'] },
          'Après means after.',
          { ex: ['On se voit après le travail ?', 'Shall we meet after work?'] },
          'Before an infinitive, avant needs de.',
          { ex: ['Lave-toi les mains avant de manger.', 'Wash your hands before eating.'] },
        ],
        rules: [
          ['With a noun', 'avant le dîner, après l’école, après la pluie'],
          ['avant de + infinitive', 'Lave-toi les mains avant de manger'],
          ['après + past infinitive (B1)', 'Après avoir mangé, il est sorti'],
          ['Place', 'also used for order on a route: la maison après l’église'],
        ],
        ex: [],
      },
      {
        id: 'pendant', title: 'pendant', list: 'during, for',
        use: [
          'Pendant means during an event.',
          { ex: ['Ne parle pas pendant le concert.', 'Don’t talk during the concert.'] },
          'It also means for a length of time that has an end.',
          { ex: ['Il a vécu à Rome pendant trois ans.', 'He lived in Rome for three years.'] },
        ],
        rules: [
          ['During', 'pendant le film, pendant les vacances'],
          ['For (a finished time)', 'J’ai dormi pendant dix heures'],
          ['pendant and depuis', 'pendant for a time that ended; depuis for one still going on'],
        ],
        ex: [],
      },
      {
        id: 'depuis', title: 'depuis', list: 'since, for',
        use: [
          'Depuis is for something that started in the past and is still true. French uses the present tense where English uses “have been”.',
          { ex: ['J’apprends le français depuis six mois.', 'I’ve been learning French for six months.'] },
        ],
        rules: [
          ['Since (a point)', 'depuis 2020, depuis lundi, depuis mon enfance'],
          ['For (a length)', 'depuis trois ans, depuis une heure'],
          ['Present tense', 'J’habite ici depuis cinq ans (I have lived here for five years)'],
        ],
        ex: [['Il pleut depuis ce matin.', 'It’s been raining since this morning.']],
      },
      {
        id: 'jusque', title: 'jusqu’à', list: 'until, as far as',
        use: [
          'Jusque marks an end point in time or space.',
          { ex: ['Le magasin est ouvert jusqu’à 20 heures.', 'The shop is open until 8 p.m.'] },
          'It is almost always followed by à, and contracts like à: jusqu’au, jusqu’aux.',
          { ex: ['Je t’accompagne jusqu’au métro.', 'I’ll walk you to the metro.'] },
        ],
        rules: [
          ['Until', 'jusqu’à midi, jusqu’à demain, jusqu’au soir'],
          ['As far as', 'jusqu’à la gare, jusqu’au bout de la rue'],
          ['With en and other words', 'jusqu’en 2030, jusqu’ici, jusque-là'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- others */
  {
    id: 'other', title: 'Other prepositions', level: 'A1', color: '#1F6B5C',
    intro: 'Short, common prepositions for who you’re with, what you’re without, purpose, means and exceptions.',
    items: [
      {
        id: 'avec-sans', title: 'avec and sans', list: 'with · without',
        use: [
          'Avec means with.',
          { ex: ['Tu viens avec nous ?', 'Are you coming with us?'] },
          'Sans means without. After sans, the article usually disappears.',
          { ex: ['Je voudrais un thé sans sucre.', 'I’d like a tea without sugar.'] },
        ],
        rules: [
          ['With', 'avec mes amis, un café avec du lait'],
          ['Without', 'sans sucre, sans argent, sans moi'],
          ['sans + infinitive', 'Il est parti sans dire au revoir'],
        ],
        ex: [],
      },
      {
        id: 'pour', title: 'pour', list: 'for, in order to',
        use: [
          'Pour means for: a person, a purpose, a planned length of time.',
          { ex: ['Ces fleurs sont pour vous.', 'These flowers are for you.'] },
          'Before an infinitive, it means “in order to”.',
          { ex: ['Elle étudie pour réussir son examen.', 'She’s studying to pass her exam.'] },
        ],
        rules: [
          ['For someone', 'C’est pour toi, un cadeau pour ma mère'],
          ['In order to', 'pour + infinitive: Je travaille pour gagner de l’argent'],
          ['Planned time', 'Je pars pour une semaine'],
          ['Destination', 'le train pour Lyon, partir pour Rome'],
        ],
        ex: [],
      },
      {
        id: 'par', title: 'par', list: 'by, through, per',
        use: [
          'Par says who did something: by.',
          { ex: ['Ce tableau a été peint par Monet.', 'This painting was painted by Monet.'] },
          'It also means through a place.',
          { ex: ['Le chat est entré par la fenêtre.', 'The cat came in through the window.'] },
          'And it means per, for how often.',
          { ex: ['Je vais à la piscine trois fois par semaine.', 'I go to the pool three times a week.'] },
        ],
        rules: [
          ['By (passive)', 'un livre écrit par Victor Hugo'],
          ['Through', 'passer par la fenêtre, regarder par la fenêtre'],
          ['Per', 'deux fois par jour, cent euros par mois'],
          ['Set phrases', 'par exemple, par terre (on the ground), par hasard'],
        ],
        ex: [],
      },
      {
        id: 'sauf', title: 'sauf', list: 'except',
        use: [
          'Sauf means except, apart from.',
          { ex: ['Le musée est ouvert tous les jours sauf le mardi.', 'The museum is open every day except Tuesday.'] },
        ],
        rules: [['Except', 'tous les jours sauf le dimanche, tout le monde sauf lui']],
        ex: [],
      },
      {
        id: 'voici', title: 'voici and voilà', list: 'here is · there is',
        use: [
          'Voici and voilà point something out: “here is”, “here are”, “there you go”.',
          { ex: ['Voici ma maison.', 'Here’s my house.'] },
          'In everyday French, voilà is used for both.',
          { ex: ['Ah, te voilà !', 'Ah, there you are!'] },
        ],
        rules: [
          ['With a noun', 'Voici mon frère. Voilà le bus !'],
          ['With a pronoun', 'pronoun first: Le voici. Les voilà.'],
          ['Ago (B1)', 'voilà deux ans = il y a deux ans'],
        ],
        ex: [],
      },
    ],
  },
  /* ---------------------------------------------------------------- compound */
  {
    id: 'comp', title: 'Compound prepositions', level: 'A2', color: '#7A4A12',
    intro: 'Prepositions of several words end in de, and that de contracts with le and les: au bord du lac, au milieu des arbres.',
    items: [
      {
        id: 'comp-place', title: 'Edges, ends and middles', list: 'au bord de · au bout de · au fond de · au milieu de',
        use: [
          'These say which part of a place: its edge, its end, its far side or bottom, or its middle.',
          { ex: ['Ils ont une maison au bord de la mer.', 'They have a house by the sea.'] },
        ],
        rules: [
          ['au bord de', 'at the edge of, beside: au bord de la mer, au bord du lac'],
          ['au bout de', 'at the end of: au bout de la rue; with time, after: au bout de deux heures'],
          ['au fond de', 'at the back or bottom of: au fond du jardin, au fond du sac'],
          ['au milieu de', 'in the middle of: au milieu de la place, au milieu de la nuit'],
        ],
        ex: [['La boulangerie est au bout de la rue.', 'The bakery is at the end of the street.'], ['Mes clés sont au fond du sac.', 'My keys are at the bottom of the bag.']],
      },
      {
        id: 'comp-above', title: 'Above and below', list: 'au-dessus de · au-dessous de',
        use: [
          'Au-dessus de and au-dessous de mean above and below without touching.',
          { ex: ['L’avion vole au-dessus des nuages.', 'The plane is flying above the clouds.'] },
          'Sur and sous are for touching.',
          { ex: ['Le livre est sur la table.', 'The book is on the table.'] },
        ],
        rules: [
          ['au-dessus de', 'above: au-dessus de la table, au-dessus des nuages'],
          ['au-dessous de', 'below: au-dessous du pont, au-dessous de zéro'],
          ['Compare', 'la lampe au-dessus de la table / le livre sur la table'],
        ],
        ex: [['Il fait cinq degrés au-dessous de zéro.', 'It’s five degrees below zero.']],
      },
      {
        id: 'comp-near', title: 'Near, far, beside, opposite', list: 'près de · loin de · à côté de · en face de',
        use: [
          'Four more everyday ones, all with de.',
          { ex: ['J’habite près de la gare.', 'I live near the station.'] },
        ],
        rules: [
          ['près de / loin de', 'near / far from: près de la gare, loin du centre'],
          ['à côté de', 'next to: à côté de l’école'],
          ['en face de', 'opposite: en face du cinéma'],
        ],
        ex: [['La poste est en face de la mairie.', 'The post office is opposite the town hall.']],
      },
      {
        id: 'comp-cause', title: 'à cause de', list: 'because of',
        use: [
          'À cause de is followed by a noun.',
          { ex: ['Le match est annulé à cause de la neige.', 'The match is cancelled because of the snow.'] },
          'Before a whole sentence, use parce que.',
          { ex: ['Le match est annulé parce qu’il neige.', 'The match is cancelled because it’s snowing.'] },
        ],
        rules: [
          ['+ noun', 'à cause de la pluie, à cause du bruit'],
          ['+ sentence', 'parce que: Je reste parce qu’il pleut'],
          ['Something good', 'grâce à (thanks to): grâce à toi'],
        ],
        ex: [['Je n’ai pas dormi à cause du bruit.', 'I didn’t sleep because of the noise.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- verbs */
  {
    id: 'verbs', title: 'Verbs + à, de or nothing', level: 'A2', color: '#225D87',
    intro: 'When one verb is followed by another, the first verb decides what comes between them: à, de, or nothing. These have to be learned with the verb.',
    items: [
      {
        id: 'v-a', title: 'Verbs + à + infinitive', list: 'commencer à · apprendre à · réussir à · aider à',
        use: [
          'These verbs take à before an infinitive. Many are about starting, learning, managing or getting used to something.',
          { ex: ['Il commence à pleuvoir.', 'It’s starting to rain.'] },
        ],
        rules: [
          ['Starting and continuing', 'commencer à, continuer à, se mettre à'],
          ['Learning and teaching', 'apprendre à, apprendre à quelqu’un à'],
          ['Managing', 'réussir à, arriver à, parvenir à'],
          ['Others', 'aider quelqu’un à, inviter quelqu’un à, hésiter à, s’habituer à, chercher à, penser à'],
        ],
        ex: [['J’apprends à conduire.', 'I’m learning to drive.'], ['Tu m’aides à porter ça ?', 'Will you help me carry this?']],
      },
      {
        id: 'v-de', title: 'Verbs + de + infinitive', list: 'essayer de · décider de · oublier de · arrêter de',
        use: [
          'Many more verbs take de.',
          { ex: ['J’ai oublié de fermer la porte.', 'I forgot to close the door.'] },
          'De becomes d’ before a vowel: essayer d’ouvrir.',
          { ex: ['Elle a décidé d’apprendre le japonais.', 'She decided to learn Japanese.'] },
        ],
        rules: [
          ['Trying and deciding', 'essayer de, décider de, choisir de, accepter de, refuser de'],
          ['Stopping and finishing', 'arrêter de, finir de, oublier de'],
          ['Telling someone', 'dire à quelqu’un de, demander à quelqu’un de, conseiller à quelqu’un de, promettre à quelqu’un de'],
          ['avoir + noun', 'avoir besoin de, avoir envie de, avoir peur de, avoir le temps de'],
          ['venir de', 'to have just done: Je viens de manger (I’ve just eaten)'],
        ],
        ex: [['Il m’a demandé de l’attendre.', 'He asked me to wait for him.']],
      },
      {
        id: 'v-none', title: 'Verbs with nothing before the infinitive', list: 'aimer · vouloir · pouvoir · aller · devoir',
        use: [
          'Some of the most common verbs are followed directly by the infinitive.',
          { ex: ['J’aime lire le soir.', 'I like reading in the evening.'] },
        ],
        rules: [
          ['Liking and wanting', 'aimer, adorer, détester, préférer, vouloir, désirer, espérer'],
          ['Modals', 'pouvoir, devoir, savoir, falloir (il faut partir)'],
          ['Movement', 'aller, venir: Je vais manger. Viens voir !'],
          ['Others', 'faire, laisser, sembler, compter'],
        ],
        ex: [['Nous voulons partir tôt.', 'We want to leave early.']],
      },
      {
        id: 'v-noun', title: 'Verbs + à or de before a noun', list: 'parler à / parler de · jouer à / jouer de',
        use: [
          'Some verbs change meaning with à or de.',
          { ex: ['Il joue de la guitare et au tennis.', 'He plays the guitar and tennis.'] },
          'And some verbs take no preposition in French where English has one.',
          { ex: ['Je cherche mes lunettes.', 'I’m looking for my glasses.'] },
        ],
        rules: [
          ['parler à / de', 'talk to someone / talk about something'],
          ['penser à / de', 'think about / have an opinion of: Qu’est-ce que tu penses de ce film ?'],
          ['jouer à / de', 'play a sport or game / play an instrument: jouer au foot, jouer du piano'],
          ['manquer à', 'be missed by: Tu me manques (I miss you)'],
          ['With de', 's’occuper de, se souvenir de, profiter de, changer de, avoir besoin de'],
          ['No preposition in French', 'chercher (look for), attendre (wait for), écouter (listen to), regarder (look at), payer (pay for), demander (ask for)'],
        ],
        ex: [['On parle de toi !', 'We’re talking about you!']],
      },
    ],
  },
  /* ---------------------------------------------------------------- adjectives */
  {
    id: 'adjs', title: 'Adjectives + à or de', level: 'B1', color: '#6A3A82',
    intro: 'Adjectives can be followed by a noun or an infinitive. Like verbs, each takes à or de.',
    items: [
      {
        id: 'adj-de', title: 'Adjectives + de', list: 'content de · fier de · capable de · plein de',
        use: [
          'Most adjectives of feelings and of being able, sure or full take de.',
          { ex: ['Je suis content de te voir.', 'I’m happy to see you.'] },
        ],
        rules: [
          ['Feelings', 'content de, heureux de, ravi de, triste de, désolé de, fier de, fatigué de, jaloux de, amoureux de'],
          ['Certainty and ability', 'sûr de, certain de, capable de, incapable de'],
          ['Full and covered', 'plein de, rempli de, couvert de'],
          ['Others', 'responsable de, libre de, différent de, loin de'],
        ],
        ex: [['Elle est fière de son fils.', 'She’s proud of her son.'], ['La boîte est pleine de photos.', 'The box is full of photos.']],
      },
      {
        id: 'adj-a', title: 'Adjectives + à', list: 'prêt à · le premier à · utile à · semblable à',
        use: [
          'À comes after adjectives of being ready and willing.',
          { ex: ['Tu es prêt à partir ?', 'Are you ready to leave?'] },
          'It comes after words of order: le premier, le dernier, le seul.',
          { ex: ['Elle est la seule à comprendre.', 'She’s the only one who understands.'] },
          'And after some adjectives describing what something is like for someone.',
          { ex: ['Ce livre m’est très cher.', 'This book is very dear to me.'] },
        ],
        rules: [
          ['Ready and willing', 'prêt à, disposé à, décidé à'],
          ['Order', 'le premier à, le dernier à, le seul à: Il est toujours le premier à arriver'],
          ['Others', 'utile à, fidèle à, semblable à, identique à, cher à'],
        ],
        ex: [],
      },
      {
        id: 'adj-facile', title: 'facile à and facile de', list: 'C’est facile à faire · Il est facile de faire ça',
        use: [
          'With adjectives like facile, difficile, agréable, impossible, bon, the choice depends on the sentence. If the subject is the thing being done to, and nothing comes after the verb, use à.',
          { ex: ['Ce plat est facile à préparer.', 'This dish is easy to make.'] },
          'If the subject is an empty il or c’est and the object comes after the verb, use de.',
          { ex: ['Il est impossible de dormir avec ce bruit.', 'It’s impossible to sleep with this noise.'] },
        ],
        rules: [
          ['Thing as subject: à', 'Ce livre est facile à lire. Cette question est difficile à comprendre.'],
          ['Empty il: de', 'Il est facile de lire ce livre. Il est difficile de comprendre cette question.'],
          ['C’est … à', 'about something already mentioned: C’est facile à faire. C’est bon à savoir.'],
          ['C’est … de', 'in everyday French, like il est: C’est difficile de partir.'],
        ],
        ex: [['C’est bon à savoir !', 'That’s good to know!']],
      },
    ],
  },
];
