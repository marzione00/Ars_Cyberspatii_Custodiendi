---
titolo: Autenticazione dei messaggi
obiettivo: Definire la falsificazione per mezzo di un gioco, dimostrare che un codice usato una volta resiste anche a un avversario dal calcolo illimitato e misurarlo, seguire le costruzioni dai cifrari a blocchi e dalle funzioni di impronta con i loro errori, e capire in quale ordine cifrare e autenticare.
simbolo: recinto
fonti: E. N. Gilbert, F. J. MacWilliams, N. J. A. Sloane, Codes Which Detect Deception, Bell System Technical Journal 53 (3), 1974 | M. N. Wegman, J. L. Carter, New Hash Functions and Their Use in Authentication and Set Equality, Journal of Computer and System Sciences 22 (3), 1981 | M. Bellare, J. Kilian, P. Rogaway, The Security of the Cipher Block Chaining Message Authentication Code, CRYPTO, 1994 | M. Bellare, R. Canetti, H. Krawczyk, Keying Hash Functions for Message Authentication, CRYPTO, 1996 | M. Bellare, New Proofs for NMAC and HMAC: Security without Collision-Resistance, CRYPTO, 2006 | H. Krawczyk, The Order of Encryption and Authentication for Protecting Communications, CRYPTO, 2001 | M. Bellare, C. Namprempre, Authenticated Encryption: Relations among Notions and Analysis of the Generic Composition Paradigm, ASIACRYPT, 2000 | T. Duong, J. Rizzo, Flickr’s API Signature Forgery Vulnerability, 2009 | T. Iwata, K. Kurosawa, OMAC: One-Key CBC MAC, FSE, 2003 | NIST SP 800-38B, 2005 | N. Ferguson, Authentication Weaknesses in GCM, 2005 | A. Joux, Authentication Failures in NIST Version of GCM, 2006 | NIST SP 800-38D, 2007 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.2.4, 5.5.2, 5.5.5, 5.5.6
---
La prima lezione di questa parte si è chiusa con un ordine di pagamento cifrato nel quale un avversario cambia l’importo senza conoscere la chiave. La riservatezza non dice nulla sull’integrità, e per l’integrità serve un altro strumento. Un **codice di autenticazione dei messaggi** associa a ogni messaggio $m$, per mezzo di una chiave $k$ condivisa, un’**etichetta** $t = \mathrm{MAC}_k(m)$; chi riceve la coppia ricalcola l’etichetta e la confronta. La firma digitale, tema della lezione seguente, fa lo stesso con una chiave pubblica per la verifica; il codice usa una sola chiave segreta, e chi può verificare può anche etichettare.

La sicurezza si definisce con un gioco. L’avversario ottiene le etichette di messaggi a sua scelta, tanti quanti vuole entro le sue risorse, e vince se presenta una coppia $(m, t)$ valida con un messaggio $m$ che non ha mai fatto etichettare. Mihir Bellare, Joe Kilian e Phillip Rogaway diedero questa forma alla definizione nel 1994, studiando il codice ricavato dal concatenamento dei blocchi. Il gioco non chiede all’avversario di scegliere il messaggio falso: gli basta un messaggio qualsiasi. Un codice che lo regge regge anche gli usi in cui il messaggio deve avere un senso.

## Un codice che si usa una volta {#unavolta}

Edgar Gilbert, Jessie MacWilliams e Neil Sloane studiarono nel 1974 codici che rivelano l’inganno anche contro un avversario dal calcolo illimitato, come il cifrario perfetto fa per la riservatezza. Anderson ne presenta il caso più semplice, e ricorda che i loro discendenti autenticano ancora i comandi delle armi nucleari. Si sceglie un numero primo $p$, la chiave è una coppia $(k_1, k_2)$ di numeri fra $0$ e $p - 1$, e l’etichetta è
$$t = k_1 m + k_2 \bmod p.$$

**Proposizione 1.** Se la chiave è uniforme e serve per un solo messaggio, un avversario che ha visto $(m, t)$ e presenta $(m', t')$ con $m' \neq m$ vince con probabilità esattamente $1/p$, qualunque sia il suo calcolo.

