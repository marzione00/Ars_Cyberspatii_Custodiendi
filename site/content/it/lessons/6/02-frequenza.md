---
titolo: La frequenza di base
obiettivo: Mostrare che la qualità di un allarme dipende dalla rarità di ciò che segnala oltre che dal rilevatore, dimostrare con il teorema di Bayes quale frazione degli allarmi è vera e quale tasso di falsi allarmi serve perché lo siano in maggioranza, e rifare con i numeri di Axelsson il calcolo che fa del tasso di falsi allarmi il limite del rilevamento.
simbolo: livelli
fonti: S. Axelsson, The Base-Rate Fallacy and the Difficulty of Intrusion Detection, ACM Transactions on Information and System Security 3 (3), 2000 | W. Stallings, L. Brown, Computer Security: Principles and Practice, 5th ed., §8.2 and Appendix I
---
Nella favola di Esopo il pastorello grida «al lupo» per scherzo, i contadini accorrono e non trovano nulla; quando il lupo arriva davvero, nessuno accorre più. La favola si legge di solito come una lezione sulla menzogna. Si può leggerla anche come un teorema sugli allarmi: un segnale che suona spesso senza motivo perde il suo significato, qualunque sia l’onestà di chi lo emette. Un rilevatore che non sbaglia mai le proprie misure può diventare il pastorello di Esopo per una ragione puramente aritmetica, e questa lezione mostra quale.

Un rilevatore che riconosce il 99% delle intrusioni e sbaglia sull’1% del traffico normale sembra eccellente. Se però le intrusioni sono una ogni centomila eventi, per ogni intrusione segnalata suonano circa mille allarmi falsi, e chi li riceve impara presto a ignorarli. L’errore di giudizio che fa sembrare eccellente quel rilevatore ha un nome, la **fallacia della frequenza di base**: si guarda la precisione del test e si dimentica quanto è raro ciò che il test cerca. Stallings e Brown ne riportano la forma classica: un esame clinico corretto nell’87% dei casi, per una malattia che colpisce l’1% della popolazione, dà un risultato positivo falso nel 93,7% dei casi in cui è positivo, mentre la maggior parte delle persone interrogate rispondeva 13%, e la grande maggioranza, compresi molti medici, dava un numero inferiore al 50%.

## Il teorema di Bayes {#bayes}

Sia $\pi$ la **frequenza di base**, la probabilità che un evento sia ostile; sia $d$ il tasso di rilevamento, la probabilità di un allarme su un evento ostile, e $f$ il tasso di falsi allarmi, la probabilità di un allarme su un evento normale.

**Proposizione 1.** La frazione degli allarmi che segnalano un evento ostile è
$$P = \frac{d\pi}{d\pi + f(1 - \pi)}.$$
Gli allarmi sono veri in maggioranza esattamente quando $f \le d\pi/(1 - \pi)$, e per ogni coppia fissata di $d$ e $f > 0$ la frazione tende a zero quando $\pi$ tende a zero.

*Dimostrazione.* Un allarme nasce da un evento ostile rilevato, con probabilità $d\pi$, o da un evento normale scambiato per ostile, con probabilità $f(1 - \pi)$; per la definizione di probabilità condizionata, la frazione degli allarmi della prima specie è il rapporto dell’enunciato, che è il teorema di Bayes. Il rapporto vale almeno un mezzo quando il numeratore è almeno uguale all’altro addendo del denominatore, cioè quando $d\pi \ge f(1 - \pi)$. Infine il numeratore tende a zero con $\pi$, mentre il denominatore tende a $f > 0$.

∎

La seconda parte dice dove sta il limite: il tasso di falsi allarmi deve stare sotto la frequenza di base, moltiplicata per il tasso di rilevamento. Migliorare il rilevamento sposta di poco la soglia, perché $d$ non supera $1$; ridurre i falsi allarmi la sposta di ordini di grandezza. Un secondo modo di leggere la proposizione parte da chi riceve gli allarmi. Se un operatore può esaminarne $A$ al giorno, e passano $E$ eventi al giorno, i falsi allarmi da soli impongono $f(1 - \pi)E \le A$, cioè un tasso di falsi allarmi dell’ordine di $A/E$: con un milione di eventi e venti allarmi esaminabili, $f$ deve restare intorno a $2 \cdot 10^{-5}$, qualunque cosa il rilevatore faccia con gli eventi ostili. Il rilevatore della lezione precedente, con quattro falsi allarmi ogni mille finestre, sta due ordini di grandezza sopra questa soglia, e non può segnalare ogni finestra anomala.

```esperimento nome=frequenza
La frazione degli allarmi che segnalano un evento ostile, al crescere dell’esponente k del tasso di falsi allarmi, che vale 10 alla −k, su un milione di eventi al giorno.
```

