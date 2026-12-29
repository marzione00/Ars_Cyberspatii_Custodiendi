---
titolo: Multics e il rapporto Anderson
obiettivo: Seguire il passaggio dai calcolatori condivisi al problema della protezione, ricostruire l’argomento con cui il rapporto Anderson respinse le correzioni successive, darne una forma quantitativa, e leggere nella valutazione di Multics la sua conferma.
simbolo: varco
fonti: F. J. Corbató, On Building Systems That Will Fail, Communications of the ACM 34 (9), 1991, pp. 72–81 | J. H. Saltzer, Protection and the Control of Information Sharing in Multics, Communications of the ACM 17 (7), 1974, pp. 388–402 | W. H. Ware, Security Controls for Computer Systems, RAND R-609, 1970 | J. P. Anderson, Computer Security Technology Planning Study, ESD-TR-73-51, 1972 | P. A. Karger, R. R. Schell, Multics Security Evaluation: Vulnerability Analysis, ESD-TR-74-193, Vol. II, 1974 | P. A. Karger, R. R. Schell, Thirty Years Later: Lessons from the Multics Security Evaluation, ACSAC 2002 | P. G. Bishop, R. E. Bloomfield, A Conservative Theory for Long-Term Reliability-Growth Prediction, IEEE Transactions on Reliability 45 (4), 1996, pp. 550–560 | R. Anderson, Security Engineering, 3rd ed., 2020, §§9.3.1, 9.3.4, 28.3.1 | Department of Defense, Trusted Computer System Evaluation Criteria, CSC-STD-001-83, 1983 | G. Klein et al., seL4: Formal Verification of an OS Kernel, SOSP 2009
---
Un pomeriggio, chi entrava nel calcolatore condiviso del MIT riceveva come messaggio di benvenuto l’elenco delle password di tutti gli utenti. Il lettore provi a immaginare come possa accadere senza che nessuno abbia attaccato il sistema, e senza che il programma che mostrava il saluto contenesse un errore: il saluto mostrava fedelmente il file del saluto. La risposta sta in un file che aveva cambiato significato senza cambiare nome.

Dal 1961 Fernando Corbató e due collaboratori del centro di calcolo del MIT costruirono il Compatible Time-Sharing System, uno dei primi sistemi a divisione di tempo: più persone lavoravano insieme sullo stesso calcolatore, ciascuna dal proprio terminale, e i file di tutte stavano sugli stessi dischi. Nella conferenza del premio Turing Corbató ne ha raccontato l’incidente. Un amministratore stava modificando il file delle password mentre un altro modificava il messaggio mostrato a ogni accesso; per un errore dell’editor le due copie temporanee si scambiarono, e per un pomeriggio chiunque entrasse nel sistema ricevette l’elenco delle password. Nessuno aveva attaccato il sistema. Era bastato che due attività condividessero una risorsa che il progetto non separava: lo stesso contenuto, passato da un nome a un altro, era salito dal livello dei segreti a quello degli annunci.

Seguiremo il progetto di Multics, i rapporti con cui l’amministrazione militare statunitense chiese sistemi capaci di resistere a utenti ostili, l’argomento del rapporto Anderson contro le correzioni successive con una sua forma quantitativa, e la valutazione che mise Multics alla prova.

## Un servizio di calcolo {#multics}

Il successore di CTSS fu progettato dal 1965 dal Project MAC del MIT, dalla General Electric e dai Bell Telephone Laboratories. Multics doveva essere un servizio di calcolo, distribuito come l’elettricità, al quale gli utenti affidassero l’unica copia dei propri programmi e dei propri dati. I Bell Laboratories si ritirarono nell’aprile del 1969, e alcuni dei loro ricercatori scrissero Unix, che di Multics riprese diverse idee; dall’autunno dello stesso anno il MIT offrì il servizio ai propri utenti, e nel 1970 la divisione dei calcolatori della General Electric passò alla Honeywell.

