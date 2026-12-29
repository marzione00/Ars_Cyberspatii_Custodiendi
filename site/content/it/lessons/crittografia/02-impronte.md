---
titolo: Funzioni di impronta
obiettivo: Distinguere le tre resistenze che si chiedono a una funzione di impronta, dimostrare il limite del compleanno e misurarlo su SHA-256 accorciata, seguire la costruzione di Merkle e Damgård con la sua dimostrazione, e capire che cosa significa che una funzione ha ceduto.
simbolo: catena
fonti: P. Rogaway, T. Shrimpton, Cryptographic Hash-Function Basics, FSE, 2004 | M. Bellare, P. Rogaway, Random Oracles are Practical, ACM CCS, 1993 | R. Canetti, O. Goldreich, S. Halevi, The Random Oracle Methodology, Revisited, STOC, 1998 | R. C. Merkle, One Way Hash Functions and DES, CRYPTO, 1989 | I. B. Damgård, A Design Principle for Hash Functions, CRYPTO, 1989 | P. C. van Oorschot, M. J. Wiener, Parallel Collision Search with Cryptanalytic Applications, Journal of Cryptology 12 (1), 1999 | M. Stevens, Counter-Cryptanalysis, CRYPTO, 2013 | NIST FIPS 180-4, Secure Hash Standard, 2015 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.3.1, 5.6.1
---
Una domanda per scaldarsi: quante persone devono trovarsi in una stanza perché sia probabile che due compiano gli anni lo stesso giorno? Il lettore risponda d’istinto e tenga a mente la cifra. La risposta corretta, che arriverà fra poco, sorprende quasi tutti, e la sorpresa contiene la ragione per cui un’impronta di 256 bit offre soltanto 128 bit di sicurezza contro un certo genere di attacco.

Una **funzione di impronta** trasforma un messaggio di lunghezza qualsiasi in una stringa di lunghezza fissa, per esempio 256 bit. Anderson la descrive come un oracolo casuale: un folletto chiuso in una scatola annota ogni domanda, e a una domanda nuova risponde lanciando dei dadi, a una già posta con la risposta di allora. Le funzioni vere sono algoritmi pubblici, e il modello dice che cosa si spera che nessuno sappia fare con esse. Servono a conservare le password, a firmare un messaggio firmandone l’impronta, a controllare che un file non sia cambiato, a impegnarsi su un valore senza rivelarlo.

Le richieste sono tre, in ordine di forza crescente. La resistenza alle **controimmagini**: data un’impronta $y$, è difficile trovare un $x$ con $h(x) = y$. La resistenza alle **seconde controimmagini**: dato $x$, è difficile trovare un $x' \neq x$ con la stessa impronta. La resistenza alle **collisioni**: è difficile trovare una coppia qualsiasi di messaggi diversi con la stessa impronta. Phillip Rogaway e Thomas Shrimpton precisarono nel 2004 le definizioni e le relazioni fra esse. La seconda segue dalla terza con un argomento di una riga: chi sa trovare una seconda controimmagine sceglie un $x$ a caso, ne trova un $x'$, e ha una collisione. Il contrario non vale. La prima non segue dalla terza in generale, e si costruiscono esempi artificiali di funzioni resistenti alle collisioni che lasciano trovare controimmagini; per le funzioni che comprimono molto, come quelle in uso, Rogaway e Shrimpton mostrarono che la resistenza alle collisioni la garantisce a meno di una piccola perdita.

Ogni uso chiede una combinazione diversa. Chi vuole impegnarsi su un valore senza rivelarlo, per esempio una previsione, ne pubblica l’impronta insieme a un numero casuale tenuto da parte, e rivela entrambi più tardi: la resistenza alle collisioni gli impedisce di cambiare previsione dopo averla pubblicata, mentre il numero casuale, insieme alla resistenza alle controimmagini, impedisce agli altri di indovinarla prima del tempo. Una firma, invece, regge soltanto se nessuno sa trovare due testi con la stessa impronta, perché chi firma l’uno firma anche l’altro.

## Il compleanno {#compleanno}

Torniamo alla domanda iniziale. Anderson racconta il problema da cui il teorema prende il nome. Un insegnante chiede a una classe di trenta studenti quanto sia probabile che due compiano gli anni lo stesso giorno; quasi tutti la credono piccola, e la probabilità supera invece un mezzo già con ventitré studenti.

