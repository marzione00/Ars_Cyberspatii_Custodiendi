---
titolo: Lo scambio di chiavi e il logaritmo discreto
obiettivo: Distinguere le tre ipotesi sul logaritmo discreto e dimostrare perché la più forte cade nel gruppo sbagliato, seguire gli algoritmi generici con la loro dimostrazione e misurarne il costo, e capire perché i gruppi dei numeri e quelli delle curve ellittiche chiedono chiavi tanto diverse.
simbolo: scambio
fonti: D. Shanks, Class Number, a Theory of Factorization and Genera, Proceedings of Symposia in Pure Mathematics 20, 1971 | J. M. Pollard, Monte Carlo Methods for Index Computation (mod p), Mathematics of Computation 32, 1978 | S. C. Pohlig, M. E. Hellman, An Improved Algorithm for Computing Logarithms over GF(p), IEEE Transactions on Information Theory 24 (1), 1978 | T. ElGamal, A Public Key Cryptosystem and a Signature Scheme Based on Discrete Logarithms, IEEE Transactions on Information Theory 31 (4), 1985 | V. Shoup, Lower Bounds for Discrete Logarithms and Related Problems, EUROCRYPT, 1997 | C. H. Lim, P. J. Lee, A Key Recovery Attack on Discrete Log-based Schemes Using a Prime Order Subgroup, CRYPTO, 1997 | D. Adrian et al., Imperfect Forward Secrecy: How Diffie-Hellman Fails in Practice, ACM CCS, 2015 | D. J. Bernstein, Curve25519: New Diffie-Hellman Speed Records, PKC, 2006 | NIST SP 800-57 Part 1, Rev. 5, 2020 | NIST FIPS 203, 2024 | R. Anderson, Security Engineering, 3rd ed., 2020, §§5.7.2, 5.7.3
---
La lezione sullo scambio di Diffie e Hellman, nel modulo 1, ha trattato la difficoltà del logaritmo discreto come una regola simbolica: chi non conosce un esponente non sa toglierlo. La regola è un’ipotesi, e nella crittografia computazionale si scrive con precisione, perché ne esistono più versioni e non sono equivalenti. Sia $G$ un gruppo ciclico di ordine $q$ generato da $g$. Il problema del **logaritmo discreto** chiede, dato $g^x$, di trovare $x$. Il problema **calcolativo di Diffie e Hellman** chiede, dati $g^a$ e $g^b$, di calcolare $g^{ab}$. Il problema **decisionale** chiede di distinguere la terna $(g^a, g^b, g^{ab})$ da una terna $(g^a, g^b, g^c)$ con $c$ casuale, nel senso del gioco della prima lezione.

Le tre ipotesi sono in ordine di forza. Chi sa calcolare i logaritmi ricava $a$ da $g^a$ e calcola $g^{ab}$; chi sa calcolare $g^{ab}$ lo confronta con il terzo elemento e decide. Dunque se il decisionale è difficile lo è anche il calcolativo, e se questo è difficile lo è il logaritmo. Lo scambio ha bisogno almeno della difficoltà del calcolativo, perché chi ascolta non ricavi la chiave; quando la chiave serve a cifrare, ha bisogno di quella del decisionale, perché chi ascolta non sappia nulla della chiave, neppure un bit, ed è il senso della sicurezza semantica. Taher ElGamal ne trasse nel 1985 uno schema di cifratura a chiave pubblica: chi cifra sceglie un esponente $k$, invia $g^k$ e moltiplica il messaggio per $y^k$, dove $y = g^x$ è la chiave pubblica. Lo schema supera il gioco dell’indistinguibilità esattamente quando il problema decisionale è difficile nel gruppo, e la firma della lezione precedente ne usa la stessa struttura.

La distinzione conta anche per la **segretezza in avanti**, che la lezione sul protocollo TLS 1.3 ha descritto: se ogni connessione usa esponenti nuovi, poi cancellati, chi in seguito ruba le chiavi di lungo periodo non ricava le chiavi delle connessioni passate. La proprietà vale soltanto se nel frattempo nessuno ha saputo risolvere il problema calcolativo nel gruppo usato, e il paragrafo sul calcolo dell’indice mostra che questa condizione dipende dal gruppo più che dalla lunghezza delle chiavi.

## Il gruppo sbagliato {#gruppo}

