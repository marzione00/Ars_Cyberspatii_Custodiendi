---
titolo: Sessioni e richieste falsificate
obiettivo: Descrivere la sessione come gettone al portatore e le protezioni del cookie che la porta, costruire la richiesta falsificata e le sue difese, dimostrare quanto la lunghezza di una risposta compressa riveli del gettone che dovrebbe proteggerla, e perché il riempimento casuale rallenta l’attacco mentre il segreto mascherato lo chiude.
simbolo: varco
fonti: R. Anderson, Security Engineering, 3rd ed., 2020, §6.2.10.2 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., Table 11.1 | OWASP, Session Management Cheat Sheet | Chromium, SameSite Updates, 2020 | J. Kelsey, Compression and Information Leakage of Plaintext, FSE, 2002 | Y. Gluck, N. Harris, A. Prado, BREACH: Reviving the CRIME Attack, Black Hat USA, 2013 | CERT/CC, Vulnerability Note VU#987798, BREACH, 2013
---
Il protocollo HTTP non ricorda nulla da una richiesta all’altra. Perché un utente che si è autenticato resti tale nelle richieste successive, il server gli consegna un identificativo di **sessione**, che il browser conserva in un cookie e restituisce a ogni richiesta verso quel sito. Chi presenta l’identificativo è, per il server, l’utente: la sessione è un gettone al portatore, e la sua sicurezza sta tutta nelle condizioni in cui il gettone nasce, viaggia e muore.

## La sessione {#sessione}

Il gettone deve anzitutto essere imprevedibile. La guida dell’OWASP sulla gestione delle sessioni chiede almeno 64 bit di entropia e ne dà la misura: con diecimila tentativi al secondo e centomila sessioni valide nello stesso momento, un attaccante impiegherebbe in media circa 585 anni a trovarne una. Deve viaggiare soltanto sotto TLS, e l’attributo Secure del cookie lo ordina al browser; non deve essere leggibile dagli script della pagina, e l’attributo HttpOnly lo sottrae a `document.cookie`, così che un programma iniettato nella pagina non possa copiarlo. Deve infine cambiare quando cambiano i privilegi, e prima di tutto all’accesso. Altrimenti diventa possibile la **fissazione della sessione**: l’attaccante ottiene dal server un identificativo, lo fa adottare al browser della vittima, attende che questa si autentichi e si ritrova in una sessione autenticata, perché il server ha conservato il gettone che lui conosceva. Rigenerare l’identificativo all’accesso, distruggendo il vecchio, chiude questa via.

## La richiesta falsificata {#falsificata}

Il browser aggiunge i cookie di un sito a ogni richiesta diretta a quel sito, qualunque pagina l’abbia provocata. Anderson ne dà l’esempio essenziale: una pagina ostile contiene un collegamento, o un modulo, verso l’indirizzo con cui la banca esegue i bonifici, con l’importo e il beneficiario già scritti; se l’utente lo attiva mentre ha una sessione aperta con la banca, la richiesta parte con il cookie valido e il server non ha modo di distinguerla da una voluta. È la **richiesta falsificata da un altro sito**, e la politica della stessa origine non la impedisce, perché vieta di leggere le risposte e lascia libero l’invio delle richieste. Nell’elenco del 2022 dei venticinque errori più pericolosi del software, riportato da Stallings e Brown, occupa il nono posto.

Le difese sono tre. La prima è un **gettone segreto** nei moduli, legato alla sessione: Anderson lo descrive come un codice di autenticazione invisibile calcolato sul cookie di sessione, e il server rifiuta ogni richiesta che non lo porti. La pagina ostile non può conoscerlo, e qui i due confini della lezione precedente lavorano insieme: il cookie, che segue il confine largo, viaggia da solo, mentre il gettone, scritto nel documento, è custodito dal confine stretto dell’origine. La seconda è il controllo delle intestazioni Origin e Referer, che dicono da quale pagina la richiesta proviene. La terza è l’attributo **SameSite** del cookie: con il valore Strict il browser non lo invia con le richieste provocate da altri siti, con Lax lo invia soltanto nelle navigazioni di primo livello con metodi sicuri, come seguire un collegamento. Chrome cominciò a trattare come Lax i cookie privi dell’attributo con la versione 80, nel febbraio 2020; sospese la diffusione in aprile, durante la pandemia, e la riprese a luglio con la versione 84. L’OWASP considera l’attributo una difesa in profondità, che il gettone resta necessario a completare.

