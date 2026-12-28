---
titolo: Di chi ci si fida
obiettivo: Riconoscere le componenti di cui ci si fida senza poterle controllare, nel compilatore e nelle autorità di certificazione, e tre modi di ridurre questa fiducia: verificarla per un’altra via, restringerla, renderla visibile.
simbolo: catena
fonti: K. Thompson, Reflections on Trusting Trust, 1984 | P. A. Karger, R. R. Schell, Multics Security Evaluation: Vulnerability Analysis, 1974 | D. A. Wheeler, Countering Trusting Trust through Diverse Double-Compiling, 2005 | D. A. Wheeler, Fully Countering Trusting Trust through Diverse Double-Compiling, 2009 | A. Freund, backdoor in upstream xz/liblzma leading to ssh server compromise, 2024 | M. Lins, R. Mayrhofer, M. Roland, D. Hofer, M. Schwaighofer, On the Critical Path to Implant Backdoors, arXiv:2404.08987, 2024 | Fox-IT, DigiNotar Certificate Authority breach: Operation Black Tulip, 2011 | P. Hallam-Baker, R. Stradling, RFC 6844, 2013 | B. Laurie, A. Langley, E. Kasper, RFC 6962, 2013 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.7.5, 9.3.4, 21.3.1, 21.6
---
La prima lezione ha chiamato fidata una componente il cui guasto può violare la politica, e ha osservato che ridurre le ipotesi significa ridurre il numero di queste componenti. Alcune però non si possono eliminare, perché ogni verifica ne usa altre: per leggere un programma serve un compilatore, per riconoscere un sito serve qualcuno che ne garantisca la chiave. La lezione esamina due catene di questo genere, quella che va dal sorgente al programma eseguito e quella che va da un nome a una chiave pubblica, e tre modi di accorciarle: verificare per un’altra via, restringere ciò che una parte fidata può fare, rendere visibile ciò che ha fatto.

## Il compilatore {#thompson}

Nel 1984 Ken Thompson pubblicò il discorso con cui aveva ricevuto il premio Turing, intitolato «Reflections on Trusting Trust». Vi descrive in tre passi un programma che chiama il più grazioso che abbia scritto. Il primo passo è un programma che stampa il proprio sorgente. Il secondo riguarda il compilatore C, scritto in C: per insegnargli una nuova sequenza di escape, quella della tabulazione verticale, si scrive una volta il suo valore numerico, 11, si compila, e da quel momento il sorgente può definire la sequenza per mezzo di sé stessa. L’informazione è passata dal sorgente al binario, e nel sorgente non compare più.

Il terzo passo unisce i primi due. Un compilatore alterato riconosce quando sta compilando il programma `login`, e vi inserisce una password che apre ogni utenza; riconosce anche quando sta compilando sé stesso, e vi reinserisce entrambe le alterazioni. Tolto dal sorgente ogni segno dell’inganno, il compilatore installato continua a trasmetterlo a ogni nuova versione di sé. La conclusione di Thompson è che non ci si può fidare di un codice che non si è creato interamente da sé, e Anderson aggiunge che lo stesso vale per gli strumenti di compilazione e per l’hardware. Secondo lo stesso Anderson l’idea era già comparsa nella valutazione di Multics condotta per l’aviazione statunitense da Paul Karger e Roger Schell, nel 1974.

## Compilare due volte {#ddc}

David Wheeler propose nel 2005 un modo di controllare un compilatore senza fidarsi di lui, e nel 2009 ne diede una dimostrazione formale. Sia $s$ il sorgente di un compilatore A, e sia $c$ il binario distribuito, che si dichiara ottenuto compilando $s$. Si indichi con $\varphi_s$ la funzione che $s$ descrive: dato un sorgente, il binario che un compilatore costruito fedelmente da $s$ produce. Si dispone di un secondo compilatore T, scritto da altri. Si compila $s$ con T, ottenendo un binario $X$, e poi si compila $s$ con $X$, ottenendo $Y$.

**Proposizione.** Se T traduce $s$ fedelmente e $\varphi_s$ è deterministica, allora $Y = \varphi_s(s)$; quindi, se $Y$ coincide con $c$ bit per bit, $c$ è esattamente il binario che $s$ prescrive per sé stesso.