**Proposizione 1.** Si estraggono $q$ valori, indipendenti e uniformi in un insieme di $N$ elementi. La probabilità $P$ che due di essi coincidano soddisfa
$$1 - e^{-q(q-1)/2N} \;\le\; P \;\le\; \frac{q(q-1)}{2N}.$$

*Dimostrazione.* Il valore di posto $i + 1$ è diverso dai $i$ precedenti, se questi sono distinti, con probabilità $1 - i/N$. Dunque
$$1 - P = \prod_{i=1}^{q-1} \left(1 - \frac{i}{N}\right) \le \prod_{i=1}^{q-1} e^{-i/N} = e^{-q(q-1)/2N},$$
perché $1 - x \le e^{-x}$ per ogni $x$; ne segue il limite inferiore. Per quello superiore, le coppie di posti sono $q(q-1)/2$, e ciascuna coincide con probabilità $1/N$: la probabilità che coincida almeno una non supera la somma.

∎

La probabilità arriva a un mezzo quando $q(q-1)/2N \approx \ln 2$, cioè per $q \approx 1{,}18 \sqrt{N}$. Con $N = 365$ si ottiene $22{,}5$, e i ventitré studenti di Anderson. Per una funzione di impronta di $n$ bit, modellata come funzione casuale, $N = 2^n$, e una collisione si trova calcolando circa $2^{n/2}$ impronte. Una controimmagine chiede molto di più: ogni tentativo riesce con probabilità $2^{-n}$, e $q$ tentativi riescono con probabilità $1 - (1 - 2^{-n})^q$, che non supera $q / 2^n$. Per questo un’impronta di 256 bit offre 128 bit di sicurezza contro le collisioni e 256 contro le controimmagini.

L’esperimento cerca collisioni e controimmagini sulle prime cifre di SHA-256, la funzione della norma FIPS 180-4, calcolata nel browser sull’indirizzo della prova e su un contatore. Accorciare l’impronta a una ventina di bit rende la ricerca abbastanza breve da ripeterla centinaia di volte.

```esperimento nome=compleanno
La frequenza con cui la ricerca riesce entro un numero dato di impronte, confrontata con la Proposizione 1 per le collisioni e con la probabilità di colpire un bersaglio dato per le controimmagini. La curva delle collisioni sale quando le impronte calcolate si avvicinano alla radice quadrata di quelle possibili, la curva delle controimmagini quando si avvicinano al loro numero.
```

Le misure di un grafico vengono dalle stesse prove, ciascuna proseguita fino alla prima coincidenza, e per questo i punti salgono senza mai scendere. La ricerca dell’esperimento conserva tutte le impronte già calcolate. Paul van Oorschot e Michael Wiener mostrarono come farne a meno: si itera la funzione su sé stessa e si cerca il punto in cui la successione si richiude, come nel metodo rho di Pollard, e più macchine collaborano annotando soltanto le impronte con una forma particolare. La memoria diventa trascurabile e il lavoro resta circa $2^{n/2}$.

## La costruzione di Merkle e Damgård {#merkle}

Le funzioni più usate, da MD5 a SHA-2, nascono da una funzione di compressione $f$, che riceve uno stato di $n$ bit e un blocco del messaggio e restituisce un nuovo stato di $n$ bit. Il messaggio si completa con un bit $1$, con degli zeri e con la sua lunghezza, fino a un numero intero di blocchi $M_1, \dots, M_\ell$; poi si parte da un valore fissato $H_0$ e si calcola
$$H_i = f(H_{i-1}, M_i), \qquad h(M) = H_\ell.$$
La costruzione ha la forma di una ricorsione: l’impronta di un messaggio si ottiene dall’impronta della sua parte iniziale, trattata a sua volta allo stesso modo, fino al valore fissato da cui tutto comincia. Ralph Merkle e Ivan Damgård dimostrarono indipendentemente, nel 1989, che la costruzione conserva la resistenza alle collisioni, e la dimostrazione, come si conviene a una ricorsione, risale la catena un anello alla volta.

**Proposizione 2.** Se la lunghezza del messaggio entra nell’ultimo blocco, ogni collisione di $h$ dà una collisione di $f$.

