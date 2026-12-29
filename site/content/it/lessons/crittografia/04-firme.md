---
titolo: Firme digitali
obiettivo: Definire la falsificazione di una firma, dimostrare perché la firma RSA dei libri di testo cade e perché il valore casuale di DSA non deve ripetersi, costruire una firma da una funzione di impronta e misurare che cosa costa usarla più di una volta.
simbolo: lucchetto
fonti: W. Diffie, M. E. Hellman, New Directions in Cryptography, IEEE Transactions on Information Theory 22 (6), 1976 | S. Goldwasser, S. Micali, R. L. Rivest, A Digital Signature Scheme Secure Against Adaptive Chosen-Message Attacks, SIAM Journal on Computing 17 (2), 1988 | L. Lamport, Constructing Digital Signatures from a One Way Function, SRI CSL-98, 1979 | M. Bellare, P. Rogaway, The Exact Security of Digital Signatures: How to Sign with RSA and Rabin, EUROCRYPT, 1996 | C. P. Schnorr, Efficient Signature Generation by Smart Cards, Journal of Cryptology 4 (3), 1991 | D. Pointcheval, J. Stern, Security Proofs for Signature Schemes, EUROCRYPT, 1996 | T. Pornin, RFC 6979, 2013 | NIST SP 800-208, 2020 | NIST FIPS 205, 2024 | Regulation (EU) No 910/2014 (eIDAS) | fail0verflow, Console Hacking 2010, 27C3, 2010 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3.5, 5.6.2, 5.7.2.3
---
Il lettore pensi alla propria firma autografa. Chiunque può confrontarla con un esemplare depositato, e tuttavia la imita male chi non ha la sua mano. La firma digitale chiede qualcosa di più strano: che l’esemplare sia pubblico, consultabile da tutti, e che da esso non si ricavi il modo di produrre la firma. Un oggetto che tutti possono controllare e uno solo può fabbricare sembra contraddittorio, e vedremo che la contraddizione si scioglie soltanto a patto di stare molto attenti a che cosa si firma e a come.

Un codice di autenticazione convince soltanto chi possiede la chiave, e chi la possiede potrebbe aver prodotto l’etichetta da sé. Whitfield Diffie e Martin Hellman proposero nel 1976 un oggetto diverso: una **firma digitale** che soltanto il titolare di una chiave privata sa produrre e che chiunque sa verificare con la chiave pubblica corrispondente. Anderson la presenta come l’ultima delle primitive dell’oracolo: il folletto firma soltanto per un titolare, e verifica per chiunque. La verifica non richiede segreti, e per questo una firma si può controllare anche a distanza di anni, da persone che il firmatario non conosce. La lezione sulla chiave pubblica nelle Origini ha mostrato come RSA realizzò per primo l’idea; qui si guarda a che cosa significa che una firma sia sicura.

Shafi Goldwasser, Silvio Micali e Ronald Rivest diedero la definizione nel 1988. L’avversario conosce la chiave pubblica, ottiene la firma di messaggi a sua scelta, scegliendo ciascuno dopo aver visto le firme precedenti, e vince se presenta una firma valida di un messaggio che non ha fatto firmare. Lo schema è **non falsificabile** se nessun avversario efficiente vince con probabilità non trascurabile. È il gioco della lezione precedente con la verifica pubblica, e come quello non chiede al messaggio falso di avere un senso.

## La firma dei libri di testo {#rsa}

Nella forma più semplice la firma RSA di un messaggio $m$, un numero minore del modulo $N$, è $\sigma = m^d \bmod N$, e si verifica controllando che $\sigma^e \equiv m \pmod{N}$.

**Proposizione 1.** La firma RSA dei libri di testo si falsifica in due modi. Senza alcuna firma, l’avversario sceglie un $\sigma$ qualsiasi e pone $m = \sigma^e \bmod N$: la coppia $(m, \sigma)$ è valida. Con le firme $\sigma_1$ e $\sigma_2$ di $m_1$ e $m_2$, il prodotto $\sigma_1 \sigma_2 \bmod N$ è una firma valida di $m_1 m_2 \bmod N$.

