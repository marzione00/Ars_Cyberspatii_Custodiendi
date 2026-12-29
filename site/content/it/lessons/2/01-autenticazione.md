---
titolo: Identità e autenticazione delle persone
obiettivo: Distinguere l’identificazione dall’autenticazione, misurare la resistenza di una password a chi la indovina, e capire perché soltanto una credenziale legata al nome del sito resiste a chi inganna la persona.
simbolo: confronto
fonti: J. Bonneau, The Science of Guessing: Analyzing an Anonymized Corpus of 70 Million Passwords, IEEE Symposium on Security and Privacy, 2012 | NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management, 2025 | W3C, Web Authentication: An API for Accessing Public Key Credentials, Level 1, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §§3.4.4.6, 3.4.9 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., 2024, §§3.1, 3.2, 3.4
---
Nella novella di Ali Babà la caverna dei ladroni si apre a chi pronuncia «Apriti sesamo». Ali Babà impara la formula nascosto su un albero, e da quel momento la porta lo tratta come uno dei ladroni: riconosce una parola, e la parola non porta con sé il nome di chi la dice. Suo fratello Cassim entra con la formula giusta, la dimentica una volta dentro e resta prigioniero. La novella mette in scena il problema di questa lezione. Una prova fatta di simboli può essere ripetuta da chiunque l’abbia udita, e il sistema che la controlla vede i simboli, mai la persona.

Un sistema che controlla gli accessi deve sapere chi gli sta chiedendo qualcosa. La domanda ha due parti. L’**identificazione** è la dichiarazione di un nome, l’**autenticazione** è la prova che quel nome spetta a chi lo dichiara. La prova si fonda su qualcosa che la persona sa, come una password; su qualcosa che possiede, come una chiave o un telefono; su qualcosa che è, come un’impronta digitale. Stallings e Brown aggiungono qualcosa che la persona fa, come il ritmo con cui scrive.

Nel linguaggio della prima lezione l’autenticazione è sicura rispetto a un avversario se questi non riesce a produrre la prova. La lezione esamina due avversari: chi indovina e chi inganna.

## Chi indovina {#indovinare}

Le password scelte dalle persone non sono equiprobabili. Ordiniamo le password possibili per probabilità decrescente, $p_1 \ge p_2 \ge \dots$, e supponiamo che l’avversario possa fare $k$ tentativi su un conto.

**Proposizione.** La probabilità di successo massima con $k$ tentativi è $\lambda_k = p_1 + p_2 + \dots + p_k$, e la si ottiene provando le $k$ password più probabili.

*Dimostrazione.* Con $k$ tentativi distinti l’avversario indovina con la somma delle probabilità delle password provate. Se un insieme di $k$ password non contiene tutte le $k$ più probabili, contiene una password $j > k$ e ne esclude una $i \le k$; sostituire $j$ con $i$ non diminuisce la somma, perché $p_i \ge p_j$. Ripetendo la sostituzione si arriva alle prime $k$.

∎

Con un solo tentativo la probabilità è $p_1$, e $-\log_2 p_1$, detta **entropia minima**, misura in bit la sicurezza contro chi prova una volta sola. Joseph Bonneau ha calcolato queste grandezze su quasi settanta milioni di password di utenti di Yahoo!, raccolte nel 2011 in forma anonima: con dieci tentativi si indovina circa un conto su cento, e la sicurezza effettiva è inferiore a 10 bit contro chi prova pochi tentativi in rete e vicina a 20 bit contro chi prova sul proprio calcolatore.

Ne seguono due difese. Contro chi prova in rete, il servizio limita i tentativi: le linee guida del NIST, nella revisione pubblicata nel luglio 2025, chiedono di limitare i tentativi falliti e indicano come tetto cento consecutivi, e richiedono almeno 15 caratteri per una password usata da sola, 8 se accompagna un secondo fattore, confrontando ogni nuova password con un elenco di quelle già rubate o troppo comuni. Contro chi ha sottratto l’archivio delle password e prova sul proprio calcolatore, l’archivio deve contenere impronte lente da calcolare e diverse per ogni utente, come mostrano le lezioni «Codice sicuro» di Ars Programmandi. Il problema confronta le due situazioni.

Le caratteristiche fisiche pongono un problema diverso. Due letture della stessa impronta non coincidono mai, e il sistema accetta quando la somiglianza supera una soglia. Il compito somiglia a quello di chi riconosce una melodia fischiettata da una persona stonata: nessuna esecuzione coincide con un’altra, e l’identità sta in una forma che occorre estrarre dalle variazioni. Alzando la soglia diminuisce la frazione di estranei accettati e cresce quella di persone legittime respinte; Stallings e Brown le chiamano frequenza di falsa corrispondenza e frequenza di falsa non corrispondenza, e la scelta della soglia è un compromesso fra sicurezza e comodità. Un’impronta, inoltre, non si può cambiare se viene copiata: per questo serve soprattutto a sbloccare una chiave custodita sull’apparecchio, più che a viaggiare in rete.

## Chi inganna {#ingannare}

