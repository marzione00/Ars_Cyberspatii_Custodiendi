---
titolo: Nomi e instradamento
obiettivo: Vedere su quali ipotesi di fiducia reggono l’instradamento fra sistemi autonomi e la risoluzione dei nomi, seguire il dirottamento di YouTube e l’attacco di Kaminsky, dimostrare quanto dura in media la gara di chi avvelena una memoria del DNS, e valutare RPKI, la porta casuale e DNSSEC.
simbolo: rete
fonti: RIPE NCC, YouTube Hijacking: A RIPE NCC RIS case study, 2008 | CERT/CC, Vulnerability Note VU#800113, Multiple DNS implementations vulnerable to cache poisoning, 2008 | ISC, CVE-2008-1447: DNS Cache Poisoning Issue, 2008 | A. Hubert, R. van Mook, RFC 5452, Measures for Making DNS More Resilient against Forged Answers, 2009 | M. Lepinski, S. Kent, RFC 6480, An Infrastructure to Support Secure Internet Routing, 2012 | R. Arends, R. Austein, M. Larson, D. Massey, S. Rose, RFC 4033, DNS Security Introduction and Requirements, 2005 | R. Anderson, Security Engineering, 3rd ed., 2020, §§21.2.1, 21.2.2
---
Immaginiamo un paese in cui i cartelli stradali li pianta chiunque, e nessuno controlla dove portino. I viaggiatori seguono una regola ragionevole: fra due cartelli preferiscono il più preciso, e «Via Roma 12» prevale su «Centro». Un abitante poco scrupoloso, o soltanto distratto, pianta all’uscita dell’autostrada un cartello con l’indirizzo esatto del municipio e una freccia verso casa propria, e da quel momento chi cerca il municipio finisce da lui. Il paese funziona finché tutti piantano cartelli onesti, e la regola del cartello più preciso, pensata per orientare meglio, diventa lo strumento di chi devia. Internet ha al proprio centro un paese di questo genere.

Internet è una federazione di reti, ciascuna sotto un’amministrazione diversa, e due servizi la tengono insieme: l’instradamento, che dice a ogni rete per quale vicino passare per raggiungere un indirizzo, e la risoluzione dei nomi, che traduce un nome in un indirizzo. Entrambi furono progettati fra partecipanti che si conoscevano, e chiedono a ciascuno di credere a ciò che i vicini annunciano. Questa lezione segue le conseguenze di quella fiducia, che il protocollo non verifica.

## L’instradamento fra sistemi autonomi {#bgp}

Le reti che compongono Internet, fornitori, operatori e grandi organizzazioni, si chiamano **sistemi autonomi**, e ciascuno controlla blocchi di indirizzi. Si scambiano le rotte con il protocollo BGP: un sistema annuncia ai vicini i blocchi che sa raggiungere, i vicini lo ripetono ai loro, e ogni router sceglie la via per ciascun indirizzo. Fra due annunci che coprono lo stesso indirizzo prevale quello del blocco più specifico, la regola del prefisso più lungo. Anderson osserva che nessun meccanismo del protocollo controlla la validità di ciò che viene annunciato.

Il 24 febbraio 2008, alle 18:47 di Greenwich, Pakistan Telecom iniziò ad annunciare il blocco 208.65.153.0/24, una parte degli indirizzi di YouTube, eseguendo un ordine del governo di bloccare il sito nel paese. Il suo fornitore PCCW Global ripeté l’annuncio al resto di Internet, e per la regola del prefisso più lungo i router di tutto il mondo cominciarono a mandare in Pakistan il traffico diretto a YouTube. Alle 20:07 YouTube annunciò lo stesso /24, alle 20:18 due /25 ancora più specifici; intorno alle 21 PCCW ritirò gli annunci di Pakistan Telecom. Anderson ricorda anche che nel 2010 China Telecom annunciò oltre centomila rotte non valide, dirottando per diciotto minuti il 15% degli indirizzi di Internet.

La contromisura principale è l’infrastruttura **RPKI**: i registri degli indirizzi firmano certificati che attestano quale sistema autonomo può originare un blocco, e i router possono scartare gli annunci con un’origine non autorizzata. Anderson ne precisa la portata: RPKI intercetta gli errori di configurazione, che causano la maggior parte dei disservizi, e non un avversario capace, che lascia in fondo al percorso il sistema giusto e si inserisce in mezzo.

## La risoluzione dei nomi {#dns}

Un **risolutore** ricorsivo riceve dai programmi le domande sui nomi, interroga i server autorevoli e conserva le risposte in una memoria per un tempo stabilito. La risposta viene accettata se arriva all’indirizzo e alla porta da cui era partita la domanda e se ne ripete l’**identificativo**, un numero di 16 bit. Chi non vede il traffico, ma può spedire pacchetti con un mittente falso, deve quindi arrivare prima del server autorevole e indovinare l’identificativo; se ci riesce, la risposta falsa resta nella memoria e viene servita a tutti.

