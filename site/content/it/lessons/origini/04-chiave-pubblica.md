---
titolo: La chiave pubblica
obiettivo: Ricostruire come cadde la convinzione che due interlocutori debbano condividere un segreto prima di comunicare, misurare il vantaggio degli enigmi di Merkle e il suo limite, e seguire il passaggio dai concetti di Diffie e Hellman alla costruzione di RSA.
simbolo: lucchetto
fonti: J. H. Ellis, The Possibility of Secure Non-Secret Digital Encryption, CESG, 1970 | C. C. Cocks, A Note on Non-Secret Encryption, CESG, 1973 | M. J. Williamson, Non-Secret Encryption Using a Finite Field, CESG, 1974 | J. H. Ellis, The History of Non-Secret Encryption, CESG, 1997 | R. C. Merkle, Secure Communications Over Insecure Channels, Communications of the ACM 21 (4), 1978, pp. 294–299 | W. Diffie, M. E. Hellman, New Directions in Cryptography, IEEE Transactions on Information Theory 22 (6), 1976, pp. 644–654 | R. L. Rivest, A. Shamir, L. Adleman, A Method for Obtaining Digital Signatures and Public-Key Cryptosystems, Communications of the ACM 21 (2), 1978, pp. 120–126 | M. Gardner, A New Kind of Cipher That Would Take Millions of Years to Break, Scientific American 237 (2), 1977 | D. Atkins, M. Graff, A. K. Lenstra, P. C. Leyland, The Magic Words are Squeamish Ossifrage, ASIACRYPT 1994 | B. Barak, M. Mahmoody, Merkle Puzzles Are Optimal, CRYPTO 2009 | R. Anderson, Security Engineering, 3rd ed., 2020, ch. 5, p. 205 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§2.3, 21.4
---
Fino agli anni Settanta sembrava evidente che due persone non potessero comunicare in segreto senza aver prima condiviso qualcosa che l’avversario non conosce: una chiave, un libro di codici, l’impostazione di una macchina. La chiave andava portata da un corriere, e con il numero degli interlocutori crescevano il costo e il rischio, come si è visto nella lezione sui server fidati. James Ellis, che lavorava nella sezione del GCHQ che progettava i cifrari per il governo e le forze armate britanniche, ha ricordato che la gestione delle chiavi era un problema serio per le forze armate.

La lezione segue la caduta di quella convinzione: le idee rimaste segrete nel GCHQ, gli enigmi di Merkle con una misura del loro vantaggio, i concetti di Diffie e Hellman, la costruzione di RSA e la prova pubblica alla quale fu sottoposta.

## La cifratura non segreta {#ellis}

Ellis trovò lo spunto in un rapporto dei Bell Telephone Laboratories dell’ottobre 1944, il cui autore non è noto. Vi si proponeva che il destinatario di una telefonata aggiungesse alla linea un rumore da lui generato: chi intercettava ascoltava il rumore, mentre il destinatario, che lo conosceva, poteva sottrarlo. In un rapporto interno del gennaio 1970 Ellis dimostrò che una **cifratura non segreta** era possibile in linea di principio: descrivendo la cifratura come una consultazione di tabelle, mostrò che il destinatario poteva scegliere una chiave e permettere al mittente di cifrare un messaggio che soltanto lui avrebbe letto, senza alcun segreto scambiato prima. Le tabelle erano però enormi, e il risultato restava una dimostrazione di esistenza.

La prima realizzazione venne da Clifford Cocks, che il 20 novembre 1973 descrisse un sistema fondato su un modulo $N = PQ$, prodotto di due primi tenuti segreti, con cifratura $C = M^N \bmod N$; la sicurezza dipendeva dalla difficoltà di fattorizzare $N$. Fra il gennaio 1974 e l’agosto 1976 Malcolm Williamson descrisse procedimenti basati su elevamenti a potenza che commutano, e secondo Ellis lo scambio pubblicato poi da Diffie e Hellman coincide, salvo un dettaglio, con quello di Williamson. I documenti furono resi pubblici nel dicembre del 1997, poche settimane dopo la morte di Ellis. Ross Anderson osserva che il segreto ne impedì l’uso: il ministero della Difesa britannico cominciò a costruire sistemi elettronici di distribuzione delle chiavi per le sue reti principali soltanto nel 1992, e la firma digitale non fu concepita in quell’ambiente.

## Gli enigmi di Merkle {#merkle}

