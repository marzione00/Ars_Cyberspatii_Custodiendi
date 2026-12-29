---
titolo: Modello simbolico e modello computazionale
obiettivo: Confrontare le due descrizioni della crittografia usate nel sito, dimostrare un teorema che le collega e riconoscerne le condizioni, misurare quanto rivela la lunghezza di un testo cifrato e vedere come un cifrario malleabile riapre l’attacco di Lowe contro il protocollo corretto.
simbolo: varco
fonti: D. Dolev, A. C. Yao, On the Security of Public Key Protocols, IEEE Transactions on Information Theory 29 (2), 1983 | M. Abadi, P. Rogaway, Reconciling Two Views of Cryptography (The Computational Soundness of Formal Encryption), IFIP TCS, 2000; Journal of Cryptology 15 (2), 2002 | J. Black, P. Rogaway, T. Shrimpton, Encryption-Scheme Security in the Presence of Key-Dependent Messages, SAC, 2002 | P. Adão, G. Bana, J. Herzog, A. Scedrov, Soundness of Formal Encryption in the Presence of Key-Cycles, ESORICS, 2005 | B. Warinschi, A Computational Analysis of the Needham-Schroeder-(Lowe) Protocol, CSFW, 2003 | D. Micciancio, B. Warinschi, Soundness of Formal Encryption in the Presence of Active Adversaries, TCC, 2004 | M. Backes, B. Pfitzmann, Limits of the Cryptographic Realization of Dolev-Yao-Style XOR, ESORICS, 2005 | C. V. Wright, L. Ballard, S. E. Coull, F. Monrose, G. M. Masson, Spot Me if You Can: Uncovering Spoken Phrases in Encrypted VoIP Conversations, IEEE Symposium on Security and Privacy, 2008 | E. Rescorla, RFC 8446, The Transport Layer Security (TLS) Protocol Version 1.3, 2018, §5.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §5.3
---
La stessa partita a scacchi si può descrivere mossa per mossa oppure, con fatica enorme, come il movimento di innumerevoli atomi di legno e di aria. Le due descrizioni non si contraddicono, e tuttavia la prima tace di molte cose che la seconda contiene: per esempio, che un pezzo può scivolare via dalla sua casella senza che nessun giocatore l’abbia mosso. La descrizione di alto livello è utile proprio perché tace, e resta fedele finché ciò che tace non accade. Questa lezione mette a confronto due descrizioni della crittografia a livelli diversi e cerca le condizioni alle quali la più alta resta fedele alla più bassa.

Il primo modulo ha esaminato i protocolli supponendo una crittografia perfetta: un messaggio cifrato si apre soltanto con la chiave, e l’avversario, padrone della rete, compone i messaggi con le regole di deduzione proposte da Danny Dolev e Andrew Yao nel 1983. Le lezioni di questa parte hanno invece trattato i cifrari come algoritmi su sequenze di bit, attaccati da avversari con tempo limitato, e hanno misurato la sicurezza con una probabilità. Nel 2000 Martín Abadi e Phillip Rogaway richiamarono l’attenzione sulla distanza fra le due descrizioni, che chiamarono scomoda: una dimostrazione nel modello simbolico dice qualcosa di un sistema reale soltanto se si sa quali proprietà dei cifrari la rendono valida.

La lezione confronta i due modelli, dimostra un teorema che li collega e ne esamina le tre condizioni che nella pratica vengono a mancare più spesso: la lunghezza, le chiavi che cifrano sé stesse, la malleabilità.

## Due descrizioni della cifratura {#descrizioni}

Nel modello simbolico i messaggi sono termini: nomi, valori freschi, chiavi, coppie e cifrature $\{M\}_K$. L’avversario conosce ciò che ha visto e ciò che ne deduce: separa le coppie, compone termini nuovi, apre $\{M\}_K$ se possiede $K$. Le cifrature con chiavi che non possiede restano per lui oggetti opachi, e un termine è segreto se nessuna sequenza di regole lo produce. La ricerca del laboratorio, come ProVerif e Tamarin, esplora queste deduzioni in modo automatico e trova errori di logica come quello di Lowe.

Nel modello computazionale la cifratura è un algoritmo probabilistico che trasforma sequenze di bit in sequenze di bit, l’avversario è un qualunque algoritmo efficiente, e la sicurezza è un limite al vantaggio, come nella prima lezione di questa parte. Le dimostrazioni sono riduzioni, scritte a mano e spesso lunghe, e il loro enunciato dice esattamente che cosa si suppone del cifrario.

