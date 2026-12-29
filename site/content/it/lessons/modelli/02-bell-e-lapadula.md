---
titolo: Il modello di Bell e LaPadula
obiettivo: Stabilire quali condizioni impediscano a un’informazione riservata di scendere di livello, e perché non basti controllare gli stati di un sistema uno per uno.
simbolo: livelli
fonti: C. Weissman, Security Controls in the ADEPT-50 Time-Sharing System, 1969 | J. P. Anderson, Computer Security Technology Planning Study, 1972 | D. E. Bell, L. J. LaPadula, Secure Computer System: Unified Exposition and Multics Interpretation, 1976 | D. E. Denning, A Lattice Model of Secure Information Flow, 1976 | J. McLean, A Comment on the “Basic Security Theorem” of Bell and LaPadula, 1985 | J. McLean, Reasoning About Security Models, 1987 | D. E. Bell, Concerning “Modeling” of Computer Security, 1988 | M. Bishop, Computer Security: Art and Science, 2003, §§5.1–5.4 | R. Anderson, Security Engineering, 3rd ed., 2020, §9.3
---
Un’informazione riservata somiglia all’acqua: lasciata a sé stessa cerca la strada per scendere, da chi è autorizzato a conoscerla verso chi non lo è. Il modello di questa lezione è un sistema di dighe, che deve fermarla qualunque cosa facciano le persone e i programmi che la maneggiano. L’analogia regge finché si parla di direzioni e cede su un punto che conviene tenere presente fin d’ora: l’acqua che scende lascia vuoto il bacino da cui parte, mentre un’informazione copiata resta anche dov’era, e nessuno si accorge che è passata.

La lezione precedente si è chiusa su un limite: chi può leggere un documento e scriverne un altro ne può copiare il contenuto, senza che nella matrice degli accessi cambi nulla. La copia può avvenire anche all’insaputa di chi la esegue. Un programma agisce con i diritti della persona che lo avvia, e se contiene istruzioni nascoste, nel qual caso si chiama **cavallo di Troia**, può leggere i documenti di quella persona e trascriverli dove altri li leggeranno. I permessi decisi dai proprietari, che si dicono **discrezionali**, non offrono difesa, perché ogni operazione è fra quelle concesse.

Il problema divenne urgente alla fine degli anni Sessanta, quando le amministrazioni militari degli Stati Uniti vollero trattare su uno stesso calcolatore informazioni di diversa riservatezza. Nel 1972 uno studio di James Anderson raccomandò un meccanismo di controllo abbastanza semplice da poter essere verificato, e dal 1973 David Bell e Leonard LaPadula ne costruirono un modello matematico. La lezione dimostra che cosa il modello garantisce e sotto quali ipotesi, ed espone la critica che gli rivolse John McLean, la quale riguarda il significato stesso di una definizione di sicurezza.

## I livelli {#livelli}

A ogni documento si assegna un **livello**, formato da un grado e da un insieme di **categorie**. I gradi sono ordinati, per esempio pubblico, riservato e segreto; le categorie indicano gli argomenti, e a ciascuno sono aperte soltanto quelle che servono al suo lavoro. Un livello $x$ **domina** un livello $y$, e si scrive $y \leq x$, quando il grado di $x$ non è inferiore a quello di $y$ e le categorie di $x$ comprendono tutte quelle di $y$.

La dominanza è un ordine parziale: del livello segreto con la categoria dei bilanci e del livello riservato con la categoria del personale, nessuno domina l’altro. Fra i livelli che ne dominano due dati ve n’è però sempre uno più basso di tutti, che ha il maggiore dei due gradi e l’unione delle categorie; fra quelli dominati da entrambi ve n’è uno più alto di tutti. Un ordine con questa proprietà si chiama **reticolo**, e Dorothy Denning ne fece nel 1976 la base di una teoria del flusso dell’informazione.

Anche ai soggetti, cioè alle persone e ai programmi che agiscono per loro, si assegna un livello. I livelli sono stabiliti dall’organizzazione, e il proprietario di un documento non può cambiarli: il controllo che ne deriva si dice **obbligatorio**.

```figura nome=reticolo
Gli otto livelli che si ottengono da due gradi e due categorie. Un livello domina quelli che si raggiungono scendendo lungo le linee. In ambra il livello da cui si parte, in ghiaccio quelli in rapporto con esso.
```

## Lo stato e le tre proprietà {#proprieta}

