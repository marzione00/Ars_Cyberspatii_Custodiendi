---
titolo: La cache
obiettivo: Vedere come lo stato della cache, condiviso fra processi isolati, riveli gli indirizzi letti da un cifrario, dimostrare quante cifrature bastano all’attacco sul primo giro di AES e confrontare i metodi di osservazione e le loro condizioni.
simbolo: tabella
fonti: J. Kelsey, B. Schneier, D. Wagner, C. Hall, Side Channel Cryptanalysis of Product Ciphers, ESORICS, 1998 | D. J. Bernstein, Cache-timing attacks on AES, 2005 | D. A. Osvik, A. Shamir, E. Tromer, Cache Attacks and Countermeasures: the Case of AES, CT-RSA, 2006 | E. Tromer, D. A. Osvik, A. Shamir, Efficient Cache Attacks on AES, and Countermeasures, Journal of Cryptology 23 (1), 2010 | Y. Yarom, K. Falkner, FLUSH+RELOAD: a High Resolution, Low Noise, L3 Cache Side-Channel Attack, USENIX Security Symposium, 2014 | R. Anderson, Security Engineering, 3rd ed., 2020, §19.4.1
---
In una biblioteca i libri chiesti di recente restano sul bancone, e il bibliotecario li consegna subito; gli altri vanno presi in magazzino, e l’attesa è di qualche minuto. Il regolamento vieta di chiedere quali libri abbia letto un altro utente, e il bibliotecario lo rispetta. Un curioso può però chiedere a sua volta un libro e guardare l’orologio: se arriva subito, qualcuno lo ha chiesto poco prima. Il curioso non ha violato alcuna regola, e si è limitato a misurare un servizio pensato per rendere tutti più veloci. Nel processore quel bancone esiste davvero.

Un processore legge la memoria attraverso la **cache**, una memoria piccola e veloce che conserva i dati usati di recente, divisi in righe, di solito di 64 byte. Una lettura che trova la riga nella cache è molto più rapida di una che deve andare a prenderla nella memoria principale. La cache è condivisa: fra i processi che si alternano su un nucleo e, al suo livello più esterno, fra tutti i nuclei del processore. La protezione della memoria impedisce a un processo di leggere i dati di un altro; non gli impedisce di accorgersi di quali righe l’altro ha usato, perché quelle righe hanno cacciato le sue o ne hanno reso più rapida la lettura.

Nel 1998 John Kelsey, Bruce Schneier, David Wagner e Chris Hall osservarono che i cifrari con tabelle di sostituzione sono esposti a questo canale: chi indovina il risultato del primo giro può prevedere se una lettura della tabella mancherà la cache e confrontare la previsione con i tempi. Anderson riferisce che, con i miglioramenti successivi, un’implementazione ingenua di AES si rompe osservando qualche centinaio di cifrature.

## Le tabelle di AES {#tabelle}

Le implementazioni veloci di AES in software calcolano ogni giro con quattro tabelle di 256 voci da 4 byte. Nel primo giro l’indice della voce letta è $p_i \oplus k_i$, con $p_i$ un byte del testo in chiaro e $k_i$ il byte corrispondente della chiave. Una riga di 64 byte contiene 16 voci, e quindi la riga letta rivela i quattro bit alti di $p_i \oplus k_i$; poiché $p_i$ è noto, rivela i quattro bit alti di $k_i$, metà della chiave. Ogni tabella, però, viene letta 36 volte nei giri dal primo al nono, e le altre 35 letture toccano righe che dipendono da valori ignoti: sono il rumore dell’attacco.

Nel 2005 Dag Arne Osvik, Adi Shamir ed Eran Tromer descrissero due modi di osservare. In **Evict+Time** l’avversario fa cifrare un blocco, caccia dalla cache una riga della tabella accedendo a dati propri che finiscono nello stesso insieme, e misura la durata di una seconda cifratura: se si è allungata, la cifratura aveva bisogno di quella riga. In **Prime+Probe** riempie la cache con un proprio vettore, fa cifrare, e misura la lettura dei propri dati insieme per insieme: gli insiemi lenti sono quelli toccati dalla cifratura. Il secondo metodo misura soltanto operazioni dell’avversario ed è meno rumoroso. Con Prime+Probe ricavarono la chiave completa di OpenSSL in circa 300 cifrature su un Athlon 64, e la chiave della cifratura dei dischi di Linux, dm-crypt, con 800 scritture e 65 millisecondi di misure. Daniel Bernstein, lo stesso anno e in modo indipendente, ricavò chiavi di AES dalla sola durata complessiva delle cifrature.

Nel 2014 Yuval Yarom e Katrina Falkner proposero **Flush+Reload**, che richiede memoria condivisa fra avversario e vittima, come una libreria comune o le pagine identiche che il sistema fonde per risparmiare memoria. L’avversario espelle una riga da tutti i livelli della cache con l’istruzione `clflush`, lascia lavorare la vittima e misura il tempo per rileggere la riga: se è breve, la vittima l’ha letta. Il metodo funziona fra nuclei diversi e fra macchine virtuali, e contro GnuPG 1.4.13 ricostruì in media il 96,7% dei bit della chiave RSA osservando una sola firma o decifratura.

## Quante cifrature {#quante}