*Dimostrazione.* Poiché T traduce fedelmente $s$, il binario $X$ calcola $\varphi_s$, anche se i suoi bit possono differire da quelli di $c$. Allora $Y = X(s) = \varphi_s(s)$. Se $Y = c$, anche $c = \varphi_s(s)$. ∎

Un inganno alla Thompson presente in $c$ e assente da $s$ rende $c$ diverso da $\varphi_s(s)$, e il confronto lo rivela. Per sfuggire, T dovrebbe produrre un $X$ che si comporta come $\varphi_s$ ovunque tranne che su $s$, dove riproduce l’inganno di A: dovrebbe cioè essere stato alterato in modo coordinato con A. La fiducia nel compilatore non scompare, e si sposta sull’ipotesi che due compilatori di origine diversa non siano stati alterati nello stesso modo, più debole di quella che entrambi siano onesti. Il metodo richiede che la compilazione sia deterministica, e quindi che date, percorsi e ordine dei file non entrino nel risultato. La proposizione dice inoltre soltanto che $c$ corrisponde a $s$: se l’inganno è nel sorgente, il confronto lo conferma.

## Il sorgente e il pacchetto {#xz}

Il 29 marzo 2024 Andres Freund annunciò di avere trovato una porta nascosta nelle versioni 5.6.0 e 5.6.1 della libreria di compressione xz. L’aveva notata da sintomi minimi sulla versione instabile di Debian: gli accessi con ssh consumavano troppo processore, e un comando che prima richiedeva circa un centesimo di secondo ne richiedeva mezzo. OpenSSH non usa quella libreria, ma diverse distribuzioni lo modificano per comunicare con systemd, che la usa, e la portano così dentro il server ssh.

Il codice ostile stava in parte nel deposito pubblico, nascosto in due file di prova compressi che nessuna prova usava, e in parte soltanto negli archivi distribuiti come versioni ufficiali: una riga aggiunta a un file del sistema di costruzione, assente dal deposito, avviava l’estrazione durante la compilazione. Chi leggeva il deposito non vedeva l’inganno, e chi compilava l’archivio lo eseguiva. È la situazione di Thompson con un passo in meno: il sorgente letto e quello compilato erano già diversi prima di arrivare al compilatore. Secondo una ricostruzione pubblicata due settimane dopo, l’autore delle modifiche, che si firmava Jia Tan, contribuiva al progetto dal 2021; nell’aprile del 2022 un altro utente aveva sollecitato il manutentore, Lasse Collin, a pubblicare più spesso, e alla fine di quell’anno Jia Tan accettava da solo le proprie modifiche. L’inganno sfruttava la fiducia guadagnata con due anni di lavoro utile.

## Le autorità di certificazione {#autorita}

Un browser che si collega a un sito riceve una chiave pubblica e un certificato, cioè la firma di un’autorità che lega quella chiave a quel nome. Anderson ricorda che i browser contengono centinaia di chiavi di autorità radice, e ciascuna può firmare un certificato per qualunque nome. La fiducia nella corrispondenza fra nome e chiave è quindi l’unione delle fiducie in tutte le autorità, e un utente è esposto alla più debole. Se le autorità fossero 150 e ciascuna, indipendentemente, avesse in un anno probabilità $0{,}005$ di emettere un certificato falso, la probabilità che almeno una lo faccia sarebbe

$$1 - (1 - 0{,}005)^{150} \approx 0{,}53$$

Nell’estate del 2011 qualcuno entrò nei sistemi dell’autorità olandese DigiNotar. Secondo il rapporto preliminare della società Fox-IT, del 5 settembre, il primo certificato falso per `*.google.com` fu emesso il 10 luglio; il 19 luglio DigiNotar trovò 128 certificati emessi a sua insaputa e li revocò, senza accorgersi di quello per Google, che fu revocato soltanto il 29 agosto, il giorno in cui l’attacco divenne pubblico. Circa 300 000 indirizzi diversi si erano collegati a Google ricevendo quel certificato, e oltre il 99 per cento si trovava in Iran. Anderson riferisce che Mozilla e Google tolsero dai browser le chiavi di DigiNotar, seguiti da Microsoft e Apple; l’azienda fallì, e i servizi in rete dell’amministrazione olandese, che usavano i suoi certificati, restarono inaccessibili per molti giorni.