Lo stato del sistema comprende gli accessi in corso $b$, la matrice dei permessi $m$ e i livelli. Un elemento di $b$ è una terna $(s, o, p)$, e significa che il soggetto $s$ accede all’oggetto $o$ nel modo $p$; i modi sono tre, **r** per leggere, **a** per aggiungere senza leggere, **w** per leggere e scrivere. Si indicano con $\ell(o)$ il livello di un oggetto, con $\ell(s)$ il livello massimo di un soggetto e con $c(s) \leq \ell(s)$ il suo **livello corrente**, quello al quale sta lavorando. Il modello descrive anche la gerarchia delle cartelle, che qui si tralascia perché non interviene nelle dimostrazioni.

Uno stato si dice **sicuro** se ogni accesso in corso soddisfa tre proprietà.

| Proprietà | Condizione sull’accesso $(s, o, p)$ |
|---|---|
| semplice | se $s$ legge $o$, allora $\ell(o) \leq \ell(s)$ |
| stella | se $s$ legge $o$, allora $\ell(o) \leq c(s)$; se $s$ scrive in $o$, allora $c(s) \leq \ell(o)$ |
| discrezionale | $p$ appartiene a $m[s, o]$ |

La prima vieta di leggere più in alto, la seconda di scrivere più in basso, ed è questa a fermare il cavallo di Troia: un programma che sta leggendo un documento segreto lavora al livello segreto, e non può scrivere in un documento riservato, qualunque permesso gli sia stato dato. Nel modo w valgono entrambe le parti della seconda, e il livello dell’oggetto coincide con $c(s)$. La proprietà semplice segue dalla stella, dato che $c(s) \leq \ell(s)$; si enuncia a parte perché il modello esenta dalla stella alcuni soggetti **fidati**, dei quali si dirà più avanti.

## Dove può arrivare un’informazione {#flusso}

Le tre proprietà riguardano un istante. Per sapere dove possa arrivare un’informazione occorre seguire un’**esecuzione**, cioè una successione di stati. Si dice che l’informazione può passare da $o$ a $o'$ se un soggetto legge $o$ e nello stesso stato, o in uno successivo, scrive in un altro oggetto, che un secondo soggetto a sua volta legge, e così via fino a $o'$. La definizione è prudente: considera trasmesso tutto ciò che potrebbe esserlo, senza esaminare che cosa facciano i programmi.

**Proposizione 1.** In un’esecuzione tutti gli stati siano sicuri, i livelli degli oggetti restino fissi e il livello corrente di ogni soggetto non scenda mai. Se l’informazione può passare da $o$ a $o'$, allora $\ell(o) \leq \ell(o')$.

*Dimostrazione.* Poiché la dominanza è transitiva, basta considerare un solo anello della catena. Un soggetto $s$ legga $o$ in un certo stato, nel quale il suo livello corrente è $c(s)$, e scriva in $o'$ nello stesso stato o in uno successivo, nel quale è $c'(s)$. La proprietà stella applicata alla lettura, l’ipotesi sul livello corrente e la proprietà stella applicata alla scrittura danno, nell’ordine, le tre relazioni

$$\ell(o) \leq c(s) \leq c'(s) \leq \ell(o')$$

e quindi la tesi. ∎

Chi legge $o'$ ha allora un livello che domina quello di $o$, sicché l’informazione raggiunge soltanto persone autorizzate a riceverla. La dimostrazione non usa la matrice $m$. Secondo la lezione precedente l’evoluzione della matrice in generale non si può prevedere; qui la previsione diventa superflua, perché il vincolo sui livelli vale qualunque diritto venga concesso.

## Il teorema fondamentale {#fondamentale}

Bell e LaPadula espressero la garanzia in un’altra forma. Il loro **teorema fondamentale della sicurezza** afferma che tutti gli stati raggiungibili di un sistema sono sicuri se e solo se è sicuro lo stato iniziale e ogni passaggio conduce da uno stato raggiungibile sicuro a uno stato sicuro. La dimostrazione è un’induzione sul numero dei passaggi. Il risultato è utile a chi costruisce un sistema, perché riduce una proprietà di infinite esecuzioni al controllo di ogni singola regola.

Nel 1985 McLean osservò che l’induzione non adopera il contenuto delle tre proprietà. Se alla proprietà stella si sostituisce la condizione opposta, che consente di scrivere soltanto verso il basso, il teorema resta vero con la stessa dimostrazione, e chiama sicuro un sistema che divulga ciò che dovrebbe custodire. Il teorema mostra quindi che una proprietà, quale che sia, si conserva; se la proprietà scelta corrisponda alla riservatezza è una questione distinta, sulla quale esso non dà indicazioni.

È il caso istruttivo di un teorema corretto che dice meno di quanto il suo nome prometta. La dimostrazione manipola la forma delle definizioni, e la forma è la stessa qualunque contenuto vi si metta dentro: un teorema che resta vero quando si rovescia la proprietà di cui parla, in realtà, di quella proprietà non parla.

