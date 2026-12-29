---
titolo: Il confinamento di Lampson
obiettivo: Formulare il problema del confinamento, distinguere i canali di memoria, legittimi e nascosti, misurare la capacità di un canale nascosto rumoroso e valutare le soglie e le contromisure adottate nei sistemi multilivello.
simbolo: recinto
fonti: B. W. Lampson, A Note on the Confinement Problem, Communications of the ACM 16 (10), 1973 | S. B. Lipner, A Comment on the Confinement Problem, ACM SOSP, 1975 | J. K. Millen, Covert Channel Capacity, IEEE Symposium on Security and Privacy, 1987 | W.-M. Hu, Reducing Timing Channels with Fuzzy Time, IEEE Symposium on Security and Privacy, 1991 | Department of Defense, Trusted Computer System Evaluation Criteria, DoD 5200.28-STD, 1985, §8 | M. Bishop, Computer Security: Art and Science, 2003, §§17.1, 17.3 | R. Anderson, Security Engineering, 3rd ed., 2020, §§9.6.3, 19.4
---
Si può trasmettere un sì o un no a un amico senza dirgli nulla, senza scrivergli nulla e senza fargli alcun segno? Il lettore ci pensi un momento prima di proseguire. Una soluzione: concordare in anticipo che arriveremo all’appuntamento in ritardo per dire sì e puntuali per dire no. Il messaggio viaggia in una grandezza, la durata, che nessuno aveva pensato come mezzo di comunicazione, e nessun divieto di parlare o di scrivere lo ferma. Questa lezione tratta i messaggi di questo genere.

Nel 1973 Butler Lampson pose un problema diverso da quelli del controllo degli accessi. Un cliente affida i propri dati a un servizio scritto da un altro, per esempio un programma che calcola le imposte, e vuole che il servizio non li trasmetta al suo proprietario. Il servizio deve leggere i dati per svolgere il lavoro, e il divieto riguarda quindi ciò che il programma comunica mentre lavora. Lampson lo chiamò **problema del confinamento**.

## Le vie d’uscita {#vie}

Lampson elencò i modi in cui un servizio può far uscire i dati, in ordine di sottigliezza crescente. Può conservarli in memoria fino alla chiamata successiva del proprietario; scriverli in un file permanente o in un file temporaneo che il proprietario legge prima che venga cancellato; inviarli a un processo del proprietario. Può codificarli nella bolletta, cioè nell’importo addebitato per il servizio. Può usare lo stato di blocco di un file, aperto o chiuso, come un bit che un altro programma legge. Può infine variare il proprio carico sul processore o la frequenza dei trasferimenti di pagine, sicché un processo concorrente ricava i dati dalle prestazioni del sistema.

Lampson divise queste vie in tre specie. I **canali di memoria** passano per oggetti mantenuti dal sistema, come i file e i loro blocchi, e si chiudono con le tecniche ordinarie del controllo degli accessi, purché si trovino tutti. I **canali legittimi** servono al lavoro del servizio, come la bolletta. I **canali nascosti** non sono stati pensati per trasmettere informazione, come l’effetto del servizio sul carico del sistema.

## Le regole {#regole}

Per confinare un programma Lampson indicò quattro regole. L’**isolamento totale** vieta al programma confinato qualunque chiamata ad altri programmi: basta, ma è impraticabile. La **transitività** richiede che ogni programma non fidato chiamato da un programma confinato sia a sua volta confinato. Il **mascheramento** richiede che il chiamante possa stabilire tutti gli ingressi del programma nei canali legittimi e nascosti: per la bolletta, il fornitore pubblica le regole di calcolo e il cliente ne verifica l’importo. L’**imposizione** affida al supervisore il compito di far rispettare quelle specifiche, eventualmente rallentando il programma o generando accessi al disco fittizi. Lampson osservò che la soluzione è semplice in linea di principio e può costare molto, e che chi accetta una piccola perdita può limitarsi a ridurre la capacità del canale.