Le due descrizioni divergono in punti precisi. Una sequenza di bit ha una lunghezza, che il cifrario di solito conserva. Una sequenza di bit può essere qualunque cosa, anche la chiave con cui la si cifra. Un algoritmo efficiente, infine, può trasformare un testo cifrato in un altro senza aprirlo, se lo schema lo consente, mentre nel modello simbolico $\{M\}_K$ si costruisce soltanto conoscendo $K$.

## Un teorema di corrispondenza {#corrispondenza}

Abadi e Rogaway associano a ogni espressione simbolica una **forma**, nella quale ogni cifratura sotto una chiave che l’avversario non ricava è sostituita da una casella vuota. Due espressioni con la stessa forma, a meno di rinominare le chiavi, sono equivalenti per l’avversario simbolico. È la pagina vista attraverso il censore: alcune righe annerite, delle quali si vede soltanto il posto che occupano. Il loro teorema afferma che, per un cifrario che nasconde il contenuto, la chiave usata, le ripetizioni e la lunghezza, e per espressioni prive di cicli, l’equivalenza simbolica implica l’indistinguibilità computazionale. Gli autori accennano a una variante nella quale la casella ricorda la chiave e la lunghezza; la proposizione seguente ne tratta il caso, che richiede soltanto l’indistinguibilità della prima lezione.

Si scrive $K \to K'$ quando $K'$ compare dentro una cifratura sotto $K$; le chiavi **nascoste** sono quelle che l’avversario simbolico non ricava dall’espressione. Nel gioco con due oracoli, un avversario chiede la cifratura di coppie di messaggi della stessa lunghezza e riceve sempre la cifratura del primo, oppure sempre quella del secondo, con una chiave che non conosce; il suo vantaggio è la differenza fra le probabilità che risponda 1 nei due casi.

**Proposizione 1.** Sia $E$ un’espressione nella quale la relazione $\to$ ristretta alle $h$ chiavi nascoste non ha cicli, e sia $E'$ l’espressione ottenuta sostituendo il contenuto di ogni cifratura sotto una chiave nascosta con una sequenza di zeri della stessa lunghezza. Se il cifrario è indistinguibile nel gioco con due oracoli, per ogni avversario $A$ che distingue $E$ da $E'$ esiste un avversario $B$, di tempo simile, tale che
$$\mathrm{Adv}(A) \le h \cdot \mathrm{Adv}_{\text{ind}}(B).$$

*Dimostrazione.* Poiché non ci sono cicli, le chiavi nascoste si possono ordinare $K_1, \dots, K_h$ in modo che $K_j \to K_i$ implichi $j < i$: ogni chiave compare soltanto dentro cifrature sotto chiavi che la precedono. Sia $H_i$ l’espressione nella quale sono stati azzerati i contenuti delle cifrature sotto $K_1, \dots, K_i$; allora $H_0 = E$ e $H_h = E'$.

L’avversario $B_i$ riceve l’oracolo, la cui chiave ignota fa la parte di $K_i$, e sceglie da sé tutte le altre chiavi. Costruisce l’espressione dall’interno verso l’esterno: le cifrature sotto $K_j$ con $j < i$ contengono zeri, quelle sotto $K_j$ con $j > i$ e sotto le chiavi ricavabili le calcola con le chiavi che conosce, e per ogni cifratura sotto $K_i$ con contenuto $m$ chiede all’oracolo la coppia $(m, 0^{|m|})$. Il valore di $K_i$ non gli serve mai: per l’ordine scelto $K_i$ compare soltanto dentro cifrature sotto $K_1, \dots, K_{i-1}$, già azzerate, e, essendo nascosta, non compare in chiaro né sotto una chiave ricavabile. Con l’oracolo del primo messaggio $B_i$ produce $H_{i-1}$, con quello del secondo $H_i$; consegna il risultato ad $A$ e ne ripete la risposta. La differenza fra le probabilità che $A$ risponda 1 su $H_{i-1}$ e su $H_i$ è quindi il vantaggio di $B_i$, e sommando le $h$ differenze, con $B$ il più efficace fra i $B_i$, si ottiene la disuguaglianza.

∎

