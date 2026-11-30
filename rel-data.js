/* Apprenons le français ! — Relative Pronouns module data. Written for this app (MIT licence).
   Same format as neg-data.js. J is Join the Sentences: the two sentences are separated by " / ", and the hint
   gives the English of the relative pronoun. Tags: pres, pc, other (imparfait or futur). */
window.REL_DATA = {
W: `
qui | who, that, which | basic | A2 | que, dont, où
que | that, which, whom | basic | A2 | qui, dont, où
où | where, when | place | A2 | que, quand, dont
dont | of which, whose | de | B1 | que, duquel, où
ce qui | what (as the subject) | what | B1 | ce que, qu'est-ce qui, qui
ce que | what (as the object) | what | B1 | ce qui, qu'est-ce que, que
ce dont | what (with de) | what | B1 | ce que, dont
lequel | which (after a preposition) | prep | B2 | laquelle, lesquels, lesquelles, qui, quoi
auquel | to which, about which | prep | B2 | duquel, à lequel, dont
duquel | of which, near which | prep | B2 | dont, auquel, de lequel
`,
B: `
# ---------------- basic relatives
basic | qui | pres | rel:who | J'ai un ami [qui] habite à Paris. | I have a friend who lives in Paris. | que, qu', dont
basic | qui | pres | rel:that | C'est le train [qui] va à Lyon. | It’s the train that goes to Lyon. | que, où, dont
basic | qui | pres | rel:who | Je connais quelqu'un [qui] parle japonais. | I know someone who speaks Japanese. | que, dont, où
basic | qui | pres | rel:who | La femme [qui] chante est ma tante. | The woman who is singing is my aunt. | que, dont, qu'
basic | qui | pc | rel:who | Le garçon [qui] a gagné est mon cousin. | The boy who won is my cousin. | que, qu', dont
basic | qui | pres | rel:that | Le bus [qui] arrive est plein. | The bus that’s coming is full. | que, où, qu'
basic | que | pres | rel:that | Le livre [que] je lis est super. | The book I’m reading is great. | qui, dont, où
basic | que | pres | rel:whom | La femme [qu']il aime s'appelle Julie. | The woman he loves is called Julie. | qui, que, dont
basic | que | pc | rel:that | Le film [qu']on a vu était long. | The film we saw was long. | qui, que, dont
basic | que | pres | rel:that | Voici le gâteau [que] je prépare. | Here’s the cake I’m making. | qui, dont, où
basic | que | pres | rel:who | C'est l'ami [que] je vois le samedi. | He’s the friend I see on Saturdays. | qui, dont, où
basic | que | pc | rel:that | La robe [qu']elle a achetée est rouge. | The dress she bought is red. | qui, que, dont
# ---------------- places and times
place | où | pres | rel:where | C'est la ville [où] j'habite. | It’s the town where I live. | que, dont, quand
place | où | pc | rel:where | C'est la ville [où] je suis né. | It’s the town where I was born. | que, dont, quand
place | où | pc | rel:where | Le restaurant [où] nous avons dîné était excellent. | The restaurant where we had dinner was excellent. | que, dont, quand
place | où | pres | rel:where | La maison [où] ils vivent est grande. | The house they live in is big. | que, dont, qui
place | où | pc | rel:when | Je me souviens du jour [où] on s'est rencontrés. | I remember the day we met. | quand, que, dont
place | où | pc | rel:when | L'année [où] il est né, il a beaucoup neigé. | The year he was born, it snowed a lot. | quand, que, dont
place | où | other | rel:when | Appelle-moi au moment [où] tu arriveras. | Call me the moment you arrive. | quand, que, dont
place | où | other | rel:where | C'est le parc [où] je jouais quand j'étais petit. | It’s the park where I played when I was little. | que, dont, quand
# ---------------- of which and whose
de | dont | pc | rel:that … about | C'est le livre [dont] je t'ai parlé. | It’s the book I told you about. | que, duquel, où
de | dont | pres | rel:that … need | Voici l'outil [dont] j'ai besoin. | Here’s the tool I need. | que, qui, où
de | dont | pres | rel:that … afraid of | C'est le chien [dont] il a peur. | It’s the dog he’s afraid of. | que, qui, duquel
de | dont | pres | rel:whose | J'ai un ami [dont] le père est médecin. | I have a friend whose father is a doctor. | que, qui, duquel
de | dont | pres | rel:whose | C'est la fille [dont] le frère est pilote. | She’s the girl whose brother is a pilot. | que, qui, de qui
de | dont | pres | rel:that … talking about | C'est le film [dont] tout le monde parle. | It’s the film everyone’s talking about. | que, qui, où
de | dont | pres | rel:that … proud of | C'est le travail [dont] elle est fière. | It’s the work she’s proud of. | que, qui, duquel
de | dont | pres | rel:that … remember | C'est une histoire [dont] je me souviens. | It’s a story I remember. | que, qui, où
# ---------------- what, without a noun
what | ce que | pres | rel:what | Dis-moi [ce que] tu veux. | Tell me what you want. | ce qui, qu'est-ce que, que
what | ce qui | pres | rel:what | Je ne comprends pas [ce qui] se passe. | I don’t understand what’s happening. | ce que, qu'est-ce qui, qui
what | ce qui | pres | rel:what | [Ce qui] me plaît, c'est la mer. | What I like is the sea. | Ce que, Qu'est-ce qui, Ce dont
what | ce que | pres | rel:what | [Ce que] j'aime, c'est voyager. | What I love is travelling. | Ce qui, Qu'est-ce que, Ce dont
what | ce que | pres | rel:what | Fais [ce que] tu veux. | Do what you like. | ce qui, que, quoi
what | ce dont | pres | rel:what | C'est [ce dont] j'ai besoin. | It’s what I need. | ce que, ce qui, dont
what | ce que | pres | rel:all … that | C'est tout [ce que] je sais. | That’s all I know. | ce qui, que, ce dont
what | ce qui | pres | rel:everything that | Tout [ce qui] brille n'est pas or. | All that glitters is not gold. | ce que, qui, ce dont
what | ce que | pc | rel:what | Je ne sais pas [ce qu']il a dit. | I don’t know what he said. | ce qui, qu'est-ce qu', qu'
# ---------------- after a preposition
prep | qui | pres | rel:with … whom | C'est l'ami avec [qui] je pars. | He’s the friend I’m leaving with. | que, dont, quoi
prep | qui | pc | rel:to whom | La personne à [qui] j'ai parlé est sympa. | The person I spoke to is nice. | que, dont, quoi
prep | qui | pres | rel:for whom | Le patron pour [qui] je travaille est exigeant. | The boss I work for is demanding. | que, dont, quoi
prep | lequel | pc | rel:which | Voici la table sur [laquelle] j'ai posé mes clés. | Here’s the table I put my keys on. | lequel, qui, quoi
prep | lequel | pres | rel:which | C'est le stylo avec [lequel] j'écris. | It’s the pen I write with. | laquelle, qui, quoi
prep | lequel | pres | rel:why | Ce sont les raisons pour [lesquelles] je pars. | Those are the reasons why I’m leaving. | lesquels, laquelle, quoi
prep | lequel | pres | rel:in which | La boîte dans [laquelle] je range mes photos est pleine. | The box I keep my photos in is full. | lequel, quoi, qui
prep | auquel | pres | rel:about which | Le problème [auquel] je pense est grave. | The problem I’m thinking about is serious. | à lequel, duquel, dont
prep | duquel | pres | rel:near which | Le parc près [duquel] j'habite est joli. | The park I live near is pretty. | de lequel, dont, auquel
# ---------------- past participle agreement
agree | que | pc | verb:écrire | Voici la lettre que j'ai [écrite]. | Here’s the letter I wrote. | écrit, écrits, écrites
agree | que | pc | verb:lire | Ce sont les livres que tu as [lus]. | These are the books you read. | lu, lue, lues
agree | que | pc | verb:prendre | Regarde les photos qu'il a [prises]. | Look at the photos he took. | pris, prise, prit
agree | que | pc | verb:acheter | La voiture que nous avons [achetée] est rouge. | The car we bought is red. | acheté, achetés, achetées
agree | que | pc | verb:laisser | Où sont les clés que j'ai [laissées] ici ? | Where are the keys I left here? | laissé, laissés, laissée
agree | que | pc | verb:faire | Les erreurs que tu as [faites] sont graves. | The mistakes you made are serious. | fait, faits, faite
agree | qui | pc | verb:chanter | Les filles qui ont [chanté] sont mes sœurs. | The girls who sang are my sisters. | chantées, chantés, chantée
agree | qui | pc | verb:partir | La fille qui est [partie] est ma cousine. | The girl who left is my cousin. | parti, partis, parties
`,
J: `
qui | basic | pres | who | J'ai un ami. / Il habite à Paris. | J'ai un ami + qui + habite à Paris. | que + il habite à Paris. + dont + où | I have a friend who lives in Paris.
qui | basic | pres | that | Je prends le train. / Il va à Lyon. | Je prends le train + qui + va à Lyon. | que + il va à Lyon. + où + dont | I’m taking the train that goes to Lyon.
qui | basic | pres | who | Je connais une femme. / Elle parle japonais. | Je connais une femme + qui + parle japonais. | qu' + elle parle japonais. + que + dont | I know a woman who speaks Japanese.
que | basic | pres | that | Je lis un livre. / Le livre est super. | Le livre + que + je lis + est super. | qui + dont + je le lis + où | The book I’m reading is great.
que | basic | pc | that | Nous avons vu un film. / Le film était long. | Le film + que + nous avons vu + était long. | qui + dont + nous l'avons vu + où | The film we saw was long.
que | basic | pres | that | J'aime la chanson. / Tu chantes cette chanson. | J'aime la chanson + que + tu chantes. | qui + dont + tu la chantes. + où | I love the song you’re singing.
où | place | pc | where | C'est la maison. / J'ai grandi dans cette maison. | C'est la maison + où + j'ai grandi. | que + dans + j'ai grandi dans. + quand | It’s the house where I grew up. | C'est la maison dans laquelle j'ai grandi.
où | place | pres | where | C'est la ville. / J'habite dans cette ville. | C'est la ville + où + j'habite. | que + dont + j'y habite. + quand | It’s the town where I live. | C'est la ville dans laquelle j'habite.
où | place | pc | when | Je me souviens du jour. / Ce jour-là, on s'est rencontrés. | Je me souviens du jour + où + on s'est rencontrés. | quand + que + dont + ce jour-là | I remember the day we met.
où | place | other | where | Voici le parc. / Je jouais dans ce parc. | Voici le parc + où + je jouais. | que + dont + je y jouais. + quand | Here’s the park where I used to play. | Voici le parc dans lequel je jouais.
dont | de | pc | that … about | C'est le livre. / Je t'ai parlé de ce livre. | C'est le livre + dont + je t'ai parlé. | que + duquel + je t'en ai parlé. + de qui | It’s the book I told you about.
dont | de | pres | that … need | Voici l'outil. / J'ai besoin de cet outil. | Voici l'outil + dont + j'ai besoin. | que + qui + j'en ai besoin. + duquel | Here’s the tool I need.
dont | de | pres | whose | J'ai un ami. / Son père est médecin. | J'ai un ami + dont + le père + est médecin. | qui + son père + que + duquel | I have a friend whose father is a doctor.
dont | de | pres | whose | C'est la fille. / Son frère est pilote. | C'est la fille + dont + le frère + est pilote. | qui + son frère + que + de qui | She’s the girl whose brother is a pilot.
dont | de | pres | that … afraid of | Voici le chien. / Il a peur de ce chien. | Voici le chien + dont + il a peur. | que + qui + il en a peur. + duquel | Here’s the dog he’s afraid of.
ce que | what | pres | what | Qu'est-ce que tu veux ? / Dis-le-moi. | Dis-moi + ce que + tu veux. | qu'est-ce que + ce qui + que + veux-tu | Tell me what you want.
ce qui | what | pres | what | Qu'est-ce qui se passe ? / Je ne sais pas. | Je ne sais pas + ce qui + se passe. | qu'est-ce qui + ce que + qui + ce qu'il | I don’t know what’s happening.
qui | prep | pres | with … whom | C'est l'ami. / Je pars avec cet ami. | C'est l'ami + avec qui + je pars. | avec que + que + avec lui + dont | He’s the friend I’m leaving with.
lequel | prep | pc | which | Voici la table. / J'ai posé mes clés sur cette table. | Voici la table + sur laquelle + j'ai posé mes clés. | sur lequel + sur quoi + que + sur qui | Here’s the table I put my keys on. | Voici la table où j'ai posé mes clés.
lequel | prep | pres | which | C'est le stylo. / J'écris avec ce stylo. | C'est le stylo + avec lequel + j'écris. | avec laquelle + avec quoi + avec qui + que | It’s the pen I write with.
que | agree | pc | that | J'ai mangé les pommes. / Tu as acheté les pommes. | J'ai mangé les pommes + que + tu as achetées. | tu as acheté. + tu as achetés. + qui + dont | I ate the apples you bought.
que | agree | pc | that | Voici la lettre. / J'ai écrit cette lettre. | Voici la lettre + que + j'ai écrite. | j'ai écrit. + j'ai écrits. + qui + dont | Here’s the letter I wrote.
que | agree | pc | that | Regarde les photos. / Il a pris ces photos. | Regarde les photos + qu' + il a prises. | il a pris. + il a prise. + qui + que | Look at the photos he took.
`,
};