Un secondo fattore rende inutile la sola password indovinata o rubata. Non resiste però a un sito contraffatto che si presenta come la banca, raccoglie la password e il codice monouso e li inoltra subito alla banca vera: la persona consegna i segreti a chi crede legittimo, e il codice, che si può trascrivere, vale ovunque. L’esempio descrive la situazione nel linguaggio dei permessi.

```esempio
// Una persona entra in banca con password e codice monouso; un sito contraffatto se li fa consegnare.

// La persona, la banca e il sito contraffatto.
subject user, bank, fake;
// La password, il codice, la chiave di sicurezza e la sessione bancaria.
object pw, code, key, session;
// Conoscere un segreto, fidarsi di un sito, custodire una chiave, aver firmato per un sito, aprire la sessione.
right knows, trusts, holds, asserted, opens;

// La persona conosce la password.
user knows pw;
// Riceve il codice monouso.
user knows code;
// Custodisce una chiave di sicurezza.
user holds key;
// Si fida della banca.
user trusts bank;

// Il sito contraffatto riesce a farsi credere la banca.
command lure(u)
  then u trusts fake;
// La persona scrive la password nel sito di cui si fida.
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
// Fa lo stesso con il codice.
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
// La chiave firma per il sito che la persona sta visitando, e la firma porta il nome di quel sito.
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
// La firma viene consegnata al sito per il quale è stata fatta.
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
// La banca apre la sessione a chi presenta password e codice.
command login(p)
  if p knows pw and p knows code
  then p opens session;

// Il sito contraffatto non deve aprire la sessione.
never fake opens session;
// La persona deve poterla aprire.
possible user opens session;
// La persona può essere ingannata e scrivere la password nel sito contraffatto.
possible fake knows pw;
```
```uscita
never fake opens session | violazione 4
possible user opens session | possibile 1
possible fake knows pw | possibile 2
```

La ricerca trova la violazione in quattro comandi: il sito si fa credere la banca, la persona vi scrive la password e il codice, il sito apre la sessione. La difesa che funziona cambia la natura della prova. Con le credenziali definite dal W3C nel 2019, la **Web Authentication**, una chiave custodita dall’apparecchio della persona firma una sfida della banca insieme al nome del sito che la persona sta visitando, e il browser inserisce quel nome da sé. La chiave della banca non si lascia usare per un altro sito, e anche se un sito contraffatto inoltrasse la sfida, la firma porterebbe il suo nome e la banca la rifiuterebbe. La persona può ancora essere ingannata, ma ciò che consegna al sito sbagliato non serve altrove. Davanti alla caverna di Ali Babà una formula di questo tipo cambierebbe a ogni apertura, perché firma una sfida sempre nuova, e conterrebbe il nome della porta. Chi la udisse non potrebbe ripeterla, e chi la carpisse per presentarla a un’altra porta avrebbe in mano un enunciato che parla della porta sbagliata.

Anderson ripercorre i consigli che le banche hanno dato ai clienti per riconoscere un sito contraffatto: controllare la lingua del messaggio, cercare il lucchetto, guardare dove porta un collegamento. Gli ingannatori hanno aggirato ogni regola poco dopo che era stata insegnata, e le regole, sempre più complicate, hanno confuso proprio le persone che dovevano proteggere. La sua conclusione è che si deve progettare il sistema in modo che l’uso sicuro sia anche quello naturale. La firma legata al nome del sito risponde a questa esigenza, perché non chiede alla persona di riconoscere nulla.

## Esercizio: Una firma che porta il nome {#firma}

Il lettore modifichi il programma in modo che il sito contraffatto non possa aprire la sessione, che la persona possa aprirla, e che resti possibile ingannarla fino a farle scrivere la password. La banca non sa chi le presenta le credenziali.