Steven Lipner aggiunse nel 1975 che ogni processo ha un’idea, anche grossolana, del tempo, e lo può «scrivere» trattenendo o rilasciando il processore: il tempo è una risorsa condivisa da tutti, e il canale che vi passa si chiude soltanto isolando i processi. È l’appuntamento dell’inizio, portato dentro un calcolatore: due processi che non possono scambiarsi nulla possono sempre arrivare presto o tardi. Bishop distingue di conseguenza i **canali di tempo**, che usano l’ordine o la durata degli accessi a una risorsa, dai canali di memoria, che ne usano un attributo. Nel sistema KVM/370 due macchine virtuali comunicavano attraverso il quanto di processore: la mittente cedeva subito il processore per inviare uno zero e lo usava per intero per inviare un uno, e la ricevente misurava quanto presto lo otteneva. Il canale è **rumoroso** quando la risorsa è condivisa anche con altri, i cui accessi si mescolano al segnale.

## La capacità {#capacita}

Un canale che porta un bit all’ora è quasi sempre innocuo, uno che ne porta un milione al secondo è pericoloso. Seguendo Jonathan Millen, Bishop misura il canale con l’informazione mutua $I(A; B)$ fra ciò che il mittente immette e ciò che il ricevente osserva, massimizzata sulla distribuzione degli ingressi: è la **capacità**. Millen dimostrò che se gli ingressi del mittente sono indipendenti da quelli degli altri utenti e non interferiscono con ciò che il ricevente vede, nel senso della lezione sulla non interferenza, la capacità è zero; la capacità può essere zero anche in presenza di interferenza, quando un rumore uniforme la nasconde.

Nel canale di tempo più semplice il mittente ritarda il ricevente di $D$ per inviare un uno e non lo ritarda per inviare uno zero, e il ricevente misura il ritardo con un errore normale di deviazione standard $\sigma$ e decide con la soglia a metà, in $D/2$. Per simmetria il ricevente sbaglia con la stessa probabilità qualunque bit sia stato inviato,
$$p = \Phi\!\left(-\frac{D}{2\sigma}\right),$$
dove $\Phi$ è la funzione di ripartizione normale: il canale è **binario simmetrico**.

**Proposizione 1.** La capacità del canale binario simmetrico con probabilità di errore $p$ è $1 - H(p)$, dove $H(p) = -p \log_2 p - (1-p) \log_2 (1-p)$, ed è raggiunta con ingressi equiprobabili.

*Dimostrazione.* Si ha $I(A; B) = H(B) - H(B \mid A)$. Qualunque sia il bit inviato, l’uscita coincide con esso con probabilità $1 - p$ e ne differisce con probabilità $p$, quindi $H(B \mid A = a) = H(p)$ per ogni $a$ e $H(B \mid A) = H(p)$. L’uscita è un bit, e $H(B) \le 1$, con uguaglianza quando i due valori sono equiprobabili. Dunque $I(A; B) \le 1 - H(p)$. Con ingressi equiprobabili l’uscita vale uno con probabilità $\frac{1}{2}(1 - p) + \frac{1}{2}p = \frac{1}{2}$, e il limite è raggiunto.

∎

Il caso $p = 1/2$ dà capacità zero, ed è il calcolo che Bishop svolge per un bit sommato a un rumore uniforme. L’esperimento invia bit casuali attraverso il canale e misura la frazione di errori.

```esperimento nome=canale
L’informazione che il canale di tempo porta per ogni misura, al crescere del ritardo del mittente rispetto al rumore. Con tre misure per bit il ricevitore decide a maggioranza.
```

Ripetere ogni bit tre volte riduce gli errori, da $p$ a $3p^2 - 2p^3$, e divide per tre il numero dei bit inviati per misura: la curva mostra che a ritardi intermedi la ripetizione porta meno informazione della misura singola. È l’osservazione di Lampson sul carico del sistema: il rumore non chiude il canale, e un codice adatto lo rende affidabile, a una velocità minore.

## Quanto è troppo {#soglie}

I criteri di valutazione del Dipartimento della Difesa statunitense, pubblicati nel 1985, considerano alta una capacità superiore a cento bit al secondo, la velocità approssimativa dei terminali dell’epoca, e accettabile nella maggior parte degli ambienti una capacità inferiore a un bit al secondo; per i canali più veloci di un bit ogni dieci secondi raccomandano almeno la registrazione dell’uso. Anderson ricorda che un bit al secondo può bastare a proteggere una grande fotografia satellitare e non una chiave crittografica, ed è una delle ragioni per eseguire la crittografia in apparati separati.

