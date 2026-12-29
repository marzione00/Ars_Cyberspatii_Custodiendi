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
  // common/program.mjs
  'Il carattere «{0}» non fa parte del linguaggio.': 'The character “{0}” is not part of the language.',
  'Il programma supera {0} caratteri.': 'The program has more than {0} characters.',
  'la fine del programma': 'the end of the program',
  'Manca «{0}»: al suo posto c’è {1}.': '“{0}” is missing: {1} is there instead.',
  'Qui serve un nome.': 'A name is needed here.',
  'Ogni istruzione finisce con un punto e virgola.': 'Every instruction ends with a semicolon.',
  // common/theme-button.mjs
  'Tema scuro': 'Dark theme',
  'Tema chiaro': 'Light theme',
  // experiments/channels/cache.mjs
  'La tabella occupa': 'The table takes up',
  '16 righe': '16 lines',
  '32 righe': '32 lines',
  'Altri accessi alla tabella': 'Other accesses to the table',
  'Cifrature osservate': 'Encryptions observed',
  'Prove per ogni punto': 'Trials for each point',
  'cifrature osservate': 'encryptions observed',
  'probabilità di riuscita': 'probability of success',
  'Con {0} righe, {1} altri accessi e {2} cifrature, i bit alti del byte della chiave vengono trovati con frequenza {3}, con un errore standard di {4}; la teoria prevede {5}.':
    'With {0} lines, {1} other accesses and {2} encryptions, the high bits of the key byte are found with frequency {3}, with a standard error of {4}; the theory predicts {5}.',
  // experiments/channels/comparison.mjs
  'Ogni carattere': 'Each character',
  '16 valori': '16 values',
  '256 valori': '256 values',
  'Caratteri del segreto': 'Characters of the secret',
  'Differenza di tempo': 'Time difference',
  'Misure per candidato': 'Measurements per candidate',
  'esponente delle misure': 'exponent of the measurements',
  'Con {0} caratteri, una differenza di {1} deviazioni standard e {2} misure per candidato, il segreto viene ricostruito con frequenza {3}, con un errore standard di {4}; la teoria prevede {5}.':
    'With {0} characters, a difference of {1} standard deviations and {2} measurements per candidate, the secret is recovered with frequency {3}, with a standard error of {4}; the theory predicts {5}.',
  // experiments/channels/covert.mjs
  'Ogni bit': 'Each bit',
  'una misura': 'one measurement',
  'tre misure': 'three measurements',
  'Ritardo del mittente': 'Delay of the sender',
  'Bit per ogni punto': 'Bits for each point',
  'ritardo in deviazioni standard': 'delay in standard deviations',
  'bit per misura': 'bits per measurement',
  'Con un ritardo di {0} deviazioni standard e tre misure per bit, il ricevitore sbaglia una frazione {1} dei bit; il canale porta {2} bit per misura, con un errore standard di {3}; la teoria prevede {4}.':
    'With a delay of {0} standard deviations and three measurements per bit, the receiver gets a fraction {1} of the bits wrong; the channel carries {2} bits per measurement, with a standard error of {3}; the theory predicts {4}.',
  'Con un ritardo di {0} deviazioni standard e una misura per bit, il ricevitore sbaglia una frazione {1} dei bit; il canale porta {2} bit per misura, con un errore standard di {3}; la teoria prevede {4}.':
    'With a delay of {0} standard deviations and one measurement per bit, the receiver gets a fraction {1} of the bits wrong; the channel carries {2} bits per measurement, with a standard error of {3}; the theory predicts {4}.',
  // experiments/channels/speculation.mjs
  'Dopo il controllo': 'After the check',
  'nessuna barriera': 'no fence',
  'una barriera': 'a fence',
  'Speculazioni riuscite, %': 'Successful speculations, %',
  'Righe calde per rumore, %': 'Lines hot by noise, %',
  Tentativi: 'Attempts',
  tentativi: 'attempts',
  'Con la barriera e {0} tentativi, il byte segreto viene trovato con frequenza {1}, con un errore standard di {2}; la teoria prevede {3}, cioè una scelta a caso.':
    'With the fence and {0} attempts, the secret byte is found with frequency {1}, with a standard error of {2}; the theory predicts {3}, that is a random choice.',
  'Con il {0}% di speculazioni riuscite, il {1}% di righe calde per rumore e {2} tentativi, il byte segreto viene trovato con frequenza {3}, con un errore standard di {4}; la teoria prevede {5}.':
    'With {0}% of successful speculations, {1}% of lines hot by noise and {2} attempts, the secret byte is found with frequency {3}, with a standard error of {4}; the theory predicts {5}.',
  // experiments/channels/welch.mjs
  'Soglia per |t|': 'Threshold for |t|',
  '4,5': '4.5',
  'Differenza fra le classi': 'Difference between the classes',
  'Misure per classe': 'Measurements per class',
  'probabilità di rilevare': 'probability of detecting',
  'Con una differenza di {0} deviazioni standard e {1} misure per classe, il test supera la soglia con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With a difference of {0} standard deviations and {1} measurements per class, the test exceeds the threshold with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/crypto/birthday.mjs
  'Che cosa si cerca': 'What is sought',
  'due impronte uguali': 'two equal digests',
  'un’impronta data': 'a given digest',
  'Bit dell’impronta': 'Digest bits',
  'Impronte calcolate': 'Digests computed',
  'esponente delle impronte calcolate': 'exponent of the digests computed',
  probabilità: 'probability',
  'In {0} prove, calcolando {1} impronte di {2} bit, la ricerca riesce con frequenza {3}, con un errore standard di {4}; la teoria prevede {5}.':
    'In {0} trials, computing {1} digests of {2} bits, the search succeeds with frequency {3}, with a standard error of {4}; the theory predicts {5}.',
  // experiments/crypto/key.mjs
  'Bit della chiave': 'Key bits',
  'Chiavi provate': 'Keys tried',
  'Partite per ogni punto': 'Games for each point',
  Cifratura: 'Encryption',
  'con un valore casuale': 'with a random value',
  deterministica: 'deterministic',
  'esponente delle chiavi provate': 'exponent of the keys tried',
  vantaggio: 'advantage',
  'Con {0} partite il vantaggio misurato è {1}, con un errore standard di {2}; la teoria prevede {3}.':
    'With {0} games the measured advantage is {1}, with a standard error of {2}; the theory predicts {3}.',
  // experiments/crypto/lamport.mjs
  'Bit dell’impronta firmata': 'Bits of the signed digest',
  'Firme fatte con la stessa chiave': 'Signatures made with the same key',
  'firme fatte con la stessa chiave': 'signatures made with the same key',
  'probabilità di falsificare': 'probability of forging',
  'Dopo {0} firme con impronte di {1} bit, un messaggio nuovo si firma con i valori rivelati con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'After {0} signatures with digests of {1} bits, a new message is signed with the revealed values with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/crypto/length.mjs
  'Il riempimento': 'The padding',
  'a multipli': 'to multiples',
  casuale: 'random',
  'Messaggi possibili': 'Possible messages',
  'Byte del blocco': 'Bytes of the block',
  'byte del blocco': 'bytes of the block',
  'probabilità di indovinare': 'probability of guessing',
  'Con {0} messaggi e il riempimento fino a un multiplo di {1} byte, l’avversario riconosce il messaggio con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With {0} messages and padding up to a multiple of {1} bytes, the adversary recognizes the message with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  'Con {0} messaggi e un riempimento casuale da 0 a {1} byte, l’avversario riconosce il messaggio con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With {0} messages and random padding from 0 to {1} bytes, the adversary recognizes the message with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/crypto/logarithm.mjs
  Metodo: 'Method',
  'ricerca esaustiva': 'exhaustive search',
  'passi piccoli e passi grandi': 'baby steps and giant steps',
  'Bit del modulo': 'Modulus bits',
  'Logaritmi per ogni punto': 'Logarithms for each point',
  'bit del modulo': 'modulus bits',
  'esponente delle operazioni': 'exponent of the operations',
  'Con un modulo di {0} bit servono in media {1} operazioni del gruppo, cioè 2 elevato a {2}, con un errore standard di {3} nell’esponente; la teoria prevede circa {4}.':
    'With a modulus of {0} bits it takes on average {1} group operations, that is 2 to the power {2}, with a standard error of {3} in the exponent; the theory predicts about {4}.',
  // experiments/crypto/switching.mjs
  'Bit del blocco': 'Block bits',
  'Domande alla scatola': 'Questions to the box',
  'esponente delle domande': 'exponent of the questions',
  'Con blocchi di {0} bit e {1} domande, il vantaggio misurato è {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With blocks of {0} bits and {1} questions, the measured advantage is {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/crypto/tag.mjs
  'La chiave è servita': 'The key has served',
  'per un solo messaggio': 'for one message only',
  'per due messaggi': 'for two messages',
  'Bit dell’etichetta': 'Tag bits',
  'Tentativi di falsificazione': 'Forgery attempts',
  'esponente dei tentativi': 'exponent of the attempts',
  'Con il modulo {0} e {1} tentativi, la falsificazione riesce con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With modulus {0} and {1} attempts, forgery succeeds with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/detection/base.mjs
  'Eventi ostili al giorno': 'Hostile events a day',
  'Tasso di rilevamento': 'Detection rate',
  'Esponente k': 'Exponent k',
  'Giorni per ogni punto': 'Days for each point',
  'esponente k dei falsi allarmi': 'exponent k of the false alarms',
  'allarmi veri': 'true alarms',
  'Con {0} eventi ostili su un milione al giorno, un tasso di rilevamento di {1} e un tasso di falsi allarmi di 10 alla −{2}, gli allarmi veri sono una frazione {3} del totale, con un errore standard di {4}; la teoria prevede {5}.':
    'With {0} hostile events out of one million a day, a detection rate of {1} and a false alarm rate of 10 to the −{2}, the true alarms are a share {3} of the total, with a standard error of {4}; the theory predicts {5}.',
  // experiments/detection/explanation.mjs
  'Il modello': 'The model',
  'con interazioni': 'with interactions',
  additivo: 'additive',
  'Peso delle interazioni': 'Weight of interactions',
  'Ordini estratti': 'Orders drawn',
  'ordini estratti': 'orders drawn',
  'errore della spiegazione': 'error of the explanation',
  'Con il modello additivo e {0} ordini estratti, la radice dell’errore quadratico medio della spiegazione è {1}: ogni ordine dà gli stessi contributi, e la teoria prevede {2}.':
    'With the additive model and {0} orders drawn, the square root of the mean squared error of the explanation is {1}: every order gives the same contributions, and the theory predicts {2}.',
  'Con interazioni di peso {0} e {1} ordini estratti, la radice dell’errore quadratico medio della spiegazione è {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With interactions of weight {0} and {1} orders drawn, the square root of the mean squared error of the explanation is {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/detection/profile.mjs
  'Le finestre normali': 'The normal windows',
  'con coda lunga': 'long-tailed',
  equiprobabili: 'equally likely',
  'Tipi di finestra': 'Kinds of window',
  'Finestre osservate': 'Observed windows',
  'finestre osservate': 'observed windows',
  'falsi allarmi': 'false alarms',
  'Dopo {0} finestre osservate, una finestra normale nuova manca dal profilo con probabilità media {1}, con un errore standard di {2}; la teoria prevede {3}, e la stima di Good e Turing, calcolata sul solo addestramento, dà {4}.':
    'After {0} observed windows, a new normal window is missing from the profile with mean probability {1}, with a standard error of {2}; the theory predicts {3}, and the estimate of Good and Turing, computed on the training alone, gives {4}.',
  // experiments/detection/threshold.mjs
  'Separazione δ': 'Separation δ',
  'Ostili su mille eventi': 'Hostile per thousand',
  'Costo di una mancanza': 'Cost of a miss',
  Soglia: 'Threshold',
  'Eventi per ogni punto': 'Events for each point',
  soglia: 'threshold',
  'costo relativo': 'relative cost',
  'Con la soglia a {0}, il costo medio per evento è una frazione {1} di quello di sbagliare sempre, con un errore standard di {2}; la teoria prevede {3}, e la soglia di costo minimo è {4}.':
    'With the threshold at {0}, the mean cost per event is a share {1} of that of always being wrong, with a standard error of {2}; the theory predicts {3}, and the threshold of minimum cost is {4}.',
  // experiments/detection/validation.mjs
  'La valutazione': 'The evaluation',
  'nel tempo': 'in time',
  'Separazione iniziale': 'Initial separation',
  'Deriva al mese': 'Drift per month',
  Mese: 'Month',
  'Campioni per ogni punto': 'Samples for each point',
  mese: 'month',
  rilevamento: 'detection',
  'Mescolando i campioni dei mesi da 0 a {0}, la valutazione casuale stima un rilevamento di {1}, con un errore standard di {2}; la teoria prevede {3}, mentre sui campioni del mese {4} il rilevamento è {5}.':
    'Mixing the samples of the months from 0 to {0}, the random evaluation estimates a detection of {1}, with a standard error of {2}; the theory predicts {3}, while on the samples of month {4} the detection is {5}.',
  'Nel mese {0} il rilevatore riconosce una frazione {1} dei campioni ostili, con un errore standard di {2}; la teoria prevede {3}.':
    'In month {0} the detector recognizes a share {1} of the hostile samples, with a standard error of {2}; the theory predicts {3}.',
  // experiments/engine/bench.mjs
  'Grafico: {0} secondo {1}': 'Chart: {0} against {1}',
  'Altre prove': 'More trials',
  // experiments/network/flood.mjs
  'Il server': 'The server',
  'conserva lo stato': 'keeps the state',
  'usa i SYN cookie': 'uses SYN cookies',
  'Posti nella coda': 'Places in the queue',
  'SYN falsi per posto e per attesa': 'Forged SYNs per place and timeout',
  'Clienti onesti per ogni punto': 'Honest clients for each point',
  'carico dell’attacco': 'load of the attack',
  'clienti onesti respinti': 'honest clients refused',
  'Con i SYN cookie il server non conserva nulla per le connessioni aperte a metà, e respinge una frazione {0} dei clienti onesti; la teoria prevede {1}.':
    'With SYN cookies the server keeps nothing for half-open connections, and refuses a fraction {0} of the honest clients; the theory predicts {1}.',
  'Con {0} posti e un carico di {1} SYN falsi per posto e per attesa, il server respinge una frazione {2} dei clienti onesti, con un errore standard di {3}; la teoria prevede {4}.':
    'With {0} places and a load of {1} forged SYNs per place and timeout, the server refuses a fraction {2} of the honest clients, with a standard error of {3}; the theory predicts {4}.',
  // experiments/network/poisoning.mjs
  'Da indovinare': 'To be guessed',
  'l’identificativo': 'the identifier',
  'identificativo e porta': 'identifier and port',
  'Risposte false per gara': 'Forged answers per race',
  Gare: 'Races',
  'esponente delle gare': 'exponent of the races',
  'probabilità di avvelenare': 'probability of poisoning',
  'Con {0} risposte false per gara e {1} gare, la memoria del risolutore viene avvelenata con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With {0} forged answers per race and {1} races, the resolver’s cache is poisoned with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/network/replay.mjs
  Finestra: 'Window',
  '32 pacchetti': '32 packets',
  '64 pacchetti': '64 packets',
  'Ritardo medio, in intervalli': 'Mean delay, in intervals',
  'Pacchetti per ogni punto': 'Packets for each point',
  'ritardo medio': 'mean delay',
  'pacchetti onesti rifiutati': 'honest packets rejected',
  'Con una finestra di {0} pacchetti e un ritardo medio di {1} intervalli, il destinatario rifiuta una frazione {2} dei pacchetti onesti, con un errore standard di {3}; la teoria prevede {4}.':
    'With a window of {0} packets and a mean delay of {1} intervals, the receiver rejects a fraction {2} of the honest packets, with a standard error of {3}; the theory predicts {4}.',
  // experiments/network/validation.mjs
  'La convalida': 'Validation',
  'da una prospettiva': 'from one perspective',
  'con conferma remota': 'with remote corroboration',
  'Prospettive remote': 'Remote perspectives',
  'Prospettive dirottate, %': 'Perspectives hijacked, %',
  'percentuale dirottata': 'percentage hijacked',
  'certificati all’avversario': 'certificates to the adversary',
  'Con una sola prospettiva e il {0}% delle vie dirottate, l’avversario ottiene il certificato con frequenza {1}, con un errore standard di {2}; la teoria prevede {3}.':
    'With a single perspective and {0}% of the routes hijacked, the adversary obtains the certificate with frequency {1}, with a standard error of {2}; the theory predicts {3}.',
  'Con {0} prospettive remote e il {1}% delle vie dirottate, l’avversario ottiene il certificato con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With {0} remote perspectives and {1}% of the routes hijacked, the adversary obtains the certificate with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/web/compression.mjs
  'allunga la risposta': 'pads the response',
  'maschera il segreto': 'masks the secret',
  'Riempimento massimo': 'Maximum padding',
  'Richieste per carattere': 'Requests per character',
  'richieste per carattere': 'requests per character',
  'carattere indovinato': 'character guessed',
  'Con il segreto mascherato a ogni risposta e {0} richieste per ciascuno dei sedici caratteri possibili, l’attaccante indovina il carattere con frequenza {1}, con un errore standard di {2}; la teoria prevede {3}, un sedicesimo.':
    'With the secret masked at every response and {0} requests for each of the sixteen possible characters, the attacker guesses the character with frequency {1}, with a standard error of {2}; the theory predicts {3}, one sixteenth.',
  'Con un riempimento casuale da 0 a {0} byte e {1} richieste per ciascuno dei sedici caratteri possibili, l’attaccante indovina il carattere del segreto con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'With a random padding from 0 to {0} bytes and {1} requests for each of the sixteen possible characters, the attacker guesses the character of the secret with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/web/history.mjs
  'La cache del browser': 'The browser cache',
  'è comune a tutti i siti': 'is common to all sites',
  'è divisa per sito': 'is divided by site',
  'Vantaggio della cache': 'Advantage of the cache',
  'Risorse misurate': 'Resources measured',
  'risorse misurate': 'resources measured',
  'risposte giuste': 'right answers',
  'Misurando {0} risorse con un vantaggio della cache di {1} deviazioni standard, la pagina indovina se il sito è stato visitato con frequenza {2}, con un errore standard di {3}; la teoria prevede {4}.':
    'Measuring {0} resources with an advantage of the cache of {1} standard deviations, the page guesses whether the site was visited with frequency {2}, with a standard error of {3}; the theory predicts {4}.',
  // experiments/web/membership.mjs
  'Il meccanismo': 'The mechanism',
  'rumore di Laplace': 'Laplace noise',
  'risposta casuale': 'randomized response',
  'Parametro ε': 'Parameter ε',
  'parametro ε': 'parameter ε',
  'Con la risposta casuale e ε = {0}, l’attaccante indovina se la persona è nei dati con frequenza {1}, con un errore standard di {2}; la teoria prevede {3}, uguale al limite della definizione.':
    'With randomized response and ε = {0}, the attacker guesses whether the person is in the data with frequency {1}, with a standard error of {2}; the theory predicts {3}, equal to the bound of the definition.',
  'Con il rumore di Laplace e ε = {0}, l’attaccante indovina se la persona è nei dati con frequenza {1}, con un errore standard di {2}; la teoria prevede {3}, sotto il limite {4} della definizione.':
    'With Laplace noise and ε = {0}, the attacker guesses whether the person is in the data with frequency {1}, with a standard error of {2}; the theory predicts {3}, below the bound {4} of the definition.',
  // experiments/web/tracking.mjs
  'I cookie di terze parti': 'Third-party cookies',
  'sono comuni': 'are shared',
  'sono divisi per sito': 'are partitioned by site',
  'Presenza per sito': 'Presence per site',
  'Siti visitati': 'Sites visited',
  'Tracciatori alleati': 'Allied trackers',
  'tracciatori alleati': 'allied trackers',
  'storia collegata': 'history linked',
  'Con i cookie divisi per sito, {0} tracciatori alleati, ciascuno presente su un sito con probabilità {1}, raccolgono nel profilo più grande in media una frazione {2} delle {3} visite, con un errore standard di {4}; la teoria prevede {5}.':
    'With cookies partitioned by site, {0} allied trackers, each present on a site with probability {1}, gather in the largest profile on average a share {2} of the {3} visits, with a standard error of {4}; the theory predicts {5}.',
  'Con i cookie comuni e gli identificativi sincronizzati, {0} tracciatori alleati, ciascuno presente su un sito con probabilità {1}, raccolgono nel profilo più grande in media una frazione {2} delle {3} visite, con un errore standard di {4}; la teoria prevede {5}.':
    'With shared cookies and synchronized identifiers, {0} allied trackers, each present on a site with probability {1}, gather in the largest profile on average a share {2} of the {3} visits, with a standard error of {4}; the theory predicts {5}.',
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
  // figures/models/twins.mjs
  'Un documento letto da Anna e scritto da Bruno, in due esecuzioni affiancate: una intera, l’altra senza i comandi di Anna':
    'A document read by Anna and written by Bruno, in two runs side by side: one in full, the other without the commands of Anna',
  documento: 'document',
  'La stessa successione di comandi, a sinistra per intero e a destra senza quelli di Anna. Il documento riservato è libero in entrambe.':
    'The same succession of commands, on the left in full and on the right without those of Anna. The confidential document is free in both.',
  'Anna apre il documento per leggerlo, e il sistema lo blocca. A destra il comando è stato tolto, e nulla cambia.':
    'Anna opens the document to read it, and the system locks it. On the right the command has been removed, and nothing changes.',
  'Bruno chiede di scrivere. A sinistra la risposta è «occupato», a destra «fatto»: Bruno apprende che Anna sta leggendo.':
    'Bruno asks to write. On the left the answer is “busy”, on the right “done”: Bruno learns that Anna is reading.',
  'Anna chiude il documento, che torna libero. Le due esecuzioni sono ora nello stesso stato.':
    'Anna closes the document, which is free again. The two runs are now in the same state.',
  'Bruno chiede ancora di scrivere, e le due risposte coincidono. Decidendo se aprire il documento, Anna trasmette una cifra a ogni tentativo.':
    'Bruno asks to write again, and the two answers coincide. By deciding whether to open the document, Anna transmits one digit at every attempt.',
  'In un altro sistema il lettore cede il passo. Anna apre di nuovo il documento.':
    'In another system the reader gives way. Anna opens the document again.',
  'Bruno chiede di scrivere. La lettura di Anna viene interrotta, e la risposta è «fatto» in entrambe le esecuzioni.':
    'Bruno asks to write. Anna’s reading is interrupted, and the answer is “done” in both runs.',
  occupato: 'busy',
  fatto: 'done',
  chiudere: 'close',
  leggere: 'read',
  // figures/protocols/exponents.mjs
  'Gli elementi che si ottengono da g con gli esponenti x, y e Ne, disposti sugli otto vertici di un cubo':
    'The elements obtained from g with the exponents x, y and Ne, placed on the eight corners of a cube',
  'con {0}': 'with {0}',
  'Ogni vertice è g elevato agli esponenti indicati, e lungo ogni spigolo se ne aggiunge uno. Si sale soltanto, con un esponente che si conosce: nessuno sa toglierne uno.':
    'Every corner is g raised to the exponents shown, and along every edge one more is added. One only goes up, with an exponent that one knows: nobody can take one away.',
  'A conosce x, e da g raggiunge exp(x), che invia. Ricevuto exp(y), sale lungo x fino a exp(x, y).':
    'A knows x, and from g reaches exp(x), which it sends. Having received exp(y), it goes up along x as far as exp(x, y).',
  'B conosce y, e allo stesso modo raggiunge exp(y) e poi, con exp(x), lo stesso vertice exp(x, y): è la chiave comune.':
    'B knows y, and in the same way reaches exp(y) and then, with exp(x), the same corner exp(x, y): this is the common key.',
  'E ha ascoltato exp(x) ed exp(y), e conosce soltanto Ne. Sale lungo Ne da ciascuno dei tre punti, e non raggiunge exp(x, y), per il quale servirebbe x oppure y.':
    'E has heard exp(x) and exp(y), and knows only Ne. It goes up along Ne from each of the three points, and does not reach exp(x, y), for which x or y would be needed.',
  'Se E consegna ad A exp(Ne) al posto di exp(y), A sale da quel punto lungo x e arriva a exp(x, Ne), che E raggiunge per conto proprio.':
    'If E delivers exp(Ne) to A in place of exp(y), A goes up from that point along x and arrives at exp(x, Ne), which E reaches on its own.',
  // figures/protocols/handshake.mjs
  'La stretta di mano di TLS 1.3 fra il client C e il server S, con una chiave per ciascun verso':
    'The handshake of TLS 1.3 between the client C and the server S, with a key for each direction',
  'due chiavi, una per verso': 'two keys, one per direction',
  'firma verificata': 'signature verified',
  'Nc, exp(x), in chiaro': 'Nc, exp(x), in the clear',
  'Ns, exp(y), in chiaro': 'Ns, exp(y), in the clear',
  'firma e conferma, chiave di S': 'signature and confirmation, key of S',
  'richiesta, chiave di C': 'request, key of C',
  'Il client C e il server S non condividono alcuna chiave. S possiede un certificato che C sa verificare; C non ne ha, e il server non sa chi sia.':
    'The client C and the server S share no key. S has a certificate that C can verify; C has none, and the server does not know who it is.',
  'C invia un numero casuale e l’elemento exp(x). Il messaggio è in chiaro.':
    'C sends a random number and the element exp(x). The message is in the clear.',
  'S risponde con il proprio numero e con exp(y). Da exp(x, y) ricava due chiavi, una per ciascun verso, e con quella dei propri messaggi chiude il certificato, la firma su tutta la conversazione e la conferma.':
    'S answers with its own number and with exp(y). From exp(x, y) it derives two keys, one for each direction, and with the key of its own messages it closes the certificate, the signature on the whole conversation and the confirmation.',
  'C calcola le stesse due chiavi, apre la risposta e verifica la firma. Se la conversazione firmata dal server coincide con quella che C ha visto, nessuno l’ha alterata.':
    'C computes the same two keys, opens the answer and verifies the signature. If the conversation signed by the server coincides with the one that C has seen, nobody has altered it.',
  'C invia la richiesta con la chiave del proprio verso. Un messaggio del server, rispedito al server, non si aprirebbe con questa chiave.':
    'C sends the request with the key of its own direction. A message of the server, sent back to the server, would not open with this key.',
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
  // figures/protocols/substitute.mjs
  'L’attacco alla prima correzione del protocollo di Woo e Lam: l’avversario E, il partecipante B e il server S':
    'The attack on the first correction of the protocol of Woo and Lam: the adversary E, the participant B and the server S',
  'si presenta A': 'A presents itself',
  'una parte chiusa da A': 'a part closed by A',
  'S conferma che è A': 'S confirms it is A',
  'non riceve nulla': 'receives nothing',
  'B vuole accertare che dall’altra parte vi sia A, e può chiedere conferma al server S. A non prende parte a ciò che segue.':
    'B wants to ascertain that A is on the other side, and can ask the server S for confirmation. A takes no part in what follows.',
  'E si presenta a B con il nome di A.': 'E presents itself to B under the name of A.',
  'B gli invia il numero Nb, e aspetta di riceverlo chiuso con la chiave che A condivide con S. Non possiede quella chiave, e non potrà controllare ciò che riceve.':
    'B sends it the number Nb, and waits to receive it closed with the key that A shares with S. It does not hold that key, and will not be able to check what it receives.',
  'E restituisce Nb così com’è. B lo prende per la parte chiusa da A.':
    'E returns Nb as it is. B takes it for the part closed by A.',
  'B vi antepone il nome di A, chiude tutto con la propria chiave e lo invia a S. E trattiene il messaggio.':
    'B sets the name of A before it, closes everything with its own key and sends it to S. E keeps the message.',
  'E riconsegna a B la stessa parte. B la apre, vi trova il nome di A e il proprio numero, e la prende per la conferma del server.':
    'E hands the same part back to B. B opens it, finds in it the name of A and its own number, and takes it for the confirmation of the server.',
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
  // flows/compile.mjs
  'Le proprietà si scrivono dopo l’ultima istruzione.':
    'The properties are written after the last statement.',
  'Il programma non dichiara variabili.': 'The program declares no variables.',
  'Per esempio: secret pin; public answer;': 'For example: secret pin; public answer;',
  '«{0}» è una parola del linguaggio.': '“{0}” is a word of the language.',
  '{0} è già dichiarato.': '{0} is already declared.',
  'Il laboratorio ammette al massimo {0} variabili.': 'The laboratory allows at most {0} variables.',
  'La variabile {0} non è dichiarata.': 'The variable {0} is not declared.',
  'Una variabile si dichiara con secret o con public.': 'A variable is declared with secret or with public.',
  'Si possono confrontare due esecuzioni, e non di più.': 'Two runs can be compared, and no more.',
  'I valori iniziali si scrivono così: run pin = 3, guess = 1;':
    'The initial values are written like this: run pin = 3, guess = 1;',
  'Dopo same va scritto results oppure halting.': 'After same write results or halting.',
  'La proprietà compare due volte.': 'The property appears twice.',
  'Le istruzioni sono una dentro l’altra troppe volte.': 'The statements are nested too deeply.',
  'Il laboratorio ammette al massimo {0} istruzioni.': 'The laboratory allows at most {0} statements.',
  'Manca la parentesi } che chiude il gruppo.': 'The bracket } that closes the group is missing.',
  'Una scelta si scrive così: if pin = guess then answer := 1;':
    'A choice is written like this: if pin = guess then answer := 1;',
  'Un ciclo si scrive così: while n > 0 do n := n - 1;':
    'A loop is written like this: while n > 0 do n := n - 1;',
  'Un’istruzione non può cominciare con «{0}».': 'An instruction cannot begin with “{0}”.',
  'Un assegnamento si scrive così: answer := guess + 1;':
    'An assignment is written like this: answer := guess + 1;',
  'Una condizione confronta due valori.': 'A condition compares two values.',
  'Per esempio: pin = guess, oppure n > 0.': 'For example: pin = guess, or n > 0.',
  'Qui serve un numero.': 'A number is needed here.',
  'I numeri vanno da 0 a {0}.': 'The numbers go from 0 to {0}.',
  'Le parentesi sono una dentro l’altra troppe volte.': 'The brackets are nested too deeply.',
  // flows/drawing.mjs
  vero: 'true',
  falso: 'false',
  'Lo stato iniziale, senza alcun passo': 'The initial state, without any step',
  'Esecuzione: {0}': 'Run: {0}',
  'Prima esecuzione: {0}. Seconda esecuzione: {1}': 'First run: {0}. Second run: {1}',
  // lab/languages/flows.mjs
  'è terminata': 'it has ended',
  '{0}, e il valore è {1}': '{0}, and the value is {1}',
  'la condizione {0} è vera': 'the condition {0} is true',
  'la condizione {0} è falsa': 'the condition {0} is false',
  'Il ciclo ritrova la memoria di prima: il programma non si ferma.':
    'The loop finds the memory as it was before: the program does not halt.',
  'Una delle due esecuzioni ritrova la memoria di prima e non si ferma, l’altra sì.':
    'One of the two runs finds the memory as it was before and does not halt; the other does.',
  'I passi mostrati terminano qui, e il programma prosegue.':
    'The steps that are shown end here, and the program goes on.',
  'I risultati pubblici sono diversi per {0}: chi li legge distingue i due segreti.':
    'The public results differ in {0}: whoever reads them can tell the two secrets apart.',
  'Valori iniziali della prima esecuzione: {0}. Della seconda: {1}.':
    'Initial values of the first run: {0}. Of the second: {1}.',
  'Valori iniziali: {0}.': 'Initial values: {0}.',
  'Passo {0} di {1}.': 'Step {0} of {1}.',
  'Prima esecuzione: {0}. Seconda: {1}.': 'First run: {0}. Second: {1}.',
  'Esecuzione: {0}.': 'Run: {0}.',
  'programma.txt': 'program.txt',
  '// Un programma confronta un numero segreto con un tentativo; si può modificare ed eseguire di nuovo.\n\n// Il numero da non rivelare.\nsecret pin;\n// Il tentativo, e la risposta che tutti possono leggere.\npublic guess, answer;\n\n// La risposta dipende dal confronto.\nif pin = guess\n  then answer := 1;\n  else answer := 0;\n\n// Il compilatore accetta il programma?\ncertified;\n// Con lo stesso tentativo, la risposta è sempre la stessa?\nsame results;\n':
    '// A program compares a secret number with a guess; it can be changed and run again.\n\n// The number not to be revealed.\nsecret pin;\n// The guess, and the answer that everybody can read.\npublic guess, answer;\n\n// The answer depends on the comparison.\nif pin = guess\n  then answer := 1;\n  else answer := 0;\n\n// Does the compiler accept the program?\ncertified;\n// With the same guess, is the answer always the same?\nsame results;\n',
  Passi: 'Steps',
  'Passi e proprietà': 'Steps and properties',
  'Torna all’esecuzione del programma': 'Back to the run of the program',
  'Programma aggiornato. Premi Esegui per confrontare le esecuzioni.':
    'Program updated. Press Run to compare the runs.',
  'Gli esempi si aprono nell’editor, dove è possibile seguirli un passo alla volta e cambiarne i valori iniziali.':
    'The examples open in the editor, where they can be followed one step at a time and their initial values can be changed.',
  Memoria: 'Memory',
  Regole: 'Rules',
  'Il programma non dichiara proprietà da verificare.': 'The program declares no property to verify.',
  'Ricerca conclusa: proprietà non rispettate, {0} su {1}.':
    'Search finished: properties not respected, {0} of {1}.',
  'Ricerca conclusa: proprietà rispettate, dopo il confronto di {0} esecuzioni.':
    'Search finished: properties respected, after comparing {0} runs.',
  accettato: 'accepted',
  'respinto: un assegnamento': 'refused: one assignment',
  'respinto: {0} assegnamenti': 'refused: {0} assignments',
  'risultati uguali': 'equal results',
  '{0} risultati distinguibili': '{0} distinguishable results',
  'arresto uguale': 'same halting',
  'arresto diverso': 'different halting',
  'Le variabili e i loro livelli devono rimanere quelli del testo di partenza.':
    'The variables and their levels must remain those of the starting text.',
  'Manca la proprietà richiesta: {0}.': 'The required property is missing: {0}.',
  'Con {0} il programma non deve fermarsi.': 'With {0} the program must not halt.',
  'Con {0} il programma non si ferma.': 'With {0} the program does not halt.',
  'Con i valori iniziali {0}, il valore finale di {1} dev’essere {2}, e qui è {3}.':
    'With the initial values {0}, the final value of {1} must be {2}, and here it is {3}.',
  'Corretto: il compilatore accetta il programma, e i risultati sono quelli richiesti.':
    'Correct: the compiler accepts the program, and the results are those required.',
  'Il programma richiede troppi passi per confrontare tutte le esecuzioni.':
    'The program needs too many steps to compare all the runs.',
  'Il compilatore respinge ancora il programma. La scheda Regole mostra l’assegnamento da cambiare.':
    'The compiler still refuses the program. The Rules tab shows the assignment to change.',
  'I risultati pubblici dipendono ancora dal segreto. Con Esegui è possibile seguire due esecuzioni che li distinguono.':
    'The public results still depend on the secret. With Run you can follow two runs that tell them apart.',
  'Il segreto decide ancora se il programma si ferma.': 'The secret still decides whether the program halts.',
  'una variabile il cui valore iniziale non va rivelato':
    'a variable whose initial value must not be revealed',
  'variabili che chiunque può leggere quando il programma si ferma':
    'variables that anybody can read when the program halts',
  'la variabile a sinistra riceve il valore a destra':
    'the variable on the left receives the value on the right',
  'una scelta; la parte else può mancare': 'a choice; the else part can be left out',
  'un ciclo; le graffe riuniscono più istruzioni': 'a loop; the braces join several statements',
  'i valori iniziali dell’esecuzione da seguire; due righe run ne confrontano due':
    'the initial values of the run to follow; two run lines compare two of them',
  'il compilatore deve accettare il programma': 'the compiler must accept the program',
  'gli stessi valori pubblici iniziali devono dare gli stessi risultati pubblici':
    'the same initial public values must give the same public results',
  'il segreto non deve decidere se il programma si ferma':
    'the secret must not decide whether the program halts',
  'le operazioni; i numeri vanno da 0 a 7, e dopo 7 si ricomincia da 0':
    'the operations; the numbers go from 0 to 7, and after 7 one begins again from 0',
  'i confronti, che si uniscono con and e si negano con not':
    'the comparisons, which are joined with and and denied with not',
  'nel disegno, la variabile della seconda esecuzione': 'in the drawing, the variable of the second run',
  // lab/languages/permissions.mjs
  'Stato iniziale. Nessun comando è ancora stato eseguito.': 'Initial state. No command has been run yet.',
  'Stato iniziale. La scheda Comandi elenca quelli che si possono eseguire.':
    'Initial state. The Commands tab lists those that can be run.',
  'Comando {0} di {1}: {2}.': 'Command {0} of {1}: {2}.',
  'Viene respinto, perché non vale la condizione {0}.':
    'It is refused, because the condition {0} does not hold.',
  'Le condizioni valgono, e nulla cambia.': 'The conditions hold, and nothing changes.',
  'Le condizioni valgono; la matrice cambia: {0}.': 'The conditions hold; the matrix changes: {0}.',
  'La proprietà è violata: {0}.': 'The property is violated: {0}.',
  'Lo stato richiesto è raggiunto: {0}.': 'The state asked for is reached: {0}.',
  'permessi.txt': 'permissions.txt',
  '// Un documento passa di mano in mano; il programma si può modificare ed eseguire di nuovo.\n\n// Le persone.\nsubject anna, bruno, carla;\n// Il documento.\nobject report;\n// Leggere, e fidarsi di qualcuno.\nright reads, trusts;\n\n// Anna legge il documento e si fida di Bruno, che si fida di Carla.\nanna reads report;\nanna trusts bruno;\nbruno trusts carla;\n\n// Chi legge un documento lo può mostrare a chi gode della sua fiducia.\ncommand share(p, q, f)\n  if p reads f and p trusts q\n  then q reads f;\n\n// Anna non vorrebbe che arrivasse a Carla.\nnever carla reads report;\n':
    '// A document passes from hand to hand; the program can be changed and run again.\n\n// The people.\nsubject anna, bruno, carla;\n// The document.\nobject report;\n// To read, and to trust somebody.\nright reads, trusts;\n\n// Anna reads the document and trusts Bruno, who trusts Carla.\nanna reads report;\nanna trusts bruno;\nbruno trusts carla;\n\n// Whoever reads a document can show it to those they trust.\ncommand share(p, q, f)\n  if p reads f and p trusts q\n  then q reads f;\n\n// Anna would not want it to reach Carla.\nnever carla reads report;\n',
  Esecuzione: 'Run',
  'Comandi eseguiti e proprietà': 'Commands run and properties',
  'Torna ai comandi del programma': 'Back to the commands of the program',
  'Permessi aggiornati. Premi Esegui per esaminare gli stati raggiungibili.':
    'Permissions updated. Press Run to examine the reachable states.',
  'Gli esempi si aprono nell’editor, dove è possibile seguirli un comando alla volta e sceglierne altri.':
    'The examples open in the editor, where they can be followed one command at a time, and other commands can be chosen.',
  Matrice: 'Matrix',
  Comandi: 'Commands',
  'Ricerca conclusa: proprietà rispettate in tutti i {0} stati esaminati.':
    'Search finished: properties respected in all the {0} states examined.',
  'violazione con {0}': 'violation in {0}',
  'nessuna violazione': 'no violation',
  'possibile con {0}': 'possible in {0}',
  impossibile: 'impossible',
  'Soggetti e oggetti devono rimanere quelli del testo di partenza.':
    'Subjects and objects must remain those of the starting text.',
  'I diritti di cui parlano le proprietà devono avere all’inizio il valore del testo di partenza.':
    'The rights that the properties speak of must start as they do in the starting text.',
  'Corretto: le proprietà sono rispettate in ogni stato raggiungibile.':
    'Correct: the properties are respected in every reachable state.',
  'La proprietà {0} si può ancora violare. Con Esegui è possibile vedere come.':
    'The property {0} can still be violated. With Run it is possible to see how.',
  'Lo stato richiesto da {0} non si raggiunge più: i comandi impediscono anche ciò che è lecito.':
    'The state asked for by {0} is no longer reached: the commands also prevent what is lawful.',
  'La ricerca si è interrotta prima di esaminare tutti gli stati: servono meno nomi o meno diritti.':
    'The search stopped before examining all the states: fewer names or fewer rights are needed.',
  'chi può compiere azioni: persone, programmi': 'who can act: people, programs',
  'ciò su cui si agisce': 'what is acted upon',
  'i diritti, e tutto ciò che la matrice deve ricordare':
    'the rights, and everything that the matrix must remember',
  'un diritto che vale dall’inizio': 'a right that holds from the start',
  'una regola: se la condizione vale, la matrice cambia':
    'a rule: if the condition holds, the matrix changes',
  'un comando da seguire quando il programma si apre': 'a command to be followed when the program opens',
  'nessuna successione di comandi deve portare a questo stato':
    'no succession of commands must lead to this state',
  'qualche successione di comandi deve portare a questo stato':
    'some succession of commands must lead to this state',
  'una sola lettera minuscola è una variabile, che sta per un nome qualsiasi':
    'a single small letter is a variable, which stands for any name',
  'entrambe le condizioni valgono': 'both conditions hold',
  'nelle condizioni, il diritto manca; dopo then, viene tolto':
    'in the conditions, the right is absent; after then, it is removed',
  'i due nomi sono diversi; senza questa condizione possono coincidere':
    'the two names are different; without this condition they can coincide',
  // lab/languages/protocols.mjs
  'protocollo.txt': 'protocol.txt',
  '// Un partecipante invia a un altro un numero cifrato; il programma si può modificare ed eseguire di nuovo.\n\n// I due partecipanti.\nagent A, B;\n// Un numero imprevedibile, generato da A.\nnonce Na by A;\n\n// A lo invia a B, cifrato con la chiave pubblica di B.\nA -> B : {Na}pk(B);\n\n// Il numero deve restare fra i due.\nsecret Na between A, B;\n// B vuole essere certo che provenga da A: chiunque, però, può cifrare per B.\nB authenticates A on Na;\n':
    '// One participant sends another an encrypted number; the program can be changed and run again.\n\n// The two participants.\nagent A, B;\n// An unpredictable number, generated by A.\nnonce Na by A;\n\n// A sends it to B, encrypted with the public key of B.\nA -> B : {Na}pk(B);\n\n// The number must remain between the two.\nsecret Na between A, B;\n// B wants to be certain that it comes from A; anybody, however, can encrypt for B.\nB authenticates A on Na;\n',
  Messaggi: 'Messages',
  'Messaggi e proprietà': 'Messages and properties',
  'Torna all’esecuzione prevista': 'Back to the intended run',
  'Protocollo aggiornato. Premi Esegui per cercare un attacco.':
    'Protocol updated. Press Run to look for an attack.',
  'Gli esempi si aprono nell’editor, dove è possibile seguirli un messaggio alla volta.':
    'The examples open in the editor, where they can be followed one message at a time.',
  'Messaggio {0} di {1}. ': 'Message {0} of {1}. ',
  Conoscenza: 'Knowledge',
  Deduzioni: 'Deductions',
  Convinzioni: 'Beliefs',
  'Il protocollo non dichiara proprietà da verificare.': 'The protocol declares no property to verify.',
  'Ricerca conclusa: {0} proprietà su {1} hanno un attacco.':
    'Search complete: {0} properties out of {1} have an attack.',
  'Ricerca conclusa: nessun attacco fra i {0} stati esaminati.':
    'Search complete: no attack among the {0} states examined.',
  'attacco in {0} messaggi': 'attack in {0} messages',
  'nessun attacco': 'no attack',
  'I partecipanti devono rimanere quelli del testo di partenza.':
    'The participants must remain those of the initial text.',
  'Il numero delle sessioni deve rimanere quello del testo di partenza.':
    'The number of sessions must remain that of the initial text.',
  'Ciò che l’avversario conosce delle esecuzioni passate deve rimanere quello del testo di partenza.':
    'What the adversary knows of past executions must remain that of the starting text.',
  'Corretto: la ricerca non trova attacchi.': 'Correct: the search finds no attack.',
  'Esiste ancora un attacco contro la proprietà {0}. Con Esegui è possibile seguirlo.':
    'There is still an attack against the property {0}. With Run it can be followed.',
  'La ricerca si è interrotta prima di esaminare tutti i casi: servono meno messaggi o meno sessioni.':
    'The search stopped before examining every case: fewer messages or fewer sessions are needed.',
  'i partecipanti onesti, ciascuno con una chiave pubblica e una privata':
    'the honest participants, each with a public and a private key',
  'un partecipante fidato, conosciuto da tutti': 'a trusted participant, known to all',
  'un partecipante il cui nome nessuno può verificare, come il client di un sito':
    'a participant whose name nobody can verify, like the client of a website',
  'un numero imprevedibile, generato da A in ogni sessione':
    'an unpredictable number, generated by A in every session',
  'una chiave nuova, generata da A in ogni sessione': 'a fresh key, generated by A in every session',
  'l’ora corrente, nota a tutti; in un’esecuzione passata aveva un altro valore':
    'the present time, known to all; in a past execution it had another value',
  'nomi fissi, noti a tutti, che distinguono usi diversi della stessa chiave':
    'fixed names, known to all, which tell apart different uses of the same key',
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
  'g elevato a x e poi a y; exp(x) si invia in chiaro, exp(x, y) si usa come chiave':
    'g raised to x and then to y; exp(x) is sent in the clear, exp(x, y) is used as a key',
  // lab/languages/story.mjs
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
  // lab/lessons/check.mjs
  'Riga {0}. ': 'Line {0}. ',
  // lab/lessons/study.mjs
  'Il testo non è disponibile.': 'The text is not available.',
  'Esito della ricerca': 'Outcome of the search',
  'LEZIONE {0}': 'LESSON {0}',
  'Le lezioni seguono un ordine progressivo, e ciascuna si può leggere anche separatamente.':
    'The lessons follow a progressive order, and each one can also be read separately.',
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
  'Disegno {0}': 'Drawing {0}',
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
  Inserisci: 'Insert',
  'Inserisci {0}': 'Insert {0}',
  Guida: 'Guide',
  'Le istruzioni': 'The instructions',
  'I termini': 'The terms',
  // lab/page/layout.mjs
  'Mostra le lezioni': 'Show the lessons',
  'Allarga il disegno': 'Widen the drawing',
  // lab/page/main.mjs
  'Il programma contiene modifiche. Vuoi abbandonarle? Per conservarle, annulla e scarica il file.':
    'The program has unsaved changes. Discard them? To keep your changes, cancel and download the file.',
  'Apri il laboratorio in una scheda propria.': 'Open the laboratory in a tab of its own.',
  'Il laboratorio non si apre dentro un’altra pagina.': 'The laboratory does not open inside another page.',
  // lab/page/sharing.mjs
  'Il programma è troppo lungo per un collegamento: scarica il file.':
    'The program is too long for a link: download the file.',
  'Collegamento copiato: apre questo programma.': 'Link copied: it opens this program.',
  'Il collegamento è nella barra degli indirizzi.': 'The link is in the address bar.',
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
  // lab/views/claims.mjs
  violazione: 'violation',
  possibile: 'possible',
  'ricerca interrotta': 'search interrupted',
  'Si arriva a uno stato vietato con {0}, rispettando ogni volta le condizioni.':
    'A forbidden state is reached in {0}, respecting the conditions every time.',
  'Nessuna successione di comandi conduce a uno stato vietato.':
    'No succession of commands leads to a forbidden state.',
  'Lo stato richiesto si raggiunge con {0}.': 'The state asked for is reached in {0}.',
  'Nessuna successione di comandi conduce allo stato richiesto.':
    'No succession of commands leads to the state asked for.',
  'Gli stati esaminati non bastano per rispondere.': 'The states examined are not enough for an answer.',
  'Una proprietà si dichiara con never oppure con possible: la guida ne descrive la forma.':
    'A property is declared with never or with possible: the guide describes its form.',
  'Segui la violazione': 'Follow the violation',
  'Segui i comandi': 'Follow the commands',
  'Stati raggiungibili: {0}, esaminati tutti. Per i nomi dichiarati la risposta è definitiva.':
    'Reachable states: {0}, all of them examined. For the names declared the answer is final.',
  'Stati esaminati: {0}, il massimo ammesso. Le proprietà senza risposta richiedono meno nomi o meno diritti.':
    'States examined: {0}, the most allowed. The properties without an answer need fewer names or fewer rights.',
  // lab/views/commands.mjs
  'In questo stato nessun comando può cambiare la matrice.':
    'In this state no command can change the matrix.',
  'Comandi che in questo stato cambiano la matrice: {0}. Premendone uno lo si esegue.':
    'Commands that change the matrix in this state: {0}. Pressing one runs it.',
  // lab/views/comparison.mjs
  respinto: 'refused',
  uguali: 'equal',
  diversi: 'different',
  uguale: 'equal',
  diverso: 'different',
  'Ogni assegnamento rispetta le regole del compilatore.':
    'Every assignment respects the rules of the compiler.',
  'Un assegnamento non rispetta le regole: la scheda Regole dice quale.':
    'One assignment does not respect the rules: the Rules tab says which.',
  '{0} assegnamenti non rispettano le regole: la scheda Regole dice quali.':
    '{0} assignments do not respect the rules: the Rules tab says which.',
  'Con gli stessi valori pubblici iniziali, tutte le esecuzioni che si fermano danno gli stessi risultati pubblici.':
    'With the same initial public values, all the runs that halt give the same public results.',
  'Con gli stessi valori pubblici iniziali si ottengono fino a {0} risultati pubblici diversi, secondo il segreto.':
    'With the same initial public values up to {0} different public results are obtained, according to the secret.',
  'Con gli stessi valori pubblici iniziali, il programma si ferma sempre oppure mai.':
    'With the same initial public values, the program halts always or never.',
  'Con gli stessi valori pubblici iniziali, il segreto decide se il programma si ferma.':
    'With the same initial public values, the secret decides whether the program halts.',
  'Una proprietà si dichiara con certified, same results, same halting: la guida ne descrive il significato.':
    'A property is declared with certified, same results, same halting: the guide describes their meaning.',
  'Le esecuzioni esaminate non bastano per rispondere.':
    'The runs that were examined are not enough to answer.',
  'Segui le due esecuzioni': 'Follow the two runs',
  'Esecuzioni confrontate: {0}, una per ogni scelta dei valori iniziali.':
    'Runs compared: {0}, one for each choice of the initial values.',
  'Esecuzioni confrontate: {0}. Il programma richiede troppi passi per esaminarle tutte.':
    'Runs compared: {0}. The program needs too many steps to examine them all.',
  // lab/views/deduction.mjs
  'noto dall’inizio': 'known from the beginning',
  'ascoltato in un’esecuzione passata': 'heard in a past execution',
  'sottratto dopo un’esecuzione passata': 'stolen after a past execution',
  'ascoltato nel messaggio {0}': 'heard in message {0}',
  'è una parte di': 'is a part of',
  'si ottiene aprendo': 'is obtained by opening',
  'si compone con': 'is composed with',
  'si ottiene elevando a potenza': 'is obtained by raising to a power',
  'si ottiene elevando g a': 'is obtained by raising g to',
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
  // lab/views/matrix.mjs
  'La matrice degli accessi': 'The access matrix',
  Soggetto: 'Subject',
  'In evidenza i diritti appena entrati nella matrice, barrati quelli appena tolti, in rosso quelli che violano una proprietà.':
    'The rights that have just entered the matrix stand out, those just removed are crossed out, those that violate a property are in red.',
  // lab/views/memory.mjs
  'prima esecuzione': 'first run',
  'seconda esecuzione': 'second run',
  pubblico: 'public',
  'Valore iniziale di {0}, {1}': 'Initial value of {0}, {1}',
  'Le variabili': 'The variables',
  'I valori iniziali': 'The initial values',
  Variabile: 'Variable',
  Livello: 'Level',
  Valore: 'Value',
  'In evidenza il valore appena cambiato, in rosso i risultati pubblici che distinguono le due esecuzioni.':
    'Highlighted, the value that has just changed; in red, the public results that tell the two runs apart.',
  'I valori si possono cambiare, e l’esecuzione riparte da quelli scelti.':
    'The values can be changed, and the run starts again from those chosen.',
  // lab/views/properties.mjs
  attacco: 'attack',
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
  'Stati esaminati: {0}. La ricerca ha raggiunto il limite ammesso, e le proprietà senza risposta richiedono meno sessioni o meno messaggi.':
    'States examined: {0}. The search has reached the limit allowed, and the properties without an answer require fewer sessions or fewer messages.',
  // lab/views/rules.mjs
  'Il programma non contiene assegnamenti.': 'The program contains no assignments.',
  nulla: 'nothing',
  'Le regole del compilatore': 'The rules of the compiler',
  Assegnamento: 'Assignment',
  'Riceve da': 'Receives from',
  'Dipende da': 'Depends on',
  Esito: 'Outcome',
  'Una variabile pubblica non può ricevere un valore segreto, né dipendere da una condizione segreta. L’esame riguarda il testo: non cambia da un passo all’altro.':
    'A public variable cannot receive a secret value, nor depend on a secret condition. The examination concerns the text: it does not change from one step to the next.',
  // permissions/compile.mjs
  'Il programma non dichiara alcun soggetto.': 'The program declares no subject.',
  'Per dichiararne uno: subject anna;': 'To declare one: subject anna;',
  '«{0}» è il nome di una variabile.': '“{0}” is the name of a variable.',
  'Una sola lettera minuscola indica una variabile.': 'A single small letter denotes a variable.',
  'Il nome {0} è già usato.': 'The name {0} is already in use.',
  'Il laboratorio ammette al massimo {0} nomi di questo genere.':
    'The laboratory allows at most {0} names of this kind.',
  'Il nome {0} non è stato dichiarato.': 'The name {0} has not been declared.',
  'Per dichiarare un diritto: right {0};': 'To declare a right: right {0};',
  'Per dichiarare un soggetto: subject {0};': 'To declare a subject: subject {0};',
  'Per dichiarare un oggetto: object {0};': 'To declare an object: object {0};',
  'Un comando si scrive così: command grant(p, f) if p owns f then p reads f;':
    'A command is written like this: command grant(p, f) if p owns f then p reads f;',
  'Una variabile è una sola lettera minuscola: «{0}» non lo è.':
    'A variable is a single small letter: “{0}” is not.',
  'Una variabile compare due volte.': 'A variable appears twice.',
  'Un comando ha al massimo {0} variabili.': 'A command has at most {0} variables.',
  'Dopo le condizioni va scritto che cosa cambia: then p reads f;':
    'After the conditions one writes what changes: then p reads f;',
  'Un comando può dare e togliere diritti; «is» serve soltanto nelle condizioni.':
    'A command can give and remove rights; “is” serves only in the conditions.',
  'Il laboratorio ammette al massimo {0} comandi.': 'The laboratory allows at most {0} commands.',
  'Una proprietà ha al massimo {0} variabili.': 'A property has at most {0} variables.',
  'Il laboratorio ammette al massimo {0} proprietà.': 'The laboratory allows at most {0} properties.',
  'La differenza si scrive così: p is not q.': 'The difference is written like this: p is not q.',
  'La variabile {0} non è fra quelle del comando.': 'The variable {0} is not among those of the command.',
  'Le variabili si elencano fra parentesi.': 'The variables are listed in parentheses.',
  '{0} è un oggetto, e un oggetto non ha diritti.': '{0} is an object, and an object has no rights.',
  'Il comando {0} non è stato dichiarato.': 'The command {0} has not been declared.',
  'Il comando {0} chiede {1} nomi.': 'The command {0} asks for {1} names.',
  '{0} è un oggetto, e qui serve un soggetto.': '{0} is an object, and a subject is needed here.',
  'Il laboratorio esegue al massimo {0} comandi in fila.':
    'The laboratory runs at most {0} commands in a row.',
  'I casi da esaminare sono troppi: servono meno nomi o meno variabili.':
    'There are too many cases to examine: fewer names or fewer variables are needed.',
  // permissions/drawing.mjs
  'e altri {0} cambiamenti': 'and {0} more changes',
  'nulla cambia': 'nothing changes',
  'Lo stato iniziale, senza alcun comando': 'The initial state, without any command',
  'Violazione con {0}: {1}': 'Violation in {0}: {1}',
  'Esecuzione di {0}: {1}': 'Run of {0}: {1}',
  // permissions/run.mjs
  'un comando': 'one command',
  '{0} comandi': '{0} commands',
  // protocol/compile.mjs
  'Il protocollo non contiene alcun messaggio.': 'The protocol contains no message.',
  'Un messaggio si scrive così: A -> B : Na;': 'A message is written like this: A -> B : Na;',
  '{0} è anonimo, e nessuno può accertare chi sia: la proprietà non si può verificare.':
    '{0} is anonymous, and nobody can ascertain who it is: the property cannot be verified.',
  '{0} non viene mai a conoscenza di {1}: la proprietà non si può verificare.':
    '{0} never gets to know {1}: the property cannot be verified.',
  '«{0}» è il nome dell’avversario.': '“{0}” is the name of the adversary.',
  'Scegli un altro nome.': 'Choose another name.',
  'Il laboratorio ammette al massimo {0} partecipanti di questo genere.':
    'The laboratory allows at most {0} participants of this kind.',
  'Soltanto un partecipante dichiarato con agent può essere anonimo.':
    'Only a participant declared with agent can be anonymous.',
  'Per esempio: agent C, S; anonymous C;': 'For example: agent C, S; anonymous C;',
  'Dopo il nome va scritto chi genera il valore: nonce Na by A;':
    'After the name comes who generates the value: nonce Na by A;',
  'Il laboratorio ammette al massimo {0} valori.': 'The laboratory allows at most {0} values.',
  '{0} è l’ora, che tutti conoscono: con leaked si indica una chiave o un nonce.':
    '{0} is the time, which everybody knows: leaked takes a key or a nonce.',
  '{0} è un’etichetta, che tutti conoscono: con leaked si indica una chiave o un nonce.':
    '{0} is a label, which everybody knows: leaked indicates a key or a nonce.',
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
  'In exp(…) gli esponenti sono numeri dichiarati con nonce, e {0} non lo è.':
    'In exp(…) the exponents are numbers declared with nonce, and {0} is not.',
  'Per esempio: nonce x by A; A -> B : exp(x);': 'For example: nonce x by A; A -> B : exp(x);',
  'Il laboratorio ammette al massimo {0} esponenti.': 'The laboratory admits at most {0} exponents.',
  'Una chiave condivisa appartiene a due partecipanti: shared(A, B).':
    'A shared key belongs to two participants: shared(A, B).',
  'Una chiave pubblica o privata appartiene a un solo partecipante: pk(A).':
    'A public or private key belongs to one participant only: pk(A).',
  '{0} non è una chiave.': '{0} is not a key.',
  'Per cifrare si usano pk(A), sk(A), shared(A, B), una chiave dichiarata con key, h(…) oppure exp(…).':
    'To encrypt one uses pk(A), sk(A), shared(A, B), a key declared with key, h(…) or exp(…).',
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
