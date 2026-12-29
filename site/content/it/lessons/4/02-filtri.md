---
titolo: Filtri e reti private
obiettivo: Distinguere i tre tipi di filtro e le loro debolezze, leggere un insieme di regole con la semantica della prima corrispondenza, capire come una rete privata virtuale protegge i pacchetti e dimostrare quanti pacchetti onesti la finestra contro le ripetizioni rifiuta quando la rete li disordina.
simbolo: recinto
fonti: P. Ferguson, D. Senie, RFC 2827, Network Ingress Filtering: Defeating Denial of Service Attacks which employ IP Source Address Spoofing, 2000 | S. Kent, RFC 4301, Security Architecture for the Internet Protocol, 2005 | S. Kent, RFC 4303, IP Encapsulating Security Payload (ESP), 2005 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.4.1, 21.5.2.4
---
Un portiere riceve due istruzioni scritte su un foglio, una sotto l’altra: «lascia entrare chi ha l’invito» e «non lasciar entrare i rappresentanti di commercio». Un rappresentante si presenta con un invito in mano. Il lettore decida che cosa deve fare il portiere prima di proseguire. Se legge il foglio dall’alto e si ferma alla prima istruzione che descrive il visitatore, lo lascia entrare; se tratta il divieto come una regola superiore, lo respinge. Le due istruzioni sono chiare, e l’ambiguità sta tutta nel modo di leggerle. Un filtro di rete è un portiere che legge un foglio del genere, e la prima cosa da stabilire è il modo in cui lo legge.

Il filtro nasce da un’idea di economia: se le macchine di un’organizzazione non si possono proteggere tutte, si protegge il punto per cui il traffico deve passare. Anderson ricorda che il nome viene dalla paratia metallica che separa il motore dall’abitacolo di un’auto, e che il dibattito fra chi voleva proteggere ogni macchina e chi giudicava la cosa impraticabile, aperto a metà degli anni Novanta, non si è mai chiuso.

## Tre specie di filtri {#specie}

Anderson distingue i filtri secondo il livello a cui guardano. Il **filtro di pacchetti** esamina indirizzi e porte di ciascun pacchetto, separatamente: è veloce, si realizza nei router, e serve a lasciar passare soltanto i servizi previsti o a bloccare indirizzi noti. Si inganna con artifici come i frammenti, quando un primo frammento supera il controllo e uno successivo lo sovrascrive cambiando l’indirizzo. Il **gateway di circuito** ricompone le sessioni TCP, e può cifrare il traffico fra due sedi. Il **proxy applicativo** comprende un servizio, come la posta o il web, e può togliere dal contenuto ciò che la politica vieta; diventa però un collo di bottiglia, e la diffusione di HTTPS gli ha sottratto gran parte di ciò che vedeva.

Un filtro di pacchetti si scrive come un elenco ordinato di regole, ciascuna con una condizione e una decisione, e il pacchetto riceve la decisione della **prima** regola che lo descrive. L’ordine conta: una regola che consente un servizio è inutile se ne segue una più generale che lo vieta, e viceversa. L’ultima regola stabilisce che cosa accade a tutto il resto, e la scelta prudente è il **divieto in mancanza di permesso**, che applica il principio delle impostazioni predefinite sicure della lezione su Saltzer e Schroeder: un servizio dimenticato resta chiuso, invece di restare aperto.

La direzione conta quanto l’ordine. Il filtro d’**ingresso** tiene fuori il traffico ostile, quello d’**uscita** impedisce che dall’interno escano pacchetti con un mittente falso o dati riservati. La RFC 2827 chiede ai fornitori di accettare dai clienti soltanto pacchetti con indirizzi del loro blocco; Anderson osserva che, da quando la maggior parte dei fornitori lo fa, chi organizza attacchi per riflessione deve affittare server nei centri di calcolo invece di usare macchine compromesse nelle case.

Anderson descrive infine due architetture opposte. In una un filtro separa Internet da una **zona demilitarizzata**, con i server esposti, e la rete interna sta dietro un secondo filtro. Nell’altra le reti sono più numerose e più piccole, separate fra loro: in un’università gli studenti e l’amministrazione non hanno ragione di stare sulla stessa rete. Il modello BeyondCorp promosso da Google porta l’idea al limite, ponendo i proxy davanti alle applicazioni perché la rete interna non debba essere considerata fidata.

## Le reti private virtuali {#reti}

Una **rete privata virtuale** collega sedi o persone lontane attraverso Internet, cifrando e autenticando il traffico. La famiglia di protocolli IPsec definisce un’**associazione di sicurezza**, l’insieme di chiavi, algoritmi e parametri con cui si protegge un flusso di pacchetti, e un protocollo per negoziarla, IKE. Anderson annota che dalle rivelazioni di Edward Snowden si ricava che le impostazioni predefinite di IKE, con Diffie e Hellman a 1024 bit, non sono sicure: è il caso di Logjam della lezione sul logaritmo discreto.

