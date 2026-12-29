# Fonti e riferimenti

Le lezioni citano le fonti primarie nell’intestazione. Questa pagina raccoglie i libri di riferimento, con il punto in cui servono, e il confronto con un elenco generale degli argomenti. Nessun file e nessun brano dei libri si trova nella repository.

## Fonti della lezione su Needham e Schroeder

| Affermazione | Fonte |
|---|---|
| Il protocollo a chiave pubblica del 1978, sette messaggi con il server | R. M. Needham, M. D. Schroeder, *Communications of the ACM* 21 (12), 1978, pp. 993–999 |
| Il modello dell’avversario | D. Dolev, A. C. Yao, *IEEE Transactions on Information Theory* 29 (2), 1983, pp. 198–208 |
| L’analisi con una logica delle convinzioni | M. Burrows, M. Abadi, R. Needham, *Proceedings of the Royal Society of London A* 426, 1989, pp. 233–271 |
| L’attacco, l’esempio della banca, la correzione | G. Lowe, *Information Processing Letters* 56 (3), 1995, pp. 131–133 |
| Il ritrovamento automatico e il passaggio dal sistema piccolo a quello generale | G. Lowe, TACAS 1996, *Lecture Notes in Computer Science* 1055 |
| Il nome va scritto nel messaggio quando serve a interpretarlo | M. Abadi, R. Needham, *IEEE Transactions on Software Engineering* 22 (1), 1996 |
| Indecidibilità con sessioni illimitate | N. Durgin, P. Lincoln, J. Mitchell, A. Scedrov, *Workshop on Formal Methods and Security Protocols*, 1999 |
| NP-completezza con sessioni limitate | M. Rusinowitch, M. Turuani, *14th IEEE Computer Security Foundations Workshop*, 2001 |

## Fonti della lezione su Woo e Lam

