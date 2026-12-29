---
titolo: Kerckhoffs e la separazione fra metodo e chiave
obiettivo: Ricostruire l’argomento con cui Kerckhoffs separò il metodo di cifratura dalla chiave, darne una forma quantitativa, e distinguere ciò che il principio richiede da ciò che non garantisce.
simbolo: lucchetto
fonti: A. Kerckhoffs, La cryptographie militaire, Journal des sciences militaires 9, 1883, pp. 5–38, 161–191 | P. Guillot, Auguste Kerckhoffs et la cryptographie militaire, BibNum, 2013 | R. Anderson, Security Engineering, 3rd ed., 2020, §§13.2.5, 28.3.3 | D. Coppersmith, The Data Encryption Standard (DES) and its strength against attacks, 1994 | NIST, Advanced Encryption Standard (AES) Development, 1997–2001 | Electronic Frontier Foundation, Cracking DES, 1998 | C. Tomlinson (ed.), Rudimentary Treatise on the Construction of Locks, 1853
---
Una domanda per cominciare, che il lettore può porsi davanti alla porta di casa. Che cosa conviene tenere segreto: il disegno della serratura o la forma della chiave? La risposta sembra ovvia finché si pensa a una sola porta. Diventa meno ovvia, e poi di nuovo ovvia per una ragione diversa, quando le porte sono diecimila, sparse per un paese in guerra, e ogni giorno qualcuna cade in mano al nemico.

Nel gennaio e nel febbraio del 1883 il *Journal des sciences militaires* pubblicò in due parti un articolo intitolato «La cryptographie militaire». L’autore, Auguste Kerckhoffs, era nato nel 1835 a Nuth, nei Paesi Bassi, era diventato cittadino francese nel 1873 e insegnava tedesco alla École des hautes études commerciales di Parigi. Anderson lo considera la prima esposizione di ingegneria crittografica, e la sua regola più nota è all’origine del progetto aperto di Saltzer e Schroeder: la sicurezza di un sistema deve dipendere soltanto dalla chiave.

Ricostruiremo il contesto e i sei requisiti dell’articolo, daremo all’argomento centrale una forma che si può calcolare, vedremo che la chiave è condizione necessaria e non sufficiente, ed esamineremo alcuni sistemi che hanno violato la regola.

## Un esercito e un telegrafo {#contesto}

Kerckhoffs aveva quarantasette anni, e secondo Philippe Guillot si sa poco di come fosse arrivato alla crittografia; i suoi rapporti con il mondo militare restano oscuri. Nella ricostruzione di Guillot, scriveva colpito da due fatti. Gli studiosi del suo tempo raccomandavano per la guerra sistemi che un decifratore esperto avrebbe forzato in meno di un’ora; e nel 1870, durante l’assedio di Parigi, la mancanza di una corrispondenza segreta sicura fra l’esercito della capitale e i generali delle province aveva favorito gli assedianti. Il telegrafo aveva inoltre cambiato il problema. Kerckhoffs distingue un sistema pensato per uno scambio momentaneo di lettere fra poche persone da un metodo destinato a regolare per un tempo illimitato la corrispondenza fra i comandanti di un esercito. Nel primo caso il segreto del metodo è plausibile; nel secondo il metodo è nelle mani di migliaia di persone, sui campi di battaglia, per anni. È la porta di casa che si moltiplica per diecimila.

## Prima di Kerckhoffs {#prima}

La domanda se la conoscenza dei metodi giovi più a chi difende o a chi attacca era più antica. Anderson ricorda che nel 1641 John Wilkins, crittografo di Oliver Cromwell, aveva difeso la scelta di scrivere di cifrari osservando che, se si dovessero nascondere tutte le invenzioni di cui si può abusare, nessuna arte potrebbe essere insegnata. Nel 1853 un trattato sulla costruzione delle serrature, curato da Charles Tomlinson, rispose a chi voleva vietare i libri sull’apertura delle serrature: i ladri, vi si legge, conoscevano quei metodi molto prima che i fabbri ne discutessero, e a ignorarli erano soltanto i clienti. Kerckhoffs portò l’argomento nella crittografia e gli diede una forma operativa, separando ciò che si può rendere pubblico da ciò che deve restare segreto.

## Sei requisiti {#requisiti}