Nell’autunno del 1974 Ralph Merkle, studente a Berkeley, propose come progetto per il corso di sicurezza di Lance Hoffman un metodo per accordarsi su una chiave parlando in pubblico. La proposta fu respinta, e Merkle abbandonò il corso continuando a lavorare all’idea. Nell’agosto del 1975 inviò l’articolo alle *Communications of the ACM*; il revisore, un esperto di crittografia, lo giudicò estraneo alla corrente principale del pensiero crittografico e ne sconsigliò la pubblicazione. L’articolo uscì nell’aprile del 1978, dopo quasi tre anni.

Il metodo è questo. $A$ prepara $N$ **enigmi**: ciascuno contiene un identificatore, una chiave di sessione e una costante nota a tutti, cifrati con una chiave scelta a caso in uno spazio volutamente piccolo, di $M$ elementi. $A$ invia tutti gli enigmi. $B$ ne sceglie uno a caso e lo risolve provando le chiavi finché non compare la costante; poi rimanda in chiaro l’identificatore, e $A$ ritrova la chiave di sessione corrispondente. Per non dover conservare gli enigmi, $A$ ricava identificatori e chiavi di sessione da due chiavi segrete, e ricalcola così la chiave dall’identificatore. Chi ascolta vede tutti gli enigmi e l’identificatore, ma non sa quale enigma lo contenga.

**Proposizione.** Si supponga che ogni enigma richieda di provare le chiavi in ordine casuale finché non si trova quella giusta, e che chi ascolta risolva gli enigmi in ordine casuale finché non trova l’identificatore rimandato da $B$. Allora $B$ prova in media $(M+1)/2$ chiavi, mentre chi ascolta ne prova in media

$$\frac{(N+1)(M+1)}{4}$$

*Dimostrazione.* La chiave giusta occupa una posizione uniforme fra $1$ e $M$ nell’ordine dei tentativi, che sono quindi in media $(M+1)/2$ per ogni enigma risolto. L’enigma scelto da $B$ occupa una posizione $J$ uniforme fra $1$ e $N$ nell’ordine di chi ascolta, che deve risolvere i primi $J$ enigmi, in media $(N+1)/2$. Il numero dei tentativi per ciascun enigma non dipende da $J$, perché l’ordine degli enigmi è scelto indipendentemente dalle chiavi: condizionando su $J$, il totale atteso è $E[J] \cdot (M+1)/2$.

∎

Con $N = M$, $A$ e $B$ compiono insieme circa $3N/2$ operazioni, chi ascolta circa $N^2/4$: il vantaggio cresce come il quadrato del lavoro degli interlocutori, come Merkle stesso osservava. Nel suo esempio la chiave degli enigmi aveva 30 bit, uno spazio che si può esplorare con pazienza. Merkle riteneva possibile un vantaggio esponenziale, e nella nota aggiunta all’articolo nel 1978 annunciava di averne trovato uno con Hellman; quel sistema, basato sul problema dello zaino, fu rotto da Adi Shamir nel 1982.

Che il quadrato sia un limite fu dimostrato più tardi. Russell Impagliazzo e Steven Rudich provarono nel 1989 che, se gli interlocutori dispongono soltanto di una funzione casuale accessibile a tutti, un avversario può sempre ricavare la chiave con un numero di interrogazioni polinomiale in quello degli interlocutori. Nel 2009 Boaz Barak e Mohammad Mahmoody abbassarono quel numero all’ordine di $n^2$: con soltanto una funzione casuale, il vantaggio degli enigmi di Merkle è il massimo possibile. Per avere un vantaggio esponenziale occorre una struttura matematica, che è quanto fornirono l’aritmetica modulare e la fattorizzazione.

## Nuove direzioni {#direzioni}

Nel novembre del 1976 Whitfield Diffie e Martin Hellman pubblicarono «New Directions in Cryptography». Oltre allo scambio esaminato nella lezione su Diffie e Hellman, l’articolo definisce un **cifrario a chiave pubblica**: una coppia di trasformazioni tali che la cifratura si può rendere pubblica, perché dalla sua descrizione non si ricava in tempi praticabili la decifrazione. Lo realizzerebbe una **funzione unidirezionale con botola**, facile da calcolare e difficile da invertire per chiunque tranne chi possiede un’informazione supplementare. La parola è la stessa che la lezione su Multics usava per un accesso nascosto, e il senso è vicino: in entrambi i casi chi conosce il segreto entra dove gli altri non entrano, ma qui il segreto appartiene al destinatario legittimo. L’articolo introduce anche la **firma digitale**, che soltanto il titolare della chiave privata produce e chiunque verifica. Diffie e Hellman non avevano però una funzione con botola da proporre.

