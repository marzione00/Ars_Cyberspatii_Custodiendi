// The parts of the site: two of premises, two of theory, seven on systems. The id is in the addresses and in the name of
// the folder: content/it/lessons/<id>/. A part without «ready» has no lessons yet: it is announced and does not open.
import { it } from '../common/i18n.mjs';

export const MODULES = [
  {
    id: '0',
    number: 0,
    symbol: 'recinto',
    name: it`Fondamenti`,
    title: it`Fiducia, avversario, proprietà`,
    use: it`Che cosa si protegge, da chi, a quali condizioni.`,
    about: it`Il vocabolario della sicurezza: riservatezza, integrità, disponibilità e autenticità, i modelli dell’avversario, i principi di progetto, il rischio e il problema di stabilire di chi ci si debba fidare.`,
    ready: true,
  },
  {
    id: 'origini',
    number: null,
    letter: 'O',
    symbol: 'disco',
    name: it`Origini`,
    title: it`Dal cifrario alla rete`,
    use: it`Kerckhoffs, Shannon, Multics, Internet.`,
    about: it`La storia delle idee, dai principi di Kerckhoffs alla teoria del segreto di Shannon, dai primi sistemi condivisi al verme di Morris, fino alla cibernetica di Wiener e all’origine della parola ciberspazio.`,
    ready: true,
  },
  {
    id: 'crittografia',
    number: null,
    letter: 'C',
    symbol: 'lucchetto',
    name: it`Crittografia`,
    title: it`La crittografia e le sue dimostrazioni`,
    use: it`Cifrari, impronte, firme, giochi e riduzioni.`,
    about: it`Le costruzioni della crittografia moderna e il significato di una dimostrazione di sicurezza: definizioni per mezzo di giochi, riduzioni a problemi difficili, distanza fra lo schema e la sua realizzazione.`,
    ready: true,
  },
  {
    id: 'modelli',
    number: null,
    letter: 'M',
    symbol: 'tabella',
    name: it`Modelli`,
    title: it`I modelli formali della sicurezza`,
    use: it`Matrice degli accessi, livelli, flusso dell’informazione.`,
    about: it`La matrice degli accessi e il problema indecidibile di Harrison, Ruzzo e Ullman, i modelli di Bell e LaPadula, di Biba, di Clark e Wilson, la non interferenza e i reticoli del flusso.`,
    ready: true,
  },
  {
    id: '1',
    number: 1,
    symbol: 'scambio',
    name: it`Protocolli`,
    title: it`Protocolli e autenticazione`,
    use: it`Nonce, chiavi, intermediari, attacchi per composizione.`,
    about: it`Come due interlocutori lontani stabiliscono con chi stanno parlando, e perché un protocollo può fallire anche quando la crittografia che impiega è perfetta. Ogni protocollo viene scritto, seguito un messaggio alla volta e sottoposto alla ricerca di un attacco.`,
    ready: true,
  },
  {
    id: '2',
    number: 2,
    symbol: 'varco',
    name: it`Accessi`,
    title: it`Controllo degli accessi e isolamento`,
    use: it`Identità, permessi, processi, macchine virtuali.`,
    about: it`Dal modello alla realizzazione: permessi e capacità nei sistemi operativi, gestione delle identità, confini fra processi e fra macchine, il monitor di riferimento e le condizioni che deve rispettare.`,

    ready: true,
  },
  {
    id: '3',
    number: 3,
    symbol: 'emissione',
    name: it`Canali laterali`,
    title: it`Ciò che un sistema rivela senza dirlo`,
    use: it`Tempi, consumi, cache, esecuzione speculativa.`,
    about: it`L’informazione che sfugge attraverso il tempo di calcolo, il consumo e lo stato condiviso del processore, dal problema del confinamento di Lampson agli attacchi alla cifratura e all’esecuzione speculativa.`,
    ready: true,
  },
  {
    id: '4',
    number: 4,
    symbol: 'rete',
    name: it`Reti`,
    title: it`Le reti e la comunicazione protetta`,
    use: it`Indirizzi, nomi, instradamento, TLS.`,
    about: it`Le ipotesi di fiducia su cui si reggono i protocolli di Internet, gli attacchi che le sfruttano e le protezioni aggiunte in seguito: filtri, reti private, certificati, TLS.`,
    ready: true,
  },
  {
    id: '5',
    number: 5,
    symbol: 'finestre',
    name: 'Web',
    title: it`Il web e il tracciamento`,
    use: it`Origini, sessioni, consenso, riservatezza.`,
    about: it`La politica della stessa origine e le sue eccezioni, le sessioni, il tracciamento attraverso i siti, il consenso ai cookie e gli strumenti per misurare e limitare ciò che viene rivelato di una persona.`,
    ready: true,
  },
  {
    id: '6',
    number: 6,
    symbol: 'traccia',
    name: it`Rilevamento`,
    title: it`Riconoscere un comportamento ostile`,
    use: it`Chiamate di sistema, soglie, errori, spiegazioni.`,
    about: it`Le tracce che un programma lascia mentre viene eseguito e i metodi per riconoscervi un comportamento ostile, con il peso della frequenza di base, la scelta della soglia e la spiegazione delle decisioni.`,
    ready: true,
  },
  {
    id: '7',
    number: 7,
    symbol: 'catena',
    name: it`Conflitto`,
    title: it`Forniture, istituzioni e conflitto`,
    use: it`Catene di fornitura, attribuzione, strategia.`,
    about: it`La sicurezza come rapporto fra organizzazioni e fra Stati: le dipendenze nascoste nelle forniture, il problema dell’attribuzione, le norme, la natura del conflitto nel ciberspazio.`,
    ready: true,
  },
];

/** The three sections of the menu, each with the ids of its parts. */
export const SECTIONS = [
  { name: it`Premesse`, ids: ['0', 'origini'] },
  { name: it`Teoria`, ids: ['crittografia', 'modelli'] },
  { name: it`Sistemi`, ids: ['1', '2', '3', '4', '5', '6', '7'] },
];
/** The parts that have lessons. */
export const READY = MODULES.filter(({ ready }) => ready);

/** How a part is called: by its number, or by its name when it has none. */
export const called = ({ number, name }) => (number === null ? name : it`Modulo ${number}`);
