---
titolo: La negazione del servizio
obiettivo: Capire come un attacco esaurisce una risorsa di cui gli utenti onesti hanno bisogno, dimostrare con la formula di Erlang quanti clienti onesti respinge un’inondazione di SYN e perché i SYN cookie la neutralizzano, e misurare il peso della riflessione e dell’amplificazione.
simbolo: varco
fonti: CERT/CC, Advisory CA-1996-21, TCP SYN Flooding and IP Spoofing Attacks, 1996 | W. Eddy, RFC 4987, TCP SYN Flooding Attacks and Common Mitigations, 2007 | A. K. Erlang, Solution of some Problems in the Theory of Probabilities of Significance in Automatic Telephone Exchanges, Elektroteknikeren 13, 1917 | C. Rossow, Amplification Hell: Revisiting Network Protocols for DDoS Abuse, NDSS, 2014 | CISA, Alert TA14-017A, UDP-Based Amplification Attacks, 2014, revised 2018 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.2.2–21.2.5
---
Un ristorante con venti tavoli accetta prenotazioni per telefono e tiene ogni tavolo prenotato per mezz’ora. Un burlone telefona venti volte con nomi inventati e non si presenta mai: per mezz’ora il ristorante è insieme pieno e vuoto, e chi arriva davvero trova tutti i tavoli occupati da nessuno. Il burlone ha speso venti telefonate, il ristorante ha perso mezz’ora di incassi. La sproporzione fra il costo dell’uno e il danno dell’altro è il cuore degli attacchi alla disponibilità, e la sua forma matematica fu trovata nelle centrali telefoniche più di un secolo fa.

La disponibilità, la terza delle proprietà della prima lezione, si attacca senza leggere né cambiare nulla: basta consumare ciò di cui gli altri hanno bisogno. Anderson ne ricava una regola di progetto che attraversa tutta la lezione: in un protocollo che chiunque può avviare, l’utente ostile non deve poter costringere quello onesto a lavorare per lui.

## L’inondazione di SYN {#syn}

Una connessione TCP comincia con tre messaggi: il cliente invia un SYN con un proprio numero, il server risponde con un SYN-ACK che conferma il numero e ne propone un altro, il cliente conferma a sua volta. Fra il secondo e il terzo messaggio il server conserva lo stato della connessione **aperta a metà** in una coda di posti limitata, fino alla conferma o alla scadenza di un tempo d’attesa. Chi invia molti SYN, con mittenti falsi, e non conferma mai, riempie la coda; i clienti onesti trovano tutti i posti occupati. Anderson ricorda che nel 1996 un attacco di questo tipo tenne fuori servizio per alcuni giorni Panix, un fornitore di New York, e il CERT pubblicò in settembre un avviso dedicato.

Il calcolo di quanti clienti vengono respinti è un problema di centrali telefoniche, risolto da Agner Krarup Erlang nel 1917. Supponiamo che i SYN falsi arrivino a caso, in media $A$ per ogni tempo d’attesa, e che ciascuno occupi un posto per un tempo d’attesa; la coda ha $B$ posti, e i SYN che la trovano piena vanno perduti.

**Proposizione 1.** Con arrivi di Poisson e durate esponenziali di media uno, la probabilità che un cliente onesto trovi la coda piena è
$$E(B, A) = \frac{A^B / B!}{\sum_{k=0}^{B} A^k / k!}.$$

*Dimostrazione.* Il numero $k$ di posti occupati è una catena di Markov a tempo continuo: passa da $k$ a $k+1$ con intensità $A$, per $k < B$, e da $k$ a $k-1$ con intensità $k$, perché ciascuno dei $k$ posti si libera con intensità uno. Per una catena di nascita e morte la distribuzione stazionaria soddisfa l’equilibrio fra stati vicini, $\pi_k A = \pi_{k+1}(k+1)$, da cui $\pi_k = \pi_0 A^k / k!$; normalizzando si ottiene $\pi_B = E(B, A)$. I clienti onesti arrivano anch’essi secondo un processo di Poisson, indipendente dallo stato, e per questa ragione vedono la coda nella sua distribuzione stazionaria: la probabilità che la trovino piena è $\pi_B$.

∎

La formula vale anche quando ogni posto resta occupato esattamente per il tempo d’attesa, come nel server reale e nell’esperimento: la probabilità di blocco dipende dalle durate soltanto attraverso la loro media, una proprietà dimostrata da Boris Sevast’janov nel 1957.

```esperimento nome=inondazione
La frazione di clienti onesti respinti al crescere del carico dell’attacco, misurato in SYN falsi per posto e per tempo d’attesa. Con i SYN cookie il server non conserva nulla, e nessuno viene respinto.
```

