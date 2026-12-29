---
titolo: Certificati
obiettivo: Seguire come un’autorità decide a chi rilasciare un certificato, vedere come il dirottamento delle rotte inganna la convalida del dominio, dimostrare quanto la conferma da più prospettive riduce la probabilità di un certificato falso, e valutare revoca e durata dei certificati.
simbolo: lucchetto
fonti: R. Barnes, J. Hoffman-Andrews, D. McCarney, J. Kasten, RFC 8555, Automatic Certificate Management Environment (ACME), 2019 | H. Birge-Lee, Y. Sun, A. Edmundson, J. Rexford, P. Mittal, Bamboozling Certificate Authorities with BGP, USENIX Security Symposium, 2018 | H. Birge-Lee, L. Wang, D. McCarney, R. Shoemaker, J. Rexford, P. Mittal, Experiences Deploying Multi-Vantage-Point Domain Validation at Let’s Encrypt, USENIX Security Symposium, 2021 | CA/Browser Forum, Ballot SC-067v3, Require domain validation and CAA checks to be performed from multiple Network Perspectives, 2024 | CA/Browser Forum, Ballot SC-081v3, Introduce Schedule of Reducing Validity and Data Reuse Periods, 2025 | Let’s Encrypt, Ending OCSP Support in 2025, 2024
---
Un ufficio che rilascia attestati di residenza segue una procedura economica: spedisce una lettera con un codice all’indirizzo dichiarato, e riconosce come residente chi gli rimanda il codice. La procedura prova soltanto che il richiedente riceve la posta di quell’indirizzo. Basta che qualcuno convinca l’ufficio postale del quartiere a consegnargli la posta di un altro, e l’attestato va a lui. L’ufficio scoprirebbe l’inganno spedendo lo stesso codice da più uffici postali lontani fra loro, perché è difficile corrompere i portalettere di mezzo paese. Le autorità di certificazione del web seguono proprio questa procedura, e il rimedio che hanno adottato è quello delle spedizioni multiple.

La lezione sulla fiducia dei Fondamenti chiedeva quali autorità di certificazione meritino fiducia. Questa ne guarda il lavoro quotidiano: come un’autorità decide che chi chiede un certificato per un nome controlla davvero quel nome, e che cosa accade quando la decisione si rivela sbagliata. La risposta porta di nuovo alla rete, perché la verifica passa per le stesse rotte e gli stessi nomi della lezione sull’instradamento.

## La convalida del dominio {#convalida}

Per i certificati più comuni l’autorità non verifica l’identità di una persona o di un’azienda: verifica il controllo del dominio. Il protocollo ACME, descritto nella RFC 8555 del 2019 e usato da Let’s Encrypt, automatizza la prova: l’autorità consegna al richiedente un valore casuale, il richiedente lo pubblica in un file del sito o in un record del DNS, e l’autorità lo legge. Se il valore c’è, il richiedente controlla il dominio, e riceve il certificato.

La lettura avviene attraverso Internet. Nel 2018 Henry Birge-Lee e i suoi colleghi dimostrarono, in modo controllato, che un sistema autonomo che dirotta con BGP il traffico diretto al server della vittima riceve al suo posto la richiesta dell’autorità, risponde con il valore giusto e ottiene il certificato. Ottennero certificati falsi da tutte e cinque le autorità principali di allora, Let’s Encrypt, GoDaddy, Comodo, Symantec e GlobalSign; i loro risultati furono tra le ragioni per cui Let’s Encrypt cominciò a convalidare da più punti della rete.

## Più prospettive {#prospettive}

Un dirottamento con un annuncio della stessa specificità di quello legittimo raggiunge soltanto una parte di Internet, quella più vicina all’avversario. Se l’autorità legge il valore da più **prospettive**, lontane fra loro, una parte di esse vede il server onesto e l’inganno si scopre. Nel 2021 Birge-Lee e i suoi colleghi, descrivendone la messa in opera presso Let’s Encrypt, riferirono che la convalida da più punti sventa la grande maggioranza degli attacchi BGP. Il CA/Browser Forum ne ha fatto una regola con il ballottaggio SC-067: dal 15 settembre 2025 ogni autorità deve confermare la convalida da almeno due prospettive remote, distanti almeno 500 km, tre dal marzo 2026, quattro dal giugno 2026 e cinque dal 15 dicembre 2026, e dal 2026 in almeno due regioni di registri diversi. La tabella del quorum ammette un disaccordo con due-cinque prospettive remote, due da sei in su.

Supponiamo che il dirottamento raggiunga ciascuna prospettiva con probabilità $h$, in modo indipendente, e che l’autorità rilasci il certificato all’avversario se la prospettiva principale è dirottata e al più $f$ delle $n$ prospettive remote vedono il server onesto.

**Proposizione 1.** La probabilità che l’avversario ottenga il certificato è $h$ con una sola prospettiva, e con la conferma remota
$$P = h \sum_{j=n-f}^{n} \mathrm{C}(n, j)\, h^j (1-h)^{n-j} \le \mathrm{C}(n, f)\, h^{\,n-f+1},$$
dove $\mathrm{C}(n, j)$ è il numero dei modi di scegliere $j$ elementi fra $n$.

