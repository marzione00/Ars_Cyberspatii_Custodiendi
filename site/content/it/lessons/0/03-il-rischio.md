---
titolo: Il rischio e i suoi limiti
obiettivo: Misurare un rischio con la perdita attesa, riconoscere gli errori delle scale qualitative, stabilire fino a che punto conviene spendere e capire che cosa il calcolo trascura quando l’avversario sceglie.
simbolo: confronto
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §§2.2.3, 8.6, 12.4.3, 27.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§1.5, 14.3 | B. Schneier, Attack Trees, 1999 | L. A. Cox, What’s Wrong with Risk Matrices?, 2008 | L. A. Gordon, M. P. Loeb, The Economics of Information Security Investment, 2002 | Y. Baryshnikov, IT Security Investment and Gordon–Loeb’s 1/e Rule, 2012 | J. Willemson, On the Gordon & Loeb Model for Information Security Investment, 2006 | H. R. Varian, System Reliability and Free Riding, 2004
---
Una banca deve decidere che cosa temere di più. Da una parte c’è una frode sulla rete interbancaria da cinquanta milioni di dollari, che ci si aspetta una volta ogni duecento anni; dall’altra un cassiere che sottrae poco più di tremila dollari, duecento volte l’anno. Il lettore scelga d’istinto, prima di leggere oltre, e poi controlli la propria scelta con la tabella che segue: l’istinto, in questa materia, ha l’abitudine di guardare la cifra più grande e di trascurare il numero delle volte.

La definizione della prima lezione divide i sistemi in sicuri e insicuri, e tratta allo stesso modo tutti gli attacchi che la proprietà esclude. Chi deve decidere come spendere una somma limitata ha bisogno di sapere anche quali attacchi siano probabili, quanto costino e quanto costi impedirli. Secondo Ross Anderson la progettazione della sicurezza ruota attorno a decisioni di priorità: quanto spendere, e contro che cosa. Passiamo dunque da una domanda a risposta binaria a una domanda a risposta numerica, e vedremo che il passaggio porta con sé un problema nuovo: i numeri che servono di più sono quelli che si conoscono di meno.

Definiremo il rischio come perdita attesa, esamineremo le scale qualitative con cui spesso lo si stima, ricaveremo un limite a ciò che conviene investire e vedremo dove il calcolo smette di valere.

## La perdita attesa {#attesa}

Per ogni evento temuto si stimano l’importo $L_i$ della perdita e il numero $f_i$ di volte che ci si attende che accada in un anno. Il prodotto $f_i L_i$ è la **perdita annua attesa** dell’evento, e la somma

$$R = \sum_i f_i L_i$$

misura il rischio complessivo. Anderson ricorda che il NIST ha adottato da tempo questo metodo per gli acquisti dell’amministrazione statunitense, e riporta alcune righe dell’analisi di una banca, che di solito ne conta qualche centinaio.

| Evento | Perdita in dollari | Casi all’anno | Perdita attesa in dollari |
|---|---|---|---|
| frode sulla rete SWIFT | $50\,000\,000$ | $0{,}005$ | $250\,000$ |
| frode maggiore agli sportelli automatici | $250\,000$ | $0{,}2$ | $50\,000$ |
| frode minore agli sportelli automatici | $20\,000$ | $0{,}5$ | $10\,000$ |
| contanti sottratti da un cassiere | $3\,240$ | $200$ | $648\,000$ |

Nella seconda riga Anderson scrive $100\,000$ dollari, mentre il prodotto ne dà $50\,000$. Ecco la risposta all’enigma: la voce maggiore viene dalla perdita più piccola e più frequente, i cui numeri si misurano, perché i casi sono duecento all’anno. La frequenza della frode sulla rete SWIFT, un caso ogni duecento anni, non può invece venire dalla storia della banca, e Anderson osserva che per eventi di questo tipo la stima è in larga parte congettura, controllabile al più chiedendo il prezzo di un’assicurazione. Basta poco per rovesciare la classifica: con $0{,}02$ casi all’anno quella frode diventerebbe la voce principale, con un milione di dollari.

La media, inoltre, attribuisce lo stesso valore a una perdita di 50 milioni ogni duecento anni e a una di $250\,000$ dollari ogni anno. La prima può superare ciò che un’impresa è in grado di sostenere, e per questo la si assicura. Un numero solo comprime una distribuzione intera, e ciò che la compressione butta via è proprio la coda in cui stanno i disastri.

## Le scale qualitative {#matrici}