## La lunghezza delle risposte {#lunghezza}

Il gettone contro le richieste falsificate è un segreto che il server ripete in ogni pagina, e nel 2013 divenne a sua volta un bersaglio. La compressione riduce una risposta sostituendo le ripetizioni con rimandi a ciò che è già comparso; la cifratura di TLS nasconde il contenuto della risposta compressa e ne lascia vedere la lunghezza. John Kelsey aveva descritto in generale nel 2002 come la lunghezza di un testo compresso riveli il testo; Thai Duong e Juliano Rizzo ne trassero un attacco concreto, CRIME, presentato a ekoparty nel 2012 contro la compressione di TLS, che fu disattivata. Nell’agosto 2013, alla conferenza Black Hat, Yoel Gluck, Neal Harris e Angelo Prado presentarono **BREACH**, che colpisce la compressione delle risposte HTTP, rimasta in uso. Gli ingredienti sono tre: la compressione a livello HTTP, una risposta che riporti un dato scelto dall’utente, un segreto nella stessa risposta. All’attaccante serve vedere il traffico cifrato della vittima e indurre il suo browser a inviare richieste, per esempio con una cornice invisibile in una pagina che controlla: è la stessa capacità della richiesta falsificata. Se la risposta riporta `canary=` seguito da un carattere scelto dall’attaccante, e il segreto comincia con quel carattere, la ripetizione si allunga e la risposta compressa si accorcia. Contro Outlook Web Access gli autori ricavarono l’intero gettone in circa il 95% dei tentativi, spesso in meno di trenta secondi.

Il meccanismo si lascia ridurre a un modello. Il carattere successivo del segreto è uno di $m = 16$ caratteri esadecimali; la risposta che riporta il carattere giusto è più corta di un byte di quelle che riportano un carattere sbagliato; il server aggiunge a ogni risposta un riempimento uniforme da $0$ a $r$ byte, estratto ogni volta. L’attaccante invia $n$ richieste per ogni carattere e sceglie quello con la lunghezza totale minima, tirando a sorte tra i pari. Sia $D_n$ la distribuzione della somma di $n$ riempimenti e, per ogni valore $t$, siano $a_t = D_n(t - n)$ e $b_t = \Pr(S > t - n)$, con $S$ distribuita come $D_n$.

**Proposizione 1.** L’attaccante sceglie il carattere giusto con probabilità
$$P = \sum_t D_n(t) \sum_{k=0}^{m-1} \mathrm{C}(m-1, k)\, \frac{a_t^k\, b_t^{m-1-k}}{k+1},$$
che vale $1$ senza riempimento e tende a $1$ al crescere di $n$ per ogni $r$. Se il server maschera il segreto con un blocco casuale nuovo a ogni risposta, la probabilità è $1/m$ per ogni $n$.

*Dimostrazione.* Il totale del carattere giusto è la somma $S_0$ dei suoi riempimenti; quello di ogni carattere sbagliato è $n + S_i$, con gli $S_i$ indipendenti e distribuiti come $S_0$. Fissato $S_0 = t$, ciascuno degli $m - 1$ totali sbagliati vale $t$ con probabilità $a_t$ e supera $t$ con probabilità $b_t$. Se $k$ di essi valgono $t$ e gli altri lo superano, il carattere giusto è tra i $k + 1$ minimi e viene scelto con probabilità $1/(k+1)$; se anche uno solo è minore, viene perso. Sommando sui $k$ con i coefficienti binomiali, e poi sui valori $t$, si ottiene $P$. Senza riempimento $S_0 = 0$ e ogni totale sbagliato vale $n$, dunque $P = 1$. Al crescere di $n$, per la legge dei grandi numeri, la media dei riempimenti di ogni carattere si avvicina a $r/2$, e il carattere giusto, più corto in media di un byte, finisce sotto tutti gli altri con probabilità che tende a $1$. Con il segreto mascherato, la parte della risposta con cui il carattere riflesso può coincidere è casuale e nuova a ogni risposta, e coincide con ciascun carattere con la stessa probabilità $1/m$, qualunque sia il segreto: gli $m$ totali hanno la stessa distribuzione e non dipendono dal segreto, e per simmetria il carattere scelto è quello giusto con probabilità $1/m$.

