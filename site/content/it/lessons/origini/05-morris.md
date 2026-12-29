---
titolo: Il verme di Morris
obiettivo: Ricostruire le vie per le quali il programma del 2 novembre 1988 entrava nelle macchine, dimostrare come la fiducia fra calcolatori ne moltiplicò la portata, e seguire la risposta tecnica, istituzionale e giudiziaria che ne seguì.
simbolo: rete
fonti: M. W. Eichin, J. A. Rochlis, With Microscope and Tweezers: An Analysis of the Internet Virus of November 1988, IEEE Symposium on Security and Privacy, 1989 | R. Morris, K. Thompson, Password Security: A Case History, Communications of the ACM 22 (11), 1979, pp. 594–597 | D. V. Klein, Foiling the Cracker: A Survey of, and Improvements to, Password Security, USENIX Security Workshop, 1990 | United States v. Morris, 928 F.2d 504, 2nd Cir., 1991 | O. Sheyner, J. Haines, S. Jha, R. Lippmann, J. M. Wing, Automated Generation and Analysis of Attack Graphs, IEEE Symposium on Security and Privacy, 2002 | R. Anderson, Security Engineering, 3rd ed., 2020, §21.3.2 | M. Bishop, Computer Security: Art and Science, 2nd ed., 2019, §§12.2.2.3, 23.3.1 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§3.2, 6.4
---
Il lettore immagini di scrivere un programma che si copia da un calcolatore all’altro e che, per non soffocare le macchine che raggiunge, prima di installarsi deve porsi una domanda: c’è già, qui, un’altra copia di me? La domanda sembra banale, e contiene un problema sottile. Se la risposta viene dalla macchina, un difensore può insegnarle a rispondere sempre di sì, e il programma si fermerà ovunque; se il programma ignora la risposta, nulla lo trattiene. Riconoscere sé stessi, in un ambiente in cui altri possono imitare la propria voce, è un problema che anche i sistemi immunitari conoscono bene. Il programma di cui parla questa lezione lo risolse male, e la sua storia comincia da quell’errore.

La sera di mercoledì 2 novembre 1988 un programma cominciò a copiarsi da un calcolatore all’altro di Internet, che allora collegava circa sessantamila macchine. Colpiva i sistemi Unix derivati dalla distribuzione di Berkeley, e nella notte rallentò fino all’arresto molte macchine di università e centri di ricerca. Lo aveva scritto Robert Tappan Morris, studente del primo anno di dottorato in informatica alla Cornell University.

Il capitolo «La soglia del contagio» di Ars Cybernetica racconta come nacque la cifra dei seimila calcolatori colpiti, che Mark Eichin e Jon Rochlis riconobbero come una congettura, e studia la propagazione con i modelli delle epidemie. Qui esamineremo altre tre questioni: per quali vie il programma entrava, perché la fiducia fra le macchine ne moltiplicò la portata, e che cosa cambiò dopo.

## Quattro vie d’ingresso {#vie}

Eichin e Rochlis, del MIT, pubblicarono l’analisi del programma nel febbraio 1989, dopo averlo decompilato in pochi giorni insieme a un gruppo di Berkeley. Lo chiamarono virus, e dedicarono una sezione a difendere la scelta: un verme, nell’uso di allora, era un programma formato da segmenti collegati su macchine diverse, e questo non lo era. Il nome di verme si è poi imposto, e lo usa anche questa lezione.

Prima di attaccare, il programma cercava le macchine da raggiungere. Leggeva gli elenchi delle macchine fidate, i file con cui gli utenti inoltravano la posta altrove e quelli con cui si concedevano l’accesso a conti remoti, e interrogava il programma che riportava le connessioni di rete attive. Le vie d’ingresso erano quattro.