Lo scambio descritto nel 1976 lavorava nel gruppo dei numeri da $1$ a $p - 1$ moltiplicati modulo un primo $p$, con un generatore $g$ dell’intero gruppo.

**Proposizione 1.** In quel gruppo il problema decisionale è facile: un avversario lo vince con vantaggio $1/2$.

*Dimostrazione.* Un generatore dell’intero gruppo non è un quadrato modulo $p$, e per il criterio di Eulero $g^x$ è un quadrato se e soltanto se $x$ è pari. Il simbolo di Legendre, che dice se un numero è un quadrato, si calcola in tempo polinomiale, per esempio come $y^{(p-1)/2} \bmod p$, che vale $1$ per i quadrati e $p - 1$ per gli altri numeri. L’avversario ricava così la parità di $a$ e di $b$, e quindi quella di $ab$, che è pari se uno dei due lo è; poi controlla se il terzo elemento ha la parità attesa. Se la terna è $(g^a, g^b, g^{ab})$ il controllo riesce sempre. Se il terzo elemento è $g^c$ con $c$ casuale, riesce con probabilità $1/2$. Rispondendo «vera» quando il controllo riesce, l’avversario vince con probabilità $1 \cdot \frac{1}{2} + \frac{1}{2} \cdot \frac{1}{2} = \frac{3}{4}$, e il vantaggio è $2 \cdot \frac{3}{4} - 1 = \frac{1}{2}$.

∎

È lo stesso fenomeno del simbolo di Jacobi nell’RSA della prima lezione: un’informazione parziale che passa intatta. Il rimedio è lavorare in un sottogruppo di ordine primo $q$, per esempio quello dei quadrati modulo un primo $p = 2q + 1$: lì ogni elemento è un quadrato, il simbolo non dice nulla, e non si conosce alcun altro modo di vincere il gioco.

## Gli algoritmi generici {#generici}

Un algoritmo **generico** usa il gruppo soltanto attraverso le sue operazioni, moltiplicare e confrontare, senza guardare come sono rappresentati gli elementi. Il più semplice prova $g^0, g^1, g^2, \dots$ finché incontra $g^x$, e richiede in media circa $q/2$ moltiplicazioni. Daniel Shanks pubblicò nel 1971 un metodo molto più rapido.

**Proposizione 2.** Sia $m = \lceil \sqrt{q} \rceil$. Si calcolano i **passi piccoli** $g^0, g^1, \dots, g^{m-1}$ e li si conserva in una tabella; poi si calcolano i **passi grandi** $y, \, y g^{-m}, \, y g^{-2m}, \dots$ finché uno di essi è nella tabella. Se $y g^{-im} = g^j$, allora $x = im + j$. Il metodo trova sempre il logaritmo con al più $2m$ operazioni.

*Dimostrazione.* Ogni $x$ fra $0$ e $q - 1$ si scrive come $x = im + j$ con $0 \le j < m$, e poiché $q \le m^2$ si ha anche $0 \le i < m$. Al passo grande di indice $i$ si ottiene $y g^{-im} = g^{x - im} = g^j$, che è nella tabella; dunque il metodo si ferma al più dopo $m$ passi grandi, e ogni elemento trovato nella tabella dà un esponente corretto. Le operazioni sono $m$ per la tabella e al più $m$ per i passi grandi.

∎

Con $x$ uniforme l’indice $i$ è circa uniforme fra $0$ e $m - 1$, e il metodo richiede in media circa $m + m/2 = 1{,}5\sqrt{q}$ operazioni, contro le $q/2$ della ricerca esaustiva. L’esperimento calcola logaritmi nel gruppo dei numeri modulo il più grande primo minore di $2^n$, con entrambi i metodi, e riporta in scala logaritmica il numero medio di operazioni.

```esperimento nome=logaritmo
Il numero medio di operazioni del gruppo per calcolare un logaritmo, come esponente di 2, con la ricerca esaustiva e con i passi piccoli e grandi. La prima retta sale di un’unità per ogni bit del modulo, la seconda di mezza unità.
```

