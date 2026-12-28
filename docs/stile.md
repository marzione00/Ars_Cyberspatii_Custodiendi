# Guida di stile

Le lezioni compongono un libro online di livello universitario, accompagnato da un laboratorio. Questa guida fissa il registro, l’impianto e le convenzioni; il formato dei file è descritto in [Scrivere le lezioni](scrivere-le-lezioni.md). La lezione 1 del modulo 1 ne è il campione.

## Registro

- La prosa è accademica e impersonale, con periodi articolati in subordinate e connettivi che rendono esplicito il rapporto di causa, condizione, concessione o conseguenza fra le proposizioni.
- Ogni affermazione è dimostrata, calcolata in un caso esplicito oppure attribuita a una fonte. Quando una dimostrazione viene omessa, il testo lo dichiara e rinvia al luogo in cui si trova.
- Un termine tecnico è definito prima di essere usato e conserva lo stesso nome in tutto il sito.
- Sono escluse le figure retoriche prive di funzione argomentativa: personificazioni, chiuse sentenziose, domande retoriche, serie ternarie a effetto, analogie che non vengano sviluppate e delimitate.
- Sono escluse le formule stereotipate, in particolare l’antitesi del tipo «non A, ma B» usata come ornamento, le frasi nominali, i periodi di poche parole posti in chiusura e i puntini di sospensione.
- È escluso il lessico militare quando descrive un fatto tecnico. Il conflitto fra Stati è un argomento del modulo 7 e conserva là i propri termini.
- Una lezione dei moduli comprende di norma da 700 a 1400 parole, esclusi formule, programmi ed esercizi; nelle parti Fondamenti, Origini, Crittografia e Modelli da 1500 a 2000.

## Impianto di una lezione

1. Il problema, la sua origine storica e il legame con le lezioni precedenti.
2. Le definizioni e la notazione.
3. L’avversario: che cosa può fare, che cosa conosce, che cosa si suppone che non possa.
4. La proprietà richiesta, scritta in modo che si possa verificare.
5. L’attacco o la dimostrazione, in un caso seguito per esteso e controllato con un programma.
6. La correzione, e il motivo per cui è sufficiente.
7. Il corrispettivo nella teoria della computazione.
8. Il significato e i limiti del risultato, le domande, gli esercizi.

Le formule isolate sono numerate automaticamente, nell’ordine in cui compaiono; il testo le richiama con il numero fra parentesi.

## Sicurezza, attacco, garanzia

- «Sicuro» si usa insieme a un avversario e a una proprietà. Da solo non ha significato, e il testo lo evita.
- L’assenza di attacchi in una ricerca si riferisce sempre alle sessioni e alle ipotesi dichiarate.
- Di un attacco si dice chi lo ha descritto, quando, e quale ipotesi lo rende possibile.
- I confini del materiale pubblicabile sono in [Uso responsabile](uso-responsabile.md).

## Storia

- La storia espone la successione dei problemi e delle idee: quale questione fosse aperta, quale strumento la rese trattabile, quali conseguenze ne derivarono.
- Date, titoli e attribuzioni provengono dalla fonte primaria o da una testimonianza diretta, indicata fra le fonti della lezione. Le ricostruzioni posteriori sono presentate come tali.
- Dove gli studiosi sono in disaccordo il testo espone le posizioni con i loro autori, e non ne adotta una senza dichiararlo.

## Figure e colori

- Una figura mostra un meccanismo che il testo ha già introdotto, e segue il punto in cui serve. La didascalia dice che cosa rappresenta e quali convenzioni usa.
- Ogni momento ha una frase compiuta, che si comprende anche senza guardare il disegno.
- L’ambra è il colore del sito e dei partecipanti onesti, il ghiaccio mette in evidenza, il rosso è riservato a ciò che va contro: l’avversario, una proprietà falsa, un errore del programma. Nessuna informazione è affidata al solo colore.

## Notazione

| Oggetto | Scrittura nelle formule | Nei programmi |
|---|---|---|
| Messaggio da A a B | $A \to B : m$ | `A -> B : m;` |
| Cifratura con chiave pubblica | $\{m\}_{pk(B)}$ | `{m}pk(B)` |
| Firma | $\{m\}_{sk(A)}$ | `{m}sk(A)` |
| Chiave condivisa | $\{m\}_{k_{AS}}$ | `{m}shared(A, S)` |
| Nonce di A | $N_a$ | `Na` |
| Avversario | $E$ | `E` |
| Deduzione | $T \vdash m$ | |

## Commenti ai programmi

Un commento è una frase compiuta, con verbo e punto finale, che dice quale funzione ha l’istruzione nel protocollo. Un commento non continua in quello seguente.
