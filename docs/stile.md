# Guida di stile

Le lezioni compongono un libro online di livello universitario, accompagnato da un laboratorio. Questa guida fissa il registro, l’impianto e le convenzioni; il formato dei file è descritto in [Scrivere le lezioni](scrivere-le-lezioni.md). La lezione 1 del modulo 1 ne è il campione.

## Registro

Il sito segue la maniera di Douglas R. Hofstadter in «Gödel, Escher, Bach»: una prosa che ragiona davanti al lettore, rigorosa in ciò che afferma e libera nel modo di arrivarci, che fa maneggiare un sistema formale prima di dargli un nome.

- **Una voce che parla.** L’autore dice «io» quando sceglie un esempio o una strada, e «noi» quando ragiona insieme al lettore. Il lettore è invitato a fermarsi, a tentare, a indovinare prima di leggere la risposta, e ogni domanda che il testo gli rivolge riceve la sua risposta più avanti.
- **Il concreto prima dell’astratto.** Una lezione comincia da un gioco, da un enigma o da una piccola scena che contiene il problema in miniatura. La definizione arriva dopo, come il nome di qualcosa che il lettore ha già tenuto in mano.
- **I sistemi formali come giochi di simboli.** Le regole sono esplicite e le derivazioni si seguono passo per passo. Il testo separa la manipolazione dei simboli dal loro significato e dice quale isomorfismo collega l’una all’altro.
- **I livelli di descrizione.** Il testo dichiara il livello a cui parla (bit, messaggi, convinzioni; circuito, programma, regola) e mostra dove una proprietà evidente a un livello diventa invisibile a un altro. Molti attacchi escono dal sistema che il difensore aveva descritto, e la lezione nomina la regola che l’attacco scavalca.
- **Le analogie svolte.** Musica, disegno, biologia e linguaggio forniscono analogie a condizione che vengano svolte per intero e delimitate: il testo dice dove l’analogia regge e dove si rompe.
- **L’autoriferimento.** Dove la materia lo contiene, come nel compilatore di Thompson, nei virus di Cohen o nei limiti della decidibilità, il testo ne mostra la struttura a cappio e la collega a Gödel e a Turing.
- **Il rigore.** Ogni affermazione è dimostrata, calcolata in un caso esplicito oppure attribuita a una fonte. Quando una dimostrazione viene omessa, il testo lo dichiara e rinvia al luogo in cui si trova. Un termine tecnico è definito prima di essere usato e conserva lo stesso nome in tutto il sito.
- **Il gioco sotto controllo.** Giochi di parole e titoli tratti dalle forme musicali sono ammessi nei dialoghi e nei titoli; nessuno di essi tocca la precisione di un enunciato.
- **Le esclusioni.** Restano escluse le formule stereotipate: l’antitesi del tipo «non A, ma B» usata come ornamento, le chiuse sentenziose, le serie ternarie a effetto, i puntini di sospensione e le lineette. È escluso il lessico militare quando descrive un fatto tecnico; il conflitto fra Stati è un argomento del modulo 7 e conserva là i propri termini.
- Una lezione dei moduli comprende di norma da 700 a 1400 parole, esclusi formule, programmi ed esercizi; nelle parti Fondamenti, Origini, Crittografia e Modelli da 1500 a 2000.

## I dialoghi

Ogni parte si apre con un dialogo, posto in testa alla sua prima lezione, come in «Gödel, Escher, Bach» un dialogo precede ogni capitolo. I personaggi sono quelli della letteratura crittografica: Alice e Bob, i partecipanti onesti, ed Eve, che ascolta la rete e corrisponde all’avversario $E$ delle lezioni; Trent, il terzo di cui ci si fida, entra quando la parte ne ha bisogno.

Il dialogo presenta in forma di conversazione l’idea centrale della parte, e la sua forma la imita: nel dialogo dei protocolli una battuta ritorna in un contesto che ne cambia il senso, come il messaggio inoltrato nell’attacco di Lowe. Il titolo richiama una forma musicale. Il dialogo non contiene affermazioni tecniche che la parte non dimostri o non attribuisca a una fonte, e le battute sono introdotte dal nome in grassetto seguito dal punto.

## Impianto di una lezione

1. Il problema in miniatura: un gioco, un enigma o una scena, e poi la sua origine storica e il legame con le lezioni precedenti.
2. Le definizioni e la notazione, come nomi di ciò che il lettore ha già incontrato.
3. L’avversario: che cosa può fare, che cosa conosce, che cosa si suppone che non possa.
4. La proprietà richiesta, scritta in modo che si possa verificare.
5. L’attacco o la dimostrazione, in un caso seguito per esteso e controllato con un programma.
6. La correzione, e il motivo per cui è sufficiente.
7. Il corrispettivo nella teoria della computazione, con i suoi cappi e i suoi limiti.
8. Il significato e i limiti del risultato, il livello a cui vale, le domande, gli esercizi.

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