Le misure stanno sulle due rette previste: con un modulo di 20 bit la ricerca esaustiva richiede circa mezzo milione di operazioni, i passi piccoli e grandi circa millecinquecento, e il rapporto raddoppia a ogni due bit. Il metodo di Shanks paga la velocità con la memoria: la tabella ha $\sqrt{q}$ elementi. John Pollard mostrò nel 1978 come ottenere lo stesso tempo con una memoria trascurabile, con il metodo rho già incontrato nella lezione sulle funzioni di impronta. Si percorre il gruppo con passi pseudocasuali che conservano una scrittura di ogni elemento nella forma $g^u y^v$; per il limite del compleanno il cammino ritorna su sé stesso dopo circa $\sqrt{q}$ passi, e due scritture dello stesso elemento, $g^u y^v = g^{u'} y^{v'}$, danno l’equazione lineare $u + vx \equiv u' + v'x \pmod{q}$, da cui si ricava $x$. Stephen Pohlig e Martin Hellman osservarono lo stesso anno che, se l’ordine del gruppo si scompone in fattori piccoli, il logaritmo si calcola separatamente modulo ciascun fattore e si ricompone: il costo dipende allora dalla radice del fattore primo più grande, ed è la seconda ragione per lavorare in un gruppo di ordine primo. Victor Shoup dimostrò nel 1997 che nessun algoritmo generico fa meglio: per riuscire con probabilità costante deve eseguire un numero di operazioni dell’ordine di $\sqrt{q}$. I metodi di Shanks e di Pollard sono dunque ottimi fra i generici, e un gruppo di ordine $q$ offre al più $\frac{1}{2} \log_2 q$ bit di sicurezza.

## Gli algoritmi che guardano dentro il gruppo {#indice}

Nel gruppo dei numeri modulo $p$ gli elementi sono numeri, e i numeri si scompongono in fattori primi. Gli algoritmi del **calcolo dell’indice** sfruttano questa struttura: raccolgono relazioni fra i logaritmi dei primi piccoli e poi esprimono ogni elemento con quei primi. Il più efficiente, il crivello dei campi di numeri, ha un costo subesponenziale nella lunghezza di $p$, molto minore di $\sqrt{q}$. Gran parte del suo lavoro dipende soltanto da $p$ e si può fare una volta per tutte.

David Adrian e i suoi colleghi ne trassero le conseguenze nel 2015 con l’attacco Logjam. Dopo un calcolo preliminare di una settimana per un gruppo di 512 bit, calcolavano un logaritmo arbitrario in circa un minuto. Il dato decisivo era la condivisione: l’82% dei server ancora disposti a usare gruppi di 512 bit ne usava uno solo, e un intermediario poteva costringere una connessione a scegliere quel gruppo, residuo delle norme sull’esportazione degli anni Novanta. Gli autori stimarono che il calcolo preliminare per un gruppo di 1024 bit fosse alla portata di uno Stato, e che uno solo di quei gruppi avrebbe permesso di ascoltare il 18% dei siti HTTPS più visitati. Il NIST considera oggi equivalenti a 128 bit di sicurezza i gruppi modulo un primo di 3072 bit.

Sulle **curve ellittiche** ben scelte non si conosce alcun calcolo dell’indice, e il miglior attacco resta quello generico. Una curva con un gruppo di ordine circa $2^{256}$ offre perciò circa 128 bit di sicurezza con elementi di 256 bit, contro i 3072 bit del gruppo dei numeri. Anderson indica proprio le chiavi più corte e i calcoli più rapidi come la prima ragione della loro diffusione, dalle carte di pagamento a Bitcoin. Entrambi i gruppi cadono di fronte a un calcolatore quantistico abbastanza grande, che con l’algoritmo di Shor calcola i logaritmi discreti in tempo polinomiale; Ars Computandi Quantica ne tratta il funzionamento. Per questo il NIST ha normato nel 2024 ML-KEM, uno scambio basato sui reticoli, che i protocolli cominciano a usare insieme allo scambio sulle curve, così che la chiave resti segreta finché regge almeno uno dei due.

## Significato e limiti {#limiti}

Il risultato di Shoup riguarda soltanto gli algoritmi generici, e il calcolo dell’indice mostra che un gruppo concreto può offrire scorciatoie. Nessuno sa dimostrare che il logaritmo discreto sia difficile in alcun gruppo: una dimostrazione di questo tipo, per un problema la cui soluzione si verifica in tempo polinomiale, implicherebbe che P è diverso da NP. La sicurezza dello scambio è perciò relativa a un’ipotesi, sostenuta da decenni di tentativi falliti e dalla conoscenza degli algoritmi migliori. Lo stesso vale per la scelta dei parametri. Le curve normate dal NIST alla fine degli anni Novanta hanno costanti ricavate da semi di cui non si conosce l’origine, e dopo il 2013 il sospetto che qualcuna potesse nascondere una debolezza ha spinto verso curve i cui parametri seguono un criterio pubblico, come Curve25519, proposta da Daniel Bernstein nel 2006 e oggi la più usata negli scambi di TLS 1.3. La difficoltà di un problema è una proprietà matematica; la fiducia in un parametro dipende anche da come è stato scelto.