*Dimostrazione.* L’avversario vince se $k_1 m' + k_2 \equiv t' \pmod{p}$. Ciò che sa è che $k_1 m + k_2 \equiv t \pmod{p}$: questa congruenza è soddisfatta da $p$ chiavi, una per ogni valore di $k_1$, tutte ugualmente probabili. Le due congruenze insieme formano un sistema lineare in $(k_1, k_2)$ il cui determinante vale $m - m'$, che non è zero modulo $p$; il sistema ha perciò una sola soluzione. Fra le $p$ chiavi compatibili con ciò che l’avversario sa, una sola rende valida la sua etichetta, e la probabilità è $1/p$.

∎

Se l’avversario può sottoporre più tentativi alla verifica, ciascuno su un’etichetta diversa, riesce con $q$ tentativi con probabilità $q/p$. Se invece la stessa chiave è servita per due messaggi, l’avversario ha due congruenze, risolve il sistema e conosce la chiave: falsifica al primo tentativo. L’esperimento gioca entrambe le partite. La sicurezza della Proposizione 1 ha un prezzo, che sta nella chiave: è lunga il doppio dell’etichetta e va rinnovata a ogni messaggio, come la chiave del cifrario perfetto.

```esperimento nome=etichetta
La probabilità di falsificare un’etichetta del codice di Gilbert, MacWilliams e Sloane, con la chiave usata per un solo messaggio o per due. Nel primo caso la misura segue la Proposizione 1 qualunque sia il numero di bit; nel secondo la falsificazione riesce sempre.
```

Mark Wegman e Larry Carter mostrarono nel 1981 come usare l’idea per molti messaggi con una chiave breve. Si sceglie una funzione da una famiglia di funzioni di impronta **universale**, nella quale due messaggi diversi collidono con probabilità piccola sulla scelta della funzione, e si somma all’impronta un blocco diverso per ogni messaggio, tratto da un cifrario a flusso. Il codice dell’esperimento appartiene a una famiglia di questo tipo. Anderson descrive il modo GCM, che usa una funzione universale costruita con i polinomi e somma all’impronta un blocco cifrato che dipende dal valore iniziale del messaggio. La lezione mostra anche che cosa succede quando quel valore si ripete: due messaggi autenticati con lo stesso blocco somigliano al caso dell’esperimento con la chiave usata due volte, e Antoine Joux mostrò nel 2006 che bastano a ricavare la chiave dell’impronta e a falsificare in seguito qualsiasi messaggio.

## Dai cifrari a blocchi {#cbc}

Il codice più antico ricavato da un cifrario a blocchi è il **concatenamento**: si cifra il primo blocco, si somma il risultato al secondo e si cifra di nuovo, e così fino all’ultimo, la cui cifratura è l’etichetta. Anderson lo descrive come la cifratura con il concatenamento dei blocchi della quale si conserva soltanto l’ultimo blocco. Bellare, Kilian e Rogaway dimostrarono che il codice è sicuro se il cifrario a blocchi è indistinguibile da una permutazione casuale, a una condizione: che tutti i messaggi abbiano la stessa lunghezza. Con lunghezze diverse si falsifica a mano, come mostra la domanda in fondo alla pagina. Il NIST ha normato nel 2005 una variante, CMAC, basata su una proposta di Tetsu Iwata e Kaoru Kurosawa, che somma all’ultimo blocco una chiave derivata prima dell’ultima cifratura ed elimina il problema.

Il concatenamento usato per autenticare differisce da quello usato per cifrare in un punto che spesso si sbaglia. Per cifrare, il valore iniziale deve essere nuovo e imprevedibile; per autenticare deve essere fisso. Se viaggiasse con il messaggio, l’avversario cambierebbe il primo blocco e il valore iniziale della stessa quantità, la loro somma resterebbe la stessa, e con essa l’etichetta. Anderson aggiunge che si incontrano ancora sistemi nei quali l’etichetta è metà dell’ultimo blocco: la metà scartata non indebolisce il codice, ma con 32 bit il problema in fondo alla pagina mostra che cosa costa un’etichetta corta.

## Dalle funzioni di impronta {#hmac}