Due espressioni con la stessa forma, nella quale le caselle ricordano chiave e lunghezza, hanno lo stesso $E'$ a meno di rinominare chiavi casuali, e la proposizione le rende indistinguibili. La dimostrazione mostra anche dove servono le ipotesi. Se $K \to K$, l’avversario $B$ dovrebbe chiedere all’oracolo la cifratura di un messaggio che contiene la chiave dell’oracolo stesso, che non conosce, e l’argomento si interrompe. Gli zeri devono avere la lunghezza del contenuto, perché l’oracolo accetta soltanto coppie della stessa lunghezza. L’avversario, infine, osserva soltanto, mentre in un protocollo invia anche messaggi. Le tre sezioni seguenti esaminano queste tre condizioni.

## La lunghezza {#lunghezza}

Anderson ricorda, presentando i giochi di sicurezza, che i due messaggi devono avere la stessa lunghezza perché i cifrari non la nascondono. Un modello simbolico che non registra la lunghezza promette quindi più di quanto il cifrario mantenga. La distanza ha avuto conseguenze misurabili: nel 2007 Charles Wright e i suoi colleghi riconobbero la lingua di conversazioni telefoniche cifrate su Internet dalla sola lunghezza dei pacchetti, prodotti da codificatori a velocità variabile, e nel 2008 riconobbero intere frasi, con una precisione media del 50% e superiore al 90% per alcune. Il rimedio è il **riempimento**: TLS 1.3 consente di allungare ogni record con zeri, e la RFC 8446 lascia alle applicazioni la scelta di quanto allungarlo.

Si supponga che un servizio invii uno di $N$ messaggi, tutti con la stessa probabilità, di lunghezze $1, 2, \dots, N$ byte, e che l’avversario, vista la lunghezza, scelga uno dei messaggi compatibili.

**Proposizione 2.** Sia $N$ multiplo di $b$. Con il riempimento fino al multiplo di $b$ successivo l’avversario riconosce il messaggio con probabilità $1/b$; con un riempimento casuale uniforme da $0$ a $b - 1$ byte, con probabilità
$$\frac{1}{b} + \frac{b-1}{Nb}.$$
In entrambi i casi il riempimento medio è di $(b-1)/2$ byte.

*Dimostrazione.* Se alla lunghezza osservata $\ell$ corrispondono $n_\ell$ messaggi ugualmente probabili, l’avversario indovina con probabilità $1/n_\ell$, e la probabilità complessiva è la somma dei termini $\Pr[\ell]/n_\ell$. Nel primo caso le lunghezze osservate sono gli $N/b$ multipli di $b$, ciascuno con $b$ messaggi e probabilità $b/N$, e la somma vale $(N/b) \cdot (b/N) \cdot (1/b) = 1/b$. Nel secondo, ogni coppia di messaggio e riempimento ha probabilità $1/(Nb)$, e a ogni messaggio compatibile con $\ell$ corrisponde un solo riempimento: dunque $\Pr[\ell] = n_\ell/(Nb)$, e ogni lunghezza possibile contribuisce $1/(Nb)$. Le lunghezze possibili vanno da $1$ a $N + b - 1$, e la somma vale $(N + b - 1)/(Nb)$. Il riempimento medio è $(b-1)/2$ nel secondo caso per costruzione, e nel primo perché ogni gruppo di $b$ lunghezze consecutive riceve i riempimenti $b-1, b-2, \dots, 0$.

∎

A parità di costo il riempimento casuale rivela di più, perché le lunghezze estreme, come $1$ o $N + b - 1$, identificano il messaggio. L’esperimento gioca la partita con i due riempimenti.

```esperimento nome=lunghezza
La probabilità che l’avversario riconosca il messaggio dalla lunghezza del testo cifrato, al crescere del blocco di riempimento. La scelta del riempimento permette di confrontare il multiplo con il caso.
```

Ogni byte di riempimento costa banda. Il caso estremo, tutti i messaggi portati alla lunghezza massima, nasconde ogni differenza al prezzo più alto; la scelta dipende da quanti messaggi distinti un’applicazione invia e da quanto vale distinguerli.

## Le chiavi che cifrano sé stesse {#cicli}

Una chiave che cifra sé stessa è un cappio, e come ogni cappio mette in difficoltà le dimostrazioni che procedono per livelli: la dimostrazione della Proposizione 1 ordinava le chiavi dall’esterno verso l’interno, e un cappio non ha un esterno. Nel modello simbolico $\{K\}_K$ non rivela $K$, perché per aprirlo serve $K$. Nel modello computazionale l’indistinguibilità non dice nulla di un messaggio che dipende dalla chiave, perché nel gioco i messaggi li sceglie chi la chiave non la conosce. Abadi e Rogaway osservano che il loro teorema non permette di confrontare $\{0\}_K$ con $\{K\}_K$, e la Proposizione 1 mostra il punto in cui l’argomento si ferma. Si può anzi modificare un cifrario indistinguibile in modo che, quando il messaggio coincide con la chiave, il testo cifrato sia la chiave stessa: il nuovo cifrario resta indistinguibile, perché un avversario capace di chiedere la cifratura della chiave la conoscerebbe già, e tuttavia $\{K\}_K$ la consegna a chiunque.

