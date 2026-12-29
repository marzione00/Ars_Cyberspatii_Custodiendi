---
titolo: Tracce di esecuzione e chiamate di sistema
obiettivo: Distinguere il rilevamento dell’abuso da quello dell’anomalia, riconoscere nel teorema di Rice il limite di ogni rilevatore, descrivere il profilo di Forrest fatto di brevi sequenze di chiamate di sistema e l’attacco che lo imita, e dimostrare quanto spesso un profilo appreso da un campione finito scambia il comportamento normale per un’intrusione, e come stimarlo dal campione stesso.
simbolo: traccia
fonti: D. E. Denning, An Intrusion-Detection Model, IEEE Transactions on Software Engineering 13 (2), 1987 | H. G. Rice, Classes of Recursively Enumerable Sets and Their Decision Problems, Transactions of the American Mathematical Society 74, 1953 | F. Cohen, Computer Viruses: Theory and Experiments, Computers & Security 6, 1987 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.4.2.1–21.4.2.2 | S. Forrest, S. A. Hofmeyr, A. Somayaji, T. A. Longstaff, A Sense of Self for Unix Processes, IEEE S&P, 1996 | D. Wagner, P. Soto, Mimicry Attacks on Host-Based Intrusion Detection Systems, ACM CCS, 2002 | I. J. Good, The Population Frequencies of Species and the Estimation of Population Parameters, Biometrika 40, 1953
---
Chi abita a lungo in una casa ne conosce i rumori: il frigorifero che riparte, la caldaia che si accende, le tubature d’inverno. Di notte un rumore nuovo sveglia, benché nessuno saprebbe descrivere in anticipo tutti i rumori sospetti. Chi sorveglia così possiede un elenco dei suoni consueti e tratta come allarme tutto il resto, senza bisogno di un elenco dei ladri. Il metodo ha due difetti, che questa lezione misura: un ladro che imita i rumori della casa passa inosservato, e la prima notte di vento produce un allarme che nessun ladro ha causato.

Proteggere un sistema significa anche accorgersi di quando le protezioni hanno ceduto. Dorothy Denning propose nel 1987 un modello di rilevamento delle intrusioni fondato su profili del comportamento ordinario di utenti e programmi, rispetto ai quali misurare le deviazioni. Anderson distingue due famiglie. I sistemi che cercano l’**abuso** lavorano con un modello dell’attaccante, come gli antivirus che cercano la firma di un programma noto; quelli che cercano l’**anomalia** lavorano con un modello del comportamento normale e segnalano ciò che se ne allontana, nella speranza di riconoscere anche gli attacchi che nessuno ha ancora catalogato.

## Il limite di Rice {#rice}

Nel 1953 Henry Rice dimostrò che ogni proprietà non banale della funzione calcolata da un programma è indecidibile. Supponiamo che un programma $D$ riconosca una tale proprietà, posseduta da un programma $T$ e non da quello che non termina mai. Dati un programma $Q$ e un ingresso $x$, costruiamo il programma che prima esegue $Q$ su $x$ e poi si comporta come $T$: la sua funzione ha la proprietà esattamente quando $Q$ termina su $x$, e $D$ deciderebbe il problema della terminazione, che Turing aveva dimostrato indecidibile. Fred Cohen applicò l’argomento ai virus nel 1987: nessun programma decide, per ogni programma, se è un virus, e Anderson ne trae la conseguenza che dal rilevamento non ci si può aspettare una soluzione completa. Ogni rilevatore decide dunque su un’approssimazione, una firma sintattica o un campione di comportamento, e sbaglia in entrambe le direzioni: lascia passare qualche intrusione e scambia per intrusione qualche comportamento lecito. La domanda diventa quanto spesso, e a quale prezzo.

## Il senso di sé {#se}

Stephanie Forrest, Steven Hofmeyr, Anil Somayaji e Thomas Longstaff presero nel 1996 l’idea dal sistema immunitario: il **sé** di un processo privilegiato è il suo comportamento normale, descritto dalle brevi sequenze di chiamate di sistema che esegue, lette attraverso una finestra che scorre sulla traccia. Il profilo è l’insieme delle finestre osservate durante il funzionamento ordinario; un processo in esecuzione è anomalo quando produce finestre assenti dal profilo. Per sendmail il profilo fu costruito con 112 messaggi artificiali, che produssero più di un milione e mezzo di chiamate; con finestre di lunghezza 6 contava circa 1500 voci, e le figure dell’articolo mostrano che le novità cessavano dopo circa tremila chiamate. Le intrusioni provate producevano, secondo la lunghezza della finestra, fra lo 0,3% e il 5,3% di sequenze anomale.

Nel 2002 David Wagner e Paolo Soto mostrarono il punto debole: un attaccante che conosce il profilo può intercalare alle chiamate dell’attacco chiamate prive di effetto, scelte in modo che ogni finestra della sua traccia compaia nel profilo, e conservare intatto ciò che l’attacco fa. È l’**attacco per imitazione**, e ripete in piccolo il teorema di Rice: il rilevatore guarda un’approssimazione del comportamento, e chi conosce l’approssimazione la attraversa.

