---
titolo: Contaminated data and validation
obiettivo: Recognize the errors of method that make optimistic the evaluation of a detector learned from data, prove why an evaluation that mixes past and future overrates a detector in a changing world, and describe the adversary who contaminates the data from which the detector learns.
simbolo: flusso
fonti: D. Arp, E. Quiring, F. Pendlebury, A. Warnecke, F. Pierazzi, C. Wressnegger, L. Cavallaro, K. Rieck, Dos and Don’ts of Machine Learning in Computer Security, USENIX Security, 2022 | F. Pendlebury, F. Pierazzi, R. Jordaney, J. Kinder, L. Cavallaro, TESSERACT: Eliminating Experimental Bias in Malware Classification across Space and Time, USENIX Security, 2019 | B. Nelson, M. Barreno, F. J. Chi, A. D. Joseph, B. I. P. Rubinstein, U. Saini, C. Sutton, J. D. Tygar, K. Xia, Exploiting Machine Learning to Subvert Your Spam Filter, USENIX LEET, 2008
---
A coach evaluates a new method for predicting the results of matches. He tests it on all the matches of the past season, shuffled at random, and finds it right nine times out of ten. Let the reader look for the error before going on. The method was able to learn from the May matches the form the teams would have in April: the shuffled test let it know the future of what it had to predict. Put to work in the following season, the method meets teams that have changed in the meantime. This lesson measures how much an error of this kind inflates the evaluation of a detector.

A detector learned from data inherits the defects of the data, and an evaluation that does not consider them promises what the detector will not keep. In 2022 Daniel Arp and his colleagues listed ten errors of method in the use of machine learning for security, from the sample that does not represent the real world to the information of the future that seeps into training, from the base-rate fallacy to the evaluation carried out only in the laboratory. They then examined thirty papers published in ten years at the four major conferences of the discipline: sampling bias was fully present in 60% of the cases, the use in training of information that in practice would not be available in 57%, the evaluation only in the laboratory in 47%, and every paper contained at least three of these errors.

## Time in the data {#tempo}

Feargus Pendlebury, Fabio Pierazzi, Roberto Jordaney, Johannes Kinder and Lorenzo Cavallaro asked themselves in 2019 whether the recognition of hostile programs for Android was a solved problem, as published scores up to $0.99$ suggested. They found two biases. The **spatial** one is born of an unrealistic proportion of hostile programs in the test data, which outside the laboratory they estimated at around 10%. The **temporal** one is born of divisions between training and testing that ignore time, and leave the detector the knowledge of programs that came after those it must judge. They drew three constraints from this: every training object must strictly precede the test ones; in every test interval lawful and hostile programs must come from the same period; the proportion of hostile programs in the test must be realistic. On 129,728 applications collected from January 2014 to December 2016, the DREBIN detector had an F1 score of about $0.91$ with the usual cross-validation, and of $0.58$ as a mean over the twenty-four months following training; MaMaDroid fell from about $0.83$ to $0.32$.

The model of the lesson isolates the temporal bias. The score of a normal sample is normal with mean $0$, that of a hostile sample collected in month $s$ is normal with mean $\delta - v s$, because the authors of hostile programs learn to resemble lawful programs, and the threshold $\tau$ gives one false alarm every hundred normal samples. The evaluation **in time** measures the detection on the samples of month $t$, those the detector will meet; the **random** evaluation mixes the samples of the months from $0$ to $t$.

**Proposition 1.** The detection in month $s$ is $D(s) = 1 - \Phi(\tau - \delta + v s)$, and the random evaluation estimates on average $A(t) = \frac{1}{t+1} \sum_{s=0}^{t} D(s)$. If $v > 0$, for every $t \ge 1$ one has $A(t) > D(t)$: the random evaluation overrates the detector that will work in month $t$, and overrates it all the more the more the detection falls.

*Proof.* A hostile sample of month $s$ exceeds the threshold when its score, normal with mean $\delta - vs$, exceeds $\tau$, with probability $1 - \Phi(\tau - \delta + vs) = D(s)$. In the random evaluation the month of the sample is uniform between $0$ and $t$, and the probability of detection is the mean of the $D(s)$. If $v > 0$, $D$ decreases strictly, because $\Phi$ is increasing: every term of the mean with $s < t$ exceeds $D(t)$, and the mean exceeds it. The difference $A(t) - D(t)$ is the mean of the differences $D(s) - D(t)$, which grow the more $D$ falls between $s$ and $t$.

∎

```esperimento nome=validazione
The share of the hostile samples recognized, month after month, measured on the samples of the month or mixing all those collected up to that month.
```

Pendlebury and his colleagues also used the evaluation in time to compare the remedies for decay, such as active learning, which chooses which new samples to have labelled by an analyst to retrain the detector. In the model of the lesson no retraining gives back the lost separation, because the score is a single one; a real detector can learn new characteristics, and the evaluation in time is the only way to know whether it does so quickly enough.

## Contaminated data {#contaminati}

The training sample can also have a hostile author. Blaine Nelson and his colleagues showed in 2008 that the SpamBayes junk mail filter, which learns from the messages that the recipient receives, became unusable if an attacker controlled only 1% of the training messages, sending messages built with the words of lawful messages; with a targeted attack, a chosen message disappeared from the recipient’s inbox in 90% of the cases. Contamination strikes the profile of the first lesson of the module in the same way: if the intrusion happens while the profile is forming, its windows enter normal behaviour, and the detector learns to consider them its own. Against contamination one needs the provenance of the data, the examination of what each sample changes in the model, and an evaluation that reproduces the conditions in which the detector will work: time, the real proportion of the cases, the adversary who knows he is being observed.

## Question: The proportion in the test {#proporzione}

A detector recognizes 90% of hostile programs and mistakes for hostile 1% of lawful ones. The authors evaluate it on a test set with half hostile programs and report the F1 score, the harmonic mean of precision and detection. Let the reader explain what changes with 10% and with 1% of hostile programs.

```risposta
**Precision.** By the lesson on the base rate, the share of true alarms is $0.9\pi/(0.9\pi + 0.01(1 - \pi))$: about $0.989$ with half hostile programs, $0.909$ with 10%, $0.476$ with 1%.

**The F1 score.** With a detection of $0.9$ the score equals about $0.942$, $0.905$ and $0.623$: the same detector, with the same error rates, seems almost perfect or mediocre according to the proportion chosen for the test.

**The consequence.** This is the spatial bias of Pendlebury and his colleagues: the detection rate and the false alarm rate do not depend on the proportion, precision and the F1 score do, and must be measured with the proportion of the place where the detector will work.
```

## Problem: Seventeen months {#mesi}

In the model of the lesson $\delta = 4$, $v = 0.1$ and the threshold gives one false alarm every hundred normal samples, that is $\tau \approx 2.326$. Let the reader compute the detection in months $0$, $12$ and $24$, the estimate of the random evaluation over the months from $0$ to $24$, and the first month in which the detection falls below one half.

```svolgimento
**The three months.** $D(0) = 1 - \Phi(-1.674) \approx 0.953$, $D(12) = 1 - \Phi(-0.474) \approx 0.682$, $D(24) = 1 - \Phi(0.726) \approx 0.234$.

**The random evaluation.** The mean of the twenty-five values $D(0), \dots, D(24)$ is about $0.646$: almost three times the detection that the detector will have in month $24$.

**One half.** $D(s) < 0.5$ when $\tau - \delta + vs > 0$, that is $s > (4 - 2.326)/0.1 \approx 16.7$: from month $17$, where the detection is about $0.489$, against $0.529$ in month $16$.
```
