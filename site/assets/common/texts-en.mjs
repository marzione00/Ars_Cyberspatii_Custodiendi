// The English of every text marked with it`…` in the code, by module: the Italian text, then the translation.
// {0}, {1}… are the values, in the order of the Italian text; the translation may move them.
// node tools/translations.mjs puts it in order and says which translations are missing.

export default {
  // common/offline.mjs
  'La copia per l’uso senza rete non è disponibile. Puoi continuare a leggere online.':
    'The offline copy is unavailable. You can continue reading online.',
  'Il sito è pronto per l’uso senza rete.': 'The site is ready for use without a network.',
  'Preparazione della copia per l’uso senza rete. Lascia aperta la pagina fino al termine.':
    'Preparing the offline copy. Keep this page open until it is ready.',
  // common/theme-button.mjs
  'Tema scuro': 'Dark theme',
  'Tema chiaro': 'Light theme',
  // figures/engine/player.mjs
  Indietro: 'Back',
  Passo: 'Step',
  Pausa: 'Pause',
  Ricomincia: 'Start again',
  Avvia: 'Play',
  // figures/models/lattice.mjs
  riservato: 'confidential',
  segreto: 'secret',
  'Gli otto livelli formati da due gradi e due categorie, ordinati per dominanza':
    'The eight levels made of two grades and two categories, ordered by dominance',
  'Un livello è formato da un grado e da un insieme di categorie, qui b, i bilanci, e p, il personale. Ogni linea sale da un livello a uno che lo domina.':
    'A level is made of a grade and of a set of categories, here b, the budgets, and p, the staff. Every line goes up from a level to one that dominates it.',
  'Un documento riservato sui bilanci può essere letto da chi lavora a uno dei quattro livelli che lo dominano.':
    'A confidential document on the budgets can be read by whoever works at one of the four levels that dominate it.',
  'Chi lavora al livello segreto con la categoria b legge ciò che sta al suo livello e ai tre che esso domina.':
    'Whoever works at the secret level with the category b reads what lies at that level and at the three that it dominates.',
  'La stessa persona può scrivere al proprio livello e, senza leggere, a quello che lo domina.':
    'The same person can write at their own level and, without reading, at the one that dominates it.',
  'Con i tre livelli rimasti non vi è alcun rapporto di dominanza: non può leggere né scrivere, benché due di essi abbiano un grado inferiore.':
    'With the three levels that remain there is no relation of dominance: the person can neither read nor write, although two of them have a lower grade.',
  // figures/models/policies.mjs
  'Un programma, un documento scaricato e una taratura, con le tre politiche di Biba':
    'A program, a downloaded document and a calibration, with the three policies of Biba',
  taratura: 'calibration',
  alto: 'high',
  'più fidato': 'more trusted',
  programma: 'program',
  scaricato: 'download',
  basso: 'low',
  'Un programma lavora al livello alto, dove sta la taratura di un apparecchio. Più in basso vi è un documento scaricato dalla rete.':
    'A program works at the high level, where the calibration of a device stands. Lower down there is a document downloaded from the network.',
  'Politica stretta: il programma chiede di leggere il documento, e la richiesta viene respinta.':
    'Strict policy: the program asks to read the document, and the request is refused.',
  'Livello di magra: la lettura è accolta, e il programma scende al livello di ciò che ha letto.':
    'Low-water mark: the reading is granted, and the program goes down to the level of what it has read.',
  'Dal livello basso il programma chiede di scrivere sulla taratura, che ora sta più in alto, e la richiesta viene respinta.':
    'From the low level the program asks to write to the calibration, which now stands higher up, and the request is refused.',
  'Politica ad anelli: la lettura è accolta, e il programma resta al livello alto.':
    'Ring policy: the reading is granted, and the program stays at the high level.',
  'Anche la scrittura è accolta. Ciò che veniva dalla rete può avere raggiunto la taratura.':
    'The writing is granted too. What came from the network may have reached the calibration.',
  'leggere?': 'read?',
  'scrivere?': 'write?',
  // figures/models/systemz.mjs
  'Il sistema Z: il livello segreto scende a quello riservato, e Bruno legge il piano':
    'System Z: the secret level goes down to the confidential one, and Bruno reads the plan',
  piano: 'plan',
  'Anna lavora al livello segreto e legge il piano. Bruno è autorizzato soltanto al livello riservato.':
    'Anna works at the secret level and reads the plan. Bruno is authorised only at the confidential level.',
  'Bruno chiede di leggere il piano. La regola di Bell e LaPadula respinge la richiesta, perché il livello di Bruno non domina quello del piano.':
    'Bruno asks to read the plan. The rule of Bell and LaPadula refuses the request, because Bruno’s level does not dominate that of the plan.',
  'Nel sistema Z la stessa richiesta porta ogni soggetto e ogni oggetto al livello più basso.':
    'In System Z the same request brings every subject and every object to the lowest level.',
  'I livelli sono ora uguali, e la lettura è concessa. Anche questo stato soddisfa le tre proprietà.':
    'The levels are now equal, and the reading is granted. This state too satisfies the three properties.',
  'Il contenuto del piano è arrivato a Bruno, il cui livello non dominava quello del piano quando fu scritto.':
    'The content of the plan has reached Bruno, whose level did not dominate that of the plan when it was written.',
  // figures/models/turing.mjs
  'Una macchina di Turing e la matrice degli accessi che la imita':
    'A Turing machine and the access matrix that imitates it',
  'La macchina ha davanti a sé due celle con il simbolo 1 e si trova nello stato p sulla prima. Nella matrice ogni cella è un soggetto, che possiede su sé stesso il simbolo e, sotto la testina, lo stato.':
    'The machine has two cells with the symbol 1 in front of it, and is in the state p on the first. In the matrix every cell is a subject, which holds over itself the symbol and, under the head, the state.',
  'Con il simbolo 1 la macchina si sposta a destra. Il comando controlla own, toglie p da s1 e lo mette in s2.':
    'With the symbol 1 the machine moves to the right. The command tests own, removes p from s1 and puts it in s2.',
  'Dopo s2 non vi è nulla. Il comando trova end, crea il soggetto s3 con il simbolo vuoto b e vi trasferisce lo stato.':
    'After s2 there is nothing. The command finds end, creates the subject s3 with the blank symbol b and moves the state there.',
  'Sul simbolo vuoto la macchina scrive 1, torna indietro e si ferma nello stato f.':
    'On the blank symbol the machine writes 1, goes back and stops in the state f.',
  'Il diritto f è entrato in una casella che non lo conteneva. Sapere in anticipo se ciò accadrà equivale a sapere se la macchina si ferma.':
    'The right f has entered a cell that did not hold it. To know in advance whether this will happen is to know whether the machine stops.',
  // figures/protocols/middle.mjs
  'L’attacco di Lowe: l’avversario E fra i due partecipanti A e B':
    'Lowe’s attack: the adversary E between the two participants A and B',
  'parlo con E': 'talking to E',
  'parlo con A': 'talking to A',
  'conosce Na': 'knows Na',
  'conosce Na e Nb': 'knows Na and Nb',
  'A ed E sono utenti della stessa rete, e lo è anche B. Ciascuno possiede una coppia di chiavi e conosce le chiavi pubbliche degli altri.':
    'A and E are users of the same network, and so is B. Each has a pair of keys and knows the public keys of the others.',
  'A sceglie di parlare con E, e gli invia il proprio nonce e il proprio nome, cifrati per E.':
    'A chooses to talk to E, and sends it its own nonce and its own name, encrypted for E.',
  'E apre il messaggio, ne cifra di nuovo il contenuto per B e glielo invia. B vi legge il nome di A.':
    'E opens the message, encrypts its contents again for B and sends them on. B reads the name of A in it.',
  'B risponde ad A con il nonce ricevuto e con il proprio. La risposta è cifrata per A, ed E non può aprirla.':
    'B answers A with the nonce it received and with its own. The answer is encrypted for A, and E cannot open it.',
  'E la inoltra ad A senza modificarla. A vi ritrova Na e ritiene che provenga da E, con cui sta parlando.':
    'E passes it on to A without changing it. A finds Na in it and takes it to come from E, to whom it is talking.',
  'A restituisce Nb cifrandolo per E, che ora può leggerlo.':
    'A returns Nb encrypted for E, which can now read it.',
  'E cifra Nb per B e completa lo scambio. B conclude convinto di parlare con A, che non gli ha mai scritto.':
    'E encrypts Nb for B and completes the exchange. B concludes in the belief that it is talking to A, which has never written to it.',
  // figures/protocols/relay.mjs
  'Due ripetitori fra l’automobile B e la chiave A': 'Two relays between the car B and the key A',
  'fuori portata': 'out of range',
  'A ha risposto': 'A has answered',
  'ogni 100 metri: 0,67 microsecondi': 'every 100 metres: 0.67 microseconds',
  'B è l’automobile, A la chiave, rimasta in casa. Il segnale dell’una non raggiunge l’altra, e lo sportello resta chiuso.':
    'B is the car, A the key, left in the house. The signal of the one does not reach the other, and the door stays closed.',
  'Un ripetitore viene portato accanto a B, un altro accanto ad A. Trasportano i segnali, e non possiedono alcuna chiave.':
    'One relay is brought next to B, another next to A. They carry the signals, and possess no key.',
  'B pone la domanda Nb. Il primo ripetitore la riceve e il secondo la consegna ad A, senza modificarla.':
    'B puts the challenge Nb. The first relay receives it and the second delivers it to A, without modifying it.',
  'A compone la risposta con la chiave condivisa. Per la stessa strada la risposta ritorna a B.':
    'A composes the response with the shared key. By the same road the response returns to B.',
  'B riconosce una risposta corretta e recente. La conclusione che A abbia partecipato è vera, e lo sportello si apre.':
    'B recognises a correct and recent response. The conclusion that A has taken part is true, and the door opens.',
  'Resta il ritardo. Fra andata e ritorno ogni 100 metri aggiungono almeno 0,67 microsecondi, che B può misurare soltanto se A risponde in un tempo noto.':
    'The delay remains. There and back, every 100 metres add at least 0.67 microseconds, which B can measure only if A answers in a known time.',
  // figures/protocols/ticket.mjs
  'Il protocollo di Kerberos: A riceve da S un biglietto e lo consegna a B':
    'The Kerberos protocol: A receives a ticket from S and delivers it to B',
  'conosce Kab': 'knows Kab',
  'chiedo di B': 'I ask for B',
  'copia per A': 'copy for A',
  'biglietto per B': 'ticket for B',
  'A e l’ora, con Kab': 'A and the time, with Kab',
  'l’ora, con Kab': 'the time, with Kab',
  'A e B non hanno alcuna chiave in comune. Ciascuno dei due ne condivide una con il server S.':
    'A and B have no key in common. Each of the two shares one with the server S.',
  'A chiede a S di poter parlare con B. La richiesta è in chiaro.':
    'A asks S to be allowed to speak with B. The request is in the clear.',
  'S genera la chiave Kab e ne prepara due copie con l’ora: una chiusa per A, l’altra, il biglietto, chiusa per B. Le consegna entrambe ad A.':
    'S generates the key Kab and prepares two copies of it with the time: one closed for A, the other, the ticket, closed for B. It delivers both to A.',
  'A apre la propria copia e ne ricava Kab. Non può aprire il biglietto, e lo consegna a B insieme al proprio nome e all’ora, cifrati con Kab.':
    'A opens its own copy and obtains Kab from it. It cannot open the ticket, and delivers it to B together with its own name and the time, encrypted with Kab.',
  'B apre il biglietto con la chiave che condivide con S, controlla che l’ora sia quella corrente, e con Kab apre il resto.':
    'B opens the ticket with the key it shares with S, checks that the time is the present one, and with Kab opens the rest.',
  'B restituisce l’ora cifrata con Kab, e A ne conclude che dall’altra parte vi è chi ha saputo aprire il biglietto.':
    'B returns the time encrypted with Kab, and A concludes that on the other side there is somebody who was able to open the ticket.',
  // lab/lessons/check.mjs
  'Riga {0}. ': 'Line {0}. ',
  'I partecipanti devono rimanere quelli del testo di partenza.':
    'The participants must remain those of the initial text.',
  'Il numero delle sessioni deve rimanere quello del testo di partenza.':
    'The number of sessions must remain that of the initial text.',
  'Ciò che l’avversario conosce delle esecuzioni passate deve rimanere quello del testo di partenza.':
    'What the adversary knows of past executions must remain that of the starting text.',
  'Manca la proprietà richiesta: {0}.': 'The required property is missing: {0}.',
  'Corretto: la ricerca non trova attacchi.': 'Correct: the search finds no attack.',
  'Esiste ancora un attacco contro la proprietà {0}. Con Esegui è possibile seguirlo.':
    'There is still an attack against the property {0}. With Run it can be followed.',
  'La ricerca si è interrotta prima di esaminare tutti i casi: servono meno messaggi o meno sessioni.':
    'The search stopped before examining every case: fewer messages or fewer sessions are needed.',
  // lab/lessons/study.mjs
  'Il testo non è disponibile.': 'The text is not available.',
  'Esito della ricerca': 'Outcome of the search',
  'attacco in {0} messaggi': 'attack in {0} messages',
  'nessun attacco': 'no attack',
  'LEZIONE {0}': 'LESSON {0}',
  'Le lezioni seguono un ordine progressivo, e ciascuna si può leggere anche separatamente. Gli esempi si aprono nell’editor, dove è possibile seguirli un messaggio alla volta.':
    'The lessons follow a progressive order, and each can also be read on its own. The examples open in the editor, where they can be followed one message at a time.',
  '← Percorso': '← Path',
  'Lezione {0}': 'Lesson {0}',
  Lezioni: 'Lessons',
  Precedente: 'Previous',
  Successiva: 'Next',
  'Torna al laboratorio': 'Back to the laboratory',
  'Modalità di lettura': 'Reading mode',
  'Lezione successiva: {0}': 'Next lesson: {0}',
  'Prosegui con {0}: {1}': 'Continue with {0}: {1}',
  Fonti: 'Sources',
  'Protocollo {0}': 'Protocol {0}',
  Esegui: 'Run',
  'Al rallentatore': 'Slow motion',
  'Mostra lo svolgimento': 'Show the solution',
  'Nascondi lo svolgimento': 'Hide the solution',
  'Mostra una risposta commentata': 'Show an answer with comments',
  'Nascondi la risposta': 'Hide the answer',
  Esercizio: 'Exercise',
  Domanda: 'Question',
  Suggerimento: 'Hint',
  'Mostra la soluzione': 'Show the solution',
  'Nascondi la soluzione': 'Hide the solution',
  Comincia: 'Begin',
  Verifica: 'Check',
  // lab/modules.mjs
  Fondamenti: 'Foundations',
  'Fiducia, avversario, proprietà': 'Trust, adversary, properties',
  'Che cosa si protegge, da chi, a quali condizioni.': 'What is protected, from whom, on what conditions.',
  'Il vocabolario della sicurezza: riservatezza, integrità, disponibilità e autenticità, i modelli dell’avversario, i principi di progetto, il rischio e il problema di stabilire di chi ci si debba fidare.':
    'The vocabulary of security: confidentiality, integrity, availability and authenticity, the models of the adversary, the principles of design, risk, and the problem of establishing whom one must trust.',
  Origini: 'Origins',
  'Dal cifrario alla rete': 'From the cipher to the network',
  'Kerckhoffs, Shannon, Multics, Internet.': 'Kerckhoffs, Shannon, Multics, the Internet.',
  'La storia delle idee, dai principi di Kerckhoffs alla teoria del segreto di Shannon, dai primi sistemi condivisi al verme di Morris, fino alla cibernetica di Wiener e all’origine della parola ciberspazio.':
    'The history of the ideas, from the principles of Kerckhoffs to Shannon’s theory of secrecy, from the first shared systems to the Morris worm, up to the cybernetics of Wiener and the origin of the word cyberspace.',
  Crittografia: 'Cryptography',
  'La crittografia e le sue dimostrazioni': 'Cryptography and its proofs',
  'Cifrari, impronte, firme, giochi e riduzioni.': 'Ciphers, hashes, signatures, games and reductions.',
  'Le costruzioni della crittografia moderna e il significato di una dimostrazione di sicurezza: definizioni per mezzo di giochi, riduzioni a problemi difficili, distanza fra lo schema e la sua realizzazione.':
    'The constructions of modern cryptography and the meaning of a proof of security: definitions by means of games, reductions to hard problems, the distance between a scheme and its implementation.',
  Modelli: 'Models',
  'I modelli formali della sicurezza': 'The formal models of security',
  'Matrice degli accessi, livelli, flusso dell’informazione.': 'Access matrix, levels, information flow.',
  'La matrice degli accessi e il problema indecidibile di Harrison, Ruzzo e Ullman, i modelli di Bell e LaPadula, di Biba, di Clark e Wilson, la non interferenza e i reticoli del flusso.':
    'The access matrix and the undecidable problem of Harrison, Ruzzo and Ullman, the models of Bell and LaPadula, of Biba, of Clark and Wilson, non-interference and the lattices of information flow.',
  Protocolli: 'Protocols',
  'Protocolli e autenticazione': 'Protocols and authentication',
  'Nonce, chiavi, intermediari, attacchi per composizione.':
    'Nonces, keys, intermediaries, attacks by composition.',
  'Come due interlocutori lontani stabiliscono con chi stanno parlando, e perché un protocollo può fallire anche quando la crittografia che impiega è perfetta. Ogni protocollo viene scritto, seguito un messaggio alla volta e sottoposto alla ricerca di un attacco.':
    'How two distant parties establish to whom they are talking, and why a protocol can fail even when the cryptography it employs is perfect. Every protocol is written, followed one message at a time and submitted to the search for an attack.',
  Accessi: 'Access',
  'Controllo degli accessi e isolamento': 'Access control and isolation',
  'Identità, permessi, processi, macchine virtuali.': 'Identities, permissions, processes, virtual machines.',
  'Dal modello alla realizzazione: permessi e capacità nei sistemi operativi, gestione delle identità, confini fra processi e fra macchine, il monitor di riferimento e le condizioni che deve rispettare.':
    'From the model to its implementation: permissions and capabilities in operating systems, the management of identities, the boundaries between processes and between machines, the reference monitor and the conditions it must satisfy.',
  'Canali laterali': 'Side channels',
  'Ciò che un sistema rivela senza dirlo': 'What a system reveals without saying it',
  'Tempi, consumi, cache, esecuzione speculativa.': 'Timing, power, caches, speculative execution.',
  'L’informazione che sfugge attraverso il tempo di calcolo, il consumo e lo stato condiviso del processore, dal problema del confinamento di Lampson agli attacchi alla cifratura e all’esecuzione speculativa.':
    'The information that escapes through the time of a computation, its power consumption and the shared state of the processor, from Lampson’s confinement problem to the attacks on encryption and on speculative execution.',
  Reti: 'Networks',
  'Le reti e la comunicazione protetta': 'Networks and protected communication',
  'Indirizzi, nomi, instradamento, TLS.': 'Addresses, names, routing, TLS.',
  'Le ipotesi di fiducia su cui si reggono i protocolli di Internet, gli attacchi che le sfruttano e le protezioni aggiunte in seguito: filtri, reti private, certificati, TLS.':
    'The assumptions of trust on which the protocols of the Internet rest, the attacks that exploit them and the protections added later: filters, private networks, certificates, TLS.',
  'Il web e il tracciamento': 'The web and tracking',
  'Origini, sessioni, consenso, riservatezza.': 'Origins, sessions, consent, privacy.',
  'La politica della stessa origine e le sue eccezioni, le sessioni, il tracciamento attraverso i siti, il consenso ai cookie e gli strumenti per misurare e limitare ciò che viene rivelato di una persona.':
    'The same-origin policy and its exceptions, sessions, tracking across sites, consent to cookies and the means of measuring and limiting what is revealed about a person.',
  Rilevamento: 'Detection',
  'Riconoscere un comportamento ostile': 'Recognising hostile behaviour',
  'Chiamate di sistema, soglie, errori, spiegazioni.': 'System calls, thresholds, errors, explanations.',
  'Le tracce che un programma lascia mentre viene eseguito e i metodi per riconoscervi un comportamento ostile, con il peso della frequenza di base, la scelta della soglia e la spiegazione delle decisioni.':
    'The traces that a program leaves while it runs and the methods for recognising hostile behaviour in them, with the weight of the base rate, the choice of the threshold and the explanation of the decisions.',
  Conflitto: 'Conflict',
  'Forniture, istituzioni e conflitto': 'Supply chains, institutions and conflict',
  'Catene di fornitura, attribuzione, strategia.': 'Supply chains, attribution, strategy.',
  'La sicurezza come rapporto fra organizzazioni e fra Stati: le dipendenze nascoste nelle forniture, il problema dell’attribuzione, le norme, la natura del conflitto nel ciberspazio.':
    'Security as a relation between organisations and between states: the dependencies hidden in supply chains, the problem of attribution, regulation, the nature of conflict in cyberspace.',
  Premesse: 'Premises',
  Teoria: 'Theory',
  Sistemi: 'Systems',
  'Modulo {0}': 'Module {0}',
  // lab/page/editor.mjs
  Programma: 'Program',
  // lab/page/guide.mjs
  'i partecipanti onesti, ciascuno con una chiave pubblica e una privata':
    'the honest participants, each with a public and a private key',
  'un partecipante fidato, conosciuto da tutti': 'a trusted participant, known to all',
  'un numero imprevedibile, generato da A in ogni sessione':
    'an unpredictable number, generated by A in every session',
  'una chiave nuova, generata da A in ogni sessione': 'a fresh key, generated by A in every session',
  'l’ora corrente, nota a tutti; in un’esecuzione passata aveva un altro valore':
    'the present time, known to all; in a past execution it had another value',
  'l’avversario ha registrato un’esecuzione passata e ne conosce K':
    'the adversary has recorded a past execution and knows its K',
  'un messaggio da A a B': 'a message from A to B',
  'il valore resta sconosciuto all’avversario': 'the value remains unknown to the adversary',
  'quando B conclude, A ha partecipato con lo stesso valore':
    'when B concludes, A has taken part with the same value',
  'come sopra, con una sessione di A distinta per ogni conclusione di B':
    'as above, with a distinct session of A for each conclusion of B',
  'quante volte ciascuno ripete la propria parte, da 1 a 3':
    'how many times each repeats its own part, from 1 to 3',
  'la chiave pubblica di A, nota a tutti': 'the public key of A, known to all',
  'la chiave privata di A; {m}sk(A) è una firma': 'the private key of A; {m}sk(A) is a signature',
  'la chiave che A e S condividono da sempre': 'the key that A and S have always shared',
  'il messaggio m cifrato con la chiave k': 'the message m encrypted with the key k',
  'l’impronta di m': 'the hash of m',
  Inserisci: 'Insert',
  'Inserisci {0}': 'Insert {0}',
  Guida: 'Guide',
  'Le istruzioni': 'The instructions',
  'I termini': 'The terms',
  // lab/page/layout.mjs
  'Mostra le lezioni': 'Show the lessons',
  'Allarga il disegno': 'Widen the drawing',
  // lab/page/main.mjs
  '// Un partecipante invia a un altro un numero cifrato; il programma si può modificare ed eseguire di nuovo.\n\n// I due partecipanti.\nagent A, B;\n// Un numero imprevedibile, generato da A.\nnonce Na by A;\n\n// A lo invia a B, cifrato con la chiave pubblica di B.\nA -> B : {Na}pk(B);\n\n// Il numero deve restare fra i due.\nsecret Na between A, B;\n// B vuole essere certo che provenga da A: chiunque, però, può cifrare per B.\nB authenticates A on Na;\n':
    '// One participant sends another an encrypted number; the program can be changed and run again.\n\n// The two participants.\nagent A, B;\n// An unpredictable number, generated by A.\nnonce Na by A;\n\n// A sends it to B, encrypted with the public key of B.\nA -> B : {Na}pk(B);\n\n// The number must remain between the two.\nsecret Na between A, B;\n// B wants to be certain that it comes from A; anybody, however, can encrypt for B.\nB authenticates A on Na;\n',
  'Il programma contiene modifiche. Vuoi abbandonarle? Per conservarle, annulla e scarica il file.':
    'The program has unsaved changes. Discard them? To keep your changes, cancel and download the file.',
  'Apri il laboratorio in una scheda propria.': 'Open the laboratory in a tab of its own.',
  'Il laboratorio non si apre dentro un’altra pagina.': 'The laboratory does not open inside another page.',
  // lab/page/run.mjs
  'Torna all’esecuzione prevista': 'Back to the intended run',
  'Il protocollo non dichiara proprietà da verificare.': 'The protocol declares no property to verify.',
  'Ricerca conclusa: {0} proprietà su {1} hanno un attacco.':
    'Search complete: {0} properties out of {1} have an attack.',
  'Ricerca conclusa: nessun attacco fra i {0} stati esaminati.':
    'Search complete: no attack among the {0} states examined.',
  'Protocollo aggiornato. Premi Esegui per cercare un attacco.':
    'Protocol updated. Press Run to look for an attack.',
  // lab/page/sharing.mjs
  'protocollo.txt': 'protocol.txt',
  'Il programma è troppo lungo per un collegamento: scarica il file.':
    'The program is too long for a link: download the file.',
  'Collegamento copiato: apre questo programma.': 'Link copied: it opens this program.',
  'Il collegamento è nella barra degli indirizzi.': 'The link is in the address bar.',
  // lab/page/steps.mjs
  'Messaggio {0} di {1}. ': 'Message {0} of {1}. ',
  // lab/page/story.mjs
  ' e ': ' and ',
  'Il valore {0} doveva restare segreto, e l’avversario può ricavarlo.':
    'The value {0} was to remain secret, and the adversary can derive it.',
  '{0} ha concluso convinto di avere parlato con {1}, e nessuna sessione di {2} corrisponde alla sua.':
    '{0} has concluded in the belief that it talked to {1}, and no session of {2} corresponds to its own.',
  'Ciascuno conosce i nomi, le chiavi pubbliche e i propri valori. L’avversario E controlla la rete e possiede una chiave come gli altri.':
    'Everybody knows the names, the public keys and its own values. The adversary E controls the network and has a key like the others.',
  'Ciascuno conosce i nomi, le chiavi pubbliche e i propri valori. Nessun messaggio è ancora partito.':
    'Everybody knows the names, the public keys and its own values. No message has left yet.',
  'Ha inoltre registrato un’esecuzione passata, e ne ha ottenuto {0}.':
    'It has also recorded a past execution, and has obtained {0} from it.',
  'L’avversario consegna {0} il messaggio {1}, presentandosi come {2}.':
    'The adversary delivers {1} {0}, posing as {2}.',
  'L’avversario consegna {0} il messaggio {1}, con il proprio nome.':
    'The adversary delivers {1} {0}, under its own name.',
  '{0} invia {1} {2}, e l’avversario lo trattiene.': '{0} sends {1} {2}, and the adversary keeps it back.',
  '{0} ha scelto di parlare con E, e gli invia {1}.': '{0} has chosen to talk to E, and sends it {1}.',
  '{0} invia {1} {2}. L’avversario lo ascolta e lo lascia passare.':
    '{0} sends {1} {2}. The adversary listens to it and lets it through.',
  '{0} invia {1} {2}.': '{0} sends {1} {2}.',
  'L’avversario ne ricava {0}.': 'The adversary derives {0} from it.',
  'L’avversario ne conserva una copia che non può aprire.': 'The adversary keeps a copy that it cannot open.',
  '{0} vi legge {1}, e conserva ciò che non può aprire.':
    '{0} reads {1} in it, and keeps what it cannot open.',
  '{0} vi legge {1}.': '{0} reads {1} in it.',
  '{0} non può aprirlo per intero, e conserva la parte chiusa.':
    '{0} cannot open the whole of it, and keeps the closed part.',
  '{0} vi ritrova soltanto ciò che già conosceva.': '{0} finds in it only what it already knew.',
  // lab/views/beliefs.mjs
  'E, che si presenta come {0}': 'E, posing as {0}',
  'E, come crede': 'E, as it believes',
  '{0}, sessione {1}': '{0}, session {1}',
  'ha concluso': 'has concluded',
  '{0} messaggi su {1}': '{0} messages out of {1}',
  'Convinzioni dei partecipanti': 'Beliefs of the participants',
  'Con chi ciascuno crede di parlare, e con chi parla.':
    'To whom each believes it is talking, and to whom it is talking.',
  Partecipante: 'Participant',
  'Crede di parlare con': 'Believes it is talking to',
  'Parla con': 'Is talking to',
  Stato: 'State',
  // lab/views/deduction.mjs
  'noto dall’inizio': 'known from the beginning',
  'ascoltato in un’esecuzione passata': 'heard in a past execution',
  'sottratto dopo un’esecuzione passata': 'stolen after a past execution',
  'ascoltato nel messaggio {0}': 'heard in message {0}',
  'è una parte di': 'is a part of',
  'si ottiene aprendo': 'is obtained by opening',
  'si compone con': 'is composed with',
  'Nell’esecuzione prevista l’avversario ascolta e non interviene.':
    'In the intended run the adversary listens and does not intervene.',
  'L’avversario non ha ancora ascoltato alcun messaggio.': 'The adversary has not heard any message yet.',
  'Come l’avversario ottiene il messaggio': 'How the adversary obtains the message',
  'Che cosa l’avversario ricava dal messaggio': 'What the adversary derives from the message',
  'Il messaggio resta chiuso per chi non possiede la chiave corrispondente.':
    'The message remains closed to anyone without the corresponding key.',
  // lab/views/knowledge.mjs
  'Conoscenza di {0}': 'Knowledge of {0}',
  'nessun valore': 'no value',
  'E, l’avversario': 'E, the adversary',
  'controlla la rete': 'controls the network',
  'ascolta la rete': 'listens to the network',
  'Con il bordo intero i valori conosciuti, con quello tratteggiato i messaggi conservati e ancora chiusi. In evidenza ciò che è cambiato con l’ultimo messaggio. Nomi e chiavi pubbliche sono noti a tutti.':
    'With a solid border the known values, with a dashed one the messages kept and still closed. Highlighted, what changed with the last message. Names and public keys are known to all.',
  // lab/views/properties.mjs
  attacco: 'attack',
  'ricerca interrotta': 'search interrupted',
  'Chi crede di svolgere il protocollo fra {0} usa un {1} che l’avversario non conosce.':
    'Anyone who believes it is running the protocol between {0} uses a {1} that the adversary does not know.',
  'A ogni conclusione di {0} corrisponde una sessione distinta di {1} con gli stessi valori di {2}.':
    'To each conclusion of {0} there corresponds a distinct session of {1} with the same values of {2}.',
  'Quando {0} conclude, {1} ha partecipato rivolgendosi a {2}, con gli stessi valori di {3}.':
    'When {0} concludes, {1} has taken part addressing {2}, with the same values of {3}.',
  'Una proprietà si dichiara con secret oppure con authenticates: la guida ne descrive la forma.':
    'A property is declared with secret or with authenticates: the guide describes its form.',
  'Segui l’attacco': 'Follow the attack',
  'Stati esaminati: {0}, tutti quelli raggiungibili con le sessioni dichiarate. Un esito senza attacchi vale entro questi limiti.':
    'States examined: {0}, all those reachable with the declared sessions. An outcome without attacks holds within these limits.',
  'Stati esaminati: {0}, il massimo ammesso. Le proprietà senza risposta richiedono meno sessioni o meno messaggi.':
    'States examined: {0}, the most allowed. The properties without an answer need fewer sessions or fewer messages.',
  // protocol/compile.mjs
  'Il programma supera {0} caratteri.': 'The program has more than {0} characters.',
  'la fine del programma': 'the end of the program',
  'Manca «{0}»: al suo posto c’è {1}.': '“{0}” is missing: {1} is there instead.',
  'Qui serve un nome.': 'A name is needed here.',
  'Ogni istruzione finisce con un punto e virgola.': 'Every instruction ends with a semicolon.',
  'Il protocollo non contiene alcun messaggio.': 'The protocol contains no message.',
  'Un messaggio si scrive così: A -> B : Na;': 'A message is written like this: A -> B : Na;',
  '{0} non viene mai a conoscenza di {1}: la proprietà non si può verificare.':
    '{0} never gets to know {1}: the property cannot be verified.',
  'Un’istruzione non può cominciare con «{0}».': 'An instruction cannot begin with “{0}”.',
  '«{0}» è una parola del linguaggio.': '“{0}” is a word of the language.',
  '«{0}» è il nome dell’avversario.': '“{0}” is the name of the adversary.',
  'Scegli un altro nome.': 'Choose another name.',
  'Il nome {0} è già usato.': 'The name {0} is already in use.',
  'Il laboratorio ammette al massimo {0} partecipanti di questo genere.':
    'The laboratory allows at most {0} participants of this kind.',
  'Dopo il nome va scritto chi genera il valore: nonce Na by A;':
    'After the name comes who generates the value: nonce Na by A;',
  'Il laboratorio ammette al massimo {0} valori.': 'The laboratory allows at most {0} values.',
  '{0} è l’ora, che tutti conoscono: con leaked si indica una chiave o un nonce.':
    '{0} is the time, which everybody knows: leaked takes a key or a nonce.',
  'Le sessioni sono da 1 a {0}.': 'The sessions are from 1 to {0}.',
  'Il partecipante {0} non è stato dichiarato.': 'The participant {0} has not been declared.',
  'Per dichiararlo: agent {0};': 'To declare it: agent {0};',
  'Il valore {0} non è stato dichiarato.': 'The value {0} has not been declared.',
  'Per dichiararlo: nonce {0} by A;': 'To declare it: nonce {0} by A;',
  'Un messaggio ha un mittente e un destinatario diversi.':
    'The sender and the receiver of a message are different.',
  'Il laboratorio ammette al massimo {0} messaggi.': 'The laboratory allows at most {0} messages.',
  'Troppe parentesi una dentro l’altra.': 'Too many brackets one inside the other.',
  'Qui serve un nome, una graffa o una funzione.': 'A name, a brace or a function is needed here.',
  'Il nome {0} non è stato dichiarato.': 'The name {0} has not been declared.',
  'Una chiave condivisa appartiene a due partecipanti: shared(A, B).':
    'A shared key belongs to two participants: shared(A, B).',
  'Una chiave pubblica o privata appartiene a un solo partecipante: pk(A).':
    'A public or private key belongs to one participant only: pk(A).',
  '{0} non è una chiave.': '{0} is not a key.',
  'Per cifrare si usano pk(A), sk(A), shared(A, B), una chiave dichiarata con key oppure h(…).':
    'To encrypt one uses pk(A), sk(A), shared(A, B), a key declared with key, or h(…).',
  'Una proprietà di segretezza si scrive così: secret Na between A, B;':
    'A property of secrecy is written like this: secret Na between A, B;',
  'Un partecipante autentica qualcuno diverso da sé.':
    'A participant authenticates somebody other than itself.',
  'Una proprietà di autenticazione si scrive così: B authenticates A on Nb;':
    'A property of authentication is written like this: B authenticates A on Nb;',
  // protocol/drawing.mjs
  'come {0}': 'as {0}',
  'per {0}': 'for {0}',
  'sessione {0}': 'session {0}',
  'Attacco in {0} messaggi: {1}': 'Attack in {0} messages: {1}',
  'Esecuzione prevista, {0} messaggi: {1}': 'Intended run, {0} messages: {1}',
  // protocol/lexer.mjs
  'Il carattere «{0}» non fa parte del linguaggio.': 'The character “{0}” is not part of the language.',
  // protocol/roles.mjs
  '{0} non sa ancora chi sia {1}, e non può scrivergli.':
    '{0} does not know yet who {1} is, and cannot write to it.',
  '{0} non può comporre il messaggio: non conosce {1}.':
    '{0} cannot compose the message: it does not know {1}.',
  'Un partecipante conosce i nomi, le chiavi pubbliche, le proprie chiavi, i valori che genera e quelli che ha potuto leggere.':
    'A participant knows the names, the public keys, its own keys, the values it generates and those it has been able to read.',
  '{0} può leggere soltanto ora {1}, che aveva ricevuto prima: il laboratorio non segue questo caso.':
    '{0} can read only now {1}, which it had received before: the laboratory does not follow this case.',
};