Il rimedio fu il **SYN cookie**, proposto da Daniel Bernstein nel 1996 e descritto nella RFC 4987: invece di conservare lo stato, il server lo codifica nel numero che invia, con una funzione crittografica di una chiave segreta, e lo ricostruisce dalla conferma del cliente. Una conferma che non arriva non costa nulla. È la regola di Anderson applicata alla lettera: il server non lavora più per chi non completa la connessione.

## Riflessione e amplificazione {#riflessione}

Chi falsifica il mittente può anche far rispondere altri al suo posto. Nella **riflessione** l’avversario invia richieste con l’indirizzo della vittima come mittente a molti server, che rispondono alla vittima; nell’**amplificazione** le risposte sono molto più grandi delle richieste. Anche la stretta di mano di TCP si presta: Anderson nota che, per robustezza, i sistemi rispondono a un SYN con fino a cinque risposte, e chi falsifica il mittente ne ricava un piccolo effetto di amplificazione verso la vittima. Christian Rossow misurò nel 2014 il fattore di amplificazione come rapporto fra i byte della risposta e quelli della richiesta: l’avviso TA14-017A riporta da 28 a 54 per il DNS e 556,9 per NTP, e nel febbraio 2018 vi fu aggiunto memcached, con fattori fino a 51 000. Il rimedio strutturale è il filtro d’ingresso della lezione precedente: Anderson osserva che, da quando i fornitori domestici scartano i pacchetti con mittente falso, gli attacchi per amplificazione partono da server affittati nei centri di calcolo, e che contro i servizi che li vendono la contromisura più efficace è stata l’azione della polizia.

Resta la forza bruta. Dal 2016 le reti di dispositivi compromessi più usate sono fatte di telecamere e altri oggetti collegati, con password predefinite note e spesso impossibili da aggiornare: la rete Mirai, comparsa quell’anno, ha avuto oltre mille varianti, e nell’ottobre 2016 un suo attacco al servizio DNS di Dyn rese irraggiungibile Twitter sulla costa orientale degli Stati Uniti per cinque ore.

## Domanda: Il lavoro dell’onesto {#lavoro}

Il lettore spieghi perché la coda delle connessioni aperte a metà viola la regola di Anderson, perché aumentare il numero dei posti non risolve il problema secondo la Proposizione 1, e in che modo i SYN cookie la rispettano.

```risposta
**La violazione.** Il server spende memoria per ogni SYN ricevuto, prima di sapere se il cliente esiste e completerà la connessione: un pacchetto da pochi byte, con un mittente qualsiasi, costringe il server a riservare un posto per un intero tempo d’attesa. Il lavoro ricade sull’onesto e il costo dell’avversario resta minimo.

**Più posti.** La formula di Erlang dipende dal rapporto fra carico e posti: raddoppiando i posti l’avversario raddoppia il ritmo dei SYN e ottiene lo stesso blocco. Quando il carico supera i posti, il blocco tende a $1 - B/A$, e l’avversario lo controlla scegliendo $A$; i posti aggiuntivi alzano soltanto il prezzo, in pacchetti al secondo.

**I SYN cookie.** Il server codifica lo stato nel proprio numero iniziale e non conserva nulla finché il cliente non conferma con un numero che soltanto chi ha ricevuto il SYN-ACK può conoscere. Il costo di un SYN falso si riduce a una risposta, e la coda non si riempie.
```

## Problema: La formula di Erlang {#posti}

Un server conserva le connessioni aperte a metà in 1024 posti, ciascuno per un tempo d’attesa di 30 secondi. Il lettore calcoli, con la formula di Erlang, la frazione di clienti onesti respinti quando i SYN falsi sono in media 1024 per tempo d’attesa; quanti SYN al secondo bastano per respingerne l’1% e quanti per respingerne la metà.

```svolgimento
**Carico pari ai posti.** Con $A = B = 1024$ la formula dà $E(1024, 1024) \approx 0{,}0245$: circa un cliente su quaranta viene respinto, benché in media i SYN falsi bastino appena a occupare tutti i posti.

**L’1%.** Il blocco raggiunge $0{,}01$ per $A \approx 995$, cioè per circa $995/30 \approx 33$ SYN falsi al secondo.

**La metà.** Il blocco raggiunge $0{,}5$ per $A \approx 2046$, cioè per circa $68$ SYN al secondo, poco più del doppio dei posti per tempo d’attesa, come prevede l’approssimazione $1 - B/A$. Qualche decina di pacchetti al secondo, che un solo collegamento domestico può spedire, bastano a negare il servizio a metà dei clienti; con i SYN cookie lo stesso traffico non ne respinge nessuno.
```
