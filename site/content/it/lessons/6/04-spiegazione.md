---
titolo: La spiegazione delle decisioni
obiettivo: Mostrare perché un rilevatore deve dire su che cosa fonda un allarme, definire il valore di Shapley come ripartizione del punteggio fra le caratteristiche di un evento, dimostrare quanto costa stimarlo con permutazioni casuali e perché il costo nasce dalle interazioni, e riconoscere i limiti di una spiegazione davanti a chi la può manipolare.
simbolo: tabella
fonti: L. S. Shapley, A Value for n-Person Games, Contributions to the Theory of Games II, Annals of Mathematics Studies 28, 1953 | E. Štrumbelj, I. Kononenko, Explaining Prediction Models and Individual Predictions with Feature Contributions, Knowledge and Information Systems 41, 2014 | M. T. Ribeiro, S. Singh, C. Guestrin, “Why Should I Trust You?”: Explaining the Predictions of Any Classifier, ACM KDD, 2016 | S. M. Lundberg, S.-I. Lee, A Unified Approach to Interpreting Model Predictions, NeurIPS, 2017 | A. Warnecke, D. Arp, C. Wressnegger, K. Rieck, Evaluating Explanation Methods for Deep Learning in Security, IEEE EuroS&P, 2020 | D. Slack, S. Hilgard, E. Jia, S. Singh, H. Lakkaraju, Fooling LIME and SHAP: Adversarial Attacks on Post hoc Explanation Methods, AAAI/ACM AIES, 2020
---
Tre amici tornano a casa con lo stesso taxi. Anna abita a cinque chilometri, Bruno a dieci, Carla a quindici, lungo la stessa strada, e la corsa costa quanto il tragitto più lungo. Come dividere il prezzo? Il lettore provi a proporre una regola prima di proseguire. Dividere in tre parti uguali fa pagare ad Anna un tratto di strada che non le serviva; far pagare a ciascuno il proprio tragitto conta i primi cinque chilometri tre volte e i cinque successivi due. Una regola ragionevole divide ogni tratto fra chi lo percorre: i primi cinque chilometri fra tutti e tre, i cinque successivi fra Bruno e Carla, gli ultimi soltanto a Carla. La regola ha un nome, e ritorna quando si vuole dividere un allarme fra le sue cause.

Un allarme che non dice perché è suonato costa due volte: il tempo di chi deve ricostruirne la ragione, e la fiducia di chi, dopo molti allarmi oscuri, smette di ascoltarli. Le reti neurali usate per riconoscere programmi ostili sono difficili da leggere, e Alexander Warnecke, Daniel Arp, Christian Wressnegger e Konrad Rieck osservavano nel 2020 che un sistema che non si può interpretare è difficile da verificare e da proteggere. Una **spiegazione** attribuisce il punteggio di un evento alle sue caratteristiche: la connessione verso l’esterno, il file eseguibile scritto, la chiamata privilegiata. Marco Tulio Ribeiro, Sameer Singh e Carlos Guestrin proposero nel 2016 il metodo LIME, che approssima il modello vicino all’evento con un modello lineare; Scott Lundberg e Su-In Lee unificarono nel 2017 diversi metodi intorno a una quantità della teoria dei giochi.

## Il valore di Shapley {#shapley}

Lloyd Shapley cercava nel 1953 il modo giusto di dividere fra i giocatori di una coalizione ciò che la coalizione guadagna. Le caratteristiche di un evento sono i giocatori; il guadagno di un insieme $S$ di caratteristiche è il punteggio $v(S)$ che il rilevatore dà all’evento quando sono presenti soltanto quelle. Il **valore di Shapley** della caratteristica $i$ è il suo contributo marginale medio, quando le caratteristiche si aggiungono in un ordine scelto a caso fra tutti gli $n!$ possibili:
$$\phi_i = \frac{1}{n!} \sum_{\sigma} (v(P_\sigma(i) \cup \{i\}) - v(P_\sigma(i))),$$
dove $P_\sigma(i)$ è l’insieme delle caratteristiche che precedono $i$ nell’ordine $\sigma$. Shapley dimostrò che è l’unica ripartizione che distribuisce esattamente il punteggio, $\sum_i \phi_i = v(N) - v(\emptyset)$, dove $N$ è l’insieme di tutte le caratteristiche, tratta allo stesso modo caratteristiche che contano allo stesso modo, assegna zero a una caratteristica che non cambia mai nulla e si somma quando si sommano i giochi. La ripartizione dipende però da un riferimento: $v(\emptyset)$ è il punteggio di un evento privo di tutte le caratteristiche, e scegliere come riferimento un evento medio, o un evento normale tipico, cambia i valori. Una spiegazione risponde sempre alla domanda «rispetto a che cosa», e chi la legge deve conoscere la risposta.

Con molte caratteristiche gli ordini sono troppi, ed Erik Štrumbelj e Igor Kononenko proposero di stimare il valore su $m$ ordini estratti a caso. Sia $\sigma_i^2$ la varianza del contributo marginale di $i$ su un ordine casuale.

**Proposizione 1.** La media dei contributi di $i$ su $m$ ordini estratti indipendentemente ha media $\phi_i$ ed errore quadratico medio $\sigma_i^2/m$. Se il punteggio è additivo, cioè $v(S) = \sum_{j \in S} a_j$, ogni $\sigma_i^2$ è nullo e un solo ordine dà la spiegazione esatta.