*Dimostrazione.* Nel primo caso $\sigma^e \equiv m$ per costruzione. Nel secondo
$$(\sigma_1 \sigma_2)^e = \sigma_1^e \, \sigma_2^e \equiv m_1 m_2 \pmod{N},$$
perché l’elevamento alla potenza $e$ rispetta il prodotto. In nessuno dei due casi l’avversario usa la chiave privata.

∎

La firma rispetta la struttura del gruppo, ed è proprio questo rispetto a tradirla: un omomorfismo trasporta le operazioni da una parte all’altra, e chi conosce due firme ne fabbrica una terza senza aver mai visto la chiave. Il primo messaggio è casuale, il secondo è il prodotto di due messaggi firmati, ma il gioco non chiede altro. Anderson nota che per questo si firma l’impronta del messaggio e non il messaggio: oltre a firmare testi di qualsiasi lunghezza, si toglie all’avversario la struttura algebrica dello schema. Mihir Bellare e Phillip Rogaway dimostrarono che firmare con RSA un’impronta che copre tutto l’insieme dei numeri modulo $N$ è sicuro nel modello dell’oracolo casuale della lezione sulle funzioni di impronta, se invertire RSA è difficile, e nel 1996 proposero PSS, che aggiunge all’impronta un valore casuale e ha una dimostrazione più stretta. PSS è oggi fra gli schemi della norma PKCS #1.

## Una firma da una funzione di impronta {#lamport}

Leslie Lamport descrisse nel 1979 una firma che richiede soltanto una funzione di impronta. Anderson la presenta così: la chiave privata sono 512 valori casuali di 256 bit, due per ciascuno dei 256 bit dell’impronta del messaggio, e la chiave pubblica sono le loro impronte. Per firmare un messaggio se ne calcola l’impronta e, per ogni posizione, si rivela il primo valore della coppia se il bit è $0$, il secondo se è $1$. Chi verifica calcola l’impronta di ogni valore rivelato e la confronta con la chiave pubblica. Le dimensioni sono grandi per gli standard delle firme basate sui numeri: la chiave privata occupa 16 kibibyte e ogni firma 8, contro poche centinaia di byte di una firma RSA. Anderson aggiunge che si può pubblicare come chiave la sola radice di un albero di impronte, di cui si dirà più avanti.

**Proposizione 2.** Se la chiave firma un solo messaggio, chi falsifica la firma di un messaggio con un’impronta diversa trova una controimmagine di uno dei valori pubblici.

*Dimostrazione.* L’impronta del messaggio falso differisce da quella del messaggio firmato in almeno una posizione $i$. Per quella posizione la firma falsa deve contenere il valore che la firma vera non ha rivelato, e un valore che lo sostituisca deve avere la stessa impronta del valore pubblico corrispondente. L’avversario conosce soltanto quell’impronta: ciò che presenta è una sua controimmagine.

∎

Ogni firma mette in vetrina metà della chiave privata, e una seconda firma con la stessa chiave rivela altri valori, e ogni posizione nella quale le due impronte differiscono ha ormai entrambi i valori scoperti. Dopo $s$ firme su impronte casuali, il valore che serve in una posizione è stato rivelato a meno che tutte le $s$ impronte avessero l’altro bit, cosa che accade con probabilità $2^{-s}$. Le posizioni sono indipendenti, e un messaggio nuovo si firma con i soli valori rivelati con probabilità
$$\left(1 - 2^{-s}\right)^{n}$$
per impronte di $n$ bit. L’esperimento ripete le firme e cerca di firmare un messaggio nuovo.

```esperimento nome=lamport
La probabilità di firmare un messaggio nuovo con i soli valori rivelati da firme precedenti fatte con la stessa chiave. Con una firma la falsificazione richiede una controimmagine; con poche firme la probabilità sale rapidamente.
```

