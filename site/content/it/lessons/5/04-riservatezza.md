---
titolo: La riservatezza differenziale
obiettivo: Mostrare perché togliere i nomi e pubblicare soltanto aggregati non protegge le persone, definire la riservatezza differenziale e il meccanismo di Laplace, dimostrare quanto un attaccante che conosce tutto il resto può sapere della presenza di una persona nei dati, e leggere in questa luce il bilancio scelto per il censimento statunitense del 2020.
simbolo: confronto
fonti: L. Sweeney, Simple Demographics Often Identify People Uniquely, Carnegie Mellon University, 2000 | P. Golle, Revisiting the Uniqueness of Simple Demographics in the US Population, WPES, 2006 | I. Dinur, K. Nissim, Revealing Information while Preserving Privacy, PODS, 2003 | C. Dwork, F. McSherry, K. Nissim, A. Smith, Calibrating Noise to Sensitivity in Private Data Analysis, TCC, 2006 | S. L. Warner, Randomized Response: A Survey Technique for Eliminating Evasive Answer Bias, Journal of the American Statistical Association 60, 1965 | R. Anderson, Security Engineering, 3rd ed., 2020, §11.3 | J. M. Abowd et al., A Simulated Reconstruction and Reidentification Attack on the 2010 U.S. Census, arXiv:2312.11283, 2023 | U.S. Census Bureau, Census Bureau Sets Key Parameters to Protect Privacy in 2020 Census Results, 2021 | National Academies of Sciences, Engineering, and Medicine, Assessing the 2020 Census: Final Report, 2023
---
Un ufficio del personale accetta di rispondere soltanto a domande sui totali, mai sulle persone. Il lettore chieda: quanti dipendenti del reparto vendite hanno preso un giorno di malattia a marzo? Sette. E quanti, fra i dipendenti del reparto vendite diversi da Rossi? Sei. Sono due domande lecite su gruppi, e la risposta riguarda una persona sola. La regola dei totali proteggeva le singole domande, mentre l’informazione sta nella differenza fra due risposte. Questa lezione cerca una protezione che resista anche alle differenze.

Un insieme di dati sulle persone sembra innocuo quando ne sono stati tolti i nomi. Latanya Sweeney mostrò sui dati del censimento statunitense del 1990 che il codice postale, il sesso e la data di nascita bastavano, da soli, a rendere probabilmente unico l’87% della popolazione; Philippe Golle, ripetendo il calcolo sul censimento del 2000, trovò il 63%. Basta allora un secondo archivio con i nomi e quegli stessi tre campi, come una lista elettorale, perché i dati anonimi tornino ad avere un nome. Neppure pubblicare soltanto aggregati è sufficiente. Irit Dinur e Kobbi Nissim dimostrarono nel 2003 che una base di dati di $n$ bit privati si ricostruisce quasi per intero da abbastanza risposte a somme di suoi sottoinsiemi, se l’errore di ciascuna risposta è molto più piccolo di $\sqrt{n}$. Il Census Bureau ha messo alla prova i propri dati del 2010: da sole 34 tabelle pubblicate, John Abowd e i suoi colleghi hanno ricostruito cinque variabili di ogni persona, l’isolato, il sesso, l’età, la razza e l’etnia, e un attaccante può verificare di averle ricostruite esattamente per tutte le persone del 70% degli isolati, 97 milioni di persone.

## La definizione {#definizione}