## Domanda: Un elemento di ordine piccolo {#sottogruppo}

Bob usa per molti scambi lo stesso esponente segreto $b$, in un gruppo modulo $p$ il cui ordine $p - 1$ ha anche fattori primi piccoli, e non controlla i valori che riceve. Mallory gli invia, al posto di $g^a$, un elemento $h$ di ordine $r$ piccolo, e poi riceve da Bob un messaggio autenticato con una chiave ricavata da $h^b$. Si dica che cosa ricava Mallory, come lo ripete, e quali controlli lo impediscono.

```risposta
**Che cosa ricava.** Poiché $h$ ha ordine $r$, l’elemento $h^b$ dipende soltanto da $b \bmod r$ e assume al più $r$ valori. Mallory prova tutti i $b' < r$, ricava la chiave da $h^{b'}$ e controlla l’etichetta del messaggio di Bob: quella giusta le dice $b \bmod r$. Con $r$ piccolo bastano pochi tentativi.

**Come lo ripete.** Ripete l’attacco con elementi di ordini primi diversi $r_1, r_2, \dots$ fra i fattori di $p - 1$, ottiene $b$ modulo ciascuno e ricompone con il teorema cinese del resto, come nell’algoritmo di Pohlig e Hellman. Quando il prodotto dei moduli supera l’ordine di $b$, conosce l’intero esponente. Chae Hoon Lim e Pil Joong Lee descrissero l’attacco nel 1997.

**I controlli.** Si lavora in un sottogruppo di ordine primo $q$ e si controlla che ogni valore ricevuto vi appartenga, per esempio verificando che $y^q = 1$; con un primo $p = 2q + 1$ gli unici elementi di ordine piccolo sono $1$ e $p - 1$, facili da escludere. Usare un esponente nuovo per ogni scambio toglie all’attacco la possibilità di accumulare informazione sullo stesso segreto.
```

## Problema: Tabelle impossibili {#tabelle}

Si stimino tempo e memoria del metodo di Shanks per un gruppo di ordine circa $2^{64}$, con elementi di 8 byte, e si dica perché per un gruppo di ordine circa $2^{256}$ si usa il metodo di Pollard. Con la potenza di calcolo dei minatori di Anderson, $2^{68}$ operazioni in dieci minuti, quanto richiederebbe il metodo di Pollard nel secondo caso, contando $2^{128}$ operazioni? Infine, che cosa cambia se l’ordine del gruppo, pur vicino a $2^{256}$, è un prodotto di primi minori di $2^{32}$?

```svolgimento
**Un gruppo di ordine $2^{64}$.** La tabella ha $m = 2^{32}$ elementi da 8 byte: 32 gibibyte, alla portata di un solo calcolatore. Le operazioni sono in media circa $1{,}5 \cdot 2^{32} \approx 6{,}4 \cdot 10^9$, pochi secondi. Un gruppo di ordine $2^{64}$ offre quindi una sicurezza trascurabile.

**Un gruppo di ordine $2^{256}$.** La tabella avrebbe $2^{128}$ elementi, più di quanti atomi contenga qualsiasi memoria costruibile: il metodo di Pollard, con memoria trascurabile, è l’unica strada generica. Con $2^{128}$ operazioni servono $2^{60}$ intervalli di dieci minuti, circa $2{,}2 \cdot 10^{13}$ anni.

**Un ordine fatto di fattori piccoli.** Con l’algoritmo di Pohlig e Hellman si calcola il logaritmo modulo ciascun fattore primo, con circa $\sqrt{r} \le 2^{16}$ operazioni per fattore. I fattori, contati con la loro molteplicità, sono al più $256$, perché ciascuno vale almeno $2$, e il costo totale resta sotto $256 \cdot 2^{16} \approx 1{,}7 \cdot 10^7$ operazioni, una frazione di secondo: il gruppo, grande quanto quello del caso precedente, non offre alcuna sicurezza. Per questo le norme chiedono un ordine primo, o un fattore primo grande.
```
