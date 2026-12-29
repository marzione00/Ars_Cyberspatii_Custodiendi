---
titolo: Il tempo costante
obiettivo: Conoscere le regole del codice la cui durata non dipende dai segreti, dimostrare che l’accecamento di RSA rende l’elevamento a potenza indipendente dal testo cifrato, misurare con il test di Welch se un’implementazione rivela una differenza, e riconoscere i limiti che l’hardware impone a queste difese.
simbolo: livelli
fonti: P. C. Kocher, Timing Attacks on Implementations of Diffie-Hellman, RSA, DSS, and Other Systems, CRYPTO, 1996 | P. L. Montgomery, Speeding the Pollard and Elliptic Curve Methods of Factorization, Mathematics of Computation 48 (177), 1987 | M. Joye, S.-M. Yen, The Montgomery Powering Ladder, CHES, 2002 | E. Käsper, P. Schwabe, Faster and Timing-Attack Resistant AES-GCM, CHES, 2009 | G. Goodwill, B. Jun, J. Jaffe, P. Rohatgi, A Testing Methodology for Side-Channel Resistance Validation, NIST Non-Invasive Attack Testing Workshop, 2011 | O. Reparaz, J. Balasch, I. Verbauwhede, Dude, is my code constant time?, DATE, 2017 | Y. Wang, R. Paccagnella, E. T. He, H. Shacham, C. W. Fletcher, D. Kohlbrenner, Hertzbleed: Turning Power Side-Channel Attacks Into Remote Timing Attacks on x86, USENIX Security Symposium, 2022 | Python Software Foundation, hmac: Keyed-Hashing for Message Authentication, Python documentation
---
Un giocatore di poker esperto impara a puntare sempre con lo stesso gesto e con la stessa durata, qualunque carta abbia in mano. Al giocatore si chiede una cosa sola: che il gesto, lento o veloce, non dipenda dalla mano. La disciplina ha qualcosa della metrica. Un sonetto ha quattordici versi qualunque cosa racconti, e la sua forma non dice nulla del contenuto; le regole di questa lezione impongono al codice una metrica dello stesso genere, nella quale la forma dell’esecuzione resta la stessa per ogni segreto.

Le lezioni di questo modulo hanno mostrato tre vie per le quali un segreto raggiunge l’avversario: la durata di un calcolo, le righe della cache che il calcolo tocca, le istruzioni che il processore esegue in anticipo. La difesa che le accomuna ha un nome impreciso, **tempo costante**: la durata può variare, purché non dipenda dai segreti. Ne discendono tre regole per chi scrive il codice. Nessun salto condizionato dipende da un segreto; nessun indirizzo di memoria letto o scritto dipende da un segreto; nessuna istruzione la cui durata varia con gli operandi riceve un segreto.

## Il confronto senza uscite anticipate {#confronto}

Il confronto della seconda lezione si corregge esaminando sempre tutti i caratteri e accumulando le differenze: si calcola l’OR di tutti gli XOR fra i caratteri corrispondenti, e le stringhe sono uguali se il risultato è zero. Il numero di operazioni dipende soltanto dalla lunghezza. Python offre dalla versione 3.3 la funzione `hmac.compare_digest`, e la sua documentazione precisa che, con stringhe di lunghezza diversa, un attacco al tempo potrebbe rivelare la lunghezza e i tipi, non i valori. La lunghezza di un’etichetta è di solito pubblica, e la precisazione indica proprio ciò che la difesa lascia passare.

## L’accecamento {#accecamento}

Per l’elevamento a potenza Kocher stesso propose nel 1996 una difesa che non cambia l’algoritmo: l’**accecamento**. Per decifrare $c$ con la chiave privata $d$, il programma sceglie un numero casuale $r$, eleva a potenza $c \cdot r^e$ invece di $c$, e ottiene $c^d \cdot r$, da cui ricava $c^d$ moltiplicando per l’inverso di $r$.