## RSA {#rsa}

La proposero Ronald Rivest, Adi Shamir e Leonard Adleman, del MIT, in un articolo ricevuto dalle *Communications of the ACM* il 4 aprile 1977. Si scelgono due primi grandi $p$ e $q$, si pone $n = pq$, e si prendono due esponenti $e$ e $d$ con

$$e\,d \equiv 1 \pmod{(p-1)(q-1)}$$

La chiave pubblica è la coppia $(n, e)$, quella privata è $d$. Si cifra con $C = M^e \bmod n$ e si decifra con $M = C^d \bmod n$; scambiando i ruoli, $M^d \bmod n$ è una firma che chiunque controlla elevando alla $e$. La decifrazione funziona perché $ed = 1 + k(p-1)(q-1)$: per il piccolo teorema di Fermat $M^{ed} \equiv M \pmod{p}$, anche quando $p$ divide $M$, e lo stesso vale modulo $q$, quindi modulo $n$. Nell’esempio dell’articolo $p = 47$, $q = 59$, $n = 2773$, $d = 157$ ed $e = 17$, e il primo blocco del messaggio, 920, diventa 948. Il sistema di Cocks è il caso $e = n$, possibile quando $n$ e $(p-1)(q-1)$ non hanno divisori comuni.

Il segreto è la fattorizzazione. Chi conosce $p$ e $q$ calcola $(p-1)(q-1)$ e ricava $d$ da $e$ con l’algoritmo di Euclide esteso. Conoscere $(p-1)(q-1)$ equivale del resto a conoscere i fattori: poiché $(p-1)(q-1) = n - (p+q) + 1$, se ne ricava la somma $p + q$, e $p$ e $q$ sono le radici di $x^2 - (p+q)\,x + n$. Non è invece dimostrato che ogni modo di decifrare senza $d$ passi per la fattorizzazione.

Nell’agosto del 1977 Martin Gardner presentò il sistema su *Scientific American*, con una sfida degli autori: un messaggio cifrato con un modulo di 129 cifre e un premio di cento dollari. Rivest stimava che fattorizzare un numero di 125 cifre richiedesse almeno quaranta milioni di miliardi di anni. Il 2 aprile 1994 Derek Atkins, Michael Graff, Arjen Lenstra e Paul Leyland trovarono i fattori con il crivello quadratico, usando il tempo di calcolo di circa 600 volontari su più di 1600 macchine, per un lavoro stimato fra 4000 e 6000 milioni di istruzioni al secondo per un anno. Il messaggio era «The magic words are squeamish ossifrage». Gli autori ne concludevano che i moduli di 512 bit allora in uso erano alla portata di un’organizzazione disposta a spendere qualche milione di dollari e ad aspettare qualche mese.

## Significato e limiti {#limiti}

La storia della chiave pubblica mette a confronto due modi di custodire un’idea. Nel GCHQ le scoperte rimasero segrete per più di vent’anni e non furono usate; negli Stati Uniti la ricerca pubblica incontrò resistenze. Nel luglio del 1977 Joseph Meyer, socio dell’IEEE e dipendente della National Security Agency, scrisse all’istituto che le pubblicazioni e il convegno previsto a Ithaca in ottobre potevano violare le norme sull’esportazione di armamenti. L’IEEE confermò il convegno, e alcuni articoli di studenti furono presentati dai loro relatori, perché le università ne assumessero la responsabilità. La pubblicazione portò in pochi anni la firma digitale, gli attacchi al sistema dello zaino e la sfida pubblica di RSA, cioè proprio le verifiche che il segreto aveva impedito.

La chiave pubblica non elimina il problema delle chiavi: lo trasforma. Non occorre più nascondere la chiave di cifratura, ma occorre sapere a chi appartiene, e l’avversario nel mezzo della lezione su Diffie e Hellman e le autorità di certificazione della lezione sulla fiducia nascono da questa domanda. La sicurezza poggia inoltre su problemi che si ritengono difficili senza che lo si sappia dimostrare: la fattorizzazione e il logaritmo discreto cedono all’algoritmo di Shor su un calcolatore quantistico, esposto in Ars Computandi Quantica, e il 13 agosto 2024 il NIST ha pubblicato i primi standard di cifratura e di firma progettati per resistergli.

## Domanda: Quaranta milioni di miliardi di anni {#stima}

