/* Apprenons le français ! — Prepositions module: the prepositions and the sentence patterns behind every question.
   Written for this app (MIT licence). One line per pattern:
     use | English hint | French | English | wrong answers (optional, separated by commas)
   [x] is the blank. [à+], [de+], [au bord de+]… join with the article after them (à + le = au). [IN] and [FROM]
   take the country or city in {C} or {V}: en France, au Japon, aux États-Unis, à Paris; de France, du Japon.
   [-] means no preposition (asked only in multiple choice and drag and drop). {a|b|c} gives choices; the English
   {…} with the same number of choices goes with it. */
window.PREP_DATA = {
P: `
à | à | to, at, in | basic | a-place a-contr a-time a-trans a-desc a-obj | en dans chez de
de | de | of, from | basic | de-from de-contr de-poss de-qty de-other | à en des du
en | en | in, to, by | basic | en-country en-time en-trans en-lang en-dur en-state | à dans au
dans | dans | in, inside | place | dans en-dur | en à sur
sur | sur | on, about | place | sur-sous | sous dans au-dessus de
sous | sous | under | place | sur-sous | sur au-dessous de
devant | devant | in front of | place | devant | derrière avant
derrière | derrière | behind | place | devant | devant après
entre | entre | between | place | entre | parmi dans
chez | chez | at someone’s home or shop | place | chez | à dans
contre | contre | against | place | contre-vers | sur vers
vers | vers | towards, around | place | contre-vers | à jusqu'à
avant | avant | before | time | avant-apres | devant après
après | après | after | time | avant-apres | derrière avant
pendant | pendant | during, for | time | pendant | depuis pour
depuis | depuis | since, for | time | depuis | pendant dans
jusqu'à | jusqu'à | until, as far as | time | jusque | vers à
avec | avec | with | other | avec-sans | sans pour
sans | sans | without | other | avec-sans | avec sauf
pour | pour | for, in order to | other | pour | pendant à
par | par | by, through, per | other | par | pour de
sauf | sauf | except | other | sauf | sans
voici | voici | here is | other | voici | voilà
au bord de | au bord de | at the edge of | comp | comp-place | au bout de près de
au bout de | au bout de | at the end of | comp | comp-place | au bord de au fond de
au fond de | au fond de | at the bottom of, at the back of | comp | comp-place | au bout de dans
au milieu de | au milieu de | in the middle of | comp | comp-place | entre dans
au-dessus de | au-dessus de | above | comp | comp-above | sur au-dessous de
au-dessous de | au-dessous de | below | comp | comp-above | sous au-dessus de
près de | près de | near | comp | comp-near | loin de à côté de
loin de | loin de | far from | comp | comp-near | près de
à côté de | à côté de | next to | comp | comp-near | près de en face de
en face de | en face de | opposite | comp | comp-near | à côté de devant
à cause de | à cause de | because of | comp | comp-cause | grâce à parce que
`,
C: `
France|f|France
Italie|f|Italy
Espagne|f|Spain
Allemagne|f|Germany
Chine|f|China
Belgique|f|Belgium
Suisse|f|Switzerland
Angleterre|f|England
Grèce|f|Greece
Russie|f|Russia
Inde|f|India
Irlande|f|Ireland
Australie|f|Australia
Iran|m|Iran
Israël|m|Israel
Canada|m|Canada
Japon|m|Japan
Brésil|m|Brazil
Portugal|m|Portugal
Maroc|m|Morocco
Mexique|m|Mexico
Sénégal|m|Senegal
Pérou|m|Peru
Danemark|m|Denmark
Vietnam|m|Vietnam
États-Unis|p|the United States
Pays-Bas|p|the Netherlands
Philippines|p|the Philippines
`,
V: `Paris|Lyon|Marseille|Bordeaux|Nice|Rome|Londres:London|Montréal|Bruxelles:Brussels|Genève:Geneva|Dakar|Tokyo|Madrid|Berlin|Québec:Quebec City|Avignon|Amsterdam|Athènes:Athens|Istanbul|Ottawa`,
S: `
# ---------------- à: places and cities
a-place | to the | Je vais [à+] {le cinéma|la gare|l'école|le marché|la plage|la piscine|la banque|le parc|le musée|l'hôpital}. | I’m going to {the cinema|the station|school|the market|the beach|the pool|the bank|the park|the museum|the hospital}.
a-place | at the | Nous sommes [à+] {la maison|le restaurant|le bureau|la boulangerie|l'aéroport|la bibliothèque|le café}. | We’re at {home|the restaurant|the office|the bakery|the airport|the library|the café}.
a-place | to the | Tu viens [à+] {la fête|le concert|le match|la réunion} ce soir ? | Are you coming to {the party|the concert|the match|the meeting} tonight?
a-place | at the | Elle travaille [à+] {la poste|l'hôpital|la mairie|l'université|la banque|le supermarché}. | She works at {the post office|the hospital|the town hall|the university|the bank|the supermarket}.
a-place | in, to | Nous habitons [IN] {V}. | We live in {V}.
a-place | in, to | Ils partent [IN] {V} demain. | They’re leaving for {V} tomorrow.
a-place | in, to | Mon frère travaille [IN] {V}. | My brother works in {V}.
a-place | at someone’s | Ce soir, on dîne [chez] {moi|Marie|mes parents|toi}. | Tonight we’re having dinner at {my place|Marie’s|my parents’|your place}. | à, dans, en
# ---------------- à: contractions
a-contr | to the | On se retrouve [à+] {le café|le parc|la gare|les Galeries Lafayette} ? | Shall we meet at {the café|the park|the station|the Galeries Lafayette}?
a-contr | to the | Elle parle [à+] {les enfants|le professeur|la voisine|l'infirmière}. | She’s talking to {the children|the teacher|the neighbour|the nurse}.
a-contr | to the | Je pense [à+] {les vacances|le voyage|la fête|l'examen}. | I’m thinking about {the holidays|the trip|the party|the exam}.
a-contr | to the | Il a donné le livre [à+] {le garçon|la fille|les élèves|l'enfant}. | He gave the book to {the boy|the girl|the pupils|the child}.
a-contr | at the | Les enfants jouent [à+] {le parc|la plage|l'école}. | The children are playing {in the park|on the beach|at school}.
# ---------------- à: time
a-time | at | Le film commence [à] {huit heures|neuf heures|midi|vingt heures trente}. | The film starts at {eight o’clock|nine o’clock|noon|8:30 p.m.}. | en, vers, dans
a-time | at | Je me lève [à] {sept heures|six heures et demie|huit heures}. | I get up at {seven o’clock|half past six|eight o’clock}. | en, dans, pendant
a-time | at | Le magasin ferme [à] {midi|dix-neuf heures|minuit}. | The shop closes at {noon|7 p.m.|midnight}. | en, jusqu’à, dans
a-time | see you | [À] {demain|bientôt|lundi|plus tard} ! | See you {tomorrow|soon|on Monday|later}! | De, En, Pour
a-time | in | [Au] printemps, les arbres fleurissent. | In spring, the trees blossom. | En, Dans, À
a-time | at | Il a appris à nager [à] six ans. | He learned to swim at six. | en, dans, de
# ---------------- à: travelling on something
a-trans | on, by | Je vais au travail [à] {pied|vélo|moto}. | I go to work {on foot|by bike|by motorbike}. | en, par, avec
a-trans | on, by | Ils rentrent [à] {pied|vélo}. | They’re going home {on foot|by bike}. | en, par, sur
a-trans | on | Elle fait une promenade [à] cheval. | She’s going for a ride on horseback. | en, sur, par
# ---------------- à: belonging, purpose, features
a-desc | belongs to | Ce sac est [à] {moi|toi|Paul|ma sœur} ? | Is this bag {mine|yours|Paul’s|my sister’s}? | de, pour, avec
a-desc | belongs to | C’est [à] {qui|toi|nous} ? | {Whose is it|Is it yours|Is it ours}? | de, pour, avec
a-desc | for | Où est ma brosse [à] dents ? | Where’s my toothbrush? | de, pour, des
a-desc | for | Il faut une nouvelle machine [à] laver. | We need a new washing machine. | de, pour, en
a-desc | for | J’ai acheté des tasses [à] café. | I bought some coffee cups. | de, du, pour
a-desc | with | Je voudrais un gâteau [à+] {le chocolat|la vanille|les fraises|le citron}. | I’d like a {chocolate|vanilla|strawberry|lemon} cake.
a-desc | with | C’est la fille [à+] les cheveux longs. | She’s the girl with long hair.
a-desc | with | Une glace [à+] {la vanille|la fraise|le café}, s’il vous plaît. | A {vanilla|strawberry|coffee} ice cream, please.
# ---------------- à: indirect objects
a-obj | to | J’ai offert des fleurs [à] ma mère. | I gave my mother flowers. | pour, de, chez
a-obj | to | Tu ressembles [à] ton père. | You look like your father. | de, comme, avec
a-obj | to the | Il téléphone [à+] {le médecin|la pharmacie|le garage}. | He’s calling {the doctor|the chemist’s|the garage}.
a-obj | to | Réponds [à] ta sœur ! | Answer your sister! | de, pour, avec
a-obj | to | Elle écrit une lettre [à] son grand-père. | She’s writing a letter to her grandfather. | pour, de, chez
a-obj | to | Je prête mon vélo [à] {Marc|mon voisin|ma cousine}. | I’m lending my bike to {Marc|my neighbour|my cousin}. | pour, de, avec
# ---------------- de: where from
de-from | from | Je viens [FROM] {V}. | I’m from {V}.
de-from | from | Ce vin vient [FROM] {C}. | This wine comes from {C}.
de-from | from | Elle arrive [FROM] {C} ce soir. | She arrives from {C} tonight.
de-from | from the | Elle rentre [de+] {le travail|l'école|la piscine|le marché} à six heures. | She gets home from {work|school|the pool|the market} at six.
de-from | from the | Je sors [de+] {le magasin|la banque|le cinéma|l'hôpital}. | I’m coming out of {the shop|the bank|the cinema|the hospital}.
# ---------------- de: contractions
de-contr | of the | C’est la fin [de+] {le film|la journée|les vacances|l'année}. | It’s the end of {the film|the day|the holidays|the year}.
de-contr | about the | Il parle souvent [de+] {les enfants|le voyage|la guerre|l'école}. | He often talks about {the children|the trip|the war|school}.
de-contr | of the | Voici la clé [de+] {la chambre|le garage|l'appartement|la voiture}. | Here’s the key to {the room|the garage|the flat|the car}.
de-contr | of the | La porte [de+] {la maison|le salon|la cuisine|l'église} est ouverte. | The {house|living room|kitchen|church} door is open.
# ---------------- de: belonging and relations
de-poss | ’s | C’est le vélo [de] {ma sœur|Paul|mon frère|Julie}. | It’s {my sister’s|Paul’s|my brother’s|Julie’s} bike. | à, pour, du
de-poss | of the | La cuisine [de+] l'appartement est petite. | The flat’s kitchen is small.
de-poss | ’s | Voici la voiture [de+] {les voisins|le directeur|la professeure}. | Here’s {the neighbours’|the director’s|the teacher’s} car.
de-poss | of | J’ai un cours [de] {piano|français|danse|maths} le mardi. | I have a {piano|French|dance|maths} lesson on Tuesdays. | à, en, du
de-poss | of | Je voudrais un jus [d'] {orange|ananas|abricot}. | I’d like {an orange|a pineapple|an apricot} juice. | à l', de l', en
de-poss | of | Où est la salle [de] bains ? | Where’s the bathroom? | à, des, du
de-poss | of | Elle est professeure [de] {français|musique|sport}. | She’s a {French|music|PE} teacher. | en, à, du
# ---------------- de: quantities
de-qty | of | Il y a beaucoup [de] {monde|voitures|bruit|touristes}. | There {are a lot of people|are a lot of cars|is a lot of noise|are a lot of tourists}. | des, du, en
de-qty | of | Achète un kilo [de] {tomates|pommes|carottes}, s’il te plaît. | Buy a kilo of {tomatoes|apples|carrots}, please. | des, du, en
de-qty | of | Je voudrais une bouteille [d'] eau. | I’d like a bottle of water. | de l', à l', en
de-qty | of | Tu veux une tasse [de] {thé|café|chocolat} ? | Would you like a cup of {tea|coffee|hot chocolate}? | du, à, au
de-qty | of | Nous n’avons plus [de] {pain|lait|beurre}. | We have no more {bread|milk|butter}. | du, le, des
de-qty | of | Je n’ai pas [de] {voiture|chien|frère}. | I don’t have a {car|dog|brother}. | une, un, du
de-qty | of | Il a trop [de] travail. | He has too much work. | du, des, le
de-qty | of | Ajoute un peu [de] sel. | Add a little salt. | du, le, des
de-qty | of | Combien [d'] {enfants|amis|élèves} avez-vous ? | How many {children|friends|pupils} do you have? | des, les, à
# ---------------- de: from … to, cause, manner
de-other | from | Le magasin est ouvert [de+] le lundi au samedi. | The shop is open Monday to Saturday.
de-other | from | Je travaille [de] neuf heures à dix-sept heures. | I work from nine to five. | à, en, depuis
de-other | from | Le train va [de] Paris à Lyon. | The train goes from Paris to Lyon. | à, en, du
de-other | of | Je meurs [de] faim ! | I’m starving! | à, par, en
de-other | with | Il tremble [de] peur. | He’s shaking with fear. | à, par, avec
de-other | in | Elle parle [d'] une voix douce. | She speaks in a soft voice. | avec, en, à
# ---------------- en: countries
en-country | in, to | Ils passent l’été [IN] {C}. | They’re spending the summer in {C}.
en-country | in, to | Mon frère habite [IN] {C}. | My brother lives in {C}.
en-country | in, to | Nous partons [IN] {C} en juillet. | We’re leaving for {C} in July.
en-country | in, to | J’ai des amis [IN] {C}. | I have friends in {C}.
en-country | in, to | Elle a fait ses études [IN] {C}. | She studied in {C}.
en-country | in | J’aimerais voyager [en] {Europe|Afrique|Asie|Amérique du Sud}. | I’d like to travel in {Europe|Africa|Asia|South America}. | au, à, aux
en-country | in | Ils ont une maison [en] {Bretagne|Provence|Normandie}. | They have a house in {Brittany|Provence|Normandy}. | à, au, dans
# ---------------- en: months, years, seasons
en-time | in | Je suis né [en] {avril|mai|juin|octobre}. | I was born in {April|May|June|October}. | à, au, dans
en-time | in | [En] {été|hiver|automne}, il fait {chaud|froid|frais}. | In {summer|winter|autumn}, it’s {hot|cold|cool}. | Au, Dans, À
en-time | in | Ils se sont mariés [en] {2010|2015|2020}. | They got married in {2010|2015|2020}. | à, dans, au
en-time | in | Le festival a lieu [en] {juillet|août|septembre}. | The festival takes place in {July|August|September}. | à, au, dans
en-time | in | Nous partons en vacances [en] {août|février|été}. | We’re going on holiday in {August|February|summer}. | à, au, dans
en-time | in | [Au] printemps, il pleut souvent. | It often rains in spring. | En, Dans, À
# ---------------- en: vehicles
en-trans | by | Nous allons à Marseille [en] {train|voiture|avion|bus}. | We’re going to Marseille by {train|car|plane|bus}. | à, par, dans
en-trans | by | Elle va au bureau [en] {métro|bus|taxi}. | She goes to the office by {metro|bus|taxi}. | à, par, dans
en-trans | by | On traverse la Manche [en] bateau. | We’re crossing the Channel by boat. | à, par, sur
en-trans | on, by | Il vient à l’école [à] {pied|vélo}. | He comes to school {on foot|by bike}. | en, par, avec
# ---------------- en: languages, subjects, materials
en-lang | in | Ce livre est écrit [en] {espagnol|anglais|allemand|italien}. | This book is written in {Spanish|English|German|Italian}. | à, au, dans
en-lang | in | Dis-le [en] français ! | Say it in French! | à, au, avec
en-lang | at | Mon fils est très bon [en] {maths|histoire|anglais}. | My son is very good at {maths|history|English}. | à, au, dans
en-lang | made of | J’ai acheté une veste [en] {cuir|laine|coton}. | I bought a {leather|wool|cotton} jacket. | de la, à, au
en-lang | made of | C’est une table [en] {bois|verre|métal}. | It’s a {wooden|glass|metal} table. | à, au, du
en-lang | made of | Elle porte une bague [en] or. | She’s wearing a gold ring. | à, d', de l'
# ---------------- en: how long it takes / in … from now
en-dur | in (it took) | Elle a fini l’exercice [en] {dix minutes|une heure|deux jours}. | She finished the exercise in {ten minutes|an hour|two days}. | dans, pendant, depuis
en-dur | in (it took) | J’ai lu ce livre [en] {une semaine|deux jours|une nuit}. | I read this book in {a week|two days|one night}. | dans, pendant, depuis
en-dur | in (from now) | Le train part [dans] {dix minutes|une heure|cinq minutes}. | The train leaves in {ten minutes|an hour|five minutes}. | en, pendant, depuis
en-dur | in (from now) | Je reviens [dans] {deux heures|une semaine|un mois}. | I’ll be back in {two hours|a week|a month}. | en, pendant, depuis
en-dur | in (from now) | Le film commence [dans] un quart d’heure. | The film starts in a quarter of an hour. | en, pendant, depuis
# ---------------- en: states and set phrases
en-state | – | Désolé, je suis [en] retard ! | Sorry, I’m late! | à, au, dans
en-state | on | Ils sont [en] vacances en Grèce. | They’re on holiday in Greece. | à, au, dans
en-state | – | Mon père est [en] colère. | My father is angry. | à, au, dans
en-state | – | Je suis [en] train de manger. | I’m eating right now. | à, au, dans
en-state | in | Tu vas sortir [en] pyjama ? | Are you going out in your pyjamas? | à, au, dans
en-state | – | Elle est [en] bonne santé. | She’s in good health. | à, de, dans
# ---------------- place: dans
dans | in | Les clés sont [dans] {mon sac|la boîte|le tiroir|ma poche}. | The keys are in {my bag|the box|the drawer|my pocket}. | sur, en, à
dans | in | Il y a un chat [dans] le jardin. | There’s a cat in the garden. | en, sur, au
dans | in | Ma sœur est [dans] {la cuisine|sa chambre|le salon}. | My sister is in {the kitchen|her room|the living room}. | en, à, sur
dans | in | J’ai lu ça [dans] le journal. | I read that in the newspaper. | sur, en, à
dans | in | Mets le lait [dans] le frigo. | Put the milk in the fridge. | sur, en, au
# ---------------- place: sur, sous
sur-sous | on | Ton téléphone est [sur] {le canapé|la table|le lit|le bureau}. | Your phone is on {the sofa|the table|the bed|the desk}. | sous, dans, en
sur-sous | under | Le chien dort [sous] {la table|le lit|l'arbre}. | The dog is sleeping under {the table|the bed|the tree}. | sur, dans, en
sur-sous | on | Il y a une photo [sur] le mur. | There’s a photo on the wall. | sous, dans, à
sur-sous | under | Nous marchons [sous] la pluie. | We’re walking in the rain. | dans, sur, à
sur-sous | about | J’ai vu un film [sur] {la guerre|Paris|les animaux}. | I saw a film about {the war|Paris|animals}. | de, à, sous
sur-sous | under | Les chaussures sont [sous] le lit. | The shoes are under the bed. | sur, dans, en
# ---------------- place: devant, derrière
devant | in front of | Je t’attends [devant] {le cinéma|la gare|l'école}. | I’ll wait for you in front of {the cinema|the station|the school}. | derrière, avant, après
devant | behind | Le jardin est [derrière] la maison. | The garden is behind the house. | devant, après, avant
devant | behind | Il se cache [derrière] la porte. | He’s hiding behind the door. | devant, sous, après
devant | in front of | Il y a un arbre [devant] la fenêtre. | There’s a tree in front of the window. | derrière, avant, sur
# ---------------- place: entre
entre | between | La pharmacie est [entre] la boulangerie et la banque. | The chemist’s is between the bakery and the bank. | parmi, dans, avec
entre | between | Appelle-moi [entre] midi et deux heures. | Call me between twelve and two. | de, vers, pendant
entre | between | Le chat est assis [entre] les deux chaises. | The cat is sitting between the two chairs. | sous, dans, avec
# ---------------- place: chez
chez | at someone’s | Je vais [chez] {le dentiste|le coiffeur|le médecin} demain. | I’m going to {the dentist’s|the hairdresser’s|the doctor’s} tomorrow. | au, à, dans
chez | at someone’s | On dîne [chez] {moi|toi|Paul} ce soir ? | Shall we have dinner at {my place|your place|Paul’s} tonight? | à, avec, dans
chez | at someone’s | Les enfants sont [chez] leurs grands-parents. | The children are at their grandparents’. | à, avec, dans
# ---------------- place: contre, vers
contre-vers | against | Le vélo est [contre] le mur. | The bike is against the wall. | sur, vers, à
contre-vers | against | Nous jouons [contre] une bonne équipe. | We’re playing against a good team. | avec, vers, pour
contre-vers | towards | Elle marche [vers] {la plage|la gare|la sortie}. | She’s walking towards {the beach|the station|the exit}. | contre, jusqu’à, à
contre-vers | around | J’arrive [vers] {sept heures|midi|huit heures}. | I’ll get there around {seven|noon|eight}. | à, contre, en
# ---------------- time: avant, après
avant-apres | before | Rentre [avant] minuit ! | Be home before midnight! | après, devant, pendant
avant-apres | after | On se voit [après] le travail ? | Shall we meet after work? | avant, derrière, pendant
avant-apres | before | Lave-toi les mains [avant de] manger. | Wash your hands before eating. | avant, après, pour
avant-apres | after | Je fais mes devoirs [après] le dîner. | I do my homework after dinner. | avant, derrière, depuis
avant-apres | before | Il faut réserver [avant] vendredi. | You have to book before Friday. | devant, après, depuis
# ---------------- time: pendant
pendant | during | Ne parle pas [pendant] le concert. | Don’t talk during the concert. | depuis, pour, avant
pendant | for | Il a vécu à Rome [pendant] trois ans. | He lived in Rome for three years. | depuis, pour, dans
pendant | during | Nous sommes allés à la mer [pendant] les vacances. | We went to the seaside during the holidays. | depuis, dans, avant
pendant | for | J’ai dormi [pendant] dix heures. | I slept for ten hours. | depuis, dans, pour
# ---------------- time: depuis
depuis | for | J’apprends le français [depuis] {six mois|deux ans|longtemps}. | I’ve been learning French for {six months|two years|a long time}. | pendant, pour, dans
depuis | since | Il pleut [depuis] ce matin. | It’s been raining since this morning. | pendant, dès, à
depuis | since | Nous habitons ici [depuis] 2020. | We’ve lived here since 2020. | pendant, en, dans
depuis | for | Je t’attends [depuis] une heure ! | I’ve been waiting for you for an hour! | pendant, pour, dans
# ---------------- time: jusqu'à
jusque | until | Le magasin est ouvert [jusqu'à] {vingt heures|minuit|dix-neuf heures}. | The shop is open until {8 p.m.|midnight|7 p.m.}. | vers, à, depuis
jusque | as far as | Je t’accompagne [jusqu'à+] {le métro|la gare|la porte}. | I’ll walk you to {the metro|the station|the door}.
jusque | until | Elle travaille [jusqu'à+] le soir. | She works until the evening.
jusque | until | On reste [jusqu'à] demain. | We’re staying until tomorrow. | à, pour, vers
# ---------------- others: avec, sans
avec-sans | without | Je voudrais un thé [sans] sucre. | I’d like a tea without sugar. | avec, sauf, de
avec-sans | with | Tu viens [avec] nous ? | Are you coming with us? | sans, pour, chez
avec-sans | with | Je prends mon café [avec] du lait. | I take my coffee with milk. | sans, de, au
avec-sans | without | Il est parti [sans] dire au revoir. | He left without saying goodbye. | pour, avant, sauf
avec-sans | with | Elle habite [avec] {ses parents|une amie|son frère}. | She lives with {her parents|a friend|her brother}. | chez, sans, pour
# ---------------- others: pour
pour | for | Ces fleurs sont [pour] vous. | These flowers are for you. | à, par, avec
pour | to, in order to | Elle étudie [pour] réussir son examen. | She’s studying to pass her exam. | à, de, par
pour | for | Je pars [pour] une semaine. | I’m going away for a week. | pendant, depuis, dans
pour | for | C’est le train [pour] Lyon ? | Is this the train for Lyon? | à, vers, de
pour | to, in order to | Je travaille [pour] gagner de l’argent. | I work to earn money. | à, de, par
# ---------------- others: par
par | per, a | Je vais à la piscine trois fois [par] semaine. | I go to the pool three times a week. | pour, à, en
par | through | Le chat est entré [par] la fenêtre. | The cat came in through the window. | dans, de, sur
par | by | Ce livre a été écrit [par] Victor Hugo. | This book was written by Victor Hugo. | de, avec, pour
par | for | J’aime les fruits, [par] exemple les pommes. | I like fruit, for example apples. | pour, en, à
par | on | Les enfants sont assis [par] terre. | The children are sitting on the ground. | sur, à, en
# ---------------- others: sauf
sauf | except | Le musée est ouvert tous les jours [sauf] le mardi. | The museum is open every day except Tuesday. | sans, avec, pour
sauf | except | Tout le monde est venu [sauf] Paul. | Everyone came except Paul. | sans, avec, pour
# ---------------- others: voici
voici | here is | [Voici] ma maison. | Here’s my house. | Voilà, Ici, C’est
voici | there is | Ah, te [voilà] ! | Ah, there you are! | voici, ici, là
voici | here is | [Voici] mon frère, Thomas. | This is my brother, Thomas. | Ici, C’est, Voilà
# ---------------- compound: edges, ends, middles
comp-place | at the edge of the | Ils ont une maison [au bord de+] {la mer|le lac|la rivière}. | They have a house by {the sea|the lake|the river}.
comp-place | at the end of the | La boulangerie est [au bout de+] la rue. | The bakery is at the end of the street.
comp-place | at the bottom of the | Mes clés sont [au fond de+] {le sac|la boîte|le tiroir}. | My keys are at the bottom of {the bag|the box|the drawer}.
comp-place | at the back of the | La salle de bains est [au fond de+] le couloir. | The bathroom is at the end of the corridor.
comp-place | in the middle of the | Il y a une fontaine [au milieu de+] la place. | There’s a fountain in the middle of the square.
comp-place | in the middle of the | Il s’est réveillé [au milieu de+] la nuit. | He woke up in the middle of the night.
comp-place | after | [Au bout de] deux heures, il est parti. | After two hours, he left. | Pendant, Dans, Depuis
# ---------------- compound: above, below
comp-above | above the | L’avion vole [au-dessus de+] les nuages. | The plane is flying above the clouds.
comp-above | above the | La lampe est [au-dessus de+] la table. | The lamp is above the table.
comp-above | below | Il fait cinq degrés [au-dessous de] zéro. | It’s five degrees below zero. | au-dessus de, sous, sur
comp-above | below the | Le parking est [au-dessous de+] le magasin. | The car park is below the shop.
# ---------------- compound: near, far, next to, opposite
comp-near | near the | J’habite [près de+] {la gare|le parc|l'école}. | I live near {the station|the park|the school}.
comp-near | opposite the | La poste est [en face de+] {la mairie|le cinéma|l'église}. | The post office is opposite {the town hall|the cinema|the church}.
comp-near | next to the | Il y a un café [à côté de+] {la banque|le musée|l'hôtel}. | There’s a café next to {the bank|the museum|the hotel}.
comp-near | far from the | Notre maison est [loin de+] le centre. | Our house is far from the centre.
# ---------------- compound: à cause de
comp-cause | because of the | Le match est annulé [à cause de+] {la neige|la pluie|le vent}. | The match is cancelled because of {the snow|the rain|the wind}.
comp-cause | because of the | Je n’ai pas dormi [à cause de+] le bruit. | I didn’t sleep because of the noise.
comp-cause | because of the | Nous sommes en retard [à cause de+] les embouteillages. | We’re late because of the traffic jams.
# ---------------- verbs + à
v-a | – | Il commence [à] pleuvoir. | It’s starting to rain. | de, -, pour
v-a | – | J’apprends [à] {conduire|nager|jouer du piano}. | I’m learning to {drive|swim|play the piano}. | de, -, pour
v-a | – | Tu m’aides [à] porter ça ? | Will you help me carry this? | de, -, pour
v-a | – | Elle a réussi [à] ouvrir la porte. | She managed to open the door. | de, -, pour
v-a | – | Il continue [à] travailler. | He keeps on working. | de, -, pour
v-a | – | Je n’arrive pas [à] dormir. | I can’t get to sleep. | de, -, pour
v-a | – | Ils nous ont invités [à] dîner. | They invited us to dinner. | de, -, pour
v-a | – | Je me suis habitué [à] me lever tôt. | I’ve got used to getting up early. | de, -, pour
# ---------------- verbs + de
v-de | – | J’ai oublié [de] fermer la porte. | I forgot to close the door. | à, -, pour
v-de | – | Elle a décidé [d'] apprendre le japonais. | She decided to learn Japanese. | à, -, pour
v-de | – | Il m’a demandé [de] l’attendre. | He asked me to wait for him. | à, -, pour
v-de | – | Essaie [de] dormir un peu. | Try to sleep a little. | à, -, pour
v-de | – | Nous avons arrêté [de] fumer. | We’ve stopped smoking. | à, -, pour
v-de | – | J’ai besoin [de] {parler avec toi|me reposer|réfléchir}. | I need to {talk to you|rest|think}. | à, -, pour
v-de | – | Tu as envie [de] sortir ce soir ? | Do you feel like going out tonight? | à, -, pour
v-de | – | Je viens [de] manger. | I’ve just eaten. | à, -, pour
v-de | – | Il refuse [de] répondre. | He refuses to answer. | à, -, pour
v-de | – | Elle a peur [de] tomber. | She’s afraid of falling. | à, -, pour
# ---------------- verbs + nothing
v-none | – | J’aime [-] lire le soir. | I like reading in the evening. | à, de, pour
v-none | – | Nous voulons [-] partir tôt. | We want to leave early. | à, de, pour
v-none | – | Je vais [-] manger au restaurant. | I’m going to eat at the restaurant. | à, de, pour
v-none | – | Tu peux [-] m’aider ? | Can you help me? | à, de, pour
v-none | – | Elle préfère [-] rester à la maison. | She prefers to stay at home. | à, de, pour
v-none | – | Il doit [-] travailler demain. | He has to work tomorrow. | à, de, pour
v-none | – | J’espère [-] te voir bientôt. | I hope to see you soon. | à, de, pour
v-none | – | Je déteste [-] attendre. | I hate waiting. | à, de, pour
# ---------------- verbs + à / de before a noun
v-noun | – | Il joue [de+] {la guitare|le piano|le violon}. | He plays {the guitar|the piano|the violin}.
v-noun | – | Il joue [à+] {le tennis|le foot|les cartes}. | He plays {tennis|football|cards}.
v-noun | – | On parle [de+] toi ! | We’re talking about you!
v-noun | – | Qu’est-ce que tu penses [de] ce film ? | What do you think of this film? | à, sur, -
v-noun | – | Je pense souvent [à] mes grands-parents. | I often think about my grandparents. | de, sur, -
v-noun | – | Je cherche [-] mes lunettes. | I’m looking for my glasses. | pour, à, de
v-noun | – | Nous attendons [-] le bus. | We’re waiting for the bus. | pour, à, de
v-noun | – | J’écoute [-] la radio. | I’m listening to the radio. | à, de, pour
v-noun | – | Elle s’occupe [de+] les enfants. | She looks after the children.
v-noun | – | Tu te souviens [de] moi ? | Do you remember me? | à, -, pour
# ---------------- adjectives + de
adj-de | – | Je suis content [de] te voir. | I’m happy to see you. | à, -, pour
adj-de | – | Elle est fière [de] son fils. | She’s proud of her son. | à, pour, avec
adj-de | – | La boîte est pleine [de] photos. | The box is full of photos. | à, des, avec
adj-de | – | Tu es sûr [de] toi ? | Are you sure of yourself? | à, pour, -
adj-de | – | Il est capable [de] gagner. | He’s capable of winning. | à, -, pour
adj-de | – | Je suis désolé [d'] être en retard. | I’m sorry I’m late. | à, pour, -
adj-de | – | Nous sommes ravis [de] vous rencontrer. | We’re delighted to meet you. | à, pour, -
adj-de | – | Je suis fatigué [de] marcher. | I’m tired of walking. | à, pour, -
# ---------------- adjectives + à
adj-a | – | Tu es prêt [à] partir ? | Are you ready to leave? | de, pour, -
adj-a | – | Il est toujours le premier [à] arriver. | He’s always the first to arrive. | de, pour, -
adj-a | – | Elle est la seule [à] comprendre. | She’s the only one who understands. | de, pour, -
adj-a | – | Il est le dernier [à] partir. | He’s the last to leave. | de, pour, -
# ---------------- facile à or facile de?
adj-facile | – | Ce plat est facile [à] préparer. | This dish is easy to make. | de, pour, -
adj-facile | – | Il est impossible [de] dormir avec ce bruit. | It’s impossible to sleep with this noise. | à, pour, -
adj-facile | – | C’est bon [à] savoir ! | That’s good to know! | de, pour, -
adj-facile | – | Cette question est difficile [à] comprendre. | This question is hard to understand. | de, pour, -
adj-facile | – | Il est difficile [de] comprendre cette question. | It’s hard to understand this question. | à, pour, -
adj-facile | – | Ce livre est facile [à] lire. | This book is easy to read. | de, pour, -
adj-facile | – | Il est important [de] bien dormir. | It’s important to sleep well. | à, pour, -
`,
};