**Proposizione 1.** Sia $N$ un modulo RSA e sia $e$ primo con $\varphi(N)$. Per ogni $c$ invertibile modulo $N$, se $r$ è scelto uniformemente fra gli invertibili, il numero $c \cdot r^e \bmod N$ è uniforme fra gli invertibili.

*Dimostrazione.* Poiché $e$ è primo con $\varphi(N)$, la funzione $r \mapsto r^e$ è una permutazione degli invertibili modulo $N$, la cui inversa è $r \mapsto r^d$. Anche la moltiplicazione per $c$ è una permutazione, con inversa la moltiplicazione per $c^{-1}$. La composizione di due permutazioni è una permutazione, e una permutazione trasforma la distribuzione uniforme nella distribuzione uniforme.

∎

L’ingresso dell’elevamento a potenza ha quindi la stessa distribuzione qualunque sia il testo cifrato scelto dall’avversario, e la durata di quel passo, che dipende soltanto dall’ingresso e dalla chiave, non porta alcuna informazione sul testo cifrato. Resta la moltiplicazione finale per l’inverso di $r$, un’operazione sola, e resta la chiave: l’accecamento toglie all’avversario la possibilità di scegliere gli ingressi, che l’attacco di Kocher e quello di Brumley e Boneh richiedono.

## Senza tabelle e senza salti {#senza}

Gli algoritmi si possono anche riscrivere. La **scala di Montgomery**, descritta da Peter Montgomery nel 1987 e studiata come metodo di elevamento a potenza da Marc Joye e Sung-Ming Yen, esegue per ogni bit dell’esponente una moltiplicazione e un quadrato, qualunque sia il bit, e scambia soltanto il ruolo dei due registri. La curva Curve25519, citata nella lezione sul logaritmo discreto, fu progettata da Bernstein perché il calcolo non contenesse salti né indici di memoria dipendenti dai segreti. Per AES, che Osvik, Shamir e Tromer consigliavano di realizzare senza tabelle indicizzate dal segreto, Emilia Käsper e Peter Schwabe pubblicarono nel 2009 un’implementazione che cifra otto blocchi insieme con sole operazioni logiche: 7,59 cicli per byte su un Core 2, fino al 25% più veloce delle precedenti, e resistente agli attacchi alla cache.

## Verificare {#verificare}

Il codice sorgente non basta a stabilire il tempo costante, perché il compilatore può reintrodurre un salto e il processore può impiegare per un’istruzione tempi che dipendono dagli operandi. Oscar Reparaz, Josep Balasch e Ingrid Verbauwhede proposero nel 2017 un controllo empirico, **dudect**: si misura la durata con un ingresso fisso e con ingressi casuali, alternati, e si confrontano le due serie con la statistica di Welch,
$$t = \frac{\bar x_1 - \bar x_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}.$$
Se le medie coincidono, $t$ resta vicino a zero per qualunque numero di misure; se differiscono di $\delta$, con deviazione standard $\sigma$ e $n$ misure per classe, $t$ è approssimativamente normale con media $\delta\sqrt{n/2}/\sigma$ e cresce come la radice delle misure. La metodologia di Gilbert Goodwill e dei suoi colleghi considera rivelata una differenza quando $|t|$ supera 4,5; dudect giudica certa una differenza oltre 10. Con codice davvero indipendente dai segreti la probabilità di superare 4,5 per caso è $2\Phi(-4{,}5) \approx 7 \cdot 10^{-6}$.

```esperimento nome=verifica
La probabilità che il test di Welch superi la soglia al crescere delle misure per classe. Con differenza zero il codice è indipendente dai segreti, e la curva resta a zero.
```

Il test ha un’asimmetria che conviene ricordare: un valore alto di $|t|$ prova una dipendenza, un valore basso dice soltanto che con quelle misure, quegli ingressi e quella macchina non se ne è vista alcuna.