La probabilità vale per un messaggio dato. Chi falsifica può però provare molti messaggi, cambiandone qualche parola, finché uno ha un’impronta che si firma con i valori disponibili: il problema in fondo alla pagina mostra che con impronte di 256 bit e cinque firme bastano poche migliaia di tentativi. La firma è perciò **monouso**. Ralph Merkle mostrò come costruirne una per molti messaggi: si generano molte chiavi monouso e si pubblica come chiave pubblica la radice dell’albero delle loro impronte, in cui ogni nodo è l’impronta dei suoi figli; una firma comprende allora la firma monouso e il cammino che lega la sua chiave alla radice. Gli schemi che ne derivano sono normati dal NIST: LMS e XMSS nel 2020, che chiedono a chi firma di ricordare quali chiavi ha già usato, e SLH-DSA nel 2024, che sceglie le chiavi in modo da non dover ricordare nulla. Le loro dimostrazioni si fondano soltanto sulla funzione di impronta, ed è la ragione per cui li si considera adatti a resistere ai calcolatori quantistici.

## Il valore da non ripetere {#dsa}

La firma DSA, che Anderson descrive come l’esempio classico di firma casuale, lavora in un gruppo di ordine primo $q$ generato da $g$; la chiave privata è $x$ e quella pubblica $y = g^x$. Per firmare l’impronta $h$ di un messaggio si sceglie un valore casuale $k$ e si calcolano
$$r = (g^k \bmod p) \bmod q, \qquad s = \frac{h - x r}{k} \bmod q.$$

**Proposizione 3.** Se due messaggi con impronte $h_1 \neq h_2$ sono firmati con lo stesso $k$, chi vede le due firme calcola la chiave privata.

*Dimostrazione.* Lo stesso $k$ dà lo stesso $r$, e le due firme soddisfano $s_1 k \equiv h_1 - x r$ e $s_2 k \equiv h_2 - x r \pmod{q}$. Sottraendo, $(s_1 - s_2) k \equiv h_1 - h_2$; poiché $h_1 \neq h_2$, anche $s_1 \neq s_2$, e
$$k \equiv \frac{h_1 - h_2}{s_1 - s_2}, \qquad x \equiv \frac{h_1 - s_1 k}{r} \pmod{q}.$$
Tutte le quantità a destra sono pubbliche.

∎

Il lettore riconoscerà la geometria del codice usato una volta, nella lezione precedente: una firma lascia la chiave nascosta fra molte possibilità, mentre due firme con lo stesso $k$ formano un sistema lineare che la determina, come due punti determinano una retta. Il caso più noto riguardò la PlayStation 3. Nel dicembre del 2010 il gruppo fail0verflow mostrò che Sony firmava i programmi autorizzati con la variante di DSA sulle curve ellittiche usando sempre lo stesso $k$, e ne ricavò la chiave privata: chiunque poteva da allora firmare programmi che la console accettava. Anche un $k$ diverso ma prevedibile, o di cui si conoscono alcuni bit, permette di ricavare la chiave con più firme. Il rimedio oggi raccomandato toglie al generatore casuale la responsabilità: Thomas Pornin descrisse nel 2013 come ricavare $k$ dalla chiave privata e dall’impronta del messaggio con una funzione pseudocasuale, e la firma EdDSA fa lo stesso per costruzione. Il valore resta imprevedibile per chi non ha la chiave, e due messaggi diversi danno valori diversi.

La Proposizione 3 ha un risvolto positivo, che serve a dimostrare la sicurezza. La firma di Claus Schnorr, del 1989, ha la stessa struttura: un impegno $g^k$, una sfida ricavata dall’impronta del messaggio e dell’impegno, una risposta lineare in $k$ e nella chiave. David Pointcheval e Jacques Stern dimostrarono nel 1996 che è non falsificabile nel modello dell’oracolo casuale, se il logaritmo discreto è difficile, con un argomento detto della biforcazione: si fa ripetere all’avversario la stessa esecuzione, con le stesse scelte casuali, cambiando soltanto la risposta dell’oracolo alla domanda decisiva. Se l’avversario falsifica entrambe le volte, si hanno due firme con lo stesso impegno e sfide diverse, e la chiave si ricava come nella dimostrazione della Proposizione 3. Ciò che per chi firma è un errore fatale diventa, nelle mani di chi dimostra, il modo di trasformare un falsario in un risolutore del logaritmo discreto. EdDSA discende dalla firma di Schnorr.