| Affermazione | Fonte |
|---|---|
| Il protocollo, e il suo scopo | T. Y. C. Woo, S. S. Lam, *Computer* 25 (1), 1992, pp. 39–52, nella forma riportata da Abadi e Needham, esempio 3.2 |
| Il difetto segnalato da Abadi, il principio di piena informazione, la versione estesa | T. Y. C. Woo, S. S. Lam, *Operating Systems Review* 28 (3), 1994, pp. 24–37, dal sommario; la versione estesa nella raccolta [SPORE](https://lsv.ens-paris-saclay.fr/Software/spore/wooLamPif.html) |
| La prima correzione, la chiusura superflua del quarto messaggio, la versione leggera di Otway e Rees, il quinto principio e la raccomandazione X.509 | M. Abadi, R. Needham, *IEEE Transactions on Software Engineering* 22 (1), 1996, pp. 6–15, esempi 3.2, 5.1, 6.1 e 6.2, nella [copia in rete](https://people.mpi-sws.org/~dg/teaching/lis2014/modules/proverif-b1-abadi96.pdf) |
| L’attacco alla prima correzione da parte di chi viene interpellato da A, l’ultima versione, l’avvertenza sulle sessioni già aperte | R. Anderson, R. Needham, [*Programming Satan’s Computer*](https://www.cl.cam.ac.uk/archive/rja14/Papers/satan.pdf), *Lecture Notes in Computer Science* 1000, 1995, pp. 426–441, §2.4 |
| L’attacco in cui B restituisce il proprio numero, l’attacco a Otway e Rees con le lunghezze dei campi | J. Clark, J. Jacob, [*A Survey of Authentication Protocol Literature*](https://condor.depaul.edu/dmumaugh/readings/handouts/crypto/ClarkJacob1997SurveyAuthentication.pdf), 1997, §§4.2 e 6.3.10 |
| La garanzia dimostrata con Isabelle, e ciò che lascia ignoto | L. C. Paulson, *Journal of Computer Security* 6, 1998; i commenti alla teoria [WooLam](https://isabelle.in.tum.de/website-Isabelle2016/dist/library/HOL/HOL-Auth/WooLam.html) |
| Le etichette bastano a escludere gli scambi di genere | J. Heather, G. Lowe, S. Schneider, *13th IEEE Computer Security Foundations Workshop*, 2000, dal sommario |
| Il procedimento di unificazione | J. A. Robinson, *Journal of the ACM* 12 (1), 1965, pp. 23–41 |

La proposizione sull’ultima versione e la sua dimostrazione sono scritte per la lezione, sul modello delle dimostrazioni di Paulson, che riguardano la versione semplificata. Con due sessioni per ciascun partecipante la ricerca visita 276.417 stati, oltre il limite del laboratorio, e non trova attacchi. Sono scritti per la lezione anche la tabella, il problema della codifica e il primo esercizio. `tests/unit/unread.test.mjs` controlla ogni riga della tabella, l’ultima versione quando ciascuno sostiene entrambe le parti, l’offerta copiata e le due divisioni del problema.

## Fonti della lezione su TLS 1.3

| Affermazione | Fonte |
|---|---|
| SSL 3.0 del novembre 1996, con i nomi degli autori | A. Freier, P. Karlton, P. Kocher, [RFC 6101](https://www.rfc-editor.org/info/rfc6101), 2011 |
| TLS 1.0 nel gennaio 1999 | T. Dierks, C. Allen, [RFC 2246](https://www.rfc-editor.org/info/rfc2246), 1999 |
| Più di una dozzina di attacchi gravi, le correzioni faticose, il controllo delle banche reso impossibile | Anderson, §§5.7.5.2 e 5.7.5.3 |
| La stretta di mano, CertificateVerify e Finished, le etichette delle chiavi, la sequenza nel numero casuale del server, i dati anticipati senza segretezza in avanti e senza garanzia contro la ripetizione, le tre difese, le memorie con falsi positivi, i sette giorni dei biglietti, il rinvio a SIGMA, i profili delle applicazioni e i danni della ripetizione | E. Rescorla, [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446), 2018, §§2, 2.3, 4.1.3, 4.4.3, 4.4.4, 4.6.1, 7.1, 8, E.1 ed E.5 |
| L’approvazione del marzo 2018 e la pubblicazione dell’agosto | [annuncio dell’IESG](https://mailarchive.ietf.org/arch/msg/ietf-announce/IhM9JJHVs_ZeK-_1eaVZrqxbnL8), 21 marzo 2018; [RFC 8446](https://www.rfc-editor.org/info/rfc8446) |
| La sostituzione con un aggiornamento minore | E. Rescorla, [RFC 9846](https://www.rfc-editor.org/rfc/rfc9846.html), luglio 2026, §1.2 |
| Il rinvio dell’elaborazione, il codice 425, l’intestazione Early-Data | M. Thomson, M. Nottingham, W. Tarreau, [RFC 8470](https://www.rfc-editor.org/rfc/rfc8470), 2018, §§3 e 5 |
| L’analisi della bozza 10 per un numero illimitato di sessioni, e l’attacco all’autenticazione del client dopo una ripresa | C. Cremers, M. Horvat, S. Scott, T. van der Merwe, IEEE S&P 2016, dal sommario; S. Scott, [messaggio alla lista del gruppo di lavoro](https://mailarchive.ietf.org/arch/msg/tls/TugB5ddJu3nYg7chcyeIyUqWSbA/), 31 ottobre 2015 |
| I modelli ProVerif e la dimostrazione CryptoVerif della bozza 18 | K. Bhargavan, B. Blanchet, N. Kobeissi, IEEE S&P 2017, dal sommario |
| L’attacco Selfie | N. Drucker, S. Gueron, [eprint 2019/347](https://eprint.iacr.org/2019/347), dal sommario e dall’introduzione; N. Kobeissi, [commento del 2019](https://nadim.computer/posts/2019-04-11-selfie) |
| L’ipotesi che ogni PSK sia nota a un solo client e a un solo server, il confronto con il nome del server | R. Housley, J. Hoyland, M. Sethi, C. A. Wood, [RFC 9257](https://www.rfc-editor.org/info/rfc9257), 2022 |
| Il filtro | B. H. Bloom, *Communications of the ACM* 13 (7), 1970, pp. 422–426 |
| L’età dichiarata del biglietto dentro la parte del primo messaggio autenticata dal binder, calcolato con una chiave ricavata dalla PSK | RFC 8446, §§4.2.11 e 4.2.11.2 |

I programmi riducono TLS 1.3 ai termini che contano per la ricerca: un solo numero casuale per parte, gli elementi del gruppo, la firma su ciò che precede, le chiavi con le etichette dei due versi. Sono scritti per la lezione la proposizione sui dati anticipati con la dimostrazione, il problema, con i suoi numeri, e i due esercizi. `tests/unit/tls.test.mjs` controlla i programmi della lezione e degli esercizi, le varianti citate nel testo, i conti del problema e, con un filtro di Bloom riempito a caso, la stima della probabilità d’errore.

**Passi da non riprendere.** Anderson, §5.7.5.3, data l’approvazione di TLS 1.3 al gennaio 2019: l’IESG lo approvò il 21 marzo 2018, e la RFC 8446 è dell’agosto 2018. Al §5.7.5 attribuisce il protocollo del 1995 a Paul Kocher e Taher ElGamal; la versione 3.0, del 1996, porta secondo la RFC 6101 la firma di Alan Freier, Phil Karlton e Paul Kocher.

## Fonti della lezione sui principi di Saltzer e Schroeder

| Affermazione | Fonte |
|---|---|
| L’articolo del settembre 1975, gli otto principi e i due che si applicano soltanto in parte, l’avvertenza che non sono regole assolute; Glaser nel 1965 e Needham nel 1973; la cassetta di sicurezza e il lancio nucleare; i due vantaggi del privilegio minimo e il bisogno di sapere; la procedura di libreria preferita a quella del nucleo; le parole d’ordine di quattro lettere e il milione di prove al secondo | J. H. Saltzer, M. D. Schroeder, *Proceedings of the IEEE* 63 (9), 1975, pp. 1278–1308, §I.A.3, nella [versione in rete](https://www.cs.virginia.edu/~evans/cs551/saltzer/) |
| Il nome di Glaser, che nell’articolo compare con l’iniziale, e il suo lavoro al Project MAC su Multics | [MIT Museum](https://mitmuseum.mit.edu/collections/person/8729); [multicians.org](https://multicians.org/glaser1967.html) |
| I cinque principi del 1974, tratti da Multics | J. H. Saltzer, *Communications of the ACM* 17 (7), 1974, pp. 388–402, secondo Smith |
| Semplicità e restrizione; root e le copie di sicurezza; il descrittore in Unix; sendmail e il numero 0; CSS nel 1999 | Bishop, §§13.1–13.2 |
| Il file aperto che non si ricontrolla e il controllo a ogni lettura usato raramente; il secondo significato della separazione dei privilegi | Stallings e Brown, §1.4 |
| I principi entrati nella pratica e quelli rimasti indietro, il Libro arancione, i manuali che riportano l’elenco del 1975 | R. E. Smith, *IEEE Security & Privacy* 10 (6), 2012, pp. 20–25, dal sommario e dal [testo](https://comp97109.doc.ic.ac.uk/reading/look-at-1975.pdf) |
| Gli sviluppatori che chiedono più permessi del necessario; l’approvazione di tutti i permessi all’installazione, il 17 e il 3 per cento nel 2012, Android 6 nel 2015 | Anderson, §22.4.1.3 |
| La regola dei cifrari militari | A. Kerckhoffs, *Journal des sciences militaires* 9, 1883; la parte Origini la esaminerà |
| L’organo di maggioranza a tre ingressi | J. von Neumann, *Automata Studies*, Princeton University Press, 1956 |
| La divisione di una chiave in $n$ parti con soglia $k$ | A. Shamir, *Communications of the ACM* 22 (11), 1979, pp. 612–613 |

Sono scritti per la lezione l’argomento sulle due liste in termini di insiemi, il programma del descrittore con le sue tre proprietà, l’esercizio, il problema con i suoi numeri e la lettura della domanda alla luce dei principi. `tests/unit/principles.test.mjs` controlla che la lezione usi il linguaggio dei permessi, le varianti del programma citate nel testo, il conto delle parole d’ordine e, su mille valori casuali, la formula del problema contata caso per caso e il segno di $f(x) - x$.

## Fonti della lezione sul rischio

| Affermazione | Fonte |
|---|---|
| Le decisioni di priorità; la perdita annua attesa adottata dal NIST per gli acquisti dell’amministrazione statunitense; le righe dell’analisi di una banca; le frequenze degli eventi rari come congettura e il prezzo di un’assicurazione come controllo; il metodo del consiglio dell’università di Anderson, con l’esempio da 20 a 16; i consulenti e il bilancio politicamente possibile; gli assicuratori e i rischi correlati | Anderson, §27.2 |
| NotPetya: la data, il servizio di aggiornamento del software di contabilità, le imprese straniere, i danni di Maersk, FedEx e Mondelez, il rifiuto degli assicuratori di Mondelez | Anderson, §2.2.3 |
| Chi custodisce un sistema e chi ne sopporta il danno | Anderson, §8.6 |
| Anello più debole, somma degli sforzi, sforzo migliore; i frutti più bassi e le password deboli | Anderson, §8.6.3, con H. R. Varian, *Economics of Information Security*, Kluwer, 2004, pp. 1–15, e R. Böhme, T. Moore, WEIS 2009, secondo Anderson |
| La causa Judd contro Citibank, la Regulation E, le banche britanniche, olandesi e norvegesi | Anderson, §12.4.3 |
| Il rischio come prodotto di probabilità e costo, le scale qualitative, la tabella dei livelli, le minacce intenzionali | Stallings e Brown, §14.3 |
| Gli alberi di attacco, i nodi AND e OR, i costi sui rami | Stallings e Brown, §1.5; B. Schneier, *Dr. Dobb’s Journal*, dicembre 1999 |
| I tre difetti delle tabelle del rischio | L. A. Cox, *Risk Analysis* 28 (2), 2008, pp. 497–512, dal [sommario](https://econpapers.repec.org/RePEc:wly:riskan:v:28:y:2008:i:2:p:497-512) e da chi lo riassume |
| Il modello, le due famiglie, il limite di $1/e$ | L. A. Gordon, M. P. Loeb, *ACM Transactions on Information and System Security* 5 (4), 2002, pp. 438–457, dal sommario e dalle esposizioni successive |
| L’estensione alle funzioni con logaritmo convesso | Y. Baryshnikov, WEIS 2012, e M. Lelarge, secondo l’esposizione in [arXiv:2207.09497](https://arxiv.org/pdf/2207.09497), §2.3 |
| L’esempio che si avvicina alla metà della perdita attesa | J. Willemson, [WEIS 2006](https://www.econinfosec.org/archive/weis2006/docs/12.pdf) |

Sono scritti per la lezione l’esempio delle due classi che invertono l’ordine, la dimostrazione del limite in quattro passi, l’esempio dell’albero di attacco, il calcolo sulle perdite correlate, la domanda e il problema con i suoi numeri. `tests/unit/risk.test.mjs` controlla la tabella della banca, le classi dell’esempio, il limite di Gordon e Loeb su 800 funzioni casuali delle due famiglie, i numeri del problema, lo scarto delle perdite correlate anche con una simulazione, e i minimi dell’albero.

## Fonti della lezione sulla fiducia

| Affermazione | Fonte |
|---|---|
| Il discorso del premio Turing, i tre passi, la sequenza `\v`, il programma `login`, il compilatore che si riproduce | K. Thompson, *Communications of the ACM* 27 (8), 1984, pp. 761–763, nella [copia in rete](https://inst.eecs.berkeley.edu/~cs161/fa08/papers/p761-thompson.pdf) e secondo Anderson, §21.3.1 |
| La conclusione estesa agli strumenti di compilazione e all’hardware | Anderson, §21.3.1 |
| La valutazione di Multics del 1974 come prima comparsa dell’idea | Anderson, §9.3.4; P. A. Karger, R. R. Schell, ESD-TR-74-193, 1974, secondo D. A. Wheeler |
| La doppia compilazione, la dimostrazione formale, il caso di due compilatori alterati nello stesso modo | D. A. Wheeler, [ACSAC 2005](https://arxiv.org/abs/1004.5548); [tesi di dottorato](https://arxiv.org/abs/1004.5534), George Mason University, 2009, dai sommari; B. Schneier, [commento del 2006](https://www.schneier.com/blog/archives/2006/01/countering_trus.html) |
| La porta nascosta in xz: versioni, sintomi e tempi, systemd, i file di prova, la riga presente soltanto negli archivi | A. Freund, [messaggio alla lista oss-security](https://www.openwall.com/lists/oss-security/2024/03/29/4), 29 marzo 2024 |
| Jia Tan dal 2021, la sollecitazione dell’aprile 2022, le modifiche accettate da solo alla fine del 2022 | M. Lins, R. Mayrhofer, M. Roland, D. Hofer, M. Schwaighofer, [arXiv:2404.08987](https://arxiv.org/abs/2404.08987), 13 aprile 2024 |
| Le centinaia di radici nei browser; DigiNotar e il rifiuto dei browser; le conseguenze per l’amministrazione olandese; Comodo; la trasparenza, il primo registro, Symantec, l’obbligo del 2018 | Anderson, §§21.6 e 7.2.1 |
| DigiNotar: il 10 luglio, i 128 certificati del 19 luglio, la revoca del 29 agosto, circa 300 000 indirizzi, oltre il 99 per cento in Iran | Fox-IT, rapporto preliminare del 5 settembre 2011, nella [copia depositata presso la SEC](https://www.sec.gov/Archives/edgar/data/1044777/000119312511241796/dex992.htm) e secondo i resoconti di stampa |
| Chrome riconobbe il certificato falso | Google, [Security Blog](https://security.googleblog.com/2011/08/update-on-attempted-man-in-middle.html), 29 agosto 2011 |
| Il record CAA e l’obbligo dall’8 settembre 2017 | P. Hallam-Baker, R. Stradling, RFC 6844, 2013; [CA/Browser Forum, Ballot 187](https://cabforum.org/2017/03/08/ballot-187-make-caa-checking-mandatory/) |
| Il Kazakistan nel 2019 e la sovranità | Anderson, nota al §5.7.5 |
| Il vincolo sui nomi dei certificati | D. Cooper e altri, RFC 5280, 2008, §4.2.1.10 |
| La trasparenza dei certificati, l’albero, i prefissi, la divisione con la più grande potenza di 2, il cammino di verifica | B. Laurie, A. Langley, E. Kasper, [RFC 6962](https://www.rfc-editor.org/rfc/rfc6962), 2013, §§1 e 2.1 |

Sono scritti per la lezione la proposizione sulla doppia compilazione nella forma data, il calcolo sull’unione delle autorità, la domanda e il problema con le sue dimostrazioni. `tests/unit/trust.test.mjs` controlla su un modello di compilatori che il confronto riconosce il binario alterato e non quello onesto, e che un secondo compilatore alterato in accordo lo nasconde; il calcolo sulle autorità; e, su alberi costruiti secondo la RFC 6962 con SHA-256 fino a 200 elementi, la profondità, la lunghezza e la validità delle prove e il rifiuto di una prova per un certificato assente.

## Fonti della lezione su Kerckhoffs

| Affermazione | Fonte |
|---|---|
| L’articolo in due parti del 1883, i sei requisiti, il testo francese del secondo | A. Kerckhoffs, *Journal des sciences militaires* 9, 1883, pp. 5–38 e 161–191, nella [riproduzione di F. Petitcolas](https://www.petitcolas.net/kerckhoffs/) e secondo Guillot |
| La nascita, la cittadinanza francese del 1873, l’insegnamento a HEC, l’età, le notizie scarse sui rapporti con i militari; i sistemi forzati in meno di un’ora, l’assedio del 1870, il telegrafo; la distinzione fra lo scambio momentaneo e la corrispondenza dei comandanti | P. Guillot, [*Auguste Kerckhoffs et la cryptographie militaire*](https://core.ac.uk/download/223528396.pdf), BibNum, 2013 |
| La prima esposizione di ingegneria crittografica; Wilkins nel 1641; il trattato sulle serrature del 1853; il progetto aperto né necessario né sufficiente | Anderson, prefazione e §28.3.3, con C. Tomlinson (a cura di), *Rudimentary Treatise on the Construction of Locks*, 1853 |
| Mifare Classic: Crypto-1, i 48 bit, Nohl nel 2007, Garcia e i colleghi di Nimega nel 2008, il tribunale, gli edifici, la sostituzione di serrature e carte | Anderson, §13.2.5 |
| Il DES pubblicato e adottato nel 1977, la crittanalisi differenziale nota all’IBM nel 1974, i criteri segreti fino al 1994 | D. Coppersmith, *IBM Journal of Research and Development* 38 (3), 1994, pp. 243–250; per Biham e Shamir alla fine degli anni Ottanta, le esposizioni successive |
| La macchina della EFF: 15 luglio 1998, meno di 250 000 dollari, 56 ore, 88 miliardi di chiavi al secondo | Electronic Frontier Foundation, [comunicato del 17 luglio 1998](https://www.eff.org/node/92585) e *Cracking DES*, O’Reilly, 1998 |
| La gara per l’AES: 2 gennaio 1997, quindici candidati nell’agosto 1998, Rijndael il 2 ottobre 2000, FIPS 197 il 26 novembre 2001 | NIST, [AES Development](https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/archived-crypto-projects/aes-development) |

Sono scritti per la lezione la forma quantitativa dell’argomento, con la proposizione sulla durata del segreto e la sua dimostrazione, il conto in bit del segreto del metodo, la spiegazione dell’analisi delle frequenze, la domanda e il problema con i suoi numeri. Al-Kindi nel IX secolo è un dato comune alle storie della crittografia, non ricontrollato su una fonte primaria. `tests/unit/kerckhoffs.test.mjs` controlla $26!$ e i suoi bit, la ricerca del DES, i numeri del problema e, con una simulazione, la frazione degli anni senza catture.

## Fonti della lezione su Shannon

| Affermazione | Fonte |
|---|---|
| Il modello: le trasformazioni, le probabilità a priori, il nemico che conosce il sistema; l’equivocazione; la ridondanza; il cifrario casuale e la distanza di unicità; i sistemi ideali; $\log_{10} 26!$ «circa 20», $D$ circa $0{,}7$ cifre decimali e «circa 30 lettere»; l’esperimento fra 20 e 30 lettere, intorno a 27; Vigenère a circa $2d$; la caratteristica di lavoro; diffusione, confusione, prodotti di operazioni che non commutano; la compressione come unico modo di eliminare le statistiche; la nota che data il rapporto al 1946 | C. E. Shannon, *Bell System Technical Journal* 28 (4), 1949, pp. 656–715, nelle copie in rete della [York University](https://www.eecs.yorku.ca/~roumani/book/repo/files/Shannon1949.txt) e della [Carnegie Mellon University](https://www.andrew.cmu.edu//course/18-330/2025s/reading/shannon1949.pdf) |
| Il rapporto del 1° settembre 1945 | C. E. Shannon, memorandum MM-45-110-92, nella [riproduzione in rete](https://evervault.com/papers/shannon.pdf) |
| Il rapporto lungo il doppio, il contenuto degli articoli del 1948 e 1949, la nota sul memorandum futuro, l’ordine fra teoria dell’informazione e crittografia, l’errore su $\log_{10} 26!$ | W. Diffie, [prefazione](https://www.iacr.org/museum/shannon/wdiffie-preface.pdf) all’edizione dell’IACR, 2015, letta in sintesi |
| L’entropia di circa 2,3 bit per lettera con legami entro otto lettere; circa un bit per lettera con legami fino a cento | C. E. Shannon, *Bell System Technical Journal* 30, 1951, pp. 50–64, dal [testo](https://sites.socsci.uci.edu/~rfutrell/teaching/itl-davis/readings/shannon1951prediction.pdf) |
| Il metodo di Kasiski del 1863 | dato comune alle storie della crittografia, non ricontrollato su una fonte primaria |
| CRIME: Rizzo e Duong, ekoparty 2012, la lunghezza delle richieste compresse e il cookie; Kelsey dieci anni prima; la compressione TLS disattivata; BREACH sulle risposte HTTP | Y. Gluck, N. Harris, A. Prado, [*BREACH*](https://css.csail.mit.edu/6.566/2018/readings/breach.pdf), 2013; [Computerworld](https://www.computerworld.com/article/1529279/crime-attack-abuses-ssl-tls-data-compression-feature-to-hijack-https-sessions.html), settembre 2012 |
| TLS 1.3 senza compressione | E. Rescorla, RFC 8446, 2018, §4.1.2 |
| Il cifrario perfetto e il teorema sulla lunghezza della chiave | Ars Computandi Quantica, modulo 0, lezione «Informazione e segretezza» |

Sono scritti per la lezione la proposizione nella forma data e la sua dimostrazione, l’esempio di FKHHU nel cifrario di Cesare, la tabella dei cifrari moderni con l’ipotesi di un bit di informazione per carattere, la stima per Vigenère con legami lunghi, il conto sulle coppie note per un cifrario a blocchi casuale, la domanda e il problema. `tests/unit/shannon.test.mjs` verifica per enumerazione, su una sostituzione di tre simboli con sorgente non uniforme e messaggi fino a cinque simboli, l’identità della dimostrazione e il limite inferiore, e controlla tutti i numeri della lezione.

## Fonti della lezione su Multics e il rapporto Anderson

| Affermazione | Fonte |
|---|---|
| L’incidente di CTSS: il file delle password scambiato con il messaggio del giorno per un errore dell’editor, visibile per un pomeriggio | F. J. Corbató, *Communications of the ACM* 34 (9), 1991, pp. 72–81, secondo Anderson, §3.4.9, e la [citazione](https://www.openwall.com/presentations/Passwords12-The-Future-Of-Hashing/mgp00002.txt) di Openwall; il meccanismo dell’editor in J. H. Saltzer, [CSR-RFC-92](https://web.mit.edu/~saltzer/www/publications/rfc/csr-rfc-092.pdf) |
| CTSS dal 1961, con Marjorie Daggett e Robert Daley | D. Walden, T. Van Vleck (a cura di), [*Compatible Time-Sharing System (1961–1973)*](https://history.computer.org/pubs/2011-06-ctss.pdf), IEEE Computer Society, 2011 |
| Multics dal 1965; Bell Laboratories ritirati nell’aprile 1969; servizio al MIT dall’autunno 1969; Honeywell dal 1970; l’ultimo sito, ad Halifax, spento alla fine di ottobre 2000 | [multicians.org](https://multicians.org/history.html) |
| Multics come ispiratore di Unix; i livelli di Karger e i suoi spostamenti fra sistemi; Ware nel 1967; il rapporto Anderson come origine del monitor di riferimento | Anderson, §§6.3, 9.3.1, 9.3.4, pp. 227–228, 319–320, 323 |
| Liste di controllo degli accessi, otto anelli e cancelli, password cifrate in modo non invertibile; «designed to be securable», non ancora verificato per intero; 2000 moduli, 300 nell’area più protetta, circa 200 righe ciascuno | J. H. Saltzer, *Communications of the ACM* 17 (7), 1974, pp. 388–402, nella [copia](https://www.eecg.utoronto.ca/~yuan/teaching/gradOS/papers/multics.pdf) dell’Università di Toronto |
| Il rapporto Ware: febbraio 1970, Defense Science Board, classificato fino al 10 ottobre 1975, gruppo tecnico presieduto da Glaser | [RAND R-609-1](https://www.rand.org/pubs/reports/R609-1.html) |
| Il gruppo di Glaser e i suoi membri, la lettera al maggiore Schell, l’utente ostile e le botole, i sistemi inadeguati, la sicurezza non aggiungibile in seguito, le squadre di attacco, l’inutilità delle correzioni, le tre condizioni del meccanismo di convalida, il nucleo, lo sviluppo sulla 6180 | J. P. Anderson, ESD-TR-73-51, [vol. I](https://apps.dtic.mil/sti/pdfs/AD0758206.pdf), pp. ii, 1–4, 9–10, 21, e [vol. II](https://apps.dtic.mil/sti/pdfs/AD0772806.pdf), pp. 10–19, nelle copie del DTIC |
| La valutazione: periodo, scopo, il programma che tentava un accesso al minuto per 1100 ore, l’errore dell’istruzione execute e la modifica sul posto, il gestore dei segnali, la tabella 3, il profilo dell’attaccante, la botola con chiave di 72 bit, la botola nel compilatore, le conclusioni | P. A. Karger, R. R. Schell, ESD-TR-74-193, vol. II, 1974, §§1.3, 3.2–3.5, 4, nella ristampa unita all’articolo del 2002 ([copia](https://www.gwern.net/doc/cs/security/2002-karger.pdf)) |
| La botola nella 6180 distribuita al Pentagono e trovata presso la General Motors; Thompson e la citazione corretta; l’anello 0 di 628 kilobyte e la politica di SELinux di 1767; la classe B2 del 1985; l’utilità residua delle prove di penetrazione | P. A. Karger, R. R. Schell, ACSAC 2002, §§2.4, 3.1, 4.1, 6.1 e nota 3 |
| Il limite $N/(e\,t)$ | P. G. Bishop, R. E. Bloomfield, *IEEE Transactions on Reliability* 45 (4), 1996, pp. 550–560; la [versione](https://www.adelard.com/media/zvndcq40/issre96m.pdf) presentata a ISSRE 1996 |
| L’andamento $k/t$ nei sistemi IBM e negli studi successivi, la spiegazione di Brady, Anderson e Ball, l’esempio dell’attaccante e del difensore, i difetti correlati | Anderson, §28.3.1, pp. 1036–1039 |
| Il libro arancione, 15 agosto 1983, e il monitor di riferimento come base delle classi | CSC-STD-001-83, poi DoD 5200.28-STD, 26 dicembre 1985, §6.1 |
| seL4: 8700 righe di C e 600 di assembler, la correttezza rispetto alla specifica, le ipotesi sul compilatore, sull’assembler e sull’hardware | G. Klein et al., [SOSP 2009](https://trustworthy.systems/publications/papers/Klein_EHACDEEKNSTW_09.pdf) |

Sono scritti per la lezione la lettura delle tre condizioni come risposta a tre modi di aggirare la protezione, la dimostrazione della proposizione, il caso logaritmico, le due conseguenze per la sicurezza, la domanda e il conto della chiave di 72 bit. `tests/unit/multics.test.mjs` controlla le righe e le colonne della tabella, il limite su intensità scelte, su intensità casuali e con una simulazione delle prove, il caso logaritmico e tutti i numeri della domanda e del problema.

## Fonti della lezione sulla chiave pubblica

| Affermazione | Fonte |
|---|---|
| La gestione delle chiavi come problema delle forze armate; il rapporto dei Bell Laboratories dell’ottobre 1944 sul rumore aggiunto dal destinatario; il rapporto di Ellis del gennaio 1970 e la dimostrazione di esistenza con le tabelle; Cocks il 20 novembre 1973, $N = PQ$ e $C = M^N \bmod N$; Williamson il 21 gennaio 1974 e il 10 agosto 1976; lo scambio di Diffie e Hellman uguale a quello di Williamson salvo la restrizione a $q$ primo | J. H. Ellis, [*The History of Non-Secret Encryption*](https://www.cryptocellar.org/cesg/ellis.pdf), CESG; il rapporto di Williamson nella [copia](https://webarchive.nationalarchives.gov.uk/ukgwa/20081022185524mp_/http://www.cesg.gov.uk/publications/media/secenc.pdf) degli archivi nazionali britannici; C. Cocks, [presentazione](https://iacr.org/conferences/eurocrypt2008/sessions/CliffordCocks_20080417.pdf) a Eurocrypt 2008 |
| La sezione del GCHQ che progettava i cifrari per il governo e le forze armate | D. Campbell, *Times Higher Education*, «Going to war over prime numbers» |
| La pubblicazione del dicembre 1997, Ellis morto pochi giorni prima | B. Schneier, [*The Secret Story of Non-Secret Encryption*](https://www.schneier.com/essays/archives/1998/04/the_secret_story_of.html), 1998; la data di morte, 25 novembre 1997, dalle biografie correnti |
| Il segreto che impedì l’uso, la distribuzione elettronica delle chiavi nel ministero della Difesa dal 1992, la firma digitale non inventata nel GCHQ | Anderson, cap. 5, p. 205 |
| La proposta di Merkle per il corso di Hoffman nell’autunno 1974, il rifiuto, l’invio alle *Communications of the ACM* nell’agosto 1975, il giudizio del revisore, la pubblicazione dopo quasi tre anni | R. Merkle, [pagina sul 1974](https://www.merkle.com/1974/) |
| Il metodo degli enigmi, gli identificatori e le chiavi ricavati da due chiavi segrete, la soluzione di circa $N/2$ enigmi da parte di chi ascolta, il lavoro che cresce come il quadrato, l’esempio dei 30 bit, la congettura di un metodo esponenziale e la nota sul sistema con Hellman; ricevuto nell’agosto 1975, rivisto nel settembre 1977 | R. C. Merkle, *Communications of the ACM* 21 (4), 1978, pp. 294–299, dalla [copia](https://ralphmerkle.com/1974/PuzzlesAsPublished.pdf) dell’autore |
| Il sistema dello zaino rotto da Shamir nel 1982 | A. Shamir, «A Polynomial Time Algorithm for Breaking the Basic Merkle-Hellman Cryptosystem», FOCS 1982 e Crypto ’82 |
| Impagliazzo e Rudich (STOC 1989), il limite di ordine $n^2$ con un oracolo casuale | B. Barak, M. Mahmoody, [CRYPTO 2009](https://www.iacr.org/archive/crypto2009/56770369/56770369.pdf) e [arXiv:0801.3669](https://arxiv.org/abs/0801.3669) |
| Il cifrario a chiave pubblica, la funzione con botola, la firma digitale | W. Diffie, M. E. Hellman, *IEEE Transactions on Information Theory* 22 (6), 1976, pp. 644–654; la concezione della funzione con botola senza esempi, secondo l’articolo di RSA |
| RSA: ricevuto il 4 aprile 1977; $d$ scelto per primo; l’esempio con $p = 47$, $q = 59$, $d = 157$, $e = 17$ e il blocco 920 che diventa 948; la tabella con l’algoritmo di Schroeppel e un microsecondo per operazione | R. L. Rivest, A. Shamir, L. Adleman, [*Communications of the ACM* 21 (2), 1978](https://people.csail.mit.edu/rivest/Rsapaper.pdf), pp. 120–126 |
| La sfida su *Scientific American* nell’agosto 1977, il premio di cento dollari, i quaranta milioni di miliardi di anni | Stallings e Brown, §2.3; M. Gardner, *Scientific American* 237 (2), 1977 |
| La stima di Rivest per 125 cifre a un nanosecondo, il suo ricordo mancante e l’ipotesi del metodo rho; il 2 aprile 1994; circa 600 contributori e più di 1600 macchine; 4000–6000 MIPS-anni; il crivello quadratico con due grandi primi; la conclusione sui moduli di 512 bit | D. Atkins, M. Graff, A. K. Lenstra, P. C. Leyland, ASIACRYPT 1994, nella [copia](https://people.math.wisc.edu/~nboston/10.1.1.45.8977.pdf) dell’Università del Wisconsin; il valore di RSA-129 e i fattori nell’[annuncio](https://diswww.mit.edu/charon.mit.edu/ca/5422) del 1994 |
| RSA-130 nel 1996 con il crivello dei campi di numeri e circa un quinto del lavoro | Stallings e Brown, §21.4, tabella 21.2 |
| La lettera di Meyer del luglio 1977, il convegno di Ithaca, gli articoli presentati dai relatori | M. B. Wallerstein, in [*Scientific Communication and National Security*](https://www.nationalacademies.org/read/253/chapter/14), National Academies, 1982; Senato degli Stati Uniti, [rapporto](https://www.intelligence.senate.gov/sites/default/files/publications/95nsa.pdf) del 1978 |
| I primi standard post-quantistici del NIST, 13 agosto 2024 | [NIST](https://www.nist.gov/news-events/news/2024/08/announcing-approval-three-federal-information-processing-standards-fips) |

Sono scritti per la lezione la proposizione sugli enigmi nella forma data e la sua dimostrazione, la lettura della botola nei due sensi, la ragione della correttezza di RSA, il sistema di Cocks come caso $e = n$, l’equivalenza fra $(p-1)(q-1)$ e i fattori, la domanda con il confronto fra la stima divulgata e la tabella dell’articolo, e il problema. `tests/unit/publickey.test.mjs` controlla la proposizione esattamente su piccoli casi e con una simulazione, l’esempio di RSA e il sistema di Cocks su ogni messaggio minore di 2773, i fattori di RSA-129 e tutti i numeri della domanda e del problema.

## Fonti della lezione sul verme di Morris

| Affermazione | Fonte |
|---|---|
| Circa 60 000 macchine; la scelta del nome virus; la ricerca dei bersagli; sendmail con il debug attivo nelle distribuzioni di Berkeley e di Sun; fingerd attaccato soltanto sui VAX con 4.3BSD; la fiducia di una macchina in un’altra e non in una proprietà dell’utente; le fasi della ricerca delle password, il dizionario di 432 parole e le 24 474 parole di sistema; il programma di aggancio; nessun dato distrutto, quasi mai l’amministratore; una volta su sette senza controllo e il controllo scritto male; le 17:01:59 nei registri di Cornell e l’avvio dal MIT secondo altri; la correzione di Bostic alle 5:58 di giovedì, la lista *phage* di Spafford; i nodi di posta fermati come grave errore; minimo privilegio, diversità, «chi chiamare», il rimedio e il male secondo Chuck Cole | M. W. Eichin, J. A. Rochlis, IEEE Symposium on Security and Privacy, 1989, nella [copia](https://www.dcs.ed.ac.uk/home/rah/Resources/Security/microscope.pdf) dell’Università di Edimburgo e nelle [pagine](https://web.mit.edu/eichin/www/virus/main.html) del MIT |
| Il nome di interprete dei comandi, le stringhe cifrate, le sedi rimaste collegate che si ripresero prima | Anderson, §21.3.2, pp. 710–711 |
| I file letti per cercare i bersagli; il riuso delle password su altre macchine | Stallings e Brown, §6.4 |
| `gets` e la sovrascrittura dell’indirizzo di ritorno di fingerd | Bishop, §23.3.1, pp. 661–662 |
| Lo studio di Morris e Thompson del 1979 | R. Morris, K. Thompson, *Communications of the ACM* 22 (11), 1979, pp. 594–597, secondo Bishop e Stallings e Brown |
| Quasi 14 000 password e quasi un quarto indovinate | D. V. Klein, 1990, secondo Stallings e Brown, §3.2; Bishop, §12.2.2.3, figura 12-1, parla di 15 000 password da circa 50 sedi, con percentuali per lunghezza che sommano al 24% |
| Morris dottorando al primo anno a Cornell; il costo da 200 a più di 53 000 dollari per installazione; la decisione del 7 marzo 1991 sull’intenzione | *United States v. Morris*, 928 F.2d 504 (2nd Cir. 1991), nella [copia](https://web.mst.edu/canisr/computersandthelaw/cases/morris.pdf) della Missouri University of Science and Technology |
| La condanna nel gennaio 1990, la prima in base alla legge del 1986; la pena del maggio 1990 | *Roanoke Times*, 5 maggio 1990, nell’[archivio](https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1990/rt9005/900505/05050105.htm) del Virginia Tech |
| Il CERT Coordination Center voluto dalla DARPA nel novembre 1988 | Software Engineering Institute, [storia](https://www.sei.cmu.edu/history-of-innovation/fostering-growth-in-professional-cyber-incident-management/) |
| I grafi di attacco | O. Sheyner, J. Haines, S. Jha, R. Lippmann, J. M. Wing, IEEE Symposium on Security and Privacy, 2002 |

Sono scritti per la lezione la lettura degli elenchi di fiducia come mappa, la proposizione sulla raggiungibilità e la sua dimostrazione, la probabilità che una macchina cada per le password, la domanda e il problema. `tests/unit/morris.test.mjs` confronta su grafi casuali l’insieme raggiungibile con un avversario che procede un arco alla volta, simula il dipartimento del problema e ne controlla i numeri.

## Fonti della lezione sulla parola ciberspazio

| Affermazione | Fonte |
|---|---|
| Il titolo di Wiener dal greco *kybernetes*, il regolatore di Maxwell; la conferenza di von Neumann a Pasadena nel settembre 1948 e la descrizione usata due volte; l’esperimento e l’argomento di Cohen; Adleman che suggerisce il nome di virus | Ars Cybernetica, capitoli «Correggere dopo l’errore», «Il gioco della vita» e «Proprio ed estraneo» |
| Il secondo teorema di ricorsione nella forma $e(x) = t(e, x)$ | S. C. Kleene, *Journal of Symbolic Logic* 3 (4), 1938, pp. 150–155; l’enunciato nella forma della lezione in N. Gladychev, «Computer Viruses: The Abstract Theory Revisited», 2020, [arXiv:1912.06510](https://arxiv.org/pdf/1912.06510) |
| La definizione astratta dei virus | L. M. Adleman, CRYPTO 1988, LNCS 403, pp. 354–374, secondo [CryptoDB](https://www.iacr.org/cryptodb/data/paper.php?pubkey=945) |
| I punti fissi infiniti e i virus con discendenti tutti diversi | J.-Y. Marion, [«Viruses in Turing’s Garden»](https://ercim-news.ercim.eu/en91/special/viruses-in-turings-garden), *ERCIM News* 91 |
| Condivisione, transitività dei flussi, generalità dell’interpretazione | F. Cohen, [*Computer Viruses: Theory and Experiments*](https://web.eecs.umich.edu/%7Eaprakash/eecs588/handouts/cohen-viruses.html), 1984, sommario |
| «Burning Chrome» su *Omni*, luglio 1982; la parola come nome di un terminale; la matrice come nome prevalente della rete; *Neuromancer* del 1984 e la «consensual hallucination»; il giudizio di Gibson nel documentario del 2000 | [historyofinformation.com](https://historyofinformation.com/detail.php?id=984); [Fancyclopedia](https://fancyclopedia.org/Cyberspace); voce «Cyberspace» della *SAGE Encyclopedia of New Media*; *Wired*, 23 maggio 2008 |
| 1024 macchine nell’ottobre 1984 e 56 000 nell’ottobre 1988 | M. Lottor, [RFC 1296](https://www.rfc-editor.org/rfc/rfc1296), 1992 |
| La dichiarazione di Barlow dell’8 febbraio 1996 e la legge sulle telecomunicazioni | testo nell’[archivio](https://w2.eff.org/Misc/Publications/John_Perry_Barlow/barlow_0296.declaration.txt) della Electronic Frontier Foundation |
| Il promemoria di Gordon England del 12 maggio 2008 e la sua definizione | N. Shachtman, *Wired*, 23 maggio 2008, nella [copia](https://attrition.org/pipermail/infowarrior/2008-May/003061.html) della lista Infowarrior; Congressional Research Service, RL31787 |
| Il comando del maggio 2010, il dominio della guerra secondo Lynn nell’ottobre 2010, il dominio posseduto soprattutto da privati | American Forces Press Service, [«Cyberspace is the new domain of warfare»](https://www.af.mil/News/Article-Display/Article/115277/cyberspace-is-the-new-domain-of-warfare/) e [«Deputy defense secretary outlines protections for information»](https://www.af.mil/News/Article-Display/Article/118367/deputy-defense-secretary-outlines-protections-for-information) |
| La NATO a Varsavia, 8 luglio 2016 | [NATO](https://www.nato.int/cps/en/natohq/news_133280.htm) |
| Il decreto-legge 14 giugno 2021, n. 82, l’Agenzia per la cybersicurezza nazionale e la forma *cibersicurezza* | [Gazzetta Ufficiale](https://www.gazzettaufficiale.it/eli/id/2021/08/04/21A04841); Camera dei deputati, [dossier AC0537](https://documenti.camera.it/Leg18/Dossier/Pdf/AC0537.Pdf) |

Sono scritti per la lezione la dimostrazione nella forma data, la lettura del programma Python come nastro letto due volte, i casi di $t$, l’argomento sui punti fissi infiniti, il confronto fra le definizioni, la domanda e il problema. `tests/unit/recursion.test.mjs` esegue la costruzione della dimostrazione in un piccolo linguaggio di espressioni interpretato dalla prova, per tre scelte di $t$, e controlla che la riga di Python stampi sé stessa.

## Fonti della lezione sull’autenticazione delle persone

| Affermazione | Fonte |
|---|---|
| Ciò che la persona sa, possiede, è e fa | Stallings e Brown, §3.1 |
| Impronte con sale e funzione lenta | Anderson, §3.4.9.1; Stallings e Brown, §3.2 |
| La soglia, la frequenza di falsa corrispondenza e quella di falsa non corrispondenza | Stallings e Brown, §3.4 |
| Quasi settanta milioni di password di Yahoo! raccolte nel 2011; circa un conto su cento con dieci tentativi; meno di 10 bit contro chi prova in rete e circa 20 contro chi prova sul proprio calcolatore; l’entropia minima e le metriche di indovinamento parziale | J. Bonneau, «The Science of Guessing», IEEE Symposium on Security and Privacy, 2012 |
| Almeno 15 caratteri per una password usata da sola, 8 con un secondo fattore; il limite dei tentativi falliti con tetto di cento consecutivi; il confronto con gli elenchi di password compromesse; il cambio soltanto in caso di furto | NIST, [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), versione finale del luglio 2025 |
| La Web Authentication raccomandata dal W3C il 4 marzo 2019; credenziali legate al sito, origine inserita dal browser | W3C, [annuncio](https://www.w3.org/blog/2019/03/web-authentication-level-1-is-a-w3c-recommendation) e [specifica](https://www.w3.org/TR/webauthn-1/) |
| I consigli delle banche contro i siti contraffatti, aggirati uno dopo l’altro; il rimedio nel progetto | Anderson, §3.4.4.6, pp. 102–103 |

Sono scritti per la lezione la proposizione sull’ordine ottimo dei tentativi e la sua dimostrazione per scambio, il modello del sito contraffatto nel linguaggio dei permessi, l’esercizio, la domanda e il problema. `tests/unit/authentication.test.mjs` confronta la proposizione con la ricerca esaustiva su distribuzioni casuali, controlla i numeri del problema e verifica che togliendo alla soluzione il nome del sito, o lasciando che la firma raggiunga un sito diverso, il sito contraffatto torni ad aprire la sessione.

## Fonti della lezione su liste di accesso e capacità

| Affermazione | Fonte |
|---|---|
| La capacità come riga della matrice, che racchiude l’identità dell’oggetto; senza capacità il processo non sa nominare l’oggetto in modo utile; il descrittore di file come capacità, legato al file anche dopo la cancellazione; Dennis e Van Horn come primi a proporre le capacità | Bishop, §15.2, pp. 390–391 |
| Il termine nel 1966 | J. B. Dennis, E. C. Van Horn, *Communications of the ACM* 9 (3), 1966, pp. 143–155, secondo Bishop |
| Le liste contengono nomi di utenti e non di programmi; i problemi a tre dimensioni; *setuid* e i programmi resi *setuid root*; i descrittori che concedono l’accesso anche dopo un cambio della lista | Anderson, §§6.2.2–6.2.4, pp. 211–215 |
| Il vice confuso come programma che agisce per altri con un’autorità che eccede quella del chiamante | Anderson, §6.4.3, p. 236 |
| Tymshare, circa undici anni prima; il compilatore, il file delle statistiche e la licenza sulla cartella; il file delle fatture sovrascritto; nessuna riga sbagliata; il controllo sul nome che non basta; i quattordici operatori logici; i due padroni; la soluzione con le capacità | N. Hardy, *ACM Operating Systems Review* 22 (4), 1988, pp. 36–38, nella [copia](https://css.csail.mit.edu/6.566/2011/readings/confused-deputy.html) del MIT |
| L’esempio di Heidi e Lou; i tre rimedi, fra cui la distinzione fra leggere e prendere una capacità nel modello *take-grant* | Bishop, §15.2.4, pp. 394–395; W. E. Boebert, 7th DoD/NBS Computer Security Conference, 1984, pp. 291–293 |
| La revoca per indirezione attraverso una tabella | Bishop, §15.2.3, pp. 393–394, che cita D. D. Redell, R. S. Fabry, International Workshop on Protection in Operating Systems, 1974, con il titolo «Selective Revocation and Capabilities» |
| Le capacità accanto alle liste in Windows, FreeBSD e iOS; la regola dell’ospedale, i due archivi amministrativi diventati critici, le tessere con certificati per reparto | Anderson, §6.2.4, p. 215 |
| La modalità a capacità di Capsicum | R. N. M. Watson, J. Anderson, B. Laurie, K. Kennaway, USENIX Security Symposium, 2010 |

Sono scritti per la lezione i due programmi, la proposizione sul vice e la sua dimostrazione, l’esercizio, la risposta alla domanda nella parte sul costo e il problema. `tests/unit/capabilities.test.mjs` confronta su esecuzioni casuali un vice che usa soltanto le capacità ricevute con uno che apre con l’unione delle due autorità, controlla i due esempi, il rimedio di *take-grant* e la soluzione dell’esercizio, e ricostruisce l’albero delle cessioni del problema.

## Fonti della lezione su processi, contenitori e macchine virtuali

| Affermazione | Fonte |
|---|---|
| I due stati dei primi calcolatori IBM; gli anelli di Multics; l’80286 con anelli e porte; la virtualizzazione dell’IBM negli anni Sessanta; VMware ESX e Xen nel 2003; il supporto Intel dal 2006 e il sistema ospite nel proprio livello; il codice del monitor più piccolo come questione da verificare | Anderson, §§6.2.12, 6.3, 6.3.1, pp. 225–229 |
| Il contenitore come processo ospite isolato che condivide il nucleo; spazi dei nomi, filtri delle chiamate di sistema | Anderson, §6.2.12, p. 226 |
| Le tre proprietà del monitor; istruzioni privilegiate e sensibili; il teorema sull’inclusione delle sensibili fra le privilegiate | G. J. Popek, R. P. Goldberg, *Communications of the ACM* 17 (7), 1974, pp. 412–421 |
| Diciassette istruzioni del Pentium sensibili e non privilegiate, fra cui `POPF` | J. S. Robin, C. E. Irvine, 9th USENIX Security Symposium, 2000, nella [copia](https://www.usenix.org/legacy/events/sec2000/full_papers/robin/robin.pdf) di USENIX |
| Il demone che richiede i privilegi di amministratore salvo il modo senza privilegi; soltanto persone fidate devono comandarlo; il montaggio della radice dell’ospite; i gruppi di controllo che non impediscono l’accesso ai dati di un altro contenitore; gli spazi dei nomi degli utenti | Docker, [Docker Engine security](https://docs.docker.com/engine/security/) |
| Il monitor sull’hardware e quello dentro un sistema operativo | Stallings e Brown, §12.8 |

Sono scritti per la lezione la dimostrazione nella forma data, il programma del demone, l’esercizio con le due soluzioni accettate, la domanda e il problema. `tests/unit/isolation.test.mjs` costruisce una piccola macchina con modo utente e supervisore e un monitor che emula le trappole, e verifica su programmi casuali l’equivalenza quando ogni istruzione sensibile è privilegiata e la sua caduta quando `popf` non provoca la trappola; controlla poi il demone, le due soluzioni e i numeri del problema.

## Fonti della lezione sul monitor di riferimento nel sistema reale

| Affermazione | Fonte |
|---|---|
| I moduli di sicurezza di Linux: ganci prima delle operazioni su oggetti protetti, politiche in moduli caricati | C. Wright, C. Cowan, S. Smalley, J. Morris, G. Kroah-Hartman, 11th USENIX Security Symposium, 2002, pp. 17–31 |
| La verifica statica della posizione dei ganci; vulnerabilità potenziali fra cui controllo e uso su variabili diverse; una vulnerabilità mostrata sfruttabile | X. Zhang, A. Edwards, T. Jaeger, 11th USENIX Security Symposium, 2002, pp. 33–48, nella [copia](https://www.usenix.org/legacy/events/sec02/full_papers/zhang/zhang_html/index.html) di USENIX |
| xterm come amministratore in alcune versioni di Unix; `access` seguita da `open`; il nome risolto a ogni uso; il collegamento al file delle password; il conto di amministratore senza password | Bishop, §23.3.1, pp. 661–662 |
| La correzione: aprire il file e controllare proprietario e permessi attraverso il descrittore | Bishop, §29.5.3.3, pp. 898–899 |
| `access` da evitare; ridurre l’identità effettiva a quella reale e poi aprire | Linux man-pages, [access(2)](https://manpages.debian.org/bookworm/manpages-dev/access.2.en.html) |
| La proposta di Dean e Hu: $k$ ripetizioni con verifica dello stesso file, $2k + 1$ corse, $k = 7$; la probabilità per corsa non superiore a $0{,}12$ su un multiprocessore; i labirinti; 92 su cento su FreeBSD, 98 su Linux, cento su Solaris; `access` da non usare mai nei programmi privilegiati | N. Borisov, R. Johnson, N. Sastry, D. Wagner, 14th USENIX Security Symposium, 2005, pp. 303–314, nella [copia](https://static.usenix.org/event/sec05/tech/full_papers/borisov/borisov_html/races.html) di USENIX, che riassume D. Dean, A. J. Hu, 13th USENIX Security Symposium, 2004 |
| Novanta letture doppie nel nucleo di Linux; sei difetti nuovi in Linux, FreeBSD e Android, tre sfruttabili | P. Wang, J. Krinke, K. Lu, G. Li, S. Dodier-Lazaro, 26th USENIX Security Symposium, 2017, [sommario](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/wang-pengfei) |

Sono scritti per la lezione il programma di xterm, la proposizione sulle corse e la sua dimostrazione, l’esercizio con le due soluzioni accettate, la domanda e il problema. `tests/unit/races.test.mjs` prova la proposizione per ogni momento che l’avversario può scegliere, simula il controllo ripetuto sotto l’ipotesi di indipendenza, controlla xterm, le due soluzioni e il controllo raddoppiato, e ricalcola i numeri del problema.

## Fonti della lezione su cifrari e indistinguibilità

| Affermazione | Fonte |
|---|---|
| La sicurezza semantica e il suo legame con l’indistinguibilità; la cifratura probabilistica a un bit alla volta con i residui quadratici | S. Goldwasser, S. Micali, *Journal of Computer and System Sciences* 28 (2), 1984, pp. 270–299; la versione del 1982 negli atti di STOC |
| Il premio Turing del 2012 a Goldwasser e Micali | ACM, A. M. Turing Award |
| Le versioni del gioco con molte coppie di messaggi, la loro equivalenza con perdita proporzionale al numero delle richieste, il vantaggio contro i modi d’uso in funzione delle risorse | M. Bellare, A. Desai, E. Jokipii, P. Rogaway, 38th FOCS, 1997 |
| I messaggi della stessa lunghezza perché i cifrari non nascondono la lunghezza; l’attacco dell’ora di pranzo; la sicurezza $(t, \varepsilon)$; i minatori di bitcoin, 68 bit in dieci minuti, 80 bit in circa un mese, 128 bit $2^{48}$ volte tanto | Anderson, §5.3, pp. 155–156, 162–163 |
| Il libro dei codici elettronico, il pinguino, il sistema di posta con il blocco degli zeri | Anderson, §5.5.1, pp. 176–177 |
| Il modo a contatore, la sequenza riusata e Venona, l’importo cambiato in un ordine di pagamento | Anderson, §5.5.3, p. 178 |
| Il limite di $2^{32}$ cifrature con valori iniziali casuali e la probabilità di ripetizione non superiore a $2^{-32}$ | NIST SP 800-38D, 2007, §8.3; NIST, [avviso di revisione](https://csrc.nist.gov/pubs/sp/800/38/d/r1/iprd) |

Sono scritti per la lezione le due proposizioni con le dimostrazioni, il calcolo del simbolo di Jacobi nell’RSA dei libri di testo, il cifrario in miniatura e l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` controlla che il cifrario sia una permutazione e che chiavi diverse diano cifrature diverse, che il gioco dia vantaggio $1$ contro la cifratura deterministica e $2^t / 2^n$ con il valore casuale, e che la misura dipenda soltanto dai valori; `tests/browser/experiments.py` muove cursori e scelte nella pagina.

## Fonti della lezione sulle funzioni di impronta

| Affermazione | Fonte |
|---|---|
| Le tre resistenze e le loro relazioni; la resistenza alle collisioni che garantisce quella alle controimmagini, a meno di una piccola perdita, per le funzioni che comprimono molto | P. Rogaway, T. Shrimpton, FSE 2004, LNCS 3017 |
| L’oracolo casuale con il folletto e i dadi; la classe di trenta studenti e i ventitré; il sistema biometrico con una confusione su un milione e ventimila persone, la prima confusione dopo poco più di mille iscritti; il messaggio scambiato dalla libreria | Anderson, §§5.3, 5.3.1, 5.3.1.2, pp. 156–159 |
| La compressione costruita da un cifrario a blocchi con la somma dello stato; MD4 nel 1998, MD5 nel 2004, i $2^{69}$ passi di Wang, Yin e Yu, i $2^{60}$ calcoli di oggi, la collisione di Amsterdam e Google del febbraio 2017, i prefissi scelti di Leurent e Peyrin nel 2020; SHA-3 normata nel 2015; le prove dei tribunali | Anderson, §5.6.1, pp. 181–183 |
| La costruzione iterata e la sua dimostrazione | R. C. Merkle, CRYPTO 1989; I. B. Damgård, CRYPTO 1989, LNCS 435 |
| La ricerca di collisioni senza memoria, con i punti distinti | P. C. van Oorschot, M. J. Wiener, *Journal of Cryptology* 12 (1), 1999 |
| Il metodo dell’oracolo casuale | M. Bellare, P. Rogaway, ACM CCS 1993 |
| Schemi sicuri nel modello dell’oracolo e insicuri con ogni funzione concreta | R. Canetti, O. Goldreich, S. Halevi, STOC 1998 |
| I prefissi scelti per MD5 nel 2007, l’autorità di certificazione falsa del 2008; Flame annunciato il 28 maggio 2012, il certificato ottenuto dal servizio di licenze di Microsoft che firmava con MD5, la variante sconosciuta; l’esclusione di MD5 dal 15 gennaio 2009 | CWI, [comunicato del 2012](https://www.cwi.nl/en/news/2012/cwi-cryptanalist-discovers-new-cryptographic-attack-variant-in-flame-spy-malware/); M. Stevens, [«Counter-cryptanalysis»](https://ir.cwi.nl/pub/22243/22243B.pdf), CRYPTO 2013; M. Stevens, *Communications of the ACM*, [intervista](https://cacm.acm.org/?p=224855); Microsoft, [avviso 2718704](https://www.microsoft.com/en-us/msrc/blog/2012/06/flame-malware-collision-attack-explained/) |
| SHA-256 | NIST FIPS 180-4, 2015 |

Sono scritti per la lezione le due proposizioni con le dimostrazioni, l’argomento del punto fisso, l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` confronta SHA-256 con quella di Node, la versione accorciata con l’inizio di quella completa, le frequenze dell’esperimento con la teoria, e i limiti della Proposizione 1 con il prodotto esatto.

## Fonti della lezione sull’autenticazione dei messaggi

| Affermazione | Fonte |
|---|---|
| I codici che rivelano l’inganno contro un avversario illimitato | E. N. Gilbert, F. J. MacWilliams, N. J. A. Sloane, *Bell System Technical Journal* 53 (3), 1974 |
| Il codice $k_1 m + k_2 \bmod p$ e la ragione della sua sicurezza; i discendenti nel comando delle armi nucleari | Anderson, §5.2.4, pp. 153–154 |
| Le famiglie universali e il blocco sommato all’impronta | M. N. Wegman, J. L. Carter, *Journal of Computer and System Sciences* 22 (3), 1981 |
| La definizione con le etichette ottenute a scelta; il codice a concatenamento sicuro per lunghezza fissa | M. Bellare, J. Kilian, P. Rogaway, CRYPTO 1994; Anderson, §5.5.5, p. 179 |
| CMAC, la chiave derivata sommata all’ultimo blocco, la proposta di Iwata e Kurosawa; le etichette di mezzo blocco nei sistemi più vecchi | Anderson, §5.5.5, pp. 179–180; NIST SP 800-38B, 2005; T. Iwata, K. Kurosawa, FSE 2003 |
| GCM, la funzione universale con i polinomi | Anderson, §5.5.6, p. 180 |
| La chiave dell’impronta ricavata da due messaggi con lo stesso valore iniziale | A. Joux, commento al NIST, 2006 |
| La falsificazione con le etichette corte e i messaggi lunghi in GCM; le informazioni sulla chiave dopo una falsificazione | N. Ferguson, commento al NIST, 2005 |
| La proposta di eliminare le etichette più corte di 96 bit | NIST, [revisione di SP 800-38D](https://csrc.nist.gov/pubs/sp/800/38/d/r1/iprd), 2024; [eprint 2024/1111](https://eprint.iacr.org/2024/1111.pdf) |
| Le richieste di Flickr firmate con MD5 del segreto di otto byte seguito dagli argomenti; l’estensione; settembre 2009 | T. Duong, J. Rizzo, [avviso](https://seclists.org/fulldisclosure/2009/Sep/407) |
| HMAC | M. Bellare, R. Canetti, H. Krawczyk, CRYPTO 1996; RFC 2104, 1997; NIST FIPS 198-1 |
| La sicurezza di HMAC senza resistenza alle collisioni | M. Bellare, CRYPTO 2006 |
| I tre ordini e la sicurezza generale del primo | M. Bellare, C. Namprempre, ASIACRYPT 2000 |
| Il secondo ordine con le cifrature di SSL | H. Krawczyk, CRYPTO 2001 |
| L’attacco di Vaudenay del 2002 e le sue varianti fino al 2016 | Anderson, §5.5.2, p. 178 |

Sono scritti per la lezione la dimostrazione della Proposizione 1, l’esperimento, la falsificazione del concatenamento con lunghezze diverse e il problema. `tests/unit/crypto.test.mjs` controlla i moduli primi, la frequenza della falsificazione contro $q/p$ e la falsificazione certa con la chiave usata due volte.

## Fonti della lezione sulle firme digitali

| Affermazione | Fonte |
|---|---|
| La proposta delle firme digitali | W. Diffie, M. E. Hellman, *IEEE Transactions on Information Theory* 22 (6), 1976 |
| Il folletto che firma per un titolare e verifica per chiunque; gli aggiornamenti dei programmi; firme deterministiche e casuali | Anderson, §5.3.5, pp. 164–165 |
| La definizione con i messaggi scelti dopo aver visto le firme precedenti | S. Goldwasser, S. Micali, R. L. Rivest, *SIAM Journal on Computing* 17 (2), 1988 |
| L’impronta per togliere la struttura algebrica | Anderson, §5.7.2.3, p. 192 |
| L’impronta che copre tutto l’insieme modulo $N$, PSS | M. Bellare, P. Rogaway, ACM CCS 1993 e EUROCRYPT 1996; RFC 8017 |
| La firma di Lamport con 512 valori di 256 bit, l’albero di Merkle, le chiavi ricavate da un contatore | Anderson, §5.6.2, pp. 183–184; L. Lamport, SRI CSL-98, 1979 |
| LMS e XMSS con lo stato; SLH-DSA senza stato | NIST SP 800-208, 2020; NIST FIPS 205, 2024 |
| DSA nella forma $s = (h - xr)/k \bmod q$ | Anderson, §5.7.2.3, pp. 192–193 |
| La chiave privata di Sony ricavata dal valore sempre uguale | fail0verflow, «Console Hacking 2010», 27th Chaos Communication Congress, dicembre 2010 |
| Il valore ricavato dalla chiave e dall’impronta | T. Pornin, RFC 6979, 2013; RFC 8032 per EdDSA |
| La firma di Schnorr; l’argomento della biforcazione | C. P. Schnorr, *Journal of Cryptology* 4 (3), 1991; D. Pointcheval, J. Stern, EUROCRYPT 1996 |
| Il negozio della mafia | Anderson, §5.3.1.2, p. 159 |
| La firma elettronica qualificata con l’effetto della firma autografa | Regolamento (UE) n. 910/2014, articoli 3 e 25 |

Sono scritti per la lezione le tre proposizioni con le dimostrazioni, il calcolo della probabilità dopo più firme, l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` confronta la frequenza dell’esperimento con $(1 - 2^{-s})^n$, ricalcola i numeri del problema e ricava la chiave di una firma DSA in un gruppo piccolo.

## Fonti della lezione sul logaritmo discreto

| Affermazione | Fonte |
|---|---|
| I passi piccoli e grandi | D. Shanks, 1971 |
| Il metodo rho per i logaritmi | J. M. Pollard, *Mathematics of Computation* 32, 1978 |
| La scomposizione dell’ordine | S. C. Pohlig, M. E. Hellman, *IEEE Transactions on Information Theory* 24 (1), 1978 |
| Il limite inferiore per gli algoritmi generici | V. Shoup, EUROCRYPT 1997 |
| La cifratura di ElGamal | T. ElGamal, *IEEE Transactions on Information Theory* 31 (4), 1985 |
| L’attacco con gli elementi di ordine piccolo | C. H. Lim, P. J. Lee, CRYPTO 1997 |
| Logjam: una settimana per un gruppo di 512 bit, poi un logaritmo in circa un minuto; l’82% dei server con un solo gruppo; il gruppo di 1024 bit alla portata di uno Stato e il 18% dei siti più visitati | D. Adrian et al., ACM CCS 2015; *Communications of the ACM* 62 (1), 2019, [sommario](https://cacm.acm.org/magazines/2019/1/233523-imperfect-forward-secrecy/abstract) |
| I 3072 bit per 128 bit di sicurezza | NIST SP 800-57 Part 1, Rev. 5, 2020, tabella 2 |
| Le curve ellittiche per le prestazioni e le variabili più corte, dalle carte EMV a Bitcoin | Anderson, §5.7.3, p. 193 |
| ML-KEM | NIST FIPS 203, 2024 |
| Curve25519 | D. J. Bernstein, PKC 2006 |

Sono scritti per la lezione le due proposizioni con le dimostrazioni, la descrizione del metodo rho, l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` controlla che il generatore trovato abbia ordine $p - 1$, che i costi misurati seguano le due rette, che i passi grandi restino fra $m + 1$ e $2m + 1$ operazioni, e gioca ventimila partite del problema decisionale nel gruppo intero, con vantaggio vicino a $1/2$.

## Fonti della lezione sulle dimostrazioni per riduzione

| Affermazione | Fonte |
|---|---|
| La forma tipica di una dimostrazione: un algoritmo probabilistico che impara ciò che non dovrebbe darebbe un discriminatore efficiente per una primitiva già fidata; la sicurezza $(t, \varepsilon)$ | Anderson, §5.3, pp. 155–156 |
| Il modo a contatore e la sua riduzione al cifrario a blocchi, il vantaggio concreto | M. Bellare, A. Desai, E. Jokipii, P. Rogaway, FOCS 1997 |
| Tre giri di Feistel con funzioni casuali danno una permutazione indistinguibile, quattro resistono anche alle inverse | M. Luby, C. Rackoff, *SIAM Journal on Computing* 17 (2), 1988; Anderson, §5.4.3.1, p. 173 |
| La dimostrazione diffusa del passaggio fra permutazioni e funzioni condizionava in modo scorretto; i giochi scritti come programmi | M. Bellare, P. Rogaway, EUROCRYPT 2006 |
| I blocchi di 16 bit e la coincidenza dopo poche centinaia di blocchi; i blocchi di 64 e 128 bit | Anderson, §5.4.1.1, p. 166 |
| Sweet32: circa 785 gigabyte di traffico in un tempo fra 19 e 38 ore, il cookie recuperato | K. Bhargavan, G. Leurent, ACM CCS 2016 |
| Il triplo DES vietato per cifrare dopo il 31 dicembre 2023 | NIST SP 800-131A Rev. 2, 2019 |
| Le perdite delle riduzioni e i modelli lontani dal sistema reale | N. Koblitz, A. Menezes, *Journal of Cryptology* 20 (1), 2007 |
| La lacuna nella dimostrazione di OAEP | V. Shoup, CRYPTO 2001 |
| OAEP sicuro sotto l’ipotesi RSA, con una riduzione meno stretta | E. Fujisaki, T. Okamoto, D. Pointcheval, J. Stern, CRYPTO 2001 |
| CryptoVerif | B. Blanchet, IEEE S&P 2006 |

Sono scritti per la lezione le due proposizioni con le dimostrazioni, l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` controlla che il vantaggio misurato dall’esperimento `scambio` segua la previsione e resti sotto il limite della Proposizione 1, e ricalcola i numeri del problema.

## Fonti della lezione su modello simbolico e modello computazionale

| Affermazione | Fonte |
|---|---|
| Le regole di deduzione dell’avversario simbolico | D. Dolev, A. C. Yao, *IEEE Transactions on Information Theory* 29 (2), 1983 |
| La distanza fra le due descrizioni; le forme con le caselle; la sicurezza che nasconde contenuto, chiave, ripetizioni e lunghezza; il teorema per le espressioni senza cicli; la variante sensibile a chiave e lunghezza soltanto accennata; il confronto impossibile fra $\{0\}_K$ e $\{K\}_K$ | M. Abadi, P. Rogaway, IFIP TCS 2000; *Journal of Cryptology* 15 (2), 2002, §§3–5 della [bozza completa](https://www.cs.ucdavis.edu/~rogaway/papers/equiv.htm) |
| I due messaggi della stessa lunghezza perché i cifrari non la nascondono | Anderson, §5.3, pp. 155–156 |
| La lingua riconosciuta dalla lunghezza dei pacchetti, 21 lingue | C. V. Wright, L. Ballard, F. Monrose, G. M. Masson, USENIX Security 2007 |
| Le frasi riconosciute, precisione media del 50% e oltre il 90% per alcune | C. V. Wright, L. Ballard, S. E. Coull, F. Monrose, G. M. Masson, IEEE S&P 2008 |
| Il riempimento dei record, la scelta lasciata alle applicazioni | RFC 8446, §5.4 |
| L’indistinguibilità non garantisce nulla per i messaggi che dipendono dalla chiave; la sicurezza KDM | J. Black, P. Rogaway, T. Shrimpton, SAC 2002 |
| Il teorema di corrispondenza con i cicli, sotto la sicurezza KDM | P. Adão, G. Bana, J. Herzog, A. Scedrov, ESORICS 2005 |
| La sicurezza circolare nelle credenziali anonime | J. Camenisch, A. Lysyanskaya, EUROCRYPT 2001 |
| L’attacco alla versione corretta con un cifrario soltanto indistinguibile, da un’idea di Millen; la sicurezza con un cifrario sicuro sotto testo cifrato scelto | B. Warinschi, CSFW 2003; *Journal of Computer Security* 13 (3), 2005 |
| Il teorema di corrispondenza contro avversari attivi | D. Micciancio, B. Warinschi, TCC 2004 |
| XOR non si aggiunge con la stessa generalità, salvo contro avversari passivi | M. Backes, B. Pfitzmann, ESORICS 2005 |
| ProVerif e CryptoVerif per la stessa bozza di TLS 1.3 | K. Bhargavan, B. Blanchet, N. Kobeissi, IEEE S&P 2017 |

Sono scritti per la lezione le due proposizioni con le dimostrazioni, la variante malleabile di ElGamal e il percorso dell’attacco, l’esperimento, la domanda e il problema. `tests/unit/crypto.test.mjs` confronta il gioco della lunghezza con la Proposizione 2 nei due riempimenti, controlla le due formule e il riempimento medio, e ricalcola i numeri del problema.

## Fonti della lezione sul confinamento di Lampson

| Affermazione | Fonte |
|---|---|
| Il servizio che non deve trasmettere i dati del cliente; le sette vie d’uscita, dalla memoria al carico del sistema; le tre specie di canali; le quattro regole; il costo dell’imposizione e la riduzione della capacità | B. W. Lampson, *Communications of the ACM* 16 (10), 1973, pp. 613–615, nella [copia dell’autore](https://bwlampson.site/11-Confinement/WebPage.html) |
| Il tempo come canale condiviso da tutti i processi, chiuso soltanto dall’isolamento | S. B. Lipner, ACM SOSP 1975, secondo Bishop, §17.1, p. 441 |
| Le definizioni di canale nascosto, di memoria e di tempo, rumoroso e silenzioso; il quanto di KVM/370; il braccio del disco | Bishop, §§17.1, 17.3, pp. 440–447 |
| La capacità come massimo dell’informazione mutua; la non interferenza sufficiente e non necessaria; il bit sommato a un rumore uniforme | J. K. Millen, IEEE S&P 1987, secondo Bishop, §§17.3.2.1–17.3.2.2, pp. 462–465 |
| Il quanto fisso in KVM; il tempo sfocato sulla VAX: interruzioni a intervalli casuali, orologio arrotondato al decimo di secondo, notifiche ritardate | Bishop, §17.3.3, pp. 467–468; W.-M. Hu, IEEE S&P 1991 |
| Cento bit al secondo come capacità alta, la velocità dei terminali; un bit al secondo accettabile; la registrazione oltre un bit ogni dieci secondi | DoD 5200.28-STD, 1985, §8, nella [copia](https://www.kernel.org/pub/linux/libs/security/Orange-Linux/refs/Orange/OrangeI-II-8.html) dell’archivio del kernel Linux |
| Un bit al secondo tollerabile per una fotografia satellitare e non per una chiave; la crittografia in apparati separati; gli orologi casuali | Anderson, §9.6.3, p. 333; §19.4, pp. 650–651 |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, il canale con soglia e rumore normale, l’esperimento, la domanda e il problema. `tests/unit/side.test.mjs` controlla i numeri normali e la funzione di ripartizione, confronta gli errori misurati con quelli previsti per una misura e per tre, e ricalcola i numeri del problema.

## Fonti della lezione sul tempo di calcolo

| Affermazione | Fonte |
|---|---|
| L’elevamento a potenza scorrendo l’esponente, una moltiplicazione in più per ogni bit a uno | Bishop, §17.1, pp. 441–442, figura 17-1 |
| La durata delle moltiplicazioni dipende dagli operandi; l’esponente indovinato un bit alla volta, controllando la varianza | P. C. Kocher, CRYPTO 1996; Anderson, §19.4.1, p. 651 |
| La chiave RSA di 1024 bit da OpenSSL 0.9.7 con circa un milione di richieste in circa due ore, fra due edifici con tre router; l’accecamento non attivato dal modulo di Apache | D. Brumley, D. Boneh, USENIX Security 2003, nella [versione in rete](https://www.usenix.org/legacy/event/sec03/tech/brumley/brumley_html/index.html); Anderson, §19.4.1, p. 651 |
| Keyczar: l’uguaglianza di Python e `Arrays.equals` di Java nella verifica HMAC, le firme falsificabili, la differenza misurata sulla stessa macchina | N. Lawson, 26 maggio 2009, [messaggio](https://groups.google.com/g/keyczar-discuss/c/VXHsoJSLKhM) alla lista Keyczar Discuss e resoconto su Threatpost |
| La password di un microcontrollore ricavata un byte alla volta dalla traccia del consumo | Anderson, §19.4.2, p. 652, figura 19.10 |
| Differenze di 15–100 µs attraverso Internet e di circa 100 ns in rete locale | S. A. Crosby, D. S. Wallach, R. H. Riedi, *ACM TISSEC* 12 (3), 2009, dal sommario |
| Le richieste nello stesso pacchetto, l’ordine delle risposte, 100 ns attraverso Internet, un miglioramento di circa cento volte | T. Van Goethem, C. Pöpper, W. Joosen, M. Vanhoef, USENIX Security 2020, dal sommario |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/side.test.mjs` controlla l’integrale nei casi noti, con due candidati e senza segnale, confronta l’attacco simulato con la teoria e ricalcola i numeri del problema.

## Fonti della lezione sulla cache

| Affermazione | Fonte |
|---|---|
| Le tabelle di sostituzione esposte alle mancanze della cache, previste dal risultato del primo giro | J. Kelsey, B. Schneier, D. Wagner, C. Hall, ESORICS 1998, secondo Anderson, §19.4.1, p. 651 |
| AES ingenuo rotto osservando qualche centinaio di cifrature | Anderson, §19.4.1, p. 651 |
| Le quattro tabelle, l’indice $p_i \oplus k_i$ del primo giro, 16 voci per riga e i quattro bit alti di ogni byte; 36 letture per tabella nei giri da 1 a 9; Evict+Time e Prime+Probe; circa 300 cifrature su Athlon 64 con Prime+Probe; dm-crypt con 800 scritture e 65 ms; le contromisure, dalle implementazioni senza tabelle agli accessi indipendenti dai dati | D. A. Osvik, A. Shamir, E. Tromer, CT-RSA 2006; E. Tromer, D. A. Osvik, A. Shamir, *Journal of Cryptology* 23 (1), 2010, nella [versione dell’autore](https://cs-people.bu.edu/tromer/papers/cache.pdf) |
| La durata complessiva delle cifrature, un lavoro indipendente dello stesso anno | D. J. Bernstein, 2005, secondo Osvik, Shamir e Tromer |
| Flush+Reload: pagine condivise o fuse, `clflush`, attacco fra nuclei e fra macchine virtuali; GnuPG 1.4.13, il 96,7% dei bit da una sola firma o decifratura | Y. Yarom, K. Falkner, USENIX Security 2014, dal sommario |

Sono scritti per la lezione il modello dell’attacco con letture di disturbo uniformi, la Proposizione 1 con la dimostrazione, il calcolo esatto con il principio di inclusione ed esclusione, l’esperimento, la domanda e il problema. `tests/unit/side.test.mjs` confronta l’attacco simulato con la probabilità esatta, controlla che questa stia sopra il limite e ricalcola i numeri del problema.

## Fonti della lezione sull’esecuzione speculativa

| Affermazione | Fonte |
|---|---|
| Percival 2005, le mancanze di AES in un altro filo d’esecuzione; Acıiçmez, Koç e Seifert, la chiave dal predittore dei salti; Meltdown e Spectre scoperte da più gruppi e comunicate ai produttori; la riprogettazione annunciata da Intel e Arm, fino al 15% di prestazioni con alcuni carichi; gli strumenti di verifica che controllano il risultato e non il tempo | Anderson, §19.4.5, pp. 657–659 |
| La riga `if (x < array1_size) y = array2[array1[x] * 512];`, l’addestramento del predittore, `array1_size` fuori dalla cache, il byte riletto con Flush+Reload; la lettura dello spazio di indirizzi del browser da JavaScript | P. Kocher et al., IEEE S&P 2019, e le diapositive della presentazione |
| La gara fra lettura e controllo dei privilegi; l’intera memoria fisica su Linux e OS X; fino a 503 KB/s; KAISER, nato contro gli attacchi a KASLR | M. Lipp et al., USENIX Security 2018, nella [versione arXiv](https://arxiv.org/abs/1801.01207) |
| `performance.now()` da 5 a 20 µs e `SharedArrayBuffer` disattivato il 4 gennaio 2018, misure parziali e temporanee; la stessa funzione disattivata da Edge e Chrome | Mozilla, [MFSA 2018-01](https://www.mozilla.org/en-US/security/advisories/mfsa2018-01/) e il blog di sicurezza del 3 gennaio 2018; messaggio alla lista webkit-dev del 5 gennaio 2018 |
| La disuguaglianza per somme di termini limitati | W. Hoeffding, *Journal of the American Statistical Association* 58, 1963 |

Sono scritti per la lezione il modello dei tentativi con speculazione e rumore, la Proposizione 1 con la dimostrazione, il calcolo esatto, l’esperimento, la domanda e il problema. `tests/unit/side.test.mjs` controlla i casi estremi e la barriera, confronta la lettura simulata con la probabilità esatta e con il limite, e ricalcola i numeri del problema.

## Fonti della lezione sul tempo costante

| Affermazione | Fonte |
|---|---|
| `hmac.compare_digest` dalla versione 3.3; con lunghezze diverse possono trapelare lunghezze e tipi, non i valori | documentazione di Python, modulo `hmac` |
| L’accecamento proposto da Kocher | P. C. Kocher, CRYPTO 1996 |
| La scala di Montgomery | P. L. Montgomery, *Mathematics of Computation* 48 (177), 1987; M. Joye, S.-M. Yen, CHES 2002 |
| AES a fette di bit: otto blocchi insieme, 7,59 cicli per byte su Core 2, fino al 25% più veloce, resistente agli attacchi alla cache | E. Käsper, P. Schwabe, CHES 2009, dal sommario e dalle diapositive |
| dudect: ingresso fisso e ingressi casuali, statistica di Welch; oltre 10 la dipendenza è certa | O. Reparaz, J. Balasch, I. Verbauwhede, DATE 2017, e il [README](https://github.com/oreparaz/dudect) dello strumento |
| La soglia 4,5 per $|t|$ | G. Goodwill, B. Jun, J. Jaffe, P. Rohatgi, NIST NIAT 2011 |
| Hertzbleed: la frequenza dipende dal consumo e quindi dai dati, su Intel e AMD; la differenza di durata osservabile a distanza; la chiave di SIKE a tempo costante; la programmazione a tempo costante compromessa nelle premesse | Y. Wang et al., USENIX Security 2022, dal sommario e dal [sito](https://www.hertzbleed.com/) |

Sono scritti per la lezione le tre regole, la Proposizione 1 con la dimostrazione, l’approssimazione normale della statistica di Welch, l’esperimento, la domanda e il problema. `tests/unit/side.test.mjs` confronta la frequenza di rilevamento simulata con l’approssimazione e ricalcola i numeri del problema.

## Fonti della lezione su nomi e instradamento

| Affermazione | Fonte |
|---|---|
| I sistemi autonomi, BGP e la mancanza di un controllo della validità delle rotte; China Telecom nel 2010, oltre centomila rotte e il 15% degli indirizzi per diciotto minuti; RPKI che intercetta gli errori e non l’avversario capace | Anderson, §21.2.1, pp. 701–703 |
| YouTube, 24 febbraio 2008: l’annuncio di 208.65.153.0/24 alle 18:47, PCCW che lo propaga, i /24 e /25 di YouTube alle 20:07 e alle 20:18, il ritiro intorno alle 21; il prefisso più lungo | RIPE NCC, [caso di studio](https://www.ripe.net/publications/news/youtube-hijacking-a-ripe-ncc-ris-case-study/); presentazione di T. Refice a RIPE 56 e di M. Brown a NANOG 43 |
| L’ordine del governo pachistano di bloccare il sito | Renesys, 24 febbraio 2008; S. M. Bellovin, diario, 24 febbraio 2008 |
| L’identificativo di 16 bit e i 32 768 tentativi in media; l’avviso dell’8 luglio 2008 con le correzioni di quasi tutti i produttori; le misure che non impediscono del tutto l’avvelenamento; DNSSEC come sola soluzione completa | CERT/CC, [VU#800113](https://kb.cert.org/vuls/id/800113); ISC, CVE-2008-1447; DNS-OARC, cronologia |
| I nomi sempre nuovi e le gare illimitate | J. Edge, *LWN*, 13 agosto 2008, sulla presentazione di Kaminsky a Black Hat |
| La porta casuale | RFC 5452, 2009 |
| RPKI | RFC 6480, 2012 |
| DNSSEC e la sua diffusione disomogenea; il timore che la crittografia renda il servizio più fragile | RFC 4033, 2005; Anderson, §21.2.2, pp. 703–704 |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, l’ipotesi di circa $2^{15}$ porte, l’esperimento, la domanda e il problema. `tests/unit/network.test.mjs` confronta le gare simulate con la formula, controlla la media della legge geometrica e ricalcola i numeri del problema.

## Fonti della lezione su filtri e reti private

| Affermazione | Fonte |
|---|---|
| Il nome dalla paratia dell’automobile; il dibattito aperto a metà degli anni Novanta; filtri di pacchetti, gateway di circuito e proxy applicativi; i frammenti; HTTPS e i filtri della posta; ingresso e uscita; i server affittati per gli attacchi per riflessione; la zona demilitarizzata, le reti piccole, BeyondCorp | Anderson, §21.4.1, pp. 717–720 |
| Il filtro d’ingresso dei fornitori | RFC 2827, 2000 |
| L’associazione di sicurezza, IKE, le impostazioni predefinite a 1024 bit dedotte dalle rivelazioni di Snowden | Anderson, §21.5.2.4, pp. 729–730 |
| La finestra contro le ripetizioni: almeno 32, predefinita 64; rifiuto dei duplicati e dei numeri a sinistra; aggiornamento dopo la verifica dell’integrità | RFC 4303, §3.4.3 |

Sono scritti per la lezione la semantica della prima corrispondenza, il modello dei ritardi esponenziali, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/network.test.mjs` confronta il flusso simulato con l’integrale e ricalcola i numeri del problema.

## Fonti della lezione sui certificati

| Affermazione | Fonte |
|---|---|
| La prova del controllo del dominio con un valore casuale, in un file o nel DNS | RFC 8555, 2019 |
| I certificati falsi ottenuti con BGP da Let’s Encrypt, GoDaddy, Comodo, Symantec e GlobalSign; il peso dei risultati sulla decisione di Let’s Encrypt | H. Birge-Lee et al., USENIX Security 2018, nella [versione degli autori](https://www.cs.princeton.edu/~jrex/papers/bamboozle18.pdf) |
| La convalida da più punti che sventa la grande maggioranza degli attacchi BGP | H. Birge-Lee et al., USENIX Security 2021, dal sommario |
| SC-067: due prospettive remote dal 15 settembre 2025, tre dal 15 marzo 2026, quattro dal 15 giugno 2026, cinque dal 15 dicembre 2026, due regioni dal 2026; 500 km; un disaccordo con 2–5 prospettive, due da 6 | CA/Browser Forum, ballottaggio SC-067v3, 2024, e il §3.2.2.9 dei *Baseline Requirements*, nella [trascrizione in rete](https://vanbroup.github.io/brofbrs/3.2.2.9) |
| OCSP e la riservatezza; gli indirizzi OCSP tolti il 7 maggio 2025, il servizio spento il 6 agosto 2025 | Let’s Encrypt, [annuncio](https://letsencrypt.org/2024/12/05/ending-ocsp/) del 5 dicembre 2024 e comunicato del 6 agosto 2025 |
| SC-081, aprile 2025: 200, 100 e 47 giorni dal 15 marzo 2026, 2027 e 2029; riutilizzo della convalida 200, 100 e 10 giorni | CA/Browser Forum, ballottaggio SC-081v3, e la sintesi di DigiCert |

Sono scritti per la lezione il modello delle prospettive indipendenti, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/network.test.mjs` confronta la convalida simulata con la formula e con il limite, controlla la tabella del quorum e ricalcola i numeri.

## Fonti della lezione sulla negazione del servizio

| Affermazione | Fonte |
|---|---|
| La regola di non far lavorare l’onesto per l’ostile; la stretta di mano TCP; Panix nel 1996 per alcuni giorni; il SYN cookie come versione cifrata del numero; fino a cinque risposte per SYN; ICMP e gli amplificatori NTP e DNS; il filtro dei mittenti falsi dalla metà degli anni Duemila e i server affittati; l’azione della polizia contro i servizi a pagamento; Mirai e le oltre mille varianti | Anderson, §§21.2.3–21.2.5, pp. 704–706 |
| Dyn, ottobre 2016, Twitter irraggiungibile sulla costa orientale per cinque ore | Anderson, §21.2.2, p. 703 |
| L’avviso sull’inondazione di SYN, settembre 1996 | CERT/CC, CA-1996-21 |
| I SYN cookie di Bernstein e le mitigazioni | RFC 4987, 2007 |
| La formula di Erlang | A. K. Erlang, 1917 |
| L’insensibilità della probabilità di blocco alla forma delle durate | B. A. Sevast’janov, *Teoriya Veroyatnostei i ee Primeneniya* 2, 1957 |
| Il fattore di amplificazione come rapporto fra byte; DNS da 28 a 54, NTP 556,9, memcached aggiunto il 27 febbraio 2018 con fattori fino a 51 000 | C. Rossow, NDSS 2014; CISA, [TA14-017A](https://www.cisa.gov/ncas/alerts/TA14-017A) e la revisione del 27 febbraio 2018 |

Sono scritti per la lezione il modello della coda, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/network.test.mjs` controlla la ricorrenza contro la definizione, confronta la coda simulata con la formula e ricalcola i numeri del problema.

## Fonti della lezione sulla stessa origine

| Affermazione | Fonte |
|---|---|
| L’origine come terna di schema, host e porta | RFC 6454, 2011 |
| I cookie non isolano per porta né per schema, non sempre per percorso; i sottodomini fratelli | RFC 6265, 2011, §§8.5–8.6 |
| CORS e le partizioni della cache | WHATWG, standard Fetch |
| La storia della navigazione rivelata dal tempo della cache; i servizi anonimi che non impediscono l’attacco e spesso lo peggiorano | E. W. Felten, M. A. Schneider, ACM CCS 2000, nella [copia degli autori](https://www.gwern.net/doc/cs/security/2000-felten.pdf) |
| Chrome 86, 6 ottobre 2020, chiave con il sito principale e quello della cornice; Safari nel 2013 | E. Kitamura, Chrome for Developers, 2020; *The Daily Swig*, ottobre 2020 |
| La divisione dello stato di rete in Firefox, dalle connessioni al DNS | Mozilla, *Intent to ship: Network Partitioning*, lista dev-platform |

Sono scritti per la lezione il modello delle misure normali, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/web.test.mjs` confronta la pagina simulata con la formula, controlla la cache divisa e ricalcola i numeri del problema.

## Fonti della lezione su sessioni e richieste falsificate

| Affermazione | Fonte |
|---|---|
| I 64 bit di entropia, i 585 anni con diecimila tentativi al secondo e centomila sessioni; Secure, HttpOnly e SameSite; la rigenerazione all’accesso contro la fissazione; SameSite come difesa in profondità | OWASP, [*Session Management Cheat Sheet*](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) |
| Il collegamento al bonifico, il cookie valido, il gettone come codice invisibile calcolato sul cookie, il controllo del Referer | Anderson, §6.2.10.2 |
| La richiesta falsificata al nono posto nell’elenco del 2022 | Stallings e Brown, tabella 11.1 |
| Chrome 80 nel febbraio 2020, la sospensione di aprile, la ripresa di luglio con Chrome 84 | Chromium, [*SameSite Updates*](https://www.chromium.org/updates/same-site) |
| L’articolo generale del 2002 | J. Kelsey, FSE 2002, *LNCS* 2365, pp. 263–276, secondo Gluck, Harris e Prado |
| CRIME a ekoparty nel 2012 e la compressione di TLS disattivata; BREACH a Black Hat nell’agosto 2013; gli ingredienti e le capacità dell’attaccante; Outlook Web Access, circa il 95% dei tentativi, spesso in meno di trenta secondi; il riempimento casuale e l’errore standard che decresce come l’inverso della radice; la maschera di Tom Berson; le altre difese | Y. Gluck, N. Harris, A. Prado, [*BREACH: Reviving the CRIME Attack*](https://css.csail.mit.edu/6.566/2014/readings/breach.pdf), 2013 |
| Circa mille richieste per un gettone di 32 caratteri esadecimali | CERT/CC, [VU#987798](https://kb.cert.org/vuls/id/987798), 2013 |

Sono scritti per la lezione il modello dell’oracolo, la Proposizione 1 con la dimostrazione, la proporzione fra il costo e la varianza del riempimento, verificata sui valori calcolati, l’esperimento, la domanda e il problema. `tests/unit/web.test.mjs` confronta l’attaccante simulato con la formula, controlla la maschera e ricalcola i numeri del problema.

**Passi da non riprendere.** Anderson, §6.2.10.2, descrive la politica della stessa origine come comunicazione con l’indirizzo IP da cui il codice proviene: l’origine è la terna di schema, host e porta della RFC 6454.

## Fonti della lezione su tracciamento e consenso

| Affermazione | Fonte |
|---|---|
| Il gennaio 2016, il milione di siti; più di 81 000 terzi su almeno due siti, 123 su più dell’1%, sei organizzazioni su più del 10%; la sincronizzazione di 45 dei primi 50, 85 dei primi 100, 157 dei primi 200 e 460 dei primi 1000; il cookie passato a 82 terzi presenti su 752 dei primi mille siti; l’impronta della tela su 14 371 siti, l’1,6%, il 98,2% da programmi di terzi | S. Englehardt, A. Narayanan, [*Online Tracking: A 1-million-site Measurement and Analysis*](https://www.cs.princeton.edu/~arvindn/publications/OpenWPM_1_million_site_tracking_measurement.pdf), versione estesa dell’articolo di ACM CCS 2016 |
| L’osservatore passivo che collega i cookie e ricostruisce dal 62 al 73% della navigazione | S. Englehardt e altri, [*Cookies that give you away*](https://www.cs.princeton.edu/~arvindn/publications/cookie-surveillance-v2.pdf), WWW 2015 |
| Safari 13.1, 24 marzo 2020, il blocco di tutti i cookie di terza parte | J. Wilander, [*Full Third-Party Cookie Blocking and More*](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/), WebKit, 2020 |
| La protezione totale dei cookie di Firefox, predefinita per tutti gli utenti dei computer dal 14 giugno 2022 | Mozilla, [*Firefox rolls out Total Cookie Protection by default*](https://blog.mozilla.org/en/products/firefox/firefox-rolls-out-total-cookie-protection-by-default-to-all-users/), 2022 |
| L’articolo 5, paragrafo 3, modificato nel 2009 | Direttiva 2002/58/CE, modificata dalla direttiva 2009/136/CE |
| La definizione del consenso e il considerando 32 | Regolamento (UE) 2016/679, art. 4, punto 11, e considerando 32 |
| La casella già spuntata, la durata dei cookie e l’accesso dei terzi | Corte di giustizia, causa C-673/17, Planet49, sentenza del 1° ottobre 2019, nel [comunicato 125/19](https://curia.europa.eu/jcms/upload/docs/application/pdf/2019-10/cp190125en.pdf) |
| Lo scorrimento della pagina e i muri di cookie, maggio 2020 | Comitato europeo per la protezione dei dati, linee guida 05/2020, adottate il 4 maggio 2020 |
| 1426 siti con i banner del quadro di IAB Europe fra 28 257; 141, 236 su 508, 27 su 508 | C. Matte, N. Bielova, C. Santos, [*Do Cookie Banners Respect my Choice?*](https://arxiv.org/abs/1911.09964), IEEE S&P 2020 |
| Le cinque piattaforme, i primi diecimila siti del Regno Unito, 680 siti, l’11,8%; i 40 partecipanti, i 22–23 punti, gli 8–20 punti | M. Nouwens, I. Liccardi, M. Veale, D. Karger, L. Kagal, [*Dark Patterns after the GDPR*](https://arxiv.org/abs/2001.02479), CHI 2020 |

Sono scritti per la lezione il modello della coalizione, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/web.test.mjs` confronta la coalizione simulata con la formula, controlla i cookie divisi e ricalcola i numeri del problema.

**Passi da non riprendere.** L’articolo di Englehardt e Narayanan scrive «AdNexus» fra le sei organizzazioni; la lezione nomina soltanto le prime quattro.

## Fonti della lezione sulla riservatezza differenziale

| Affermazione | Fonte |
|---|---|
| L’87% della popolazione probabilmente unico per codice postale, sesso e data di nascita, sui dati del 1990; la lista elettorale | L. Sweeney, [*Simple Demographics Often Identify People Uniquely*](https://dataprivacylab.org/projects/identifiability/paper1.pdf), Carnegie Mellon University, 2000 |
| Il 63% sui dati del 2000 | P. Golle, [*Revisiting the Uniqueness of Simple Demographics in the US Population*](https://crypto.stanford.edu/~pgolle/papers/census.pdf), WPES 2006 |
| La ricostruzione da risposte a somme di sottoinsiemi con errore molto più piccolo di $\sqrt{n}$ | I. Dinur, K. Nissim, PODS 2003, secondo Anderson, §11.3 |
| Le 34 tabelle, le cinque variabili, il 70% degli isolati, 97 milioni di persone | J. M. Abowd e altri, [*A Simulated Reconstruction and Reidentification Attack on the 2010 U.S. Census*](https://arxiv.org/abs/2312.11283), 2023 |
| L’articolo del 2006, il rumore calibrato sulla sensibilità, la composizione; $\varepsilon = 1000$ come pubblicazione dei dati grezzi | C. Dwork, F. McSherry, K. Nissim, A. Smith, TCC 2006; Anderson, §11.3 |
| La ruota che indica il gruppo con probabilità $p$ | S. L. Warner, *Journal of the American Statistical Association* 60, 1965, nella [copia in rete](https://uvammm.github.io/docs/randomizedresponse.pdf) |
| Il bilancio di 19,61, di cui 17,14 per le persone e 2,47 per le abitazioni, deciso il 9 giugno 2021; i 12,2 dei dati di prova di aprile | U.S. Census Bureau, [comunicato del 9 giugno 2021](https://www.census.gov/newsroom/press-releases/2021/2020-census-key-parameters.html) |
| I conteggi esatti per scelta, fra cui la popolazione di ogni stato | U.S. Census Bureau, [*Comparing Differential Privacy With Older Disclosure Avoidance Methods*](https://www.census.gov/content/dam/Census/library/factsheets/2021/comparing-differential-privacy-with-older-disclosure-avoidance-methods.pdf), 2021 |
| La protezione più difficile da conoscere con valori così alti | National Academies of Sciences, Engineering, and Medicine, [*Assessing the 2020 Census: Final Report*](https://www.nationalacademies.org/read/27150/chapter/23), 2023, appendice F |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/web.test.mjs` confronta l’attaccante simulato con le formule, controlla che la risposta casuale tocchi il limite e che il rumore di Laplace resti sotto, e ricalcola i numeri del problema e della domanda.

**Passi da non riprendere.** Anderson, §11.3, scrive il fattore della definizione come $1 + \varepsilon$; l’articolo del 2006 e la lezione usano $e^{\varepsilon}$, che per $\varepsilon$ piccolo gli è vicino. Anderson riferisce anche una prima stima del Census Bureau, circa il 38% delle variabili ricostruite esattamente per poco meno del 20% della popolazione; la lezione usa il risultato pubblicato da Abowd e dai colleghi.

## Fonti della lezione su tracce di esecuzione e chiamate di sistema

| Affermazione | Fonte |
|---|---|
| Il modello del 1987 fondato sui profili del comportamento ordinario | D. E. Denning, *IEEE Transactions on Software Engineering* 13 (2), 1987, pp. 222–232 |
| Abuso e anomalia; gli antivirus e le firme; Cohen e il problema della terminazione; nessuna soluzione completa | Anderson, §§21.4.2.1 e 21.4.2.2 |
| Il teorema del 1953 | H. G. Rice, *Transactions of the American Mathematical Society* 74, 1953, pp. 358–366 |
| Il sé come comportamento normale; le finestre di chiamate; sendmail, 112 messaggi artificiali e più di un milione e mezzo di chiamate; circa 1500 voci con finestre di lunghezza 6; le novità che cessano dopo circa tremila chiamate; le intrusioni fra lo 0,3% e il 5,3% | S. Forrest, S. A. Hofmeyr, A. Somayaji, T. A. Longstaff, [*A Sense of Self for Unix Processes*](https://people.scs.carleton.ca/~soma/pubs/forrest-ieeesp96.pdf), IEEE S&P 1996, figura 1 e tabella 3 |
| L’attacco per imitazione con chiamate prive di effetto | D. Wagner, P. Soto, [*Mimicry Attacks on Host-Based Intrusion Detection Systems*](https://www.cs.purdue.edu/homes/ninghui/readings/AccessControl/wagner_soto_ccs02.pdf), ACM CCS 2002 |
| La stima della probabilità delle specie non ancora incontrate, attribuita a Turing | I. J. Good, *Biometrika* 40, 1953, pp. 237–264 |

Sono scritti per la lezione la dimostrazione del teorema di Rice nella forma qui data, il modello delle finestre indipendenti, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/detection.test.mjs` confronta il profilo simulato con la formula, controlla che la stima di Good e Turing superi la probabilità vera al più di $1/N$ e ricalcola i numeri del problema.

**Passi da non riprendere.** Il testo dell’articolo di Forrest dà per le intrusioni con finestre di lunghezza 6 un intervallo che non coincide con la sua tabella 3; la lezione usa la tabella.

## Fonti della lezione sulla frequenza di base

| Affermazione | Fonte |
|---|---|
| L’esame corretto nell’87% dei casi, la malattia nell’1% della popolazione, il 93,7% di positivi falsi; la risposta del 13% e i medici sotto il 50% | Stallings e Brown, appendice I, che riprende lo studio di M. Piattelli-Palmarini |
| La fallacia della frequenza di base nel rilevamento delle intrusioni | Stallings e Brown, §8.2 |
| L’esame corretto nel 99% dei casi e la malattia in una persona su diecimila; il milione di registrazioni al giorno, le due intrusioni contate per una o due, le dieci registrazioni per intrusione, la frequenza di base $2 \cdot 10^{-5}$; i due terzi con rilevamento perfetto e il 58% con $0{,}7$, al tasso di falsi allarmi di uno su centomila; il tasso di falsi allarmi come fattore limitante; l’operatore che tollera circa la metà di allarmi falsi e rischia di perdere fiducia | S. Axelsson, [*The Base-Rate Fallacy and the Difficulty of Intrusion Detection*](https://www.profsandhu.com/cs6393_s20/p186-axelsson.pdf), *ACM Transactions on Information and System Security* 3 (3), 2000, pp. 186–205, §§4, 5 e 8 |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, il calcolo della capacità dell’operatore, l’esperimento, la domanda e il problema. `tests/unit/detection.test.mjs` confronta gli allarmi simulati con la formula, controlla la soglia della maggioranza e ricalcola i numeri di Axelsson, della domanda e del problema.

## Fonti della lezione sulla scelta della soglia

| Affermazione | Fonte |
|---|---|
| Il lemma del 1933 | J. Neyman, E. S. Pearson, *Philosophical Transactions of the Royal Society A* 231, 1933, pp. 289–337 |
| La teoria della rilevazione dei segnali del 1954 | W. W. Peterson, T. G. Birdsall, W. C. Fox, *Transactions of the IRE Professional Group on Information Theory* 4, 1954, pp. 171–212 |
| L’area sotto la curva come probabilità che un caso positivo abbia un punteggio più alto di uno negativo | J. A. Hanley, B. J. McNeil, *Radiology* 143, 1982, pp. 29–36 |
| La valutazione del 1998 del Lincoln Laboratory con le curve ROC confrontate per dominanza; il costo atteso | J. W. Ulvila, J. E. Gaffney, [*Evaluation of Intrusion Detection Systems*](https://nvlpubs.nist.gov/nistpubs/jres/108/6/j86ulv.pdf), *Journal of Research of NIST* 108, 2003, pp. 453–473 |
| Le misure riunite in un quadro comune; l’avversario che si adatta | A. A. Cárdenas, J. S. Baras, K. Seamon, [*A Framework for the Evaluation of Intrusion Detection Systems*](https://user.eng.umd.edu/~baras/publications/papers/2005/05-37.pdf), IEEE S&P 2006 |

Sono scritti per la lezione la dimostrazione del lemma nella forma qui data, il caso dei punteggi normali, la Proposizione 2 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/detection.test.mjs` confronta i costi simulati con la formula, cerca numericamente il minimo e lo confronta con la soglia della Proposizione 2, e ricalcola i numeri della curva e del problema.

## Fonti della lezione sulla spiegazione delle decisioni

| Affermazione | Fonte |
|---|---|
| I sistemi che non si possono interpretare, difficili da verificare e da proteggere; sei metodi, quattro sistemi per i programmi ostili e le vulnerabilità; i criteri generali e quelli della sicurezza | A. Warnecke, D. Arp, C. Wressnegger, K. Rieck, [*Evaluating Explanation Methods for Deep Learning in Security*](https://arxiv.org/abs/1906.02108), IEEE EuroS&P 2020 |
| LIME e l’approssimazione locale con un modello interpretabile | M. T. Ribeiro, S. Singh, C. Guestrin, ACM KDD 2016 |
| L’unificazione di più metodi intorno ai valori di Shapley | S. M. Lundberg, S.-I. Lee, NeurIPS 2017 |
| Il valore e la sua unicità sotto le quattro proprietà | L. S. Shapley, *Annals of Mathematics Studies* 28, 1953, pp. 307–317 |
| La stima su ordini estratti a caso | E. Štrumbelj, I. Kononenko, *Knowledge and Information Systems* 41, 2014, pp. 647–665 |
| L’impalcatura che riconosce gli eventi artificiali e mostra un modello innocuo | D. Slack, S. Hilgard, E. Jia, S. Singh, H. Lakkaraju, [*Fooling LIME and SHAP*](https://arxiv.org/abs/1911.02508), AAAI/ACM AIES 2020 |

Sono scritti per la lezione il modello delle cinque caratteristiche, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/detection.test.mjs` calcola i valori di Shapley su tutti i 120 ordini, li confronta con le formule del problema, controlla la ripartizione esatta e le varianze, e confronta la stima simulata con la Proposizione 1.

## Fonti della lezione su dati contaminati e validazione

| Affermazione | Fonte |
|---|---|
| I dieci errori di metodo; i trenta articoli di dieci anni nelle quattro conferenze maggiori; il campione distorto nel 60%, le informazioni non disponibili nella pratica nel 57%, la valutazione soltanto in laboratorio nel 47%; almeno tre errori in ogni articolo | D. Arp e altri, [*Dos and Don’ts of Machine Learning in Computer Security*](https://www.usenix.org/system/files/sec22-arp.pdf), USENIX Security 2022 |
| I punteggi fino a 0,99; le distorsioni spaziale e temporale; il 10% di programmi ostili fuori dal laboratorio; i vincoli C1, C2 e C3; le 129 728 applicazioni dal gennaio 2014 al dicembre 2016; DREBIN da circa 0,91 a 0,58 e MaMaDroid da circa 0,83 a 0,32; l’apprendimento attivo fra i rimedi al decadimento | F. Pendlebury, F. Pierazzi, R. Jordaney, J. Kinder, L. Cavallaro, [*TESSERACT*](https://arxiv.org/abs/1807.07838), USENIX Security 2019 |
| SpamBayes reso inservibile con l’1% dei messaggi d’addestramento; il messaggio mirato tolto dalla casella nel 90% dei casi | B. Nelson e altri, [*Exploiting Machine Learning to Subvert Your Spam Filter*](https://www.usenix.org/legacy/event/leet08/tech/full_papers/nelson/nelson_html/), USENIX LEET 2008 |

Sono scritti per la lezione il modello della deriva, la Proposizione 1 con la dimostrazione, l’esperimento, la domanda e il problema. `tests/unit/detection.test.mjs` confronta il rilevamento simulato con le formule, controlla che la valutazione casuale superi quella nel tempo in ogni mese con deriva e coincida senza, e ricalcola i numeri della domanda e del problema.

## Fonti della lezione sulle catene di fornitura

| Affermazione | Fonte |
|---|---|
| La definizione dell’attacco alla catena di fornitura; l’attribuzione a Cozy Bear, ritenuto legato al governo russo, che la nega | Stallings e Brown, §8.1 |
| Il 12 dicembre 2020 e l’avviso di FireEye; gli aggiornamenti di Orion fra marzo e giugno 2020; la compilazione compromessa e l’archivio dei sorgenti pulito | SolarWinds, [Form 8-K del 14 dicembre 2020](https://www.sec.gov/Archives/edgar/data/1739942/000162828020017451/swi-20201214.htm) e [aggiornamento del 17 dicembre](https://www.sec.gov/Archives/edgar/data/1739942/000162828020017620/swi-20201217.htm) |
| Lo strumento che dal 20 febbraio 2020 inseriva SUNBURST nelle versioni compilate | SolarWinds, [Form 8-K dell’11 gennaio 2021](https://www.sec.gov/Archives/edgar/data/1739942/000173994221000015/swi-20210111.htm) |
| Fino a 18 000 clienti che scaricarono le versioni colpite, meno di cento violati | SolarWinds, [*An Investigative Update of the Cyberattack*](https://www.solarwinds.com/blog/an-investigative-update-of-the-cyberattack), 2021 |
| Gli aggiornamenti contaminati firmati digitalmente | FireEye, [*Highly Evasive Attacker Leverages SolarWinds Supply Chain*](https://cloud.google.com/blog/topics/threat-intelligence/evasive-attacker-leverages-solarwinds-supply-chain-compromises-with-sunburst-backdoor), 13 dicembre 2020 |
| Il 29 marzo 2024, la versione instabile di Debian, gli accessi lenti con ssh, liblzma, le versioni 5.6.0 e 5.6.1, l’assenza dalle distribuzioni stabili | A. Freund, [messaggio a oss-security](https://www.openwall.com/lists/oss-security/2024/03/29/4), 29 marzo 2024 |
| Gli archivi creati e firmati da Jia Tan | dichiarazione di L. Collin, [riportata su oss-security](https://www.openwall.com/lists/oss-security/2024/03/30/27), 30 marzo 2024 |
| I circa due anni di collaborazione, il diritto di scrivere e poi quello di pubblicare le versioni | S. James, [*xz-utils backdoor situation*](https://gist.github.com/thesamesam/223949d5a074ebc3dce9ee78baad9e27), 2024 |
| La segnalazione di Chen Zhaojun del 24 novembre 2021, la pubblicazione del 9 dicembre, il punteggio 10, le versioni da 2.0-beta9 a 2.14.1, il difetto presente dal 2013 | Apache Software Foundation, CVE-2021-44228, e le cronologie di CISA e dell’NCSC irlandese |
| La distinta dei componenti per ogni prodotto | Executive Order 14028, 12 maggio 2021, sezione 4, lettera e, punto vii |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, il giudizio sulle difese, la domanda e il problema. `tests/unit/conflict.test.mjs` controlla i limiti della proposizione e ricalcola i numeri del problema.

**Passi da non riprendere.** Stallings e Brown scrivono che l’aggiornamento di Orion raggiunse più di 18 000 clienti; SolarWinds parla di fino a 18 000 clienti che scaricarono le versioni colpite, e di meno di cento effettivamente violati.

## Fonti della lezione sull’attribuzione

| Affermazione | Fonte |
|---|---|
| Princip, il 28 giugno 1914 e lo Stato serbo; l’attribuzione come problema tecnico intrattabile e come vantaggio dell’attaccante debole; un’arte quanto una scienza, un processo graduato; l’attribuzione è ciò che gli Stati ne fanno; il modello Q con i livelli tattico, operativo e strategico e la comunicazione | T. Rid, B. Buchanan, [*Attributing Cyber Attacks*](https://doi.org/10.1080/01402390.2014.977382), *Journal of Strategic Studies* 38 (1–2), 2015, pp. 4–37 |
| L’anonimato più difficile di quanto si creda, gli errori di sicurezza operativa, le aziende che attribuiscono con probabilità ragionevole anche molte operazioni sotto falsa bandiera | Anderson, §2.2.5 |
| Il febbraio 2013, il 2006, le 141 organizzazioni di venti settori, l’Unità 61398 nella stessa zona di Shanghai, i circa tremila indicatori, l’ipotesi alternativa giudicata improbabile | Mandiant, *APT1: Exposing One of China’s Cyber Espionage Units*, 2013, e [l’annuncio della pubblicazione](https://cloud.google.com/blog/topics/threat-intelligence/mandiant-exposes-apt1-chinas-cyber-espionage-units/) |
| Le tattiche con cui alcuni gruppi seminano indizi falsi | B. Bartholomew, J. A. Guerrero-Saade, [*Wave your false flags!*](https://virusbulletin.com/blog/2016/november/vb2016-paper-wave-your-false-flags-deception-tactics-muddying-attribution-targeted-attacks), Virus Bulletin 2016 |
| L’intestazione Rich identica a quella di campioni di Bluenoroff, attribuiti a Lazarus, e incompatibile con il file che la contiene | Kaspersky GReAT, [*The devil’s in the Rich header*](https://securelist.com/the-devils-in-the-rich-header/84348/), Securelist, 2018 |
| Igor Soumenkov e l’intestazione contraffatta | [*Olympic Destroyer’s False Flag Changes the Game*](https://www.darkreading.com/attacks-breaches/olympic-destroyers-false-flag-changes-the-game/d/d-id/1331222), Dark Reading, 8 marzo 2018 |
| L’accusa contro sei ufficiali dell’Unità 74455 del GRU, annunciata il 19 ottobre 2020, anche per Olympic Destroyer e i Giochi di PyeongChang | U.S. Department of Justice, [comunicato del 19 ottobre 2020](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) |
| L’attribuzione britannica allo stesso reparto e il tentativo di farsi passare per nordcoreani e cinesi | UK Foreign, Commonwealth and Development Office, [comunicato del 19 ottobre 2020](https://www.gov.uk/government/news/uk-exposes-series-of-russian-cyber-attacks-against-olympic-and-paralympic-games) |

Sono scritti per la lezione la Proposizione 1 con la dimostrazione, la discussione sull’indipendenza degli indizi, la domanda e il problema. `tests/unit/conflict.test.mjs` confronta la probabilità calcolata dalla legge congiunta con il prodotto dei rapporti, controlla il limite $1/q$ e ricalcola i numeri del problema.

**Passi da non riprendere.** L’articolo di Dark Reading riferisce soltanto che un’intestazione era stata contraffatta; la corrispondenza esatta con i campioni di Lazarus viene dall’analisi pubblicata da Kaspersky.

## Fonti della lezione sulle norme

| Affermazione | Fonte |
|---|---|
| L’apertura alla firma a Budapest il 23 novembre 2001, l’entrata in vigore il 1° luglio 2004, i reati e i poteri di indagine | Consiglio d’Europa, Convenzione sulla criminalità informatica, STE n. 185 |
| L’adozione senza votazione del 24 dicembre 2024 con la risoluzione 79/243; l’apertura alla firma ad Hanoi il 25 ottobre 2025; l’entrata in vigore novanta giorni dopo la quarantesima ratifica | UNODC, [pagina della Convenzione](https://unodc.org/unodc/en/cybercrime/convention/home.html); [comunicato del Presidente dell’Assemblea generale](https://www.un.org/pga/79/2024/12/24/press-release-un-general-assembly-adopts-landmark-convention-on-cybercrime), 24 dicembre 2024; [UN News](https://news.un.org/en/story/2025/10/1166182), ottobre 2025 |
| Il primo manuale del 2013, il Manuale di Tallinn 2.0 del 2017, le 154 regole con i commenti che registrano i disaccordi | M. N. Schmitt (a cura di), *Tallinn Manual 2.0 on the International Law Applicable to Cyber Operations*, Cambridge University Press, 2017 |
| Il manuale che sosterrebbe l’accusa anche contro un paese della NATO | Anderson, §23.8.4 |
| Il rapporto del luglio 2015, i venti Stati, le norme volontarie e non vincolanti, fra cui quelle sulle infrastrutture critiche | Nazioni Unite, [A/70/174](https://www.dfat.gov.au/sites/default/files/ungge-2015-a70174.pdf), 22 luglio 2015, §13 |
| La risoluzione del 23 dicembre 2015 che invita gli Stati a lasciarsi guidare dal rapporto | Nazioni Unite, [A/RES/70/237](https://digitallibrary.un.org/record/815989/files/A_RES_70_237-EN.pdf) |
| I tornei, i pagamenti 5, 3, 1 e 0, l’ombra del futuro | R. Axelrod, *The Evolution of Cooperation*, Basic Books, 1984 |

Sono scritti per la lezione il modello del grilletto con attribuzione incerta, la Proposizione 1 con la dimostrazione, la domanda e il problema. `tests/unit/conflict.test.mjs` controlla che alla soglia la deviazione non guadagni né perda, che sotto la soglia convenga e sopra no, e ricalcola i numeri del problema.

## Fonti della lezione sulla natura del conflitto nel ciberspazio

| Affermazione | Fonte |
|---|---|
| Le espressioni adottate dal Pentagono nel 1998, 2006 e 2013; l’attribuzione impossibile e la vittoria senza vittime fra le idee abbandonate; i paesi sviluppati più esposti, i criminali di guerra | Anderson, §23.8.4 |
| Il titolo da Giraudoux; la guerra come atto violento, strumentale e politico; nessun attacco che li possieda insieme; sabotaggio, spionaggio e sovversione | T. Rid, [*Cyber War Will Not Take Place*](https://doi.org/10.1080/01402390.2011.608939), *Journal of Strategic Studies* 35 (1), 2012, pp. 5–32 |
| I danni temporanei, il bisogno di altri mezzi per un vantaggio durevole, il vantaggio per chi è già forte | E. Gartzke, [*The Myth of Cyberwar*](https://doi.org/10.1162/ISEC_a_00136), *International Security* 38 (2), 2013, pp. 41–73 |
| La segnalazione di VirusBlokAda del 17 giugno 2010; le vulnerabilità non corrette, il driver firmato, il primo programma capace di nascondersi in un controllore, il software Siemens, le infezioni in Iran | N. Falliere, L. O Murchu, E. Chien, [*W32.Stuxnet Dossier*](https://www.cs.umd.edu/class/fall2023/cmsc614/papers/stuxnet-dossier.pdf), Symantec, versione 1.4, febbraio 2011 |
| Il 23 dicembre 2015, le tre società, circa 225 000 clienti; la ricognizione, le credenziali rubate, la cancellazione dei dati, il blocco dei centralini | R. M. Lee, M. J. Assante, T. Conway, [*Analysis of the Cyber Attack on the Ukrainian Power Grid*](https://nsarchive.gwu.edu/sites/default/files/documents/3891751/SANS-and-Electricity-Information-Sharing-and.pdf), E-ISAC e SANS, 18 marzo 2016 |
| La furtività e la persistenza; Stuxnet da usare presto; la pazienza per le occasioni di posta alta | R. Axelrod, R. Iliev, [*Timing of cyber conflict*](https://public.websites.umich.edu/~axe/PNAS-2014-Axelrod-1298-303.pdf), *PNAS* 111 (4), 2014, pp. 1298–1303 |

Sono scritti per la lezione la versione semplificata del modello di Axelrod e Iliev, con le occasioni uniformi e la furtività nulla, la Proposizione 1 con la dimostrazione, la domanda e il problema. `tests/unit/conflict.test.mjs` confronta la soglia con l’iterazione dei valori, controlla che cresca con la persistenza e ricalcola i numeri del problema.

## Fonti della lezione su Diffie e Hellman

| Affermazione | Fonte |
|---|---|
| Lo scambio, la stima di $p^{1/2}$ operazioni per il logaritmo, le $2b$ moltiplicazioni, la sola direzione dimostrata, Merkle e Gill | W. Diffie, M. E. Hellman, *IEEE Transactions on Information Theory* 22 (6), 1976, pp. 644–654, §§III e VI, nella [copia in rete](https://ee.stanford.edu/~hellman/publications/24.pdf) |
| Williamson nel 1974, i documenti del GCHQ del 1997 | B. Schneier, [*The Secret Story of Non-Secret Encryption*](https://www.schneier.com/essays/archives/1998/04/the_secret_story_of.html), *Dr. Dobb’s Journal*, 1998 |
| Il primato di 795 bit, i 3072 bit, le curve ellittiche, il telefono STU-2, l’obbligo in TLS 1.3 | Anderson, §§5.7.2, 5.7.5.3 e 5.7.8 |
| L’attacco contro le firme senza nomi | W. Diffie, P. C. van Oorschot, M. J. Wiener, *Designs, Codes and Cryptography* 2, 1992, pp. 107–125, secondo Krawczyk |
| BADH, l’esempio della banca, la variante ISO e i suoi inconvenienti, SIGMA e IKE | H. Krawczyk, CRYPTO 2003, nella [versione completa](https://www.cs.bu.edu/~goldbe/teaching/sigma.pdf), §§3.1, 4 e 5.1 |
| La ricerca resta NP-completa con prodotti negli esponenti | Y. Chevalier, R. Küsters, M. Rusinowitch, M. Turuani, FSTTCS 2003, dal sommario |
| I valori di ordine piccolo e il controllo del valore ricevuto | R. Zuccherato, [RFC 2785](https://www.rfc-editor.org/rfc/rfc2785), 2000, §§1.2, 2 e 3.1 |
| L’impronta che impegna prima di vedere, la probabilità di 1 su 65536 | P. Zimmermann, A. Johnston, J. Callas, [RFC 6189](https://www.rfc-editor.org/rfc/rfc6189), 2011, §4.4.1.1 |
| I primi comuni, la settimana di calcolo, il minuto, i 1024 bit | D. Adrian et al., ACM CCS 2015, dal sommario e dalla [versione del 2019](https://zakird.com/papers/p106-adrian.pdf) |

La proposizione sulle deduzioni e la sua dimostrazione sono scritte per la lezione; il criterio è quello che `knowledge.mjs` applica. Sono scritti per la lezione anche l’esempio numerico, i calcoli della domanda, che suppongono un millesimo di secondo per ogni elevamento a potenza, e il problema. `tests/unit/groups.test.mjs` ritrova gli attacchi della lezione e degli esercizi, controlla il problema e confronta la ricerca con una che offre all’avversario più elementi del gruppo; con due sessioni la variante ISO resiste. Che un’impronta con il nome del mittente basti, nel secondo esercizio, anche quando la scrive soltanto $B$ è un esito della ricerca, coerente con l’analisi di Krawczyk ma non affermato da lui.

## Fonti della lezione su Bell e LaPadula

| Affermazione | Fonte |
|---|---|
| Lo stato, le tre proprietà, il teorema fondamentale, la regola che modifica il livello di un oggetto | D. E. Bell, L. J. LaPadula, MITRE MTR-2997, 1976, secondo l’esposizione di Bishop, §§5.2–5.4 |
| Il teorema vale anche con la condizione opposta alla proprietà stella | J. McLean, *Information Processing Letters* 20 (2), 1985, pp. 67–70, secondo Bishop, §5.4.1 |
| Il sistema Z, la risposta sulla tranquillità, l’insufficienza delle definizioni fondate sui soli stati | J. McLean, *IEEE Symposium on Security and Privacy*, 1987, pp. 123–131, §§4–6, nella [copia in rete](https://www.cs.purdue.edu/homes/ninghui/readings/AccessControl/mcLean_87.pdf) |
| Il contesto degli anni Sessanta, lo studio del 1972, ADEPT-50, l’accumulo ai livelli alti | Anderson, §§9.3.1–9.3.4 |

Le tre proposizioni sono dimostrate nel testo e controllate da `tests/unit/levels.test.mjs`. In una prova più ampia, su 10.000 esecuzioni casuali con livello corrente che non scende, nessuna ha trasmesso informazione verso il basso; su altre 10.000, nelle quali può scendere, lo hanno fatto in 202, benché ogni stato fosse sicuro. I conteggi usano il generatore di `tests/support/random.mjs`, con seme 1. La Proposizione 3 rende esplicita, con quattro stati, la tesi di McLean, che nell’articolo è sostenuta per mezzo del sistema Z.

## Fonti della lezione su Biba

| Affermazione | Fonte |
|---|---|
| Le tre politiche, il danno diretto e quello indiretto, le minacce interne affidate alla verifica, i limiti dichiarati della politica ad anelli | K. J. Biba, MITRE MTR-3153, Rev. 1, 1977, pp. 13–18, 27–34 e 50–51, nella [copia in rete](https://apps.dtic.mil/sti/pdfs/ADA039324.pdf) |
| La prima versione del 1975, l’elettrocardiografo | Anderson, §9.3.5 |
| Livelli di Windows, divieto iniziale di scrivere più in alto, livello minore all’avvio di un programma | Microsoft, [Mandatory Integrity Control](https://learn.microsoft.com/en-us/windows/win32/secauthz/mandatory-integrity-control) e [Windows Integrity Mechanism Design](https://learn.microsoft.com/en-us/previous-versions/dotnet/articles/bb625963(v=msdn.10)) |
| L’integrità si può violare con un calcolo sbagliato, senza passaggi dall’esterno | A. Sabelfeld, A. C. Myers, *IEEE Journal on Selected Areas in Communications* 21 (1), 2003 |
| Riservatezza e integrità per le aziende | S. B. Lipner, *IEEE Symposium on Security and Privacy*, 1982, secondo Bishop, §6.3 |

Le proposizioni 1, 2 e 3 e il problema dell’azienda sono controllati da `tests/unit/integrity.test.mjs`. Su 10.000 esecuzioni casuali per ciascuna politica, quella stretta e quella del livello di magra non hanno ammesso alcun passaggio dal basso verso l’alto; quella ad anelli lo ha ammesso in 6.150.

## Fonti della lezione su Clark e Wilson

| Affermazione | Fonte |
|---|---|
| Le nove regole, le procedure eseguite una alla volta, le terne della regola E2, le certificazioni affidate alle persone e da ridurre al minimo | D. D. Clark, D. R. Wilson, *IEEE Symposium on Security and Privacy*, 1987, pp. 184–194, nella ristampa in appendice a [NIST SP 500-160](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-160.pdf), pp. A-1-12 – A-1-15 |
| Il vincolo dei conti di una banca, le copie distinte di una procedura in Unix | Bishop, §6.4 |
| I due autori, il versamento sul conto sbagliato, le utenze fittizie | Anderson, §12.2 |
| La scelta di persone distinte per operazioni distinte | P. Hall, *Journal of the London Mathematical Society* 10, 1935, pp. 26–30 |

Gli autori osservano che la regola E1 si potrebbe ricavare dalla E2, e la conservano (p. A-1-13); la lezione la mantiene come loro. La Proposizione 1 rende esplicito l’argomento dell’articolo. Le Proposizioni 2, 3 e 4 e il problema delle persone sufficienti sono dimostrati nella lezione e non provengono dalle fonti elencate, salvo il teorema di Hall. La Proposizione 2 è l’osservazione, nota per le relazioni a tre termini nella teoria delle basi di dati, che le proiezioni a coppie non bastano sempre a ricostruirle.

## Fonti della lezione sulla non interferenza

| Affermazione | Fonte |
|---|---|
| La definizione per mezzo delle risposte e della successione ridotta | J. A. Goguen, J. Meseguer, *IEEE Symposium on Security and Privacy*, 1982, pp. 11–20, definizioni 3 e 4, nella [copia in rete](https://www.cs.purdue.edu/homes/ninghui/readings/AccessControl/goguen_meseguer_82.pdf) |
| Il teorema di svolgimento | J. A. Goguen, J. Meseguer, *IEEE Symposium on Security and Privacy*, 1984, secondo Rushby; nella forma di J. Rushby, [CSL-92-02](https://www.csl.sri.com/~rushby/papers/csl-92-2-long.pdf), SRI International, 1992, teorema 1, p. 10 |
| Una relazione adatta esiste sempre | Rushby, teorema 6, pp. 22–23 |
| Le condizioni sotto le quali le regole di Bell e LaPadula sono sufficienti | Rushby, teorema 2 e corollario 1, pp. 12–15 e 19–20 |
| Le politiche con un intermediario | Rushby, pp. 1–4 e capitolo 4 |
| Il tempo polinomiale per i sistemi finiti | S. Eggert, R. van der Meyden, H. Schnoor, T. Wilke, *IEEE Symposium on Security and Privacy*, 2011, pp. 196–211 |
| I blocchi che non ritardano chi scrive dal basso, e l’attesa senza limite di chi legge dall’alto | J. McDermott, S. Jajodia, [*Orange Locking*](https://apps.dtic.mil/sti/pdfs/ADA465539.pdf), Naval Research Laboratory, 1992, §§3–6 |
| Le proprietà di insiemi di esecuzioni | M. R. Clarkson, F. B. Schneider, *Journal of Computer Security* 18 (6), 2010, pp. 1157–1210, letto nella versione del 2009 |
| Due copie affiancate | G. Barthe, P. R. D’Argenio, T. Rezk, *Mathematical Structures in Computer Science* 21 (6), 2011, dal sommario |
| La composizione con spazi limitati | D. McCullough, *IEEE Symposium on Security and Privacy*, 1988, pp. 177–186, secondo Bishop, §8.2.4 |

Il documento conteso è un caso particolare del problema dei lettori e degli scrittori trattato da McDermott e Jajodia. La Proposizione 2 riunisce il teorema 6 di Rushby e un procedimento elementare; la dimostrazione della Proposizione 3 è scritta per la lezione, mentre l’enunciato è noto. `tests/unit/interference.test.mjs` confronta l’esame delle coppie con la definizione, provata su tutte le successioni abbastanza lunghe da distinguere due stati, in 400 macchine casuali; costruisce il secondo sistema della Proposizione 3 per 300 esecuzioni casuali; controlla il problema del contatore per ogni $N$ fino a 12.

## Fonti della lezione sul flusso nei programmi

| Affermazione | Fonte |
|---|---|
| Flussi espliciti e impliciti, le regole del compilatore, l’indecidibilità ricondotta alla fermata | D. E. Denning, P. J. Denning, *Communications of the ACM* 20 (7), 1977, pp. 504–513, §2.2 e tabella I, nella [copia in rete](https://www.cs.utexas.edu/~shmat/courses/cs380s/denning.pdf) |
| La correttezza delle regole, per esecuzioni che si fermano | D. Volpano, G. Smith, C. Irvine, *Journal of Computer Security* 4 (2–3), 1996, pp. 167–187, lemmi 6.3 e 6.4, teorema 6.8, nella [copia in rete](https://people.mpi-sws.org/~dg/teaching/lis2014/modules/ifc-1-volpano96.pdf) |
| I due lemmi come corrispettivo delle proprietà semplice e stella | D. Volpano, G. Smith, *A Type-Based Approach to Program Security*, 1997, dal sommario |
| La macchina con i livelli fissi, che ignora gli assegnamenti vietati; il programma che copia un segreto con un assegnamento mancato | J. S. Fenton, *The Computer Journal* 17 (2), 1974, pp. 143–147, e D. E. Denning, secondo Bishop, §§16.4.1–16.4.2 |
| I controlli limitati all’esecuzione, con livelli fissi e con livelli che seguono i valori | A. Russo, A. Sabelfeld, [*Dynamic vs. Static Flow-Sensitive Security Analysis*](https://www.cse.chalmers.se/~andrei/csf10.pdf), 2010, §1, figura 1 e teorema 1 |
| Quanto si può rivelare attraverso l’arresto | A. Askarov, S. Hunt, A. Sabelfeld, D. Sands, [ESORICS 2008](https://www.cse.chalmers.se/~andrei/esorics08.pdf), dal sommario |
| Jif come estensione di Java | A. Sabelfeld, A. C. Myers, *IEEE Journal on Selected Areas in Communications* 21 (1), 2003 |

La dimostrazione della Proposizione 1 segue l’idea di Volpano, Smith e Irvine, con un’induzione sul numero dei passi. La regola sui cicli del problema è una forma semplice di quelle studiate dagli stessi autori, e la dimostrazione è scritta per la lezione. `tests/unit/flows.test.mjs` prova le due proposizioni su 700 programmi casuali: dei 101 accettati nessuno distingue due segreti per mezzo dei risultati, e dei 599 respinti 136 sono innocui.

## Santos, *Cybersecurity: A Practical Engineering Approach*

H. M. D. Santos, CRC Press, 2022. Manuale di ingegneria della sicurezza con esercizi di laboratorio. Serve per il versante pratico e normativo; la parte formale sui protocolli e la storia vi sono assenti.

| Capitolo | Argomento | Dove serve |
|---|---|---|
| 1, §1.4 (pp. 6–15) | proprietà, risorse, eventi, minacce, vulnerabilità, controlli, secondo ISO/IEC 27001 | Fondamenti |
| 1, §§1.5–1.8 (pp. 15–34) | rischio, controlli, misure e loro maturità | Fondamenti, Conflitto |
| 2, §2.3 (pp. 47–53) | matrice degli accessi, liste, capacità | Modelli, Accessi |
| 2, §2.4 (pp. 53–62) | DAC, MAC, RBAC, ABAC; Bell e LaPadula, Biba, Clark e Wilson, muraglia cinese, reticoli | Modelli |
| 2, §2.5 (pp. 62–67) | RADIUS, TACACS+, 802.1X, Kerberos | Protocolli, Reti |
| 2, §§2.7–2.8 (pp. 69–86) | autenticazione delle persone, identità federate | Accessi |
| 3, §3.3 (pp. 89–109) | cifrari, impronte, firme, gestione delle chiavi, infrastrutture a chiave pubblica | Crittografia, Reti |
| 4 (pp. 131–170) | protocolli di Internet e loro debolezze, analisi del traffico | Reti |
| 5, §§5.2–5.4 (pp. 172–188) | difesa in profondità, filtri | Reti |
| 5, §5.6 (pp. 202–210) | sistemi di rilevamento, errori dei due tipi, curve DET e ROC | Rilevamento |
| 5, §5.8 (pp. 240–254) | reti private, TLS, SSH, IPSec | Reti |
| 6 (pp. 261–294) | prove di penetrazione | fuori dall’ambito del sito, salvo il quadro metodologico |

**Passi da non riprendere.** La lettura ha rilevato alcune imprecisioni, da correggere quando si usa il libro.

| Pagina | Nel testo | Correzione |
|---|---|---|
| 57, nota 1 | Multics avviato nel 1995 e in uso fino alla fine del XIX secolo | il progetto risale alla metà degli anni Sessanta del Novecento |
| 98 | per provare in un anno tutte le chiavi di 128 bit occorrono circa 10³⁰ chiavi al secondo | 2¹²⁸ diviso per i secondi di un anno dà circa 1,1 · 10³¹ |
| 99 | il secondo valore MD5 è attribuito a «a message» | è quello di «A messagea message», perché l’oggetto accumula i due testi; ricalcolato |
| 100 | DSA come «Digital Standard Algorithm» | Digital Signature Algorithm |
| 102 | lo scambio di Diffie e Hellman sarebbe ormai insicuro | lo è con gruppi troppo piccoli; nella forma effimera è alla base di TLS 1.3 |
| 207, eq. 5.1 | accuratezza = (FP + FN) / totale | quella formula è il tasso di errore; l’accuratezza è (TP + TN) / totale |
| 248 | porta 445 per HTTPS | 443 |

## Anderson, *Security Engineering*

R. Anderson, 3ª ed., Wiley, 2020; il volume è gratuito sul [sito dell’autore](https://www.cl.cam.ac.uk/archive/rja14/book.html). Espone la materia per casi, con attenzione agli incentivi e agli errori ricorrenti; le dimostrazioni vi sono rare e vanno prese dagli altri manuali. Per le prime lezioni sono stati letti per intero i capitoli 1 e 4, e i §§2.2.3, 3.4.4.6, 3.4.9, 5.2.4, 5.3, 5.4.1.1, 5.4.3.1, 5.5.1–5.5.6, 5.6.1, 5.6.2, 5.7.2, 5.7.3, 6.2.2–6.2.4, 6.2.11–6.3.1, 6.4.3, 7.2.1, 8.3.3, 8.6, 9.1–9.3, 9.6.3, 12.2, 12.4.3, 19.4–19.4.2, 19.4.5, 21.2.1–21.2.5, 21.3.1, 21.4.1, 21.5.2.4, 21.6, 22.4.1.3 e 27.2; degli altri è stato consultato l’indice, e la tabella dice dove serviranno.

| Capitolo | Argomento | Dove serve |
|---|---|---|
| 1 (pp. 3–16) | politica, meccanismo, garanzia, incentivo; definizioni | **Fondamenti 1** |
| 2 (pp. 17–62) | gli avversari: Stati, criminalità, dilettanti; attribuzione | Fondamenti, Conflitto |
| 3 (pp. 63–118) | psicologia, inganno, password | **Accessi 1** (§§3.4.4.6, 3.4.9.1), Accessi |
| 4 (pp. 119–144) | domanda e risposta, riflessione, ripetitori, Needham e Schroeder, Kerberos, garanzia del progetto | **Protocolli 2 e 3** |
| 5 (pp. 145–206) | modelli di sicurezza, cifrari, modi d’uso, impronte, TLS | **Crittografia 1** (§§5.3, 5.5.1, 5.5.3), **Crittografia 2** (§§5.3.1, 5.6.1), **Crittografia 3** (§§5.2.4, 5.5.2, 5.5.5, 5.5.6), **Crittografia 4** (§§5.3.5, 5.6.2, 5.7.2.3), **Crittografia 5** (§§5.7.2, 5.7.3), **Crittografia 6** (§§5.3, 5.4.1.1, 5.4.3.1), **Crittografia 7** (§5.3), Crittografia, Protocolli, **Fondamenti 4** (nota al §5.7.5) |
| 6 (pp. 207–242) | permessi, capacità, isolamento, protezione hardware | **Accessi 2** (§§6.2.2–6.2.4, 6.4.3), **Accessi 3** (§§6.2.12, 6.3) |
| 7 (pp. 243–274) | concorrenza, guasti bizantini, nomi | Reti, Protocolli |
| 8 (pp. 275–312) | economia della sicurezza | **Fondamenti 3** (§8.6), Conflitto |
| 9 (pp. 315–340) | rapporto Anderson, Bell e LaPadula, Biba, canali nascosti | **Modelli 2**, Origini, **Canali laterali 1** (§9.6.3) |
| 10 (pp. 341–374) | compartimenti, reticoli, muraglia cinese, cartelle cliniche | Modelli |
| 11 (pp. 375–404) | controllo dell’inferenza, riservatezza differenziale | Web |
| 12 (pp. 405–470) | contabilità, Clark e Wilson, carte di pagamento | **Modelli 4**, Protocolli |
| 13, 14, 16 | serrature, contatori, stampa di sicurezza | esempi |
| 15 (pp. 529–548) | autenticazione incondizionata, controllo condiviso | Crittografia |
| 17 (pp. 571–598) | biometria, errori dei due tipi | Accessi, Rilevamento |
| 18, 19 (pp. 599–666) | resistenza alla manomissione, canali laterali | **Canali laterali 1** (§19.4), **Canali laterali 2** (§§19.4.1, 19.4.2), **Canali laterali 3** (§19.4.1), **Canali laterali 4** (§19.4.5), Canali laterali |
| 20 (pp. 667–698) | Signal, Tor, moduli hardware, registri distribuiti | Crittografia, Reti |
| 21 (pp. 699–736) | instradamento, nomi, negazione del servizio, malware, certificati | **Reti 1** (§§21.2.1, 21.2.2), **Reti 2** (§§21.4.1, 21.5.2.4), **Reti 4** (§§21.2.2–21.2.5), Rilevamento, **Fondamenti 4** (§§21.3.1, 21.6) |
| 22 (pp. 737–776) | telefoni, applicazioni | Reti, Accessi, **Fondamenti 2** (§22.4.1.3) |
| 23 (pp. 777–814) | guerra elettronica e dell’informazione | Conflitto |
| 25 (pp. 865–908) | apprendimento automatico, elezioni | Rilevamento, Conflitto |
| 26 (pp. 909–964) | sorveglianza, protezione dei dati | Web, Conflitto |
| 27, 28 (pp. 965–1058) | rischio, sviluppo, valutazione, sostenibilità | **Fondamenti 3** (§27.2), Conflitto |

**Passi da precisare.** I valori numerici ripresi nelle lezioni sono stati ricalcolati.

| Pagina | Nel testo | Precisazione |
|---|---|---|
| 121 | con cento vetture la ricerca dura «less than a minute» | con codici distinti e casuali la media è 65537/101 ≈ 649 tentativi, 65 secondi; è la mediana, circa 45 secondi, a essere inferiore a un minuto |
| 124 | sei codici ben scelti bastano a violare la serratura | ne bastano quattro (0, 1, 32768, 32769), e tre sono insufficienti: è il problema della lezione Protocolli 2, controllato da una prova automatica |
| 130 | il racconto dell’identificazione aggirata in volo | Anderson stesso riferisce che è contestato; le lezioni non lo riprendono |
| 139 | la debolezza del protocollo a chiave segreta del 1978 è illustrata con la perdita della chiave di Alice | la formulazione classica riguarda una vecchia chiave di sessione: D. Denning, G. M. Sacco, 1981, ed è quella seguita dalla lezione Protocolli 3 |
| 968 | nella figura 27.1 la frode maggiore agli sportelli automatici, 250 000 dollari con 0,2 casi all’anno, ha una perdita attesa di 100 000 dollari | il prodotto è 50 000 dollari; la lezione Fondamenti 3 riporta il valore corretto, e `tests/unit/risk.test.mjs` lo controlla |
| 246 | DigiNotar avrebbe emesso i certificati falsi il 9 luglio 2011, e l’attacco sarebbe diventato pubblico «on the 29th», che nel contesto si legge come il 29 luglio | secondo il rapporto di Fox-IT il primo certificato falso per Google è del 10 luglio, e l’attacco divenne pubblico il 29 agosto; la lezione Fondamenti 4 segue il rapporto |
| 321 | nel sistema Z un utente chiederebbe all’amministratore di declassificare per un certo tempo un documento | nell’articolo di McLean del 1987 (§4) non vi è amministratore: ogni richiesta di accesso porta tutti i soggetti e tutti gli oggetti al livello più basso |
| 1038 | il difensore, con $10^8$ ore di prova, troverebbe $100\,000$ difetti | il valore atteso è $10^6(1 - e^{-0{,}1}) \approx 95\,163$: è un arrotondamento, e la lezione Origini 3 riporta entrambi i numeri |
| 1080 | la conferenza di Corbató è citata in *Communications of the ACM* «v 4 no 9» | il volume è il 34, settembre 1991 |
| 711 | il verme «should have recognised machines that were already infected», ma la funzione non avrebbe funzionato; colpì il 10% delle 60 000 macchine | secondo Eichin e Rochlis il programma saltava il controllo una volta su sette, e il controllo era scritto in modo da funzionare raramente; la quota del 10% era una congettura applicata a tutta la rete, come ricostruisce il capitolo «La soglia del contagio» di Ars Cybernetica |

## Bishop, *Computer Security: Art and Science*

M. Bishop, Pearson, 2003: è la **prima** edizione, in ristampa, letta da una scansione. La seconda, del 2018, ha capitoli e pagine diversi, e i rinvii del sito vanno intesi alla prima. È il manuale più utile per i modelli formali, con enunciati e dimostrazioni. Sono stati letti i §§2.3–2.7 e 3.1–3.3.1, i capitoli 5 e 6, i §§8.1–8.3, i §§10.1–10.2, il §15.2, i §§16.1, 16.3 e 16.4, i §§17.1 e 17.3, i §§23.3.1, 23.4.5.1 e 29.5.3.3 e il capitolo 13; degli altri è stato consultato l’indice.

| Capitolo | Argomento | Dove serve |
|---|---|---|
| 1 (pp. 3–28) | minacce, politica e meccanismo, garanzia | Fondamenti |
| 2, 3 (pp. 31–92) | matrice degli accessi, decidibilità, *take-grant*, matrice tipata | **Modelli 1** |
| 4 (pp. 95–122) | politiche di sicurezza, meccanismi sicuri e precisi | Modelli |
| 5 (pp. 123–150) | Bell e LaPadula, il teorema fondamentale e la critica di McLean con il sistema Z | **Modelli 2** |
| 6 (pp. 151–168) | Biba, Lipner, Clark e Wilson | **Modelli 3 e 4** |
| 7 (pp. 169–186) | muraglia cinese, cartelle cliniche, ruoli | Modelli |
| 8 (pp. 187–214) | non interferenza, teorema di svolgimento, composizione di politiche | **Modelli 5**; Fondamenti 1 |
| 9–11 (pp. 217–308) | cifrari, scambio di chiavi, certificati | Crittografia, **Protocolli 3** |
| 12 (pp. 309–338) | password, domanda e risposta, biometria | Accessi |
| 13 (pp. 341–352) | gli otto principi di Saltzer e Schroeder, con esempi | **Fondamenti 2** |
| 14–16 (pp. 353–438) | identità, liste e capacità, flusso dell’informazione nei programmi | **Accessi 2** (§15.2), Accessi, **Modelli 6** |
| 17 (pp. 439–474) | confinamento, canali nascosti | **Canali laterali 1** (§§17.1, 17.3), **Canali laterali 2** (§17.1) |
| 18–21 (pp. 477–610) | garanzia, metodi formali, valutazione | Fondamenti |
| 22 (pp. 613–643) | programmi ostili, teoria | Rilevamento; Ars Cybernetica |
| 23–25 (pp. 645–770) | vulnerabilità, registri, rilevamento | **Accessi 4** (§23.3.1), Rilevamento |
| 32 (pp. 935–940) | entropia | Crittografia |

**Passi da non riprendere.**

| Pagina | Nel testo | Correzione |
|---|---|---|
| 49, teorema 3-1 | nella dimostrazione i comandi che tolgono diritti si possono omettere | è falso: con $a[s, o] = \{q, r\}$, un comando che toglie $r$ e uno che lo inserisce dove è presente $q$, il diritto trapela soltanto se il primo viene eseguito. L’errore è già nell’articolo del 1976 e fu segnalato da Tripunitara e Li. La lezione Modelli 1 contiene una dimostrazione corretta, provata su 5.954 sistemi casuali: in 24 dei 1.117 con una perdita, questa dipende da una cancellazione |
| 51 | il comando per l’ultima cella controlla end in $a[s_i, s_{i+1}]$ | in $a[s_k, s_k]$: il soggetto seguente non esiste ancora |
| 52 | lo stesso comando non scrive il simbolo vuoto nella cella creata, e riporta «enter end from» | occorre inserire il simbolo vuoto in $a[s_{k+1}, s_{k+1}]$; senza, la simulazione si arresta alla cella nuova. Controllato in `tests/unit/models.test.mjs` |
| 142 | la dimostrazione del teorema 5-15 conclude che «the get-read rule» conserva la sicurezza | si tratta della regola give-read |
| 146 | nell’esempio sul sistema Z lo stato iniziale, con $f_c(s)$ basso e $f_o(o)$ alto, contiene $(s, o, w)$ ed è trattato come sicuro | per la definizione 5-2 w comprende la lettura, e lo stato viola già la proprietà semplice; l’esempio torna con a, scrivere senza leggere. Controllato in `tests/unit/levels.test.mjs` |
| 147 | Nettuno sarebbe stato trovato da Adams e Lavoisier | Adams e Le Verrier |
| 154, teorema 6-1 | «for all n > 1» | vale già per n = 1, un solo soggetto fra due oggetti |
| 155 | «Theorem 6–1 holds for this model, too», detto della politica ad anelli | è falso: un soggetto alto legge un oggetto basso e scrive in uno alto. Biba (pp. 31 e 51) dichiara che la politica non protegge dal danno indiretto |
| 159, tabella degli oggetti | «Development code/test data» ha integrità (ISL, { IP }) | dev’essere (ISL, { ID }): con il valore stampato gli sviluppatori non possono né leggere né modificare il proprio codice |
| 159, tabella degli utenti | integrità dei «System controllers» (SP, …) | (ISP, …): SP è una categoria di riservatezza |
| 159–160 | il modello completo soddisferebbe tutti i requisiti di Lipner | con le regole strette i revisori, (ISL, { IP, ID }), non possono leggere i registri, (ISL, ∅), come chiede invece il quinto requisito; calcolato sulle due tabelle |
| 190 | la chiusura transitiva dell’esempio di Gong e Qian ha sei coppie | ne ha sette: manca (Lilith, Alice), che appartiene all’insieme di partenza; la conclusione dell’esempio non cambia |
| 193, secondo esempio | senza i comandi di Holly, Lucy vedrebbe 1 | con lo stato iniziale (0, 1) dell’esempio precedente xor1 porta il bit basso da 1 a 0, e Lucy vede 0; la conclusione non cambia |
| 196, lemma 8-2 | due comandi di domini che possono interferire con d si potrebbero scambiare | è falso: due comandi che scrivono 0 e 1 nella stessa cella danno stati diversi secondo l’ordine. La dimostrazione del teorema 8-1 non ne fa uso |
| 420, esempio | fra i requisiti finali compare lub{ y, z } ≤ x | dev’essere lub{ b, c, x } ≤ d, come nella frase precedente dello stesso esempio |
| 421 ed esercizio 5 | per il ciclo che copia b in a basterebbe lub{ i, n } ≤ glb{ a[i], i } | occorre anche b[i] ≤ a[i]: senza, il ciclo copierebbe valori segreti in un vettore pubblico |

## Stallings e Brown, *Computer Security: Principles and Practice*

W. Stallings, L. Brown, 5ª ed., Pearson, 2024. È un panorama aggiornato e descrittivo, utile per norme, sistemi reali e terminologia; la parte formale si riduce al modello di Bell e LaPadula. La copia consultata è un’edizione elettronica senza le pagine della stampa, e i rinvii sono quindi ai paragrafi. Sono stati letti i §§1.4, 1.5, 3.1, 4.1–4.3, 4.5 e 14.3, parte dei §§2.1, 3.2, 3.4 e 12.8, il paragrafo sulla frequenza di base nel §8.2 e il §23.1 fino ai domini; degli altri è stato consultato l’indice.

| Paragrafi | Argomento | Dove serve |
|---|---|---|
| 1.4–1.6 | principi di progetto, superfici e alberi di attacco | **Fondamenti 2** (§1.4), **Fondamenti 3** (§1.5) |
| 2, 20, 21 | cifrari, impronte, chiavi pubbliche | Crittografia |
| 3 | autenticazione delle persone, biometria | **Accessi 1** (§§3.1, 3.2, 3.4) |
| 4 | DAC, MAC, ruoli, attributi, identità federate | **Modelli 1**, Accessi |
| 5 | basi di dati, iniezioni, inferenza | Web |
| 6 | programmi ostili | Rilevamento |
| 7 | negazione del servizio | Reti |
| 8 | rilevamento, frequenza di base, esche | Rilevamento |
| 9 | filtri, prevenzione | Reti |
| 10, 11 | memoria, programmazione sicura | rinvio ad Ars Programmandi e SistemiLab |
| 12, 13 | sistemi operativi, macchine virtuali, nuvola, dispositivi connessi | **Accessi 3** (§12.8), Accessi |
| 14–19 | gestione del rischio, controlli, personale, registri, diritto ed etica | **Fondamenti 3** (§14.3), Conflitto |
| 22–24 | TLS, IPsec, Kerberos, X.509, reti senza fili | Reti, Protocolli |

**Da usare.** L’esercizio 3.2 ricorda un generatore di password di otto caratteri con soli $2^{15}$ valori iniziali: a una velocità che richiede 112 anni per tutte le $36^8$ combinazioni, i casi effettivi si provano in 41 secondi. Il calcolo è stato rifatto e serve alla lezione sulle password.

**Passi da precisare.**

| Paragrafo | Nel testo | Precisazione |
|---|---|---|
| 2.1 | il 3DES sarebbe una scelta appropriata «for decades to come», se contasse soltanto la sicurezza, per la chiave di 168 bit | il NIST ne ha vietato l’uso per cifrare dopo il 31 dicembre 2023 e ha ritirato la norma SP 800-67 il 1º gennaio 2024; pesano il blocco di 64 bit e una robustezza effettiva di circa 112 bit |
| 4.3 | presenta la matrice e cita Harrison, Ruzzo e Ullman | non accenna al risultato di indecidibilità: per quello si usa Bishop |
| 21.4 | nella tabella 21.2 il numero di 129 cifre ha 428 bit | 428 bit spettano a $10^{129}$; RSA-129 vale circa $1{,}14 \cdot 10^{128}$ e ha 426 bit, come controlla `tests/unit/publickey.test.mjs` |
| intero volume | | nel testo non compaiono esecuzione speculativa (Spectre, Meltdown) né riservatezza differenziale: per i moduli 3 e 5 servono altre fonti |

## Biblioteca di riferimento

Le edizioni dei volumi segnati con * sono state ricontrollate in rete il 28 dicembre 2026; le altre vanno verificate prima di citarle in una lezione. Santos, Anderson, Bishop e Stallings sono trattati sopra, ciascuno con le parti lette.

| Volume | Parti in cui serve |
|---|---|
| * C. Boyd, A. Mathuria, D. Stebila, *Protocols for Authentication and Key Establishment*, 2ª ed., Springer, 2020 | Protocolli, Reti |
| * C. Cremers, S. Mauw, *Operational Semantics and Verification of Security Protocols*, Springer, 2012 | Protocolli, motore di ricerca |
| * D. Boneh, V. Shoup, *A Graduate Course in Applied Cryptography*, versione 0.6, 2023, gratuito [in rete](https://toc.cryptobook.us/) | Crittografia, Protocolli |
| V. Cortier, S. Kremer, *Formal Models and Techniques for Analyzing Security Protocols: A Tutorial*, 2014 | Protocolli |
| J. Katz, Y. Lindell, *Introduction to Modern Cryptography*, 3ª ed. | Crittografia |
| P. C. van Oorschot, *Computer Security and the Internet*, 2ª ed. | Fondamenti, Reti, Web |
| D. Kahn, *The Codebreakers*; A. J. Stewart, *A Vulnerable System*; T. Rid, *Rise of the Machines* | Origini |
| T. Jaeger, *Operating System Security*; H. M. Levy, *Capability-Based Computer Systems* | Accessi |
| S. Mangard, E. Oswald, T. Popp, *Power Analysis Attacks* | Canali laterali |
| C. Kaufman e altri, *Network Security*, 3ª ed. | Reti |
| M. Zalewski, *The Tangled Web*; C. Dwork, A. Roth, *The Algorithmic Foundations of Differential Privacy* | Web |
| E. Filiol, *Computer Viruses: from Theory to Applications*; A. Joseph e altri, *Adversarial Machine Learning* | Rilevamento |
| T. Rid, *Cyber War Will Not Take Place*; B. Buchanan, *The Hacker and the State* | Conflitto |

## Confronto con il CyBOK

Il [Cyber Security Body of Knowledge](https://www.cybok.org), versione 1.1, divide la materia in 21 aree. La tabella serve a riconoscere le lacune.

| Aree del CyBOK | Parte del sito |
|---|---|
| Risk Management & Governance | Fondamenti, Conflitto |
| Law & Regulation | Conflitto |
| Human Factors | Accessi, Fondamenti |
| Privacy & Online Rights | Web |
| Malware & Attack Technologies | Rilevamento; i virus in Ars Cybernetica |
| Adversarial Behaviours | Fondamenti, Conflitto |
| Security Operations & Incident Management | Rilevamento |
| Forensics | *non prevista* |
| Cryptography; Applied Cryptography | Crittografia |
| Operating Systems & Virtualisation | Accessi |
| Distributed Systems Security | Protocolli, Reti |
| Formal Methods for Security | Modelli, Protocolli |
| Authentication, Authorisation & Accountability | Accessi, Protocolli |
| Software Security | Ars Programmandi, SistemiLab |
| Web & Mobile Security | Web |
| Secure Software Lifecycle | *non prevista* |
| Network Security | Reti |
| Hardware Security | Canali laterali |
| Cyber-Physical Systems Security | *non prevista* |
| Physical Layer & Telecommunications Security | *non prevista* |
