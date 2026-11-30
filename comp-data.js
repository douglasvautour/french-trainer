/* Apprenons le français ! — Comparisons module data. Written for this app (MIT licence).
   Same format as neg-data.js. J is Make the Comparison: the facts are "name = value" separated by " ; ",
   and the fourth field is the word to compare with|its English. */
window.COMP_DATA = {
W: `
plus | more | adj | A2 | moins, aussi, très
moins | less | adj | A2 | plus, aussi
aussi | as (… as) | adj | A2 | autant, comme, si
que | than, as | adj | A2 | de, comme
autant | as much | adv | A2 | aussi, autant de, comme
plus de | more (+ noun) | noun | A2 | plus des, plus, autant de
moins de | less, fewer (+ noun) | noun | A2 | moins des, moins
autant de | as much, as many (+ noun) | noun | A2 | aussi de, autant des
le plus | the most | sup | B1 | la plus, plus, le très
le moins | the least | sup | B1 | la moins, moins
meilleur | better (adjective) | irreg | B1 | mieux, plus bon
mieux | better (adverb) | irreg | B1 | meilleur, plus bien
pire | worse | irreg | B1 | plus mal, plus mauvais
plus mal | worse (adverb) | irreg | B1 | pire, plus mauvais
le même | the same | same | B1 | la même, les mêmes, pareil
comme | like | same | A2 | que, aussi, autant
de plus en plus | more and more | same | B1 | de moins en moins, plus en plus
`,
B: `
# ---------------- comparing qualities
adj | plus | - | comp:more … than | Marie est [plus] grande que son frère. | Marie is taller than her brother. | moins, aussi, très
adj | moins | - | comp:less … than | Ce livre est [moins] cher que l'autre. | This book is cheaper than the other one. | plus, aussi, pas
adj | aussi | - | comp:as … as | Elle est [aussi] rapide que son frère. | She’s as fast as her brother. | autant, comme, très
adj | plus | - | comp:more … than | Le train est [plus] rapide que le bus. | The train is faster than the bus. | moins, aussi, très
adj | moins | - | comp:less … than | Cette robe est [moins] chère que l'autre. | This dress is cheaper than the other one. | plus, aussi, pas
adj | plus | - | adj:grand ; tall | Marie est plus [grande] que Paul. | Marie is taller than Paul. | grand, grands, grandes
adj | plus | - | adj:beau ; beautiful | Ces maisons sont plus [belles] que les autres. | These houses are more beautiful than the others. | beaux, belle, beau
adj | plus | - | adj:vieux ; old | Ma voiture est plus [vieille] que la tienne. | My car is older than yours. | vieux, vieil, vieilles
adj | que | - | comp:than | Lyon est moins grand [que] Paris. | Lyon is smaller than Paris. | de, comme, qu'
adj | que | - | comp:than | Ma sœur est plus âgée [que] moi. | My sister is older than me. | de, comme, qu'
adj | que | - | comp:than ; pron:me | Il est plus grand que [moi]. | He’s taller than me. | je, me, mon
adj | que | - | comp:as ; pron:she | Tu es aussi têtu [qu']elle. | You’re as stubborn as she is. | que, comme, qu'à
# ---------------- comparing actions
adv | plus | - | comp:more … than | Il court [plus] vite que moi. | He runs faster than me. | moins, aussi, autant
adv | moins | - | comp:less … than | Je vais au cinéma [moins] souvent que toi. | I go to the cinema less often than you. | plus, aussi, autant
adv | aussi | - | comp:as … as | Elle parle [aussi] lentement que son père. | She speaks as slowly as her father. | autant, comme, très
adv | autant | - | comp:as much as | Elle lit [autant] que sa mère. | She reads as much as her mother. | aussi, comme, autant de
adv | plus | - | comp:more than | Il travaille [plus] que moi. | He works more than me. | plus de, autant, aussi
adv | autant | - | comp:as much as | Je dors [autant] que toi. | I sleep as much as you. | aussi, comme, autant de
adv | moins | - | comp:less than | Je mange [moins] que toi. | I eat less than you. | moins de, aussi, autant
# ---------------- comparing amounts
noun | plus de | - | comp:more … than | Léa a [plus de] livres que Tom. | Léa has more books than Tom. | plus des, plus, autant de
noun | moins de | - | comp:less … than | J'ai [moins d']argent que toi. | I have less money than you. | moins de, moins des, moins
noun | autant de | - | comp:as many … as | Il a [autant d']amis que son frère. | He has as many friends as his brother. | aussi d', autant des, autant de
noun | plus de | - | comp:more … than | Il y a [plus de] touristes en été qu'en hiver. | There are more tourists in summer than in winter. | plus des, autant de, plus
noun | autant de | - | comp:as much … as | Elle boit [autant de] café que moi. | She drinks as much coffee as me. | aussi de, autant du, autant
noun | plus de | - | comp:more than | Il y avait [plus de] dix personnes. | There were more than ten people. | plus que, plus des, autant de
noun | moins de | - | comp:fewer … than | Nous avons [moins de] vacances qu'eux. | We have fewer holidays than them. | moins des, moins, autant de
# ---------------- the most and the least
sup | le plus | - | comp:the biggest | C'est [le plus] grand magasin de la ville. | It’s the biggest shop in the city. | la plus, plus, le très
sup | le moins | - | comp:the cheapest | C'est la robe [la moins] chère. | It’s the cheapest dress. | le moins, moins, la plus
sup | le plus | - | comp:the most | C'est [la plus] belle ville du monde. | It’s the most beautiful city in the world. | le plus, plus, la très
sup | le plus | - | comp:the most | C'est la ville [la plus] intéressante du pays. | It’s the most interesting city in the country. | le plus, plus, la très
sup | le plus | - | comp:in | C'est la plus haute montagne [du] monde. | It’s the highest mountain in the world. | dans le, de le, au
sup | le plus | - | comp:in | C'est l'élève le plus sérieux [de la] classe. | He’s the most serious pupil in the class. | dans la, à la, en
sup | le plus | - | comp:the fastest | C'est elle qui court [le plus] vite. | She’s the one who runs the fastest. | la plus, plus, le très
sup | le plus | - | comp:the most | C'est lui qui travaille [le plus]. | He’s the one who works the most. | la plus, plus, le plus de
sup | le plus | - | adj:long ; long | Le Nil est le plus [long] des trois. | The Nile is the longest of the three. | longue, longs, plus long
# ---------------- irregular forms
irreg | meilleur | - | comp:better | Ce gâteau est [meilleur] que l'autre. | This cake is better than the other one. | mieux, plus bon, meilleure
irreg | meilleur | - | comp:better | Ta soupe est [meilleure] que la mienne. | Your soup is better than mine. | meilleur, mieux, plus bonne
irreg | meilleur | - | comp:the best | C'est [le meilleur] restaurant de la ville. | It’s the best restaurant in town. | le mieux, la meilleure, le plus bon
irreg | meilleur | - | comp:the best | Ce sont [les meilleures] amies du monde. | They’re the best friends in the world. | les meilleurs, les mieux, les plus bonnes
irreg | mieux | - | comp:better | Elle chante [mieux] que moi. | She sings better than me. | meilleur, plus bien, meilleure
irreg | mieux | - | comp:better | Tu vas [mieux] ? | Are you feeling better? | meilleur, plus bien, bien
irreg | mieux | - | comp:the best | C'est lui qui danse [le mieux]. | He’s the one who dances best. | le meilleur, mieux, le plus bien
irreg | mieux | - | comp:better | Il parle [mieux] anglais que moi. | He speaks English better than me. | meilleur, plus bien, meilleure
irreg | pire | - | comp:worse | La situation est [pire/plus mauvaise] qu'avant. | The situation is worse than before. | plus pire, plus mal, mauvaise
irreg | pire | - | comp:the worst | C'est [le pire/le plus mauvais] jour de ma vie. | It’s the worst day of my life. | le plus pire, le mal, le moins
irreg | plus mal | - | comp:worse | Il chante [plus mal] que moi. | He sings worse than me. | plus mauvais, mal, plus pire
# ---------------- same and different
same | le même | - | comp:the same … as | Il a [le même] âge que moi. | He’s the same age as me. | la même, même, le pareil
same | le même | - | comp:the same … as | J'ai [la même] voiture que toi. | I have the same car as you. | le même, même, les mêmes
same | comme | - | comp:like | Elle chante [comme] sa mère. | She sings like her mother. | que, aussi, autant
same | comme | - | comp:different from | Ce livre est différent [du] film. | This book is different from the film. | que le, de le, au
same | de plus en plus | - | comp:more and more | Il fait [de plus en plus] chaud. | It’s getting hotter and hotter. | plus en plus, de plus et plus, de plus à plus
same | de plus en plus | - | comp:less and less | Je le vois [de moins en moins]. | I see him less and less. | moins en moins, de moins à moins, de moins et moins
same | de plus en plus | - | comp:the more … the more | [Plus] je travaille, plus je suis fatigué. | The more I work, the more tired I am. | Le plus, Plus que, Autant
`,
J: `
plus | adj | - | grand|tall | Paul = 1,80 m ; Marc = 1,70 m | Paul est + plus grand + que + Marc. | moins grand + aussi grand + de + comme | Paul is taller than Marc.
moins | adj | - | cher|expensive | le livre = 12 € ; le film = 15 € | Le livre est + moins cher + que + le film. | plus cher + aussi cher + de + moins chère | The book is cheaper than the film.
aussi | adj | - | rapide|fast | Léa = 12 secondes ; Tom = 12 secondes | Léa est + aussi rapide + que + Tom. | autant rapide + plus rapide + comme + si rapide | Léa is as fast as Tom.
plus | adj | - | grand|tall | Marie = 1,75 m ; Paul = 1,70 m | Marie est + plus grande + que + Paul. | plus grand + moins grande + de + comme | Marie is taller than Paul.
plus | adj | - | vieux|old | l'église = 1700 ; la maison = 1850 | L'église est + plus vieille + que + la maison. | plus vieux + plus vieil + moins vieille + de | The church is older than the house.
moins | adj | - | grand|big | Lyon = 520 000 habitants ; Paris = 2 100 000 habitants | Lyon est + moins grand + que + Paris. | plus grand + aussi grand + de + moins grande | Lyon is smaller than Paris.
plus de | noun | - | livres|books | Léa = 8 livres ; Tom = 5 livres | Léa a + plus de livres + que + Tom. | plus des livres + autant de livres + moins de livres + de | Léa has more books than Tom.
autant de | noun | - | livres|books | Léa = 3 livres ; Tom = 3 livres | Léa a + autant de livres + que + Tom. | aussi de livres + autant des livres + plus de livres + comme | Léa has as many books as Tom.
moins de | noun | - | argent|money | moi = 20 € ; toi = 50 € | J'ai + moins d'argent + que + toi. | moins de argent + moins d'argents + plus d'argent + que tu | I have less money than you.
autant de | noun | - | amis|friends | Paul = 10 amis ; son frère = 10 amis | Paul a + autant d'amis + que + son frère. | aussi d'amis + autant des amis + plus d'amis + comme | Paul has as many friends as his brother.
plus | adv | - | vite|fast | Tom = 10 km/h ; moi = 8 km/h | Tom court + plus vite + que + moi. | plus rapide + aussi vite + que je + moins vite | Tom runs faster than me.
plus | adv | - | travailler|to work | Paul = 50 heures ; moi = 35 heures | Paul travaille + plus + que + moi. | plus de + autant + que je + aussi | Paul works more than me.
autant | adv | - | lire|to read | Léa = 4 livres par mois ; sa mère = 4 livres par mois | Léa lit + autant + que + sa mère. | aussi + autant de + comme + plus | Léa reads as much as her mother.
le plus | sup | - | long|long | le Nil = 6 650 km ; l'Amazone = 6 400 km ; le Mississippi = 3 730 km | Le Nil est + le plus long + des trois. | le plus longue + plus long + de les trois. + que les trois. | The Nile is the longest of the three.
le plus | sup | - | grand|tall | Paul = 1,80 m ; Marc = 1,70 m ; Léo = 1,60 m | Paul est + le plus grand + des trois. | la plus grande + plus grand + de les trois. + que les trois. | Paul is the tallest of the three.
le moins | sup | - | cher|expensive | la pomme = 1 € ; la poire = 2 € ; la mangue = 3 € | La pomme est + la moins chère + des trois. | le moins cher + moins chère + de les trois. + la plus chère | The apple is the cheapest of the three.
meilleur | irreg | - | bon|good | ce gâteau = ★★★ ; l'autre = ★★ | Ce gâteau est + meilleur + que + l'autre. | mieux + plus bon + meilleure + de | This cake is better than the other one.
meilleur | irreg | - | bon|good | ta soupe = ★★★ ; ma soupe = ★ | Ta soupe est + meilleure + que + la mienne. | meilleur + mieux + plus bonne + de | Your soup is better than mine.
mieux | irreg | - | chanter|to sing | Julie = ★★★ ; moi = ★★ | Julie chante + mieux + que + moi. | meilleur + plus bien + meilleure + que je | Julie sings better than me.
le même | same | - | âge|age | Paul = 25 ans ; moi = 25 ans | Paul a + le même âge + que + moi. | la même âge + même âge + comme + autant d'âge | Paul is the same age as me.
`,
};
