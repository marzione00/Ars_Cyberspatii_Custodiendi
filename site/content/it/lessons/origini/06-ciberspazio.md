---
titolo: Da Wiener a Gibson, la parola ciberspazio
obiettivo: Seguire la parola ciberspazio dalla cibernetica di Wiener alla narrativa di Gibson e alle dottrine degli Stati, e dimostrare il teorema per cui in ogni linguaggio universale esistono programmi che conoscono e ricopiano il proprio testo.
simbolo: finestre
fonti: N. Wiener, Cybernetics: or Control and Communication in the Animal and the Machine, 1948 | N. Wiener, The Human Use of Human Beings: Cybernetics and Society, 1950 | S. C. Kleene, On Notation for Ordinal Numbers, Journal of Symbolic Logic 3 (4), 1938, pp. 150–155 | F. Cohen, Computer Viruses: Theory and Experiments, Computers & Security 6 (1), 1987, pp. 22–35 | L. M. Adleman, An Abstract Theory of Computer Viruses, CRYPTO 1988, pp. 354–374 | W. Gibson, Burning Chrome, Omni, July 1982 | W. Gibson, Neuromancer, 1984 | J.-Y. Marion, Viruses in Turing’s Garden, ERCIM News 91, 2012 | J. P. Barlow, A Declaration of the Independence of Cyberspace, 1996 | U.S. Deputy Secretary of Defense, The Definition of Cyberspace, memorandum, 12 May 2008 | NATO, Warsaw Summit Communiqué, 2016 | Decreto-legge 14 giugno 2021, n. 82
---
Il nome di questo sito contiene una parola latina costruita su una parola recente: *cyberspatium*, il ciberspazio. La parola ha tre momenti. Nel 1948 Norbert Wiener chiamò cibernetica lo studio del controllo e della comunicazione negli animali e nelle macchine. Nel 1982 William Gibson inventò, per un racconto, il ciberspazio. Fra il 2008 e il 2021 alcuni Stati e un’alleanza militare lo definirono in documenti ufficiali. Una parola nata in un racconto è finita nei trattati, e lungo la strada ha cambiato livello più volte: da nome di una disciplina a immagine letteraria, da immagine a territorio, da territorio a dominio militare.

Fra il primo e il secondo momento corre un’altra linea, quella degli automi che si riproducono, che divennero programmi capaci di copiarsi. Seguiremo la parola e dimostreremo il teorema che spiega perché lo spazio da essa nominato contiene programmi di questo genere.

## Il timoniere {#wiener}

Wiener ricavò il titolo del suo libro del 1948, *Cybernetics*, dal greco *kybernetes*, il timoniere, e il capitolo «Correggere dopo l’errore» di Ars Cybernetica racconta come vi riconobbe il regolatore di Maxwell e la retroazione. L’oggetto era il governo di un sistema per mezzo dell’informazione che esso riceve su di sé, nella macchina come nell’organismo. Due anni dopo, in *The Human Use of Human Beings*, Wiener ne esaminò le conseguenze per la società, dall’automazione del lavoro al controllo delle comunicazioni. Da allora il prefisso *ciber* richiama il governo per mezzo dell’informazione.

Nel settembre dello stesso anno, a Pasadena, John von Neumann si chiese se una macchina potesse costruirne una uguale a sé. La sua risposta, che il capitolo «Il gioco della vita» di Ars Cybernetica espone sugli automi cellulari, usa la stessa descrizione due volte: una prima volta come istruzioni da eseguire, una seconda come testo da ricopiare. La teoria della computazione possiede un teorema che contiene la stessa idea, e che la rende disponibile in ogni linguaggio di programmazione.

## Programmi che conoscono il proprio testo {#ricorsione}

Indichiamo con $p(x)$ il risultato del programma di testo $p$ eseguito sull’ingresso $x$. Supponiamo soltanto che il linguaggio sia universale, cioè che un programma possa eseguire un altro programma di cui riceve il testo, e che un programma possa scrivere il testo di un altro programma.

**Proposizione (Kleene, 1938).** Per ogni programma $t$ con due ingressi esiste un programma $e$ tale che, per ogni ingresso $x$, $e(x) = t(e, x)$.

*Dimostrazione.* Per ogni testo $u$ sia $D(u)$ il testo del programma che, ricevuto $x$, esegue $u$ sull’ingresso $u$, ne ottiene un testo $v$ ed esegue $v$ sull’ingresso $x$. Per ogni testo $p$ sia $T(p)$ il testo del programma che, ricevuto $x$, esegue $t$ sugli ingressi $p$ e $x$. Entrambi si ottengono componendo testo, e sia $g$ il testo del programma che, ricevuto $u$, restituisce $T(D(u))$. Si ponga $e = D(g)$. Eseguito su $x$, il programma $e$ esegue $g$ sull’ingresso $g$ e ottiene $T(D(g)) = T(e)$; poi esegue $T(e)$ su $x$, cioè $t$ sugli ingressi $e$ e $x$.

∎

