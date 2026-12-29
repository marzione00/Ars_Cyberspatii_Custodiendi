---
titolo: Dimostrazioni per riduzione
obiettivo: Capire che cosa afferma una dimostrazione di sicurezza, dimostrare il passaggio dalle permutazioni casuali alle funzioni casuali e misurarne il costo, condurre per intero una riduzione per il modo a contatore, e valutare che cosa una dimostrazione garantisce e dove ha sbagliato.
simbolo: livelli
fonti: M. Bellare, A. Desai, E. Jokipii, P. Rogaway, A Concrete Security Treatment of Symmetric Encryption, FOCS, 1997 | M. Bellare, P. Rogaway, The Security of Triple Encryption and a Framework for Code-Based Game-Playing Proofs, EUROCRYPT, 2006 | K. Bhargavan, G. Leurent, On the Practical (In-)Security of 64-bit Block Ciphers, ACM CCS, 2016 | M. Luby, C. Rackoff, How to Construct Pseudorandom Permutations from Pseudorandom Functions, SIAM Journal on Computing 17 (2), 1988 | V. Shoup, OAEP Reconsidered, CRYPTO, 2001 | E. Fujisaki, T. Okamoto, D. Pointcheval, J. Stern, RSA-OAEP Is Secure under the RSA Assumption, CRYPTO, 2001 | N. Koblitz, A. Menezes, Another Look at Provable Security, Journal of Cryptology 20 (1), 2007 | B. Blanchet, A Computationally Sound Mechanized Prover for Security Protocols, IEEE Symposium on Security and Privacy, 2006 | NIST SP 800-131A Rev. 2, 2019 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3, 5.4.1.1, 5.4.3.1
---
Che cosa può voler dire dimostrare che un cifrario è sicuro, se nessuno sa dimostrare che un problema sia difficile? La risposta è una delle idee più ingegnose della crittografia, e ha la forma di una traduzione: si mostra come trasformare ogni attaccante dello schema in un attaccante di qualcos’altro, che si crede inattaccabile. L’attaccante dello schema diventa così un ingranaggio dentro una macchina più grande, che lo usa senza sapere come funziona.

Nessuno sa dimostrare che un cifrario sia sicuro in senso assoluto, perché una dimostrazione di questo tipo risolverebbe problemi aperti della teoria della complessità, come la lezione sul logaritmo discreto ha ricordato. Ciò che la crittografia dimostra è una **riduzione**: se esiste un avversario $A$ che vince il gioco contro lo schema, allora esiste un avversario $B$, costruito a partire da $A$, che vince il gioco contro un’ipotesi più semplice e più studiata, per esempio che un cifrario a blocchi non si distingua da una permutazione casuale. Anderson descrive così la forma tipica: un algoritmo probabilistico che impara ciò che non dovrebbe darebbe un discriminatore efficiente per una primitiva di cui già ci si fida.

Nella forma concreta della prima lezione una riduzione è una disuguaglianza,
$$\mathrm{Adv}_{\text{schema}}(A) \le c \cdot \mathrm{Adv}_{\text{ipotesi}}(B) + \delta,$$
con il tempo di $B$ vicino a quello di $A$. Il fattore $c$ e il termine $\delta$ dicono quanto della sicurezza dell’ipotesi passa allo schema, e la riduzione si dice **stretta** quando sono piccoli. Una riduzione deve anche essere efficiente: se $B$ potesse lavorare quanto vuole, gli basterebbe provare tutte le chiavi, e la disuguaglianza non direbbe nulla.

## Permutazioni e funzioni {#scambio}

Un cifrario a blocchi con una chiave fissata è una permutazione dei blocchi di $n$ bit: blocchi diversi danno blocchi cifrati diversi. L’ipotesi naturale è che, con una chiave casuale, non si distingua da una permutazione scelta a caso fra tutte. Molte dimostrazioni, però, ragionano più comodamente con una funzione casuale, che può dare la stessa risposta a due domande diverse. Il passaggio dall’una all’altra ha un costo, che la proposizione seguente misura.

