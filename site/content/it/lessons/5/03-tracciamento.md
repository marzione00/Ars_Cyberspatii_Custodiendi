---
titolo: Tracciamento e consenso
obiettivo: Descrivere come un terzo incorporato in molti siti riconosca lo stesso browser ovunque, dimostrare quanta parte della navigazione una coalizione di tracciatori riunisce in un profilo e perché la divisione dei cookie per sito la riduce a un solo sito, ed esaminare il consenso che la legge europea richiede e il modo in cui i banner lo raccolgono.
simbolo: traccia
fonti: S. Englehardt, A. Narayanan, Online Tracking: A 1-million-site Measurement and Analysis, ACM CCS, 2016 | S. Englehardt, D. Reisman, C. Eubank, P. Zimmerman, J. Mayer, A. Narayanan, E. W. Felten, Cookies That Give You Away: The Surveillance Implications of Web Tracking, WWW, 2015 | Directive 2002/58/EC, Art. 5(3), as amended by Directive 2009/136/EC | Regulation (EU) 2016/679, Art. 4(11) and Recital 32 | CJEU, Case C-673/17, Planet49, 2019 | EDPB, Guidelines 05/2020 on consent under Regulation 2016/679, 2020 | C. Matte, N. Bielova, C. Santos, Do Cookie Banners Respect my Choice?, IEEE S&P, 2020 | M. Nouwens, I. Liccardi, M. Veale, D. Karger, L. Kagal, Dark Patterns after the GDPR: Scraping Consent Pop-ups and Demonstrating their Influence, CHI, 2020
---
In un piccolo paese il fornaio sa che compro il pane integrale, l’edicolante sa quali giornali leggo, il ferramenta sa che sto ridipingendo una stanza. Nessuno di loro conosce la mia giornata. Supponiamo però che in ogni negozio lavori, dietro il bancone, un commesso della stessa agenzia, e che i commessi si scambino ogni sera ciò che hanno visto. L’agenzia possiede allora un ritratto che nessun negozio possiede e che nessuno ha mai disegnato per intero: esiste a un livello superiore a quello dei negozi, come la conoscenza di un formicaio esiste a un livello superiore a quello delle singole formiche. Sul web l’agenzia esiste, e i suoi commessi si chiamano tracciatori.

Ogni pagina che incorpora una risorsa di terzi, un’immagine, un programma pubblicitario, un pulsante per la condivisione, invia a quel terzo una richiesta, e con essa l’indirizzo della pagina e i cookie che il terzo ha lasciato nel browser. Se lo stesso terzo è incorporato in molti siti, il suo cookie lo accompagna ovunque: è un **tracciatore**, e il cookie di terza parte gli permette di riconoscere lo stesso browser su siti che non hanno nulla in comune. Nella misura che Steven Englehardt e Arvind Narayanan condussero nel gennaio 2016 sul milione di siti più visitati, i terzi presenti su almeno due siti erano più di 81 000, ma soltanto 123 comparivano su più dell’1% dei siti, e sei organizzazioni, fra cui Google, Facebook, Twitter e Amazon, su più del 10%.

## La sincronizzazione {#sincronizzazione}

Due tracciatori possono scambiarsi gli identificativi. Il primo fa caricare al browser una risorsa del secondo, con il proprio identificativo scritto nell’indirizzo; il secondo, che riceve insieme il proprio cookie, registra la corrispondenza. È la **sincronizzazione dei cookie**, e da quel momento i due profili sono uno solo. Nella misura del 2016 si sincronizzavano con almeno un altro terzo 45 dei 50 terzi più diffusi, 85 dei primi 100, 157 dei primi 200 e 460 dei primi 1000; il cookie più promiscuo veniva passato a 82 altri terzi, presenti insieme su 752 dei mille siti più visitati. L’anno prima Englehardt, con Dillon Reisman, Christian Eubank, Peter Zimmerman, Jonathan Mayer, Narayanan e Edward Felten, aveva mostrato che perfino un osservatore passivo della rete, collegando le visite che condividono un cookie del traffico in chiaro e poi i collegamenti fra loro, ricostruisce dal 62 al 73% della navigazione di un utente tipico.