Per il secondo caso l’articolo elenca sei requisiti, che qui si riassumono.

| | Requisito |
|---|---|
| 1 | il sistema deve essere indecifrabile in pratica, se non matematicamente |
| 2 | non deve richiedere il segreto, e deve poter cadere senza danno nelle mani del nemico |
| 3 | la chiave deve potersi comunicare e ricordare senza appunti scritti, e cambiare a volontà dei corrispondenti |
| 4 | il sistema deve potersi applicare alla corrispondenza telegrafica |
| 5 | deve essere portatile, e il suo uso non deve richiedere più persone |
| 6 | deve essere facile da usare, senza tensione mentale né lunghe serie di regole |

Il secondo è quello che porta il nome di Kerckhoffs: «Il faut qu’il n’exige pas le secret, et qu’il puisse sans inconvénient tomber entre les mains de l’ennemi». Gli altri sono altrettanto attuali, e il lettore vi riconoscerà idee che il sito ha già incontrato o incontrerà. Il primo distingue la sicurezza pratica da quella matematica, che Shannon definirà nel 1949 e che la prossima lezione esaminerà. Il terzo descrive la chiave come la parte del sistema che si può sostituire a basso costo. Il quinto e il sesto anticipano di novant’anni l’accettabilità psicologica di Saltzer e Schroeder.

## Il metodo e la chiave {#argomento}

L’argomento del secondo requisito si può scrivere in forma quantitativa, ed è il modo migliore per vedere quanto sia forte. Un metodo usato da $N$ apparati è un segreto condiviso da $N$ custodi.

**Proposizione.** Se ciascun apparato viene catturato in un anno con probabilità $p$, indipendentemente dagli altri e dagli anni precedenti, il metodo resta segreto per $t$ anni con probabilità $(1 - p)^{N t} \le e^{-N p t}$, e il numero atteso di anni fino alla prima cattura, contato l’anno in cui avviene, è compreso fra $1/(Np)$ e $1/(Np) + 1$.

*Dimostrazione.* Il metodo resta segreto se nessuna delle $Nt$ catture possibili avviene, e per l’indipendenza la probabilità è il prodotto $(1 - p)^{Nt}$; la disuguaglianza segue da $1 - p \le e^{-p}$. Ogni anno il metodo viene scoperto con probabilità $q = 1 - (1 - p)^N$, e l’anno della prima cattura ha distribuzione geometrica, con media $1/q$. La disuguaglianza di Bernoulli dà $q \le Np$; da $1 - p \le e^{-p}$ e da $1 - e^{-x} \ge x/(1 + x)$, conseguenza di $e^x \ge 1 + x$, segue $q \ge Np/(1 + Np)$. Dunque $1/(Np) \le 1/q \le 1/(Np) + 1$.
∎

La probabilità decresce con il numero degli apparati, e la durata attesa del segreto è inversamente proporzionale a esso. Una chiave cambiata ogni giorno e diversa per ogni rete è invece condivisa da pochi, e la sua cattura espone un giorno di una rete. Il metodo, una volta noto, si sostituisce soltanto rifacendo o riprogrammando tutti gli apparati e istruendo tutti gli operatori; la chiave si sostituisce domani mattina. La regola di Kerckhoffs chiede dunque di mettere il segreto nella parte del sistema che si può cambiare in fretta, e di progettare il resto supponendo che il nemico lo conosca. Detto in bit: se il metodo è uno di $M$ possibili, scelti in segreto, il suo segreto aggiunge $\log_2 M$ bit alla chiave finché dura; è però una parte della chiave che non si può cambiare, e la prima cattura la azzera per tutti gli apparati insieme. Il problema in fondo alla pagina applica questa forma a numeri concreti.

La stessa scelta permette di valutare il metodo. Un metodo che si suppone noto all’avversario si può pubblicare e sottoporre a chiunque voglia attaccarlo, e la sua resistenza diventa un fatto osservabile; un metodo segreto viene esaminato soltanto da chi lo ha progettato, cioè da chi, avendolo concepito, ne vede meno facilmente i difetti.

## Una chiave non basta {#spazio}