Nel 1977 Rivest stimava che fattorizzare un numero di 125 cifre richiedesse quaranta milioni di miliardi di anni, a un nanosecondo per operazione. Diciassette anni dopo un numero di 129 cifre fu fattorizzato in pochi mesi. Si dica che cosa sbagliava la stima, servendosi anche della tabella dell’articolo di RSA, che con l’algoritmo di Schroeppel e un microsecondo per operazione attribuisce a un numero di cifre decimali $D$ circa $e^{\sqrt{\ln n \, \ln \ln n}}$ operazioni, con $n = 10^{D}$, e quale insegnamento se ne ricava per la scelta della lunghezza delle chiavi.

```risposta
**La stima del 1977.** Quaranta milioni di miliardi di anni, a $10^9$ operazioni al secondo, sono circa $1{,}3 \cdot 10^{33}$ operazioni. Atkins e gli altri riferiscono che Rivest non ricordava come l’avesse ottenuta, e suppongono che avesse usato il metodo rho di Pollard sbagliando il conto degli zeri.

**La tabella dell’articolo.** Con $n = 10^{129}$ si ha $\ln n \approx 297$ e $\ln \ln n \approx 5{,}69$, e la formula dà circa $7 \cdot 10^{17}$ operazioni: a un microsecondo l’una, circa $23\,000$ anni; a un nanosecondo, circa 23. Il lavoro effettivo, fra 4000 e 6000 milioni di istruzioni al secondo per un anno, corrisponde a circa $1{,}3$–$1{,}9 \cdot 10^{17}$ istruzioni, dello stesso ordine. La stessa tabella degli autori, con l’algoritmo migliore che conoscevano, prevedeva dunque bene la difficoltà della sfida, e la cifra divulgata la sopravvalutava di circa quindici ordini di grandezza.

**L’insegnamento.** La caratteristica di lavoro di Shannon si misura rispetto ai metodi noti. Il crivello quadratico, del 1981, ha la stessa crescita asintotica dell’algoritmo di Schroeppel ed è più rapido in pratica; il crivello dei campi di numeri, comparso intorno al 1990, cresce più lentamente, e secondo Stallings e Brown fattorizzò nel 1996 un numero di 130 cifre con circa un quinto del lavoro speso per RSA-129. Una lunghezza di chiave va quindi scelta con un margine che copra i progressi degli algoritmi, oltre a quelli delle macchine, e va rivista quando i progressi avvengono.
```

## Problema: Il prezzo del quadrato {#quadrato}

Si considerino enigmi di Merkle con $N = M = 2^{30}$, come nell’esempio dei 30 bit, e un calcolatore che prova $10^9$ chiavi al secondo e cifra $10^9$ enigmi al secondo. Ciascun enigma occupa 32 byte. Si calcolino: il tempo atteso del lavoro di $A$ e di $B$ e la quantità di dati da trasmettere; il tempo atteso di chi ascolta, con uno e con mille calcolatori; il valore di $N = M$ necessario perché chi ascolta debba provare in media almeno $2^{80}$ chiavi, con i tempi e i dati corrispondenti.

```svolgimento
**Gli interlocutori.** $A$ cifra $2^{30} \approx 1{,}07 \cdot 10^9$ enigmi, circa un secondo; $B$ prova in media $(2^{30}+1)/2 \approx 5{,}4 \cdot 10^8$ chiavi, circa mezzo secondo. I dati sono $2^{30} \cdot 32 = 2^{35}$ byte, cioè 32 gibibyte.

**Chi ascolta.** Per la proposizione prova in media $(2^{30}+1)^2/4 \approx 2^{58} \approx 2{,}9 \cdot 10^{17}$ chiavi: con un calcolatore $2{,}9 \cdot 10^8$ secondi, circa nove anni; con mille, circa tre giorni.

**Il margine di $2^{80}$.** Occorre $(N+1)^2/4 \ge 2^{80}$, cioè $N + 1 \ge 2^{41}$, e basta $N = 2^{41}$. $A$ cifra allora circa $2{,}2 \cdot 10^{12}$ enigmi, circa 37 minuti; $B$ prova in media $2^{40}$ chiavi, circa 18 minuti; i dati sono $2^{41} \cdot 32 = 2^{46}$ byte, cioè 64 tebibyte. Uno scambio di Diffie e Hellman con un modulo di 3072 bit trasmette meno di un kilobyte per parte: il vantaggio quadratico è reale, ma il suo prezzo in calcolo e soprattutto in dati lo rende impraticabile.
```