L’idea più semplice, etichettare con l’impronta della chiave seguita dal messaggio, $h(k \,\Vert\, m)$, cade con le funzioni costruite secondo Merkle e Damgård. La lezione precedente ha mostrato che chi conosce un’impronta e la lunghezza del testo può proseguire il calcolo: conoscendo $h(k \,\Vert\, m)$ calcola l’etichetta di $m$ seguito dal completamento e da un testo a sua scelta, senza conoscere $k$. Nel settembre del 2009 Thai Duong e Juliano Rizzo mostrarono che le richieste all’interfaccia di programmazione di Flickr erano firmate così, con MD5 e un segreto di otto byte, e che si potevano aggiungere parametri a una richiesta altrui mantenendo valida la firma. Mettere la chiave in fondo, $h(m \,\Vert\, k)$, evita l’estensione ma lega la sicurezza alla resistenza alle collisioni: chi trova due messaggi con la stessa impronta, senza chiave e con tutto il tempo che vuole, ottiene due messaggi con la stessa etichetta.

Mihir Bellare, Ran Canetti e Hugo Krawczyk proposero nel 1996 la costruzione oggi più diffusa, HMAC:
$$\mathrm{HMAC}_k(m) = h\left((k \oplus \mathrm{opad}) \,\Vert\, h\left((k \oplus \mathrm{ipad}) \,\Vert\, m\right)\right),$$
dove $\mathrm{ipad}$ e $\mathrm{opad}$ sono due costanti. L’impronta interna non viene mai mostrata, e l’estensione si ferma alla seconda applicazione, che parte da uno stato che l’avversario non conosce. La dimostrazione chiede alla funzione di compressione qualcosa di meno della resistenza alle collisioni: che, con la chiave al posto dello stato iniziale, sia indistinguibile da una funzione casuale. Per questo HMAC con MD5 o SHA-1 non è caduto quando sono cadute le due funzioni. La costruzione è descritta nella RFC 2104 del 1997 e normata dal NIST nella FIPS 198-1. Le funzioni a spugna come SHA-3 non si estendono, e con esse il prefisso della chiave basta.

## Cifrare e autenticare {#composizione}

Un messaggio che deve restare segreto e integro passa per due operazioni, e l’ordine conta. Si può cifrare e poi etichettare il testo cifrato; etichettare il messaggio e cifrare insieme messaggio ed etichetta; oppure cifrare il messaggio ed etichettarlo separatamente, inviando entrambi. Bellare e Chanathip Namprempre dimostrarono nel 2000 che il primo ordine è sicuro in generale, se la cifratura supera il gioco della prima lezione e il codice è sicuro, mentre per gli altri due esistono combinazioni di componenti sicuri che danno uno schema insicuro. Il terzo, in particolare, etichetta il messaggio in chiaro, e un codice deterministico rivela quando due messaggi sono uguali. Hugo Krawczyk mostrò nel 2001 che il secondo ordine è sicuro con le due cifrature che SSL usava, il concatenamento e il flusso, purché il destinatario non riveli perché un messaggio viene rifiutato; la condizione si è rivelata la più difficile da rispettare.

L’ordine che Bellare e Namprempre sconsigliano in generale è quello che SSL e TLS fino alla versione 1.2 usavano con la cifratura a concatenamento. Anderson ricorda l’attacco che Serge Vaudenay pubblicò nel 2002: chi altera il testo cifrato e osserva se il destinatario lamenta un completamento sbagliato dell’ultimo blocco o un’etichetta sbagliata decifra il messaggio un byte alla volta, e varianti dell’attacco colpirono SSL, IPsec e TLS fino al 2016. Il destinatario controllava l’integrità dopo aver decifrato, e la risposta della decifrazione arrivava all’avversario prima del controllo. TLS 1.3 ammette soltanto schemi che cifrano e autenticano insieme, come GCM, ed è il punto d’arrivo della lezione sul protocollo nel modulo 1.

Il gioco della falsificazione ha un altro limite, che riguarda i protocolli più che i codici. Una coppia valida resta valida per sempre, e chi la registra può presentarla di nuovo: il codice non vede le ripetizioni. Per questo i protocolli mettono nel messaggio etichettato un contatore o un valore nuovo, come mostrano le lezioni del modulo 1, e usano chiavi diverse per cifrare e per autenticare, ricavate da una stessa chiave di sessione.