Nella dimostrazione il testo $g$ è eseguito come programma e nello stesso tempo passato come dato a sé stesso: è il nastro di von Neumann, letto due volte. Il teorema dice che un programma può sempre comportarsi come se conoscesse il proprio testo, qualunque cosa voglia farne. Il lettore della lezione sulla fiducia vi riconoscerà la frase che si ricopia da sé, e chi conosce la logica vi riconoscerà l’enunciato con cui Gödel fece parlare l’aritmetica di sé stessa: il lemma di diagonalizzazione e il teorema di Kleene sono due forme della stessa idea, una descrizione usata una volta come oggetto e una volta come nome dell’oggetto.

Le scelte di $t$ danno tre casi noti. Con $t(p, x) = p$ si ottiene un programma che stampa sé stesso; in Python uno dei più noti è la riga `s='s=%r;print(s%%s)';print(s%s)`, nella quale la stringa `s` serve una volta da modello e una volta da dato: il segnaposto `%r` vi inserisce la rappresentazione della stringa stessa fra apici, e `%%` diventa un solo segno di percentuale, sicché la stampa riproduce la riga carattere per carattere. Con $t(p, x)$ uguale a «scrivi $p$ in fondo al programma $x$» si ottiene un programma che si copia in un altro, cioè il nucleo di un virus. Con $t$ che interroga un rilevatore sul testo $p$ e fa il contrario della sua risposta si ottiene il programma con cui Fred Cohen dimostrò, nel 1984, che nessun rilevatore riconosce tutti i virus, come espone il capitolo «Proprio ed estraneo» di Ars Cybernetica: la proposizione garantisce che quel programma esiste. Nel 1988 Leonard Adleman, che aveva suggerito a Cohen il nome di virus, costruì sulla teoria di Kleene una definizione astratta dei virus. Il compilatore di Thompson, nella lezione sulla fiducia, è un quarto caso: riconosce sé stesso e si riproduce.

Il teorema ha un corollario che pesa sulla difesa. Per ogni $t$ i programmi $e$ con la proprietà della proposizione sono infiniti: basta ripetere la costruzione con varianti di $D$ che aggiungono al testo istruzioni senza effetto, e ciascuna produce un $e$ diverso. Jean-Yves Marion ha osservato che ne seguono costruzioni effettive di virus i cui discendenti sono tutti diversi. Un rilevatore che cerca un tratto fisso del testo, la firma, insegue dunque una famiglia senza fine di testi con lo stesso comportamento.

Ne segue che il linguaggio non può impedire la riproduzione senza rinunciare all’universalità. Cohen ne trasse la conclusione già nel 1984: soltanto un sistema che limita la condivisione, la transitività dei flussi di informazione o la generalità dell’interpretazione può sperare di fermare un virus. Sono le leve dei permessi e dei flussi, studiate nei Modelli, e quella della fiducia, studiata nella lezione sul verme di Morris.

## La parola di Gibson {#gibson}

Nel racconto «Burning Chrome», pubblicato sulla rivista *Omni* nel luglio 1982, la parola compare come nome commerciale di un terminale, mentre la rete in cui i protagonisti si muovono si chiama per lo più matrice. Nel romanzo *Neuromancer*, del 1984, Gibson ne fece lo spazio in cui i suoi personaggi si muovono attraverso i dati delle reti, descritto come una «consensual hallucination» vissuta ogni giorno da miliardi di persone. Anni dopo, nel documentario *No Maps for These Territories* del 2000, disse che quando la inventò la parola gli era parsa soltanto efficace: suggestiva, e priva di un significato preciso perfino per lui.

La parola ebbe fortuna perché nominava qualcosa che stava nascendo. Secondo i conteggi raccolti da Mark Lottor, nell’ottobre 1984 Internet contava 1024 macchine, e nell’ottobre 1988, quando la percorse il verme di Morris, circa 56 000: lo spazio di Gibson si era moltiplicato per più di cinquanta in quattro anni, e lo abitavano già programmi capaci di muoversi da soli.

## Dalla finzione alla dottrina {#dottrina}

L’8 febbraio 1996, da Davos, John Perry Barlow pubblicò in rete una dichiarazione di indipendenza del ciberspazio, scritta contro la legge statunitense sulle telecomunicazioni firmata quel giorno: ai governi diceva che non avevano sovranità nel luogo in cui gli utenti della rete si riunivano.

Gli Stati diedero la risposta opposta. Il 12 maggio 2008 un promemoria del vicesegretario alla Difesa statunitense Gordon England definì il ciberspazio come un dominio globale fatto della rete interdipendente delle infrastrutture informatiche: Internet, le reti di telecomunicazione, i calcolatori, i processori incorporati nelle macchine. Nel maggio 2010 gli Stati Uniti istituirono un comando militare per il ciberspazio, e nell’ottobre dello stesso anno il vicesegretario alla Difesa William Lynn annunciò che il Dipartimento lo considerava un dominio della guerra come la terra, il mare, l’aria e lo spazio; aggiunse che, a differenza degli altri, quel dominio appartiene soprattutto a privati, che gestiscono gran parte delle infrastrutture. L’8 luglio 2016, al vertice di Varsavia, la NATO riconobbe il ciberspazio come dominio delle operazioni, accanto all’aria, alla terra e al mare. In Italia il decreto-legge 14 giugno 2021, n. 82, ha istituito l’Agenzia per la cybersicurezza nazionale; il testo usa *cybersicurezza*, mentre altri atti parlamentari scrivono *cibersicurezza*, segno che anche la forma italiana della parola è ancora incerta.

