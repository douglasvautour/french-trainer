/* Apprenons le français ! — grammar guide for the Questions module (edit freely; MIT licence)
   Groups 1–6 are Study Content groups; "register" and "qsmall" are guide-only reference sections. */
window.GUIDE = window.GUIDE || {};
window.GUIDE.ques = [
  /* ---------------------------------------------------------------- intonation */
  {
    id: 'inton', title: 'Intonation', level: 'A1', color: '#872222',
    intro: 'The simplest question: say the sentence with your voice going up at the end. The word order doesn’t change. This is how most questions are asked in everyday speech.',
    items: [
      {
        id: 'inton-yn', title: 'Yes or no, with your voice', list: 'Tu viens ? · Vous êtes prêts ? · Il pleut ?',
        use: 'Take an ordinary sentence and raise your voice at the end. In writing, only the question mark shows it’s a question.',
        rules: [
          ['Statement', 'Tu viens. (You’re coming.)'],
          ['Question', 'Tu viens ? (Are you coming?)'],
          ['Negative', 'Tu ne viens pas ? (Aren’t you coming?)'],
          ['Register', 'familiar: fine with friends and family, and very common in speech'],
        ],
        ex: [['Tu as faim ?', 'Are you hungry?'], ['Vous parlez anglais ?', 'Do you speak English?']],
      },
      {
        id: 'inton-word', title: 'Question word at the end', list: 'Tu vas où ? · C’est combien ? · Tu t’appelles comment ?',
        use: 'In relaxed speech, the question word can stay where the answer would be, at the end of the sentence. Que becomes quoi there.',
        rules: [
          ['Where the answer goes', 'Tu vas où ? — Je vais à Paris.'],
          ['que → quoi', 'Tu fais quoi ? (never *Tu fais que ?)'],
          ['Also at the start', 'Où tu vas ? Comment tu t’appelles ? (familiar too)'],
          ['Register', 'familiar: avoid it in writing and formal situations'],
        ],
        ex: [['Tu pars quand ?', 'When are you leaving?'], ['Elle s’appelle comment ?', 'What’s her name?'], ['C’est qui ?', 'Who is it?']],
      },
    ],
  },
  /* ---------------------------------------------------------------- est-ce que */
  {
    id: 'estce', title: 'Est-ce que', level: 'A1', color: '#542287',
    intro: 'Put est-ce que at the start of a sentence and it becomes a question. The word order after it stays the same. It’s correct in every situation.',
    items: [
      {
        id: 'estce-yn', title: 'Est-ce que for yes or no', list: 'Est-ce que tu viens ? · Est-ce qu’il pleut ?',
        use: 'Est-ce que has no meaning of its own: it just announces a question. It becomes est-ce qu’ before a vowel.',
        rules: [
          ['Before a consonant', 'Est-ce que tu as faim ?'],
          ['Before a vowel', 'Est-ce qu’il est là ? Est-ce qu’elle vient ?'],
          ['Negative', 'Est-ce que tu ne viens pas ?'],
          ['Register', 'standard: right for speaking and writing'],
        ],
        ex: [['Est-ce que vous avez des enfants ?', 'Do you have children?'], ['Est-ce qu’on y va ?', 'Shall we go?']],
      },
      {
        id: 'estce-word', title: 'Question word + est-ce que', list: 'Où est-ce que tu habites ? · Qu’est-ce que tu fais ?',
        use: 'Put the question word first, then est-ce que, then the sentence in its normal order. With que (what), it becomes qu’est-ce que.',
        rules: [
          ['Question word first', 'Où est-ce que tu habites ? Quand est-ce que tu pars ?'],
          ['What (object)', 'Qu’est-ce que tu fais ? (what are you doing?)'],
          ['What (subject)', 'Qu’est-ce qui se passe ? (what’s happening?)'],
          ['Who', 'Qui est-ce que tu vois ? (object) · Qui est-ce qui vient ? (subject; Qui vient ? is shorter)'],
        ],
        ex: [['Pourquoi est-ce que tu ris ?', 'Why are you laughing?'], ['Qu’est-ce que tu veux manger ?', 'What do you want to eat?'], ['Qu’est-ce qui ne va pas ?', 'What’s wrong?']],
      },
    ],
  },
  /* ---------------------------------------------------------------- inversion */
  {
    id: 'inv', title: 'Inversion', level: 'A2', color: '#225D87',
    intro: 'The verb and the subject pronoun swap places and are joined by a hyphen. It’s the formal way to ask, used in writing, in polite speech and in many fixed phrases.',
    items: [
      {
        id: 'inv-pron', title: 'Verb + pronoun', list: 'Viens-tu ? · Parlez-vous français ? · Où habitez-vous ?',
        use: 'Put the verb first, then a hyphen, then the subject pronoun. Question words go before the verb.',
        rules: [
          ['Yes or no', 'Tu viens → Viens-tu ? Vous parlez → Parlez-vous ?'],
          ['With a question word', 'Où habitez-vous ? Que veux-tu ? Comment allez-vous ?'],
          ['Not with je', 'only a few verbs invert with je: Puis-je… ? Suis-je… ? Ai-je… ? Otherwise use est-ce que.'],
          ['Register', 'formal: polite, written, or set phrases (Quelle heure est-il ?)'],
        ],
        ex: [['Avez-vous une table pour deux ?', 'Do you have a table for two?'], ['Comment allez-vous ?', 'How are you?']],
      },
      {
        id: 'inv-t', title: 'The extra -t-', list: 'Parle-t-il ? · A-t-elle ? · Va-t-on ?',
        use: 'When the verb ends in a vowel and the pronoun is il, elle or on, add -t- between them so they don’t run together.',
        rules: [
          ['Verb ending in a vowel', 'il parle → Parle-t-il ? elle a → A-t-elle ? on va → Va-t-on ?'],
          ['Verb already ending in t or d', 'no extra t: Est-il ? Fait-elle ? Prend-il ? (the d sounds like t)'],
          ['Only il, elle, on', 'Parles-tu ? Parlent-ils ? (no -t-)'],
        ],
        ex: [['Où va-t-il ?', 'Where is he going?'], ['Y a-t-il un problème ?', 'Is there a problem?']],
      },
      {
        id: 'inv-noun', title: 'With a noun subject', list: 'Paul vient-il ? · Ta sœur parle-t-elle anglais ?',
        use: 'A noun can’t be inverted. Keep the noun first, then add the verb and a pronoun that repeats it.',
        rules: [
          ['Noun + verb-pronoun', 'Paul vient → Paul vient-il ? Les enfants dorment → Les enfants dorment-ils ?'],
          ['With a question word', 'Où Marie habite-t-elle ?'],
          ['Short questions', 'Où habite Marie ? Que fait ton frère ? (the noun simply moves after the verb)'],
        ],
        ex: [['Le train est-il à l’heure ?', 'Is the train on time?'], ['Pourquoi ta mère est-elle fâchée ?', 'Why is your mother angry?']],
      },
      {
        id: 'inv-compound', title: 'Compound tenses and negatives', list: 'As-tu mangé ? · Ne viens-tu pas ?',
        use: 'In the passé composé, invert the helper verb (avoir or être). In a negative, ne goes before the verb and pas after the pronoun.',
        rules: [
          ['Passé composé', 'Tu as mangé → As-tu mangé ? Il est parti → Est-il parti ?'],
          ['Negative', 'Ne viens-tu pas ? N’as-tu pas compris ?'],
          ['With object pronouns', 'they stay before the verb: Le connais-tu ? Lui as-tu parlé ?'],
        ],
        ex: [['Avez-vous bien dormi ?', 'Did you sleep well?'], ['Ne trouves-tu pas que c’est cher ?', 'Don’t you think it’s expensive?']],
      },
    ],
  },
  /* ---------------------------------------------------------------- question words */
  {
    id: 'qwords', title: 'Question words', level: 'A1', color: '#874C22',
    intro: 'These ask for information instead of yes or no. Each one can be used in all three registers: Tu vas où ? / Où est-ce que tu vas ? / Où vas-tu ?',
    items: [
      {
        id: 'qw-list', title: 'qui, que, où, quand, comment, pourquoi, combien', list: 'who · what · where · when · how · why · how much',
        use: 'The basic question words. Que becomes qu’ before a vowel; qui never does.',
        rules: [
          ['qui', 'who: Qui est là ? Tu parles à qui ?'],
          ['que / quoi', 'what: Que fais-tu ? Qu’est-ce que tu fais ? Tu fais quoi ? (quoi at the end or after a preposition)'],
          ['où', 'where: Où est la gare ? D’où viens-tu ? (where from)'],
          ['quand', 'when: Quand est-ce que tu arrives ?'],
          ['comment', 'how: Comment vas-tu ? Comment ça s’écrit ?'],
          ['pourquoi', 'why: Pourquoi tu pleures ? — Parce que…'],
          ['combien (de)', 'how much, how many: C’est combien ? Combien de frères as-tu ?'],
        ],
        ex: [['Combien de temps faut-il ?', 'How long does it take?'], ['Pourquoi est-ce que tu ne manges pas ?', 'Why aren’t you eating?']],
      },
      {
        id: 'quel', title: 'quel, quelle, quels, quelles', list: 'Quel âge as-tu ? · Quelle heure est-il ? · Quels films aimes-tu ?',
        use: 'Quel means “which” or “what” before a noun, and it agrees with that noun. All four forms sound the same.',
        rules: [
          ['Masculine', 'quel livre, quel âge'],
          ['Feminine', 'quelle heure, quelle couleur'],
          ['Masculine plural', 'quels films, quels amis'],
          ['Feminine plural', 'quelles langues, quelles chaussures'],
          ['Quel + être', 'Quel est ton nom ? Quelle est ta couleur préférée ? (agrees with the noun after être)'],
          ['With a preposition', 'À quelle heure ? Dans quel quartier ? De quelle couleur ?'],
        ],
        ex: [['Quelle langue parles-tu ?', 'What language do you speak?'], ['Tu habites dans quel quartier ?', 'Which neighbourhood do you live in?']],
      },
      {
        id: 'lequel', title: 'lequel, laquelle, lesquels, lesquelles', list: 'Lequel préfères-tu ? · À laquelle penses-tu ?',
        use: 'Lequel means “which one” and replaces quel + noun. It agrees with the noun it replaces, and joins with à and de like le and les.',
        rules: [
          ['Four forms', 'lequel, laquelle, lesquels, lesquelles'],
          ['Replaces quel + noun', 'Quel livre veux-tu ? → Lequel veux-tu ?'],
          ['With à', 'auquel, à laquelle, auxquels, auxquelles'],
          ['With de', 'duquel, de laquelle, desquels, desquelles'],
        ],
        ex: [['Il y a deux robes. Laquelle tu préfères ?', 'There are two dresses. Which one do you prefer?']],
      },
      {
        id: 'qw-prep', title: 'Preposition first', list: 'Avec qui ? · De quoi parles-tu ? · D’où viens-tu ?',
        use: 'In French, a question can’t end with a preposition the way English can (“Who are you going with?”). The preposition goes in front of the question word.',
        rules: [
          ['Preposition + qui', 'Avec qui tu pars ? À qui est ce sac ?'],
          ['Preposition + quoi', 'De quoi tu parles ? À quoi tu penses ? (que becomes quoi)'],
          ['de + où', 'D’où viens-tu ? (where are you from?)'],
        ],
        ex: [['Pour qui est ce cadeau ?', 'Who is this present for?'], ['Avec quoi on mange ça ?', 'What do you eat this with?']],
      },
    ],
  },
  /* ---------------------------------------------------------------- answering */
  {
    id: 'answer', title: 'Answering', level: 'A1', color: '#4C8722',
    intro: 'French has a special word for answering yes to a negative question. Short answers like “me too” also work differently from English.',
    items: [
      {
        id: 'oui-si', title: 'oui, si, non', list: 'Tu viens ? — Oui. · Tu ne viens pas ? — Si !',
        use: 'Oui answers yes to a normal question. Si answers yes to a negative question, to contradict it. Non is no in both cases.',
        rules: [
          ['Normal question', 'Tu aimes le café ? — Oui, j’adore ça. / — Non, pas du tout.'],
          ['Negative question', 'Tu n’aimes pas le café ? — Si, j’adore ça ! / — Non, pas du tout.'],
          ['Si to contradict', 'Tu n’as pas fini ? — Si, j’ai fini !'],
        ],
        ex: [['Il ne vient pas ? — Si, il arrive.', 'Isn’t he coming? — Yes, he’s on his way.'], ['Vous n’avez pas faim ? — Non, merci.', 'Aren’t you hungry? — No, thank you.']],
      },
      {
        id: 'moi-aussi', title: 'moi aussi, moi non plus', list: 'J’aime le thé. — Moi aussi. · Je n’aime pas ça. — Moi non plus.',
        use: 'Moi aussi agrees with a positive sentence (me too). Moi non plus agrees with a negative one (me neither). Pas moi and moi si disagree.',
        rules: [
          ['Agree with a positive', 'J’ai faim. — Moi aussi.'],
          ['Agree with a negative', 'Je n’ai pas faim. — Moi non plus.'],
          ['Disagree', 'J’ai faim. — Pas moi. / Je n’ai pas faim. — Moi si.'],
          ['Other people', 'toi aussi, lui non plus, nous aussi, eux non plus'],
        ],
        ex: [['Je ne comprends pas. — Moi non plus !', 'I don’t understand. — Me neither!']],
      },
    ],
  },
  /* ---------------------------------------------------------------- indirect questions */
  {
    id: 'indirect', title: 'Indirect questions', level: 'B1', color: '#1F6B5C',
    intro: 'A question inside a sentence: “I wonder if…”, “Tell me where…”. The question goes back to normal word order, with no inversion and no est-ce que.',
    items: [
      {
        id: 'ind-si', title: 'si for yes or no', list: 'Je me demande s’il vient. · Dis-moi si tu as faim.',
        use: 'A yes-or-no question becomes si (if, whether). Si becomes s’ before il and ils only.',
        rules: [
          ['Direct', 'Est-ce qu’il vient ? / Vient-il ?'],
          ['Indirect', 'Je me demande s’il vient.'],
          ['Elision', 's’il, s’ils, but si elle, si on'],
        ],
        ex: [['Je ne sais pas si c’est vrai.', 'I don’t know if it’s true.'], ['Demande-lui s’il veut venir.', 'Ask him if he wants to come.']],
      },
      {
        id: 'ind-word', title: 'Question words stay', list: 'Dis-moi où tu habites. · Je ne sais pas quand il arrive.',
        use: 'Où, quand, comment, pourquoi, qui, combien and quel stay, and the sentence after them takes normal order.',
        rules: [
          ['Direct', 'Où habites-tu ? / Où est-ce que tu habites ?'],
          ['Indirect', 'Dis-moi où tu habites. (not *où habites-tu, not *où est-ce que)'],
          ['quel', 'Je ne sais pas quelle heure il est.'],
        ],
        ex: [['Je me demande pourquoi elle est partie.', 'I wonder why she left.'], ['Explique-moi comment ça marche.', 'Explain to me how it works.']],
      },
      {
        id: 'ind-ce', title: 'ce que, ce qui', list: 'Dis-moi ce que tu veux. · Je ne sais pas ce qui se passe.',
        use: 'Que and qu’est-ce que become ce que; qu’est-ce qui becomes ce qui.',
        rules: [
          ['Object: what', 'Qu’est-ce que tu veux ? → Dis-moi ce que tu veux.'],
          ['Subject: what', 'Qu’est-ce qui se passe ? → Je ne sais pas ce qui se passe.'],
          ['Elision', 'ce qu’il veut, ce qu’elle dit (ce qui never changes)'],
        ],
        ex: [['Je ne comprends pas ce qu’il dit.', 'I don’t understand what he’s saying.']],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: registers */
  {
    id: 'register', title: 'Three ways to ask', guideOnly: true, color: '#225D87',
    intro: 'The same question can be asked in three registers. The Register setting chooses which ones the quiz uses.',
    items: [
      {
        id: 'reg-table', title: 'Familiar, standard, formal', list: 'Tu vas où ? · Où est-ce que tu vas ? · Où vas-tu ?',
        use: 'Familiar questions use intonation and are everywhere in speech. Standard questions use est-ce que and fit every situation. Formal questions use inversion, in writing and polite speech.',
        rules: [
          ['Familiar', 'Tu viens ? · Tu vas où ? · Tu fais quoi ?'],
          ['Standard', 'Est-ce que tu viens ? · Où est-ce que tu vas ? · Qu’est-ce que tu fais ?'],
          ['Formal', 'Viens-tu ? · Où vas-tu ? · Que fais-tu ?'],
          ['Set phrases', 'some are always inverted: Comment allez-vous ? Quelle heure est-il ? Y a-t-il… ?'],
        ],
        ex: [['Vous habitez où ? / Où est-ce que vous habitez ? / Où habitez-vous ?', 'Where do you live?']],
      },
    ],
  },
  /* ---------------------------------------------------------------- guide-only: small points */
  {
    id: 'qsmall', title: 'Small points', guideOnly: true, color: '#1F6B5C',
    intro: 'Spelling and punctuation details that come up in questions.',
    items: [
      {
        id: 'qs-punct', title: 'The space before the question mark', list: 'Tu viens ? · Où vas-tu ?',
        use: 'In French typing, a question mark has a space before it, as do ! : and ;. The app accepts answers with or without the space.',
        rules: [
          ['French', 'Tu viens ?'],
          ['English', 'Are you coming?'],
        ],
        ex: [['Ça va ? — Oui, et toi ?', 'How are you? — Fine, and you?']],
      },
      {
        id: 'qs-hyphen', title: 'Hyphens in inversion', list: 'Parlez-vous ? · Parle-t-il ? · Y a-t-il ?',
        use: 'The verb and the pronoun are always joined by a hyphen; the extra t has a hyphen on each side.',
        rules: [
          ['One hyphen', 'Viens-tu ? Avez-vous ?'],
          ['Two hyphens', 'A-t-il ? Va-t-on ? (not *A-t’il)'],
        ],
        ex: [['Que dit-elle ?', 'What is she saying?']],
      },
      {
        id: 'qs-elision', title: 'que, qui and quoi', list: 'Qu’est-ce que… · Qui est-ce qui… · De quoi… ?',
        use: 'Que becomes qu’ before a vowel; qui never does. Que turns into quoi at the end of a question or after a preposition.',
        rules: [
          ['que → qu’', 'Qu’est-ce que… ? Qu’as-tu fait ?'],
          ['qui stays', 'Qui est là ? (never *Qu’est là)'],
          ['que → quoi', 'Tu fais quoi ? De quoi parles-tu ?'],
        ],
        ex: [['Qu’est-ce que c’est ?', 'What is it?']],
      },
    ],
  },
];
