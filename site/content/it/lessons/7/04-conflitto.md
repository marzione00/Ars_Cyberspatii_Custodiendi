---
titolo: La natura del conflitto nel ciberspazio
obiettivo: Confrontare le tesi di chi vede nel ciberspazio un nuovo campo di battaglia e di chi vi vede soprattutto sabotaggio, spionaggio e sovversione, esaminare Stuxnet e l’attacco alla rete elettrica ucraina del 2015, e dimostrare con un modello di Axelrod e Iliev perché una capacità offensiva che si consuma con l’uso viene conservata per le occasioni di posta alta.
simbolo: emissione
fonti: T. Rid, Cyber War Will Not Take Place, Journal of Strategic Studies 35 (1), 2012 | E. Gartzke, The Myth of Cyberwar: Bringing War in Cyberspace Back Down to Earth, International Security 38 (2), 2013 | N. Falliere, L. O Murchu, E. Chien, W32.Stuxnet Dossier, Symantec, 2011 | R. M. Lee, M. J. Assante, T. Conway, Analysis of the Cyber Attack on the Ukrainian Power Grid, E-ISAC, 2016 | R. Axelrod, R. Iliev, Timing of Cyber Conflict, Proceedings of the National Academy of Sciences 111 (4), 2014 | R. Anderson, Security Engineering, 3rd ed., 2020, §23.8.4
---
La parola *ciberspazio* nacque in un racconto di fantascienza, e la parola guerra le fu accostata presto. Anderson ricorda che il Pentagono adottò l’espressione «guerra dell’informazione» nel 1998, la cambiò in «operazioni dell’informazione» nel 2006 e in «operazioni nel ciberspazio» nel 2013, e che molte idee iniziali sono state abbandonate per strada: che l’attribuzione fosse impossibile, e che bastasse colpire la rete elettrica di un avversario per vincere senza vittime. I paesi più sviluppati sono anche i più esposti, e un attacco che colpisse soprattutto i civili farebbe dei suoi autori dei criminali di guerra. Resta la domanda di fondo: il conflitto nel ciberspazio è una guerra, o qualcosa d’altro?

## La guerra che non avrà luogo {#guerra}

Thomas Rid rispose nel 2012, con un titolo che riprende Jean Giraudoux: la guerra cibernetica non avrà luogo. Seguendo Clausewitz, chiamò guerra un atto di forza che sia violento, strumentale e politico, e osservò che nessun attacco informatico noto possedeva insieme le tre qualità. Gli attacchi politici visti fino ad allora, sosteneva, sono versioni raffinate di tre attività antiche quanto la guerra: il **sabotaggio**, lo **spionaggio** e la **sovversione**. Erik Gartzke obiettò l’anno seguente da un altro lato: i danni di un attacco informatico sono temporanei, e per tradursi in un vantaggio politico durevole devono essere sfruttati da altri mezzi, compresa la forza convenzionale; per questo il conflitto cibernetico serve soprattutto a chi è già forte, come complemento delle armi esistenti.

## Due casi {#casi}

Stuxnet fu segnalato il 17 giugno 2010 dall’azienda bielorussa VirusBlokAda, ma esisteva da almeno un anno. Secondo l’analisi di Nicolas Falliere, Liam O Murchu ed Eric Chien per Symantec, usava quattro vulnerabilità di Windows non ancora corrette, un driver firmato con il certificato valido di un produttore di semiconduttori, e il primo programma noto capace di nascondersi in un controllore industriale; cercava il software Siemens che programma quei controllori, e la maggior parte delle infezioni era in Iran. Nella classificazione di Rid è sabotaggio: un danno fisico ottenuto senza esplosioni, mirato a un impianto preciso. Robert Axelrod osservò che la sua efficacia dipendeva dal fatto che quattro vulnerabilità restassero aperte nello stesso momento, e che dunque non poteva aspettare a lungo.

Il 23 dicembre 2015 tre società di distribuzione elettrica ucraine furono attaccate quasi nello stesso momento, e circa 225 000 clienti rimasero senza corrente per alcune ore. L’analisi di Robert Lee, Michael Assante e Tim Conway descrisse mesi di ricognizione, l’uso di credenziali rubate per manovrare a distanza i sistemi di controllo, la cancellazione dei dati per ritardare il ripristino e il blocco dei centralini telefonici perché i clienti non potessero segnalare il guasto. Fu il primo attacco riconosciuto pubblicamente che abbia tolto la corrente a una rete; i tecnici la ripristinarono a mano, e la violenza, nel senso di Rid, rimase assente.

## Il momento giusto {#momento}

Chi possiede una bottiglia di vino pregiato conosce il problema in piccolo. Aprirla per una cena qualunque spreca anni di attesa; conservarla troppo a lungo espone al rischio che il tappo ceda e il vino vada perduto. La decisione dipende da due grandezze: quanto valgono le occasioni che si presentano, e quanto è probabile che la bottiglia arrivi intatta all’occasione successiva.