Quando i numeri mancano, si assegna a ogni evento una classe di probabilità e una di gravità, di solito da 1 a 5, e le si combina con una tabella che indica il livello di rischio, oppure se ne fa il prodotto. Anderson descrive il metodo seguito dal consiglio della propria università, con un esempio: il calo delle entrate dai contratti di ricerca può ricevere 5 per la gravità e 4 per la probabilità, cioè 20, e una regola sull’uso di quei fondi può portarlo a 16, dopo una discussione in comitato. Stallings e Brown presentano tabelle di questo genere come l’equivalente qualitativo del prodotto fra probabilità e costo.

Le classi sono però intervalli, e il loro prodotto non conserva l’ordine delle perdite attese. Il lettore può verificarlo con un piccolo esperimento. Dividiamo le probabilità annue in cinque classi di ampiezza $0{,}2$ e le perdite in cinque classi per potenze di dieci, dalla prima, sotto i $10^4$ euro, alla quinta, oltre i $10^7$. Un evento A con probabilità $0{,}9$ e perdita di $9\,000$ euro ha le classi 5 e 1, e punteggio 5; un evento B con probabilità $0{,}19$ e perdita di 4 milioni ha le classi 1 e 4, e punteggio 4. Il punteggio mette A davanti a B, mentre le perdite attese sono $8\,100$ e $760\,000$ euro, e B pesa quasi cento volte più di A. La scala ha moltiplicato dei nomi di classi come se fossero numeri, e i nomi hanno perso per strada ciò che i numeri avrebbero conservato.

Louis Anthony Cox ha studiato nel 2008 queste tabelle in generale e ne ha mostrato tre difetti: distinguono correttamente soltanto una piccola parte delle coppie di rischi, possono assegnare il livello più alto al rischio minore, come nell’esempio, e quando probabilità e gravità variano in senso opposto possono fare peggio di una scelta a caso.

## Il limite dell’investimento {#investimento}

Lawrence Gordon e Martin Loeb proposero nel 2002 un modello semplice. Un insieme di informazioni subisce una violazione con probabilità $v$, e la violazione costa $L$. Chi investe la somma $z$ porta la probabilità a $S(z)$, con $S(0) = v$ e $S$ decrescente e convessa, perché ogni euro in più rende meno del precedente. Il guadagno netto dell’investimento è

$$B(z) = (v - S(z)) L - z$$

Poiché $S$ è convessa, $B$ è concava: il suo massimo $z^*$ si trova dove la derivata si annulla oppure, se la derivata è già negativa in 0, in $z^* = 0$. Gordon e Loeb dimostrarono per due famiglie di funzioni che $z^*$ non supera la frazione $1/e$, circa il 37 per cento, della perdita attesa $vL$. Yuliy Baryshnikov, nel 2012, e indipendentemente Marc Lelarge estesero il risultato a ogni $S$ il cui logaritmo è convesso. È uno di quei risultati che sembrano troppo belli per essere veri: una costante universale, il numero $e$, che spunta in mezzo a una decisione di bilancio.

**Proposizione.** Se $\ln S$ è convessa, allora $z^* \le vL/e$.

*Dimostrazione.* Se $z^* = 0$ non vi è nulla da dimostrare. Altrimenti la derivata di $B$ si annulla in $z^*$, e quindi $-S'(z^*)\, L = 1$. Poniamo $g = \ln S$, sicché $g' = S'/S$ e $g'(z^*) = -1/(L\, S(z^*))$. Una funzione convessa sta sopra ciascuna delle proprie tangenti; per quella in $z^*$, calcolata in 0, si ha

$$\ln v = g(0) \ge g(z^*) - g'(z^*)\, z^* = \ln S(z^*) + \frac{z^*}{L\, S(z^*)}$$

Detto $s = S(z^*)/v$, che è compreso fra 0 e 1, se ne ricava

$$z^* \le L\, S(z^*) \ln \frac{v}{S(z^*)} = vL \cdot s \ln \frac{1}{s}$$

La funzione $s \ln(1/s)$ ha derivata $\ln(1/s) - 1$, positiva prima di $1/e$ e negativa dopo; il suo massimo è quindi in $s = 1/e$, dove vale $1/e$. ∎

Il limite dipende soltanto dalla perdita attesa, e vale anche quando le prime misure sono molto efficaci. Non vale per ogni funzione convessa: Jan Willemson costruì nel 2006, entro le ipotesi di Gordon e Loeb, un esempio in cui la somma migliore si avvicina alla metà della perdita attesa. La costante universale era dunque meno universale di quanto sembrasse, e la proposizione dice con esattezza fin dove arriva. Il problema in fondo alla pagina applica il modello a numeri concreti.

## Il costo dell’attacco {#alberi}