L’avviso del CERT dell’8 luglio 2008 riassume il problema: con un identificativo casuale di 16 bit occorrono in media 32 768 tentativi. Il limite pratico era che ogni gara riguardava un nome già nella memoria, e una gara persa obbligava ad aspettare la scadenza. Dan Kaminsky osservò che l’avversario può far chiedere al risolutore nomi sempre nuovi, come `a1.example.com`, `a2.example.com`, e così via, ciascuno con una gara nuova, e inserire nella risposta falsa l’indicazione del server autorevole dell’intero dominio: le gare diventano illimitate, e la prima vinta consegna il dominio.

**Proposizione 1.** Se in ogni gara l’avversario invia $k$ risposte con valori distinti fra $S$ possibili, e le gare sono indipendenti, la probabilità di avvelenare la memoria entro $R$ gare è $1 - (1 - k/S)^R$, e il numero atteso di gare fino alla prima vinta è $S/k$.

*Dimostrazione.* Il valore scelto dal risolutore è uniforme fra gli $S$ possibili e indipendente dalle risposte dell’avversario, che ne copre $k$ distinti: la gara è vinta con probabilità $p = k/S$. Le gare sono indipendenti, e la probabilità di perderle tutte e $R$ è $(1-p)^R$; il numero della prima gara vinta segue una legge geometrica di parametro $p$, la cui media è $1/p = S/k$.

∎

```esperimento nome=avvelenamento
La probabilità di avvelenare la memoria del risolutore al crescere delle gare. Con la porta casuale l’avversario deve indovinare anche la porta da cui è partita la domanda.
```

La prima difesa, distribuita da quasi tutti i produttori insieme all’avviso, fu la **porta casuale**: la domanda parte da una porta scelta a caso, e la risposta falsa deve indovinare anche quella. La RFC 5452 la raccomanda come misura per rendere le risposte false meno probabili; se le porte disponibili sono circa $2^{15}$, lo spazio $S$ sale da $2^{16}$ a $2^{31}$, e la curva dell’esperimento si sposta di quindici posizioni a destra. Il CERT e ISC avvertivano però che queste misure non impediscono del tutto l’avvelenamento, perché ne aumentano soltanto il costo, e indicavano in DNSSEC la sola soluzione completa: le risposte firmate dal dominio, che il risolutore verifica, sono valide qualunque sia la via per cui arrivano. Anderson annota che la sua diffusione resta disomogenea, anche perché alcune grandi aziende temono che la crittografia renda più fragile un servizio che deve sempre rispondere.

## Domanda: Il prefisso più specifico {#prefisso}

Un’azienda che possiede il blocco 203.0.113.0/24 riceve l’allarme che un altro sistema autonomo annuncia 203.0.113.0/25 e 203.0.113.128/25. Il lettore spieghi perché il traffico segue l’annuncio estraneo, che cosa può fare l’azienda subito, e che cosa avrebbe fermato l’annuncio con RPKI.

```risposta
**Perché il traffico lo segue.** I due /25 coprono insieme tutto il /24 e sono più specifici: per la regola del prefisso più lungo ogni router che li riceve li preferisce all’annuncio dell’azienda, qualunque sia la lunghezza del percorso. È ciò che accadde a YouTube nel 2008 con un /24 contro un /22.

**Che cosa può fare subito.** Può annunciare anche lei i due /25, come fece YouTube nel 2008, così che a parità di specificità i router scelgano fra i due annunci in base al percorso; deve poi chiedere ai fornitori dell’altro sistema di ritirare gli annunci.

**RPKI.** Un certificato che autorizza soltanto il suo sistema autonomo a originare il /24, con una lunghezza massima di 24, rende non validi i due /25 di origine estranea, e i router che verificano l’origine li scartano. Non fermerebbe un avversario che falsifica il percorso lasciando in fondo il sistema dell’azienda.
```

## Problema: Le gare di Kaminsky {#gare}

Un avversario invia 100 risposte false in ogni gara. Il lettore calcoli la probabilità di avvelenare un risolutore entro 512 gare quando conta soltanto l’identificativo di 16 bit, il numero di gare e di pacchetti che servono per una probabilità di un mezzo, e gli stessi numeri con la porta casuale, cioè con $2^{31}$ combinazioni.

```svolgimento
**Solo l’identificativo.** La probabilità di vincere una gara è $p = 100/65\,536 \approx 0{,}00153$, e per la Proposizione 1 la probabilità entro 512 gare è $1 - (1-p)^{512} \approx 0{,}54$.

**Un mezzo.** Occorre $(1-p)^R \le 1/2$, cioè $R \ge \ln 2 / (-\ln(1-p)) \approx 454$ gare, e quindi circa $45\,400$ pacchetti falsi, che con nomi sempre nuovi si possono spedire di seguito.

**Con la porta casuale.** Ora $p = 100/2^{31} \approx 4{,}7 \cdot 10^{-8}$, e per un mezzo servono circa $1{,}49 \cdot 10^7$ gare e $1{,}49 \cdot 10^9$ pacchetti: un aumento di $2^{15}$ volte, che rende l’attacco evidente e costoso senza renderlo impossibile.
```