## Il profilo incompleto {#profilo}

L’errore opposto nasce dal campione. Un profilo appreso da un numero finito di finestre manca delle finestre normali più rare, e ogni finestra normale nuova assente dal profilo è un **falso allarme**. Nel modello le finestre normali sono estratte indipendentemente da una distribuzione $p_1, \dots, p_K$ su $K$ tipi, e il profilo contiene i tipi comparsi fra le prime $N$.

**Proposizione 1.** Una finestra normale nuova manca dal profilo, in media, con probabilità $\sum_i p_i (1 - p_i)^N$. La frazione $N_1/N$ delle finestre osservate il cui tipo compare una volta sola ha media $\sum_i p_i (1 - p_i)^{N-1}$, che supera la precedente al più di $1/N$.

*Dimostrazione.* La finestra nuova è di tipo $i$ con probabilità $p_i$, e quel tipo è assente da $N$ osservazioni indipendenti con probabilità $(1 - p_i)^N$; sommando sui tipi si ottiene la prima media. Il tipo $i$ compare esattamente una volta con probabilità $N p_i (1 - p_i)^{N-1}$, dunque $N_1$ ha media $\sum_i N p_i (1 - p_i)^{N-1}$, e $N_1/N$ ha la media dell’enunciato. La differenza fra le due medie è $\sum_i p_i^2 (1 - p_i)^{N-1}$. La funzione $p (1 - p)^{N-1}$ ha il massimo in $p = 1/N$, dove vale $(1/N)(1 - 1/N)^{N-1} \le 1/N$; quindi ogni termine è al più $p_i/N$, e la somma al più $1/N$.

∎

```esperimento nome=profilo
La probabilità che una finestra normale nuova manchi dal profilo, al crescere delle finestre osservate, con finestre equiprobabili o con una coda lunga di finestre rare.
```

La stima $N_1/N$ è quella che Irving John Good pubblicò nel 1953 attribuendola ad Alan Turing, nata per stimare la probabilità complessiva delle specie che un campione non ha ancora incontrato. Per il rilevatore ha un significato preciso: il campione d’addestramento basta a stimare quanti falsi allarmi produrrà, senza dati di prova. Quando la distribuzione ha una coda lunga, come quella in cui la frequenza di un tipo è inversa al suo rango, le finestre rare continuano ad affiorare a lungo, e la probabilità di falso allarme scende lentamente.

## Domanda: Finestre più lunghe {#lunghe}

Un rilevatore come quello di Forrest usa finestre di lunghezza 6, e un attaccante che conosce il profilo lo aggira per imitazione. Il gestore propone di passare a finestre più lunghe. Il lettore spieghi che cosa guadagna e che cosa paga.

```risposta
**Il guadagno.** Una finestra più lunga prescrive un tratto più lungo di comportamento: meno sequenze sono ammesse, e l’imitazione richiede di trovare chiamate innocue che rispettino vincoli più stretti. L’attacco diventa più difficile, ma resta possibile finché esiste una sequenza di finestre del profilo che realizza lo stesso effetto; il limite di Rice resta dov’era.

**Il prezzo.** Ogni finestra di lunghezza 7 contiene una finestra di lunghezza 6, dunque i tipi di finestra possono soltanto crescere e le probabilità dividersi fra più tipi. Per la Proposizione 1, a parità di addestramento cresce la probabilità che una finestra normale nuova manchi dal profilo: più falsi allarmi, o più dati per evitarli. La stima di Good e Turing sul nuovo campione dice di quanto.
```

## Problema: Dodici finestre rare {#rare}

Un profilo ha osservato 3000 finestre, e 12 tipi vi compaiono una volta sola. Il lettore stimi con la Proposizione 1 la probabilità che una finestra normale nuova produca un falso allarme e il numero medio di falsi allarmi in una traccia normale di 10 000 finestre; di quanto può sbagliare in media la stima? Se le finestre normali fossero di 200 tipi equiprobabili, quante finestre servirebbero perché la probabilità di falso allarme scenda sotto l’1%?

```svolgimento
**La stima.** La frazione delle finestre il cui tipo compare una volta è $12/3000 = 0{,}004$: circa quattro falsi allarmi ogni mille finestre normali.

**La traccia.** Per la linearità della media, una traccia di $10\,000$ finestre produce in media circa $10\,000 \cdot 0{,}004 = 40$ falsi allarmi: un rilevatore che segnala ogni finestra assente dal profilo non è usabile, e occorre una soglia sul numero o sulla frazione delle finestre anomale, come la percentuale usata da Forrest.

**L’errore.** In media la stima supera la probabilità vera al più di $1/3000 \approx 0{,}00033$.

**Duecento tipi.** La probabilità è $(1 - 1/200)^N$, e scende sotto $0{,}01$ quando $N \ge \ln 0{,}01 / \ln 0{,}995 \approx 918{,}7$: servono 919 finestre.
```
