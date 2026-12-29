---
titolo: Il protocollo TLS 1.3
obiettivo: Riconoscere nella stretta di mano di TLS 1.3 gli elementi studiati nel modulo, spiegare perché ogni verso e ogni fase hanno una chiave propria, e valutare che cosa si perde inviando dati prima che la stretta di mano sia conclusa.
simbolo: scambio
fonti: A. Freier, P. Karlton, P. Kocher, RFC 6101, The Secure Sockets Layer (SSL) Protocol Version 3.0, 2011 | T. Dierks, C. Allen, RFC 2246, The TLS Protocol Version 1.0, 1999 | E. Rescorla, RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3, 2018 | M. Thomson, M. Nottingham, W. Tarreau, RFC 8470, Using Early Data in HTTP, 2018 | C. Cremers, M. Horvat, S. Scott, T. van der Merwe, Automated Analysis and Verification of TLS 1.3: 0-RTT, Resumption and Delayed Authentication, 2016 | K. Bhargavan, B. Blanchet, N. Kobeissi, Verified Models and Reference Implementations for the TLS 1.3 Standard Candidate, 2017 | N. Drucker, S. Gueron, Selfie: Reflections on TLS 1.3 with PSK, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.7.5 | R. Housley, J. Hoyland, M. Sethi, C. A. Wood, RFC 9257, Guidance for External Pre-Shared Key (PSK) Usage in TLS, 2022 | E. Rescorla, RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3, 2026 | B. H. Bloom, Space/Time Trade-offs in Hash Coding with Allowable Errors, 1970
---
In una fuga, verso la fine, il soggetto entra in una voce prima che la voce precedente lo abbia concluso, e le entrate si accavallano a distanza sempre più breve: è lo stretto. Questa lezione è lo stretto del modulo. I nonce della seconda lezione, il server di cui ci si fida della terza, le etichette contro lo scambio di forme della quarta, lo scambio di Diffie e Hellman della quinta e il nome sotto la chiave rientrano tutti insieme, a poche righe l’uno dall’altro, nel protocollo che protegge le connessioni del web.

Il protocollo nacque a Netscape nel 1995 con il nome SSL. La terza versione, del 1996, porta la firma di Alan Freier, Phil Karlton e Paul Kocher, e nel 1999 l’IETF ne ricavò TLS 1.0. Anderson conta più di una dozzina di attacchi gravi nei vent’anni successivi, ciascuno seguito da una correzione applicata a fatica, perché i server e i browser non si aggiornano insieme. TLS 1.3, pubblicato nell’agosto del 2018 come RFC 8446, fu invece progettato mentre più gruppi di ricerca ne analizzavano le bozze con strumenti automatici. Nel luglio del 2026 la RFC 9846 lo ha sostituito con un aggiornamento minore, che conserva il numero di versione.

Riconosceremo nella stretta di mano di TLS 1.3 gli elementi incontrati nel modulo, e ne esamineremo due scelte: chiavi distinte per ogni verso, e dati inviati prima che la stretta di mano sia conclusa.

## La stretta di mano {#stretta}

Nella forma più comune il client non ha un certificato, il server sì:

$$C \to S : N_c, g^x$$

$$S \to C : N_s, g^y, \{S, \{H\}_{sk(S)}, F_S\}_{k_S}$$

$$C \to S : \{F_C, M\}_{k_C}$$

$H$ indica l’intera conversazione fino a quel punto: il server la firma nel messaggio CertificateVerify, e $F_S$, il messaggio Finished, la autentica con una chiave ricavata dal segreto comune. Le chiavi $k_S$ e $k_C$ derivano da $g^{xy}$ e dai due numeri casuali. La RFC 8446 rinvia a SIGMA per il progetto e l’analisi di questo genere di scambio, e il lettore della lezione precedente riconoscerà la struttura del suo secondo esercizio: la firma copre gli elementi del gruppo, l’autenticazione con la chiave comune lega il nome del server alla chiave.