## Il modello della macchina {#modello}

Il tempo costante è una proprietà relativa a un modello del processore, nel quale le istruzioni scelte hanno una durata indipendente dagli operandi. Nel 2022 Yingchen Wang, Riccardo Paccagnella e i loro colleghi mostrarono con **Hertzbleed** che sui processori x86 di Intel e AMD la frequenza, regolata per contenere consumo e temperatura, dipende in certe condizioni dal consumo e quindi dai dati; una differenza di frequenza diventa una differenza di durata, osservabile anche a distanza. Con un attacco a testo cifrato scelto ricavarono la chiave completa da un’implementazione di SIKE scritta a tempo costante. La conclusione degli autori è che la programmazione a tempo costante, la difesa principale dal 1996, ne esce compromessa nelle sue premesse.

Il modulo si chiude dove si era aperto, con Lampson: un programma comunica attraverso tutto ciò che il suo ambiente lascia osservare, e ogni astrazione che lo descrive trascura qualcosa. La sicurezza di un’implementazione si enuncia quindi rispetto a un modello dichiarato della macchina, e cade quando la macchina reale se ne discosta.

## Domanda: Il compilatore {#compilatore}

Un programmatore scrive il confronto con l’OR degli XOR, ma una versione successiva del compilatore, notando che il risultato finale viene soltanto confrontato con zero, termina il ciclo alla prima differenza. Il lettore spieghi perché la trasformazione è lecita per il linguaggio e dannosa per la sicurezza, e come si può accorgersene.

```risposta
**Lecita per il linguaggio.** Le regole del linguaggio stabiliscono soltanto il risultato del programma, non la durata: se il risultato è già diverso da zero dopo una differenza, il valore finale è deciso, e uscire dal ciclo non cambia ciò che il programma restituisce. Per il compilatore è un’ottimizzazione corretta.

**Dannosa per la sicurezza.** La proprietà che il programmatore voleva, la durata indipendente dal segreto, non fa parte del significato del programma, e nessuna regola obbliga il compilatore a conservarla: la trasformazione ripristina il canale della seconda lezione.

**Come accorgersene.** Si può esaminare il codice prodotto, cercando salti che dipendono dai dati confrontati, e si può misurare, con un test come dudect che confronta un ingresso fisso con ingressi casuali: un valore di $|t|$ che cresce con le misure rivela la dipendenza. Il controllo va ripetuto a ogni cambio di compilatore, di opzioni e di processore.
```

## Problema: Una differenza di un centesimo {#centesimo}

Una funzione ha, fra ingresso fisso e ingressi casuali, una differenza di durata pari a un centesimo della deviazione standard delle misure. Il lettore calcoli quante misure per classe servono perché la media di $t$ raggiunga 4,5, quante perché il test superi 4,5 con probabilità 0,95, e quante con la soglia 10; calcoli infine la probabilità di un falso allarme con la soglia 4,5 per una funzione indipendente dai segreti.

```svolgimento
**La media di $t$.** La media vale $\delta\sqrt{n/2}/\sigma = 0{,}01\sqrt{n/2}$, e raggiunge 4,5 per $n = 2 \cdot 450^2 = 405\,000$ misure per classe.

**Probabilità 0,95.** Con $t$ approssimativamente normale di varianza uno, la media deve superare la soglia di $1{,}645$: occorre $0{,}01\sqrt{n/2} = 6{,}145$, cioè $n \approx 755\,000$ misure per classe. Con la soglia 10 la media deve arrivare a $11{,}645$ e servono circa $2{,}7$ milioni di misure per classe.

**Il falso allarme.** Per una funzione indipendente dai segreti $t$ è approssimativamente normale standard, e supera 4,5 in valore assoluto con probabilità $2\Phi(-4{,}5) \approx 6{,}8 \cdot 10^{-6}$: circa una volta ogni 150 000 test.
```