Se tutto, tranne la chiave, è noto all’avversario, questi può provare le chiavi una per una, e il numero delle chiavi deve rendere la prova impraticabile. Il 15 luglio 1998 una macchina costruita dalla Electronic Frontier Foundation per meno di $250\,000$ dollari trovò una chiave del DES, che ne ammette $2^{56}$, dopo 56 ore. Provava circa 88 miliardi di chiavi al secondo, e avrebbe esaurito lo spazio in

$$\frac{2^{56}}{8{,}8 \cdot 10^{10}} \approx 8{,}2 \cdot 10^5 \text{ s} \approx 227 \text{ ore}$$

Uno spazio grande è però necessario e non sufficiente, e l’esempio che lo mostra è uno dei più belli della storia della crittografia. La sostituzione monoalfabetica, che associa a ogni lettera un’altra lettera, ammette $26! \approx 4{,}0 \cdot 10^{26} \approx 2^{88}$ chiavi, più del DES, e si forza a mano contando la frequenza delle lettere, con un metodo descritto già nel IX secolo da al-Kindi. La ragione è che la sostituzione cambia i simboli e lascia intatta la forma. È un isomorfismo: ogni lettera ha la sua immagine, e le relazioni fra le lettere, quali sono frequenti, quali compaiono spesso accanto ad altre, passano intatte dal testo chiaro al testo cifrato. In un testo abbastanza lungo la lettera più frequente del messaggio cifrato corrisponde con buona probabilità alla più frequente della lingua, e ogni lettera identificata restringe le altre. L’attaccante ricostruisce la permutazione un pezzo alla volta, e ogni pezzo si controlla da sé, senza mai scorrere le $26!$ possibilità. Decifrare, qui, significa riconoscere una forma nota sotto un travestimento. Il numero delle chiavi misura soltanto il costo dell’attacco più ingenuo. Il primo requisito riguarda proprio questo: un metodo noto deve resistere, oltre che alla prova di tutte le chiavi, agli attacchi che sfruttano la sua struttura.

## Metodi segreti {#segreti}

La violazione più istruttiva degli ultimi decenni è quella della carta senza contatto Mifare Classic, venduta da NXP. Anderson riferisce che usava un cifrario proprietario, Crypto-1, con una chiave limitata a 48 bit dalle restrizioni all’esportazione degli anni Novanta. Karsten Nohl e alcuni colleghi lo ricostruirono in parte nel 2007 dal circuito del chip; l’anno seguente Flavio Garcia e altri ricercatori di Nimega completarono l’analisi e mostrarono come alterare i biglietti dei trasporti pubblici olandesi. NXP chiese a un tribunale di impedirne la pubblicazione, senza riuscirvi. La carta era installata in decine di migliaia di edifici, e chi la usava si trovò di fronte al costo che Kerckhoffs aveva previsto: per passare a una serratura sicura occorreva sostituire insieme tutte le serrature e tutte le carte, oppure restare con i prodotti successivi della stessa NXP. Il metodo segreto era stato letto direttamente nel silicio, il livello più basso di tutti, dove nessun segreto di carta poteva proteggerlo.

Il caso del DES mostra una forma intermedia. L’algoritmo fu pubblicato per intero, e adottato come norma nel 1977; i criteri con cui erano state scelte alcune sue parti, le tabelle di sostituzione, rimasero segreti. Nel 1994 Don Coppersmith, che aveva partecipato al progetto, rivelò che il gruppo dell’IBM conosceva già nel 1974 la crittanalisi differenziale, descritta pubblicamente da Eli Biham e Adi Shamir soltanto alla fine degli anni Ottanta, e aveva scelto le tabelle per resisterle. Il metodo era pubblico, e la sicurezza non dipendeva dal segreto dei criteri; per vent’anni, però, nessuno poté escludere che le tabelle nascondessero una debolezza voluta, come molti sospettavano.

Il successore del DES è stato scelto applicando il principio anche al progetto. Il NIST annunciò il 2 gennaio 1997 una gara aperta per un algoritmo pubblico e libero da diritti; nell’agosto del 1998 presentò quindici candidati, che la comunità crittografica attaccò per due anni; il 2 ottobre 2000 scelse Rijndael, pubblicato come AES il 26 novembre 2001.

## Significato e limiti {#limiti}

