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

R. Anderson, 3ª ed., Wiley, 2020; il volume è gratuito sul [sito dell’autore](https://www.cl.cam.ac.uk/archive/rja14/book.html). Espone la materia per casi, con attenzione agli incentivi e agli errori ricorrenti; le dimostrazioni vi sono rare e vanno prese dagli altri manuali. Per le prime lezioni sono stati letti per intero i capitoli 1 e 4; degli altri è stato consultato l’indice, e la tabella dice dove serviranno.

| Capitolo | Argomento | Dove serve |
|---|---|---|
| 1 (pp. 3–16) | politica, meccanismo, garanzia, incentivo; definizioni | **Fondamenti 1** |
| 2 (pp. 17–62) | gli avversari: Stati, criminalità, dilettanti; attribuzione | Fondamenti, Conflitto |
| 3 (pp. 63–118) | psicologia, inganno, password | Accessi |
| 4 (pp. 119–144) | domanda e risposta, riflessione, ripetitori, Needham e Schroeder, Kerberos, garanzia del progetto | **Protocolli 2**, server fidati e Kerberos |
| 5 (pp. 145–206) | modelli di sicurezza, cifrari, modi d’uso, impronte, TLS | Crittografia, Protocolli |
| 6 (pp. 207–242) | permessi, capacità, isolamento, protezione hardware | Accessi |
| 7 (pp. 243–274) | concorrenza, guasti bizantini, nomi | Reti, Protocolli |
| 8 (pp. 275–312) | economia della sicurezza | Fondamenti, Conflitto |
| 9 (pp. 315–340) | rapporto Anderson, Bell e LaPadula, Biba, canali nascosti | Modelli, Origini |
| 10 (pp. 341–374) | compartimenti, reticoli, muraglia cinese, cartelle cliniche | Modelli |
| 11 (pp. 375–404) | controllo dell’inferenza, riservatezza differenziale | Web |
| 12 (pp. 405–470) | contabilità, Clark e Wilson, carte di pagamento | Modelli, Protocolli |
| 13, 14, 16 | serrature, contatori, stampa di sicurezza | esempi |
| 15 (pp. 529–548) | autenticazione incondizionata, controllo condiviso | Crittografia |
| 17 (pp. 571–598) | biometria, errori dei due tipi | Accessi, Rilevamento |
| 18, 19 (pp. 599–666) | resistenza alla manomissione, canali laterali | Canali laterali |
| 20 (pp. 667–698) | Signal, Tor, moduli hardware, registri distribuiti | Crittografia, Reti |
| 21 (pp. 699–736) | instradamento, nomi, negazione del servizio, malware, certificati | Reti, Rilevamento |
| 22 (pp. 737–776) | telefoni, applicazioni | Reti, Accessi |
| 23 (pp. 777–814) | guerra elettronica e dell’informazione | Conflitto |
| 25 (pp. 865–908) | apprendimento automatico, elezioni | Rilevamento, Conflitto |
| 26 (pp. 909–964) | sorveglianza, protezione dei dati | Web, Conflitto |
| 27, 28 (pp. 965–1058) | rischio, sviluppo, valutazione, sostenibilità | Fondamenti, Conflitto |

**Passi da precisare.** I valori numerici ripresi nelle lezioni sono stati ricalcolati.

| Pagina | Nel testo | Precisazione |
|---|---|---|
| 121 | con cento vetture la ricerca dura «less than a minute» | con codici distinti e casuali la media è 65537/101 ≈ 649 tentativi, 65 secondi; è la mediana, circa 45 secondi, a essere inferiore a un minuto |
| 124 | sei codici ben scelti bastano a violare la serratura | ne bastano quattro (0, 1, 32768, 32769), e tre sono insufficienti: è il problema della lezione Protocolli 2, controllato da una prova automatica |
| 130 | il racconto dell’identificazione aggirata in volo | Anderson stesso riferisce che è contestato; le lezioni non lo riprendono |
| 139 | la debolezza del protocollo a chiave segreta del 1978 è illustrata con la perdita della chiave di Alice | la formulazione classica riguarda una vecchia chiave di sessione: D. Denning, G. Sacco, 1981; da verificare sulla fonte per la lezione sui server fidati |

## Biblioteca di riferimento

Le edizioni dei volumi segnati con * sono state ricontrollate in rete il 28 dicembre 2026; le altre vanno verificate prima di citarle in una lezione. Santos e Anderson sono stati letti nelle parti indicate sopra.

| Volume | Parti in cui serve |
|---|---|
| * M. Bishop, *Computer Security: Art and Science*, 2ª ed., Addison-Wesley, 2018 | Fondamenti, Modelli, Accessi |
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