## Restringere la fiducia {#restringere}

Il calcolo precedente suggerisce di ridurre, per ciascun nome, l’insieme delle autorità ammesse. Il 29 agosto 2011 Google dichiarò che gli utenti di Chrome erano stati protetti, perché il browser aveva riconosciuto il certificato falso: per i siti di Google Chrome accettava soltanto un piccolo insieme di autorità, e DigiNotar non vi figurava. Fissare nel programma le autorità o le chiavi ammesse per un nome funziona per chi scrive il programma, e costa caro agli altri, perché un cambiamento di chiave non previsto rende il sito irraggiungibile.

Il record CAA del DNS, descritto nella RFC 6844 del 2013, permette al proprietario di un dominio di indicare quali autorità possono emettere certificati per esso, e dall’8 settembre 2017 il CA/Browser Forum obbliga tutte le autorità a controllarlo prima di emettere un certificato. È il privilegio minimo applicato alle autorità: per quel nome l’unione delle fiducie si riduce a quelle elencate. Il record protegge però soltanto da un’autorità che rispetta le regole, e un’autorità violata, come DigiNotar, non lo consulta.

## Rendere visibile ciò che si firma {#trasparenza}

Dopo gli attacchi a Comodo e a DigiNotar, Ben Laurie, Adam Langley ed Emilia Kasper descrissero nel 2013, nella RFC 6962, la **trasparenza dei certificati**. Ogni certificato emesso viene aggiunto a registri pubblici, ai quali si può soltanto aggiungere, e il proprietario di un nome può controllare se qualcuno ha ottenuto un certificato per esso. Ogni registro è un albero di Merkle: le foglie contengono i certificati, ogni nodo l’impronta dei due figli, e la radice riassume l’intero registro. Per dimostrare che un certificato vi si trova basta fornire le impronte dei nodi fratelli lungo il cammino fino alla radice, che sono poche anche per registri enormi, come mostra il problema in fondo alla pagina.

Anderson racconta che Google avviò il primo registro nel 2013, che scoprì certificati emessi da Symantec per domini il cui proprietario non ne sapeva nulla, fra i quali alcuni di Google, e che dal 2018 Chrome richiede la registrazione a tutte le autorità. Il meccanismo non impedisce un certificato falso: lo rende visibile, ed è la registrazione della compromissione che Saltzer e Schroeder ponevano accanto ai loro otto principi.

## Significato e limiti {#limiti}

Nessuno dei tre rimedi elimina la fiducia. La doppia compilazione richiede un secondo compilatore indipendente e un hardware onesto. Restringere le autorità ammesse per un nome lascia la fiducia in quelle elencate. La trasparenza richiede che qualcuno legga i registri, e che i registri mostrino a tutti la stessa radice. Moltiplicare le parti fidate aiuta soltanto quando ne servono più d’una per agire, come nella separazione dei privilegi; quando ne basta una, come per le autorità radice, ogni parte aggiunta è un rischio in più. In ciascun caso la fiducia si sposta verso parti più numerose, più indipendenti o più osservate, e la domanda della prima lezione, quali ipotesi si stanno facendo, resta quella da porre.

## Domanda: Un certificato nazionale {#nazionale}

Nel 2019 il Kazakistan chiese ai propri cittadini di installare nel browser un certificato radice della polizia. Anderson riferisce che i produttori dei browser reagirono rapidamente, bloccando quel certificato anche per chi lo aveva installato a mano. Si dica che cosa cambiava per un cittadino che lo installava, quale principio di Saltzer e Schroeder la struttura delle autorità radice trascura, e chi decide, di fatto, di quali autorità un utente si fida.