Il fenomeno si lascia ridurre a un modello. L’utente visita $k$ siti diversi; una coalizione di $c$ tracciatori, che sincronizzano i loro identificativi, è presente su ciascun sito con probabilità $q$ per ogni tracciatore, indipendentemente. Ci chiediamo quale frazione delle visite il profilo più grande della coalizione contenga.

**Proposizione 1.** Con i cookie comuni a tutti i siti, il profilo della coalizione contiene in media una frazione $1 - (1-q)^c$ delle visite, e nessun modo di collegare le visite attraverso i cookie dei $c$ tracciatori ne raccoglie di più. Con i cookie divisi per sito, nessun profilo copre più di un sito su $k$.

*Dimostrazione.* Un tracciatore assente da un sito non riceve alcuna richiesta da quella pagina, dunque una visita può entrare in un profilo soltanto se almeno uno dei $c$ tracciatori è presente sul sito. Per l’indipendenza, nessuno è presente con probabilità $(1-q)^c$, e per la linearità della media la frazione attesa delle visite raggiungibili è $1 - (1-q)^c$. Con i cookie comuni ogni tracciatore presenta lo stesso identificativo su tutti i siti, e la sincronizzazione unisce gli identificativi dei tracciatori: tutte le visite raggiungibili finiscono nello stesso profilo, che raggiunge così il massimo. Con i cookie divisi, il browser conserva per ogni tracciatore un cookie distinto per ogni sito principale; gli identificativi che lo stesso tracciatore riceve su due siti diversi sono indipendenti, e la sincronizzazione unisce soltanto quelli presentati nella stessa pagina. Le visite a due siti diversi non condividono dunque alcun identificativo, e nessun profilo ne contiene più di uno.

∎

```esperimento nome=tracciamento
La frazione delle visite che il profilo più grande riunisce, al crescere dei tracciatori alleati. Con i cookie divisi per sito la curva resta a un sito su quelli visitati.
```

## La divisione e l’impronta {#impronta}

Safari blocca per impostazione predefinita tutti i cookie di terza parte dalla versione 13.1, del 24 marzo 2020; Firefox assegna a ogni sito un contenitore di cookie separato, con la protezione che chiama totale, attiva per tutti gli utenti dei computer dal 14 giugno 2022. La Proposizione 1 dice che cosa queste scelte ottengono, e insieme ne segna il limite, perché parla di cookie. Un tracciatore può riconoscere un browser senza conservarvi nulla, calcolandone un’**impronta** dalle caratteristiche, per esempio dal modo in cui disegna un’immagine su una tela grafica. Nel 2016 Englehardt e Narayanan trovarono l’impronta ricavata dalla tela su 14 371 siti, l’1,6% del milione, e nel 98,2% dei casi a calcolarla era un programma di terzi. L’impronta attraversa la divisione per sito, perché non richiede memoria e resta la stessa su ogni sito.

## Il consenso {#consenso}

La legge europea prende la questione dal lato della memoria. La direttiva sulla vita privata nelle comunicazioni elettroniche, all’articolo 5, paragrafo 3, nella forma modificata nel 2009, permette di conservare informazioni nel terminale dell’utente, o di leggere quelle già conservate, soltanto con il suo consenso e dopo un’informazione chiara e completa, salvo ciò che è strettamente necessario al servizio richiesto. Il regolamento generale sulla protezione dei dati definisce il consenso come una manifestazione di volontà libera, specifica, informata e inequivocabile, espressa con una dichiarazione o un’azione positiva inequivocabile, e il considerando 32 esclude il silenzio, le caselle già spuntate e l’inattività. Il 1° ottobre 2019 la Corte di giustizia, nella causa Planet49, giudicò non valido il consenso dato con una casella già spuntata, e chiese che l’informazione comprenda la durata dei cookie e l’eventuale accesso di terzi. Nel maggio 2020 il Comitato europeo per la protezione dei dati aggiunse che scorrere una pagina non costituisce in alcun caso consenso, e che il consenso non è libero quando l’accesso al sito dipende dall’accettazione dei cookie.