Resta un dettaglio di realizzazione che la definizione non vede: il confronto fra l’etichetta ricevuta e quella calcolata. Se si ferma al primo byte diverso, il suo tempo rivela quanti byte iniziali sono giusti, e un avversario che misura i tempi costruisce un’etichetta valida un byte alla volta. Il modulo sui canali laterali tratta questi attacchi e il confronto in tempo costante che li evita.

## Domanda: Il concatenamento con lunghezze diverse {#lunghezze}

Nel codice a concatenamento l’etichetta di un messaggio di un blocco è $t = E_k(m)$, e quella di un messaggio di due blocchi $m_1 m_2$ è $E_k(E_k(m_1) \oplus m_2)$. Un avversario ha ottenuto l’etichetta $t$ del messaggio di un blocco $m$. Si costruisca un messaggio di due blocchi, mai etichettato, del quale l’avversario conosce l’etichetta, e si dica perché il problema scompare se tutti i messaggi hanno la stessa lunghezza.

```risposta
**La falsificazione.** Si prenda il messaggio di due blocchi $m \,\Vert\, (m \oplus t)$. La sua etichetta è $E_k(E_k(m) \oplus m \oplus t) = E_k(t \oplus m \oplus t) = E_k(m) = t$. L’avversario presenta dunque una coppia valida per un messaggio di due blocchi che non ha mai fatto etichettare, senza alcun calcolo con la chiave.

**Perché serve una lunghezza fissa.** L’etichetta di un messaggio di un blocco è anche lo stato del calcolo dopo il primo blocco di un messaggio più lungo. Chi la conosce prosegue il concatenamento, come chi conosce un’impronta di Merkle e Damgård prosegue la catena. Se tutti i messaggi hanno lo stesso numero di blocchi, un’etichetta non è mai uno stato intermedio di un altro calcolo che la verifica accetti, e la dimostrazione di Bellare, Kilian e Rogaway riduce ogni falsificazione a una distinzione fra il cifrario e una permutazione casuale.

**I rimedi.** Si può mettere la lunghezza nel primo blocco, cifrare ancora l’ultimo risultato con una seconda chiave, oppure, come CMAC, sommare all’ultimo blocco una chiave derivata prima dell’ultima cifratura.
```

## Problema: Etichette corte {#corte}

Un codice ideale con etichette di $\tau$ bit si falsifica, con $q$ tentativi sottoposti alla verifica, con probabilità al più $q / 2^{\tau}$. Si calcoli questa probabilità con $q = 2^{20}$ per etichette di 32, 64 e 96 bit, e si dica quanti tentativi servono per arrivare a un mezzo con 32 bit. Si spieghi poi perché il NIST ha proposto di eliminare dal modo GCM le etichette più corte di 96 bit, che la norma del 2007 ammetteva per applicazioni particolari.

```svolgimento
**Il codice ideale.** Con $q = 2^{20}$: $2^{20-32} = 2^{-12}$, circa $2{,}4 \cdot 10^{-4}$, per 32 bit; $2^{-44}$, circa $5{,}7 \cdot 10^{-14}$, per 64 bit; $2^{-76}$ per 96 bit. Per arrivare a un mezzo con 32 bit servono circa $2^{31}$ tentativi, due miliardi, alla portata di chi può inviare richieste per qualche giorno a un servizio che non le limita.

**Il modo GCM.** La sua funzione universale ha una probabilità di collisione che cresce con la lunghezza dei messaggi, e Niels Ferguson mostrò nel 2005 che con etichette corte e messaggi lunghi la probabilità di una falsificazione per tentativo supera di molto $2^{-\tau}$; mostrò anche che ogni falsificazione riuscita dà informazioni sulla chiave dell’impronta, e rende più facili le successive. Il limite $q / 2^{\tau}$ vale per il codice ideale e non per GCM con etichette corte.

**La proposta.** Nel 2024 il NIST ha annunciato una revisione della norma che, fra l’altro, elimina le etichette più corte di 96 bit: con 96 bit anche un gran numero di tentativi resta lontano da un successo, mentre con 32 o 64 bit la sicurezza dipende da quante verifiche l’avversario può ottenere.
```
