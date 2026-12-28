## The laboratory

The page is divided into three parts: the texts, the program, the messages with the views. The button **Run** looks for an attack against every property declared in the program, and for those that have one it lets you follow it. The buttons **Slow motion** and **Step** show an execution one message at a time: the one intended by the protocol or the chosen attack. The tabs show the same moment from different points of view.

- **Properties**: the outcome of the search for each property, and the number of states examined.
- **Knowledge**: the values that every participant and the adversary know, and the messages that they keep without being able to open them.
- **Deductions**: how the adversary has obtained the message it sends, or what it has derived from the one it has heard.
- **Beliefs**: to whom every participant believes it is talking, and to whom it is talking.

In the drawing every line is a participant and time goes from left to right. Pressing an arrow leads directly to the corresponding message. In red is the adversary, which is not declared in the program: it is always called E, controls the network and has a pair of keys of its own.

## The lessons and the exercises

A lesson can be read beside the program or, with the **Reading mode**, on the whole page. Every example has the buttons that open it in the laboratory, and can be freely changed, since the text of the lesson keeps the original.

The check of an exercise accepts every protocol that keeps the participants and the required properties, respects the constraints of the text and withstands the search. The programs remain in the page and are not sent to any server; to keep or pass them on you can download the text or copy a link that contains it.

## The language

A program declares the participants and the fresh values, lists the messages in the intended order and ends with the properties. Every instruction closes with a semicolon, and the two signs `//` introduce a comment. A participant can send only what it knows: the names, the public keys, its own keys, the values it generates and those it has been able to read.