Un pacchetto autentico può essere registrato da chi osserva la rete e spedito di nuovo. Per questo ogni pacchetto ESP porta un **numero di sequenza** autenticato, e il destinatario mantiene una **finestra** degli ultimi numeri accettati: rifiuta i duplicati e i numeri più vecchi del bordo sinistro. La RFC 4303 impone una finestra di almeno 32 pacchetti e indica 64 come valore predefinito, e precisa che la finestra si aggiorna soltanto dopo la verifica dell’integrità, perché un pacchetto falso non possa spostarla. La finestra ha però un costo: un pacchetto onesto che la rete ritarda oltre il bordo viene rifiutato come se fosse una ripetizione.

**Proposizione 1.** Si spedisca un pacchetto per intervallo, e ciascuno subisca un ritardo esponenziale indipendente di media $d$ intervalli. In un flusso lungo, con una finestra di $W$ pacchetti, un pacchetto onesto viene rifiutato con probabilità
$$1 - \int_0^\infty \frac{1}{d}\, e^{-x/d} \prod_{W \le k < x} e^{-(x-k)/d}\, dx.$$

*Dimostrazione.* Il destinatario rifiuta il pacchetto $i$ se, quando arriva, ne è già arrivato uno con numero almeno $i + W$: senza duplicati, è l’unico motivo di rifiuto. Sia $x$ il ritardo del pacchetto $i$. Il pacchetto $i + k$ parte $k$ intervalli dopo e arriva prima di $i$ se il suo ritardo è minore di $x - k$, il che è possibile soltanto per $k < x$ e accade con probabilità $1 - e^{-(x-k)/d}$. I ritardi sono indipendenti: la probabilità che nessun pacchetto con $k \ge W$ arrivi prima, dato $x$, è il prodotto dei termini $e^{-(x-k)/d}$ per $W \le k < x$, e vale uno se $x \le W$. Integrando sulla densità di $x$ si ottiene la probabilità di accettazione, e il suo complemento è quella di rifiuto.

∎

```esperimento nome=finestra
La frazione di pacchetti onesti rifiutati dalla finestra contro le ripetizioni, al crescere del ritardo medio con cui la rete li disordina.
```

La curva dipende quasi soltanto dal rapporto fra la finestra e il ritardo medio: raddoppiare la finestra equivale a dimezzare il disordine. La difesa dalle ripetizioni e la tolleranza al disordine si scambiano, e la scelta di 64 come valore predefinito ne fissa un punto.

## Domanda: La regola in fondo {#regola}

Un filtro ha, in quest’ordine, le regole «consenti TCP verso la porta 443 del server web», «vieta tutto da 198.51.100.0/24», «consenti tutto». Un amministratore voleva bloccare la rete 198.51.100.0/24 per intero. Il lettore spieghi che cosa accade ai pacchetti di quella rete diretti alla porta 443, che cosa comporta l’ultima regola, e come riscriverebbe l’elenco.

```risposta
**La porta 443.** Con la semantica della prima corrispondenza, un pacchetto da 198.51.100.7 diretto alla porta 443 del server soddisfa già la prima regola e viene consentito; il divieto della seconda non lo raggiunge mai. L’amministratore ha scritto il blocco dopo l’eccezione, che quindi lo precede.

**L’ultima regola.** «Consenti tutto» lascia passare ogni pacchetto che le prime due regole non descrivono: ogni servizio aperto su qualunque macchina interna è raggiungibile da tutto il resto di Internet, contro il principio delle impostazioni predefinite sicure.

**Come riscriverlo.** Prima il divieto per 198.51.100.0/24, poi il permesso verso la porta 443 del server web, infine «vieta tutto»: i servizi da esporre si aggiungono uno per uno, sopra l’ultima regola.
```

## Problema: Raddoppiare la finestra {#raddoppiare}

Con il modello della Proposizione 1, i valori calcolati dall’esperimento sono: con un ritardo medio di 16 intervalli la finestra di 32 rifiuta il 10,3% dei pacchetti onesti e quella di 64 l’1,4%; con 8 intervalli, rispettivamente l’1,28% e lo 0,024%; una perdita dell’1% si raggiunge con un ritardo medio di 7,55 intervalli per la finestra di 32 e di 14,8 per quella di 64. Che cosa mostrano questi numeri sulla scelta del valore predefinito, e quanto costa in memoria una finestra di 64?

```svolgimento
**Il rapporto.** Il ritardo che produce l’1% di perdite raddoppia, da 7,55 a 14,8, quando la finestra raddoppia: la perdita dipende quasi soltanto dal rapporto fra finestra e ritardo, come i valori a 16 e a 32 intervalli confermano.

**Il valore predefinito.** A ritardo fisso, raddoppiare la finestra riduce le perdite molto più che della metà: di circa sette volte a 16 intervalli, di oltre cinquanta volte a 8. Il guadagno è grande dove la rete disordina poco rispetto alla finestra, e giustifica la preferenza della RFC 4303 per 64.

**La memoria.** La finestra si conserva come il numero più alto accettato e una maschera di 64 bit, uno per pacchetto: otto byte di maschera per associazione di sicurezza. Il costo che conta è un altro, perché una finestra più ampia accetta pacchetti più vecchi, e lascia a chi può trattenere il traffico un margine maggiore per consegnare in ritardo un pacchetto autentico, sempre una volta sola.
```