```inizio
// La banca chiede password e codice monouso, e il sito contraffatto li ottiene entrambi.
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;

user knows pw;
user knows code;
user holds key;
user trusts bank;

command lure(u)
  then u trusts fake;
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
command login(p)
  if p knows pw and p knows code
  then p opens session;

never fake opens session;
possible user opens session;
possible fake knows pw;
```
```soluzione
// La banca chiede, oltre alla password, una firma fatta per il suo nome.

// La persona, la banca e il sito contraffatto.
subject user, bank, fake;
// La password, il codice, la chiave di sicurezza e la sessione bancaria.
object pw, code, key, session;
// Conoscere un segreto, fidarsi di un sito, custodire una chiave, aver firmato per un sito, aprire la sessione.
right knows, trusts, holds, asserted, opens;

// La persona conosce la password.
user knows pw;
// Riceve il codice monouso.
user knows code;
// Custodisce una chiave di sicurezza.
user holds key;
// Si fida della banca.
user trusts bank;

// Il sito contraffatto riesce a farsi credere la banca.
command lure(u)
  then u trusts fake;
// La persona scrive la password nel sito di cui si fida.
command typepw(u, s)
  if u knows pw and u trusts s
  then s knows pw;
// Fa lo stesso con il codice.
command typecode(u, s)
  if u knows code and u trusts s
  then s knows code;
// La chiave firma per il sito che la persona sta visitando, e la firma porta il nome di quel sito.
command sign(u, s)
  if u holds key and u trusts s
  then u asserted s;
// La firma viene consegnata al sito per il quale è stata fatta.
command send(u, s)
  if u asserted s and u trusts s
  then s asserted s;
// La banca apre la sessione a chi presenta la password e una firma fatta per la banca.
command login(p)
  if p knows pw and p asserted bank
  then p opens session;

// Il sito contraffatto non deve aprire la sessione.
never fake opens session;
// La persona deve poterla aprire.
possible user opens session;
// La persona può essere ingannata e scrivere la password nel sito contraffatto.
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) then u trusts fake;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p asserted p then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) then u trusts fake;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p knows code and p asserted fake then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```sbagliata
subject user, bank, fake;
object pw, code, key, session;
right knows, trusts, holds, asserted, opens;
user knows pw;
user knows code;
user holds key;
user trusts bank;
command lure(u) if u holds key then u holds key;
command typepw(u, s) if u knows pw and u trusts s then s knows pw;
command typecode(u, s) if u knows code and u trusts s then s knows code;
command sign(u, s) if u holds key and u trusts s then u asserted s;
command send(u, s) if u asserted s and u trusts s then s asserted s;
command login(p) if p knows pw and p knows code then p opens session;
never fake opens session;
possible user opens session;
possible fake knows pw;
```
```suggerimento
Il codice monouso è un segreto che la persona può scrivere in qualunque sito. Il lettore cerchi, fra i diritti dichiarati, una prova che non si trascrive.
```
```suggerimento
La firma di `sign` porta il nome del sito per cui è fatta, e `send` la consegna soltanto a quel sito. Basta che la banca la chieda nel comando `login`.
```
```regola vieta="\bis\b"
La banca non sa chi le sta presentando le credenziali.
```

## Domanda: Cambiare password ogni novanta giorni {#scadenza}

Per anni molte organizzazioni hanno imposto di cambiare la password a intervalli regolari. Le linee guida del NIST del 2025 chiedono di cambiarla soltanto quando vi è motivo di credere che sia stata sottratta. Il lettore spieghi la scelta con la proposizione e con il comportamento delle persone, e dica quale difesa resta necessaria.

```risposta
**Che cosa fa la scadenza.** Una scadenza periodica protegge soltanto contro chi ha già la password e la usa dopo un ritardo: dopo il cambio, la vecchia non serve più. Contro chi indovina non fa nulla, perché la probabilità di indovinare la nuova password dipende dalla sua distribuzione, non dalla sua età.

**Il comportamento delle persone.** Costrette a cambiare spesso, le persone scelgono la nuova password trasformando la vecchia in modi prevedibili, come aggiungere una cifra o cambiare l’ultimo carattere. La distribuzione si concentra allora sulle varianti più comuni, e per la proposizione aumentano le probabilità $p_i$ più alte e quindi $\lambda_k$. Chi conosce una vecchia password indovina la nuova con pochi tentativi.

**Ciò che resta necessario.** Serve sapere quando una password è stata sottratta: il confronto con gli elenchi delle password rubate, la sorveglianza degli accessi anomali, e la sostituzione immediata in caso di furto. Con un secondo fattore legato al sito, come quello dell’esercizio, il furto della sola password non basta, e la sua età conta ancora meno.
```

## Problema: In rete e sul proprio calcolatore {#rete}

Un servizio ha $10^6$ conti. Supponiamo, come nei dati di Bonneau, che con dieci tentativi si indovini un conto su cento. Il lettore calcoli quanti conti compromette chi prova dieci password su ciascun conto, e confronti poi una password di 15 lettere minuscole scelte a caso con una di 8: quanto vale $\lambda_{100}$ per ciascuna, e quanto tempo occorre per esaurirle sul proprio calcolatore a $10^{10}$ prove al secondo, con un’impronta veloce, e a $10^4$, con un’impronta lenta?

```svolgimento
**In rete.** Con $\lambda_{10} = 0{,}01$ il numero atteso di conti compromessi è $10^6 \cdot 0{,}01 = 10\,000$, senza superare il limite di cento tentativi su alcun conto: il limite protegge il singolo conto, non la popolazione.

**Password casuali.** Le password di 15 lettere sono $26^{15} \approx 1{,}68 \cdot 10^{21}$, quelle di 8 sono $26^8 \approx 2{,}09 \cdot 10^{11}$. Con cento tentativi $\lambda_{100}$ vale circa $6 \cdot 10^{-20}$ e $4{,}8 \cdot 10^{-10}$: in rete entrambe resistono.

**Sul proprio calcolatore.** A $10^{10}$ prove al secondo, le password di 8 lettere si esauriscono in circa 21 secondi, quelle di 15 in circa $1{,}7 \cdot 10^{11}$ secondi, più di cinquemila anni. A $10^4$ prove al secondo le prime richiedono circa 240 giorni. Contro chi ha l’archivio contano la lunghezza e la lentezza dell’impronta; contro chi prova in rete basta il limite dei tentativi, purché la password non stia fra le più comuni.
```