*Dimostrazione.* Siano $M \neq M'$ con $h(M) = h(M')$, e siano $H_i$ e $H'_j$ gli stati delle due catene, di $\ell$ e $\ell'$ blocchi. Se le lunghezze sono diverse, gli ultimi blocchi sono diversi, e $f(H_{\ell-1}, M_\ell) = f(H'_{\ell'-1}, M'_{\ell'})$ è una collisione di $f$ con argomenti diversi. Se le lunghezze sono uguali si risale dalla fine: all’ultimo passo gli stati finali coincidono; se gli argomenti $(H_{i-1}, M_i)$ e $(H'_{i-1}, M'_i)$ sono diversi la collisione è trovata, altrimenti $H_{i-1} = H'_{i-1}$ e si ripete un passo prima. Poiché $M \neq M'$, prima o poi si incontrano due blocchi diversi, e lì gli argomenti sono diversi.

∎

La lunghezza nell’ultimo blocco non è un dettaglio. Senza di essa, un blocco $B$ con $f(H_0, B) = H_0$, cioè un punto fisso della compressione a partire dal valore iniziale, darebbe la stessa impronta ai messaggi $B$, $BB$, $BBB$ e così via, e la dimostrazione si fermerebbe al caso delle lunghezze diverse, che è proprio quello che la lunghezza risolve.

La proposizione sposta il problema sulla funzione di compressione, che Anderson mostra costruita da un cifrario a blocchi: il blocco del messaggio fa da chiave e lo stato precedente viene sommato al risultato, così che la funzione non si possa invertire. La costruzione ha però un difetto che la proposizione non vede. L’impronta finale è lo stato della catena: la funzione mostra al mondo il punto esatto in cui il suo calcolo si è fermato, e chi la conosce può riprenderlo da lì: conoscendo $h(M)$ e la lunghezza di $M$ calcola l’impronta di $M$ seguito dal completamento e da un testo a sua scelta, senza conoscere $M$. La lezione sull’autenticazione dei messaggi mostra dove questo diventa un attacco. SHA-3, scelta con un concorso del NIST e normata nel 2015, ha una struttura diversa e non ne soffre.

## L’oracolo casuale come ipotesi {#oracolo}

La Proposizione 1 tratta l’impronta come una funzione casuale, e così fanno molte dimostrazioni di schemi pratici. Mihir Bellare e Phillip Rogaway proposero nel 1993 di renderlo un metodo: si dimostra la sicurezza di uno schema supponendo che tutti, avversario compreso, possano soltanto interrogare un oracolo casuale, e poi si sostituisce l’oracolo con una funzione concreta come SHA-256. Il metodo ha dato schemi efficienti, alcuni dei quali sono in uso nelle firme e nella cifratura a chiave pubblica. Ran Canetti, Oded Goldreich e Shai Halevi mostrarono nel 1998 che il passaggio non è garantito: costruirono schemi sicuri nel modello dell’oracolo e insicuri con qualunque funzione concreta. Gli esempi sono artificiali, costruiti con un trucco di autoriferimento parente di quello di Cohen: lo schema esamina la descrizione della funzione che sostituisce l’oracolo e si comporta male proprio quando la riconosce, e nessuno schema in uso è caduto in questo modo; dicono però che una dimostrazione nel modello dell’oracolo riguarda un mondo che non esiste, e che la fiducia nel passaggio è un’ipotesi in più. La lezione sulle dimostrazioni per riduzione torna sulla distinzione.

## Le funzioni che hanno ceduto {#cedute}

Il limite del compleanno è un tetto: una funzione ha ceduto quando si trovano collisioni con meno lavoro. Anderson ripercorre la serie. MD4 cedette nel 1998 per opera di Hans Dobbertin, MD5 nel 2004 per opera di Xiaoyun Wang e dei suoi colleghi, e oggi le sue collisioni si trovano facilmente anche fra messaggi con un formato prestabilito, come i certificati. L’anno seguente Wang, con Yiqun Lisa Yin e Hongbo Yu, ridusse il lavoro per SHA-1 a $2^{69}$ passi, contro i $2^{80}$ del compleanno; nel febbraio del 2017 ricercatori di Amsterdam e di Google pubblicarono una collisione, e nel 2020 Gaëtan Leurent e Thomas Peyrin resero possibili collisioni con prefissi scelti, che permettono di falsificare un certificato con una spesa di qualche decina di migliaia di dollari.