## Il sistema Z {#sistema_z}

Due anni dopo McLean diede alla critica una forma più forte. Il **sistema Z** ha una sola regola: quando un soggetto chiede un accesso qualsiasi, tutti i soggetti e tutti gli oggetti vengono portati al livello più basso, il permesso viene scritto nella matrice e l’accesso è concesso.

**Proposizione 2.** Se lo stato iniziale del sistema Z è sicuro, lo sono tutti gli stati raggiungibili; eppure ogni soggetto può leggere ogni oggetto.

*Dimostrazione.* Dopo una richiesta tutti i livelli coincidono, e le condizioni sui livelli si riducono a $x \leq x$, sia per l’accesso nuovo sia per quelli già in corso. Il permesso per l’accesso nuovo è stato appena scritto nella matrice, e i permessi per gli altri vi erano già. Poiché la regola accoglie ogni richiesta, ciascuno legge ciò che vuole. ∎

```figura nome=sistema_z
La stessa richiesta con la regola di Bell e LaPadula e nel sistema Z. L’altezza dei due ripiani indica il livello. In rosso l’informazione che arriva a chi non era autorizzato.
```

Alla Proposizione 1 manca qui un’ipotesi, perché i livelli degli oggetti cambiano. Bell rispose che cambiarli era un’operazione estranea al modello, e McLean replicò che nella definizione pubblicata nulla lo vietava; fra le regole che Bell e LaPadula avevano scritto per il sistema Multics ve n’era anzi una che modifica il livello di un oggetto. Il rimedio consiste nell’aggiungere un principio di **tranquillità**. Nella forma forte i livelli non cambiano mai; nella forma debole non cambiano in modi che violino la politica da applicare, e resta allora da dire quali siano questi modi.

## Perché gli stati non bastano {#successioni}

Si potrebbe cercare una definizione di stato sicuro più esigente, che escluda il sistema Z. McLean sostenne che ogni definizione fondata sui soli stati è destinata a fallire, e per il passaggio di informazione lo si dimostra con un unico soggetto. Sia $s$ autorizzato al livello segreto, $o$ un documento segreto, $o'$ un documento riservato, e si considerino quattro stati, tutti sicuri.

| Stato | Livello corrente di $s$ | Accessi in corso |
|---|---|---|
| 1 | riservato | nessuno |
| 2 | riservato | $s$ aggiunge testo a $o'$ |
| 3 | segreto | nessuno |
| 4 | segreto | $s$ legge $o$ |

**Proposizione 3.** Si chiami lecita un’esecuzione nella quale l’informazione passa soltanto da un livello a uno che lo domina. Nessun insieme $Q$ di stati è tale che un’esecuzione sia lecita se e solo se tutti i suoi stati appartengono a $Q$.

*Dimostrazione.* L’esecuzione 1, 2, 1, 3, 4 è lecita, perché $s$ scrive prima di avere letto; se $Q$ esistesse, conterrebbe quindi tutti e quattro gli stati. L’esecuzione 3, 4, 3, 1, 2 è formata dagli stessi stati, e sarebbe perciò lecita anch’essa; in questa però $s$ legge il documento segreto, scende di livello e scrive in quello riservato. ∎

Lo stesso mazzo di stati, mescolato in un altro ordine, racconta una storia diversa, come le stesse lettere compongono «Roma» e «amor». Un controllo che guarda gli stati uno per uno vede soltanto le lettere.

La riservatezza dipende dunque dall’ordine degli eventi, del quale si può tenere conto in due modi. Il primo consiste nel porre condizioni sui passaggi da uno stato all’altro, come nella Proposizione 1. Il secondo consiste nel conservare la storia dentro lo stato: se il livello corrente può soltanto salire, esso ricorda il più alto fra i livelli letti, e il confronto con il livello dell’oggetto in cui si scrive diventa sufficiente. Questo procedimento, detto **livello di piena** (*high-water mark*), era già impiegato alla fine degli anni Sessanta nel sistema ADEPT-50. Chi deve tornare a lavorare a un livello inferiore apre una sessione nuova, priva di ogni ricordo della precedente, che il modello tratta come un altro soggetto.

Nella verifica dei programmi una proprietà di tutti gli stati raggiungibili si chiama **invariante**, ed è il tipo più semplice da controllare, una regola alla volta. L’assenza di passaggi verso il basso è invece una proprietà delle esecuzioni. La non interferenza, che verrà trattata in una lezione successiva, è di una terza specie, perché si riconosce soltanto confrontando fra loro più esecuzioni.

## Significato e limiti {#limiti}

Il modello definisce la riservatezza rispetto ai soli accessi che registra, e la Proposizione 1 vale entro questo confine.

