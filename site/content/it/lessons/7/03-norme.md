---
titolo: Le norme
obiettivo: Distinguere i tre generi di regole che gli Stati hanno dato al ciberspazio, i trattati sul crimine informatico, le interpretazioni del diritto internazionale esistente e le norme volontarie, e dimostrare con un gioco ripetuto quando la moderazione reciproca si regge da sé e perché dipende dalla capacità di attribuire.
simbolo: livelli
fonti: Council of Europe, Convention on Cybercrime, ETS No. 185, 2001 | United Nations, Convention against Cybercrime, General Assembly resolution 79/243, 2024 | M. N. Schmitt (ed.), Tallinn Manual 2.0 on the International Law Applicable to Cyber Operations, 2017 | United Nations, Report of the Group of Governmental Experts, A/70/174, 2015 | United Nations, General Assembly resolution 70/237, 2015 | R. Axelrod, The Evolution of Cooperation, 1984 | R. Anderson, Security Engineering, 3rd ed., 2020, §23.8.4
---
Due vicini di casa condividono un muro sottile. Ciascuno potrebbe ascoltare la musica ad alto volume quando gli fa comodo, e godersela a spese dell’altro; ciascuno sa che l’altro potrebbe fare lo stesso. Di solito nessuno dei due lo fa, senza che alcuna legge glielo imponga, per due ragioni che il lettore riconoscerà facilmente: i due si incontreranno ancora per anni, e ciascuno sa da dove viene la musica. Se uno dei due dovesse traslocare domani, o se il rumore potesse venire da qualunque appartamento del palazzo, la cortesia diventerebbe fragile. Fra gli Stati, nel ciberspazio, valgono le stesse due ragioni, e la seconda è la più difficile da garantire.

Le regole del ciberspazio non sono state scritte da un solo legislatore. Gli Stati ne hanno prodotte di tre generi, con forza diversa: trattati che li obbligano a perseguire il crimine informatico e a collaborare nelle indagini; interpretazioni del diritto internazionale che già esisteva, applicato a un dominio che chi lo scrisse non poteva immaginare; norme di comportamento che gli Stati dichiarano di voler seguire senza esservi obbligati. La loro efficacia dipende da ciò di cui parlano le due lezioni precedenti: dalle dipendenze che legano gli Stati, e dalla possibilità di sapere chi ha violato la regola.

## I trattati {#trattati}

La Convenzione del Consiglio d’Europa sulla criminalità informatica, aperta alla firma a Budapest il 23 novembre 2001 ed entrata in vigore il 1° luglio 2004, definisce reati come l’accesso illegale a un sistema, l’intercettazione e il danneggiamento di dati e sistemi, e stabilisce i poteri con cui le autorità raccolgono prove elettroniche e collaborano oltre i confini. È rimasta per vent’anni il solo trattato internazionale sulla materia. Il 24 dicembre 2024 l’Assemblea generale delle Nazioni Unite ha adottato senza votazione, con la risoluzione 79/243, una Convenzione contro il crimine informatico, aperta alla firma ad Hanoi il 25 ottobre 2025; entrerà in vigore novanta giorni dopo la quarantesima ratifica. Entrambi i trattati riguardano il crimine, cioè gli atti di persone che gli Stati si impegnano a perseguire, e lasciano fuori ciò che gli Stati stessi fanno gli uni contro gli altri.

## Il diritto esistente {#diritto}

Per gli atti degli Stati la domanda è se il diritto internazionale già vigente, la Carta delle Nazioni Unite, il diritto dei conflitti armati, le regole sulla sovranità e sulla responsabilità degli Stati, si applichi al ciberspazio, e come. Un gruppo internazionale di esperti, riunito su invito del Centro di eccellenza della NATO per la difesa cibernetica cooperativa di Tallinn e diretto da Michael Schmitt, rispose prima nel 2013 per i conflitti armati, poi nel 2017 con il **Manuale di Tallinn 2.0**, che estende l’analisi al tempo di pace e formula 154 regole, ciascuna con un commento che registra anche i disaccordi fra gli esperti. Il manuale non vincola nessuno: è l’opinione di studiosi e pratici sul diritto che già vincola. Anderson osserva che, nel caso di un attacco che colpisse soprattutto i civili, il manuale servirebbe all’accusa anche contro un paese della NATO.

## Le norme volontarie {#volontarie}

Nel luglio 2015 un gruppo di esperti governativi di venti Stati consegnò all’Assemblea generale un rapporto con undici norme di comportamento responsabile, dichiarate volontarie e non vincolanti. Fra queste, che uno Stato non conduca né sostenga consapevolmente attività informatiche che danneggino intenzionalmente le infrastrutture critiche di un altro, e che risponda alle richieste di assistenza di uno Stato le cui infrastrutture critiche siano attaccate. Il 23 dicembre 2015 l’Assemblea generale, con la risoluzione 70/237 adottata per consenso, invitò gli Stati a lasciarsi guidare da quel rapporto. Una norma senza sanzione si regge sull’interesse di chi la rispetta, e la teoria dei giochi dice quando quell’interesse c’è.