Robert Axelrod e Rumen Iliev studiarono nel 2014 quando conviene usare una capacità offensiva, come una vulnerabilità che solo l’attaccante conosce. Distinsero la **furtività**, la probabilità che l’uso non la faccia scoprire, e la **persistenza**, la probabilità che resti utilizzabile se non viene usata. In una versione semplificata del loro modello l’uso la rivela e la consuma sempre, cioè la furtività è nulla; a ogni periodo si presenta un’occasione di valore $S$, distribuito uniformemente fra $0$ e $1$, e chi possiede la capacità può usarla, guadagnando $S$, oppure attendere, conservandola con probabilità $p$.

**Proposizione 1.** La strategia migliore usa la capacità alla prima occasione con $S \ge t$, dove
$$t = \frac{1 - \sqrt{1 - p^2}}{p},$$
e il valore di possederla è $t/p$. La soglia cresce con la persistenza e tende a $1$ quando $p$ tende a $1$.

*Dimostrazione.* Sia $V$ il valore di possedere la capacità all’inizio di un periodo, prima di vedere l’occasione. Attendere vale $pV$, perché la capacità sopravvive con probabilità $p$ e il problema si ripresenta uguale; usare vale $S$. Dunque conviene usare quando $S \ge pV$, e $V = E[\max(S, pV)]$. Con $t = pV$ e $S$ uniforme, $E[\max(S, t)] = t \cdot t + \int_t^1 s\,ds = (1 + t^2)/2$, sicché $t = p(1 + t^2)/2$, cioè $p t^2 - 2t + p = 0$. La radice compresa fra $0$ e $1$ è quella dell’enunciato, e $V = t/p$. Scritta come $t = p/(1 + \sqrt{1 - p^2})$, la soglia cresce con $p$ e vale $1$ per $p = 1$.

∎

La proposizione spiega perché la calma non rassicura: un avversario razionale che possiede capacità persistenti le conserva per le poche occasioni in cui la posta è alta, e il loro mancato uso non dice che non esistano. Le capacità poco persistenti, come quella di Stuxnet, vanno invece usate presto. Il modello completo di Axelrod e Iliev aggiunge la furtività: una capacità che l’uso non rivela può essere usata più volte, e l’attesa costa meno.

## Domanda: Sabotaggio o guerra {#sabotaggio}

L’attacco alla rete elettrica ucraina del 2015 tolse la corrente a circa 225 000 clienti. Secondo i criteri di Rid, fu un atto di guerra? Il lettore spieghi che cosa obietterebbe Gartzke.

```risposta
**I criteri di Rid.** L’attacco fu strumentale, perché usava l’interruzione della corrente come mezzo, e probabilmente politico, dati il bersaglio e il momento; non fu violento nel senso di Clausewitz, perché non uccise né ferì nessuno e la corrente tornò in poche ore. Rid lo classificherebbe come sabotaggio, con una componente di sovversione nella pressione sulla popolazione.

**L’obiezione di Gartzke.** Gartzke guarderebbe agli effetti: un danno di poche ore non cambia da solo i rapporti di forza, e acquista peso politico soltanto se si accompagna ad altri mezzi di pressione, compresi quelli militari. Il suo valore sta in ciò che annuncia o accompagna, più che in ciò che distrugge.

**Ciò che resta.** I due autori concordano sul punto essenziale: gli attacchi informatici visti finora assomigliano più al sabotaggio e allo spionaggio che alla guerra, e il loro peso dipende dal contesto in cui avvengono.
```

## Problema: La posta e la pazienza {#posta}

Nel modello della Proposizione 1, il lettore calcoli la soglia e il valore di una capacità con persistenza $0{,}5$, $0{,}9$ e $0{,}99$. Con persistenza $0{,}9$, quante occasioni passano in media prima che la capacità venga usata o perduta?

```svolgimento
**Le soglie.** Con $p = 0{,}5$, $t = (1 - \sqrt{0{,}75})/0{,}5 \approx 0{,}268$ e il valore è circa $0{,}536$; con $p = 0{,}9$, $t = (1 - \sqrt{0{,}19})/0{,}9 \approx 0{,}627$ e il valore è circa $0{,}696$; con $p = 0{,}99$, $t \approx 0{,}868$ e il valore è circa $0{,}876$.

**L’attesa.** Con $p = 0{,}9$ a ogni periodo l’occasione supera la soglia con probabilità $1 - 0{,}627 = 0{,}373$; altrimenti la capacità sopravvive con probabilità $0{,}9$. La vicenda continua al periodo seguente con probabilità $0{,}627 \cdot 0{,}9 \approx 0{,}564$, e il numero medio di occasioni osservate è $1/(1 - 0{,}564) \approx 2{,}3$.
```