*Dimostrazione.* Il numero di prospettive remote dirottate è binomiale di parametri $n$ e $h$, indipendente dalla principale; l’avversario vince se la principale è dirottata, con probabilità $h$, e se le remote dirottate sono almeno $n - f$, e la formula è il prodotto delle due probabilità. Per il limite, l’evento «almeno $n - f$ remote dirottate» è contenuto nell’unione degli eventi «tutte le prospettive di un insieme fissato di $n - f$ remote sono dirottate», che sono $\mathrm{C}(n, n-f) = \mathrm{C}(n, f)$ e hanno probabilità $h^{n-f}$ ciascuno.

∎

```esperimento nome=prospettive
La probabilità che l’avversario ottenga il certificato al crescere della parte di Internet raggiunta dal dirottamento, con una prospettiva o con la conferma remota.
```

L’ipotesi d’indipendenza è la parte debole del modello: due prospettive nella stessa rete vedono di solito la stessa rotta. La distanza minima e le regioni diverse richieste dal ballottaggio servono proprio a renderle meno correlate.

## Dopo l’emissione {#dopo}

Un certificato rilasciato per errore, o la cui chiave è stata rubata, resta valido fino alla scadenza, a meno che venga **revocato**. Le autorità pubblicano le revoche in liste, le CRL, o rispondono a domande puntuali con il protocollo OCSP. Quest’ultimo rivela all’autorità quali siti ciascun utente visita, e Let’s Encrypt lo ha abbandonato per questa ragione: dal 7 maggio 2025 i suoi certificati non contengono più l’indirizzo OCSP, e il 6 agosto 2025 il servizio è stato spento, lasciando soltanto le liste.

L’altra strada riduce il tempo in cui un certificato sbagliato può nuocere. Con il ballottaggio SC-081 dell’aprile 2025 il Forum ha fissato una durata massima di 200 giorni per i certificati rilasciati dal 15 marzo 2026, di 100 dal 15 marzo 2027 e di 47 dal 15 marzo 2029; il periodo in cui una convalida del dominio può essere riutilizzata scende a 200, 100 e infine 10 giorni. Un certificato che scade presto si revoca meno spesso, e una convalida che si può riutilizzare per meno tempo impedisce prima a chi ha perso il controllo di un dominio di ottenere ancora certificati per esso.

## Domanda: Il disaccordo ammesso {#disaccordo}

La tabella del quorum ammette che una prospettiva remota su cinque non confermi la convalida. Il lettore spieghi perché la regola ammette un disaccordo, che cosa concede all’avversario secondo la Proposizione 1, e perché con sei prospettive e due disaccordi ammessi la probabilità può essere maggiore che con cinque e uno.

```risposta
**Perché ammetterlo.** Una prospettiva può fallire per ragioni innocue: un guasto, un ritardo, una rete che filtra il traffico dell’autorità. Pretendere l’accordo di tutte renderebbe la convalida fragile, e un sito onesto non riceverebbe il certificato per un problema di una sola via. Il disaccordo ammesso compra disponibilità.

**Che cosa concede.** Con $f = 1$ l’avversario deve dirottare la principale e almeno $n - 1$ remote invece di tutte: per la Proposizione 1 la probabilità passa da $h^{n+1}$ a $h^{n+1} + n h^n (1-h)$, cioè cresce di un fattore circa $n(1-h)/h$ quando $h$ è piccolo.

**Sei contro cinque.** Con sei prospettive e due disaccordi l’avversario deve dirottarne quattro remote, con cinque e uno ne deve dirottare quattro: la soglia è la stessa, ma con sei prospettive ci sono più modi di sceglierle. Con $h = 0{,}3$ la probabilità sale da circa $0{,}0092$ a circa $0{,}021$.
```

## Problema: Un dirottamento parziale {#parziale}

Un avversario dirotta una rotta che raggiunge il 30% delle prospettive, in modo indipendente. Il lettore calcoli la probabilità che ottenga un certificato da un’autorità con una sola prospettiva, con due prospettive remote e un disaccordo ammesso, e con cinque e un disaccordo, e confronti l’ultimo valore con il limite della Proposizione 1; calcoli infine la probabilità con cinque prospettive se il dirottamento raggiunge metà della rete.

```svolgimento
**Una prospettiva.** La probabilità è $h = 0{,}3$.

**Due remote, un disaccordo.** Serve almeno una remota dirottata: $0{,}3 \cdot (1 - 0{,}7^2) = 0{,}3 \cdot 0{,}51 = 0{,}153$, la metà del caso precedente.

**Cinque remote, un disaccordo.** Servono almeno quattro remote dirottate: $0{,}3 \cdot (0{,}3^5 + 5 \cdot 0{,}3^4 \cdot 0{,}7) = 0{,}3 \cdot 0{,}0308 \approx 0{,}0092$. Il limite $\mathrm{C}(5, 1) \cdot 0{,}3^5 \approx 0{,}0122$ è prudente, ma dello stesso ordine.

**Metà della rete.** Con $h = 0{,}5$ la probabilità è $0{,}5 \cdot (0{,}5^5 + 5 \cdot 0{,}5^5) = 0{,}5 \cdot 6/32 \approx 0{,}094$: la conferma remota protegge bene dai dirottamenti locali, molto meno da quelli che raggiungono gran parte di Internet.
```
