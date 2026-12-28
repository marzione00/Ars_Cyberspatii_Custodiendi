## The laboratory

The page is divided into three parts: the texts, the program, the steps with the views. A program has secret variables and public variables, and whoever observes reads the latter, before and after the run. The **Run** button runs the program from all the possible initial values and says, for every property declared, whether it is respected. The **Slow motion** and **Step** buttons show one step at a time: the run requested by the program with `run`, or the two that the comparison has found.

- **Properties**: the outcome of the comparison for each property, and the number of the runs examined.
- **Memory**: the value of every variable. Before the first step the initial values can be changed.
- **Rules**: for every assignment, from which variables it receives a value, on which conditions it depends, and whether the compiler accepts it.

In the drawing every line is a variable, and time goes from left to right; the lines of the secret variables have the colour of ice. The square is on the variable that receives a value, and the arrow comes from those that determine it: it is whole if they are read by the assignment, broken if they appear only in the conditions. The empty circle indicates a condition. In red is an assignment that brings a secret into a public variable. When there are two runs, the second lies under the first, and its variables have a prime.

## The lessons and the exercises

A lesson can be read beside the program or, with **Reading mode**, on the whole page. The check of an exercise accepts every program that has the same variables with the same levels, respects the properties and, from any initial value, ends with the same values as the solution. The programs stay in the page and are not sent to any server; to keep them or pass them on one can download the text or copy a link that contains it.

## The language

A program declares the variables, contains the statements and ends with the properties. Every assignment closes with a semicolon, and the two signs `//` introduce a comment. The braces join several statements in a choice or in a loop. There are at most five variables, and those that `run` does not name start from 0.

The numbers go from 0 to 7. After 7 one begins again from 0, so that `7 + 1` gives 0 and `0 - 1` gives 7. Since the values are finite in number, all the runs can be tried, and of a loop one can say with certainty whether it will end: it does not end when it finds the memory of an earlier moment again. For programs that compute with numbers without limit neither of the two things is possible in general.