- **I soggetti fidati.** Un’organizzazione deve poter declassificare un documento, ed eseguire operazioni, come le copie di sicurezza, che attraversano tutti i livelli. Il modello le affida a soggetti esenti dalla proprietà stella; la garanzia dipende allora dalla correttezza di questi, che va accertata con altri mezzi.
- **I canali nascosti.** Se un programma riservato tenta di creare un documento con un nome già usato al livello segreto e riceve un errore, apprende che quel documento esiste. L’esito di un’operazione e il tempo che essa richiede trasportano informazione senza che in $b$ compaia alcun accesso.
- **L’integrità.** Nulla vieta di scrivere verso l’alto, e un soggetto del livello più basso può alterare ciò che sta più in alto. Il modello di Biba, argomento della lezione seguente, rovescia le due condizioni per proteggere l’integrità.

Vi è infine un effetto dell’uso prolungato, osservato da Anderson: poiché l’informazione può soltanto salire, i documenti tendono a raccogliersi ai livelli più alti, dove pochi possono leggerli. Per riportarli in basso si deve ricorrere ai soggetti fidati, sui quali il modello non dà garanzie.

## Domanda: Scrivere senza leggere {#verso_alto}

La proprietà stella permette a chi lavora al livello riservato di aggiungere testo a un documento segreto, che non può leggere. Perché la riservatezza non ne è danneggiata, quale danno ne può derivare, e che cosa si ottiene richiedendo per ogni scrittura l’uguaglianza dei livelli?

```risposta
L’informazione passa dal livello riservato a quello segreto, che lo domina, come consente la Proposizione 1: chi scrive non apprende nulla del documento, e chi lo legge era già autorizzato a conoscere il testo aggiunto.

Il danno riguarda l’integrità. Chi lavora al livello segreto può prendere per buono un testo che viene da una fonte meno controllata, e chi lo ha scritto non può rileggerlo per correggere un errore. Anche l’esito dell’operazione è delicato, perché un messaggio che segnali un documento inesistente o uno spazio esaurito porta verso il basso una notizia sul livello superiore.

Con l’uguaglianza, richiesta per esempio dal sistema DG/UX descritto da Bishop, il primo inconveniente scompare e il secondo si riduce. In cambio, ogni comunicazione da un livello a uno più alto richiede che sia il destinatario a leggere in basso.
```

## Problema: Un livello che può soltanto salire {#piena}

Un sistema applica il livello di piena. Una richiesta di lettura è accolta se $\ell(o) \leq \ell(s)$ e la matrice la permette; il livello corrente di $s$ diventa allora il più basso fra quelli che dominano sia $c(s)$ sia $\ell(o)$, e le scritture che il nuovo livello non consente vengono chiuse. Una scrittura è accolta se $c(s) \leq \ell(o)$ e la matrice la permette. I livelli degli oggetti sono fissi. Il lettore mostri che, partendo da uno stato sicuro, valgono le ipotesi della Proposizione 1. Determini poi a quale livello lavora chi, partendo dal più basso, legge un documento segreto con la categoria dei bilanci e uno riservato con la categoria del personale. Stabilisca infine quante volte, al più, può cambiare il livello corrente di un soggetto se vi sono $h$ gradi e $k$ categorie.

```svolgimento
**Le ipotesi.** Il nuovo livello corrente domina il precedente per costruzione, e quindi non scende mai. Domina $\ell(o)$, e la lettura nuova rispetta la proprietà stella; la rispettano anche le letture già in corso, perché il livello è salito, e le scritture rimaste, perché le altre sono state chiuse. Sia $c(s)$ sia $\ell(o)$ sono dominati da $\ell(s)$; il nuovo livello, che è il più basso fra quelli che li dominano entrambi, è quindi dominato da $\ell(s)$ a sua volta. La proprietà semplice segue dalla stella, quella discrezionale dal controllo sulla matrice.

**L’esempio.** Dopo la prima lettura il livello è segreto con la categoria dei bilanci. La seconda non cambia il grado e aggiunge una categoria: il livello diventa segreto con i bilanci e il personale. Da quel momento il soggetto non può più scrivere al livello di alcuno dei due documenti che ha letto.

**Il numero dei cambiamenti.** Ogni cambiamento aumenta il grado o aggiunge almeno una categoria. Il grado può aumentare al più $h - 1$ volte, e le categorie sono $k$: i cambiamenti sono al più

$$h - 1 + k$$

e il limite è raggiunto quando si sale di un solo passo alla volta. Con quattro gradi e dieci categorie bastano dunque tredici letture per portare un soggetto al livello più alto, dove può scrivere soltanto documenti che pochissimi leggeranno.
```