In un servizio di questo tipo la protezione doveva far parte del progetto, a cominciare dall’hardware. Jerome Saltzer ne descrisse lo stato nell’estate del 1973, sulla Honeywell 6180. Ogni segmento, l’unità in cui Multics conservava programmi e dati, aveva una lista di controllo degli accessi. I programmi erano distribuiti in otto anelli, numerati da 0 a 7 con privilegi decrescenti dall’interno verso l’esterno, e da un anello esterno si entrava in uno interno soltanto attraverso punti d’ingresso designati, che si chiamavano cancelli. Gli anelli sono una gerarchia di livelli in senso letterale, e i cancelli sono gli unici passaggi ammessi da un livello all’altro: buona parte degli attacchi che incontreremo consiste nel trovare un passaggio che il disegno non aveva previsto. Le password erano conservate cifrate con una trasformazione non invertibile. I cinque principi che Saltzer ne ricavò sono esaminati nella lezione su Saltzer e Schroeder.

Il sistema, scrisse Saltzer, era stato progettato per poter essere reso sicuro, e la sua realizzazione non era ancora stata verificata per intero. Dei circa 2000 moduli di Multics, circa 300 stavano nell’area più protetta, con una media di forse 200 righe di sorgente ciascuno: circa $60\,000$ righe, in ognuna delle quali un banale errore di programmazione poteva compromettere la protezione.

## Due rapporti {#rapporti}

Le amministrazioni militari avevano un problema più acuto. Ross Anderson riporta la testimonianza di Paul Karger, che negli anni Sessanta lavorava per l’aeronautica: per passare da un sistema riservato a uno segreto doveva chiudere la sessione, attraversare il cortile, mostrare un lasciapassare a una guardia armata e aprirne un’altra, più di dieci volte al giorno. Un sistema unico per informazioni di livelli diversi doveva però resistere a utenti non autorizzati a vederle tutte. Nel 1967 Willis Ware, della RAND, presentò il problema in una conferenza pubblica, e nel febbraio del 1970 un gruppo di lavoro del Defense Science Board da lui guidato consegnò un rapporto sui controlli di sicurezza nei sistemi a risorse condivise. Il rapporto rimase classificato fino al 1975; il suo gruppo tecnico era presieduto da Edward Glaser, uno dei progettisti di Multics.

Nell’ottobre del 1972 un altro gruppo, presieduto ancora da Glaser e formato da specialisti dell’industria, della MITRE e della National Security Agency, consegnò alla Electronic Systems Division dell’aeronautica lo studio redatto da James Anderson. La lettera di accompagnamento era indirizzata al maggiore Roger Schell. Il rapporto considera i sistemi **aperti**, nei quali non tutti gli utenti sono autorizzati al livello più alto, e un avversario preciso: un solo utente ostile può modificare il sistema operativo, oppure servirsi di una **botola**, un accesso nascosto lasciato nel sistema da un altro agente. Contro di lui, conclude, i sistemi contemporanei sono del tutto inadeguati, e una sicurezza non progettata fin dall’inizio difficilmente si aggiunge dopo. Il valore delle squadre di attacco è dubbio, perché anche un tentativo di penetrazione fallito non dà motivo di certificare il sistema, e il gruppo dichiara di non poter insistere abbastanza sull’inutilità di correggere i difetti noti uno alla volta.

La proposta è il **monitor di riferimento**, un componente che convalida ogni accesso di un soggetto a un oggetto secondo le autorizzazioni. Il meccanismo che lo realizza deve soddisfare tre condizioni: essere protetto da manomissioni, essere invocato sempre, ed essere abbastanza piccolo da poter essere sottoposto ad analisi e prove di cui si possa garantire la completezza. Le tre condizioni rispondono a tre modi di aggirare la protezione: alterare il meccanismo, passargli accanto, oppure sfruttare un suo errore che nessuno ha cercato. La parte del sistema che le soddisfa fu chiamata **nucleo di sicurezza**, e il rapporto ne proponeva lo sviluppo proprio su Multics. La lezione su Bell e LaPadula presenta il modello matematico che, dall’anno successivo, doveva precisare che cosa il monitor fa rispettare.