∎

```esperimento nome=compressione
La frequenza con cui l’attaccante indovina un carattere del segreto, al crescere delle richieste per ciascun carattere possibile. Con il segreto mascherato la curva resta a un sedicesimo.
```

## Il riempimento e la maschera {#difese}

Il riempimento casuale è la prima difesa che gli autori propongono, e ne indicano anche il limite: l’attaccante ripete le richieste e fa la media delle lunghezze, e l’errore standard decresce come l’inverso della radice del numero di richieste, così che l’attacco rallenta senza diventare impossibile. La Proposizione 1 ne dà il prezzo. Un riempimento da $0$ a $r$ byte ha varianza $((r+1)^2 - 1)/12$, e il numero di richieste che serve per una data accuratezza cresce, con buona approssimazione, in proporzione a questa varianza: raddoppiare il riempimento moltiplica per quattro il costo dell’attacco e lo lascia possibile. La difesa che chiude il canale è la **maschera**, che gli autori attribuiscono a Tom Berson: a ogni risposta il server genera un blocco casuale $P$ e scrive, al posto del segreto $S$, la concatenazione di $P$ e di $P \oplus S$, dalla quale ricava $S$ quando la riceve indietro. Il segreto raddoppia di lunghezza e diventa incomprimibile, e il carattere riflesso dall’attaccante non trova più nulla di stabile con cui coincidere. Le altre difese indicate sono separare i segreti dai dati dell’utente, disattivare la compressione, limitare e sorvegliare la frequenza delle richieste. È ancora il canale di Lampson: il riempimento aggiunge rumore e si paga con un rallentamento, la maschera toglie la dipendenza dal segreto e lo chiude.

## Domanda: Due attributi {#attributi}

Un’applicazione marca il suo cookie di sessione con gli attributi Secure e HttpOnly e conclude di essere protetta dalle richieste falsificate. Spiega che cosa protegge ciascun attributo e se la conclusione è giusta.

```risposta
**Secure.** Il browser invia il cookie soltanto su connessioni cifrate: l’identificativo non passa in chiaro, e chi osserva la rete non può copiarlo.

**HttpOnly.** Gli script della pagina non possono leggere il cookie: un programma iniettato nella pagina non può copiarlo e inviarlo altrove.

**La conclusione.** È sbagliata. Entrambi gli attributi proteggono il cookie dalla lettura, e la richiesta falsificata non ha bisogno di leggerlo: il browser lo aggiunge da sé alla richiesta che la pagina ostile provoca. Servono un gettone legato alla sessione nei moduli, il controllo dell’intestazione Origin o l’attributo SameSite, e la guida dell’OWASP raccomanda di non affidarsi al solo SameSite.
```

## Problema: Il prezzo del riempimento {#prezzo}

Il segreto è lungo 32 caratteri esadecimali e il server aggiunge a ogni risposta un riempimento da 0 a 7 byte. Con la Proposizione 1, calcola la probabilità di indovinare un carattere con una richiesta per ciascun carattere possibile e con venti; il numero minimo di richieste per carattere possibile che dà almeno $0{,}99$, il numero totale di richieste per l’intero segreto e la probabilità di ricavarlo tutto. Confronta con un server senza riempimento e con uno che arriva a 15 byte.

```svolgimento
**Una e venti richieste.** Con una richiesta la probabilità è circa $0{,}188$, appena sotto $3/16$; con venti è circa $0{,}579$.

**Almeno 0.99.** La probabilità supera $0{,}99$ per la prima volta con $104$ richieste per carattere possibile, dove vale circa $0{,}9904$. Per il segreto intero servono $32 \cdot 16 \cdot 104 = 53248$ richieste, e la probabilità di indovinare tutti i caratteri è circa $0{,}9904^{32} \approx 0{,}73$.

**I confronti.** Senza riempimento basta una richiesta per carattere possibile, $32 \cdot 16 = 512$ in tutto, dello stesso ordine delle circa mille che la nota del CERT stima per un gettone di 32 caratteri esadecimali. Con un riempimento fino a 15 byte servono $419$ richieste per carattere possibile, circa quattro volte di più, come prevede il rapporto delle varianze $255/63 \approx 4{,}05$: il riempimento moltiplica il costo, e l’attacco resta possibile.
```
