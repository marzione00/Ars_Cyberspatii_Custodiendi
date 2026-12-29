---
titolo: L’attribuzione
obiettivo: Descrivere l’attribuzione di un attacco come un giudizio graduato che unisce indizi tecnici, contesto e scelte politiche, dimostrare con il teorema di Bayes come si combinano gli indizi e perché un indizio facile da falsificare pesa poco, e riconoscere nei casi di APT1 e di Olympic Destroyer le ipotesi alternative e le false bandiere.
simbolo: rete
fonti: T. Rid, B. Buchanan, Attributing Cyber Attacks, Journal of Strategic Studies 38 (1–2), 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §2.2.5 | Mandiant, APT1: Exposing One of China’s Cyber Espionage Units, 2013 | B. Bartholomew, J. A. Guerrero-Saade, Wave Your False Flags! Deception Tactics Muddying Attribution in Targeted Attacks, Virus Bulletin, 2016 | Kaspersky GReAT, The devil’s in the Rich header, Securelist, 2018 | Dark Reading, Olympic Destroyer’s False Flag Changes the Game, 2018 | U.S. Department of Justice, Six Russian GRU Officers Charged in Connection with Worldwide Deployment of Destructive Malware, 19 October 2020 | UK Foreign, Commonwealth and Development Office, UK exposes series of Russian cyber attacks against Olympic and Paralympic Games, 19 October 2020
---
Chi ha attaccato? Thomas Rid e Ben Buchanan aprono il loro saggio del 2015 con una domanda più antica della rete: chi era Gavrilo Princip, che il 28 giugno 1914 uccise l’arciduca Francesco Ferdinando, e agiva per conto dello Stato serbo? Nel ciberspazio la domanda è considerata spesso un problema tecnico senza soluzione, e una ragione per cui l’attaccante debole avrebbe sempre il vantaggio. Rid e Buchanan sostengono il contrario: l’attribuzione è un’arte quanto una scienza, un processo graduato anziché una risposta sì o no, e in ultima istanza dipende da ciò che è in gioco politicamente; nella loro formula, l’attribuzione è ciò che gli Stati ne fanno. Anderson va nella stessa direzione: l’anonimato in rete è più difficile di quanto si creda, chi attacca commette errori di sicurezza operativa, e le aziende che raccolgono informazioni sulle minacce attribuiscono con probabilità ragionevole perfino molte operazioni condotte sotto falsa bandiera.

## Il modello Q {#modello}

Il modello che Rid e Buchanan chiamano Q distingue tre livelli di analisi e un quarto di comunicazione. Al livello **tattico** stanno gli indizi tecnici lasciati dall’attacco, come gli strumenti, il codice e l’infrastruttura usata. Al livello **operativo** stanno la preparazione dell’attacco, la sua portata, il suo sviluppo nel tempo e il contesto geopolitico in cui avviene. Al livello **strategico** stanno le domande sul perché, su chi trae vantaggio dall’attacco e su che cosa è in gioco politicamente. L’ultimo livello riguarda il modo di comunicare l’attribuzione, che deve dichiarare la propria incertezza e tenere conto che la pubblicità cambia il comportamento di chi è stato nominato.

Il caso di APT1 mostra i livelli all’opera. Nel febbraio 2013 l’azienda Mandiant pubblicò un rapporto su un gruppo che dal 2006 aveva violato 141 organizzazioni di venti settori, e lo identificò con l’Unità 61398 dell’Esercito popolare di liberazione cinese, che aveva sede nello stesso quartiere di Shanghai da cui l’attività sembrava provenire. Il rapporto accompagnava la conclusione con circa tremila indicatori tecnici e lasciava aperta un’ipotesi alternativa, giudicata improbabile: un’organizzazione segreta di persone di lingua cinese che lavorasse fuori dai cancelli dell’Unità 61398, svolgendo compiti simili ai suoi. Nominare l’ipotesi alternativa è parte del metodo: un’attribuzione che non dice contro che cosa è stata messa alla prova non dice quanto vale.

## Gli indizi e il loro peso {#indizi}

Sia $A$ l’ipotesi che un certo attore sia responsabile e $B$ la sua alternativa, e siano $E_1, \dots, E_k$ indizi osservati. Il **rapporto di verosimiglianza** di un indizio è $L_i = P(E_i \mid A)/P(E_i \mid B)$, e il rapporto fra le probabilità delle due ipotesi è la loro **quota**.

**Proposizione 1.** Se gli indizi sono indipendenti sotto ciascuna ipotesi, la quota dopo gli indizi è la quota iniziale moltiplicata per $L_1 L_2 \cdots L_k$. Se sotto l’ipotesi alternativa qualcuno può produrre l’indizio $E_i$, per esempio contraffacendolo, con probabilità almeno $q$, allora $L_i \le 1/q$.