Che un cifrario a blocchi possa comportarsi come una permutazione casuale non è soltanto una speranza sul DES o su AES. Michael Luby e Charles Rackoff dimostrarono nel 1988 che tre giri di Feistel, con funzioni dei giri indistinguibili da funzioni casuali, danno una permutazione indistinguibile da una casuale, e quattro una che resiste anche a chi può chiedere le inverse; Anderson ricorda il risultato discutendo i cifrari di Feistel. Il cifrario in miniatura della prima lezione ha la stessa struttura, ma con funzioni dei giri che non hanno alcuna garanzia, e per questo serve soltanto a contare le chiavi.

**Proposizione 1.** Un avversario che pone $q$ domande distinte a una scatola distingue una permutazione casuale dei blocchi di $n$ bit da una funzione casuale con vantaggio al più
$$\frac{q(q-1)}{2^{n+1}}.$$

*Dimostrazione.* Si immagini la funzione casuale costruita mentre l’avversario la interroga: a ogni domanda nuova si sceglie una risposta uniforme fra i $2^n$ blocchi. Si chiami **cattivo** l’evento che una risposta coincida con una precedente. Finché l’evento non si verifica, le risposte sono blocchi distinti, ciascuno uniforme fra quelli non ancora usati, cioè esattamente le risposte di una permutazione casuale costruita allo stesso modo. Le due scatole si comportano dunque in modo identico finché l’evento cattivo non accade, e la probabilità che l’avversario risponda in modo diverso nei due casi non supera la probabilità di quell’evento, che per la Proposizione 1 della lezione sulle funzioni di impronta è al più $q(q-1)/2^{n+1}$.

∎

La dimostrazione sembra innocua, e la sua storia mostra che non lo è. Mihir Bellare e Phillip Rogaway notarono nel 2006 che la versione diffusa nella letteratura condizionava la probabilità all’assenza di coincidenze in un modo che, con un avversario che sceglie le domande in base alle risposte, non è corretto. Il risultato era vero, la dimostrazione no. È una distinzione che Gödel ha reso celebre in un contesto molto più profondo: la verità di un enunciato e l’esistenza di una sua dimostrazione corretta sono cose diverse, e qui la seconda era mancata per anni senza che nessuno se ne accorgesse. Da quell’osservazione nacque il metodo dei **giochi scritti come programmi**: ogni passaggio di una dimostrazione è un gioco descritto con precisione, e due giochi che coincidono fino a un evento cattivo differiscono al più per la probabilità di quell’evento, come nella dimostrazione appena fatta.

L’esperimento gioca la partita: una scatola risponde come una funzione o come una permutazione, a caso, e l’avversario dice «funzione» se vede due risposte uguali.

```esperimento nome=scambio
Il vantaggio dell’avversario che distingue una funzione casuale da una permutazione casuale guardando se due risposte coincidono. La curva sale quando le domande si avvicinano alla radice quadrata del numero dei blocchi possibili.
```

L’avversario dell’esperimento realizza quasi esattamente il limite della proposizione, che non si può dunque migliorare: con blocchi di $n$ bit, dopo circa $2^{n/2}$ domande una permutazione e una funzione si distinguono.

## Una riduzione completa {#contatore}

La prima lezione ha introdotto il modo a contatore con valore casuale, $c = (r, E_k(r) \oplus m)$. La riduzione seguente mostra che è indistinguibile se il cifrario a blocchi lo è da una permutazione casuale.

**Proposizione 2.** Per ogni avversario $A$ che fa cifrare $q$ messaggi di un blocco esiste un avversario $B$, con circa lo stesso tempo, che distingue $E_k$ da una permutazione casuale ponendo $q + 1$ domande, e tale che
$$\mathrm{Adv}_{\text{ind}}(A) \le 2 \, \mathrm{Adv}_{\text{prp}}(B) + \frac{(q+1)^2}{2^n}.$$

*Dimostrazione.* Si confrontano tre mondi, che differiscono soltanto per la scatola usata al posto di $E_k$: il cifrario vero, una permutazione casuale, una funzione casuale.

Dal primo al secondo. $B$ riceve una scatola, gioca la parte di chi cifra per $A$ usando la scatola al posto di $E_k$, sceglie da sé la moneta della sfida e risponde $1$ se $A$ indovina. Se la scatola è il cifrario, $A$ gioca nel primo mondo; se è una permutazione, nel secondo. La differenza fra le probabilità di vittoria di $A$ nei due mondi è quindi al più il vantaggio di $B$.

