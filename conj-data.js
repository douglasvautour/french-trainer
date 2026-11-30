/* Apprenons le français ! — Conjunctions module: the words, the sentence patterns and the Join the Sentences items.
   Written for this app (MIT licence).

   W (words), one per line:
     word | c (conjunction) or p (preposition) | English | group | mood after it (I, S, C or -) | CEFR level | twin | often confused with
   S (sentences), one per line:
     guide topic | mood the sentence needs (I, S or C) | English hint | French | English | wrong answers (optional, separated by commas)
     [x] is the conjunction; [x/y] accepts either (the first is shown). que, si and de are joined to the next word
     automatically (qu'il, s'il, d'être). <verb|tense|pronoun> is a verb, asked when the Answer Form is Form Matching.
   J (Join the Sentences), one per line:
     word | guide topic | mood | English hint | sentence 1 / sentence 2 | the answer in pieces, joined with + |
     extra pieces, joined with + (^S or ^C: only when the subjunctive or the conditional is on) | English |
     other accepted answers (optional, separated by " / ") */
window.CONJ_DATA = {
W: `
et | c | and | join | - | A1 | | ou, mais, ni
ou | c | or | join | - | A1 | | et, mais, ni
mais | c | but | join | - | A1 | | et, donc, ou
donc | c | so, therefore | join | - | A1 | | car, mais, alors
car | c | because, for | join | - | A2 | | donc, mais, parce que
or | c | now, yet | join | - | B1 | | donc, mais
ni | c | neither … nor | join | - | A2 | | et, ou
quand | c | when | time | I | A1 | | pendant que, depuis que, dès que
lorsque | c | when | time | I | A2 | | quand, alors que
pendant que | c | while | time | I | A2 | pendant | tandis que, depuis que, dès que
tandis que | c | while, whereas | contrast | I | B1 | | pendant que, alors que
dès que | c | as soon as | time | I | A2 | | depuis que, pendant que
aussitôt que | c | as soon as | time | I | B1 | | dès que
depuis que | c | since (a time) | time | I | A2 | depuis | dès que, pendant que
avant que | c | before | time | S | B1 | avant de | après que, jusqu'à ce que
après que | c | after | time | I | B1 | après | avant que
jusqu'à ce que | c | until | time | S | B1 | jusqu'à | avant que, pendant que
en attendant que | c | until, while waiting for | time | S | B2 | | jusqu'à ce que
parce que | c | because | cause | I | A1 | à cause de | puisque, comme, car
puisque | c | since (a reason you know) | cause | I | A2 | | parce que, comme
comme | c | as, since; like | cause | I | A2 | | parce que, puisque, que
vu que | c | given that | cause | I | B1 | | puisque, parce que
étant donné que | c | given that | cause | I | B2 | | puisque, vu que
alors | c | so, then | cause | - | A1 | | donc, pourtant
c'est pourquoi | c | that’s why | cause | - | A2 | | parce que, car
si bien que | c | so (as a result) | cause | I | B2 | | pour que, bien que
de sorte que | c | so (as a result) | cause | I | B2 | | si bien que, pour que
pourtant | c | yet, however | contrast | - | A2 | | donc, cependant
cependant | c | however | contrast | - | B1 | | pourtant, donc
alors que | c | whereas, while | contrast | I | B1 | | tandis que, bien que
bien que | c | although | contrast | S | B1 | malgré | même si, quoique, alors que
quoique | c | although | contrast | S | B2 | malgré | bien que, même si
même si | c | even if | contrast | I | A2 | | si, bien que
si | c | if | cond | I | A1 | | quand, même si
à condition que | c | provided that | cond | S | B1 | | à moins que, pour que
à moins que | c | unless | cond | S | B1 | | sauf si, à condition que
sauf si | c | unless, except if | cond | I | B1 | | à moins que, si
au cas où | c | in case | cond | C | B1 | | si, à moins que
pourvu que | c | provided that; let’s hope | cond | S | B2 | | si, pour que
pour que | c | so that | purpose | S | B1 | pour | parce que, afin que
afin que | c | so that | purpose | S | B2 | afin de | pour que, parce que
de peur que | c | for fear that | purpose | S | B2 | de peur de | pour que, de crainte que
de crainte que | c | for fear that | purpose | S | C1 | | de peur que
que | c | that; than, as | que | I | A1 | | si, comme, ce que
ainsi que | c | as well as | que | - | B1 | | comme, et
autant que | c | as much as | que | - | A2 | | aussi que, comme
sans que | c | without | pairs | S | B1 | sans | sans, avant que
avant de | p | before (+ infinitive) | pairs | - | A2 | avant que | avant que, avant
avant | p | before | pairs | - | A1 | avant que | avant de, devant
après | p | after | pairs | - | A1 | après que | après que, avant
pendant | p | during | pairs | - | A1 | pendant que | pendant que, depuis
depuis | p | since, for | pairs | - | A1 | depuis que | depuis que, pendant
jusqu'à | p | until | pairs | - | A2 | jusqu'à ce que | jusqu'à ce que, depuis
pour | p | for, (in order) to | pairs | - | A1 | pour que | pour que, parce que
afin de | p | in order to | pairs | - | B1 | afin que | afin que, pour que
sans | p | without | pairs | - | A1 | sans que | sans que, avant de
malgré | p | despite | pairs | - | B1 | bien que | bien que, à cause de
à cause de | p | because of | pairs | - | A2 | parce que | parce que, malgré
de peur de | p | for fear of | pairs | - | B2 | de peur que | de peur que, pour
`,
S: `
# ---------------- et, ou, mais
et-ou-mais | I | and | Je voudrais un café [et] un croissant. | I’d like a coffee and a croissant. | ou, mais, ni
et-ou-mais | I | or | Tu veux du thé [ou] du café ? | Do you want tea or coffee? | et, mais, donc
et-ou-mais | I | but | C'est cher, [mais] c'est très bon. | It’s expensive, but it’s very good. | et, donc, car
et-ou-mais | I | but | Il est petit [mais] très fort. | He’s small but very strong. | et, ou, car
et-ou-mais | I | and | Paul [et] Marie sont en vacances. | Paul and Marie are on holiday. | ou, mais, ni
et-ou-mais | I | or | On mange ici [ou] on rentre à la maison ? | Shall we eat here or go home? | et, mais, donc
et-ou-mais | I | but | J'aime le chocolat, [mais] je n'aime pas les bonbons. | I like chocolate, but I don’t like sweets. | et, donc, car
et-ou-mais | I | and | Elle chante [et] elle danse. | She sings and she dances. | ou, mais, donc
et-ou-mais | I | but | Il fait beau, [mais] il fait froid. | It’s sunny, but it’s cold. | et, donc, ou
et-ou-mais | I | or | Tu préfères la mer [ou] la montagne ? | Do you prefer the sea or the mountains? | et, mais, ni
et-ou-mais | I | and | J'ai acheté du pain [et] du fromage. | I bought some bread and some cheese. | ou, mais, ni
# ---------------- donc, car, or
donc-car | I | so | Il pleut, [donc/alors] je prends un parapluie. | It’s raining, so I’m taking an umbrella. | car, mais, ou
donc-car | I | because | Je reste à la maison, [car/parce que] je suis malade. | I’m staying at home, because I’m ill. | donc, mais, ou
donc-car | I | therefore | Je pense, [donc] je suis. | I think, therefore I am. | car, mais, et
donc-car | I | because | Elle est fatiguée, [car/parce que] elle a mal dormi. | She’s tired, because she slept badly. | donc, mais, et
donc-car | I | so | Le magasin est fermé, [donc/alors] on revient demain. | The shop is closed, so we’ll come back tomorrow. | car, mais, ou
donc-car | I | so | J'ai faim, [donc/alors] je mange. | I’m hungry, so I’m eating. | car, mais, ou
donc-car | I | now, yet | Il devait venir. [Or], il n'est pas venu. | He was supposed to come. Yet he didn’t come. | Donc, Car, Et
# ---------------- ni … ni
ni | I | neither … nor | Je ne bois [ni] thé ni café. | I drink neither tea nor coffee. | pas, et, ou
ni | I | neither … nor | Il ne parle [ni] anglais ni espagnol. | He speaks neither English nor Spanish. | pas, et, ou
ni | I | neither … nor | Je n'ai [ni] frère ni sœur. | I have neither brothers nor sisters. | pas, et, ou
ni | I | nor | Je n'aime ni le thé [ni] le café. | I like neither tea nor coffee. | et, ou, pas
ni | I | neither … nor | [Ni] Paul ni Marie ne sont venus. | Neither Paul nor Marie came. | Et, Ou, Pas
ni | I | nor | Il n'est ni grand [ni] petit. | He’s neither tall nor short. | et, ou, mais
# ---------------- joining words and phrases
join-np | I | and | Il habite entre Paris [et] Lyon. | He lives between Paris and Lyon. | ou, ni, mais
join-np | I | and | J'ai invité mes cousins [et] mes voisins. | I invited my cousins and my neighbours. | ou, ni, mais
join-np | I | or | On part lundi [ou] mardi ? | Shall we leave on Monday or Tuesday? | et, ni, mais
# ---------------- quand, lorsque
quand | I | when | [Quand/Lorsque] il pleut, je prends le bus. | When it rains, I take the bus. | Pendant que, Depuis que, Parce que
quand | I | when | [Quand/Lorsque] j'<être|imparfait|je> petit, j'habitais à Lyon. | When I was little, I lived in Lyon. | Pendant que, Dès que, Puisque
quand | I | when | [Quand/Lorsque] tu <être|futur|tu> à la gare, appelle-moi. | When you’re at the station, call me. | Depuis que, Pendant que, Puisque
quand | I | when | Je t'appellerai [quand/lorsque] je <être|futur|je> à la maison. | I’ll call you when I’m home. | pendant que, depuis que, puisque
quand | I | when | [Quand/Lorsque] tu <être|futur|tu> grand, tu comprendras. | When you’re grown up, you’ll understand. | Depuis que, Pendant que, Parce que
quand | I | when | Il était triste [quand/lorsque] son chat <partir|pc|il>. | He was sad when his cat left. | pendant que, depuis que, avant que
quand | I | when | [Quand/Lorsque] elle <rentrer|present|elle> du travail, elle prend une douche. | When she gets home from work, she has a shower. | Pendant que, Depuis que, Avant que
quand | I | when | Nous partirons [quand/lorsque] vous <être|futur|vous> prêts. | We’ll leave when you’re ready. | pendant que, depuis que, puisque
# ---------------- pendant que, tandis que
pendant-que | I | while | Je cuisine [pendant que/tandis que] tu mets la table. | I cook while you set the table. | depuis que, dès que, avant que
pendant-que | I | while | Il écoute de la musique [pendant que/tandis que] il <travailler|present|il>. | He listens to music while he works. | depuis que, dès que, avant que
pendant-que | I | while | [Pendant que/Tandis que] tu <dormir|imparfait|tu>, il a neigé. | While you were asleep, it snowed. | Depuis que, Dès que, Parce que
pendant-que | I | while | Je lis [pendant que/tandis que] les enfants <faire|present|ils> la sieste. | I read while the children have a nap. | depuis que, dès que, avant que
# ---------------- dès que, depuis que
des-que | I | as soon as | Je pars [dès que/aussitôt que] j'<avoir|present|je> fini. | I’m leaving as soon as I’ve finished. | depuis que, pendant que, avant que
des-que | I | as soon as | Appelle-moi [dès que/aussitôt que] tu <pouvoir|present|tu>. | Call me as soon as you can. | depuis que, pendant que, avant que
des-que | I | as soon as | Je t'écrirai [dès que/aussitôt que] je <être|futur|je> à Paris. | I’ll write to you as soon as I’m in Paris. | depuis que, pendant que, avant que
des-que | I | as soon as | [Dès que/Aussitôt que] tu <savoir|futur|tu> la réponse, dis-le-moi. | As soon as you know the answer, tell me. | Depuis que, Pendant que, Avant que
des-que | I | since (time) | [Depuis que] il <habiter|present|il> ici, il est heureux. | Since he’s been living here, he’s been happy. | Dès que, Pendant que, Avant que
des-que | I | since (time) | [Depuis que] elle <faire|present|elle> du sport, elle dort mieux. | Since she started doing sport, she’s been sleeping better. | Dès que, Pendant que, Avant que
des-que | I | since (time) | Je ne l'ai pas vu [depuis que] il <partir|pc|il>. | I haven’t seen him since he left. | dès que, pendant que, avant que
# ---------------- avant que, après que, jusqu'à ce que
avant-que | S | before | Rentre [avant que] il <faire|subj|il> nuit. | Come home before it gets dark. | après que, pendant que, depuis que
avant-que | S | before | Finis tes devoirs [avant que] ta mère <rentrer|subj|elle>. | Finish your homework before your mother gets home. | après que, pendant que, depuis que
avant-que | S | before | Je veux te voir [avant que] tu <partir|subj|tu>. | I want to see you before you leave. | après que, pendant que, depuis que
avant-que | S | before | Range ta chambre [avant que] tes amis <venir|subj|ils>. | Tidy your room before your friends come. | après que, pendant que, depuis que
avant-que | I | after | Il est parti [après que] tu <arriver|pc|tu>. | He left after you arrived. | avant que, depuis que, jusqu'à ce que
avant-que | I | after | Elle a téléphoné [après que] nous <partir|pc|nous>. | She phoned after we had left. | avant que, depuis que, pendant que
avant-que | S | until | On reste ici [jusqu'à ce que] la pluie s'<arrêter|subj|elle>. | We’re staying here until the rain stops. | avant que, pendant que, depuis que
avant-que | S | until | Attends [jusqu'à ce que] je <revenir|subj|je>. | Wait until I come back. | avant que, pendant que, depuis que
avant-que | S | until | Je travaille [jusqu'à ce que] tout <être|subj|il> prêt. | I’m working until everything is ready. | avant que, pendant que, depuis que
# ---------------- parce que, puisque, comme, car
parce-que | I | because | Je ne sors pas [parce que] il <faire|present|il> froid. | I’m not going out because it’s cold. | pour que, bien que, alors que
parce-que | I | because | — Pourquoi tu pars ? — [Parce que] je <être|present|je> fatigué. | — Why are you leaving? — Because I’m tired. | Puisque, Comme, Car
parce-que | I | as | [Comme/Puisque] il <être|present|il> tard, je rentre. | As it’s late, I’m going home. | Car, Donc, Bien que
parce-que | I | since | [Puisque/Comme] tu <être|present|tu> là, aide-moi ! | Since you’re here, help me! | Car, Donc, Pour que
parce-que | I | as | [Comme/Puisque] il pleut, on reste à la maison. | As it’s raining, we’re staying at home. | Car, Donc, Bien que
parce-que | I | because | Le match est annulé, [car/parce que] il <pleuvoir|present|il>. | The match is cancelled, because it’s raining. | donc, pour que, alors
parce-que | I | because | Elle est contente [parce que] elle <réussir|pc|elle> son examen. | She’s happy because she passed her exam. | pour que, bien que, alors que
parce-que | I | since | [Puisque/Comme] tu <insister|present|tu>, je viens. | Since you insist, I’ll come. | Car, Donc, Pour que
parce-que | I | given that | [Vu que/Étant donné que/Puisque/Comme] le train <avoir|present|il> du retard, on prend un café. | Given that the train is late, let’s have a coffee. | Car, Donc, Bien que
parce-que | I | because | Je mange [parce que] j'<avoir|present|je> faim. | I’m eating because I’m hungry. | pour que, bien que, alors que
# ---------------- donc, alors, c'est pourquoi, si bien que
donc-alors | I | so | J'ai raté le bus, [alors/donc] je suis venu à pied. | I missed the bus, so I walked. | car, parce que, pourtant
donc-alors | I | that’s why | Il pleuvait. [C'est pourquoi/Donc/Alors] nous sommes restés. | It was raining. That’s why we stayed. | Parce que, Car, Pourtant
donc-alors | I | so (as a result) | Il a beaucoup travaillé, [si bien que/de sorte que/donc/alors] il <réussir|pc|il>. | He worked hard, so he passed. | pour que, bien que, parce que
donc-alors | I | so | Il fait froid, [alors/donc] mets ton manteau ! | It’s cold, so put your coat on! | car, pourtant, parce que
donc-alors | I | so | Le film était long, [alors/donc] je me suis endormi. | The film was long, so I fell asleep. | car, pourtant, parce que
# ---------------- mais, pourtant, cependant
pourtant | I | yet | Il a beaucoup travaillé. [Pourtant/Cependant], il a échoué. | He worked hard. Yet he failed. | Donc, Alors, Car
pourtant | I | and yet | C'est simple, et [pourtant/cependant] personne ne comprend. | It’s simple, and yet nobody understands. | donc, alors, car
pourtant | I | however | Le projet est intéressant. [Cependant/Pourtant], il coûte cher. | The project is interesting. However, it’s expensive. | Donc, Alors, Car
pourtant | I | yet | Elle est riche, et [pourtant/cependant] elle n'est pas heureuse. | She’s rich, and yet she isn’t happy. | donc, alors, car
# ---------------- alors que, tandis que
alors-que | I | whereas | Il travaille, [alors que/tandis que] son frère <dormir|present|il>. | He’s working, whereas his brother is asleep. | parce que, pour que, donc
alors-que | I | whereas | Il fait chaud à Nice [alors que/tandis que] il <neiger|present|il> à Paris. | It’s warm in Nice whereas it’s snowing in Paris. | parce que, pour que, donc
alors-que | I | whereas | Moi, j'aime le thé, [tandis que/alors que] lui préfère le café. | I like tea, whereas he prefers coffee. | parce que, pendant que, donc
alors-que | I | whereas | Tu t'amuses [alors que/tandis que] je <faire|present|je> tout le travail ! | You’re having fun while I do all the work! | parce que, pour que, donc
# ---------------- bien que, quoique, même si
bien-que | S | although | [Bien que/Quoique] il <faire|subj|il> froid, les enfants jouent dehors. | Although it’s cold, the children are playing outside. | Même si, Parce que, Alors que
bien-que | S | although | [Bien que/Quoique] il <pleuvoir|subj|il>, je sors. | Although it’s raining, I’m going out. | Même si, Puisque, Pour que
bien-que | S | although | [Bien que/Quoique] elle <être|subj|elle> riche, elle vit simplement. | Although she’s rich, she lives simply. | Même si, Parce que, Comme
bien-que | S | although | Il continue [bien que/quoique] il <être|subj|il> fatigué. | He keeps going although he’s tired. | même si, parce que, alors que
bien-que | S | although | [Bien que/Quoique] nous <avoir|subj|nous> peu de temps, nous visitons le musée. | Although we have little time, we’re visiting the museum. | Même si, Parce que, Comme
bien-que | I | even if | [Même si] tu <courir|present|tu>, tu vas rater le train. | Even if you run, you’ll miss the train. | Bien que, Parce que, Pour que
bien-que | I | even if | [Même si] il <pleuvoir|present|il>, je sors. | Even if it rains, I’m going out. | Bien que, Parce que, Puisque
bien-que | I | even if | Je viendrai [même si] je <être|present|je> fatigué. | I’ll come even if I’m tired. | bien que, parce que, pour que
# ---------------- si
si | I | if | [Si] tu <venir|present|tu>, on ira au cinéma. | If you come, we’ll go to the cinema. | Bien que, Pour que, Depuis que
si | I | if | [Si] il <faire|present|il> beau demain, nous irons à la plage. | If it’s nice tomorrow, we’ll go to the beach. | Bien que, Pour que, Depuis que
si | I | if | [Si] tu <avoir|present|tu> faim, il y a du pain. | If you’re hungry, there’s some bread. | Bien que, Pour que, Depuis que
si | I | if | Appelle-moi [si] tu <avoir|present|tu> un problème. | Call me if you have a problem. | bien que, pour que, depuis que
si | I | if | [Si] vous <vouloir|present|vous>, on peut partir. | If you like, we can leave. | Bien que, Pour que, Depuis que
si | I | if | [Si] elle <pouvoir|present|elle>, elle viendra ce soir. | If she can, she’ll come tonight. | Bien que, Pour que, Depuis que
si | C | if | [Si] j'<être|imparfait|je> riche, j'<acheter|cond|je> une maison. | If I were rich, I’d buy a house. | Bien que, Pour que, Depuis que
si | C | if | [Si] j'<avoir|imparfait|je> le temps, je <voyager|cond|je> plus. | If I had time, I’d travel more. | Bien que, Pour que, Depuis que
si | C | if | [Si] tu <être|imparfait|tu> à ma place, que <faire|cond|tu>-tu ? | If you were in my place, what would you do? | Bien que, Pour que, Depuis que
si | C | if | [Si] il <pleuvoir|imparfait|il>, nous <rester|cond|nous> à la maison. | If it rained, we’d stay at home. | Bien que, Pour que, Depuis que
si | C | if | Je t'<aider|cond|je> [si] je <pouvoir|imparfait|je>. | I’d help you if I could. | bien que, pour que, depuis que
# ---------------- à condition que, à moins que, au cas où, sauf si
a-condition | S | provided that | Je viens, [à condition que] tu <conduire|subj|tu>. | I’ll come, provided you drive. | à moins que, pour que, parce que
a-condition | S | provided that | Je te prête ma voiture [à condition que] tu <faire|subj|tu> attention. | I’ll lend you my car provided you’re careful. | à moins que, pour que, parce que
a-condition | S | unless | On sort, [à moins que] il <pleuvoir|subj|il>. | We’ll go out, unless it rains. | sauf si, à condition que, pour que
a-condition | S | unless | Je viendrai, [à moins que] tu <être|subj|tu> occupé. | I’ll come, unless you’re busy. | sauf si, à condition que, pour que
a-condition | I | unless | On sort, [sauf si] il <pleuvoir|present|il>. | We’ll go out unless it rains. | à moins que, bien que, pour que
a-condition | I | unless | Je viendrai, [sauf si] tu <être|present|tu> occupé. | I’ll come, unless you’re busy. | à moins que, bien que, pour que
a-condition | C | in case | Prends un parapluie [au cas où] il <pleuvoir|cond|il>. | Take an umbrella in case it rains. | si, à moins que, pour que
a-condition | C | in case | Appelle-moi [au cas où] tu <avoir|cond|tu> un problème. | Call me in case you have a problem. | si, à moins que, pour que
a-condition | C | in case | Garde une place [au cas où] Paul <venir|cond|il>. | Keep a seat in case Paul comes. | si, à moins que, pour que
a-condition | S | let’s hope | [Pourvu que] il <faire|subj|il> beau demain ! | Let’s hope it’s nice tomorrow! | Si, Bien que, Pour que
# ---------------- pour que, afin que
pour-que | S | so that | Je parle lentement [pour que/afin que] tu <comprendre|subj|tu>. | I speak slowly so that you understand. | parce que, bien que, pour
pour-que | S | so that | Parle plus fort [pour que/afin que] on t'<entendre|subj|on> ! | Speak louder so that we can hear you! | parce que, bien que, pour
pour-que | S | so that | Je t'explique [pour que/afin que] tu <savoir|subj|tu>. | I’m explaining so that you know. | parce que, bien que, pour
pour-que | S | so that | Nous vous écrivons [afin que/pour que] vous <être|subj|vous> informés. | We’re writing so that you’re informed. | parce que, bien que, afin de
pour-que | S | so that | Je laisse la porte ouverte [pour que/afin que] le chat <pouvoir|subj|il> sortir. | I’m leaving the door open so that the cat can go out. | parce que, bien que, pour
pour-que | I | in order to | Je travaille [pour/afin de] gagner de l'argent. | I work to earn money. | pour que, parce que, afin que
pour-que | I | in order to | Elle étudie [pour/afin de] devenir médecin. | She’s studying to become a doctor. | pour que, parce que, afin que
# ---------------- de peur que
de-peur-que | S | for fear that | Il se cache [de peur que/de crainte que] on le <voir|subj|on>. | He’s hiding for fear that someone will see him. | pour que, parce que, de peur de
de-peur-que | S | for fear that | Je ferme la fenêtre [de peur que/de crainte que] il <faire|subj|il> froid. | I’m closing the window in case it gets cold. | pour que, parce que, de peur de
de-peur-que | I | for fear of | Il court [de peur de] être en retard. | He’s running for fear of being late. | de peur que, pour que, parce que
# ---------------- verb + que
que-verb | I | that | Je pense [que] il <être|present|il> malade. | I think he’s ill. | ce que, comme, dont
que-verb | I | that | Je sais [que] tu <avoir|present|tu> raison. | I know you’re right. | ce que, comme, dont
que-verb | I | that | Elle dit [que] elle <être|present|elle> malade. | She says she’s ill. | ce que, comme, dont
que-verb | I | that | J'espère [que] tu <aller|present|tu> bien. | I hope you’re well. | ce que, comme, dont
que-verb | I | that | Je crois [que] il <avoir|present|il> faim. | I think he’s hungry. | ce que, comme, dont
que-verb | S | that | Il faut [que] tu <partir|subj|tu>. | You have to leave. | ce que, de, comme
que-verb | S | that | Je veux [que] tu <venir|subj|tu>. | I want you to come. | ce que, de, comme
que-verb | S | that | Je suis content [que] vous <être|subj|vous> là. | I’m glad you’re here. | ce que, de, comme
que-verb | S | that | Je préfère [que] tu <faire|subj|tu> la cuisine. | I’d rather you did the cooking. | ce que, de, comme
que-verb | S | that | Il faut [que] nous <aller|subj|nous> à la banque. | We have to go to the bank. | ce que, de, comme
# ---------------- comparisons
compare | I | than | Il est plus grand [que] moi. | He’s taller than me. | comme, de, ce que
compare | I | than | Paris est plus grand [que] Lyon. | Paris is bigger than Lyon. | comme, de, ce que
compare | I | as | Elle est aussi rapide [que] son frère. | She’s as fast as her brother. | comme, de, ce que
compare | I | than | C'est moins cher [que] l'autre. | It’s cheaper than the other one. | comme, de, ce que
compare | I | like | Il chante [comme] un oiseau. | He sings like a bird. | que, ainsi que, pour
compare | I | as | Fais [comme] tu veux. | Do as you like. | que, dont, quoi
compare | I | like | Elle parle [comme] sa mère. | She talks like her mother. | que, ainsi que, pour
compare | I | as well as | Le directeur, [ainsi que] les professeurs, est arrivé. | The headmaster, as well as the teachers, has arrived. | aussi, autant que, plus que
compare | I | as much as | Je travaille [autant que] toi. | I work as much as you. | aussi que, comme, plus
# ---------------- preposition or conjunction
pair-table | I | before | Je bois un café [avant de] partir. | I have a coffee before leaving. | avant que, avant, après que
pair-table | S | before | Je bois un café [avant que] il <partir|subj|il>. | I have a coffee before he leaves. | avant de, avant, après
pair-table | I | before | Je me lave les mains [avant] le dîner. | I wash my hands before dinner. | avant de, avant que, devant
pair-table | I | after | On se voit [après] le film ? | Shall we meet after the film? | après que, avant de, depuis
pair-table | I | after | Elle est arrivée [après que] le film <commencer|pc|il>. | She arrived after the film had started. | après, avant de, avant que
pair-table | I | despite | Nous sortons [malgré] la pluie. | We’re going out despite the rain. | bien que, même si, à cause de
pair-table | S | although | Nous sortons [bien que] il <pleuvoir|subj|il>. | We’re going out although it’s raining. | malgré, même si, à cause de
pair-table | I | because of | Le match est annulé [à cause de] la pluie. | The match is cancelled because of the rain. | parce que, malgré, car
pair-table | I | because | Le match est annulé [parce que] il <pleuvoir|present|il>. | The match is cancelled because it’s raining. | à cause de, malgré, pour
pair-table | I | without | Il est parti [sans] dire au revoir. | He left without saying goodbye. | sans que, avant de, pour
pair-table | S | without | Il est parti [sans que] je le <savoir|subj|je>. | He left without my knowing. | sans, avant de, bien que
pair-table | I | in order to | Je travaille [pour/afin de] réussir. | I work to succeed. | pour que, afin que, parce que
pair-table | S | so that | Je travaille [pour que/afin que] mes enfants <pouvoir|subj|ils> étudier. | I work so that my children can study. | pour, parce que, afin de
pair-table | I | during | Il dort [pendant] le cours. | He sleeps during the lesson. | pendant que, depuis, dès que
pair-table | I | while | Il dort [pendant que/tandis que] le professeur <parler|present|il>. | He sleeps while the teacher is talking. | pendant, depuis, dès que
pair-table | I | since | J'habite ici [depuis] 2020. | I’ve lived here since 2020. | depuis que, dès que, pendant
pair-table | I | since | J'habite ici [depuis que] je <être|present|je> marié. | I’ve lived here since I got married. | depuis, dès que, pendant
pair-table | I | until | Je reste [jusqu'à] demain. | I’m staying until tomorrow. | jusqu'à ce que, depuis, avant que
pair-table | S | until | Je reste [jusqu'à ce que] tu <revenir|subj|tu>. | I’m staying until you come back. | jusqu'à, depuis, avant de
`,
J: `
et | et-ou-mais | I | and | J'aime le thé. / J'aime le café. | J'aime + le thé + et + le café. | ou + ni + mais + du café. + donc | I like tea and coffee. | J'aime le café et le thé.
mais | et-ou-mais | I | but | C'est cher. / C'est très bon. | C'est cher, + mais + c'est très bon. | et + donc + car + parce que + ou | It’s expensive, but it’s very good.
ou | et-ou-mais | I | or | Tu veux du thé ? / Tu veux du café ? | Tu veux + du thé + ou + du café ? | et + ni + mais + donc + le café ? | Do you want tea or coffee?
et | et-ou-mais | I | and | Paul est en vacances. / Marie est en vacances. | Paul + et + Marie + sont en vacances. | est en vacances. + ou + mais + ni + avec | Paul and Marie are on holiday.
mais | et-ou-mais | I | but | Il est petit. / Il est très fort. | Il est petit + mais + très fort. | et + donc + car + il est très fort. + ou | He’s small but very strong. | Il est petit, mais très fort.
et | et-ou-mais | I | and | Elle chante. / Elle danse. | Elle chante + et + elle danse. | ou + mais + donc + danse. + car | She sings and she dances. | Elle chante et danse.
donc | donc-car | I | so | Il pleut. / Je prends un parapluie. | Il pleut, + donc + je prends un parapluie. | car + mais + parce que + pourtant + ou | It’s raining, so I’m taking an umbrella.
car | donc-car | I | because | Je suis malade. / Je reste à la maison. | Je reste à la maison, + car + je suis malade. | donc + mais + pourtant + alors + ou | I’m staying at home, because I’m ill.
ni | ni | I | neither … nor | Je ne bois pas de thé. / Je ne bois pas de café. | Je ne bois + ni thé + ni café. | pas de thé + et café. + ou café. + pas + ni de café. | I drink neither tea nor coffee.
ni | ni | I | neither … nor | Il ne parle pas anglais. / Il ne parle pas espagnol. | Il ne parle + ni anglais + ni espagnol. | pas anglais + et espagnol. + ou espagnol. + ni l'anglais + pas | He speaks neither English nor Spanish.
ni | ni | I | neither … nor | Paul n'est pas venu. / Marie n'est pas venue. | Ni Paul + ni Marie + ne sont venus. | Et Paul + ou Marie + n'est pas venu. + ne sont pas venus. + Pas Paul | Neither Paul nor Marie came.
ni | ni | I | neither … nor | Je n'ai pas de frère. / Je n'ai pas de sœur. | Je n'ai + ni frère + ni sœur. | pas de frère + et sœur. + ou sœur. + ni de sœur. + pas | I have neither brothers nor sisters.
et | join-np | I | and | J'ai invité mes cousins. / J'ai invité mes voisins. | J'ai invité + mes cousins + et + mes voisins. | voisins. + ou + ni + mais + les voisins. | I invited my cousins and my neighbours.
et | join-np | I | and | Il est allé à Paris. / Il est allé à Lyon. | Il est allé + à Paris + et + à Lyon. | Lyon. + ou + mais + en Lyon. + ni | He went to Paris and Lyon.
et | join-np | I | and | Mon père est là. / Ma mère est là. | Mon père + et + ma mère + sont là. | est là. + mère + ou + mon mère + ni | My father and mother are here.
et | join-np | I | and | Elle achète de la viande. / Elle achète du poisson. | Elle achète + de la viande + et + du poisson. | poisson. + de poisson. + ou + mais + le poisson. | She buys meat and fish.
ou | join-np | I | or | On part lundi ? / On part mardi ? | On part + lundi + ou + mardi ? | et + ni + mais + donc + le mardi ? | Shall we leave on Monday or Tuesday?
et | join-np | I | and | Le frère est grand. / La sœur est grande. | Le frère + et + la sœur + sont grands. | est grand. + sont grandes. + ou + sœur + ni | The brother and sister are tall.
quand | quand | I | when | Il pleut. / Je prends le bus. | Quand + il pleut, + je prends le bus. | Pendant que + Depuis que + Bien que + il pleuve,^S + Avant qu' + Parce que | When it rains, I take the bus. | Lorsqu'il pleut, je prends le bus.
quand | quand | I | when | Tu seras à la gare. / Appelle-moi ! | Quand + tu seras à la gare, + appelle-moi ! | tu serais à la gare,^C + tu sois à la gare,^S + Pendant que + Depuis que + Si + tu étais à la gare, | When you’re at the station, call me! | Lorsque tu seras à la gare, appelle-moi !
pendant que | pendant-que | I | while | Je cuisine. / Tu mets la table. | Je cuisine + pendant que + tu mets la table. | pendant + depuis que + dès que + tu mettes la table.^S + avant que + parce que | I cook while you set the table. | Je cuisine tandis que tu mets la table.
dès que | des-que | I | as soon as | J'aurai fini. / Je partirai. | Je partirai + dès que + j'aurai fini. | dès + depuis que + avant que + j'aie fini.^S + pendant que + j'avais fini. | I’ll leave as soon as I’ve finished. | Je partirai aussitôt que j'aurai fini.
depuis que | des-que | I | since (time) | Il habite ici. / Il est heureux. | Depuis qu'il + habite ici, + il est heureux. | Dès qu'il + Pendant qu'il + Avant qu'il + habite ici + Depuis il | Since he’s been living here, he’s been happy.
avant que | avant-que | S | before | Il fera bientôt nuit. / Rentre ! | Rentre + avant qu' + il fasse nuit. | avant de + après qu' + il fait nuit. + il fera nuit. + jusqu'à ce qu' | Come home before it gets dark.
jusqu'à ce que | avant-que | S | until | La pluie va s'arrêter. / On reste ici. | On reste ici + jusqu'à ce que + la pluie s'arrête. | jusqu'à + pendant que + la pluie s'arrêtera. + avant de + depuis que | We’re staying here until the rain stops.
après que | avant-que | I | after | Tu es arrivé. / Il est parti. | Il est parti + après que + tu es arrivé. | avant que + après + tu sois arrivé.^S + avant de + depuis + tu arriveras. | He left after you arrived.
avant que | avant-que | S | before | Ta mère va rentrer. / Finis tes devoirs ! | Finis tes devoirs + avant que + ta mère rentre. | avant de + après que + ta mère rentrera. + jusqu'à + avant | Finish your homework before your mother gets home.
avant de | avant-que | I | before | Je bois un café. / Ensuite, je pars. | Je bois un café + avant de + partir. | avant que + avant + je parte.^S + je pars. + après que + partant. | I have a coffee before leaving.
parce que | parce-que | I | because | Il fait froid. / Je ne sors pas. | Je ne sors pas + parce qu'il + fait froid. | à cause d'il + pour qu'il + bien qu'il + fasse froid.^S + donc il + alors qu'il + malgré il | I’m not going out because it’s cold.
comme | parce-que | I | as | Il est tard. / Je rentre. | Comme + il est tard, + je rentre. | Car + Donc + Pour qu' + il soit tard,^S + Bien qu' + Alors + Malgré | As it’s late, I’m going home.
puisque | parce-que | I | since | Tu es là. / Aide-moi ! | Puisque + tu es là, + aide-moi ! | Car + Donc + Pour que + tu sois là,^S + Alors + Mais | Since you’re here, help me!
alors | donc-alors | I | so | J'ai raté le bus. / Je suis venu à pied. | J'ai raté le bus, + alors + je suis venu à pied. | car + parce que + pourtant + bien que + mais | I missed the bus, so I walked. | J'ai raté le bus, donc je suis venu à pied.
c'est pourquoi | donc-alors | I | that’s why | Il pleuvait. / Nous sommes restés. | Il pleuvait. + C'est pourquoi + nous sommes restés. | Parce que + Car + Pourtant + C'est parce que + Bien que | It was raining. That’s why we stayed.
si bien que | donc-alors | I | so (as a result) | Il a beaucoup travaillé. / Il a réussi. | Il a beaucoup travaillé, + si bien qu'il + a réussi. | pour qu'il + bien qu'il + ait réussi.^S + parce qu'il + avant qu'il + pourtant il + alors qu'il | He worked hard, so he passed.
bien que | bien-que | S | although | Il pleut. / Je sors. | Bien qu'il + pleuve, + je sors. | Même s'il + Parce qu'il + pleut, + pleuvra, + Pour qu'il + Puisqu'il | Although it’s raining, I’m going out. | Quoiqu'il pleuve, je sors.
bien que | bien-que | S | although | Il fait froid. / Les enfants jouent dehors. | Bien qu'il + fasse froid, + les enfants jouent dehors. | Même s'il + Parce qu'il + fait froid, + fera froid, + Malgré il | Although it’s cold, the children are playing outside.
bien que | bien-que | S | although | Elle est riche. / Elle vit simplement. | Bien qu'elle + soit riche, + elle vit simplement. | Malgré elle + Parce qu'elle + est riche, + sera riche, + Comme elle | Although she’s rich, she lives simply.
même si | bien-que | I | even if | Tu cours. / Tu vas rater le train. | Même si + tu cours, + tu vas rater le train. | Bien que + Pour que + tu coures,^S + Parce que + Malgré + Puisque + Alors que | Even if you run, you’ll miss the train.
alors que | alors-que | I | whereas | Il travaille. / Son frère dort. | Il travaille, + alors que + son frère dort. | pour que + son frère dorme.^S + bien que + parce que + donc + car + pourtant | He’s working, whereas his brother is asleep. | Il travaille, tandis que son frère dort.
pourtant | pourtant | I | and yet | Il a beaucoup travaillé. / Il a échoué. | Il a beaucoup travaillé, + et pourtant + il a échoué. | donc + alors + parce qu' + c'est pourquoi + bien qu' | He worked hard, and yet he failed.
si | si | I | if | Tu viens. / On ira au cinéma. | Si + tu viens, + on ira au cinéma. | Quand + tu viendras, + tu viendrais,^C + tu viennes,^S + Pour que + Depuis que + Parce que | If you come, we’ll go to the cinema.
si | si | C | if | Je ne suis pas riche. / J'achèterais une maison. | Si + j'étais riche, + j'achèterais une maison. | je serais riche, + j'achèterai une maison. + Quand + Bien que + j'aie été riche,^S + j'achète une maison. | If I were rich, I’d buy a house.
si | si | C | if | Je n'ai pas le temps. / Je voyagerais plus. | Si + j'avais le temps, + je voyagerais plus. | j'aurais le temps, + je voyagerai plus. + Quand + Même si + j'aie le temps,^S | If I had time, I’d travel more.
à condition que | a-condition | S | provided that | Tu conduis. / Je viens. | Je viens, + à condition que + tu conduises. | tu conduis. + à moins que + pour que + tu conduirais. + sauf si | I’ll come, provided you drive.
à moins que | a-condition | S | unless | Il va peut-être pleuvoir. / On sort. | On sort, + à moins qu'il + pleuve. | sauf s'il + pleut. + pleuvra. + bien qu'il + pour qu'il | We’ll go out, unless it rains. | On sort, sauf s'il pleut.
au cas où | a-condition | C | in case | Il pleuvra peut-être. / Prends un parapluie ! | Prends un parapluie + au cas où + il pleuvrait. | si + il pleut. + il pleuve. + à moins qu' + pour qu' | Take an umbrella in case it rains.
pour que | pour-que | S | so that | Tu comprends. / Je parle lentement. | Je parle lentement + pour que + tu comprennes. | parce que + tu comprends. + pour + afin de + tu comprendras. | I speak slowly so that you understand. | Je parle lentement afin que tu comprennes.
pour | pour-que | I | in order to | Je travaille. / Je gagne de l'argent. | Je travaille + pour + gagner de l'argent. | pour que + je gagne de l'argent. + parce que + afin que + gagne de l'argent. + pour de | I work to earn money.
de peur que | de-peur-que | S | for fear that | On pourrait le voir. / Il se cache. | Il se cache + de peur qu'on + le voie. | pour qu'on + parce qu'on + le voit. + le verra. + de peur de | He’s hiding for fear that someone will see him. | Il se cache de crainte qu'on le voie.
que | que-verb | S | that | Tu viens. / Je le veux. | Je veux + que tu + viennes. | viens. + viendras. + de + si tu + venir. | I want you to come.
que | que-verb | I | that | Il viendra. / Je le pense. | Je pense + qu'il + viendra. | vienne.^S + si il + ce qu'il + venir. + comme il | I think he’ll come.
que | compare | I | than | Paul est grand. / Moi, je suis petit. | Paul est + plus grand + que + moi. | comme + de + aussi + je. + autant | Paul is taller than me.
ainsi que | compare | I | as well as | Le directeur arrive. / Les professeurs arrivent aussi. | Le directeur, + ainsi que + les professeurs, + arrive. | arrivent. + aussi + comme + autant que + plus que | The headmaster, as well as the teachers, is arriving.
malgré | pair-table | I | despite | Il pleut. / Nous sortons. | Nous sortons + malgré + la pluie. | bien que + il pleuve.^S + à cause de + parce que + même si + grâce à | We’re going out despite the rain.
sans | pair-table | I | without | Il est parti. / Il n'a pas dit au revoir. | Il est parti + sans + dire au revoir. | sans que + il dise au revoir.^S + avant de + pour + dit au revoir. + sans de | He left without saying goodbye.
à cause de | pair-table | I | because of | La route est fermée. / Il y a de la neige. | La route est fermée + à cause de + la neige. | parce que + malgré + grâce à + car + il neige. | The road is closed because of the snow.
`,
};
