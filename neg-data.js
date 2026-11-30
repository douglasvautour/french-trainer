/* Apprenons le français ! — Negation module data. Written for this app (MIT licence).
   W (words):  word | English | group | CEFR level | often confused with
   B (blanks): group | word | tags | hint | French with [answer] ([a/b] accepts either) | English | wrong answers
     tags: pres, pc or fut (the tense), fam (familiar: ne left out)
     hint: "tag:text" parts separated by " ; " (neg = negative word, verb, pron = pronoun, inf = infinitive)
   J (Make it Negative): word | group | tags | negative word|English(|say) | sentence | answer in pieces (+) |
     extra pieces (+) | English | other accepted answers (/) */
window.NEG_DATA = {
W: `
ne | not (with pas) | pas | A1 | n', non, pas
pas | not | pas | A1 | non, ne, aucun
de | any (after a negative) | pas | A1 | du, des, un
jamais | never | others | A2 | toujours, plus, pas encore
plus | no longer, no more | others | A2 | encore, jamais, non plus
pas encore | not yet | others | A2 | déjà, plus, jamais
rien | nothing | others | A2 | personne, quelque chose, aucun
personne | nobody | others | A2 | rien, quelqu'un, aucun
que | only (ne … que) | more | B1 | pas, seulement, plus
aucun | not a single, no | more | B1 | pas un, personne, nul
nulle part | nowhere | more | B1 | partout, aucune part
ni | neither … nor | more | B1 | ou, et, pas
pas du tout | not at all | short | A2 | rien du tout, pas tout
moi non plus | me neither | short | A2 | moi aussi, pas moi
pas moi | not me | short | A2 | moi non plus, moi si
`,
B: `
# ---------------- basic negation
pas | ne | pres | neg:not | Je [ne] parle pas espagnol. | I don’t speak Spanish. | n', non, pas
pas | ne | pres | neg:not | Il [n']aime pas le café. | He doesn’t like coffee. | ne, non, pas
pas | ne | pres | neg:not | Elle [n']habite pas ici. | She doesn’t live here. | ne, non, pas
pas | ne | pres | neg:not | [Ne] touche pas ! | Don’t touch! | N', Non, Pas
pas | pas | pres | neg:not | Nous ne regardons [pas] la télé. | We don’t watch TV. | non, ne, aucun
pas | pas | pres | neg:not | Tu ne comprends [pas] ? | Don’t you understand? | non, ne, aucun
pas | pas | pc | neg:not | Nous ne sommes [pas] allés à la plage. | We didn’t go to the beach. | non, ne, aucun
pas | pas | fut | neg:not | Il ne viendra [pas] demain. | He won’t come tomorrow. | non, ne, aucun
pas | pas | fut | neg:not | Nous n'allons [pas] partir. | We aren’t going to leave. | non, ne, aucun
pas | de | pres | neg:not | Je n'ai pas [de] voiture. | I don’t have a car. | une, la, des
pas | de | pres | neg:not | Il ne boit pas [de] café. | He doesn’t drink coffee. | du, le, des
pas | de | pres | neg:not | Elle n'a pas [d']amis. | She doesn’t have any friends. | des, de, les
pas | de | pres | neg:not | Il n'y a pas [de] pain. | There’s no bread. | du, le, un
pas | de | pres | neg:not | Nous ne mangeons pas [de] viande. | We don’t eat meat. | la, de la, une
pas | de | pres | neg:not | Je n'aime pas [le] café. | I don’t like coffee. | de, du, un
pas | de | pres | neg:not | Ce n'est pas [un] chat. | It isn’t a cat. | de, d', le
pas | de | pc | neg:not | Je n'ai pas acheté [de] pain. | I didn’t buy any bread. | du, le, un
pas | pas | pres fam | neg:not | Je sais [pas]. | I don’t know. | ne, non, aucun
pas | pas | pres fam | neg:not | C'est [pas] grave. | It doesn’t matter. | ne, non, aucun
# ---------------- other negative words
others | jamais | pres | neg:never | Je ne bois [jamais] de café. | I never drink coffee. | toujours, souvent, pas jamais
others | jamais | pres | neg:never | Nous n'allons [jamais] au cinéma. | We never go to the cinema. | toujours, souvent, pas jamais
others | jamais | pc | neg:never | Elle n'est [jamais] venue ici. | She has never come here. | toujours, déjà, pas jamais
others | plus | pres | neg:no longer | Il ne fume [plus]. | He doesn’t smoke any more. | encore, non plus, pas plus
others | plus | pres | neg:no longer | Je n'habite [plus] à Lyon. | I don’t live in Lyon any more. | encore, non plus, déjà
others | plus | pres | neg:no more | Il n'y a [plus] de lait. | There’s no more milk. | encore, non plus, pas plus
others | plus | fut | neg:no longer | Je ne fumerai [plus]. | I won’t smoke any more. | encore, non plus, déjà
others | pas encore | pc | neg:not yet | Le film n'a [pas encore] commencé. | The film hasn’t started yet. | déjà, encore pas, pas déjà
others | pas encore | pc | neg:not yet | Je n'ai [pas encore] fini. | I haven’t finished yet. | déjà, encore pas, pas déjà
others | rien | pres | neg:nothing | Je ne vois [rien]. | I can’t see anything. | quelque chose, aucun, pas rien
others | rien | pres | neg:nothing | Il ne dit [rien]. | He isn’t saying anything. | quelque chose, aucun, pas rien
others | rien | pc | neg:nothing | Je n'ai [rien] mangé. | I didn’t eat anything. | quelque chose, aucun, pas rien
others | rien | pres | neg:nothing | [Rien] ne marche. | Nothing works. | Quelque chose, Aucun, Pas rien
others | personne | pres | neg:nobody | Je ne connais [personne] ici. | I don’t know anybody here. | quelqu'un, aucun, pas personne
others | personne | pres | neg:nobody | [Personne] ne répond. | Nobody is answering. | Quelqu'un, Aucun, Pas personne
others | personne | pc | neg:nobody | [Personne] n'est venu. | Nobody came. | Quelqu'un, Aucun, Pas personne
others | jamais | pc fam | neg:never | J'ai [jamais] vu ça. | I’ve never seen that. | toujours, déjà, pas jamais
others | rien | pres fam | neg:nothing | Y a [rien] à manger. | There’s nothing to eat. | quelque chose, aucun, pas rien
# ---------------- less common negatives
more | que | pres | neg:only | Je n'ai [qu']un frère. | I only have one brother. | que, pas, seulement
more | que | pres | neg:only | Il ne parle [que] français. | He only speaks French. | pas de, seulement, qu'
more | que | pres | neg:only | Je ne travaille [que] le lundi. | I only work on Mondays. | pas, seulement, qu'
more | que | pres | neg:only | Il ne boit [que] de l'eau. | He only drinks water. | pas, seulement, qu'
more | aucun | pres | neg:no, not a single | Je n'ai [aucune] idée. | I have no idea. | aucun, aucunes, pas une
more | aucun | pres | neg:no, not a single | Il n'y a [aucun] problème. | There’s no problem. | aucune, aucuns, pas de un
more | aucun | pc | neg:not a single | [Aucun] élève n'est venu. | Not a single pupil came. | Aucune, Aucuns, Personne
more | nulle part | pres | neg:nowhere | Je ne trouve mes clés [nulle part]. | I can’t find my keys anywhere. | partout, aucune part, pas nulle part
more | ni | pres | neg:neither … nor | Je ne bois [ni] thé ni café. | I drink neither tea nor coffee. | pas, ou, et
more | ni | pres | neg:nor | Il n'a ni frère [ni] sœur. | He has neither a brother nor a sister. | et, ou, pas
# ---------------- word order
order | pas | pc | neg:not ; verb:manger | Je [n'ai pas mangé]. | I didn’t eat. | n'ai mangé pas, ne pas ai mangé, ai pas mangé
order | personne | pc | neg:nobody ; verb:voir | Je [n'ai vu personne] à la fête. | I didn’t see anybody at the party. | n'ai personne vu, ai vu personne, n'ai pas vu personne
order | rien | pc | neg:nothing ; verb:voir | Je [n'ai rien vu]. | I didn’t see anything. | n'ai vu rien, ai rien vu, n'ai pas vu rien
order | jamais | pc | neg:never ; verb:voir | Je [n'ai jamais vu] ce film. | I’ve never seen this film. | n'ai vu jamais, ne jamais ai vu, ai jamais vu
order | pas | pres | neg:not ; pron:le | Je [ne le vois pas]. | I don’t see him. | le ne vois pas, ne vois pas le, ne le pas vois
order | pas | pc | neg:not ; pron:l' | Je [ne l'ai pas vu]. | I didn’t see him. | n'ai pas le vu, ne l'ai vu pas, l'ai ne pas vu
order | pas | pres | neg:not ; verb:se lever | Je [ne me lève pas] tôt. | I don’t get up early. | me ne lève pas, ne lève pas me, ne me pas lève
order | pas | pc | neg:not ; verb:se réveiller | Elle [ne s'est pas réveillée]. | She didn’t wake up. | s'est ne pas réveillée, ne s'est réveillée pas, n'est pas se réveillée
order | pas | pres | neg:not ; pron:y | Il [n'y va pas]. | He isn’t going there. | ne va pas y, y ne va pas, ne y va pas
order | pas | pres | neg:not ; inf:sortir | Je préfère [ne pas sortir]. | I’d rather not go out. | ne sortir pas, pas ne sortir, ne pas de sortir
order | pas | pres | neg:not ; inf:fumer | Prière de [ne pas fumer]. | Please do not smoke. | ne fumer pas, pas ne fumer, ne fumer
order | rien | pres | neg:nothing ; inf:oublier | Il essaie de [ne rien oublier]. | He tries not to forget anything. | n'oublier rien, ne oublier rien, rien ne oublier
order | plus | pres | neg:no longer ; inf:fumer | J'ai décidé de [ne plus fumer]. | I’ve decided to stop smoking. | ne fumer plus, plus ne fumer, ne pas plus fumer
order | pas | pres | neg:not ; verb:vouloir | Je [ne veux pas] partir. | I don’t want to leave. | ne veux partir pas, ne pas veux, veux ne pas
# ---------------- short answers
short | personne | - | neg:nobody | Qui est là ? — [Personne]. | Who’s there? — Nobody. | Rien, Jamais, Aucun
short | rien | - | neg:nothing | Qu'est-ce que tu fais ? — [Rien]. | What are you doing? — Nothing. | Personne, Jamais, Aucun
short | jamais | - | neg:never | Tu fumes ? — [Jamais] ! | Do you smoke? — Never! | Rien, Personne, Pas encore
short | pas du tout | - | neg:not at all | Tu es fatigué ? — [Pas du tout]. | Are you tired? — Not at all. | Pas de tout, Pas tout, Du tout pas
short | pas encore | - | neg:not yet | Tu as fini ? — [Pas encore]. | Have you finished? — Not yet. | Encore pas, Pas déjà, Plus
short | moi non plus | - | neg:me neither | Je ne fume pas. — [Moi non plus]. | I don’t smoke. — Me neither. | Moi aussi, Moi pas plus, Non moi
short | moi non plus | - | neg:me neither | Je ne comprends rien. — [Moi non plus] ! | I don’t understand anything. — Me neither! | Moi aussi, Moi si, Pas moi
short | pas moi | - | neg:not me | J'ai faim. — [Pas moi]. | I’m hungry. — Not me. | Moi non plus, Moi pas, Non moi
`,
J: `
pas | pas | pres | ne … pas|not | J'ai une voiture. | Je + n'ai + pas + de voiture. | une voiture. + ne ai + J'ai + pas une | I don’t have a car.
pas | pas | pres | ne … pas|not | Il aime le café. | Il + n'aime + pas + le café. | de café. + ne aime + aime + du café. | He doesn’t like coffee.
pas | pas | pres | ne … pas|not | Elle parle anglais. | Elle + ne parle + pas + anglais. | non + parle + ne pas + n'parle | She doesn’t speak English. | Elle ne parle pas l'anglais.
pas | pas | pc | ne … pas|not | J'ai mangé. | Je + n'ai + pas + mangé. | ne ai + n'ai mangé + J'ai + non | I didn’t eat.
pas | pas | pres | ne … pas|not | Il y a du pain. | Il + n'y a + pas + de pain. | du pain. + ne y a + pas du + y a | There’s no bread.
pas | pas | pres | ne … pas|not | Elle a des amis. | Elle + n'a + pas + d'amis. | des amis. + de amis. + ne a + pas des | She doesn’t have any friends.
pas | pas | pres | ne … pas|not | C'est un chat. | Ce + n'est + pas + un chat. | de chat. + C'est + ne est + d'un chat. | It isn’t a cat.
pas | pas | pres | ne … pas|not | Je le vois. | Je + ne le vois + pas. | ne vois + le pas. + le ne vois + pas le. | I don’t see him.
jamais | others | pres | ne … jamais|never | Je bois souvent du café. | Je + ne bois + jamais + de café. | souvent + du café. + bois + jamais du | I never drink coffee.
plus | others | pres | ne … plus|no longer | Il fume encore. | Il + ne fume + plus. | encore. + fume + plus encore. + non plus. | He doesn’t smoke any more.
rien | others | pres | ne … rien|nothing | Je vois quelque chose. | Je + ne vois + rien. | quelque chose. + vois + pas rien. + rien ne | I can’t see anything.
personne | others | pres | ne … personne|nobody | Je connais quelqu'un ici. | Je + ne connais + personne + ici. | quelqu'un + connais + pas personne + personne ne | I don’t know anybody here.
personne | others | pc | ne … personne|nobody | Quelqu'un a appelé. | Personne + n'a + appelé. | a + pas + Quelqu'un + ne a | Nobody called.
rien | others | pres | ne … rien|nothing | Tout marche. | Rien + ne marche. | marche. + Tout + ne marche pas. + pas | Nothing works.
pas encore | others | pc | ne … pas encore|not yet | J'ai déjà fini. | Je + n'ai + pas encore + fini. | déjà + ai + encore pas + ne ai | I haven’t finished yet.
personne | order | pc | ne … personne|nobody | J'ai vu quelqu'un. | Je + n'ai + vu + personne. | personne vu. + quelqu'un. + ai + pas vu | I didn’t see anybody.
rien | order | pc | ne … rien|nothing | J'ai vu quelque chose. | Je + n'ai + rien + vu. | vu rien. + quelque chose. + ai + pas | I didn’t see anything.
jamais | order | pc | ne … jamais|never | Je suis déjà allé à Paris. | Je + ne suis + jamais + allé à Paris. | suis + allé jamais + ne jamais + déjà | I’ve never been to Paris.
pas | order | pres | ne … pas|not | Je préfère sortir. | Je préfère + ne pas + sortir. | ne sortir + pas. + ne + pas ne | I’d rather not go out.
pas | order | pc | ne … pas|not | Elle s'est réveillée. | Elle + ne s'est + pas + réveillée. | s'est ne + se est + réveillée pas. + n'est | She didn’t wake up.
que | more | pres | ne … que|only|say | J'ai seulement dix euros. | Je + n'ai + que + dix euros. | pas + seulement + de euros. + qu' | I only have ten euros.
que | more | pres | ne … que|only|say | Il parle seulement français. | Il + ne parle + que + français. | pas + seulement + plus + que de | He only speaks French.
aucun | more | pres | ne … aucun|no, not a single | J'ai une idée. | Je + n'ai + aucune idée. | aucun idée. + pas une idée. + une idée. + ai | I have no idea.
ni | more | pres | ne … ni … ni|neither … nor | Je bois du thé et du café. | Je + ne bois + ni thé + ni café. | du thé + et café. + pas de thé + ni du café. | I drink neither tea nor coffee.
nulle part | more | pres | ne … nulle part|nowhere | Je le trouve partout. | Je + ne le trouve + nulle part. | partout. + le ne trouve + pas nulle part. + aucune part. | I can’t find it anywhere.
`,
};