La prima era **sendmail**, il programma che riceveva la posta. Alcune distribuzioni, fra cui quelle di Berkeley e di Sun, lo consegnavano con il comando di debug attivo, che permetteva di indicare come destinatario un comando da eseguire. Un indirizzo, cioè un dato, veniva così trattato come un’istruzione: la stessa stringa saliva di livello nel passare da chi la scriveva a chi la leggeva. La seconda era **fingerd**, il servizio che informava sugli utenti di una macchina. Leggeva la richiesta con la funzione `gets`, che non controlla la lunghezza di ciò che scrive: una richiesta più lunga dello spazio riservato sovrascriveva l’indirizzo di ritorno sulla pila e faceva eseguire un interprete dei comandi. Anche qui un dato diventava codice. Soltanto le macchine VAX con 4.3BSD furono attaccate per questa via. Il meccanismo è esposto nel capitolo 2.7 di SistemiLab e nelle lezioni «Codice sicuro» di Ars Programmandi.

Le altre due vie non sfruttavano errori di programmazione. I servizi `rsh` e `rexec` accettavano comandi da macchine elencate come fidate, nel file di sistema `hosts.equiv` o nei file `.rhosts` dei singoli utenti. Eichin e Rochlis osservano che in quel meccanismo una macchina si fida di un’altra macchina, e non di una proprietà della persona che la usa. Il programma, infine, indovinava le password. Provava per ogni utente nessuna password, il nome dell’utente e alcune sue varianti; poi un dizionario interno di 432 parole; poi le 24 474 parole del dizionario di sistema. Una password trovata veniva riusata su altre macchine, nell’ipotesi che l’utente avesse ovunque la stessa.

Entrato in una macchina, il programma vi inviava un breve sorgente in C, lo faceva compilare e lo usava per scaricare il resto di sé: un piccolo seme che, una volta piantato, costruiva da sé la pianta intera. Si presentava come un interprete dei comandi e cifrava le proprie stringhe. Non distruggeva dati e quasi mai otteneva i privilegi dell’amministratore. Il danno venne dalle copie che si accumulavano, cioè dalla domanda con cui abbiamo cominciato: una volta su sette il programma non controllava se un’altra copia fosse già attiva, e il controllo stesso, notano Eichin e Rochlis, era scritto in modo da funzionare raramente.

Il dizionario aveva un precedente illustre. Nel 1979 Robert Morris, padre dell’autore e allora ai Bell Laboratories, aveva pubblicato con Ken Thompson uno studio sulle password di Unix che mostrava quanto fossero facili da indovinare. Nel 1990 Daniel Klein raccolse da varie fonti quasi 14 000 password cifrate e ne indovinò quasi un quarto.

## La fiducia che si propaga {#fiducia}

La relazione di fiducia si descrive con un grafo orientato $G = (V, E)$, i cui vertici sono le macchine: l’arco $(u, v)$ appartiene a $E$ quando $v$ accetta comandi da $u$ senza chiedere altre prove. La relazione non è simmetrica, perché è $v$ a dichiarare nei propri file di fidarsi di $u$. Leggendo i file di $v$ l’avversario conosce dunque gli archi che entrano in $v$, cioè le macchine di cui $v$ si fida, e non quelle che si fidano di $v$. Il programma usava quegli elenchi come bersagli scommettendo che la fiducia fosse reciproca, e in molte reti lo era: la stessa configurazione che apriva le porte disegnava anche la mappa per trovarle.

**Proposizione.** Supponiamo che l’avversario controlli un insieme di macchine $S \subseteq V$ e che si serva soltanto della fiducia. L’insieme delle macchine che finisce per controllare è $R(S)$, l’insieme dei vertici raggiungibili da $S$ con un cammino di $G$.

*Dimostrazione.* Ogni vertice di $R(S)$ è raggiunto: se $s = v_0, v_1, \dots, v_k = v$ è un cammino da $s \in S$, per induzione su $k$ l’avversario controlla $v_{k-1}$, e dall’arco $(v_{k-1}, v_k)$ ottiene $v_k$. Nessun altro vertice è raggiunto: se $u \in R(S)$ e $(u, v) \in E$, allora $v \in R(S)$, quindi nessun arco esce da $R(S)$ e la fiducia non porta fuori da esso.

∎

In un gruppo di macchine che si fidano tutte l’una dell’altra, come accadeva in molti laboratori, $R(\{v\})$ è l’intero gruppo per ogni $v$: basta entrare in una macchina qualsiasi. Le password determinano allora con quale probabilità si entra nella prima. Se ciascuno degli $n$ utenti di una macchina ha, indipendentemente dagli altri, probabilità $p$ di una password indovinabile, la macchina cade per questa via con probabilità