## Il limite delle correzioni {#correzioni}

Perché il rapporto diffidava tanto delle correzioni successive? L’argomento si può rendere quantitativo con un modello della crescita dell’affidabilità. Un sistema contiene $N$ difetti indipendenti. Durante le prove il difetto $i$ si manifesta come un processo di Poisson di intensità $\lambda_i$, cioè in media $\lambda_i$ volte per ora di prova; quando si manifesta viene corretto, senza introdurne di nuovi. Dopo un tempo di prova $t$ il difetto $i$ sopravvive con probabilità $e^{-\lambda_i t}$, e l’intensità attesa dei guasti residui è

$$\Lambda(t) = \sum_{i=1}^{N} \lambda_i e^{-\lambda_i t}$$

**Proposizione.** Per ogni scelta delle intensità, $\Lambda(t) \le N/(e\,t)$.

*Dimostrazione.* Fissato $t > 0$, la funzione $f(\lambda) = \lambda e^{-\lambda t}$ ha derivata $e^{-\lambda t}(1 - \lambda t)$, positiva per $\lambda < 1/t$ e negativa per $\lambda > 1/t$. Il suo massimo è quindi $f(1/t) = 1/(e\,t)$, e una somma di $N$ termini non supera $N/(e\,t)$.

∎

Il limite si deve a Peter Bishop e Robin Bloomfield, che lo pubblicarono nel 1996, e vale quali che siano le intensità: un difetto che si manifesta spesso viene trovato presto, uno che si manifesta di rado contribuisce poco, e al tempo $t$ pesano soprattutto quelli con intensità vicina a $1/t$. La proposizione assicura dunque che l’affidabilità cresca, e mostra con quale lentezza: per dimezzare il limite occorre raddoppiare il tempo di prova. Il lettore vi riconoscerà un rovesciamento del paradosso di Zenone. Achille raggiunge la tartaruga perché i suoi passi successivi durano sempre meno, e la loro somma è finita; il difensore non raggiunge mai lo zero perché ogni dimezzamento gli costa un tempo doppio del precedente, e la somma di quei tempi cresce senza fine.

Il limite non descrive un caso estremo. Se le intensità sono distribuite uniformemente in scala logaritmica fra $\lambda_{\min}$ e $\lambda_{\max}$, con $L = \ln(\lambda_{\max}/\lambda_{\min})$ e quindi $N/L$ difetti per ogni unità di $\ln \lambda$, la somma diventa un integrale e

$$\Lambda(t) = \frac{N}{L\,t}\left(e^{-\lambda_{\min} t} - e^{-\lambda_{\max} t}\right) \approx \frac{N}{L\,t} \quad \text{per} \quad \frac{1}{\lambda_{\max}} \ll t \ll \frac{1}{\lambda_{\min}}$$

Con intensità distribuite su sei ordini di grandezza si ha $L \approx 13{,}8$, e l’intensità residua è circa un quinto del limite. Ross Anderson riferisce che lo studio dei guasti nei sistemi operativi IBM, e molti studi successivi, hanno trovato proprio un andamento proporzionale a $1/t$, e che Robert Brady, Robin Ball e lui stesso ne hanno dato una spiegazione statistica: con difetti indipendenti, un’affidabilità che cresce in proporzione al tempo di prova è il meglio che le prove possano ottenere.

Per la sicurezza il modello ha due conseguenze. La prima riguarda la certificazione. Le prove riducono $\Lambda$ con lentezza, e il limite dipende da $N$, che nessuno conosce: un numero di ore di prova, per quanto grande, non dimostra l’assenza di difetti. Per questo il rapporto Anderson chiedeva un meccanismo piccolo e analizzabile per intero, nel quale $N$ potesse essere portato a zero dall’analisi anziché ridotto dalle prove. È la differenza fra cercare un controesempio e dimostrare un teorema, che la prima lezione dei Fondamenti ha posto al centro di tutto.