## I numeri di Axelsson {#axelsson}

Stefan Axelsson applicò il calcolo al rilevamento delle intrusioni nel 2000, partendo anch’egli da un esempio clinico: un esame corretto nel 99% dei casi, per una malattia che colpisce una persona su diecimila, dà un risultato positivo che corrisponde alla malattia soltanto in circa l’1% dei casi. Suppose un sistema che produce circa un milione di registrazioni di controllo al giorno, una o due intrusioni al giorno, che contò come due, e dieci registrazioni toccate da ciascuna intrusione: la frequenza di base è allora $\pi = 2 \cdot 10^{-5}$. Con un rilevatore perfetto sulle intrusioni e un falso allarme ogni centomila registrazioni normali, circa due allarmi su tre sono veri; con un tasso di rilevamento di $0{,}7$, circa il 58%. Ne concluse che il fattore che limita le prestazioni di un rilevatore è il tasso di falsi allarmi, che deve scendere all’ordine di uno ogni centomila eventi, un valore che forse non si può raggiungere; supponeva che l’operatore tollerasse una metà circa di allarmi falsi, e osservava che già a quel livello un operatore rischia di perdere fiducia nel sistema.

La frequenza di base dipende anche da ciò che si sceglie di chiamare evento. Lo stesso rilevatore, applicato alle sessioni invece che alle singole registrazioni, vede un evento ostile su un numero minore di eventi, e una frequenza di base più alta; il rilevatore di Forrest della lezione precedente contava le finestre anomale sull’intera traccia, e ragionava dunque per tracce. Il guadagno è reale, ma si paga con la perdita del dettaglio: un allarme sulla sessione non dice quale registrazione guardare.

## Domanda: Due rilevatori {#due}

Gli eventi ostili sono uno ogni centomila. Il rilevatore A riconosce il 99% degli eventi ostili e dà un falso allarme ogni mille eventi normali; il rilevatore B ne riconosce soltanto il 60%, con un falso allarme ogni milione. Quale dei due conviene a chi deve esaminare gli allarmi?

```risposta
**Il rilevatore A.** Con la Proposizione 1, la frazione di allarmi veri è $0{,}99 \cdot 10^{-5} / (0{,}99 \cdot 10^{-5} + 10^{-3}(1 - 10^{-5})) \approx 0{,}0098$: su un milione di eventi suonano circa 10 allarmi veri e circa mille falsi.

**Il rilevatore B.** La frazione è $0{,}6 \cdot 10^{-5} / (0{,}6 \cdot 10^{-5} + 10^{-6}(1 - 10^{-5})) \approx 0{,}857$: su un milione di eventi suonano circa 6 allarmi veri e uno falso.

**La scelta.** B perde quattro eventi ostili su dieci, ma i suoi allarmi sono veri sei volte su sette; quelli di A sono veri meno di una volta su cento, e un operatore che ne riceve mille al giorno smette di leggerli, perdendo anche i dieci veri. Il confronto dipende dal costo dei due errori, che è l’argomento della lezione seguente.
```

## Problema: Il registro di Axelsson {#registro}

Con i numeri di Axelsson, un milione di registrazioni al giorno e una frequenza di base di $2 \cdot 10^{-5}$, il lettore calcoli la frazione di allarmi veri con un tasso di falsi allarmi di $10^{-5}$ e un tasso di rilevamento di $1$ e di $0{,}7$, e il numero medio di falsi allarmi al giorno. Quale tasso di falsi allarmi serve, con un rilevamento di $0{,}7$, perché il 90% degli allarmi sia vero?

```svolgimento
**Le due frazioni.** Con $d = 1$ la frazione è $2 \cdot 10^{-5} / (2 \cdot 10^{-5} + 10^{-5} \cdot 0{,}99998) \approx 0{,}667$; con $d = 0{,}7$ è $1{,}4 \cdot 10^{-5} / (1{,}4 \cdot 10^{-5} + 10^{-5} \cdot 0{,}99998) \approx 0{,}583$, i due terzi e il 58% di Axelsson.

**I falsi allarmi.** Le registrazioni normali sono $999\,980$ al giorno, e producono in media circa $10$ falsi allarmi, contro $20$ o $14$ allarmi veri.

**Il 90%.** Dalla Proposizione 1, $P \ge 0{,}9$ quando $f \le d\pi(1 - P)/(P(1 - \pi)) = 0{,}7 \cdot 2 \cdot 10^{-5} \cdot 0{,}1 / (0{,}9 \cdot 0{,}99998) \approx 1{,}56 \cdot 10^{-6}$: circa un falso allarme ogni 640 000 registrazioni normali, cioè un falso allarme e mezzo al giorno contro 14 allarmi veri.
```