```risposta
Installare la chiave aggiungeva all’unione delle fiducie una parte in grado di firmare certificati per qualunque nome. Chi controllava la rete poteva così presentare al cittadino un falso certificato per un sito qualsiasi, e leggerne o modificarne le comunicazioni senza che il browser segnalasse nulla: è l’attacco di DigiNotar, compiuto con un’autorità dichiarata invece che con una violata.

La struttura trascura il privilegio minimo. Un’autorità nazionale avrebbe bisogno, al più, di firmare i nomi del proprio paese, e i certificati prevedono un vincolo sui nomi che lo permetterebbe; una radice senza vincoli può invece firmare tutto.

La decisione, infine, spetta ai produttori dei browser e ai loro programmi di ammissione delle autorità: aggiungono le radici, possono toglierle, e in questo caso hanno respinto anche quella che l’utente stesso aveva installato. Il blocco ha protetto i cittadini da un’intercettazione, e ha mostrato che poche imprese decidono per conto di tutti di quali chiavi fidarsi. Anderson osserva che la cosa solleva questioni di sovranità.
```

## Problema: Le prove di un registro {#registro}

Nella RFC 6962 l’impronta di una foglia è $H(\mathrm{0x00} \,\Vert\, d)$, dove $d$ è il certificato, e l’impronta di un nodo è $H(\mathrm{0x01} \,\Vert\, a \,\Vert\, b)$, dove $a$ e $b$ sono quelle dei figli; un registro di $n > 1$ elementi si divide in un primo blocco di $k$ elementi, con $k$ la più grande potenza di 2 minore di $n$, e nel blocco dei rimanenti. Si dimostri che l’albero ha profondità $\lceil \log_2 n \rceil$, e quindi che la prova che un certificato appartiene al registro contiene al più $\lceil \log_2 n \rceil$ impronte. Si calcoli la dimensione della prova per un registro di $10^{10}$ certificati, con impronte di 32 byte. Si dimostri infine che un registro capace di presentare una prova valida per un certificato che non contiene ha trovato una collisione di $H$.

```svolgimento
**La profondità.** Si procede per induzione su $n$. Per $n = 1$ l’albero è una foglia, di profondità $0 = \lceil \log_2 1 \rceil$. Sia $2^{m-1} < n \le 2^m$, con $m \ge 1$. La più grande potenza di 2 minore di $n$ è $k = 2^{m-1}$, e i due blocchi hanno $2^{m-1}$ e $n - 2^{m-1} \le 2^{m-1}$ elementi. Per l’ipotesi induttiva ciascuno ha profondità al più $m - 1$, e il primo esattamente $m - 1$; l’albero ha quindi profondità $m = \lceil \log_2 n \rceil$. La prova contiene un’impronta per ogni livello attraversato, e dunque al più $m$ impronte.

**La dimensione.** Si ha $2^{33} \approx 8{,}6 \cdot 10^9 < 10^{10} \le 2^{34} \approx 1{,}7 \cdot 10^{10}$, sicché la prova contiene al più 34 impronte, cioè $34 \cdot 32 = 1088$ byte. Scaricare l’intero registro, con certificati di circa un kilobyte, richiederebbe una decina di terabyte.

**La collisione.** Il cammino dalla foglia alla radice dipende soltanto dalla posizione del certificato e da $n$. Sia $\ell \le m$ la sua lunghezza, e siano $h_0, h_1, \dots, h_\ell$ le impronte che chi verifica calcola a partire dal certificato falso $d$ e dalle impronte fornite, e $t_0, t_1, \dots, t_\ell$ quelle dei nodi corrispondenti nell’albero vero, nella cui posizione si trova un certificato $d' \ne d$. La prova è accettata se $h_\ell = t_\ell$, la radice pubblicata. Sia $j$ il primo indice con $h_j = t_j$. Se $j = 0$, si ha $H(\mathrm{0x00} \,\Vert\, d) = H(\mathrm{0x00} \,\Vert\, d')$ con $d \ne d'$, una collisione. Se $j > 0$, allora $h_{j-1} \ne t_{j-1}$, e $h_j$ e $t_j$ sono impronte di due nodi i cui ingressi contengono, nella stessa posizione, $h_{j-1}$ e $t_{j-1}$: gli ingressi sono diversi e le impronte uguali, ancora una collisione. I prefissi $\mathrm{0x00}$ e $\mathrm{0x01}$ impediscono di far passare un nodo interno per una foglia, cioè di presentare come certificato la concatenazione di due impronte.
```
