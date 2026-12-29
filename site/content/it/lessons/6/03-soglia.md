---
titolo: La scelta della soglia
obiettivo: Descrivere la curva che lega il tasso di rilevamento al tasso di falsi allarmi al variare della soglia, dimostrare con il lemma di Neyman e Pearson perché la regola migliore confronta un rapporto di verosimiglianze con una soglia, e ricavare la soglia che rende minimo il costo atteso, che dipende dalla frequenza di base e dal prezzo dei due errori più che dal rilevatore.
simbolo: scambio
fonti: J. Neyman, E. S. Pearson, On the Problem of the Most Efficient Tests of Statistical Hypotheses, Philosophical Transactions of the Royal Society A 231, 1933 | W. W. Peterson, T. G. Birdsall, W. C. Fox, The Theory of Signal Detectability, Transactions of the IRE Professional Group on Information Theory 4, 1954 | J. A. Hanley, B. J. McNeil, The Meaning and Use of the Area under a Receiver Operating Characteristic (ROC) Curve, Radiology 143, 1982 | J. W. Ulvila, J. E. Gaffney, Evaluation of Intrusion Detection Systems, Journal of Research of the National Institute of Standards and Technology 108, 2003 | A. A. Cárdenas, J. S. Baras, K. Seamon, A Framework for the Evaluation of Intrusion Detection Systems, IEEE S&P, 2006
---
Il rilevatore di fumo appeso in cucina suona ogni volta che il pane si abbrustolisce un poco troppo, e chi lo sopporta per qualche settimana finisce per togliergli la batteria. Un rilevatore meno sensibile tacerebbe davanti al pane e risponderebbe più tardi a un incendio vero. Fra i due c’è una manopola, e nessuna sua posizione elimina insieme i due errori: la manopola decide in quale proporzione commetterli. Questa lezione chiede dove metterla, e risponde con il prezzo dei due errori.

Quasi ogni rilevatore assegna a ciascun evento un punteggio, e la decisione nasce da una soglia: sopra, allarme; sotto, silenzio. Abbassare la soglia fa crescere insieme il tasso di rilevamento e quello di falsi allarmi, alzarla li fa scendere insieme, e ogni soglia corrisponde a una coppia di valori. L’insieme di queste coppie è la **curva ROC**, dall’inglese *receiver operating characteristic*, nata negli anni Cinquanta nella teoria della rilevazione dei segnali, che Wesley Peterson, Theodore Birdsall e William Fox formularono nel 1954 per la rilevazione dei segnali nel rumore. Nella valutazione dei rilevatori di intrusione condotta nel 1998 dal Lincoln Laboratory del MIT, come ricordano Jacob Ulvila e John Gaffney, le curve ROC furono usate per confrontare i sistemi, guardando quale curva stesse sopra l’altra.

## La regola migliore {#neyman}

Siano $p_0$ e $p_1$ le densità del punteggio $x$ per gli eventi normali e per quelli ostili, e sia $L(x) = p_1(x)/p_0(x)$ il **rapporto di verosimiglianza**.

**Proposizione 1.** Fra tutte le regole con tasso di falsi allarmi non superiore ad $\alpha$, quella che dà l’allarme quando $L(x) > k$, con $k$ scelto in modo che il suo tasso di falsi allarmi sia esattamente $\alpha$, ha il tasso di rilevamento più alto.

*Dimostrazione.* Sia $S^\ast$ l’insieme dei punteggi con $L(x) > k$ e $S$ quello di un’altra regola, con $P_0(S) \le \alpha = P_0(S^\ast)$. In ogni punto la quantità $(\mathbf{1}_{S^\ast}(x) - \mathbf{1}_{S}(x))(p_1(x) - k\,p_0(x))$ è non negativa: dentro $S^\ast$ il primo fattore è non negativo e il secondo positivo, fuori il primo è non positivo e il secondo non positivo. Integrando si ottiene $P_1(S^\ast) - P_1(S) \ge k\,(P_0(S^\ast) - P_0(S)) \ge 0$.

∎

È il lemma che Jerzy Neyman ed Egon Pearson dimostrarono nel 1933. Quando i punteggi degli eventi normali e di quelli ostili sono normali con la stessa deviazione standard e medie distanti $\delta$ deviazioni, il rapporto vale $e^{\delta x - \delta^2/2}$ e cresce con $x$: la regola migliore è proprio una soglia sul punteggio. L’area sotto la curva ROC vale allora $\Phi(\delta/\sqrt{2})$, e James Hanley e Barbara McNeil mostrarono nel 1982 che essa è in generale la probabilità che un evento ostile scelto a caso abbia un punteggio più alto di un evento normale scelto a caso.

Con la stessa ipotesi la curva ha una forma esplicita: al tasso di falsi allarmi $f$ corrisponde la soglia $t = \Phi^{-1}(1 - f)$, e il tasso di rilevamento è $1 - \Phi(t - \delta)$. La separazione conta più della soglia. Con un falso allarme ogni cento eventi il rilevamento è circa $0{,}37$ per $\delta = 2$ e circa $0{,}95$ per $\delta = 4$; con uno ogni mille scende a circa $0{,}14$ e $0{,}82$. Nessuna scelta della soglia restituisce ciò che manca alla separazione, che dipende da quali caratteristiche dell’evento il rilevatore sa misurare: la scelta delle caratteristiche, più della soglia, decide la qualità di un rilevatore.

## Il costo atteso {#costo}