Nel 2002 John Black, Rogaway e Thomas Shrimpton definirono per questi casi una sicurezza più forte, per i messaggi che dipendono dalla chiave, e la separarono dall’indistinguibilità ordinaria. Nel 2005 Pedro Adão, Gergei Bana, Jonathan Herzog e Andre Scedrov dimostrarono che con questa sicurezza il teorema di corrispondenza vale anche in presenza di cicli. I cicli compaiono anche in sistemi progettati con cura: nel 2001 Jan Camenisch e Anna Lysyanskaya li usarono di proposito in un sistema di credenziali anonime, che chiedeva appunto un cifrario sicuro anche con le chiavi cifrate in cerchio.

## Un avversario che interviene {#malleabilita}

Il teorema di Abadi e Rogaway riguarda un avversario che osserva. In un protocollo l’avversario invia anche messaggi, e il modello simbolico gli vieta di costruire una cifratura senza la chiave. Nel protocollo di Needham e Schroeder con la correzione di Lowe, esaminato nella prima lezione del primo modulo, i messaggi sono tre.

1. $A \to B : \{N_a, A\}_{pk(B)}$
2. $B \to A : \{N_a, N_b, B\}_{pk(A)}$
3. $A \to B : \{N_b\}_{pk(B)}$

La ricerca del laboratorio non trova attacchi né al segreto di $N_b$ né alle due autenticazioni.

Si realizzi ora la cifratura a chiave pubblica con una variante dello schema di ElGamal visto nella lezione sullo scambio di chiavi, nella quale la quantità $y_X^{\,a}$ passa per una funzione di impronta $H$ e si somma al messaggio bit per bit: $\{M\}_{pk(X)} = \left(g^a, H(y_X^{\,a}) \oplus M\right)$, con $a$ casuale e $y_X$ la chiave pubblica di $X$. Con $H$ trattata come oracolo casuale lo schema è indistinguibile sotto le ipotesi di quella lezione, ed è **malleabile**: chi somma una sequenza $\Delta$ alla seconda componente ottiene la cifratura di $M \oplus \Delta$ senza conoscere $M$. Nel 2003 Bogdan Warinschi, da un’idea di Jonathan Millen, descrisse un attacco alla versione corretta che sfrutta questa proprietà.

L’avversario $I$, un utente registrato, riceve da $A$ l’apertura di una sessione con sé, $\{N_a, A\}_{pk(I)}$, e la ricifra per $B$ come nell’attacco di Lowe. La risposta di $B$, $\{N_a, N_b, B\}_{pk(A)}$, ha i tre campi in posizioni note: $I$ somma alla parte del nome la sequenza $B \oplus I$ e consegna ad $A$ la cifratura di $(N_a, N_b, I)$, che $A$ accetta come risposta di $I$. $A$ invia allora $\{N_b\}_{pk(I)}$, e $I$ apprende $N_b$ e conclude la sessione con $B$ a nome di $A$. Il nome aggiunto da Lowe serviva a impedire proprio questa sostituzione, e la malleabilità la rende di nuovo possibile.

La scatola sigillata del modello simbolico, nella realtà, si lascia ritoccare dall’esterno: l’avversario non legge il nome, e tuttavia lo cambia. Warinschi dimostrò anche che il protocollo corretto è sicuro con un cifrario indistinguibile sotto attacchi con testo cifrato scelto, la nozione che esclude queste trasformazioni. Nel 2004 Daniele Micciancio e Warinschi estesero il teorema di corrispondenza agli avversari che intervengono, con la stessa ipotesi sul cifrario. Nel 2005 Michael Backes e Birgit Pfitzmann dimostrarono che l’operazione XOR non si può aggiungere a un modello simbolico con la generalità ottenuta per cifrature e firme, se non contro avversari che osservano soltanto.

## Che cosa ne segue {#conseguenze}