Le contromisure seguono le due strade indicate da Bishop. La prima rende uniforme l’uso delle risorse: in KVM basta assegnare a ogni macchina virtuale un quanto fisso che non può cedere prima del tempo, a costo di lasciare il processore inattivo. La seconda aggiunge rumore: nel nucleo di sicurezza della VAX, Wei-Ming Hu nel 1991 rese «sfocato» il tempo, con interruzioni dell’orologio a intervalli casuali, un orologio arrotondato al decimo di secondo e ritardi casuali nella notifica delle operazioni di ingresso e uscita. Il rumore riduce $D/\sigma$ e quindi la capacità, senza annullarla.

Nelle lezioni seguenti il mittente non coopera più: è un programma che esegue un calcolo su un segreto e lascia, senza volerlo, una traccia nel tempo o nello stato del processore. Il canale ha la stessa natura, e lo si misura con gli stessi strumenti.

## Domanda: L’importo addebitato {#bolletta}

Un servizio confinato addebita a ogni uso un importo che sceglie liberamente fra 1 e 1024 centesimi. Il lettore spieghi quanta informazione può trasmettere al proprietario a ogni uso, perché limitare il formato della bolletta non basta, e come la regola del mascheramento chiude il canale.

```risposta
**Quanto passa.** Con 1024 importi possibili, scelti liberamente, il servizio trasmette fino a $\log_2 1024 = 10$ bit per uso: la bolletta è un canale legittimo, previsto per il lavoro del servizio, e il proprietario la legge comunque.

**Perché il formato non basta.** Ridurre gli importi ammessi riduce la capacità, che con $k$ importi resta $\log_2 k$ bit per uso; Lampson osserva che restrizioni di questo genere portano il canale a pochi bit, o a qualche decina, ma non a zero, finché l’importo dipende da una scelta del servizio.

**Il mascheramento.** La regola chiede che il chiamante possa stabilire tutti gli ingressi del programma nel canale: il fornitore pubblica le regole di calcolo, il cliente ricava l’importo da ciò che ha chiesto e controlla che coincida. L’importo diventa una funzione dei dati pubblici della richiesta e non porta più nulla che il cliente non conosca già.
```

## Problema: Il quanto di dieci millisecondi {#quanto}

Due macchine virtuali condividono un processore con un quanto di 10 millisecondi, e la mittente invia un bit per quanto con il canale di questa lezione, con $D/\sigma = 2$. Il lettore calcoli la capacità in bit al secondo, quella che resta se il rumore aggiunto porta $D/\sigma$ a $0{,}5$, e il valore di $D/\sigma$ sotto il quale il canale scende a un bit al secondo, e confronti infine con la ripetizione tripla a $D/\sigma = 2$.

```svolgimento
**Il canale iniziale.** Con cento misure al secondo e $p = \Phi(-1) \approx 0{,}159$, la Proposizione 1 dà $1 - H(0{,}159) \approx 0{,}369$ bit per misura, circa 37 bit al secondo: sotto la soglia dei cento bit, ma molto sopra quella di un bit al secondo.

**Con il rumore.** Con $D/\sigma = 0{,}5$ l’errore sale a $\Phi(-0{,}25) \approx 0{,}401$, la capacità per misura scende a circa $0{,}028$ bit e il canale porta ancora circa $2{,}8$ bit al secondo.

**La soglia.** Un bit al secondo corrisponde a $0{,}01$ bit per misura, cioè a $H(p) \ge 0{,}99$, che richiede $p \ge 0{,}441$ e quindi $D/\sigma \le 0{,}296$: il rumore deve superare di oltre tre volte il ritardo che il mittente può imporre.

**La ripetizione.** A $D/\sigma = 2$ tre misure per bit portano l’errore a $3p^2 - 2p^3 \approx 0{,}068$ e la capacità a circa $0{,}214$ bit per misura, 21 bit al secondo: il canale è più affidabile e più lento.
```
