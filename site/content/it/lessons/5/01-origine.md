---
titolo: La stessa origine
obiettivo: Definire l’origine e la politica che la usa come confine, riconoscere le eccezioni dell’incorporamento e dei cookie, dimostrare quanto una pagina può sapere della storia di chi la visita misurando la cache, e perché la cache divisa per sito chiude il canale.
simbolo: finestre
fonti: A. Barth, RFC 6454, The Web Origin Concept, 2011 | A. Barth, RFC 6265, HTTP State Management Mechanism, 2011 | WHATWG, Fetch Standard, HTTP cache partitions | E. W. Felten, M. A. Schneider, Timing Attacks on Web Privacy, ACM CCS, 2000 | E. Kitamura, Gaining security and privacy by partitioning the cache, Chrome for Developers, 2020
---
Che cosa rende due pagine web parte dello stesso sito? Il lettore provi a rispondere prima di leggere oltre. Lo stesso nome? Allora `posta.uni.example` e `studenti.uni.example` sarebbero lo stesso sito, benché li gestiscano persone diverse con fiducia diversa. Lo stesso proprietario? Il browser non ha modo di saperlo. La risposta che il browser adotta è una definizione sintattica, che guarda alla forma dell’indirizzo e ignora chi lo gestisce. Come ogni regola di un sistema formale vale esattamente per ciò che dice, e gli errori nascono dove le persone le attribuiscono un significato più ampio.

Un browser esegue nello stesso momento il codice di siti che non si conoscono e non si fidano l’uno dell’altro: la pagina della banca in una scheda, un giornale con decine di inserzionisti in un’altra. La regola che li separa è la **politica della stessa origine**, e il suo confine è una definizione: l’**origine** di una risorsa è la terna formata dallo schema, dal nome dell’host e dalla porta, come fissa la RFC 6454. `https://banca.example` e `https://banca.example:8443` sono origini diverse, come lo sono `http://banca.example` e `https://banca.example`.

## Che cosa il confine separa {#confine}

La politica permette a una pagina di leggere e modificare soltanto ciò che appartiene alla sua origine: il documento, le risposte alle richieste che invia, la memoria locale. Non le impedisce però di **incorporare** risorse di altre origini, come immagini, fogli di stile e programmi, né di inviare richieste altrove; le impedisce di leggerne il contenuto. Questa asimmetria rende possibile il web come lo conosciamo, fatto di pagine composte da molte fonti, e lascia aperte due strade. Una pagina ostile può far partire richieste verso un altro sito, con le credenziali dell’utente, senza vederne la risposta: è la richiesta falsificata della lezione seguente. Può inoltre osservare gli effetti collaterali di ciò che incorpora, come il tempo di caricamento o le dimensioni, che la politica non protegge. Quando un server vuole che altre origini leggano le sue risposte, lo dichiara con le intestazioni del meccanismo CORS, definito nello standard Fetch.

I **cookie** seguono un confine diverso, più antico. La RFC 6265 lo dichiara nei suoi paragrafi sulla sicurezza: i cookie non isolano per porta, né per schema, e non sempre per percorso; un sottodominio può impostare un cookie per il dominio superiore e sovrascrivere quello di un sottodominio fratello. Un servizio su una porta qualsiasi dello stesso host legge i cookie degli altri, e la differenza fra i due confini è una fonte ricorrente di errori.

## Il tempo della cache {#cache}

Nel 2000 Edward Felten e Michael Schneider mostrarono che la politica non protegge la storia della navigazione. Il browser conserva nella **cache** le risorse scaricate di recente, e caricarne una dalla cache è più veloce che scaricarla dalla rete. Una pagina ostile che incorpora un’immagine di un altro sito e ne misura il tempo di caricamento può quindi stabilire se l’utente ha visitato quel sito di recente; gli autori osservavano che i servizi di navigazione anonima del tempo non impedivano l’attacco, e in molti casi lo peggioravano.

Supponiamo che la pagina misuri $k$ risorse del sito bersaglio, che una risorsa nella cache sia in media più veloce di $\delta$ deviazioni standard, e che l’utente abbia visitato il sito con probabilità un mezzo.