$$q = 1 - (1-p)^n$$

Con la proporzione di Klein, $p \approx 0{,}24$, e venti utenti, $q \approx 0{,}996$. Il problema mostra che la fiducia lascia invariata la probabilità che l’avversario trovi una prima porta aperta e moltiplica il numero delle macchine che quella porta gli consegna. Una casa in cui tutte le stanze comunicano ha la stessa porta d’ingresso di una casa a stanze chiuse; cambia ciò che trova chi l’ha varcata.

La proposizione è il caso più semplice dei **grafi di attacco**, che dal 2002, con il lavoro di Oleg Sheyner, Jeannette Wing e altri, si costruiscono automaticamente combinando relazioni di fiducia, vulnerabilità e privilegi per calcolare ciò che un avversario può raggiungere. È la stessa domanda di raggiungibilità che la lezione sulla matrice degli accessi pone per i permessi.

## La risposta {#risposta}

Nei registri di posta di Cornell, esaminati per la ricostruzione di Eichin e Rochlis, il primo segno del programma è delle 17:01:59 del 2 novembre; secondo altre testimonianze fu avviato da una macchina del laboratorio di intelligenza artificiale del MIT. Nella notte furono colpite Berkeley, SRI, il MIT e molte altre sedi. Alle 5:58 di giovedì Keith Bostic, di Berkeley, diffuse la prima correzione; la sera dello stesso giorno Eugene Spafford, di Purdue, aprì la lista di posta *phage* per coordinare le analisi, e nei giorni seguenti i gruppi del MIT e di Berkeley completarono la decompilazione. Alcune sedi si scollegarono dalla rete, e alcuni nodi di inoltro della posta furono fermati: Eichin e Rochlis giudicano questa seconda scelta un grave errore, perché le correzioni viaggiavano per posta, e Ross Anderson osserva che le sedi rimaste collegate si ripresero più in fretta. La rete era insieme la via del contagio e quella della cura, e chi la tagliava fermava l’una e l’altra.

Secondo la sentenza d’appello, il costo di ripulire ciascuna installazione andò da 200 a più di 53 000 dollari. Le conseguenze furono durature. Su richiesta della DARPA, nel novembre 1988 il Software Engineering Institute della Carnegie Mellon University istituì il CERT Coordination Center, la prima squadra permanente di risposta agli incidenti informatici. Morris fu il primo a essere condannato in base al Computer Fraud and Abuse Act del 1986: riconosciuto colpevole nel gennaio 1990, ebbe tre anni di libertà vigilata, 400 ore di servizio sociale e una multa di 10 050 dollari. La Corte d’appello del secondo circuito confermò la condanna il 7 marzo 1991, stabilendo che bastava l’intenzione di accedere senza autorizzazione, senza dover provare quella di causare un danno.

## Significato e limiti {#limiti}

Nessuna delle quattro vie richiedeva un’idea nuova: le password deboli erano state descritte nel 1979, e gli altri difetti erano errori comuni di programmazione e di configurazione. Il programma li combinò e li rese automatici. Eichin e Rochlis ne trassero lezioni che ripetono i principi di Saltzer e Schroeder: il **minimo privilegio**, che definiscono un principio elementare e spesso ignorato; le **impostazioni predefinite prudenti**, perché il debug di sendmail era attivo senza che nessuno lo avesse chiesto; la **diversità**, perché una sola variante di Unix rendeva tutte le macchine vulnerabili allo stesso modo. La lezione su Multics prevedeva il resto: ciascun difetto fu corretto dopo che era stato sfruttato. Un’ultima lezione riguarda la risposta, e la domanda la discute: il rimedio non deve essere peggiore del male, una massima che Eichin e Rochlis attribuiscono a Chuck Cole, perché le misure prese nel panico possono danneggiare il difensore più dell’attacco.

