---
titolo: Cifrari e indistinguibilità
obiettivo: Definire la sicurezza di un cifrario per mezzo di un gioco fra chi cifra e un avversario con risorse limitate, misurare il vantaggio dell’avversario in funzione del lavoro che compie, e dimostrare perché nessuno schema deterministico supera il gioco.
simbolo: confronto
fonti: S. Goldwasser, S. Micali, Probabilistic Encryption, Journal of Computer and System Sciences 28 (2), 1984 | M. Bellare, A. Desai, E. Jokipii, P. Rogaway, A Concrete Security Treatment of Symmetric Encryption, FOCS, 1997 | NIST SP 800-38D, Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC, 2007 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3, 5.5.1, 5.5.3
---
Comincio con un gioco da tavolo che il lettore può fare con un amico. Il primo giocatore scrive due frasi diverse, della stessa lunghezza, su due foglietti, e li consegna al secondo; questi ne cifra uno, scelto lanciando una moneta, e restituisce soltanto il foglio cifrato. Il primo deve dire quale delle due frasi vi si nasconde. Se indovina più spesso di una volta su due, il cifrario ha perso. Il gioco chiede pochissimo all’avversario: nessuno gli domanda di leggere il messaggio, e neppure di indovinarne una lettera, ma soltanto di distinguere fra due frasi che ha scelto lui stesso. Proprio questa modestia lo rende severo, perché un cifrario che lo supera non lascia trapelare nulla, nemmeno l’ombra di una differenza.

La lezione su Shannon ha mostrato che il segreto perfetto chiede una chiave lunga almeno quanto l’insieme dei messaggi. I cifrari che si usano ogni giorno hanno chiavi di 128 o 256 bit e cifrano gigabyte: contro un avversario dalle risorse illimitate sarebbero insicuri, perché questi potrebbe provare tutte le chiavi. La crittografia moderna cambia l’avversario. Lo immagina con un tempo e una memoria limitati, e chiede che la probabilità di successo resti piccola per ogni avversario di quella misura. Per dare un senso preciso a questa richiesta servono due cose: un modo di dire che cosa significa vincere, che è appunto il gioco dei foglietti, e un modo di contare quanto lavoro costa.

## Il gioco {#gioco}

Shafi Goldwasser e Silvio Micali proposero nel 1982, e pubblicarono nel 1984, una definizione che non dipende da ciò che l’avversario vuole sapere. Un cifrario ha **sicurezza semantica** se tutto ciò che un avversario efficiente sa calcolare su un messaggio guardando il testo cifrato, sapeva calcolarlo anche senza guardarlo. La definizione è difficile da verificare direttamente, perché quantifica su tutto ciò che si potrebbe voler sapere; i due autori la collegarono a una seconda, più maneggevole, che oggi si scrive come un gioco. Per questo lavoro ricevettero il premio Turing del 2012.

Il gioco dell’**indistinguibilità** si svolge così. Chi cifra sceglie a caso una chiave $k$. L’avversario può chiedere la cifratura di messaggi a sua scelta, poi sceglie due messaggi $m_0$ e $m_1$ della stessa lunghezza e li consegna. Chi cifra lancia una moneta $b$ e restituisce la cifratura di $m_b$. L’avversario può chiedere altre cifrature, e infine risponde con un bit $b'$. Vince se $b' = b$. Rispondendo a caso vince metà delle volte, e perciò si misura di quanto fa meglio:

$$\mathrm{Adv}(A) = 2 \, \Pr[b' = b] - 1.$$

Il vantaggio vale $0$ per chi tira a indovinare e $1$ per chi riconosce sempre il messaggio. La richiesta di due messaggi della stessa lunghezza è una concessione: Anderson nota che i cifrari in uso non nascondono la lunghezza, e senza quella condizione nessuno supererebbe il gioco. La possibilità di far cifrare messaggi a scelta dà il nome alla definizione, sicurezza contro attacchi con testo in chiaro scelto. Anderson la collega all’attacco «dell’ora di pranzo»: qualcuno usa per un po’ un apparato altrui mentre il proprietario è assente, e prova le operazioni che l’apparato concede.

## Nessuno schema deterministico {#deterministico}

**Proposizione 1.** Se la cifratura è deterministica, cioè se lo stesso messaggio con la stessa chiave dà sempre lo stesso testo cifrato, esiste un avversario che con una sola richiesta ha vantaggio $1$.

*Dimostrazione.* L’avversario sceglie due messaggi diversi $m_0$ e $m_1$, chiede la cifratura $c_0$ di $m_0$, riceve la sfida $c$ e risponde $b' = 0$ se $c = c_0$, altrimenti $b' = 1$. Se $b = 0$ la sfida è la cifratura di $m_0$, che per ipotesi coincide con $c_0$. Se $b = 1$ la sfida è la cifratura di $m_1$, che è diversa da $c_0$ perché un cifrario si deve poter decifrare e due messaggi diversi non possono avere lo stesso testo cifrato. L’avversario vince sempre, e il vantaggio vale $1$.

∎

La proposizione sembra un artificio del gioco, ed è invece l’errore più comune nell’uso dei cifrari a blocchi. Il modo detto **libro dei codici elettronico** cifra separatamente ogni blocco del messaggio con la stessa chiave, e blocchi uguali danno blocchi cifrati uguali. Anderson mostra l’immagine di un pinguino cifrata in questo modo, che resta riconoscibile. Il lettore della lezione su Kerckhoffs ne capirà subito la ragione: il cifrario ha trasformato ogni blocco in un altro senza toccare la disposizione dei blocchi, e la forma del disegno è passata intatta dall’altra parte. È l’isomorfismo della sostituzione monoalfabetica, spostato dal livello delle lettere a quello dei blocchi di sedici byte. Anderson ricorda anche un sistema di posta aziendale del secolo scorso: la chiave veniva da una password di otto caratteri, il blocco degli zeri compariva più spesso degli altri, e bastava cifrarlo con ogni password di un dizionario per leggere i messaggi di chi ne aveva scelta una.

Il rimedio è far entrare il caso, e rompere così l’isomorfismo. Nel **modo a contatore** con valore casuale si sceglie un $r$ nuovo per ogni messaggio e si invia la coppia
$$c = (r, \; E_k(r) \oplus m),$$
dove $E_k$ è il cifrario a blocchi. Lo stesso messaggio cifrato due volte dà due testi diversi, e la richiesta della Proposizione 1 non serve più all’avversario. Il valore $r$ non è segreto, ma non deve ripetersi: la domanda in fondo alla pagina mostra che cosa accade quando si ripete.

Lo stesso principio è all’origine del lavoro di Goldwasser e Micali, che lo chiamarono **cifratura probabilistica**. Il loro esempio era la cifratura a chiave pubblica. Nell’RSA dei libri di testo, $c = m^e \bmod N$, il messaggio resta nascosto ma un’informazione su di esso passa intatta nel testo cifrato: il simbolo di Jacobi, che dice se un numero può essere un quadrato modulo $N$, soddisfa
$$\left(\frac{c}{N}\right) = \left(\frac{m}{N}\right)^{e} = \left(\frac{m}{N}\right),$$
perché il simbolo è moltiplicativo, vale $\pm 1$ per i numeri primi con $N$, ed $e$ è dispari. Chi conosce soltanto $c$ e la chiave pubblica calcola il simbolo in tempo polinomiale, e sa così qualcosa del messaggio: il cifrario nasconde il contenuto e lascia passare un’ombra della sua forma, abbastanza per vincere il gioco dei foglietti. Lo schema che Goldwasser e Micali proposero cifra un bit alla volta: la chiave pubblica contiene $N = pq$ e un numero $y$ che non è un quadrato modulo $N$, pur avendo simbolo di Jacobi $1$; il bit $0$ diventa $x^2 \bmod N$ e il bit $1$ diventa $y x^2 \bmod N$, con $x$ scelto a caso ogni volta. Chi conosce $p$ distingue i quadrati dagli altri numeri, e decifra; chi non lo conosce deve risolvere il problema della residuosità quadratica, che si ritiene difficile quanto basta. Lo schema è lento, perché ogni bit diventa un numero lungo quanto $N$, ed è rimasto un esempio; la definizione e l’idea del valore casuale sono rimaste nella pratica.

## Quanto lavora l’avversario {#lavoro}

Contro il modo a contatore un avversario può sempre provare le chiavi. Anderson chiama **sicurezza concreta** il modello che conta questo lavoro: un sistema è sicuro per $(t, \varepsilon)$ se ogni avversario che lavora per un tempo $t$ ha probabilità di successo al più $\varepsilon$. Mihir Bellare, Anand Desai, Eron Jokipii e Phillip Rogaway diedero nel 1997 questa forma alle definizioni del gioco, e calcolarono il vantaggio massimo contro i modi d’uso in funzione delle risorse dell’avversario. Considerarono anche più versioni del gioco, fra cui una in cui l’avversario presenta molte coppie di messaggi e riceve ogni volta la cifratura del primo o del secondo, sempre della stessa posizione, e mostrarono che le versioni si implicano a vicenda, con una perdita nel vantaggio che al più cresce in proporzione al numero delle richieste: la scelta fra esse è questione di comodità nelle dimostrazioni.

**Proposizione 2.** Le chiavi hanno $n$ bit. L’avversario chiede la cifratura di $m_0$, prova $t$ chiavi distinte sulla risposta ricevuta e, se una di esse la riproduce, decifra la sfida con quella chiave; altrimenti tira a indovinare. Se nessuna chiave sbagliata riproduce la risposta, il suo vantaggio è
$$\mathrm{Adv} = \frac{t}{2^n}.$$

*Dimostrazione.* La chiave è uniforme fra le $2^n$, e la probabilità che sia fra le $t$ provate è $t / 2^n$. In quel caso l’avversario la trova, perché soltanto la chiave giusta riproduce la risposta, decifra la sfida e vince. Altrimenti risponde a caso e vince con probabilità $1/2$. Dunque
$$\Pr[b' = b] = \frac{t}{2^n} + \left(1 - \frac{t}{2^n}\right)\frac{1}{2} = \frac{1}{2} + \frac{t}{2^{n+1}},$$
e il vantaggio, $2 \Pr[b' = b] - 1$, vale $t / 2^n$.

∎

Il rapporto fra il vantaggio e il lavoro resta $2^{-n}$ comunque l’avversario distribuisca i suoi tentativi, e per questo si dice che il cifrario offre $n$ **bit di sicurezza** se nessun attacco fa meglio della ricerca esaustiva. L’esperimento gioca la partita con un cifrario in miniatura, di blocchi da 32 bit e chiavi fino a 12 bit, in modo che il browser possa provare tutte le chiavi. L’ipotesi della proposizione vale quasi sempre: una chiave sbagliata riproduce la risposta con probabilità vicina a $2^{-32}$.

```esperimento nome=chiave
Il vantaggio dell’avversario che prova le chiavi, misurato su molte partite e confrontato con la Proposizione 2. Con la cifratura deterministica vince la Proposizione 1, qualunque sia il numero di chiavi provate.
```

Le misure oscillano intorno alla curva della teoria, e l’intervallo disegnato attorno a ogni punto è di due errori standard. Con chiavi vere i numeri cambiano scala. Anderson osserva che la rete dei minatori di bitcoin, il più potente avversario esistente al momento in cui scriveva, risolve un enigma di 68 bit in circa dieci minuti: una chiave di 80 bit le chiederebbe circa un mese, e una di 128 bit $2^{48}$ volte tanto.

## Asintotico e concreto {#asintotico}

Goldwasser e Micali formularono la definizione in termini asintotici. La lunghezza della chiave è un **parametro di sicurezza** $n$; gli avversari sono algoritmi probabilistici che lavorano in un tempo polinomiale in $n$; lo schema è sicuro se il vantaggio di ciascuno di essi è **trascurabile**, cioè diventa più piccolo dell’inverso di ogni polinomio quando $n$ cresce. La Proposizione 2 rispetta la definizione: per $t$ polinomiale, $t / 2^n$ è trascurabile. La formulazione concreta dice qualcosa in più, cioè quale valore di $n$ basta per un $t$ dato, e serve a chi deve scegliere una chiave o un limite d’uso. La seconda è quella delle norme: la raccomandazione del NIST sul modo GCM, che usa il modo a contatore, limita a $2^{32}$ le cifrature con la stessa chiave quando i valori iniziali sono scelti a caso, perché la probabilità che uno di essi si ripeta resti al più $2^{-32}$.

## Significato e limiti {#limiti}

Il gioco riguarda la riservatezza e nient’altro. Anderson descrive l’attacco a un cifrario additivo come il modo a contatore: chi conosce la posizione dell’importo in un ordine di pagamento cifrato può cambiarlo senza conoscere la chiave, perché cambiare un bit del testo cifrato cambia lo stesso bit del messaggio. Lo schema resta indistinguibile e il messaggio è stato falsificato; l’autenticazione dei messaggi è il tema della terza lezione. Esistono definizioni più forti, nelle quali l’avversario può anche far decifrare testi a sua scelta, esclusa la sfida, e la lezione sulle dimostrazioni per riduzione mostrerà come si dimostra che uno schema le soddisfa a partire da un’ipotesi sul cifrario a blocchi.

## Domanda: Un valore che si ripete {#ripetizione}

Nel modo a contatore il valore $r$ ha $\ell$ bit ed è scelto a caso per ogni messaggio. Che cosa ottiene un avversario se la sfida usa lo stesso $r$ di una cifratura che ha chiesto, e quale vantaggio garantisce, al più, la strategia di chiedere $q$ cifrature di $m_0$ e sperare in una coincidenza? Il lettore ne ricavi il limite del NIST.

```risposta
**Lo stesso valore.** Se la sfida è $(r, E_k(r) \oplus m_b)$ e l’avversario ha già ricevuto $(r, E_k(r) \oplus m_0)$, la differenza bit per bit dei due secondi termini vale $m_b \oplus m_0$: è zero se $b = 0$ e diversa da zero se $b = 1$. L’avversario riconosce il messaggio senza conoscere la chiave, come nell’attacco ai testi cifrati con la stessa sequenza che Anderson ricorda per il caso Venona.

**La strategia delle richieste.** L’avversario chiede $q$ cifrature di $m_0$ e ottiene $q$ valori casuali. Il valore della sfida coincide con uno di essi con probabilità al più $q / 2^{\ell}$; in quel caso vince, altrimenti tira a indovinare. Il vantaggio di questa strategia è quindi al più $q / 2^{\ell}$, e diventa vicino a $1$ quando $q$ si avvicina a $2^{\ell}$.

**Il limite.** Fra molte cifrature con valori casuali, la probabilità che due valori qualsiasi coincidano cresce come il quadrato del numero di cifrature, come mostra la lezione sulle funzioni di impronta. Con valori di 96 bit e $2^{32}$ cifrature resta dell’ordine di $2^{-32}$, ed è il limite che il NIST impone prima di cambiare chiave.
```

## Problema: Le chiavi del 1977 e quelle di oggi {#chiavi}

Prendiamo per buoni i numeri di Anderson: $2^{68}$ tentativi in dieci minuti. Il lettore calcoli quanto tempo occorre a quella potenza di calcolo per provare tutte le chiavi di 56 bit, la lunghezza del DES del 1977, e quale vantaggio ottiene in un anno contro una chiave di 128 bit, e dica poi quante chiavi dovrebbe provare per raggiungere un vantaggio di $2^{-20}$ contro AES a 128 bit, e quanto tempo le servirebbe.

```svolgimento
**Il DES.** Le chiavi di 56 bit sono $2^{56} = 2^{68} / 2^{12}$, e si provano in dieci minuti divisi per $4096$, cioè circa $0{,}15$ secondi.

**Un anno contro 128 bit.** Un anno contiene circa $52\,600$ intervalli di dieci minuti, poco meno di $2^{15{,}7}$, e quindi circa $2^{83{,}7}$ tentativi. Per la Proposizione 2 il vantaggio è $2^{83{,}7} / 2^{128} = 2^{-44{,}3}$, circa $4{,}6 \cdot 10^{-14}$.

**Un vantaggio di $2^{-20}$.** Servono $t = 2^{-20} \cdot 2^{128} = 2^{108}$ tentativi, cioè $2^{40}$ volte quelli di dieci minuti: circa $1{,}1 \cdot 10^{13}$ minuti, più di venti milioni di anni. La differenza fra 56 e 128 bit non è di un fattore $2{,}3$: è di un fattore $2^{72}$ nel lavoro.
```