**Proposizione 1.** Con misure normali indipendenti, la regola che risponde «visitato» quando la media dei tempi è sotto il punto medio indovina con probabilità $\Phi(\delta\sqrt{k}/2)$, e nessuna regola fa meglio. Se la cache è divisa per sito, nessuna regola indovina con probabilità diversa da un mezzo.

*Dimostrazione.* La media di $k$ misure è normale con deviazione standard $1/\sqrt{k}$, centrata in $0$ se le risorse sono nella cache e in $\delta$ altrimenti. La regola sbaglia quando la media cade dalla parte sbagliata del punto medio $\delta/2$, il che accade in entrambi i casi con probabilità $\Phi(-\delta\sqrt{k}/2)$. Con due ipotesi ugualmente probabili la regola migliore sceglie quella con la verosimiglianza maggiore; poiché le due normali hanno la stessa varianza, il rapporto delle verosimiglianze decresce con la media, e la scelta si riduce a confrontare la media con il punto in cui le due densità si incontrano, cioè $\delta/2$. Con la cache divisa, le risorse caricate dal sito bersaglio sono conservate sotto la chiave di quel sito, e la pagina ostile non le trova mai: i tempi che misura hanno la stessa distribuzione in entrambi i casi, sono indipendenti dalla visita, e qualunque regola indovina con probabilità un mezzo.

∎

```esperimento nome=storia
La frequenza con cui la pagina indovina se il sito è stato visitato, al crescere delle risorse che misura. Con la cache divisa per sito la curva resta a un mezzo.
```

La difesa è la **divisione della cache**: ogni risorsa viene conservata sotto una chiave che comprende, oltre al suo indirizzo, il sito della pagina che l’ha caricata. Safari la adottò nel 2013, Chrome con la versione 86, distribuita il 6 ottobre 2020, con una chiave formata dal sito principale e da quello della cornice, e Firefox l’ha estesa a molte altre parti dello stato di rete, dalle connessioni al DNS. Il prezzo è l’efficienza: una libreria comune scaricata per un sito va scaricata di nuovo per un altro. È il canale di Lampson nel browser, e si chiude allo stesso modo, togliendo la risorsa condivisa.

## Domanda: Due porte {#porte}

Un’università ospita su `https://uni.example` il servizio di posta e, sulla porta 8080 dello stesso host, una pagina personale scritta da uno studente. Il lettore spieghi se la politica della stessa origine protegge la posta dal codice della pagina personale, e che cosa accade ai cookie della posta.

```risposta
**L’origine.** Le due risorse hanno lo stesso schema e lo stesso host ma porte diverse, 443 e 8080: per la RFC 6454 sono origini diverse, e il codice della pagina personale non può leggere i documenti né le risposte del servizio di posta.

**I cookie.** I cookie non isolano per porta: la RFC 6265 lo dichiara espressamente. Un cookie di sessione impostato dalla posta per `uni.example` viene inviato anche alle richieste dirette alla porta 8080, e il programma che risponde su quella porta lo riceve e può usarlo per entrare nella posta a nome dell’utente.

**Che cosa fare.** Servizi di fiducia diversa vanno messi su host diversi, e i cookie di sessione vanno marcati come sicuri e limitati all’host che li ha impostati; la politica della stessa origine, da sola, non basta, perché i cookie seguono un confine più largo.
```

## Problema: Il numero delle risorse {#risorse}

Una risorsa nella cache è più veloce in media di mezza deviazione standard. Il lettore calcoli con la Proposizione 1 la probabilità che la pagina indovini la visita misurando una risorsa, quattro e sedici, e quante risorse servono per indovinare con probabilità $0{,}99$. Che cosa cambia con la cache divisa?

```svolgimento
**Una, quattro, sedici risorse.** Con $\delta = 0{,}5$ la probabilità è $\Phi(0{,}25\sqrt{k})$: $\Phi(0{,}25) \approx 0{,}599$ con una risorsa, $\Phi(0{,}5) \approx 0{,}691$ con quattro, $\Phi(1) \approx 0{,}841$ con sedici.

**Probabilità 0,99.** Occorre $0{,}25\sqrt{k} \ge 2{,}326$, cioè $k \ge 86{,}6$: bastano 87 risorse, che un sito con molte immagini offre senza difficoltà.

**Con la cache divisa.** La probabilità è un mezzo per qualunque numero di risorse: misurare di più non aiuta, perché i tempi non contengono più l’informazione.
```