```esempio vista=beliefs
// La stretta di mano di TLS 1.3, ridotta ai termini che contano: il server ha un certificato, il client no.

// Il client e il server.
agent C, S;
// Il server non conosce il nome di chi si collega.
anonymous C;
// Due etichette fisse, che distinguono le chiavi dei due versi.
label fromC, fromS;
// Il numero casuale del client.
nonce Nc by C;
// L’esponente del client.
nonce x by C;
// Il numero casuale del server.
nonce Ns by S;
// L’esponente del server.
nonce y by S;
// La richiesta del client, per esempio una parola d’ordine.
nonce M by C;

// Il numero e l’elemento del client, in chiaro.
C -> S : Nc, exp(x);
// Il numero e l’elemento del server, poi, con la chiave dei messaggi del server, il nome e la firma su tutto ciò che precede.
S -> C : Ns, exp(y), {S, {Nc, exp(x), Ns, exp(y)}sk(S)}h(fromS, exp(x, y), Nc, Ns);
// La richiesta, con la chiave dei messaggi del client.
C -> S : {M}h(fromC, exp(x, y), Nc, Ns);

// La richiesta resta fra il client e il server che ha scelto.
secret M between C, S;
// Quando il client conclude, il server ha partecipato con lo stesso numero.
C authenticates S on Nc;
```
```uscita
secret M between C, S | nessuno
C authenticates S on Nc | nessuno
```

Il programma omette le due conferme, che qui non cambiano gli esiti della ricerca; il primo esercizio le reintroduce. La dichiarazione `anonymous C` esprime ciò che il server ignora: chiunque può presentarsi come client, e una proprietà come `S authenticates C on M` viene respinta. Togliendola, la ricerca trova un attacco in tre messaggi nel quale l’avversario si presenta con il nome di $C$. L’asimmetria è voluta: il browser deve sapere di parlare con la banca, e la banca accetta di parlare con chiunque finché non le si chiede qualcosa di personale. Quando il server deve sapere con chi parla, TLS 1.3 prevede un certificato anche per il client, oppure l’applicazione chiede una parola d’ordine dentro il canale cifrato.

```figura nome=stretta
I tre messaggi della stretta di mano. In ambra ciò che viaggia in chiaro, in ghiaccio ciò che è chiuso con la chiave dei messaggi del server, in verde acqua ciò che è chiuso con quella del client.
```

## Una chiave per ciascun uso {#chiavi}

Dal segreto comune la RFC 8446 ricava chiavi distinte con etichette diverse: `c hs traffic` e `s hs traffic` per la stretta di mano, `c ap traffic` e `s ap traffic` per i dati, `c e traffic` per quelli inviati in anticipo. Nel laboratorio l’istruzione `label` dichiara nomi fissi, noti a tutti, che svolgono la stessa funzione; la lezione su Woo e Lam aveva mostrato che un’etichetta impedisce di scambiare un messaggio per un altro.

Perché tanta cura? Due parti chiuse con la stessa chiave e della stessa forma sono unificabili, e un messaggio del server rispedito al server può passare per uno del client. Il pericolo è concreto quando l’autenticazione si basa su una chiave condivisa in precedenza, detta PSK: nel 2019 Nir Drucker e Shay Gueron descrissero l’attacco Selfie, nel quale un nodo che usa la stessa PSK sia come client sia come server viene indotto a parlare con se stesso, credendo di parlare con un altro. Il nome dell’attacco è una piccola lezione di autoriferimento. Il nodo si guarda in uno specchio e non si riconosce, come le due mani di Escher che si disegnano a vicenda senza sapere di appartenere allo stesso foglio; la riflessione della seconda lezione ritorna qui, dentro il protocollo più studiato della rete. Le analisi precedenti non avevano considerato questo caso. La RFC 9257, del 2022, rende esplicita questa ipotesi e suggerisce, fra i rimedi, di confrontare il nome del server richiesto dal client con il proprio. Il primo esercizio riproduce il meccanismo in un solo protocollo.

## La firma su tutta la conversazione {#conversazione}