Consideriamo l’attacco sul primo giro con Flush+Reload. La tabella occupa $L$ righe; a ogni cifratura, con un testo in chiaro noto e casuale, la vittima legge la riga che dipende dalla chiave e altre $m$ righe uniformi e indipendenti. L’avversario vede l’insieme delle righe lette e, per ciascuno degli $L$ valori possibili dei bit alti della chiave, conta in quante cifrature la riga prevista da quel valore è stata letta; sceglie il valore con il conteggio più alto.

**Proposizione 1.** Sia $q = 1 - (1 - 1/L)^m$. Dopo $N$ cifrature l’avversario trova i bit alti della chiave con probabilità almeno
$$1 - (L-1)\, q^N.$$

*Dimostrazione.* La riga prevista dal valore giusto viene letta in ogni cifratura, e il suo conteggio è $N$. Per un valore sbagliato $c$ la riga prevista differisce da quella letta per la chiave, perché le due si ottengono dallo stesso testo in chiaro con valori diversi; viene quindi letta soltanto se una delle $m$ letture casuali la tocca, il che accade con probabilità $q$. Testi e letture cambiano a ogni cifratura, e il valore $c$ raggiunge il conteggio $N$ con probabilità $q^N$. Per la disuguaglianza della somma, la probabilità che almeno uno dei $L - 1$ valori sbagliati raggiunga $N$ è al più $(L-1)\,q^N$; se nessuno lo raggiunge, il valore giusto è l’unico con il conteggio massimo.

∎

Per avere un errore al più $\varepsilon$ bastano quindi $N \ge \ln\!\left((L-1)/\varepsilon\right) / \ln(1/q)$ cifrature: il numero cresce con il logaritmo della precisione richiesta, e le letture di disturbo agiscono attraverso $q$. L’esperimento simula l’attacco e confronta la frequenza dei successi con la probabilità esatta, calcolata con il principio di inclusione ed esclusione.

```esperimento nome=cache
La probabilità di trovare i bit alti di un byte della chiave al crescere delle cifrature osservate. Con righe più piccole la tabella occupa più righe, e ogni riga rivela più bit.
```

Le righe più piccole aiutano l’avversario due volte: ogni riga contiene meno voci e rivela più bit, e le letture di disturbo si disperdono su più righe, sicché $q$ diminuisce. La difesa che Osvik, Shamir e Tromer giudicano più solida evita le tabelle indicizzate dal segreto, con implementazioni che usano soltanto operazioni logiche o con accessi che non dipendono dai dati; vi ritorna l’ultima lezione del modulo.

## Domanda: Le pagine condivise {#pagine}

Un fornitore di macchine virtuali fonde le pagine di memoria identiche di clienti diversi, comprese quelle delle librerie crittografiche. Il lettore spieghi perché questa scelta rende possibile Flush+Reload fra clienti, che cosa l’avversario osserva e quale rimedio elimina questa condizione.

```risposta
**La condizione.** Flush+Reload richiede che avversario e vittima leggano la stessa riga fisica: l’avversario la espelle con `clflush` e poi ne misura la rilettura. Fondendo le pagine identiche, il sistema fa sì che la tabella di AES o il codice dell’elevamento a potenza della libreria della vittima siano gli stessi byte fisici che l’avversario può leggere nella propria copia, in sola lettura.

**Che cosa osserva.** La protezione impedisce di modificare la pagina, e non impedisce di misurare se una riga è stata caricata: una rilettura rapida indica che la vittima ha usato quella voce della tabella, o quella parte del codice, nell’intervallo. Yarom e Falkner ne ricavano gli accessi della vittima fra nuclei diversi e fra macchine virtuali.

**Il rimedio.** Disattivare la fusione delle pagine fra clienti diversi toglie la memoria condivisa e quindi Flush+Reload; restano i metodi che lavorano sugli insiemi della cache, come Prime+Probe, contro i quali serve un’implementazione con accessi indipendenti dal segreto.
```

## Problema: Le righe della tabella {#righe}

Con tabelle in righe da 64 byte e 35 letture di disturbo per cifratura, il lettore usi la Proposizione 1 per stabilire quante cifrature bastano perché i bit alti di un byte della chiave siano giusti con probabilità almeno $0{,}99$, e quante perché lo siano quelli di tutti i sedici byte. Ripeta poi il calcolo per righe da 32 byte, e dica quanti bit della chiave si ottengono in quel caso.

```svolgimento
**Righe da 64 byte.** La tabella occupa $L = 16$ righe e $q = 1 - (15/16)^{35} \approx 0{,}896$. Per un byte occorre $15\,q^N \le 0{,}01$, cioè $N \ge \ln 1500 / \ln(1/q) \approx 66{,}3$: bastano 67 cifrature. Per tutti i sedici byte, che si osservano nelle stesse cifrature, la disuguaglianza della somma si estende a $16 \cdot 15 = 240$ valori sbagliati e richiede $N \ge \ln 24\,000 / \ln(1/q)$, cioè 92 cifrature. Il calcolo esatto dell’esperimento mostra che per un byte ne bastano già 60: il limite è prudente.

**Righe da 32 byte.** Le righe diventano $L = 32$, ciascuna con 8 voci, e $q = 1 - (31/32)^{35} \approx 0{,}671$. Per un byte bastano 21 cifrature, per tutti 28. Ogni riga rivela cinque bit invece di quattro, e il primo giro consegna 80 bit della chiave invece di 64.
```