I banner che raccolgono questo consenso sono stati misurati. Célestin Matte, Nataliia Bielova e Cristiana Santos esaminarono 1426 siti con i banner del quadro di trasparenza e consenso di IAB Europe, trovati fra 28 257 siti europei: 141 registravano un consenso positivo prima che l’utente avesse scelto; dei 508 esaminati più a fondo, 236 presentavano scelte già selezionate, e 27 registravano un consenso positivo anche dopo un rifiuto esplicito. Midas Nouwens e i suoi colleghi raccolsero i banner delle cinque piattaforme più diffuse sui diecimila siti più visitati del Regno Unito, 680 in tutto, e trovarono che soltanto l’11,8% soddisfaceva i requisiti minimi tratti dalla legge europea; in un esperimento con 40 partecipanti, togliere dalla prima pagina il pulsante del rifiuto aumentava il consenso di 22 o 23 punti percentuali, e mettervi controlli separati per ogni scopo lo riduceva da 8 a 20 punti. Il consenso è un confine che la legge traccia, e la forma che prende sulla pagina decide in buona parte da quale lato l’utente si troverà.

## Domanda: Il consenso per prosecuzione {#prosegue}

Un sito mostra un banner con la frase «Proseguendo la navigazione accetti i cookie di profilazione», e prima di qualunque scelta ha già impostato i cookie di tre tracciatori. Il lettore spieghi quali regole viola e perché.

```risposta
**I cookie impostati prima.** La direttiva permette di conservare informazioni nel terminale soltanto dopo il consenso, salvo ciò che è strettamente necessario al servizio: i cookie dei tracciatori non lo sono, e impostarli prima della scelta è lo stesso comportamento che Matte, Bielova e Santos trovarono in 141 siti.

**La navigazione come consenso.** Il regolamento chiede una dichiarazione o un’azione positiva inequivocabile, e il considerando 32 esclude l’inattività; il Comitato europeo ha precisato nel 2020 che scorrere una pagina non costituisce in alcun caso consenso. Proseguire la navigazione non manifesta alcuna volontà.

**L’informazione.** Secondo la sentenza Planet49 l’utente deve conoscere anche la durata dei cookie e l’eventuale accesso di terzi, che la frase del banner non menziona.
```

## Problema: Sei organizzazioni {#coalizione}

Ogni tracciatore alleato è presente sul 10% dei siti, indipendentemente dagli altri, e l’utente visita 50 siti. Con la Proposizione 1, il lettore calcoli la frazione media della navigazione riunita da una coalizione di uno, cinque e venti tracciatori, e quanti ne servono per il 90%. Se le sei organizzazioni presenti su più del 10% dei siti si sincronizzassero, quale frazione raccoglierebbero almeno? Quanti tracciatori servono per arrivare al 62% di Englehardt e dei suoi colleghi? Che cosa cambia con i cookie divisi per sito?

```svolgimento
**Uno, cinque, venti.** La frazione è $1 - 0{,}9^c$: $0{,}1$ con un tracciatore, $1 - 0{,}9^5 \approx 0{,}410$ con cinque, $1 - 0{,}9^{20} \approx 0{,}878$ con venti.

**Il 90%.** Serve $0{,}9^c \le 0{,}1$, cioè $c \ge \ln 0{,}1 / \ln 0{,}9 \approx 21{,}85$: bastano 22 tracciatori, con cui la frazione è circa $0{,}902$.

**Le sei organizzazioni.** Con presenza esattamente del 10% la frazione sarebbe $1 - 0{,}9^6 \approx 0{,}469$; poiché ciascuna è presente su più del 10% dei siti e la frazione cresce con la presenza, è un valore minimo.

**Il 62%.** Serve $0{,}9^c \le 0{,}38$, cioè $c \ge \ln 0{,}38 / \ln 0{,}9 \approx 9{,}18$: con 9 tracciatori la frazione è circa $0{,}613$, con 10 circa $0{,}651$.

**I cookie divisi.** Nessun profilo copre più di un sito su 50, cioè una frazione di $0{,}02$, per quanti tracciatori si alleino.
```