Una collisione con **prefissi scelti** è quella che serve a un falsario: dati due inizi arbitrari, uno innocuo e uno ostile, si aggiungono a ciascuno dei blocchi calcolati apposta perché le due impronte coincidano. Marc Stevens e i suoi colleghi ne costruirono una per MD5 nel 2007, e nel 2008 se ne servirono per ottenere da un’autorità di certificazione un certificato di autorità falso; Microsoft escluse le firme con MD5 per le autorità del proprio programma di certificati radice dal 15 gennaio 2009. Nel 2012 il programma di spionaggio Flame si diffuse come un aggiornamento di Windows firmato con un certificato che sembrava di Microsoft: un servizio di licenze dell’azienda firmava ancora con MD5, e chi scrisse Flame vi ottenne la firma di un certificato innocuo che collideva con quello ostile. Stevens riconobbe nei certificati una variante dell’attacco ancora sconosciuta, con una tecnica che chiamò controcrittoanalisi.

Anderson avverte che la gravità di una collisione dipende dall’uso. Per le prove informatiche dei tribunali, che conservano le impronte dei file sequestrati, una collisione segnalerebbe un tentativo di manomissione e porterebbe a un esame più attento; nelle firme dei certificati, dove l’autorità firma un testo preparato da altri, una collisione basta a ingannare chiunque si fidi dell’autorità.

## Domanda: Un riconoscimento su ventimila persone {#biometria}

Anderson considera un sistema biometrico che confonde due persone scelte a caso con probabilità di una su un milione, e un’università di ventimila persone. Quante coppie di persone vi sono, e quante confusioni ci si attende? Il lettore dica inoltre quante persone bastano perché la prima confusione diventi probabile, e perché il sistema può servire a verificare un’identità dichiarata, mentre non basta a riconoscere una persona fra tutte.

```risposta
**Le coppie.** Le coppie di persone sono $20\,000 \cdot 19\,999 / 2 \approx 2 \cdot 10^8$. Con una probabilità di $10^{-6}$ per coppia, il numero atteso di coppie confuse è circa $200$.

**La prima confusione.** È il problema del compleanno con $N = 10^6$: la probabilità di una confusione arriva a un mezzo per $q \approx 1{,}18 \sqrt{10^6} \approx 1200$ persone, in accordo con Anderson, che parla di poco più di mille iscritti.

**Verificare e riconoscere.** Per verificare un’identità dichiarata il sistema confronta la persona con un solo modello registrato, e sbaglia con probabilità $10^{-6}$. Per riconoscere una persona fra tutte la confronta con ventimila modelli, e le occasioni di errore crescono con il loro numero; nell’insieme delle persone, le coppie crescono con il quadrato, ed è questo che rende inevitabili le confusioni. La stessa distinzione separa le seconde controimmagini, dove l’avversario deve colpire un bersaglio dato, dalle collisioni, dove gli basta una coppia qualsiasi.
```

## Problema: I minatori e SHA-256 {#minatori}

I minatori di bitcoin calcolano impronte SHA-256, e secondo Anderson risolvono in dieci minuti un enigma di 68 bit, cioè trovano un messaggio la cui impronta comincia con 68 zeri. Il lettore dica quante impronte richiede in media l’enigma, quanto tempo occorrerebbe con quella potenza per una collisione di SHA-256 e per una controimmagine trovate per forza bruta, e quanto per una collisione di SHA-1 con i $2^{60}$ calcoli che Anderson attribuisce all’attacco migliore.

```svolgimento
**L’enigma.** Ogni impronta comincia con 68 zeri con probabilità $2^{-68}$, e il numero atteso di tentativi è $2^{68}$: è una controimmagine parziale.

**SHA-256.** Una collisione per forza bruta chiede circa $2^{128}$ impronte, cioè $2^{60}$ intervalli di dieci minuti, circa $2{,}2 \cdot 10^{13}$ anni. Una controimmagine chiede $2^{256}$ impronte, $2^{188}$ intervalli: un numero di anni con più di cinquanta cifre.

**SHA-1.** Con $2^{60}$ calcoli, la stessa potenza impiega dieci minuti divisi per $2^{8}$, poco più di due secondi. Il confronto va preso con cautela, perché i calcoli dell’attacco non sono impronte complete di SHA-256; resta che la distanza fra le due funzioni sta nell’esponente, e un calcolatore più veloce non la riduce.
```