Il principio non vieta di tenere segreto un metodo. Un servizio militare che lo fa aggiunge lavoro all’avversario, e non commette errori se ha valutato il metodo come se fosse noto. Ciò che il principio esclude è che la sicurezza dipenda dal segreto, cioè che la valutazione lo supponga. Anderson conclude che un progetto aperto non è né necessario né sufficiente, e tuttavia spesso utile, perché ciò che conta è quanto lavoro di persone capaci è stato speso per controllarlo e se esse dicono tutto ciò che trovano.

Inteso in senso largo, il principio dice che ogni segreto è un punto in cui il sistema può cedere, e che conviene averne pochi, piccoli, custoditi da poche persone e facili da sostituire. La lezione dei Fondamenti sulla fiducia ne ha mostrato alcune applicazioni. Shannon lo riformulerà supponendo che il nemico conosca il sistema, e farà della chiave l’unica incognita di una teoria matematica del segreto: la regola di un professore di tedesco diventerà un assioma.

## Domanda: Le tabelle del DES {#tabelle}

L’algoritmo del DES era pubblico, mentre i criteri di scelta delle tabelle di sostituzione restarono segreti fino al 1994. Questa scelta violava il principio di Kerckhoffs? Che cosa proteggeva, e quale costo ebbe?

```risposta
Non lo violava. Il principio chiede che la sicurezza non dipenda dal segreto del metodo, e il metodo era interamente noto: chiunque poteva cifrare, decifrare e cercare attacchi. I criteri erano le ragioni di alcune scelte, e la loro conoscenza non avrebbe aiutato a decifrare un messaggio.

Il segreto proteggeva una conoscenza diversa: l’esistenza della crittanalisi differenziale, che l’IBM e, secondo Coppersmith, l’agenzia di sicurezza statunitense volevano tenere per sé. Pubblicare i criteri avrebbe insegnato a tutti un metodo di attacco valido contro altri cifrari.

Il costo fu la fiducia. Per vent’anni chi usava il DES non poté distinguere fra tabelle scelte per resistere a un attacco e tabelle scelte per favorirne uno, e il sospetto accompagnò la norma finché Coppersmith non pubblicò i criteri. La gara per l’AES ha evitato il problema rendendo pubblici i candidati e le analisi che li attaccavano.
```

## Problema: Apparati catturati {#catture}

Un esercito dispone di $N = 10\,000$ apparati cifranti, ciascuno dei quali, indipendentemente, viene catturato con probabilità $p = 10^{-4}$ all’anno. Gli apparati formano 100 reti, ciascuna con una propria chiave che cambia ogni giorno. Il lettore calcoli la probabilità che nessun apparato sia catturato in un anno e il tempo atteso fino alla prima cattura. Confronti poi la frazione del traffico di un anno esposta da una cattura in due casi: se la sicurezza dipende dal segreto del metodo, e la sostituzione di tutti gli apparati richiede sei mesi; se dipende soltanto dalle chiavi. Dica infine a quale requisito corrisponde la differenza.

```svolgimento
**La prima cattura.** La probabilità che nessun apparato sia catturato in un anno è

$$(1 - 10^{-4})^{10^4} \approx e^{-1} \approx 0{,}368$$

e quindi in un anno avviene almeno una cattura con probabilità $0{,}632$. Approssimando le catture con un processo di Poisson, gli apparati insieme ne subiscono in media $Np = 1$ all’anno, e il tempo atteso fino alla prima è di un anno. Nel modello per anni della proposizione, che conta l’anno in cui la cattura avviene, la media è $1/0{,}632 \approx 1{,}58$ anni, fra i limiti $1$ e $2$.

**Il traffico esposto.** Se la sicurezza dipende dal metodo, la cattura lo rivela per tutte le reti, e l’avversario legge tutto il traffico fino alla sostituzione: almeno sei mesi delle 100 reti, cioè metà del traffico dell’anno, oltre a quello registrato prima della cattura. Se dipende soltanto dalle chiavi, la cattura espone al più il giorno corrente della rete a cui l’apparato apparteneva, cioè

$$\frac{1}{365 \cdot 100} \approx 2{,}7 \cdot 10^{-5}$$

del traffico dell’anno, circa $18\,000$ volte meno.

**Il requisito.** La differenza viene dal terzo requisito: la chiave si cambia a volontà dei corrispondenti, e il suo valore si consuma in un giorno. Il secondo requisito chiede che l’apparato catturato, che contiene il metodo, non porti con sé nient’altro.
```