Una dimostrazione simbolica afferma che, se le primitive si comportano come dicono le regole, il protocollo non ha errori di logica. I teoremi di corrispondenza indicano quali proprietà computazionali bastano perché le regole siano rispettate: la sicurezza sotto testo cifrato scelto contro la malleabilità, quella per i messaggi dipendenti dalla chiave contro i cicli, la lunghezza nascosta oppure registrata nel modello. Senza queste proprietà il risultato simbolico resta utile per gli errori di logica, come quello di Lowe, che non dipende dal cifrario, e tace sugli attacchi che lavorano sui bit.

La seconda strada evita la distanza lavorando direttamente nel modello computazionale, come fa CryptoVerif, citato nella lezione precedente. Per la bozza di TLS 1.3 Karthikeyan Bhargavan, Bruno Blanchet e Nadim Kobeissi costruirono nel 2017 sia un modello simbolico con ProVerif sia una dimostrazione computazionale con CryptoVerif, e i due risultati si completano. Il laboratorio di questo sito lavora nel modello simbolico: quando la sua ricerca non trova attacchi, il risultato vale per cifrari che soddisfano le ipotesi di questa lezione.

## Domanda: Una chiave cifrata con sé stessa {#ciclo}

Un sistema conserva il valore $\{K\}_K$ accanto ai dati cifrati con $K$, e la ricerca del laboratorio direbbe che $K$ resta segreta. Il lettore spieghi perché il risultato è corretto nel modello simbolico, perché la Proposizione 1 non lo trasferisce al cifrario reale anche quando questo è indistinguibile, e quale proprietà del cifrario servirebbe.

```risposta
**Nel modello simbolico.** L’unica regola che apre $\{K\}_K$ richiede $K$, e nessun altro termine visibile contiene $K$ in chiaro o sotto una chiave ricavabile; nessuna sequenza di deduzioni produce quindi $K$, e il risultato della ricerca è corretto per le regole che applica.

**Perché la proposizione non basta.** La relazione fra le chiavi contiene il ciclo $K \to K$. Nella dimostrazione l’avversario $B$ dovrebbe chiedere all’oracolo la cifratura di un messaggio che contiene la chiave dell’oracolo, che non conosce, e l’argomento si ferma. L’indistinguibilità, del resto, non dice nulla dei messaggi che dipendono dalla chiave: un cifrario modificato per restituire la chiave in chiaro quando la cifra resta indistinguibile e consegna $K$ a chi legge il file.

**La proprietà che serve.** Occorre un cifrario sicuro per i messaggi che dipendono dalla chiave, nel senso di Black, Rogaway e Shrimpton; con questa ipotesi Adão, Bana, Herzog e Scedrov estendono il teorema di corrispondenza ai cicli. In pratica conviene evitare il ciclo, cifrando $K$ con una chiave diversa.
```

## Problema: Quaranta risposte {#riempimento}

Un servizio risponde con uno di 40 messaggi, ugualmente probabili, di lunghezze da 1 a 40 byte. Il lettore calcoli la probabilità che l’avversario riconosca il messaggio con il riempimento fino a un multiplo di 8 byte e con quello casuale da 0 a 7 byte, il riempimento medio nei due casi, e il blocco più piccolo che con il riempimento a multipli porta la probabilità sotto $0{,}1$.

```svolgimento
**I due riempimenti.** Il numero 40 è multiplo di 8, e la Proposizione 2 dà $1/8 = 0{,}125$ per il riempimento a multipli: le lunghezze osservate sono 8, 16, 24, 32 e 40, ciascuna con otto messaggi. Per quello casuale dà $1/8 + 7/320 = 47/320 \approx 0{,}147$, con 47 lunghezze possibili, da 1 a 47. Il riempimento medio è di $3{,}5$ byte in entrambi i casi.

**Il blocco più piccolo.** Con blocco $b$ le lunghezze osservate sono $\lceil 40/b \rceil$, e la probabilità vale $\lceil 40/b \rceil / 40$. Scende sotto $0{,}1$ quando le lunghezze osservate sono al più 3, cioè per $b \ge 14$: con $b = 13$ sono ancora 4 e la probabilità è esattamente $0{,}1$. Con $b = 14$ i gruppi sono da 14, 14 e 12 messaggi, la probabilità è $3/40 = 0{,}075$ e il riempimento medio sale a $272/40 = 6{,}8$ byte.

**Il confronto.** Portare ogni messaggio a 40 byte lascia una sola lunghezza osservabile e una probabilità di $1/40 = 0{,}025$, pari a una scelta a caso, con un riempimento medio di $19{,}5$ byte.
```