*Dimostrazione.* Per il teorema di Bayes
$$\frac{P(A \mid E)}{P(B \mid E)} = \frac{P(A)}{P(B)} \cdot \frac{P(E \mid A)}{P(E \mid B)},$$
e con indizi indipendenti sotto ciascuna ipotesi la probabilità congiunta degli indizi è il prodotto delle loro probabilità, sicché il secondo fattore è il prodotto dei $L_i$. Infine $P(E_i \mid A) \le 1$ e, per ipotesi, $P(E_i \mid B) \ge q$, dunque $L_i \le 1/q$.

∎

La seconda parte spiega perché gli analisti pesano gli indizi secondo quanto costerebbe falsificarli. Un frammento di codice o un’intestazione che chiunque può copiare ha un rapporto vicino a uno, per quanto sembri eloquente; un’abitudine che l’attaccante non avrebbe ragione di imitare, o un errore che non commetterebbe di proposito, pesa molto di più. Brian Bartholomew e Juan Andrés Guerrero-Saade descrissero nel 2016 le tattiche con cui alcuni gruppi seminano indizi falsi per confondere l’attribuzione. L’indipendenza della prima parte è a sua volta un’ipotesi: indizi che dipendono dalla stessa fonte, come due strumenti presi dallo stesso archivio trafugato, non vanno moltiplicati come se fossero due prove.

## Una falsa bandiera {#bandiera}

Il 9 febbraio 2018 un programma distruttivo, poi chiamato Olympic Destroyer, colpì i sistemi informatici della cerimonia di apertura dei Giochi invernali di PyeongChang. Alcuni indizi tecnici indicavano il gruppo nordcoreano detto Lazarus, e fra questi l’intestazione Rich di un file, che registra gli strumenti usati per compilarlo ed era identica a quella di campioni attribuiti a quel gruppo. Igor Soumenkov, di Kaspersky, si accorse che l’intestazione non corrispondeva al file in cui stava: era stata contraffatta. Un indizio falso è un enunciato scritto per un lettore preciso, l’analista, e Soumenkov lo smascherò confrontandolo con il testo che lo conteneva, come si scopre una citazione inventata cercandola nel libro da cui pretende di venire. Il 19 ottobre 2020 il Dipartimento della Giustizia statunitense annunciò un’accusa contro sei ufficiali dell’Unità 74455 del servizio di informazioni militari russo, il GRU, anche per Olympic Destroyer, e lo stesso giorno il governo britannico attribuì l’attacco alla stessa unità, osservando che aveva cercato di farsi passare per nordcoreana e cinese. Due governi, più di due anni e mezzo dopo, scelsero il momento e il modo di rendere pubblica l’attribuzione: il livello strategico del modello di Rid e Buchanan.

## Domanda: L’ipotesi improbabile {#improbabile}

Il rapporto di Mandiant su APT1 concludeva che il gruppo era l’Unità 61398, ma nominava un’ipotesi alternativa improbabile. Il lettore spieghi perché un’attribuzione deve nominare le proprie alternative, e quali indizi distinguerebbero le due ipotesi.

```risposta
**Perché nominarle.** Per la Proposizione 1 il peso di un indizio è il rapporto fra la sua probabilità sotto l’ipotesi e sotto l’alternativa: senza un’alternativa esplicita non si può dire quanto un indizio la sostenga. La provenienza dallo stesso quartiere di Shanghai, per esempio, è probabile sotto entrambe le ipotesi di Mandiant, e da sola le distingue poco.

**Gli indizi utili.** Servono indizi molto più probabili sotto un’ipotesi che sotto l’altra: legami con l’organizzazione militare, come compiti, bilanci, reclutamento e comunicazioni ufficiali, o attività che coincidono con i turni e le priorità dell’unità. Sono gli indizi dei livelli operativo e strategico, che un’organizzazione indipendente avrebbe difficoltà a riprodurre.

**Il limite.** Indizi di questo genere vengono spesso dalle fonti di informazione degli Stati, che non sempre possono essere rivelate: l’attribuzione pubblica resta allora una dichiarazione di fiducia in chi la fa.
```

## Problema: Tre indizi {#tre}

Prima delle indagini un analista assegna probabilità $0{,}2$ all’ipotesi che un certo attore sia responsabile di un attacco. Trova tre indizi indipendenti con rapporti di verosimiglianza $3$, $4$ e $5$. Il lettore calcoli la probabilità dopo gli indizi. Se il secondo indizio, un frammento di codice, potrebbe essere stato copiato da altri con probabilità $0{,}5$, quale limite vale per la probabilità finale?

```svolgimento
**La quota iniziale.** Una probabilità di $0{,}2$ corrisponde alla quota $0{,}2/0{,}8 = 0{,}25$.

**Dopo i tre indizi.** La quota diventa $0{,}25 \cdot 3 \cdot 4 \cdot 5 = 15$, cioè una probabilità di $15/16 \approx 0{,}94$.

**Il frammento copiabile.** Per la Proposizione 1 il secondo rapporto è al più $1/0{,}5 = 2$: la quota è al più $0{,}25 \cdot 3 \cdot 2 \cdot 5 = 7{,}5$, e la probabilità al più $7{,}5/8{,}5 \approx 0{,}88$. Un indizio che altri possono riprodurre vale al più quanto la difficoltà di riprodurlo.
```