La seconda riguarda l’avversario. Il modello suppone che chi attacca trovi i difetti come chi prova, estraendoli dalla stessa distribuzione. Una botola inserita di proposito ha però, per le prove, intensità nulla: non contribuisce a $\Lambda$ e nessuna prova la trova, mentre chi l’ha inserita la usa con certezza. È il caso, discusso nella lezione sul rischio, dell’avversario che sceglie.

## La valutazione di Multics {#valutazione}

Fra il marzo del 1972 e il giugno del 1973 il sottotenente Paul Karger e il maggiore Roger Schell, della Electronic Systems Division, valutarono se Multics potesse servire all’Air Force Data Services Center, nel Pentagono, come sistema a due livelli, segreto e segretissimo. Il rapporto, pubblicato nel giugno del 1974, distingue difetti dell’hardware, del software e delle procedure.

Per l’hardware scrissero un programma che ogni minuto tentava un accesso illecito, e lo fecero girare per 1100 ore nell’arco di un anno sulla Honeywell 645 del MIT. Il programma non rilevò guasti, e tuttavia portò a scoprire un errore di progetto: un’istruzione eseguita per mezzo dell’istruzione execute, con un particolare indirizzamento indiretto, raggiungeva un terzo segmento senza che i permessi di quel segmento fossero controllati. Un’istruzione che ne esegue un’altra è un piccolo cappio, e il controllo dei permessi non ne seguiva l’ultimo giro. Secondo Honeywell l’errore era stato introdotto da una modifica apportata sul posto al processore del MIT, e poi esteso a quelli delle altre installazioni. Nel software trovarono, fra l’altro, un modo di entrare nella modalità privilegiata del processore in un punto scelto dall’utente, conseguenza di uno spostamento del gestore dei segnali nell’anello dell’utente, deciso per guadagnare velocità: un pezzo del livello interno era stato portato in quello esterno, e con esso una porta fra i due. Nelle procedure trovarono modi di falsificare l’identità di un utente e di leggere il file delle password.

Il rapporto stima per eccesso le ore di lavoro spese per ciascuno dei sette attacchi:

| Attacco | Individuazione | Conferma | Sfruttamento | Totale |
|---|---|---|---|---|
| controllo eluso dall’istruzione execute | 60 | 5 | 8 | 73 |
| argomenti non convalidati | 1 | 5 | 24 | 30 |
| ingresso nella modalità privilegiata | 0,5 | 2 | 0 | 2,5 |
| base della pila non bloccata | 0,5 | 8 | 80 | 88,5 |
| identità falsificata | 5 | 5 | 5 | 15 |
| botola nel nucleo | 5 | 8 | 5 | 18 |
| lettura del file delle password | 1 | 5 | 24 | 30 |
| totale | 73 | 38 | 146 | 257 |

Il tempo di calcolo costò in tutto 1560 dollari. Secondo gli autori bastavano le capacità di un laureato recente in informatica che avesse lavorato nove mesi come programmatore Multics. Sei difetti su sette furono individuati in non più di cinque ore ciascuno, e il grosso del lavoro, 146 ore, servì a sfruttarli. Trovare era facile; il lavoro stava nel trasformare una crepa in una porta.

La riga della botola richiede un commento. Gli autori inserirono nel nucleo del 645 un accesso nascosto che si attivava soltanto con una chiave di 72 bit, perché nessun utente potesse attivarlo per caso; la botola non fu distribuita, perché il 645 stava per essere dismesso. Il rapporto osserva anche che una botola nel compilatore PL/I potrebbe reinserirsi ogni volta che il compilatore compila sé stesso, l’idea che Thompson realizzò in una delle prime versioni di Unix, descrisse dieci anni dopo e che la lezione sulla fiducia ha discusso. Nel 2002 Karger e Schell rivelarono un’altra botola, inserita nel sistema di sviluppo della 6180 del MIT e resa innocua, ma a una sola istruzione dal diventare attiva. Honeywell la distribuì con il resto del sistema alla macchina del Pentagono, e fu trovata circa un anno dopo la pubblicazione del rapporto, durante una verifica di sicurezza presso la General Motors.