Dal secondo al terzo. Le domande alla scatola sono al più $q + 1$, e per la Proposizione 1 la differenza è al più $(q+1)q/2^{n+1}$.

Nel terzo mondo. Se il valore $r$ della sfida è diverso da tutti quelli usati per le richieste di $A$, la risposta della funzione su $r$ è uniforme e indipendente da tutto ciò che $A$ ha visto: il messaggio è nascosto da un blocco perfettamente casuale, come nel cifrario perfetto, e $A$ vince con probabilità $1/2$. Il valore della sfida coincide con uno dei $q$ precedenti con probabilità al più $q/2^n$.

Il ragionamento per mondi intermedi, detto degli **ibridi**, è lo schema di quasi tutte le dimostrazioni: si passa dallo schema reale a uno ideale per piccoli cambiamenti, ciascuno dei quali costa al più il vantaggio di un avversario contro un’ipotesi o la probabilità di un evento raro, e nel mondo ideale si conclude con un argomento di teoria dell’informazione. Chi conosce le xilografie di Escher intitolate «Metamorfosi» vi riconoscerà lo stesso procedimento: un disegno si trasforma in un altro attraverso passaggi ciascuno quasi invisibile. Nella dimostrazione, a differenza che nella xilografia, ogni passaggio deve avere un costo misurato, e il costo totale è la somma dei costi.

Sommando, la probabilità che $A$ vinca nel primo mondo è al più $\frac{1}{2} + \mathrm{Adv}_{\text{prp}}(B) + (q+1)q/2^{n+1} + q/2^{n+1}$, e il vantaggio, che ne è il doppio meno uno, è al più $2\,\mathrm{Adv}_{\text{prp}}(B) + (q+1)^2/2^n$.

∎

Il termine $(q+1)^2/2^n$ non dipende dal cifrario: è il prezzo della dimensione del blocco, e diventa vicino a $1$ quando il numero dei blocchi cifrati con la stessa chiave si avvicina a $2^{n/2}$. Per AES, con blocchi di 128 bit, il limite è lontano. Per i cifrari con blocchi di 64 bit, come il triplo DES e Blowfish, è a $2^{32}$ blocchi, 32 gibibyte. Karthikeyan Bhargavan e Gaëtan Leurent lo trasformarono nel 2016 in un attacco, chiamato Sweet32: in una connessione HTTPS lunga cifrata con il triplo DES, una coincidenza fra due blocchi cifrati rivela la somma di due blocchi in chiaro, e con circa 785 gigabyte di traffico, raccolti in un tempo fra 19 e 38 ore, recuperarono un cookie di autenticazione. La dimostrazione aveva indicato il limite anni prima; l’attacco ha mostrato che il limite si raggiunge. Anderson usa lo stesso argomento, con blocchi di 16 bit e una coincidenza attesa dopo poche centinaia di blocchi, per spiegare perché i cifrari pratici hanno blocchi di 64 o 128 bit. Il NIST ha poi vietato il triplo DES per cifrare dopo il 31 dicembre 2023.

## Quanto vale una dimostrazione {#valore}

Una riduzione stretta trasferisce allo schema quasi tutta la sicurezza dell’ipotesi; una riduzione che perde un fattore grande, per esempio il numero delle richieste o degli utenti, obbliga a chiavi più lunghe di quanto sembri. Neal Koblitz e Alfred Menezes sostennero nel 2007 che molte dimostrazioni, prese alla lettera con i parametri in uso, garantiscono assai meno di quanto si legga nei loro enunciati, e che alcune riguardano un modello lontano dal sistema reale. La critica ha reso più comune il calcolo esplicito delle perdite.

Le Proposizioni 1 e 2 sono dimostrate nel **modello standard**: l’unica ipotesi riguarda il cifrario a blocchi. Molte dimostrazioni di schemi a chiave pubblica, come quelle di PSS e della firma di Schnorr nella lezione sulle firme, si appoggiano invece all’oracolo casuale, e il risultato di Canetti, Goldreich e Halevi ricorda che il passaggio dall’oracolo a una funzione concreta è un’ipotesi in più, che nessuna riduzione copre.