In TLS 1.2 la firma del server copriva i numeri casuali e i parametri dello scambio, e non la scelta dell’insieme di algoritmi. L’attacco Logjam, citato nella lezione precedente, se ne serviva per indurre il server a usare un gruppo di 512 bit, che il client accettava. In TLS 1.3 la firma copre tutta la conversazione, scelte comprese. Resta il caso in cui un avversario convince le due parti a usare TLS 1.2. Per questo un server che lo negozia pur conoscendo TLS 1.3 scrive negli ultimi otto byte del proprio numero casuale una sequenza fissa, che il client controlla, e la firma della versione 1.2, quando lo scambio è di Diffie e Hellman, copre anche quel numero. Il lettore apprezzerà l’astuzia: un campo che per la versione vecchia è soltanto un numero casuale porta, per chi conosce la versione nuova, un messaggio. Lo stesso gruppo di byte ha due significati a due livelli, e il messaggio arriva soltanto a chi sa che c’è un messaggio da cercare.

## Dati in anticipo {#anticipo}

Chi si collega di nuovo a un server può riusare una PSK ricevuta nella connessione precedente, e inviare dati già nel primo messaggio, senza attendere una risposta: è il modo detto 0-RTT. Secondo la RFC 8446 questi dati non godono della segretezza in avanti, perché sono cifrati con chiavi ricavate soltanto dalla PSK, e non vi è alcuna garanzia che non vengano ripetuti in un’altra connessione. Il lettore riconoscerà il telecomando a codice fisso della seconda lezione: chi parla per primo senza ascoltare una domanda non può dimostrare che le sue parole sono nuove.

```esempio vista=deduction
// La ripresa di una connessione, con una richiesta inviata insieme al primo messaggio.

// Il client e il server, che condividono una PSK da una connessione precedente.
agent C, S;
// Le etichette dei dati anticipati e dei messaggi del server.
label early, fromS;
// Il numero casuale del client.
nonce Nc by C;
// Il numero casuale del server.
nonce Ns by S;
// La richiesta, per esempio un ordine di pagamento.
nonce M by C;

// Il nome con cui il client indica la PSK, il numero e la richiesta, chiusa con una chiave ricavata dalla PSK.
C -> S : C, Nc, {M}h(early, shared(C, S), Nc);
// Il server risponde e conferma la chiave.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);

// A ogni richiesta accolta dal server corrisponde un invio distinto del client.
S authenticates C on M once;
// Ciascuno può svolgere il protocollo due volte.
sessions 2;
```
```uscita
S authenticates C on M once | attacco 4
```

L’avversario consegna due volte lo stesso primo messaggio, e il server, che non ha contribuito con nulla di nuovo, lo accoglie due volte. La sezione 8 della RFC 8446 propone tre difese: biglietti utilizzabili una volta sola, la registrazione dei primi messaggi ricevuti in una finestra di tempo, il confronto dell’età dichiarata del biglietto con l’orologio del server. Le ultime due, insieme, bastano.

**Proposizione.** Il server ricordi i primi messaggi accolti negli ultimi $w$ secondi del proprio orologio, e accolga i dati anticipati di un messaggio soltanto se non lo ricorda e se l’istante di emissione del biglietto, aumentato dell’età dichiarata, dista dall’istante di arrivo al più $w/2$. Allora ogni primo messaggio viene accolto al più una volta.

*Dimostrazione.* L’età dichiarata sta nel primo messaggio, che la RFC 8446 fa autenticare da un codice calcolato con una chiave ricavata dalla PSK, il binder: una copia porta dunque la stessa età $a$ dell’originale. Siano $T$ l’istante di emissione e $t_1 < t_2$ gli istanti in cui due copie sarebbero accolte. Entrambi soddisfano $|t_i - T - a| \le w/2$, quindi $t_2 - t_1 \le w$, e all’istante $t_2$ la copia accolta in $t_1$ è ancora ricordata: la seconda viene respinta.
∎

La dimostrazione non chiede orologi sincronizzati: un orologio del client sbagliato fa respingere dati legittimi, e non fa accogliere ripetizioni. L’errore cade sempre dalla parte della prudenza. Il problema in fondo alla pagina calcola il costo delle difese.