La curva dice quali coppie sono possibili, non quale scegliere. Ulvila e Gaffney proposero di scegliere secondo il **costo atteso**, e Alvaro Cárdenas, John Baras e Karl Seamon lo riunirono nel 2006 con le altre misure in un quadro comune: un falso allarme costa il tempo di chi lo esamina, un’intrusione mancata il danno che produce. Sia $c_A$ il costo di un falso allarme, $c_M$ quello di un evento ostile mancato, $\pi$ la frequenza di base.

**Proposizione 2.** Con punteggi normali di uguale deviazione e medie distanti $\delta$, il costo atteso per evento della soglia $t$ è
$$C(t) = c_A (1 - \pi)(1 - \Phi(t)) + c_M\, \pi\, \Phi(t - \delta),$$
ed è minimo per
$$t^\ast = \frac{\delta}{2} + \frac{1}{\delta} \ln \frac{c_A (1 - \pi)}{c_M\, \pi}.$$

*Dimostrazione.* Un evento normale supera la soglia con probabilità $1 - \Phi(t)$, un evento ostile resta sotto con probabilità $\Phi(t - \delta)$; pesando i due errori con i loro costi e con le frequenze delle due specie di evento si ottiene $C(t)$. La derivata è $-c_A (1 - \pi)\varphi(t) + c_M \pi\, \varphi(t - \delta)$, dove $\varphi$ è la densità normale; si annulla quando $\varphi(t - \delta)/\varphi(t) = e^{\delta t - \delta^2/2}$ è uguale a $c_A(1 - \pi)/(c_M \pi)$, cioè in $t^\ast$. Il rapporto cresce con $t$, dunque la derivata è negativa prima di $t^\ast$ e positiva dopo, e $t^\ast$ è il minimo.

∎

```esperimento nome=soglia
Il costo medio per evento, misurato in unità del costo di sbagliare sempre, al variare della soglia. La curva ha il minimo nella soglia della Proposizione 2.
```

La soglia migliore dipende dal rilevatore soltanto attraverso $\delta$; il resto è la frequenza di base e il prezzo dei due errori, che cambiano da un luogo all’altro e da un mese all’altro. Se una mancanza costa di più, il logaritmo diminuisce e la soglia scende: si accettano più falsi allarmi per perdere meno intrusioni. Se gli eventi ostili diventano più rari, il logaritmo cresce e la soglia sale. Un rilevatore tarato in laboratorio, con molti attacchi, viene messo al lavoro dove gli attacchi sono rari, e la soglia che era giusta diventa troppo bassa. Cárdenas e i colleghi aggiunsero l’avversario che si adatta: chi attacca sceglie il modo di attaccare dopo aver visto la soglia, e la valutazione deve considerare la peggiore delle sue scelte.

## Domanda: Due curve che si incrociano {#incrocio}

Due rilevatori hanno curve ROC che si incrociano: A rileva di più quando i falsi allarmi sono pochi, B quando sono molti, e l’area sotto la curva di B è maggiore. Quale dei due conviene per un servizio in cui le intrusioni sono una su centomila eventi?

```risposta
**L’area.** L’area sotto la curva riassume tutte le soglie, comprese quelle in cui il rilevatore non lavorerà mai: è la probabilità che un evento ostile abbia un punteggio più alto di uno normale, e non dice nulla del punto in cui si opera.

**Il punto di lavoro.** Con una frequenza di base di $10^{-5}$ la lezione precedente impone tassi di falsi allarmi molto bassi, e per la Proposizione 2, salvo costi di mancanza enormi, la soglia migliore è alta. La regione che conta è l’inizio della curva, dove A sta sopra B.

**La scelta.** Conviene A, nonostante l’area minore. Il confronto fra curve che si incrociano si decide soltanto con i costi e con la frequenza di base del luogo in cui il rilevatore lavorerà.
```

## Problema: Il prezzo di una mancanza {#mancanza}

I punteggi hanno $\delta = 2$, gli eventi ostili sono dieci su mille, un falso allarme costa $1$ e un evento ostile mancato costa $50$. Il lettore calcoli la soglia di costo minimo, i tassi di falsi allarmi e di rilevamento che le corrispondono e il costo atteso per evento, e lo confronti con la soglia a metà fra le due medie. Dove va la soglia se una mancanza costa $500$? Qual è l’area sotto la curva ROC?

```svolgimento
**La soglia.** $t^\ast = 1 + \frac{1}{2}\ln\frac{0{,}99}{0{,}5} \approx 1{,}342$; i falsi allarmi sono $1 - \Phi(1{,}342) \approx 0{,}090$, il rilevamento $1 - \Phi(-0{,}658) \approx 0{,}745$.

**Il costo.** $C(t^\ast) \approx 0{,}99 \cdot 0{,}090 + 0{,}5 \cdot 0{,}255 \approx 0{,}217$ per evento, contro $0{,}99 \cdot 0{,}159 + 0{,}5 \cdot 0{,}159 \approx 0{,}236$ con la soglia a $1$, dove i due errori hanno la stessa probabilità: circa il 9% in più.

**Una mancanza da 500.** $t^\ast = 1 + \frac{1}{2}\ln\frac{0{,}99}{5} \approx 0{,}190$: la soglia scende, i falsi allarmi salgono a circa $0{,}42$ e il rilevamento a circa $0{,}965$.

**L’area.** $\Phi(2/\sqrt{2}) = \Phi(1{,}414) \approx 0{,}921$: la stessa in entrambi i casi, perché non dipende dai costi.
```