La stessa analisi si può condurre dal lato dell’avversario. Un **albero di attacco**, proposto da Bruce Schneier nel 1999, ha per radice l’obiettivo dell’attacco e per figli i modi di raggiungerlo. Un nodo di tipo OR è raggiunto quando lo è uno dei figli, uno di tipo AND quando lo sono tutti, e le foglie, cioè le azioni elementari, portano il proprio costo. Il costo minimo si calcola dalle foglie verso la radice: per un nodo OR è il minimo dei costi dei figli, per un nodo AND la loro somma. La definizione è ricorsiva, e il calcolo segue la ricorsione: il costo di un albero si definisce mediante il costo dei suoi sottoalberi, che sono alberi più piccoli dello stesso genere.

Supponiamo che l’obiettivo sia leggere il conto di un cliente, e che vi si arrivi carpendone la password con un messaggio ingannevole, al costo di 50 euro, oppure entrando nel server della banca e decifrandone l’archivio, ai costi di $10\,000$ e $5\,000$ euro. Il costo minimo è di 50 euro. Un secondo fattore di autenticazione che porti il primo ramo a $20\,000$ euro sposta il minimo sul secondo, a $15\,000$ euro: conviene rafforzare il ramo più economico finché un altro non lo diventa al suo posto. È la forma che il principio dell’anello più debole prende nell’albero. Un avversario che ragiona in termini economici attacca quando il costo minimo è inferiore a ciò che l’obiettivo gli vale, e questo confronto estende a più vie il fattore di lavoro della lezione precedente.

## Che cosa il calcolo trascura {#trascura}

**Le perdite correlate.** La perdita attesa di più eventi è la somma delle loro perdite attese, comunque essi dipendano l’uno dall’altro; la variabilità del totale dipende invece dai legami fra gli eventi. Consideriamo $10\,000$ imprese, ciascuna esposta in un anno a una perdita di un milione di euro con probabilità $0{,}01$. La perdita attesa complessiva è di 100 milioni. Se le imprese sono colpite indipendentemente, lo scarto quadratico medio del totale è $10^6 \sqrt{10^4 \cdot 0{,}01 \cdot 0{,}99} \approx 9{,}95$ milioni di euro; se sono colpite tutte insieme oppure nessuna, è $10^{10} \sqrt{0{,}01 \cdot 0{,}99} \approx 995$ milioni, cento volte di più. La media è la stessa nei due casi, e la riserva che un assicuratore deve tenere è completamente diversa. Il 27 giugno 2017 il programma NotPetya fu distribuito attraverso il servizio di aggiornamento di un software di contabilità usato dalla maggior parte delle imprese ucraine, e raggiunse anche le imprese straniere con uffici in Ucraina. Secondo Anderson, Maersk ne ebbe un danno di 300 milioni di dollari, FedEx altrettanto, Mondelez 100 milioni. Anderson riferisce che gli assicuratori, per non dover tenere riserve molto più grandi, escludono i rischi correlati dalle polizze oppure li fanno pagare cari; quelli di Mondelez rifiutarono di pagare, sostenendo che si era trattato di un atto di guerra.

**L’avversario sceglie.** Un guasto ha una frequenza che le misure del difensore non cambiano. Un attacco ha la frequenza che l’avversario decide, e la decide dopo avere visto le difese. Qui il calcolo incontra un cappio: la stima del rischio guida le difese, le difese cambiano le scelte dell’avversario, e le scelte dell’avversario cambiano il rischio che si voleva stimare. Stallings e Brown raccomandano perciò di stimare, per le minacce intenzionali, le intenzioni e le capacità dell’avversario, e il suo interesse per quella particolare organizzazione. Quando una difesa protegge soltanto chi la adotta, l’avversario si rivolge a chi non l’ha adottata: Rainer Böhme e Tyler Moore hanno descritto questo caso come il modello dei frutti più bassi, e Anderson ne dà come esempio chi indovina password deboli in numero sufficiente a rinnovare la propria scorta di caselle di posta violate. Hal Varian ha distinto i sistemi la cui affidabilità dipende dall’anello più debole, dalla somma degli sforzi o dallo sforzo migliore; aggiungere persone rende il primo meno affidabile e il secondo di più. In ogni caso la probabilità di un attacco riuscito dipende da scelte che la tabella delle perdite attese tratta come dati.

**Chi paga.** La perdita attesa si calcola per qualcuno. Anderson ha osservato che molti fallimenti della sicurezza si spiegano con il fatto che chi custodisce un sistema non è chi ne sopporta il danno, e la domanda in fondo alla pagina ne esamina un caso.

## Significato e limiti {#limiti}