## Significato e limiti del risultato {#limiti}

Cas Cremers e i suoi colleghi analizzarono con Tamarin la bozza numero 10 per un numero illimitato di sessioni, e nell’ottobre del 2015 segnalarono al gruppo di lavoro che, permettendo al client di autenticarsi dopo una ripresa con PSK, un avversario poteva farsi passare per lui. Karthikeyan Bhargavan, Bruno Blanchet e Nadim Kobeissi analizzarono con ProVerif modelli simbolici del protocollo e dimostrarono con CryptoVerif la sicurezza computazionale della bozza 18. Selfie mostra il limite di questi risultati: una dimostrazione vale per le ipotesi del modello, e quella sulle PSK non era scritta nella norma. Un teorema non può proteggere da un’ipotesi che nessuno ha pensato di formulare.

Il laboratorio considera una sessione per partecipante, e con due la stretta di mano supera il numero di stati che visita. Restano fuori, come in tutto il modulo, gli algoritmi, i tempi di calcolo, i difetti delle realizzazioni e la validità dei certificati, che saranno trattati nei moduli successivi: altrettanti livelli sotto quello dei messaggi, da cui il prossimo avversario potrà uscire.

## Domanda: Che cosa si può inviare in anticipo {#idempotenza}

Un sito accetta richieste nei dati anticipati. Quali richieste possono essere ripetute senza danno, quali no, e che cosa può fare il server per quelle che non lo sono?

```risposta
Può essere ripetuta senza danno una richiesta **idempotente**, il cui effetto non cambia se la si esegue più volte, come la lettura di una pagina pubblica. Non lo sono un pagamento, un ordine, un voto, la cancellazione di un dato: la RFC 8446 elenca fra i danni gli effetti duplicati, come acquisti o trasferimenti di denaro, e il riordino delle richieste, per esempio una cancellazione spostata dopo una creazione. Anche una lettura può rivelare qualcosa se l’avversario ne misura i tempi, perché la ripetizione popola le memorie intermedie del server.

La RFC 8446 vieta di usare i dati anticipati senza un profilo dell’applicazione che dica quali messaggi siano sicuri. Per il web la RFC 8470 permette al server di rinviare l’elaborazione alla fine della stretta di mano, oppure di rispondere con il codice 425 (Too Early), che chiede al client di ripetere la richiesta dopo la conclusione; un intermediario che inoltra dati anticipati lo segnala al server con l’intestazione `Early-Data`.
```

## Problema: La memoria contro le ripetizioni {#memoria}

Un server accetta mille connessioni al secondo con dati anticipati, e ogni biglietto o messaggio si ricorda con un’impronta di 32 byte. Il lettore calcoli la memoria necessaria per biglietti utilizzabili una volta sola, se ciascuno resta valido per il massimo di sette giorni ammesso dalla RFC 8446, e per la registrazione dei primi messaggi in una finestra di dieci secondi.

Al posto dell’elenco delle impronte si usi un filtro di Bloom: $m$ bit, inizialmente nulli, e $k$ funzioni che a ogni messaggio associano $k$ posizioni, poste a 1. Un messaggio si considera già visto se le sue $k$ posizioni valgono tutte 1. Si mostri che un messaggio ripetuto viene sempre riconosciuto, si stimi la probabilità che uno nuovo venga scambiato per una ripetizione, e la si calcoli per $m = 2^{17}$, cioè 16 KiB, e $k = 9$. Perché la RFC 8446 ammette l’errore?