Le quattro vie sono ancora le principali. Gli errori di memoria, le interfacce di amministrazione esposte, la fiducia implicita fra le macchine di una stessa rete e le password riusate tornano negli incidenti di ogni anno, e la proposizione spiega perché un avversario che entra in un punto qualsiasi di una rete piatta la percorre tutta. La difesa che ne segue è strutturale: ridurre gli archi del grafo, chiedendo a ogni macchina una prova di identità crittografica al posto dell’indirizzo da cui arriva la richiesta, è più efficace che rendere più difficile ciascuna porta.

## Domanda: L’isolamento della rete {#spina}

Durante l’incidente alcune sedi si scollegarono dalla rete e alcuni nodi fermarono l’inoltro della posta. Perché Eichin e Rochlis considerano un errore la seconda scelta, che cosa ne conclude Ross Anderson, in quali condizioni l’isolamento di una rete è invece la scelta giusta, e che cosa occorre aver preparato prima perché lo sia?

```risposta
**Perché fu un errore.** Le analisi e le correzioni viaggiavano per posta: la prima correzione di Bostic, la lista *phage*, gli avvisi fra le sedi. Fermare i nodi di inoltro rallentò la diffusione dei rimedi più di quanto rallentasse il programma, che si propagava anche per le altre tre vie.

**La conclusione di Anderson.** Le sedi rimaste collegate si ripresero più in fretta, perché poterono sapere che cosa stava accadendo e ricevere le correzioni. Isolarsi priva il difensore dell’informazione, che in un incidente di questo tipo è la risorsa più scarsa.

**Quando isolare.** L’isolamento conviene prima del contagio, per proteggere una parte della rete ancora pulita, oppure per contenere una parte già colpita da cui l’avversario potrebbe raggiungere il resto: nel linguaggio della proposizione, per togliere archi che uscirebbero dall’insieme raggiungibile. Non serve a una macchina già infetta e ancora ignara del rimedio.

**Che cosa preparare.** Un canale di comunicazione indipendente dalla rete colpita, una lista di persone da chiamare e un modo di riconoscerle: Eichin e Rochlis notano che chiedersi «chi chiamare» e riconoscere di notte chi chiama erano problemi irrisolti. Il CERT Coordination Center nacque per offrire proprio questo punto di riferimento.
```

## Problema: Una porta e cinquanta stanze {#porta}

Un dipartimento ha 50 macchine, ciascuna con 20 utenti, e ogni macchina si fida di tutte le altre. Ogni utente ha, indipendentemente dagli altri, probabilità $p$ di una password indovinabile. Con $p = 0{,}24$ il lettore calcoli la probabilità che una data macchina cada per le password. Poi, con $p = 10^{-3}$, calcoli: la probabilità che almeno una macchina cada; il numero atteso di macchine controllate dall’avversario, con la fiducia e senza; il valore di $p$ che porterebbe al 1% la probabilità che il dipartimento cada.

```svolgimento
**Una macchina, $p = 0{,}24$.** $q = 1 - 0{,}76^{20} \approx 1 - 0{,}0041 = 0{,}996$: con la proporzione di Klein una macchina con venti utenti cade quasi certamente.

**Almeno una macchina, $p = 10^{-3}$.** Gli utenti sono $50 \cdot 20 = 1000$, e la probabilità cercata è $1 - 0{,}999^{1000} \approx 1 - e^{-1} \approx 0{,}63$. È la stessa con la fiducia e senza: la fiducia non apre porte nuove.

**Le macchine controllate.** Senza fiducia ogni macchina cade per conto suo con probabilità $1 - 0{,}999^{20} \approx 0{,}0198$, e il numero atteso è $50 \cdot 0{,}0198 \approx 0{,}99$. Con la fiducia, per la proposizione, una macchina caduta consegna l’intero dipartimento, e il numero atteso è $50 \cdot 0{,}63 \approx 31{,}6$: circa trentadue volte di più.

**Il valore di $p$.** Occorre $1 - (1-p)^{1000} \le 0{,}01$, cioè $p \le 1 - 0{,}99^{1/1000} \approx 1{,}0 \cdot 10^{-5}$. Con la fiducia ciascuno dei mille utenti deve proteggere l’intero dipartimento, e la richiesta su ciascuna password diventa cento volte più severa di $10^{-3}$: è più semplice togliere la fiducia.
```