*Dimostrazione.* Su un ordine casuale il contributo di $i$ ha media $\phi_i$, per la definizione stessa del valore, e varianza $\sigma_i^2$. La media di $m$ contributi indipendenti ha la stessa media e varianza $\sigma_i^2/m$; poiché la stima non ha distorsione, l’errore quadratico medio è la varianza. Se il punteggio è additivo, il contributo di $i$ vale $a_i$ in ogni ordine, la varianza è nulla, e $\phi_i = a_i$.

∎

Il costo della spiegazione nasce dunque dalle **interazioni**, dalle parti del punteggio che dipendono da più caratteristiche insieme. Nel modello della lezione un evento ha cinque caratteristiche, la connessione verso l’esterno, la scrittura di un file eseguibile, la creazione di un processo figlio, l’uso di chiamate privilegiate e l’attività in un orario insolito, con pesi $1$, $1$, $0{,}5$, $0{,}5$ e $0{,}25$. Il modello con interazioni aggiunge $\lambda$ quando compaiono insieme le prime due, il programma che scarica e scrive un eseguibile, $\lambda$ quando compaiono insieme la terza e la quarta, e $\lambda$ quando compaiono insieme la prima, la seconda e la quarta.

```esperimento nome=spiegazione
La radice dell’errore quadratico medio della spiegazione stimata, media sulle cinque caratteristiche, al crescere degli ordini estratti. Con il modello additivo l’errore è nullo fin dal primo ordine.
```

## Spiegazioni manipolabili {#manipolabili}

Una spiegazione ha anche un avversario. LIME e i metodi fondati su Shapley interrogano il modello su eventi artificiali, ottenuti togliendo o alterando caratteristiche, che spesso non somigliano agli eventi veri. Dylan Slack, Sophie Hilgard, Emily Jia, Sameer Singh e Himabindu Lakkaraju costruirono nel 2020 un’impalcatura che riconosce questi eventi artificiali: sugli eventi veri decide con il modello distorto da nascondere, su quelli artificiali con un modello innocuo, e le spiegazioni mostrano il secondo. Warnecke e i colleghi, confrontando sei metodi di spiegazione su quattro sistemi per il riconoscimento di programmi ostili e la ricerca di vulnerabilità, trovarono differenze marcate fra i metodi, e aggiunsero ai criteri generali, l’accuratezza e la concisione della spiegazione, criteri propri della sicurezza: la completezza, la stabilità, l’efficienza e la robustezza contro chi la manipola. Una spiegazione è un secondo modello, e va valutata come il primo.

## Domanda: La spiegazione più semplice {#semplice}

Consideriamo soltanto le prime due caratteristiche del rilevatore della lezione, la connessione verso l’esterno e la scrittura di un eseguibile, con pesi $1$ e $1$ e l’interazione $\lambda$ quando compaiono insieme. Un analista propone di spiegare ogni allarme mostrando, per ciascuna caratteristica, la variazione del punteggio quando la si toglie lasciando l’altra. Il lettore spieghi che cosa mostra questo metodo per le prime due caratteristiche e perché non rispetta la ripartizione esatta del punteggio.

```risposta
**Il metodo dell’analista.** Togliendo la connessione con la scrittura presente il punteggio scende di $1 + \lambda$, perché sparisce anche l’interazione; lo stesso accade togliendo la scrittura. Il metodo attribuisce dunque $1 + \lambda$ a ciascuna delle due.

**La ripartizione.** Il contributo congiunto delle due caratteristiche è $2 + \lambda$, e il metodo ne attribuisce $2 + 2\lambda$: conta l’interazione due volte. Il valore di Shapley la divide a metà, $1 + \lambda/2$ ciascuna per la sola coppia, perché in metà degli ordini l’una precede l’altra.

**La conseguenza.** Con le interazioni le spiegazioni ingenue gonfiano le caratteristiche che agiscono insieme, ed è proprio lì che la stima di Shapley costa di più.
```

## Problema: La varianza di una caratteristica {#varianza}

Nel modello con interazioni della lezione, il lettore calcoli il valore di Shapley di ciascuna caratteristica, verifichi che la loro somma sia il punteggio dell’evento completo e calcoli la varianza del contributo della terza caratteristica. La media delle cinque varianze è $\lambda^2/2$: quanti ordini servono, con $\lambda = 2$, perché la radice dell’errore quadratico medio scenda sotto $0{,}1$?

```svolgimento
**I valori.** Un’interazione fra $k$ caratteristiche si divide in parti uguali fra loro, perché ciascuna è l’ultima ad arrivare in un ordine su $k$. Quindi $\phi_1 = \phi_2 = 1 + \lambda/2 + \lambda/3$, $\phi_3 = 0{,}5 + \lambda/2$, $\phi_4 = 0{,}5 + \lambda/2 + \lambda/3$, $\phi_5 = 0{,}25$.

**La somma.** $\sum_i \phi_i = 3{,}25 + 3\lambda$, che è il punteggio dell’evento completo, con le cinque caratteristiche e le tre interazioni.

**La terza caratteristica.** Il suo contributo vale $0{,}5 + \lambda$ se la quarta la precede e $0{,}5$ altrimenti, ciascuno con probabilità un mezzo: la varianza è $\lambda^2/4$.

**Gli ordini.** L’errore è $\sqrt{\lambda^2/(2m)} = \lambda/\sqrt{2m}$; con $\lambda = 2$ serve $2/\sqrt{2m} < 0{,}1$, cioè $m > 200$: 201 ordini, contro uno solo per il modello additivo.
```