## Significato e limiti {#limiti}

In quarant’anni la parola è passata da un suono suggestivo a una definizione giuridica, e le definizioni hanno contraddetto Barlow: ciò che nominano sono cavi, calcolatori e processori, che hanno proprietari e stanno in territori soggetti a leggi. L’osservazione di Lynn aggiunge un terzo attore ai due della disputa. Se il dominio appartiene soprattutto a privati, la sua difesa dipende da decisioni prese da chi non è né uno Stato né un singolo utente: le imprese che costruiscono e gestiscono reti, programmi e servizi. Il modulo sul conflitto tornerà su questa condizione, che non ha equivalenti negli altri domini militari. La prima lezione di questo sito chiedeva di dichiarare un sistema, un avversario e una proprietà prima di parlare di sicurezza. Il ciberspazio non è nessuno dei tre: è l’ambiente in cui vanno dichiarati, e una lezione che dicesse «il ciberspazio è sicuro» non direbbe nulla.

La proposizione indica invece una proprietà che ogni ambiente universale possiede. I programmi che conoscono il proprio testo, e quindi quelli che si copiano, sono una conseguenza della generalità del calcolo, e nessuna correzione del linguaggio li elimina. La difesa deve agire su ciò che un programma può raggiungere, cioè sui permessi, sui flussi e sulla fiducia. Il modulo sul rilevamento mostrerà con il teorema di Rice che anche riconoscere il comportamento di un programma dal suo testo è, in generale, impossibile.

## Domanda: Un linguaggio senza virus {#linguaggio}

Si potrebbe progettare un linguaggio di programmazione nel quale nessun programma possa copiare sé stesso? Il lettore dica quali ipotesi della proposizione occorrerebbe togliere, che cosa si perderebbe, e quali alternative indicava Cohen.

```risposta
**Le ipotesi.** La dimostrazione usa due capacità: eseguire un programma di cui si riceve il testo, e scrivere il testo di un programma. Per impedire la costruzione occorre togliere una delle due, oppure togliere la possibilità di scrivere il risultato in un luogo dal quale verrà eseguito.

**Che cosa si perde.** Senza la prima il linguaggio non è universale: non può contenere un interprete di sé stesso, e molti compiti ordinari, dai compilatori ai programmi che ricevono istruzioni dalla rete, diventano impossibili. Senza la seconda non si possono scrivere compilatori, programmi di installazione o aggiornamenti. È la «generalità dell’interpretazione» che Cohen indicava come terza leva, e i sistemi d’uso comune non vi rinunciano.

**Le alternative.** Cohen indicava la limitazione della condivisione e della transitività dei flussi. Un programma che si copia ha bisogno di scrivere in un altro programma o di raggiungere un’altra macchina: se i permessi glielo impediscono, la riproduzione resta possibile in astratto ma non ha dove avvenire. Le misure dei sistemi reali seguono questa via: memorie scrivibili oppure eseguibili ma non entrambe, programmi firmati, cartelle di sistema non scrivibili dagli utenti, macchine che non si fidano l’una dell’altra.
```

## Problema: Un rilevatore impossibile {#rilevatore}

Supponiamo che esista un programma $R$ che termina sempre e che, ricevuto il testo di un programma $p$, risponde «sì» se $p$, eseguito su un ingresso vuoto, stampa il proprio testo, e «no» altrimenti. Il lettore dimostri, usando la proposizione, che $R$ non può esistere, e dica che cosa ha in comune la dimostrazione con quella di Cohen.

```svolgimento
**La costruzione.** Sia $t(p, x)$ il programma che esegue $R$ su $p$: se la risposta è «sì» stampa il carattere 0, altrimenti stampa $p$. Per la proposizione esiste $e$ con $e(x) = t(e, x)$ per ogni $x$, in particolare per l’ingresso vuoto.

**La contraddizione.** Se $R(e)$ risponde «sì», allora $e$ stampa 0, che non è il suo testo, perché il testo di $e$, costruito come nella dimostrazione, è più lungo di un carattere: dunque $e$ non stampa sé stesso, e $R$ ha sbagliato. Se $R(e)$ risponde «no», allora $e$ stampa $e$, cioè il proprio testo, e $R$ ha sbagliato di nuovo. In entrambi i casi la risposta di $R$ su $e$ è falsa, quindi $R$ non esiste.

**Il legame con Cohen.** Lo schema è lo stesso: un programma che conosce il proprio testo interroga il rilevatore su di sé e ne contraddice la risposta. Cohen lo applicò alla proprietà «si propaga», qui la proprietà è «stampa sé stesso». Applicato alle proprietà che dipendono soltanto dal comportamento, e che alcuni programmi hanno e altri no, lo stesso schema dà il teorema di Rice, che il modulo sul rilevamento esporrà.
```
