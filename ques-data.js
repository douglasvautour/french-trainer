/* Apprenons le français ! — Questions module: the question words, the questions in three registers, and the
   answering and indirect-question sentences. Written for this app (MIT licence).

   W (words), one per line:  word | English | group | CEFR level | often confused with
   Q (questions), one per line:
     group (yn or qw) | word | said to (tu, vous or -) | English | familiar | standard | formal | answer (optional)
     Each register is one way to ask; "-" means it isn't used. [x] is the part asked in Fill in the blank, Drag and
     drop and Multiple choice. A familiar form can list another way after " / ". In the answer, [x] marks the words
     that Ask the Question asks about; an answer without [x] asks the question it answers (yes or no).
   A (answering and indirect questions), one per line:
     group (answer or indirect) | word | English hint | French with [x] | English | wrong answers */
window.QUES_DATA = {
W: `
qui | who | qw | A1 | que, quoi, qu'est-ce qui
que | what | qw | A1 | quoi, qui, quel
quoi | what | qw | A1 | que, qui, quel
qu'est-ce que | what | qw | A1 | qu'est-ce qui, qui est-ce que, est-ce que
qu'est-ce qui | what (as the subject) | qw | A2 | qu'est-ce que, qui est-ce qui, ce qui
qui est-ce qui | who (as the subject) | qw | A2 | qu'est-ce qui, qui est-ce que, qu'est-ce que
où | where | qw | A1 | quand, comment, ou
quand | when | qw | A1 | où, comment, combien
comment | how | qw | A1 | combien, pourquoi, quoi
pourquoi | why | qw | A1 | comment, quand, parce que
combien | how much | qw | A1 | comment, combien de, quand
combien de | how many | qw | A1 | combien, quel, comment
quel | which, what (+ noun) | qw | A1 | quelle, quels, quelles
lequel | which one | qw | B1 | laquelle, lesquels, quel
est-ce que | turns a sentence into a question | yn | A1 | qu'est-ce que, est-ce, qui est-ce que
oui | yes | answer | A1 | si, non
si | yes (to a negative question); if, whether | answer | A1 | oui, non
non | no | answer | A1 | si, oui
moi aussi | me too | answer | A1 | moi non plus, moi si, pas moi
moi non plus | me neither | answer | A2 | moi aussi, pas moi, moi si
pas moi | not me | answer | A2 | moi si, moi non plus, moi aussi
moi si | I do | answer | A2 | pas moi, moi aussi, moi non plus
ce que | what (indirect) | indirect | B1 | qu'est-ce que, que, quoi
ce qui | what (indirect, as the subject) | indirect | B1 | qu'est-ce qui, ce que, que
`,
Q: `
# ---------------- yes or no
yn | - | tu | Are you coming tonight? | Tu viens ce soir ? | [Est-ce que] tu viens ce soir ? | [Viens-tu] ce soir ? | Oui, je viens ce soir.
yn | - | tu | Do you speak French? | Tu parles français ? | [Est-ce que] tu parles français ? | [Parles-tu] français ? | Oui, je parle français.
yn | - | vous | Do you speak English? | Vous parlez anglais ? | [Est-ce que] vous parlez anglais ? | [Parlez-vous] anglais ? | Oui, je parle anglais.
yn | - | - | Does he speak Spanish? | Il parle espagnol ? | [Est-ce qu']il parle espagnol ? | [Parle-t-il] espagnol ? |
yn | - | - | Does she have children? | Elle a des enfants ? | [Est-ce qu']elle a des enfants ? | [A-t-elle] des enfants ? |
yn | - | tu | Are you hungry? | Tu as faim ? | [Est-ce que] tu as faim ? | [As-tu] faim ? | Oui, j'ai faim.
yn | - | vous | Do you have a free room? | Vous avez une chambre libre ? | [Est-ce que] vous avez une chambre libre ? | [Avez-vous] une chambre libre ? | Oui, nous avons une chambre libre.
yn | - | - | Shall we go? | On y va ? | [Est-ce qu']on y va ? | Y [va-t-on] ? |
yn | - | - | Is it cold outside? | Il fait froid dehors ? | [Est-ce qu']il fait froid dehors ? | [Fait-il] froid dehors ? |
yn | - | - | Does she like chocolate? | Elle aime le chocolat ? | [Est-ce qu']elle aime le chocolat ? | [Aime-t-elle] le chocolat ? |
yn | - | tu | Have you finished your homework? | Tu as fini tes devoirs ? | [Est-ce que] tu as fini tes devoirs ? | [As-tu] fini tes devoirs ? | Oui, j'ai fini mes devoirs.
yn | - | vous | Are you ready? | Vous êtes prêts ? | [Est-ce que] vous êtes prêts ? | [Êtes-vous] prêts ? | Oui, nous sommes prêts.
yn | - | - | Has he left? | Il est parti ? | [Est-ce qu']il est parti ? | [Est-il] parti ? |
yn | - | - | Is Paul coming with us? | Paul vient avec nous ? | [Est-ce que] Paul vient avec nous ? | Paul [vient-il] avec nous ? |
yn | - | - | Does your sister speak English? | Ta sœur parle anglais ? | [Est-ce que] ta sœur parle anglais ? | Ta sœur [parle-t-elle] anglais ? |
yn | - | - | Are the children asleep? | Les enfants dorment ? | [Est-ce que] les enfants dorment ? | Les enfants [dorment-ils] ? |
yn | - | - | Is the train on time? | Le train est à l'heure ? | [Est-ce que] le train est à l'heure ? | Le train [est-il] à l'heure ? |
yn | - | tu | Aren't you coming? | Tu ne viens pas ? | [Est-ce que] tu ne viens pas ? | Ne [viens-tu] pas ? |
yn | - | tu | Do you know him? | Tu le connais ? | [Est-ce que] tu le connais ? | Le [connais-tu] ? | Oui, je le connais.
yn | - | vous | Do you like cheese? | Vous aimez le fromage ? | [Est-ce que] vous aimez le fromage ? | [Aimez-vous] le fromage ? | Oui, j'aime le fromage.
yn | - | - | Is there a problem? | Il y a un problème ? | [Est-ce qu']il y a un problème ? | Y [a-t-il] un problème ? |
yn | - | tu | Do you want some coffee? | Tu veux du café ? | [Est-ce que] tu veux du café ? | [Veux-tu] du café ? | Oui, je veux du café.
yn | - | vous | Can you help me? | Vous pouvez m'aider ? | [Est-ce que] vous pouvez m'aider ? | [Pouvez-vous] m'aider ? | Oui, je peux vous aider.
yn | - | - | Is she working today? | Elle travaille aujourd'hui ? | [Est-ce qu']elle travaille aujourd'hui ? | [Travaille-t-elle] aujourd'hui ? |
yn | - | - | Do they live here? | Ils habitent ici ? | [Est-ce qu']ils habitent ici ? | [Habitent-ils] ici ? |
yn | - | tu | Did you sleep well? | Tu as bien dormi ? | [Est-ce que] tu as bien dormi ? | [As-tu] bien dormi ? | Oui, j'ai bien dormi.
yn | - | vous | Did you go to Paris? | Vous êtes allés à Paris ? | [Est-ce que] vous êtes allés à Paris ? | [Êtes-vous] allés à Paris ? | Oui, nous sommes allés à Paris.
yn | - | - | Shall we eat together? | On mange ensemble ? | [Est-ce qu']on mange ensemble ? | [Mange-t-on] ensemble ? |
yn | - | - | Is it going to rain? | Il va pleuvoir ? | [Est-ce qu']il va pleuvoir ? | [Va-t-il] pleuvoir ? |
yn | - | tu | Are you tired? | Tu es fatigué ? | [Est-ce que] tu es fatigué ? | [Es-tu] fatigué ? | Oui, je suis fatigué.
# ---------------- question words
qw | où | tu | Where do you live? | Tu habites [où] ? / Où tu habites ? | [Où] est-ce que tu habites ? | [Où] habites-tu ? | J'habite [à Lyon].
qw | où | vous | Where do you live? | Vous habitez [où] ? / Où vous habitez ? | [Où] est-ce que vous habitez ? | [Où] habitez-vous ? | J'habite [à Montréal].
qw | où | tu | Where are you going tomorrow? | Tu vas [où] demain ? / Où tu vas demain ? | [Où] est-ce que tu vas demain ? | [Où] vas-tu demain ? | Je vais [à Paris] demain.
qw | où | vous | Where are you going on holiday? | Vous partez [où] en vacances ? | [Où] est-ce que vous partez en vacances ? | [Où] partez-vous en vacances ? | Nous partons [en Italie] en vacances.
qw | où:where from | tu | Where are you from? | Tu viens [d'où] ? / D'où tu viens ? | [D'où] est-ce que tu viens ? | [D'où] viens-tu ? | Je viens [du Canada].
qw | quand | tu | When are you leaving? | Tu pars [quand] ? / Quand tu pars ? | [Quand] est-ce que tu pars ? | [Quand] pars-tu ? | Je pars [demain matin].
qw | quand | vous | When are you arriving? | Vous arrivez [quand] ? | [Quand] est-ce que vous arrivez ? | [Quand] arrivez-vous ? | J'arrive [lundi].
qw | quand | - | When does the shop open? | Le magasin ouvre [quand] ? | [Quand] est-ce que le magasin ouvre ? | [Quand] le magasin ouvre-t-il ? |
qw | comment | tu | What's your name? | Tu t'appelles [comment] ? / Comment tu t'appelles ? | [Comment] est-ce que tu t'appelles ? | [Comment] t'appelles-tu ? | Je m'appelle [Julie].
qw | comment | vous | How do you get to work? | Vous allez au travail [comment] ? | [Comment] est-ce que vous allez au travail ? | [Comment] allez-vous au travail ? | Je vais au travail [en bus].
qw | comment | - | How does it work? | Ça marche [comment] ? | [Comment] est-ce que ça marche ? | [Comment] cela marche-t-il ? |
qw | pourquoi | tu | Why are you laughing? | [Pourquoi] tu ris ? | [Pourquoi] est-ce que tu ris ? | [Pourquoi] ris-tu ? | Je ris [parce que c'est drôle].
qw | pourquoi | vous | Why are you learning French? | [Pourquoi] vous apprenez le français ? | [Pourquoi] est-ce que vous apprenez le français ? | [Pourquoi] apprenez-vous le français ? | J'apprends le français [pour travailler au Québec].
qw | pourquoi | - | Why is she angry? | [Pourquoi] elle est fâchée ? | [Pourquoi] est-ce qu'elle est fâchée ? | [Pourquoi] est-elle fâchée ? | Elle est fâchée [parce qu'elle a raté le bus].
qw | combien | - | How much does it cost? | Ça coûte [combien] ? / C'est combien ? | [Combien] est-ce que ça coûte ? | [Combien] cela coûte-t-il ? | Ça coûte [dix euros].
qw | combien de | tu | How many brothers do you have? | Tu as [combien de] frères ? | [Combien de] frères est-ce que tu as ? | [Combien de] frères as-tu ? | J'ai [deux] frères.
qw | combien de | vous | How many children do you have? | Vous avez [combien d']enfants ? | [Combien d']enfants est-ce que vous avez ? | [Combien d']enfants avez-vous ? | J'ai [trois] enfants.
qw | qui | tu | Who are you calling? | Tu appelles [qui] ? | [Qui] est-ce que tu appelles ? | [Qui] appelles-tu ? | J'appelle [ma mère].
qw | qui | vous | Who are you waiting for? | Vous attendez [qui] ? | [Qui] est-ce que vous attendez ? | [Qui] attendez-vous ? | J'attends [mon ami].
qw | qui:who (subject) | - | Who is coming tonight? | [Qui] vient ce soir ? | [Qui est-ce qui] vient ce soir ? | [Qui] vient ce soir ? | [Marie] vient ce soir.
qw | qui:who … with | tu | Who are you leaving with? | Tu pars avec [qui] ? | Avec [qui] est-ce que tu pars ? | Avec [qui] pars-tu ? | Je pars [avec Paul].
qw | que | tu | What are you doing? | Tu fais [quoi] ? | [Qu'est-ce que] tu fais ? | [Que] fais-tu ? | Je fais [mes devoirs].
qw | que | vous | What do you want to eat? | Vous voulez manger [quoi] ? | [Qu'est-ce que] vous voulez manger ? | [Que] voulez-vous manger ? | Je veux manger [une pizza].
qw | que | tu | What are you doing tonight? | Tu fais [quoi] ce soir ? | [Qu'est-ce que] tu fais ce soir ? | [Que] fais-tu ce soir ? |
qw | que | vous | What are you looking for? | Vous cherchez [quoi] ? | [Qu'est-ce que] vous cherchez ? | [Que] cherchez-vous ? | Je cherche [la gare].
qw | que:what (subject) | - | What's happening? | Il se passe [quoi] ? | [Qu'est-ce qui] se passe ? | [Que] se passe-t-il ? |
qw | que | - | What is it? | C'est [quoi] ? | [Qu'est-ce que] c'est ? | - |
qw | quoi:what … about | tu | What are you thinking about? | Tu penses à [quoi] ? | À [quoi] est-ce que tu penses ? | À [quoi] penses-tu ? | Je pense [à mes vacances].
qw | quoi:what … about | vous | What are you talking about? | Vous parlez de [quoi] ? | De [quoi] est-ce que vous parlez ? | De [quoi] parlez-vous ? | Nous parlons [du film].
qw | quel | - | What time is it? | Il est [quelle] heure ? | - | [Quelle] heure est-il ? |
qw | quel | tu | How old are you? | Tu as [quel] âge ? | [Quel] âge est-ce que tu as ? | [Quel] âge as-tu ? | J'ai [vingt ans].
qw | quel | tu | What language do you speak? | Tu parles [quelle] langue ? | [Quelle] langue est-ce que tu parles ? | [Quelle] langue parles-tu ? |
qw | quel | vous | Which films do you like? | Vous aimez [quels] films ? | [Quels] films est-ce que vous aimez ? | [Quels] films aimez-vous ? |
qw | quel | tu | Which shoes are you wearing? | Tu mets [quelles] chaussures ? | [Quelles] chaussures est-ce que tu mets ? | [Quelles] chaussures mets-tu ? |
qw | quel | tu | What time do you get up? | Tu te lèves à [quelle] heure ? | À [quelle] heure est-ce que tu te lèves ? | À [quelle] heure te lèves-tu ? |
qw | quel | vous | Which neighbourhood do you live in? | Vous habitez dans [quel] quartier ? | Dans [quel] quartier est-ce que vous habitez ? | Dans [quel] quartier habitez-vous ? |
qw | quel | vous | What colours do you like? | Vous aimez [quelles] couleurs ? | [Quelles] couleurs est-ce que vous aimez ? | [Quelles] couleurs aimez-vous ? |
qw | lequel | tu | Which one (a book) do you prefer? | Tu préfères [lequel] ? | [Lequel] est-ce que tu préfères ? | [Lequel] préfères-tu ? |
qw | lequel | tu | Which one (a dress) do you want? | Tu veux [laquelle] ? | [Laquelle] est-ce que tu veux ? | [Laquelle] veux-tu ? |
qw | lequel | vous | Which ones (some shoes) do you want? | Vous voulez [lesquelles] ? | [Lesquelles] est-ce que vous voulez ? | [Lesquelles] voulez-vous ? |
`,
A: `
# ---------------- answering
answer | oui | yes | Tu aimes le café ? — [Oui], j'adore ça ! | Do you like coffee? — Yes, I love it! | Si, Non, Moi aussi
answer | si | yes | Tu n'aimes pas le café ? — [Si], j'adore ça ! | Don't you like coffee? — Yes, I love it! | Oui, Non, Moi aussi
answer | si | yes | Tu ne viens pas ? — [Si], j'arrive ! | Aren't you coming? — Yes, I'm on my way! | Oui, Non, Moi non plus
answer | non | no | Tu n'as pas faim ? — [Non], merci. | Aren't you hungry? — No, thank you. | Si, Oui, Moi non plus
answer | si | yes | Il n'est pas là ? — [Si], il est dans le jardin. | Isn't he here? — Yes, he's in the garden. | Oui, Non, Moi aussi
answer | oui | yes | Vous êtes prêts ? — [Oui], on y va ! | Are you ready? — Yes, let's go! | Si, Non, Moi aussi
answer | si | yes | Vous n'avez pas d'enfants ? — [Si], deux. | Don't you have any children? — Yes, two. | Oui, Non, Moi non plus
answer | oui | yes | Tu as fini ? — [Oui], j'ai fini. | Have you finished? — Yes, I've finished. | Si, Non, Moi aussi
answer | si | yes | Tu n'as pas fini ? — [Si], j'ai fini ! | Haven't you finished? — Yes, I have! | Oui, Non, Moi non plus
answer | moi aussi | me too | J'adore la musique. — [Moi aussi] ! | I love music. — Me too! | Moi non plus, Moi si, Pas moi
answer | moi aussi | me too | J'ai faim. — [Moi aussi]. | I'm hungry. — Me too. | Moi non plus, Moi si, Si
answer | moi non plus | me neither | Je ne comprends pas. — [Moi non plus] ! | I don't understand. — Me neither! | Moi aussi, Moi si, Pas moi
answer | moi non plus | me neither | Je n'aime pas les épinards. — [Moi non plus]. | I don't like spinach. — Me neither. | Moi aussi, Pas moi, Moi si
answer | pas moi | not me | J'ai froid. — [Pas moi]. | I'm cold. — Not me. | Moi si, Moi non plus, Moi aussi
answer | moi si | I do | Je n'aime pas le froid. — [Moi si] ! | I don't like the cold. — I do! | Pas moi, Moi aussi, Moi non plus
# ---------------- indirect questions
indirect | si | if, whether | Je me demande [s']il viendra. | I wonder if he'll come. | si, est-ce qu', qu'
indirect | si | if, whether | Je ne sais pas [si] c'est vrai. | I don't know if it's true. | est-ce que, ce que, quoi
indirect | si | if, whether | Demande-lui [s']il veut venir. | Ask him if he wants to come. | si, est-ce qu', qu'
indirect | si | if, whether | Dis-moi [si] tu as faim. | Tell me if you're hungry. | est-ce que, ce que, quoi
indirect | où | where | Dis-moi [où] tu habites. | Tell me where you live. | où est-ce que, ou, quoi
indirect | où | where | Je ne sais pas [où] est la gare. | I don't know where the station is. | où est-ce que, que, quoi
indirect | quand | when | Je ne sais pas [quand] il arrive. | I don't know when he's arriving. | quand est-ce qu', quand-est-ce qu', quoi
indirect | pourquoi | why | Je me demande [pourquoi] elle est partie. | I wonder why she left. | pourquoi est-ce qu', comment, que
indirect | comment | how | Explique-moi [comment] ça marche. | Explain to me how it works. | comment est-ce que, quoi, ce que
indirect | combien | how much | Je ne sais pas [combien] ça coûte. | I don't know how much it costs. | combien est-ce que, quoi, comment
indirect | qui | who | Je me demande [qui] a appelé. | I wonder who called. | qu'est-ce qui, que, quoi
indirect | ce que | what | Dis-moi [ce que] tu veux. | Tell me what you want. | qu'est-ce que, ce qui, quoi
indirect | ce que | what | Je ne comprends pas [ce qu']il dit. | I don't understand what he's saying. | qu'est-ce qu', qu', quoi
indirect | ce qui | what | Je ne sais pas [ce qui] se passe. | I don't know what's happening. | qu'est-ce qui, ce que, que
indirect | ce qui | what | Dis-moi [ce qui] ne va pas. | Tell me what's wrong. | qu'est-ce qui, ce que, quoi
indirect | quel | which, what | Je ne sais pas [quelle] heure il est. | I don't know what time it is. | quel, qu'est-ce que, quoi
`,
};