```svolgimento
Un biglietto deve essere ricordato finché è valido, cioè per $604800$ secondi. Ne sono in circolazione fino a $1000 \cdot 604800 \approx 6{,}05 \cdot 10^8$, che occupano $6{,}05 \cdot 10^8 \cdot 32 \approx 1{,}94 \cdot 10^{10}$ byte, circa 19 GB. Con una finestra di dieci secondi bastano $n = 10^4$ impronte, cioè $3{,}2 \cdot 10^5$ byte.

Un bit posto a 1 non torna mai a 0 nella finestra: le $k$ posizioni di un messaggio già registrato valgono quindi 1, e la ripetizione è sempre riconosciuta. Il filtro è una memoria con un difetto curioso e innocuo: può ricordare ciò che non ha mai visto, e non dimentica mai ciò che ha visto.

Supponiamo le posizioni indipendenti e uniformi. Dopo $n$ messaggi un bit è nullo con probabilità

$$\left(1 - \frac{1}{m}\right)^{kn} \approx e^{-kn/m}$$

e un messaggio nuovo è scambiato per una ripetizione quando le sue $k$ posizioni sono tutte a 1, con probabilità

$$p \approx \left(1 - e^{-kn/m}\right)^k$$

L’indipendenza è un’approssimazione, accettabile quando $m$ è grande. Con $n = 10^4$, $m = 131072$ e $k = 9$ si ha $kn/m \approx 0{,}687$, $1 - e^{-0{,}687} \approx 0{,}497$, e $p \approx 0{,}497^9 \approx 0{,}0018$. Il valore di $k$ che rende minima la probabilità è $(m/n) \ln 2 \approx 9{,}1$.

Un errore di questo tipo non lascia passare alcuna ripetizione: il server rifiuta i dati anticipati e completa la stretta di mano normale, e il client li invia di nuovo dopo un giro in più. La RFC 8446 lo prescrive per le memorie con falsi positivi: rifiutare i dati anticipati senza interrompere la connessione. Costa quindi circa due connessioni su mille, contro una memoria venti volte più piccola dell’elenco delle impronte.
```

## Esercizio: Una chiave per ciascun verso {#versi}

Il client e il server condividono una PSK e confermano la chiave con un’impronta che contiene la PSK, l’elemento comune e i due numeri casuali. La ricerca trova un attacco in tre messaggi al quale il client non prende parte. Il lettore modifichi il protocollo, senza aggiungere messaggi, in modo che le due proprietà valgano.

```inizio
// Due conferme della chiave identiche, una per verso.

// Il client e il server, che condividono una PSK.
agent C, S;
// Il numero casuale del client.
nonce Nc by C;
// L’esponente del client.
nonce x by C;
// Il numero casuale del server.
nonce Ns by S;
// L’esponente del server.
nonce y by S;

// Il nome con cui il client indica la PSK, il numero e l’elemento.
C -> S : C, Nc, exp(x);
// Il server risponde e conferma la chiave.
S -> C : Ns, exp(y), h(shared(C, S), exp(x, y), Nc, Ns);
// Il client conferma la chiave allo stesso modo.
C -> S : h(shared(C, S), exp(x, y), Nc, Ns);

// Quando il server conclude, il client ha partecipato con lo stesso numero.
S authenticates C on Nc;
// Quando il client conclude, il server ha partecipato con lo stesso numero.
C authenticates S on Ns;
```
```soluzione
// Due conferme distinte, ciascuna con l’etichetta del proprio verso.

// Il client e il server, che condividono una PSK.
agent C, S;
// Le etichette che distinguono i due versi.
label fromC, fromS;
// Il numero casuale del client.
nonce Nc by C;
// L’esponente del client.
nonce x by C;
// Il numero casuale del server.
nonce Ns by S;
// L’esponente del server.
nonce y by S;

// Il nome con cui il client indica la PSK, il numero e l’elemento.
C -> S : C, Nc, exp(x);
// La conferma del server porta l’etichetta dei messaggi del server.
S -> C : Ns, exp(y), h(fromS, shared(C, S), exp(x, y), Nc, Ns);
// Quella del client porta l’etichetta dei messaggi del client.
C -> S : h(fromC, shared(C, S), exp(x, y), Nc, Ns);

// Quando il server conclude, il client ha partecipato con lo stesso numero.
S authenticates C on Nc;
// Quando il client conclude, il server ha partecipato con lo stesso numero.
C authenticates S on Ns;
```
```sbagliata
agent C, S;
nonce Nc by C;
nonce x by C;
nonce Ns by S;
nonce y by S;
C -> S : C, Nc, exp(x);
S -> C : Ns, exp(y), h(C, shared(C, S), exp(x, y), Nc, Ns);
C -> S : h(C, shared(C, S), exp(x, y), Nc, Ns);
S authenticates C on Nc;
C authenticates S on Ns;
```
```sbagliata
agent C, S;
label fromS;
nonce Nc by C;
nonce x by C;
nonce Ns by S;
nonce y by S;
C -> S : C, Nc, exp(x);
S -> C : Ns, exp(y), h(fromS, shared(C, S), exp(x, y), Nc, Ns);
C -> S : h(fromS, shared(C, S), exp(x, y), Nc, Ns);
S authenticates C on Nc;
C authenticates S on Ns;
```
```suggerimento
Conviene seguire l’attacco: l’ultimo messaggio che il server riceve è uno che il server stesso ha composto.
```
```suggerimento
La tabella della lezione su Woo e Lam dice quando due parti si possono scambiare. Basta che le due conferme non siano unificabili.
```
```regola messaggi=3
Il protocollo deve conservare tre messaggi.
```