## La moderazione ripetuta {#moderazione}

Due Stati si confrontano a ogni periodo e scelgono fra moderazione e attacco. Se entrambi si moderano ricevono $R$; chi attacca uno Stato moderato riceve $T > R$ e lascia all’altro $S < P$, mentre se entrambi attaccano ricevono $P < R$. Il futuro conta con il fattore $\delta \in (0, 1)$ per periodo. Ciascuno segue la regola che la teoria dei giochi ripetuti chiama del grilletto: si modera finché non scopre un attacco dell’altro, e da quel momento attacca sempre. Robert Axelrod chiamò ombra del futuro il peso che $\delta$ misura. Un attacco viene attribuito al suo autore con probabilità $a$.

**Proposizione 1.** La moderazione reciproca è stabile, cioè nessuno dei due guadagna a deviare, esattamente quando
$$\delta \ge \frac{T - R}{(T - R) + a(R - P)}.$$
Con attribuzione certa la condizione è $\delta \ge (T - R)/(T - P)$; quando $a$ tende a zero, nessun $\delta < 1$ basta.

*Dimostrazione.* Per il principio della deviazione singola basta confrontare la moderazione perpetua, che vale $R/(1 - \delta)$, con un solo attacco seguito dal ritorno alla regola. L’attacco rende $T$ subito; poi, con probabilità $a$, è attribuito e l’altro attacca per sempre, sicché il meglio che resta, contro chi attacca sempre, è attaccare a propria volta e ricevere $P$ a ogni periodo, e con probabilità $1 - a$ passa inosservato e si torna a $R$. La deviazione non conviene quando
$$\frac{R}{1 - \delta} \ge T + \frac{\delta\,(aP + (1 - a)R)}{1 - \delta},$$
cioè $R - \delta R + \delta a R \ge (1 - \delta) T + \delta a P$, che si riordina in $\delta\,((T - R) + a(R - P)) \ge T - R$. Con $a = 1$ si ottiene la condizione classica; il secondo membro della disuguaglianza dell’enunciato tende a $1$ quando $a$ tende a zero.

∎

La proposizione lega le tre lezioni del modulo. Le norme reggono dove il futuro pesa, cioè fra Stati che sanno di doversi incontrare ancora, e dove l’attribuzione funziona: ogni progresso nella capacità di attribuire allarga l’insieme degli Stati per cui la moderazione conviene. Le dipendenze delle catene di fornitura aggiungono un terzo elemento, perché chi attacca un’infrastruttura condivisa danneggia anche sé stesso.

## Domanda: Norme che non obbligano {#obbligo}

Le undici norme del 2015 sono volontarie e non vincolanti, e nessun tribunale ne punisce la violazione. Il lettore spieghi a che cosa possono servire, alla luce della Proposizione 1.

```risposta
**Le aspettative.** Una norma dichiarata stabilisce che cosa conta come moderazione e che cosa come attacco: senza questa intesa ciascuno Stato potrebbe ritenere moderato ciò che l’altro considera un attacco, e la regola del grilletto scatenerebbe ritorsioni per equivoco.

**L’attribuzione e la reputazione.** La norma dà un criterio comune per denunciare chi la viola, e rende più costosa la deviazione: un’attribuzione pubblica, magari concordata fra più governi come nel caso di Olympic Destroyer, aggiunge al danno della ritorsione quello della reputazione, che nel modello aumenta la differenza fra $R$ e $P$.

**Il limite.** Tutto dipende dal peso del futuro e dalla probabilità di attribuire: fra Stati che non si aspettano incontri futuri, o contro attacchi che restano anonimi, la Proposizione 1 dice che la norma non si regge da sé.
```

## Problema: L’ombra del futuro {#futuro}

Con i pagamenti dei tornei di Axelrod, $T = 5$, $R = 3$ e $P = 1$, il lettore calcoli il fattore $\delta$ minimo che rende stabile la moderazione quando gli attacchi sono attribuiti sempre, una volta su due e una volta su quattro. Quale probabilità di attribuzione serve se $\delta = 0{,}75$?

```svolgimento
**La soglia.** Con $T - R = 2$ e $R - P = 2$ la condizione è $\delta \ge 2/(2 + 2a) = 1/(1 + a)$.

**Tre probabilità.** Con $a = 1$ la soglia è $0{,}5$; con $a = 0{,}5$ è $1/1{,}5 \approx 0{,}667$; con $a = 0{,}25$ è $1/1{,}25 = 0{,}8$.

**Con δ = 0.75.** Serve $1/(1 + a) \le 0{,}75$, cioè $a \ge 1/3$: almeno un attacco su tre deve essere attribuito al suo autore.
```