Anche le dimostrazioni possono essere sbagliate. Bellare e Rogaway proposero nel 1994 lo schema OAEP per cifrare con RSA, con una dimostrazione nel modello dell’oracolo casuale. Victor Shoup mostrò nel 2001 che la dimostrazione aveva una lacuna e che, per una permutazione con trappola qualsiasi, l’enunciato non si poteva ottenere in quel modo; lo stesso anno Eiichiro Fujisaki, Tatsuaki Okamoto, David Pointcheval e Jacques Stern dimostrarono che per RSA la conclusione resta vera, con un argomento diverso e una riduzione meno stretta. Il caso, insieme a quello della Proposizione 1, ha spinto verso dimostrazioni verificate da un calcolatore: Bruno Blanchet presentò nel 2006 CryptoVerif, che produce riduzioni come quella della Proposizione 2 per i protocolli, e strumenti di questo tipo sono stati usati per TLS 1.3.

Una dimostrazione, infine, riguarda il modello. La Proposizione 2 non dice nulla del tempo impiegato a cifrare, dell’errore che rivela un completamento sbagliato o del generatore che sceglie $r$. Il suo valore sta nel separare ciò che dipende dal cifrario da ciò che dipende dalla costruzione, e nell’indicare in un numero, come $2^{n/2}$, dove la costruzione smette di proteggere.

## Domanda: Una riduzione inefficiente {#efficienza}

Consideriamo questa «dimostrazione»: se un avversario $A$ vince il gioco dell’indistinguibilità contro il modo a contatore, allora l’avversario $B$ che prova tutte le $2^k$ chiavi del cifrario lo distingue da una permutazione casuale; dunque se il cifrario è sicuro lo è anche il modo. Che cosa non va, e che cosa deve valere per il tempo di $B$ in una riduzione utile?

```risposta
**L’errore.** L’avversario $B$ distingue il cifrario da una permutazione casuale anche senza usare $A$: gli basta provare tutte le chiavi e vedere se una di esse riproduce le risposte della scatola. L’ipotesi che il cifrario non si distingua da una permutazione riguarda però gli avversari che lavorano in un tempo limitato, molto minore di $2^k$, e un $B$ che lavora $2^k$ passi non la contraddice. La «dimostrazione» non collega dunque il successo di $A$ a niente che l’ipotesi escluda.

**Che cosa serve.** In una riduzione utile il tempo di $B$ è quello di $A$ più un lavoro piccolo, per esempio proporzionale al numero delle richieste di $A$, come nella Proposizione 2, dove $B$ si limita a giocare la parte di chi cifra. Solo così un $A$ efficiente dà un $B$ efficiente, e l’ipotesi, che esclude i $B$ efficienti con vantaggio grande, esclude anche gli $A$.

**Il vantaggio.** Lo stesso vale per il vantaggio: una riduzione che desse a $B$ un vantaggio pari a quello di $A$ diviso per $2^k$ non direbbe nulla, perché quel vantaggio è comunque alla portata della ricerca esaustiva. La disuguaglianza è utile quando $c$, $\delta$ e il tempo aggiunto sono piccoli rispetto alle risorse considerate realistiche.
```

## Problema: Blocchi da 64 bit {#blocchi}

Un cifrario con blocchi di 64 bit cifra in modo a concatenamento una connessione lunga. Il lettore dica dopo quanti dati, in byte, una coincidenza fra due blocchi cifrati diventa probabile come un mezzo; quante coincidenze ci si attendono nei 785 gigabyte dell’attacco Sweet32; e quanti dati servirebbero per lo stesso effetto con blocchi di 128 bit.

```svolgimento
**La prima coincidenza.** Per il limite del compleanno la probabilità arriva a un mezzo dopo circa $1{,}18 \cdot 2^{32} \approx 5{,}1 \cdot 10^9$ blocchi da 8 byte, cioè circa 40 gigabyte.

**I 785 gigabyte.** Sono circa $9{,}8 \cdot 10^{10}$ blocchi, e il numero atteso di coppie coincidenti è $q^2 / 2^{65} \approx 260$. Ogni coincidenza rivela la somma di due blocchi in chiaro, e l’attacco ne ha bisogno di molte perché solo alcune riguardano il cookie e un blocco noto.

**Con 128 bit.** La prima coincidenza diventa probabile dopo circa $2^{64}$ blocchi da 16 byte, cioè $2^{68}$ byte, 256 exbibyte: nessuna connessione e nessuna chiave cifrano tanto. Il termine della Proposizione 2 resta trascurabile per ogni uso realistico.
```