Nel 2006 Cynthia Dwork, Frank McSherry, Kobbi Nissim e Adam Smith proposero di misurare la protezione su ciò che un risultato rivela di una persona, qualunque cosa l’attaccante sappia già. Due basi di dati sono **vicine** se differiscono per i dati di una sola persona. Un meccanismo casuale $M$ è **differenzialmente riservato** con parametro $\varepsilon$ se, per ogni coppia di basi vicine $D$ e $D'$ e per ogni insieme $S$ di risultati,
$$\Pr[M(D) \in S] \le e^{\varepsilon} \Pr[M(D') \in S].$$
Qualunque cosa accada, accade con quasi la stessa probabilità che la persona ci sia o non ci sia; $\varepsilon$ misura la **perdita di riservatezza**, e Anderson osserva che porlo a 1000 equivale a pubblicare i dati grezzi. Il meccanismo più semplice risponde a una domanda di conteggio aggiungendo al valore esatto un rumore di **Laplace** di scala $1/\varepsilon$, con densità proporzionale a $e^{-\varepsilon |x|}$: un conteggio cambia al più di uno fra basi vicine, e le densità delle due risposte stanno allora fra loro al più nel rapporto $e^{\varepsilon}$. La definizione si compone: $k$ meccanismi con parametri $\varepsilon_1, \dots, \varepsilon_k$, applicati agli stessi dati, danno insieme un meccanismo con parametro $\varepsilon_1 + \dots + \varepsilon_k$, e ogni domanda consuma una parte di un **bilancio**.

## L’attaccante {#attaccante}

L’attaccante conosce i dati di tutti tranne una persona, che con probabilità un mezzo è nei dati, e vede la risposta del meccanismo; deve dire se la persona c’è. Il modello è il più sfavorevole per chi difende, e per questo il risultato vale per ogni attaccante reale.

**Proposizione 1.** Contro ogni meccanismo differenzialmente riservato con parametro $\varepsilon$, nessuna regola indovina con probabilità maggiore di $e^{\varepsilon}/(1 + e^{\varepsilon})$. La risposta casuale, che riporta la presenza vera con probabilità $e^{\varepsilon}/(1 + e^{\varepsilon})$ e quella opposta altrimenti, ha parametro $\varepsilon$ e raggiunge il limite. Contro il conteggio con il rumore di Laplace, la regola migliore risponde «c’è» quando la risposta supera di un mezzo il conteggio senza la persona, e indovina con probabilità $1 - \frac{1}{2} e^{-\varepsilon/2}$, che sta sotto il limite.

*Dimostrazione.* Sia $S$ l’insieme delle risposte per cui la regola dice «c’è», e siano $a$ e $b$ le probabilità di $S$ con la persona e senza. La regola indovina con probabilità $\frac{1}{2}(a + 1 - b)$. La definizione, applicata a $S$ e al suo complemento, dà $a \le e^{\varepsilon} b$ e $1 - b \le e^{\varepsilon}(1 - a)$. Sommando la prima disuguaglianza alla seconda moltiplicata per $e^{\varepsilon}$, si ottiene $(1 + e^{\varepsilon})(a - b) \le e^{2\varepsilon} - 1$, cioè $a - b \le (e^{\varepsilon} - 1)/(e^{\varepsilon} + 1)$, e la probabilità di indovinare è al più $\frac{1}{2}\left(1 + \frac{e^{\varepsilon} - 1}{e^{\varepsilon} + 1}\right) = e^{\varepsilon}/(1 + e^{\varepsilon})$. La risposta casuale dà a ogni risposta probabilità $e^{\varepsilon}/(1 + e^{\varepsilon})$ o $1/(1 + e^{\varepsilon})$ secondo che coincida con la verità, con rapporto esattamente $e^{\varepsilon}$, e chi le crede indovina con la prima probabilità. Per il meccanismo di Laplace, con probabilità uguali la regola migliore sceglie l’ipotesi più verosimile; posto a zero il conteggio senza la persona, la densità con la persona supera l’altra esattamente quando $|x - 1| < |x|$, cioè per $x > \frac{1}{2}$. La regola sbaglia quando il rumore supera $\frac{1}{2}$ nella direzione sbagliata, con probabilità $\frac{1}{2} e^{-\varepsilon/2}$ in entrambi i casi. Infine $1 - \frac{1}{2} e^{-\varepsilon/2} < e^{\varepsilon}/(1 + e^{\varepsilon})$ per ogni $\varepsilon > 0$, perché la differenza fra i due membri vale $\frac{1}{2}e^{-\varepsilon/2} - 1/(1 + e^{\varepsilon})$, e $e^{-\varepsilon/2}(1 + e^{\varepsilon}) = e^{-\varepsilon/2} + e^{\varepsilon/2} > 2$.

∎

```esperimento nome=appartenenza
La frequenza con cui l’attaccante indovina se la persona è nei dati, al crescere di ε, contro il rumore di Laplace e contro la risposta casuale, che tocca il limite della definizione.
```

## Il bilancio del censimento {#bilancio}

La protezione si paga con l’errore: il rumore di Laplace di scala $1/\varepsilon$ ha deviazione standard $\sqrt{2}/\varepsilon$, e ogni domanda in più consuma il bilancio. Per il censimento del 2020 il Census Bureau ha adottato la riservatezza differenziale e, nel giugno 2021, ha fissato per i dati usati nel ridisegno dei collegi un bilancio complessivo $\varepsilon = 19{,}61$, di cui $17{,}14$ per le persone e $2{,}47$ per le abitazioni, più alto dei $12{,}2$ dei dati di prova pubblicati in aprile. Alcuni conteggi restano esatti per scelta, come la popolazione di ogni stato. Il rapporto finale delle National Academies sul censimento osserva che con valori così alti la protezione effettivamente ottenuta è più difficile da conoscere. La Proposizione 1 ne mostra la ragione: il limite che la definizione garantisce contro l’attaccante che sa tutto il resto si avvicina a $1$ quando $\varepsilon$ cresce, e la protezione che resta dipende allora da ciò che l’attaccante non sa e dal modo in cui il bilancio è distribuito fra le domande.

## Domanda: La risposta casuale di Warner {#warner}

Nel 1965 Stanley Warner propose un metodo per le domande imbarazzanti, come l’appartenenza a un gruppo $A$: chi risponde fa girare di nascosto una ruota che indica $A$ con probabilità $3/4$ e il gruppo opposto altrimenti, e dice soltanto, sinceramente, se la ruota indica il gruppo a cui appartiene. Il lettore spieghi perché il metodo è differenzialmente riservato, con quale parametro, quanto bene un attaccante indovina la risposta vera, e come si stima ugualmente la frazione dei «sì» nella popolazione.

```risposta
**Il parametro.** Chi appartiene ad $A$ dice «sì» con probabilità $3/4$, chi non vi appartiene con probabilità $1/4$: ogni risposta osservata coincide con la verità con probabilità $3/4$. Il rapporto fra le probabilità di una stessa risposta, per le due verità possibili, vale al più $3$, e il parametro è $\varepsilon = \ln 3 \approx 1{,}10$.

**L’attaccante.** Chi crede alla risposta indovina con probabilità $3/4$, che è proprio $e^{\varepsilon}/(1 + e^{\varepsilon})$ con $e^{\varepsilon} = 3$: per la Proposizione 1 nessuno fa meglio.

**La stima.** Se $\pi$ è la frazione vera dei «sì», la frazione attesa dei «sì» osservati è $\frac{3}{4}\pi + \frac{1}{4}(1 - \pi) = \frac{1}{4} + \frac{1}{2}\pi$. Dalla frazione osservata $y$ si stima dunque $\pi = 2y - \frac{1}{2}$: la popolazione resta misurabile mentre ogni singola risposta resta incerta.
```

## Problema: Dieci domande {#dieci}

Una base di dati risponde alle domande di conteggio con il rumore di Laplace. Il lettore calcoli, per $\varepsilon = 0{,}1$ e per $\varepsilon = 1$, la probabilità che l’attaccante della Proposizione 1 indovini, il limite della definizione e la deviazione standard del rumore. Un analista pone dieci domande sulla stessa persona, ciascuna con $\varepsilon = 0{,}1$: quale limite vale? Che cosa dice il limite con $\varepsilon = 17{,}14$?

```svolgimento
**ε = 0.1.** L’attaccante indovina con probabilità $1 - \frac{1}{2}e^{-0{,}05} \approx 0{,}524$, il limite è $e^{0{,}1}/(1 + e^{0{,}1}) \approx 0{,}525$, e la deviazione standard del rumore è $\sqrt{2}/0{,}1 \approx 14{,}1$.

**ε = 1.** L’attaccante indovina con probabilità $1 - \frac{1}{2}e^{-0{,}5} \approx 0{,}697$, il limite è $e/(1 + e) \approx 0{,}731$, e la deviazione standard è $\sqrt{2} \approx 1{,}41$: meno rumore, meno protezione.

**Dieci domande.** Per la composizione le dieci risposte insieme hanno parametro $10 \cdot 0{,}1 = 1$, e il limite è di nuovo $0{,}731$: dieci domande caute proteggono quanto una sola domanda meno cauta.

**ε = 17.14.** Il limite è $1/(1 + e^{-17{,}14})$, che differisce da $1$ per circa $3{,}6 \cdot 10^{-8}$: da solo, contro un attaccante che conosce tutti gli altri dati, non esclude quasi nulla. La protezione dei dati pubblicati, se c’è, viene da ciò che il limite non considera.
```