Il rischio completa la definizione della prima lezione. Questa stabilisce se un attacco esiste, mentre la perdita attesa indica quali attacchi affrontare per primi e quanto spendere. I suoi numeri sono però più affidabili dove contano meno, per le perdite piccole e frequenti, e meno affidabili dove contano di più, per quelle grandi e rare. Anderson descrive consulenti che elencano tutte le minacce immaginabili, attribuiscono loro probabilità nominali, trovano una perdita attesa superiore alle entrate della banca e la riducono fino alla cifra che giustifica il bilancio più alto che il responsabile della sicurezza ritiene politicamente possibile. Il suo consiglio è di distinguere, in ogni stima, la parte che viene dai dati, quella che viene dalle congetture e quella che viene dalla politica interna: tre livelli che lo stesso numero, una volta scritto in tabella, rende indistinguibili.

## Domanda: A chi spetta la perdita {#chi}

Negli Stati Uniti, secondo Anderson, la Federal Reserve ha recepito nella Regulation E l’orientamento della causa di Dorothy Judd contro Citibank: le banche rimborsano i prelievi contestati, a meno che dimostrino la frode del cliente. In Gran Bretagna, nei Paesi Bassi e in Norvegia le banche sostennero per anni che i propri sportelli erano infallibili, e che un cliente che denunciava un prelievo mai fatto sbagliava o mentiva. Come cambia, fra i due regimi, la perdita attesa che una banca calcola per le frodi agli sportelli, che cosa ne segue per l’investimento in sicurezza secondo il modello di Gordon e Loeb, e che cosa accade alla perdita dei clienti?

```risposta
Gli sportelli e gli attacchi possono essere gli stessi, mentre la perdita che entra nel calcolo della banca è diversa. Con la Regulation E il prelievo fraudolento è una perdita della banca, e compare per intero nella sua perdita attesa. Nel secondo regime è una perdita del cliente, e per la banca il valore di $L$ si riduce ai costi delle contestazioni e della reputazione.

Il limite della proposizione, $vL/e$, si riduce in proporzione, e con esso la somma che la banca ha ragione di investire: un investimento che conveniva quando la perdita era sua può non convenire più. La perdita complessiva non diminuisce: si trasferisce a chi non ha alcun modo di ridurla, perché il cliente non controlla gli sportelli né le procedure della banca. È il caso, descritto da Anderson, in cui chi custodisce un sistema non è chi ne sopporta il danno. La regola sull’onere della prova riporta la perdita su chi può prevenirla, e con essa l’interesse a farlo.
```

## Problema: L’investimento ottimale {#investire}

Supponiamo $S(z) = v^{\alpha z + 1}$, con $v = 0{,}5$, $L = 10^6$ euro e $\alpha = 10^{-5}$ per euro. Il lettore verifichi che $\ln S$ è convessa, calcoli la somma migliore $z^*$, la probabilità di violazione che ne risulta e il guadagno netto, e confronti $z^*$ con il limite della proposizione. Dica infine che cosa cambia con $\alpha = 10^{-6}$.

```svolgimento
**La convessità.** Si ha $\ln S(z) = (\alpha z + 1) \ln v$, che è lineare in $z$ e quindi convessa. Le tangenti coincidono con la funzione, e la prima disuguaglianza della dimostrazione diventa un’uguaglianza.

**La somma migliore.** La derivata del guadagno è

$$B'(z) = -S'(z)\, L - 1 = \alpha L \ln \frac{1}{v}\, S(z) - 1$$

In $z = 0$ vale $10^{-5} \cdot 10^6 \cdot 0{,}6931 \cdot 0{,}5 - 1 \approx 2{,}47$, che è positivo, sicché conviene investire. La derivata si annulla quando

$$S(z^*) = \frac{1}{\alpha L \ln(1/v)} = \frac{1}{10 \ln 2} \approx 0{,}1443$$

cioè quando $\alpha z^* + 1 = \ln 0{,}1443 / \ln 0{,}5 \approx 2{,}793$, e quindi $z^* \approx 179\,316$ euro.

**Il confronto.** La perdita attesa senza investimento è $vL = 500\,000$ euro, e il limite è $500\,000/e \approx 183\,940$ euro. La perdita attesa che resta è $0{,}1443 \cdot 10^6 \approx 144\,270$ euro, e il guadagno netto è $500\,000 - 144\,270 - 179\,316 \approx 176\,414$ euro. Con $s = 0{,}1443/0{,}5 \approx 0{,}2885$ si ha $s \ln(1/s) \approx 0{,}3586$, che è proprio $z^*/(vL)$, come vuole l’uguaglianza del primo punto: la somma è vicina al limite.

**Con $\alpha = 10^{-6}$.** In $z = 0$ la derivata vale $0{,}3466 - 1 < 0$: il primo euro investito riduce la perdita attesa di circa 35 centesimi, e i successivi di meno, perché $S$ è convessa. La somma migliore è $z^* = 0$. Le misure disponibili sono troppo poco efficaci perché convenga adottarle.
```