## Esercizio: Una richiesta registrata {#ripetizione}

L’avversario ha registrato una connessione precedente nella quale il client inviava una richiesta nei dati anticipati, e la consegna di nuovo al server. Il lettore modifichi il protocollo in modo che il server non accolga una richiesta già inviata, senza cambiare le proprietà.

```inizio
// Una richiesta inviata nei dati anticipati, e un avversario che ha registrato una connessione passata.

// Il client e il server, che condividono una PSK.
agent C, S;
// Le etichette dei dati anticipati e dei messaggi dei due versi.
label early, fromC, fromS;
// Il numero casuale del client.
nonce Nc by C;
// Il numero casuale del server.
nonce Ns by S;
// La richiesta del client.
nonce M by C;

// Il nome della PSK, il numero e la richiesta, chiusa con una chiave ricavata dalla PSK.
C -> S : C, Nc, {M}h(early, shared(C, S), Nc);
// Il server risponde e conferma la chiave.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);

// L’avversario ha registrato una connessione passata, nella quale il numero del client viaggiava in chiaro.
leaked Nc;
// La richiesta resta fra i due.
secret M between C, S;
// Quando il server conclude, il client ha inviato la stessa richiesta in questa connessione.
S authenticates C on M;
```
```soluzione
// La richiesta parte dopo la risposta del server, chiusa con una chiave che dipende anche dal suo numero.

// Il client e il server, che condividono una PSK.
agent C, S;
// Le etichette dei messaggi dei due versi.
label fromC, fromS;
// Il numero casuale del client.
nonce Nc by C;
// Il numero casuale del server.
nonce Ns by S;
// La richiesta del client.
nonce M by C;

// Il nome della PSK e il numero.
C -> S : C, Nc;
// Il server risponde con il proprio numero e conferma la chiave.
S -> C : Ns, h(fromS, shared(C, S), Nc, Ns);
// La richiesta, con una chiave che una registrazione passata non contiene.
C -> S : {M}h(fromC, shared(C, S), Nc, Ns);

// L’avversario ha registrato una connessione passata, nella quale il numero del client viaggiava in chiaro.
leaked Nc;
// La richiesta resta fra i due.
secret M between C, S;
// Quando il server conclude, il client ha inviato la stessa richiesta in questa connessione.
S authenticates C on M;
```
```sbagliata
agent C, S;
label early, fromS;
nonce Nc by C;
nonce Ns by S;
nonce M by C;
C -> S : C, Nc;
S -> C : Ns;
C -> S : Ns, {M}h(early, shared(C, S), Nc);
leaked Nc;
secret M between C, S;
S authenticates C on M;
```
```suggerimento
Torna utile la lezione su domanda e risposta: una richiesta è recente soltanto se contiene qualcosa che il server ha appena scelto.
```
```suggerimento
Vi sono due soluzioni. La richiesta può partire dopo la risposta del server, oppure il server può attendere una conferma del client prima di agire, come permette la RFC 8470.
```