## Significato e limiti {#limiti}

La non falsificabilità riguarda lo schema. Una firma dice che chi possiede la chiave privata ha firmato, e non chi la possedeva in quel momento né se l’ha usata di propria volontà. Anderson ricorda il negozio della mafia della lezione sulle impronte, che fa firmare a un cliente un ordine e ne presenta un altro con la stessa impronta, e più in generale che la chiave sta su un apparato che può essere rubato, infettato o usato da altri. La lezione «Di chi ci si fida» nei Fondamenti ha mostrato il problema inverso: una firma valida con una chiave il cui legame con una persona è garantito male.

Una firma eredita anche le debolezze della funzione di impronta che usa: chi trova due messaggi con la stessa impronta fa firmare l’uno e presenta l’altro, come accadde con MD5 e i certificati. Il diritto, da parte sua, tiene conto di queste ipotesi. Il regolamento europeo eIDAS del 2014 dà a una firma elettronica qualificata l’effetto giuridico di una firma autografa, e chiama qualificata una firma creata con un dispositivo che ha requisiti precisi di custodia della chiave e basata su un certificato rilasciato da un prestatore sottoposto a vigilanza: la garanzia giuridica si appoggia proprio sulle condizioni che la non falsificabilità lascia fuori.

## Domanda: Firma e codice di autenticazione {#ripudio}

Una banca riceve un ordine di pagamento autenticato. Che cosa può dimostrare la banca a un giudice se l’ordine porta un’etichetta di un codice con chiave condivisa con il cliente, che cosa se porta una firma digitale del cliente, e quale ipotesi resta necessaria nel secondo caso?

```risposta
**Con il codice.** L’etichetta prova alla banca che l’ordine viene da chi conosce la chiave, ma la chiave la conoscono sia il cliente sia la banca. Davanti a un giudice la banca non può escludere di averla prodotta da sé: chi può verificare può anche etichettare, e il codice non distingue fra le due parti.

**Con la firma.** La firma si verifica con la chiave pubblica del cliente e si produce soltanto con la chiave privata, che la banca non possiede. La banca può mostrare a un terzo che l’ordine è stato firmato con la chiave privata del cliente, e la non falsificabilità esclude che l’abbia prodotto lei.

**L’ipotesi.** Resta da dimostrare che la chiave privata era sotto il controllo del cliente e che è stata usata con la sua volontà. Se la chiave sta su un apparato infettato, o è custodita da un servizio, la firma prova l’uso della chiave e non la volontà della persona. Per questo le norme sulle firme legano il loro valore al modo in cui la chiave è conservata e al certificato che la associa alla persona.
```

## Problema: Cinque firme di troppo {#monouso}

Una chiave di Lamport per impronte di 256 bit ha firmato per errore $s$ messaggi diversi. Il lettore calcoli la probabilità che un messaggio scelto a caso si firmi con i soli valori rivelati per $s = 2, 3, 4, 5$ e $8$, e quanti messaggi deve provare in media chi falsifica, cambiandone qualche parola, prima di trovarne uno che si firma.

```svolgimento
**La probabilità.** Per la formula della lezione vale $(1 - 2^{-s})^{256}$. Con $s = 2$ è $0{,}75^{256} \approx 1{,}0 \cdot 10^{-32}$; con $s = 3$ circa $1{,}4 \cdot 10^{-15}$; con $s = 4$ circa $6{,}7 \cdot 10^{-8}$; con $s = 5$ circa $3{,}0 \cdot 10^{-4}$; con $s = 8$ circa $0{,}37$, cioè quasi $e^{-1}$, perché $(1 - 1/256)^{256}$ si avvicina a $1/e$.

**I tentativi.** Ogni messaggio provato riesce con quella probabilità, indipendentemente dagli altri, e il numero medio di tentativi è il suo inverso: circa $10^{32}$ con due firme, $7 \cdot 10^{14}$ con tre, $1{,}5 \cdot 10^{7}$ con quattro, circa $3400$ con cinque, meno di tre con otto. Già con quattro firme la falsificazione è alla portata di un calcolatore personale, e con cinque richiede meno di un secondo.
```