La conclusione del rapporto è che Multics non era allora un sistema sicuro, pur essendo molto migliore degli altri sistemi contemporanei grazie alla struttura del suo supervisore. Per usarlo in un ambiente aperto occorreva ristrutturarlo intorno a un nucleo di sicurezza, perché in un sistema aperto non si possono escludere utenti malintenzionati.

## Significato e limiti {#limiti}

Il rapporto Anderson e la valutazione di Multics affidarono la dimostrazione della sicurezza al nucleo. Nell’agosto del 1983 i criteri di valutazione del Dipartimento della Difesa statunitense, il cosiddetto libro arancione, posero il monitor di riferimento alla base delle loro classi, e nel 1985 Multics, con i miglioramenti di sicurezza, ottenne la classe B2. L’ultimo Multics in funzione, presso la difesa canadese ad Halifax, fu spento alla fine di ottobre del 2000.

Nei sistemi commerciali il nucleo piccolo ebbe meno fortuna. Nel 2002 Karger e Schell osservavano che l’anello 0 di Multics occupava nel 1973 circa 628 kilobyte, e che la sola politica di esempio di SELinux ne occupava circa 1767, più di due volte e mezzo, senza contare Linux. Un nucleo abbastanza piccolo da essere verificato per intero è stato ottenuto nel 2009 dal gruppo di Gerwin Klein, che ha dimostrato la correttezza di seL4, un micronucleo di 8700 righe di C e 600 di assembler, rispetto alla sua specifica. La dimostrazione assume corretti il compilatore, il codice assembler e l’hardware, cioè proprio gli elementi di cui la lezione sulla fiducia ha mostrato il peso: anche il nucleo dimostrato poggia su un piano che la dimostrazione non tocca.

Il modello delle correzioni ha a sua volta dei limiti. Suppone difetti indipendenti, mentre spesso sono correlati: difetti dello stesso tipo cadono insieme sotto una sola contromisura, e per il modello, osserva Ross Anderson, contano come uno. Suppone un sistema fermo, mentre ogni nuova versione aggiunge codice e difetti. Attribuisce infine a ogni difetto una sola intensità, mentre squadre diverse, con metodi diversi, trovano difetti diversi. Queste correzioni cambiano i numeri dei singoli casi e lasciano intatta la conclusione del 1972: le prove misurano lo sforzo necessario a trovare un difetto, e non dimostrano che non ve ne siano.

## Domanda: Tre anni senza vulnerabilità {#prove}

Un’impresa commissiona ogni anno una prova di penetrazione a una squadra esterna di quattro persone, che lavora per due settimane di quaranta ore. Per tre anni la squadra non trova vulnerabilità gravi, e la direzione conclude che il sistema è sicuro. Che cosa trascura la conclusione secondo il rapporto Anderson e secondo il modello della lezione, che cosa misura effettivamente la prova, e che cosa insegna la botola distribuita al Pentagono?

```risposta
**Il rapporto Anderson.** Un tentativo di penetrazione fallito non dà motivo di certificare il sistema: mostra che quella squadra, con quel tempo e quei metodi, non ha trovato difetti, e nulla dice di quelli che restano.

**Il modello.** In tre anni la squadra ha lavorato $3 \cdot 4 \cdot 80 = 960$ ore. Un difetto di intensità $\lambda$ sfugge a tutte le prove con probabilità $e^{-960\lambda}$: con $\lambda = 10^{-4}$ per ora sfugge con probabilità $e^{-0{,}096} \approx 0{,}91$. Il limite della proposizione, $N/(960\,e)$, dipende dal numero $N$ dei difetti, che la prova non stima. Un attaccante con metodi diversi vede inoltre intensità diverse da quelle della squadra.

**Che cosa la prova misura.** Misura lo sforzo che un avversario simile alla squadra deve spendere per trovare un difetto: se in 960 ore la squadra non ne ha trovati, è probabile che un avversario con capacità e tempo paragonabili ne trovi pochi. È un’informazione utile sul costo dell’attacco, e Karger e Schell riconoscono alle prove di penetrazione questa utilità, pur negando che bastino a certificare un sistema.

**La botola.** Una botola attivata da una chiave ha intensità nulla per qualunque prova che non conosca la chiave. Con una chiave di 72 bit, provando a caso un miliardo di valori al secondo, servirebbero in media $2^{72}/10^9 \approx 4{,}7 \cdot 10^{12}$ secondi, circa $150\,000$ anni. La botola distribuita al Pentagono fu trovata circa un anno dopo da una verifica presso un altro utente di Multics, e nessuna prova di penetrazione l’avrebbe rivelata. Contro un avversario che può inserire codice nel sistema, prima della consegna o durante la manutenzione, le prove non offrono difesa; la offrono il controllo della provenienza del codice e un nucleo abbastanza piccolo da essere esaminato riga per riga.
```

## Problema: Chi cerca e chi difende {#asimmetria}

Ross Anderson propone un esempio semplificato. Un sistema contiene $N = 10^6$ difetti indipendenti, ciascuno con intensità $\lambda = 10^{-9}$ per ora di prova. Un difensore dispone dell’equivalente di $10^8$ ore di prova all’anno, un attaccante di $10^4$, e i due lavorano indipendentemente sulla stessa versione. Il lettore calcoli: il numero atteso di difetti trovati in un anno da ciascuno; la probabilità che un difetto trovato dall’attaccante sia noto anche al difensore e, se l’attaccante ne ha trovati dieci, la probabilità che il difensore non ne conosca nessuno e quella che li conosca tutti; l’intensità residua dei guasti dopo l’anno del difensore, confrontata con il limite della proposizione; il tempo di prova di cui il difensore avrebbe bisogno perché il numero atteso di difetti trovati in un anno dall’attaccante e ignoti al difensore scenda sotto 1.

```svolgimento
**I difetti trovati.** Un difetto è trovato in un tempo $s$ con probabilità $1 - e^{-\lambda s}$. Per l’attaccante $\lambda s = 10^{-5}$, e il numero atteso è $10^6 (1 - e^{-10^{-5}}) \approx 10$. Per il difensore $\lambda s = 0{,}1$, e il numero atteso è $10^6 (1 - e^{-0{,}1}) \approx 95\,200$; Anderson arrotonda a $100\,000$.

**L’attaccante e il difensore.** Poiché i due lavorano indipendentemente, un difetto trovato dall’attaccante è noto al difensore con probabilità $1 - e^{-0{,}1} \approx 0{,}095$. Dei dieci difetti dell’attaccante il difensore non ne conosce nessuno con probabilità $e^{-1} \approx 0{,}37$, e li conosce tutti con probabilità $0{,}095^{10} \approx 6 \cdot 10^{-11}$. All’attaccante basta un difetto, e in media ne possiede nove ignoti al difensore.

**L’intensità residua.** Dopo l’anno del difensore

$$\Lambda = N \lambda e^{-\lambda t} = 10^{-3} \cdot e^{-0{,}1} \approx 9{,}05 \cdot 10^{-4}$$

guasti per ora, contro un valore iniziale di $10^{-3}$: cento milioni di ore di prova hanno ridotto l’intensità di meno del dieci per cento. Il limite della proposizione è $N/(e\,t) = 10^6/(e \cdot 10^8) \approx 3{,}7 \cdot 10^{-3}$, circa quattro volte più alto; lo si raggiungerebbe se tutti i difetti avessero intensità $1/t = 10^{-8}$.

**Il tempo necessario.** In un anno l’attaccante trova in media $N(1 - e^{-10^{-5}})\, e^{-\lambda t} \approx 10\, e^{-\lambda t}$ difetti ignoti a un difensore che abbia provato per un tempo $t$. Il numero scende sotto 1 quando $\lambda t > \ln 10 \approx 2{,}30$, cioè per $t > 2{,}3 \cdot 10^9$ ore: al ritmo del difensore, ventitré anni, durante i quali il sistema non dovrebbe cambiare.
```
