import type { ItemEnglish } from "../../english";

/** Form 3: the teacher's English, keyed by question id. Update it when the Malay changes. */
export const english: Record<string, ItemEnglish> = {
  "f3-1.1-b01": {
    prompt: "Door 1: Arrange the five phases of program development together with their main results in the correct order.",
    steps: { s1: "Problem Analysis: identify the small problems, the target users and the IPO", s2: "Program Design: build the pseudocode, flowchart and user interface", s3: "Coding: translate the algorithm into Python instruction code", s4: "Testing & Debugging: test sample data and fix syntax, run-time and logic errors", s5: "Documentation: prepare internal comments, library documentation and a user guide" },
    explanation: "The five phases of program development are carried out in sequence from Problem Analysis to Documentation.",
  },
  "f3-1.1-b02": {
    prompt: "Door 2: Separate the following examples of mistakes into the correct type of error according to Table 1.2 and Table 1.3 in the textbook.",
    buckets: { sintaks: "Syntax Error", larian: "Run-time Error", logik: "Logic Error" },
    cards: { c1: "Leaving out the bracket `)` so that `invalid syntax` is displayed", c2: "Writing a comment without the `#` symbol at the start of the line", c3: "Joining a string with a float using `+` (`TypeError`)", c4: "Performing a division by zero while the program is running", c5: "Writing `perimeter = panjang + lebar * 2` without brackets", c6: "The program runs smoothly but displays a wrong output value" },
    explanation: "A syntax error breaks the grammar of the language, a run-time error stops the execution suddenly, and a logic error produces an inaccurate answer without an error message.",
  },
  "f3-1.1-b03": {
    prompt: "Door 3: Click the line that triggers a **run-time error** when the user enters the radius `7`.",
    explanation: "`\"Luas bulatan ialah \" + luas` joins a `str` with a `float` and so produces a `TypeError`. Use a comma `,` inside `print()`.",
  },
  "f3-1.1-b04": {
    prompt: "Door 4: This program is meant to calculate the average of two test marks, but when `m1 = 80` and `m2 = 60` are entered, it displays `110.0` (**logic error**). Click the wrong line.",
    explanation: "Without the brackets `(m1 + m2) / 2`, the operation `m2 / 2` is done first (`80 + 30 = 110.0`).",
  },
  "f3-1.1-b05": {
    prompt: "Door 5: In which phase does the programmer write pseudocode, draw flowcharts and design the user interface? (Type the name of the phase)",
    accept: ["Program Design", "Program Design Phase", "Design", "Design phase"],
    explanation: "Pseudocode, flowcharts and the user interface design are produced during the Program Design Phase.",
  },
  "f3-1.1-b06": {
    prompt: "Door 6: Given `panjang = 4.0` and `lebar = 2.5`. What is the value of `perimeter` for the statement `perimeter = (panjang + lebar) * 2`?",
    explanation: "`(4.0 + 2.5) * 2 = 6.5 * 2 = 13.0`.",
  },
  "f3-1.1-b07": {
    prompt: "Door 7: What symbol is typed at the start of a line to write a single-line comment in Python?",
    explanation: "The hash symbol (`#`) marks a single one-line comment in the Python programming language.",
  },
  "f3-1.1-b08": {
    prompt: "Door 8: Choose ALL the statements that are TRUE about the Documentation Phase.",
    options: { a: "Internal documentation helps new programmers understand and maintain the program", b: "External documentation is divided into the Library Documentation and the User Guide", c: "Comments in the source code increase the speed at which the CPU chip processes calculations", d: "The User Guide explains how to install and run the program to end users" },
    explanation: "Comments are ignored by the Python interpreter, so they do not speed up the CPU. The other statements are accurate: internal documentation helps new programmers understand and maintain the program, external documentation is divided into the Library Documentation and the User Guide, and the User Guide explains how to install and run the program to end users.",
  },
  "f3-1.1-b09": {
    prompt: "Door 9: During the Problem Analysis Phase, a programmer breaks down the problem of building a school cooperative system into a purchase module, a stock module and a receipt module. What technique is used?",
    options: { a: "Decomposition technique", b: "Generalisation technique", c: "Abstraction technique", d: "Pattern recognition technique" },
    explanation: "Breaking a big problem down into smaller module parts is the decomposition technique.",
  },
  "f3-1.1-b10": {
    prompt: "Door 10: In reporting the use of computational thinking techniques, why is an organised format that follows the phases very important?",
    options: { a: "So that the role of each technique in each phase is clear", b: "So that the programmer does not need to write any Python code", c: "So that all run-time errors disappear by themselves", d: "So that end users are forced to read the source code" },
    explanation: "Systematic reporting shows clearly how decomposition, pattern recognition, abstraction and generalisation contribute to solving the problem.",
  },
  "f3-1.1-b11": {
    prompt: "Door 11: Based on the electricity bill tariff in Activity 1.1 (`1–200 kWj` = RM0.218/unit, `> 200 kWj` = RM0.492/unit), how much is the total bill for the use of **150 kWh**?",
    explanation: "Since `150 <= 200`, the whole 150 kWh is calculated at the rate of RM0.218: `150 × 0.218 = RM32.70`.",
  },
  "f3-1.1.1-i-q01": {
    prompt: "Referring to the problem of building a program to calculate the area and perimeter of a rectangular football field (page 3 of the textbook), separate the following items into Input, Process and Output.",
    buckets: { pr: "Process" },
    cards: { c1: "Measurement of the length of the football field", c2: "Measurement of the width of the football field", c3: "Calculate area = length × width", c4: "Calculate perimeter = (length + width) × 2", c5: "The resulting value of the area of the football field", c6: "The resulting value of the perimeter of the football field" },
    explanation: "In the problem analysis phase, the length and width are the user's input data, the formula calculations are the process, while the area and perimeter are the output.",
  },
  "f3-1.1.1-i-q02": {
    prompt: "Separate the following activities according to whether they are done in the Problem Analysis Phase or NOT in the Problem Analysis Phase.",
    buckets: { ya: "Problem Analysis Phase", bukan: "Other Phases" },
    cards: { c1: "Identifying the problem, the system requirements and the target users", c2: "Identifying the input, process and output of the program", c3: "Interviewing, conducting questionnaires and observing customer needs", c4: "Drawing a flowchart and writing pseudocode", c5: "Typing Python instruction code in the IDLE software", c6: "Preparing an end user guide for installation" },
    explanation: "The problem analysis phase focuses on identifying the problem, the system requirements, the target users and the IPO, as well as interviews/questionnaires, before design and coding.",
  },
  "f3-1.1.1-i-q03": {
    prompt: "Use the decomposition technique to separate the problem of building a program for cylindrical water tank calculations (Activity 1.3) into the Big Problem and the Small Parts.",
    buckets: { besar: "Big Problem", kecil: "Small Parts (Small Problems)" },
    cards: { c1: "Building a program to calculate the total surface area and volume of a cylindrical tank", c2: "Calculate the total surface area of the cylindrical water tank", c3: "Calculate the volume of the cylindrical water tank", c4: "Identify the measurements of the cylinder's radius and height that are needed" },
    explanation: "The decomposition technique breaks the big problem of the cylindrical water tank into small problems that are easier to manage.",
  },
  "f3-1.1.1-i-q04": {
    prompt: "For a program that calculates the price after discount and service tax in a restaurant, separate the following elements according to the IPO categories.",
    buckets: { pr: "Process" },
    cards: { c1: "Original price of the food and the discount percentage", c2: "Subtract the discount value from the original price", c3: "Add the 6% service tax value", c4: "Net total payment on the customer's receipt" },
    explanation: "The original price and the discount percentage are received as input, the operations of subtracting the discount and adding the tax are the process, and the net total is the output.",
  },
  "f3-1.1.1-i-q05": {
    prompt: "Separate the methods of collecting information on customer needs in the problem analysis phase from the artefacts of the design phase.",
    buckets: { analisis: "Problem Analysis Phase Methods", rekabentuk: "Design Phase Artefacts" },
    cards: { c1: "Interviewing the system's prospective users", c2: "Distributing customer questionnaire forms", c3: "Making observations at the user's workplace", c4: "Sketching the user interface (GUI) design", c5: "Producing the solution flowchart" },
    explanation: "Interviews, questionnaires and observations are carried out in the problem analysis phase, while the GUI sketch and flowchart are produced in the program design phase.",
  },
  "f3-1.1.1-i-q06": {
    prompt: "How many main phases are there in the program development life cycle according to Figure 1.1 in the textbook?",
    options: { a: "3 phases", b: "4 phases", c: "5 phases", d: "6 phases" },
    explanation: "Program development consists of five phases: Problem Analysis, Program Design, Coding, Testing and Debugging, and Documentation.",
  },
  "f3-1.1.1-i-q07": {
    prompt: "Referring to Figure 1.3 in the textbook, which computational thinking technique is mainly used during the **Problem Analysis Phase** to break a big problem into small parts?",
    options: { a: "Decomposition technique", b: "Generalisation technique", c: "Abstraction technique", d: "Pattern recognition technique" },
    explanation: "In the problem analysis phase, the decomposition technique is used to break the big problem (calculate the area and perimeter) into small parts.",
  },
  "f3-1.1.1-i-q08": {
    prompt: "Who was the figure who in 1843 explained how to write a program for the *Analytical Engine* and so came to be called the first computer programmer?",
    explanation: "Augusta Ada Lovelace translated and published an article about the Analytical Engine in 1843 and is called the first computer programmer.",
  },
  "f3-1.1.1-i-q09": {
    prompt: "Why does a programmer carry out interviews, questionnaires and observations in the Problem Analysis Phase?",
    options: { a: "To find out the customer's real needs and the target users", b: "To check for syntax errors in the Python software", c: "To print the library documentation for new programmers", d: "To convert source code to machine language" },
    explanation: "Interviews, questionnaires and observations help the developer understand what the customer wants so that the program built meets the needs of the target users.",
  },
  "f3-1.1.1-i-q10": {
    prompt: "The teacher asks students to build a program to calculate the Body Mass Index (BMI) of the students of class 3 Bestari. What are the two important inputs that need to be identified during the problem analysis phase?",
    options: { a: "The students' body weight (kg) and height (m)", b: "Shoe colour and school bag brand", c: "The class teacher's name and the number of classroom windows", d: "The version of the word processing software" },
    explanation: "For the BMI calculation, the inputs needed are the students' body weight (kg) and height measurement (m).",
  },
  "f3-1.1.1-ii-q01": {
    prompt: "Rearrange the lines of pseudocode for calculating the area and perimeter of a rectangular football field (Figure 1.5 in the textbook).",
    steps: { s1: "Start", s2: "Enter length, width", s3: "Calculate football field area = length × width", s4: "Calculate football field perimeter = (length + width) × 2", s5: "Display football field area, football field perimeter", s6: "End" },
    explanation: "The pseudocode begins with Start, followed by the input of length and width, the calculation of area and perimeter (in any order because both depend only on the input), the display of both results, and finishes with End.",
  },
  "f3-1.1.1-ii-q02": {
    prompt: "Arrange the order in which computational thinking techniques are used in the Program Design Phase, as presented on pages 4–5 of the textbook.",
    steps: { s1: "Pattern recognition: identify the similarity in the input variables (length and width) of both small problems", s2: "Abstraction: from the pattern recognised, keep only the important aspects, that is the variables and the formulas for area and perimeter", s3: "Generalisation: combine those important aspects into a complete algorithm in the form of pseudocode and a flowchart" },
    explanation: "After the problem has been decomposed in the analysis phase, the design phase first recognises the pattern in the variables. Abstraction then filters the important aspects from that pattern, and generalisation combines those important aspects into an algorithm (pseudocode and flowchart).",
  },
  "f3-1.1.1-ii-q03": {
    prompt: "Arrange the pseudocode steps for calculating a monthly electricity bill payment based on the rates of RM0.218 (1–200 kWh) and RM0.492 (> 200 kWh) as in Activity 1.1.",
    steps: { s1: "Start and enter the total units of electricity used (kWh)", s2: "If unit <= 200, calculate payment = unit × 0.218", s3: "If not, calculate payment = (200 × 0.218) + ((unit - 200) × 0.492)", s4: "Display the total electricity bill payment and End" },
    explanation: "The units used are received first, checked to see whether they do not exceed 200 kWh or exceed 200 kWh in order to calculate the tiered tariff, then the total payment is displayed.",
  },
  "f3-1.1.1-ii-q04": {
    prompt: "Arrange the flowchart symbol shapes from top to bottom for the algorithm that calculates the area and perimeter of a football field (Figure 1.6 in the textbook).",
    steps: { s1: "Capsule/terminal symbol: Start", s2: "Parallelogram symbol: Enter length, width", s3: "Rectangle symbol: Calculate the area and calculate the perimeter", s4: "Parallelogram symbol: Display football field area, football field perimeter", s5: "Capsule/terminal symbol: End" },
    explanation: "The terminal uses a capsule shape, input and output use a parallelogram, while the calculation process uses a rectangle.",
  },
  "f3-1.1.1-ii-q05": {
    prompt: "Arrange the pseudocode steps for calculating the volume of a cylindrical water tank (V = π × j² × t).",
    steps: { s1: "Start and set the constant value pi = 3.142", s2: "Enter the measurements of the tank's radius (j) and height (t)", s3: "Calculate isipadu = pi × j × j × t", s4: "Display the tank's isipadu and End" },
    explanation: "The constant pi and the input measurements of radius and height must be obtained before the cylinder volume formula is calculated and displayed.",
  },
  "f3-1.1.1-ii-q06": {
    prompt: "What are the three main tasks of a programmer during the **Program Design Phase**?",
    options: { a: "Writing pseudocode, drawing flowcharts and designing the user interface", b: "Interviewing customers, typing Python code and printing the user guide", c: "Installing the IDLE software, testing for run-time errors and fixing syntax", d: "Selling software, training end users and encrypting databases" },
    explanation: "Referring to page 4 of the textbook, in the program design phase, the programmer writes pseudocode, draws flowcharts and designs the user interface.",
  },
  "f3-1.1.1-ii-q07": {
    prompt: "During the design phase for the football field area and perimeter problem, what **pattern of similarity** is recognised through the pattern recognition technique (Figure 1.4)?",
    options: { a: "Both calculations need the same input, that is length and width", b: "Both calculations use the same multiply by two formula", c: "Both the area and the perimeter always produce the same output value", d: "Neither of them needs any user input" },
    explanation: "Although the formulas for area and perimeter are different, both small problems use the same pair of input variables, that is length and width.",
  },
  "f3-1.1.1-ii-q08": {
    prompt: "How is the **abstraction technique** applied in the design phase of the program that calculates the area and perimeter of a football field?",
    options: { a: "Keeping the length, width and formulas, and ignoring the type of grass", b: "Breaking the big problem into small problems, that is area and perimeter", c: "Identifying that area and perimeter share the inputs length and width", d: "Writing a `#` comment on every line of instruction code" },
    explanation: "Abstraction filters out irrelevant features (such as the type of grass on the field) and focuses only on the important aspects, that is the variables length and width and the mathematical formulas. Breaking down the problem is decomposition, while identifying shared input is pattern recognition.",
  },
  "f3-1.1.1-ii-q09": {
    prompt: "The production of complete pseudocode and flowcharts in the Program Design Phase is the result of which computational thinking technique?",
    options: { a: "Generalisation technique", b: "Decomposition technique", c: "Encryption technique", d: "Debugging technique" },
    explanation: "Referring to page 5 of the textbook, the generalisation technique produces a solution model in the form of an algorithm (pseudocode and flowchart).",
  },
  "f3-1.1.1-ii-q10": {
    prompt: "Why is the use of the correct standard symbols strongly emphasised when drawing a flowchart?",
    options: { a: "Because each symbol shape represents a particular type of action", b: "Because the Python interpreter scans the flowchart drawing directly", c: "So that the file size of the library documentation becomes smaller", d: "To avoid the need to write any instruction code" },
    explanation: "Each geometric symbol in a flowchart has a specific universal meaning (terminal, input/output, process or condition) so that the logic flow is understood accurately before coding.",
  },
  "f3-1.1.1-iii-q01": {
    prompt: "Referring to Figure 1.8 in the textbook, complete the data type function so that a decimal measurement of the length of the football field can be received from the user:\n\n`panjang = ____(input(\"Masukkan panjang: \"))`",
    explanation: "All the variables for the football field measurements are declared using the `float` data type so that they can accept decimal values.",
  },
  "f3-1.1.1-iii-q02": {
    prompt: "Complete the multiplication operator in the following Python process code:\n\n`luas = panjang ____ lebar`",
    explanation: "In the Python programming language, multiplication uses the asterisk symbol (`*`).",
  },
  "f3-1.1.1-iii-q03": {
    prompt: "If the user enters `panjang = 2` and `lebar = 3` in the code in Figure 1.8:\n\n```python\npanjang = float(input())\nlebar = float(input())\nperimeter = (panjang + lebar) * 2\nprint(perimeter)\n```\nWhat value of `perimeter` is displayed (including the decimal point)?",
    explanation: "Since `panjang` and `lebar` are of type `float` (`2.0` and `3.0`), `(2.0 + 3.0) * 2` produces `10.0`.",
  },
  "f3-1.1.1-iii-q04": {
    prompt: "Complete the separator symbol between the string text and the variable `luas` of type `float` in the `print()` function so that there is no `TypeError`:\n\n`print(\"Luas padang bola ialah\"____ luas)`",
    explanation: "Referring to Table 1.4 in the textbook, the comma symbol (`,`) separates text of type `string` from a variable of type `float` in `print()`.",
  },
  "f3-1.1.1-iii-q05": {
    prompt: "In the Coding Phase, besides the IDLE Python software, page 6 of the textbook names one more programming software for Python, that is `____`.",
    explanation: "Page 6 of the textbook states examples of Python programming software such as Pyscripter and IDLE.",
  },
  "f3-1.1.1-iii-q06": {
    prompt: "Who was the first figure to introduce the concept of **computational thinking** for learning, according to the facts on page 6 of the textbook?",
    explanation: "Seymour Papert was the first individual to introduce the term and concept of computational thinking for learning.",
  },
  "f3-1.1.1-iii-q07": {
    prompt: "Referring to Figure 1.7 in the textbook, when the **decomposition technique** is used during the Coding Phase, the writing of instruction code is broken down into four small parts, that is:",
    options: { a: "Declaration of variables, input, process and output", b: "Interview, questionnaire, observation, and presentation", c: "Syntax error, run-time error, logic error, and checklist", d: "Library documentation, user guide, table, and form" },
    explanation: "Figure 1.7 breaks down the writing of instruction code into four small parts: declaration of variables/constants, input code, process code and output code.",
  },
  "f3-1.1.1-iii-q08": {
    prompt: "What is the main task of a programmer in the **Coding Phase**?",
    options: { a: "Coding the program based on the pseudocode and flowchart", b: "Determining the target users through field observation", c: "Drawing a flowchart before understanding the problem statement", d: "Preparing the installation manual for end users only" },
    explanation: "In the coding phase, the programmer chooses a programming language/software (such as Python IDLE) and translates the pseudocode and flowchart into instruction code.",
  },
  "f3-1.1.1-iii-q09": {
    prompt: "Referring to the Coding Phase report (page 20 of the textbook), what pattern of similarity is identified in all the variables (`panjang`, `lebar`, `luas`, `perimeter`)?",
    options: { a: "All the variables use the `float` data type", b: "All the variables are of the `boolean` data type", c: "All the variables store character text only", d: "All the variables are constants that do not change" },
    explanation: "The pattern recognised in the coding phase is the use of the `float` data type (decimal numeric values) across the measurement and calculated result variables.",
  },
  "f3-1.1.1-iii-q10": {
    prompt: "Arrange the lines of Python code for calculating the area and perimeter of a football field in the order Input → Process → Output (Figure 1.8).",
    explanation: "The instruction code is divided into the input part (`panjang`, `lebar`), the process part (`luas`, `perimeter`) and the output part (`print`). Within the input part and within the process part, the two lines can be swapped.",
  },
  "f3-1.1.1-iii-q11": {
    prompt: "Arrange the lines of Python code to calculate the total surface area of a closed cylinder (L = 2πj² + 2πjt) according to the coding phase.",
    explanation: "The constant `pi` and the inputs `j` and `t` must be available (in any order, although the constant is usually declared first) before the surface area formula is calculated, and the output is printed last of all.",
  },
  "f3-1.1.1-iv-q01": {
    prompt: "Referring to Figure 1.10 in the textbook, click the line of code that contains a **syntax error** because one closing bracket `)` is missing.",
    lines: { "0": "# Input the measurements of the football field" },
    explanation: "Line 2 opens two brackets, `float(input(`, but has only one closing bracket `)` at the end of the line.",
  },
  "f3-1.1.1-iv-q02": {
    prompt: "Referring to Figure 1.11 and Table 1.4 in the textbook, click the line that triggers the **run-time error** `TypeError: must be str, not float`.",
    explanation: "The `+` operator cannot join a `string` with a `float` (`luas`). The `+` symbol needs to be replaced with a comma `,`.",
  },
  "f3-1.1.1-iv-q03": {
    prompt: "Referring to Figure 1.12 and Table 1.5 in the textbook (when `panjang = 2` and `lebar = 3`, the perimeter is displayed as `8.0` instead of `10.0`), click the line that contains the **logic error**.",
    explanation: "Without the brackets `(panjang + lebar) * 2`, Python multiplies `lebar * 2` first according to the BODMAS/PEMDAS order (`2 + 6 = 8`).",
  },
  "f3-1.1.1-iv-q04": {
    prompt: "Referring to Table 1.3 in the textbook, click the comment line that triggers a **syntax error** because there is no hash symbol (`#`).",
    lines: { "0": "Program to calculate the area and perimeter of a football field" },
    explanation: "The first line is written as an ordinary sentence without a `#` sign in front of it, causing the Python interpreter to display `SyntaxError: invalid syntax`.",
  },
  "f3-1.1.1-iv-q05": {
    prompt: "Referring to Table 1.3 in the textbook, click the line that triggers a **run-time error** (`NameError`) because it uses a variable that does not exist.",
    explanation: "The variable declared in the input is `lebar`, not `tinggi`. Referring to `tinggi`, which does not exist yet, causes a run-time error.",
  },
  "f3-1.1.1-iv-q06": {
    prompt: "Click the line that contains a **syntax error** because the closing quotation mark (`\"`) before the bracket has been left out.",
    lines: { "0": "# Input the measurements" },
    explanation: "Line 2 does not close the prompt string with a double quotation mark `\"` before the closing brackets (Table 1.3 in the textbook).",
  },
  "f3-1.1.1-iv-q07": {
    prompt: "Click the line that contains a **logic error** because it uses the multiplication operator `*` inside the brackets of the perimeter calculation.",
    explanation: "Referring to Table 1.3 in the textbook, `perimeter = (panjang * lebar) * 2` wrongly uses the `*` operator, whereas the perimeter formula is `(panjang + lebar) * 2`.",
  },
  "f3-1.1.1-iv-q08": {
    prompt: "Referring to Table 1.2 in the textbook, how does the **pattern recognition technique** help a programmer tell apart the types of errors during testing?",
    options: { a: "Each type of error has a different message or output pattern", b: "All three errors display a similar `SyntaxError` message", c: "A logic error always stops the computer at the first line", d: "A run-time error never displays any `Traceback` message" },
    explanation: "Table 1.2 describes the unique pattern of each error: `invalid syntax` for a syntax error, the line reference `Traceback ... line X` for a run-time error, and wrong output without an error message for a logic error.",
  },
  "f3-1.1.1-iv-q09": {
    prompt: "In the Testing and Debugging Phase (page 12 of the textbook), the production of a **checklist** for manual testing and testing during execution is the result of the:",
    options: { a: "Generalisation technique", b: "Decomposition technique", c: "Encryption technique", d: "Transposition technique" },
    explanation: "Building a step by step checklist model that can be reused to test other programs is an application of the generalisation technique.",
  },
  "f3-1.1.1-iv-q10": {
    prompt: "Besides the four computational thinking techniques learned in Form 1, what are the **two other techniques** stated on page 7 of the textbook?",
    options: { a: "Logical reasoning and evaluation", b: "Encryption and decryption", c: "Bubble sort and bucket sort", d: "Databases and SQL queries" },
    explanation: "The facts on page 7 state two additional computational thinking techniques, that is logical reasoning and evaluation.",
  },
  "f3-1.1.1-iv-q11": {
    prompt: "Who is the creator of the Python programming language, as stated on page 8 of the textbook?",
    explanation: "Guido van Rossum is the creator of the Python programming language.",
  },
  "f3-1.1.1-v-q01": {
    prompt: "Match each type of documentation in the Documentation Phase (Table 1.6 in the textbook) with its purpose, target or description.",
    pairs: { p1: { left: "Internal Documentation", right: "A reference for new programmers in the organisation to understand the code and make maintenance easier" }, p2: { left: "Library Documentation", right: "Gives information on the software, hardware, algorithm and instruction code of the program" }, p3: { left: "User Guide", right: "Gives the steps for downloading, installing and running the program to end users" }, p4: { left: "External Documentation", right: "Documentation outside the source code, which is divided into library documentation and the user guide" } },
    explanation: "Internal documentation (comments in the code) is a reference for new programmers and makes maintenance easier. External documentation is divided into Library Documentation, which gives information on the software, hardware, algorithm and instruction code, and the User Guide, which gives end users the steps for downloading, installing and running the program.",
  },
  "f3-1.1.1-v-q02": {
    prompt: "Match each of the following items of information with the most accurate document according to Figure 1.18 and Figure 1.19 in the textbook.",
    pairs: { p1: { left: "System requirements, pseudocode, flowchart and program source code", right: "Library Documentation" }, p2: { left: "The steps to download and click Install Now on python-3.6.5.exe", right: "User Guide" }, p3: { left: "The line `# Proses mengira luas` in a `.py` file", right: "Internal Documentation" } },
    explanation: "Figure 1.18 shows that the Library Documentation contains the system requirements, pseudocode, flowchart and instruction code. Figure 1.19 shows the steps for downloading and installing in the User Guide. The `#` comment line in a `.py` file is internal documentation.",
  },
  "f3-1.1.1-v-q03": {
    prompt: "Match each computational thinking technique with its use during the Documentation Phase (pages 13–14 & 22 of the textbook).",
    pairs: { p1: { left: "Decomposition Technique", right: "Breaking down the preparation of documentation into internal documentation and external documentation" }, p2: { left: "Pattern Recognition Technique", right: "Identifying the different information needs according to the target: programmers vs end users" }, p3: { left: "Abstraction Technique", right: "Determining the important details such as code comments, date, software requirements and method of use" }, p4: { left: "Generalisation Technique", right: "Producing the actual library documentation and user guide as a template for future reference" } },
    explanation: "All four computational thinking techniques are applied systematically to produce complete internal and external documentation.",
  },
  "f3-1.1.1-v-q04": {
    prompt: "Match the following Python IDLE syntax and keyboard shortcuts with their functions (pages 14 & 17 of the textbook).",
    pairs: { p1: { left: "# Single-line comment", right: "Writing a single one-line comment in Python" }, p2: { left: "\"\"\"Comment of several lines\"\"\"", right: "Writing a multi-line comment in Python" }, p3: { left: "Ctrl + N in the IDLE Shell", right: "Opening a new program file window (New File)" }, p4: { left: "Ctrl + S in IDLE", right: "Saving an instruction code file (Save)" } },
    explanation: "The `#` symbol is used for a single-line comment while three quotation marks `\"\"\"...\"\"\"` are used for a multi-line comment.",
  },
  "f3-1.1.1-v-q05": {
    prompt: "Match each user question with the type of documentation that answers it.",
    pairs: { p1: { left: "\"How do I install this application on Windows?\"", right: "User Guide" }, p2: { left: "\"What is the original flowchart algorithm for this calculation module?\"", right: "Library Documentation" }, p3: { left: "\"What is the purpose of the variable on line 18 of this source code?\"", right: "Internal Documentation (Code Comments)" } },
    explanation: "End users refer to the User Guide for installation, while code maintainers refer to the Library Documentation and the internal documentation comments.",
  },
  "f3-1.1.1-v-q06": {
    prompt: "External documentation is divided into two types of documents, that is:",
    options: { a: "Library documentation and user guide", b: "Pseudocode and flowchart", c: "Syntax error and logic error", d: "Questionnaire form and interview transcript" },
    explanation: "Referring to Figure 1.16 in the textbook, external documentation is broken down into library documentation and the user guide.",
  },
  "f3-1.1.1-v-q07": {
    prompt: "What is the main importance of preparing **internal documentation** (such as writing comments in the instruction code)?",
    options: { a: "It helps new programmers understand and maintain the code", b: "It speeds up mathematical calculation time by the computer's processor", c: "It prevents end users from entering negative numbers", d: "It replaces the need to test the program" },
    explanation: "Comments and internal documentation allow the original programmer or a new programmer to understand the function of each part of the code when changes need to be made.",
  },
  "f3-1.1.1-v-q08": {
    prompt: "How do you write a comment that involves **more than one line** in the Python programming language (page 14 of the textbook)?",
    options: { a: "Enclose the comment text with `\"\"\" ... \"\"\"`", b: "Enclose the comment text with the symbols `<!-- ... -->`", c: "Enclose the comment text with the symbols `// ... //`", d: "Place a colon `:` at the start of the line" },
    explanation: "In Python, a single-line comment uses `#`, while a multi-line comment is enclosed with three double quotation marks `\"\"\" ... \"\"\"`.",
  },
  "f3-1.1.1-v-q09": {
    prompt: "Who are the main target readers of the **User Guide**?",
    options: { a: "The end users of the program", b: "The machine language translator inside the CPU chip", c: "Network system hackers", d: "Electrical hardware auditors only" },
    explanation: "Table 1.6 states that external documentation (particularly the user guide) is prepared for the end users who will install and use the program.",
  },
  "f3-1.1.1-v-q10": {
    prompt: "Which of the following information is contained in the **Library Documentation** but is usually NOT needed by ordinary users in the User Guide?",
    options: { a: "Pseudocode, flowchart and source code", b: "The name and purpose of the program developed", c: "Operating system requirements", d: "The steps for installing and launching the software" },
    explanation: "Referring to page 22 of the textbook, the algorithm (pseudocode and flowchart) and the source code are included in the Library Documentation for technical reference and maintenance.",
  },
  "f3-1.1.2-q01": {
    prompt: "Referring to the Sample Report (pages 19–22 of the textbook), separate the following excerpts of report content according to the correct program development phase.",
    buckets: { f1: "Phase 1: Analysis", f2: "Phase 2: Design", f3: "Phase 3: Coding", f4: "Phase 4: Testing" },
    cards: { c1: "Decompose the big problem into calculating the area and calculating the perimeter", c2: "Write the solution algorithm in the form of pseudocode", c3: "Declare all variables as float and write the input/process/output code", c4: "Build a checklist to detect syntax, run-time and logic errors" },
    explanation: "Good reporting arranges the use of computational thinking techniques in order from Phase 1 to Phase 5.",
  },
  "f3-1.1.2-q02": {
    prompt: "Separate the Phase 4 report statements (Testing and Debugging, page 21) according to the computational thinking technique used.",
    buckets: { lerai: "Decomposition", corak: "Pattern Recognition", skala: "Abstraction", itlak: "Generalisation" },
    cards: { c1: "Test separately: declarations, input code, process code and output code", c2: "Identify syntax, run-time or logic errors based on the pattern of the error messages", c3: "Check the suitability of variable names, the accuracy of formulas and the output format", c4: "Produce one testing checklist that can be reused" },
    explanation: "In Phase 4, decomposition breaks down the scope of testing, pattern recognition examines the error messages, abstraction focuses on the critical checks, and generalisation produces the checklist.",
  },
  "f3-1.1.2-q03": {
    prompt: "Separate the Phase 5 report details (Documentation, page 22) into Library Documentation or User Guide.",
    buckets: { pustaka: "Library Documentation", panduan: "User Guide" },
    cards: { c1: "The date and the name of the programmer who developed the code", c2: "The complete algorithm (pseudocode and flowchart)", c3: "The source code for maintenance", c4: "The steps for how end users use the application", c5: "A step by step guide to downloading and installing the software" },
    explanation: "The Library Documentation records the programmer's technical information and the source code, while the User Guide explains installation and use to end users.",
  },
  "f3-1.1.2-q04": {
    prompt: "In the Phase 3 report (Coding, page 20), separate the following instruction code into the correct small parts.",
    buckets: { input: "Input Part", proses: "Process Part", output: "Output Part" },
    explanation: "The Phase 3 report documents the input prompt message code, the process calculation code, and the output printing code in a structured way.",
  },
  "f3-1.1.2-q05": {
    prompt: "Referring to the Chapter 1 Graphic Summary (page 26 of the textbook), determine whether each of the following techniques is reported in the Problem Analysis Phase or the Coding Phase.",
    buckets: { analisis: "Reported in the Problem Analysis Phase", kod: "Reported in the Coding Phase only (no Generalisation)" },
    cards: { c1: "Breaking the customer's problem statement down into sub-problems (Decomposition)", c2: "Identifying the target users and the system requirements", c3: "Recognising the use of the float data type for every variable in the code", c4: "Writing the syntax of the Python input() prompt messages and print()" },
    explanation: "In the textbook's sample report, Phase 1 uses the decomposition technique on the main problem, while Phase 3 applies decomposition, pattern recognition and abstraction when writing code.",
  },
  "f3-1.1.2-q06": {
    prompt: "What is the meaning and main purpose of **reporting** in program development according to page 18 of the textbook?",
    options: { a: "To report the use of computational thinking techniques systematically", b: "To hide the algorithm so that no other group member can read it", c: "To replace the testing phase so that the code does not need to be tested", d: "To convert Python files to an SQL database automatically" },
    explanation: "Reporting means reporting the use of computational thinking techniques in an organised and planned way following a particular format, so that it is clear how each technique is applied in each phase.",
  },
  "f3-1.1.2-q07": {
    prompt: "Referring to the Sample Report on pages 19–22 of the textbook, which computational thinking technique is NOT listed in Phase 3 (Coding)?",
    options: { a: "Generalisation technique", b: "Decomposition technique", c: "Pattern recognition technique", d: "Abstraction technique" },
    explanation: "Referring to page 20 and the Graphic Summary on page 26, the Coding Phase uses the decomposition, pattern recognition and abstraction techniques (without generalisation).",
  },
  "f3-1.1.2-q08": {
    prompt: "In the Phase 2 report (Program Design), what is stated under the **Differences** section when doing pattern recognition?",
    options: { a: "The different formulas for calculating area and perimeter", b: "The names of the input variables used", c: "A different programming language for each line", d: "Different computer operating systems" },
    explanation: "The similarity is the input variables (`panjang` and `lebar`), while the difference is the mathematical formula: `Luas = panjang × lebar` compared with `Perimeter = (panjang + lebar) × 2`.",
  },
  "f3-1.1.2-q09": {
    prompt: "When completing the Phase 4 report for testing the declaration of variables (page 21), what are the three important things that need to be checked under the abstraction technique?",
    options: { a: "The data type, spelling of the name and initial value of the variables", b: "The screen font size, the editor background colour, and the mouse brand", c: "The computer price, the Internet speed, and the installation date", d: "The number of pages in the user guide and the report cover" },
    explanation: "Page 21 lists three main checks for variable declarations: the data type, the suitability/spelling of the name, and the initial value (initialised).",
  },
  "f3-1.1.2-q10": {
    prompt: "Which application software is most suitable for typing and formatting the report document, the Library Documentation and the User Guide (Computer Practice 1.1)?",
    options: { a: "Word processing software", b: "Digital audio editing software", c: "Antivirus scanning software", d: "File compression software only" },
    explanation: "Computer Practice 1.1 on page 24 specifies the use of word processing software to produce the Library Documentation, the User Guide and the complete report.",
  },
  "f3-1.1.3-q01": {
    prompt: "Arrange the five phases of program development in the order in which a mini project is carried out, from beginning to end.",
    steps: { s1: "Problem Analysis", s2: "Program Design", s3: "Coding", s4: "Testing and Debugging", s5: "Documentation" },
    explanation: "Every program development project needs to go through the sequence Problem Analysis → Program Design → Coding → Testing & Debugging → Documentation.",
  },
  "f3-1.1.3-q02": {
    prompt: "Your team is developing a mini project to calculate the surface area and volume of a cylindrical water tank (Activity 1.3). Arrange your group's actions in the correct order of phases.",
    steps: { s1: "Identify the water tank problem and the inputs radius (j) and height (t)", s2: "Sketch the pseudocode and flowchart for the formulas for the surface area and volume of a cylinder", s3: "Type the Python instruction code using the IDLE application software", s4: "Test the code with sample values of radius and height and fix any errors", s5: "Prepare the Library Documentation, the User Guide and the project report" },
    explanation: "The water tank mini project starts with IPO analysis, algorithm design, Python coding, testing with sample data, and the preparation of three documentation reports.",
  },
  "f3-1.1.3-q03": {
    prompt: "Arrange the steps of the testing and debugging checklist during the execution of a mini project program (Figure 1.15 in the textbook).",
    steps: { s1: "Execute the program that has been coded", s2: "Read and understand the error message displayed", s3: "Identify the location of the error in the lines of code and fix the error", s4: "Repeat the execution and fixing until there are no more error messages", s5: "Check the accuracy of the output using several sets of sample test data" },
    explanation: "Figure 1.15 sets out the cycle of execute → read the error message → fix the error location → repeat until free of error messages → test the accuracy of the output with sample data.",
  },
  "f3-1.1.3-q04": {
    prompt: "Arrange the steps for building the School Book Mass Calculator mini project to calculate the total weight of a student's pack of textbooks.",
    steps: { s1: "Analysis: determine the inputs, number of books and weight per copy, and the output, total weight", s2: "Design: build a flowchart with a loop that adds up the weight of each book", s3: "Coding: write a Python code segment using a loop and the function float(input())", s4: "Testing: enter 5 sample books and confirm that the total weight matches the manual calculation", s5: "Documentation: add `#` comments and produce a simple user guide" },
    explanation: "Following all five phases ensures that the mini project works accurately and is easily understood by users as well as other group members.",
  },
  "f3-1.1.3-q05": {
    prompt: "Referring to Figure 1.19 in the textbook, arrange the User Guide steps for downloading, installing and opening a new Python file.",
    steps: { s1: "Visit the Python download site and download the installer file python-3.6.5.exe", s2: "Double-click the installer file, click Run and choose Install Now", s3: "Open the menu Start >> Python 3.6 >> IDLE (Python 3.6)", s4: "In the Python Shell window, click File >> New File to start writing code" },
    explanation: "The user guide leads the end user from downloading the installer, installing the software and launching IDLE through to opening a new file.",
  },
  "f3-1.1.3-q06": {
    prompt: "In Activity 1.1 (electricity bill: 1–200 kWh at the rate of RM0.218, 201 kWh and above at the rate of RM0.492), how much is the payment for the use of **250 kWh**?",
    explanation: "First 200 kWh: `200 × 0.218 = RM43.60`. Remaining 50 kWh: `50 × 0.492 = RM24.60`. Total = `43.60 + 24.60 = RM68.20`.",
  },
  "f3-1.1.3-q07": {
    prompt: "Referring to Computer Practice 1.1 (page 24 of the textbook), what are the **three written reports** that the group needs to print after building the mini project program?",
    options: { a: "Library Documentation, User Guide and Report", b: "Sales receipt, certificate of participation and class timetable", c: "Only a printout of the `SyntaxError` error message", d: "Examination question paper and marking scheme" },
    explanation: "Each group produces the Library Documentation, the User Guide and the Report on the use of computational thinking techniques in program development.",
  },
  "f3-1.1.3-q08": {
    prompt: "What is the purpose of the **Hour of Code** campaign organised by KPM and MDEC, as stated on page 23 of the textbook?",
    options: { a: "To increase students' awareness of coding and programming", b: "To limit students' computer use to only one hour a week", c: "To remove the use of pseudocode in program design", d: "To replace the Python language with binary machine language" },
    explanation: "The Hour of Code campaign exposes students to coding and programming and improves problem-solving skills in the digital economy.",
  },
  "f3-1.1.3-q09": {
    prompt: "When developing a mini project in a group, what is the effect if the group types Python code straight away without going through the Problem Analysis Phase and the Design Phase?",
    options: { a: "The code easily strays from the requirements and is hard to debug", b: "The program is guaranteed to be free of any syntax and logic errors", c: "The external documentation will be generated automatically by IDLE", d: "The software runs twice as fast" },
    explanation: "Without IPO analysis and algorithm design first, the logic flow easily strays from what the user wants, the variables are unplanned and a lot of time is wasted fixing logic errors.",
  },
  "f3-1.1.3-q10": {
    prompt: "For a mini project that calculates the total surface area of a closed cylinder (2πj² + 2πjt) and its volume (πj²t), what is the similarity in the input pattern of the two formulas?",
    options: { a: "Both use the constant π and the inputs radius and height", b: "Both need only the inputs length and width, without the radius", c: "Both produce output values that are always the same", d: "Neither of them involves a multiplication operation" },
    explanation: "Through pattern recognition, both cylinder calculations share the constant `pi` and the input variables `jejari` (j) and `tinggi` (t).",
  },
  "f3-2.1-b01": {
    prompt: "Door 1: Match each cipher method with its correct encryption mechanism.",
    pairs: { p1: { right: "Reverses the letters, words or whole message without using a key" }, p2: { right: "Replaces letters based on the number of shifts of the key K in the alphabetical order" }, p3: { right: "Replaces each letter with a graphic symbol made of grid border lines" }, p4: { right: "Writes the message horizontally in a table with a word key and reads it vertically following the alphabetical order of the key" }, p5: { right: "Writes the message following a zig-zag pattern based on a key for the number of rows" } },
    explanation: "Each of the five classical cipher methods has its own mechanism, whether reversal, replacement (substitution) or rotation of positions (transposition).",
  },
  "f3-2.1-b02": {
    prompt: "Door 2: Sort each of the following situations into the cryptographic security service it represents.",
    buckets: { kerahsiaan: "Confidentiality", pengesahan: "Authentication", integriti: "Integrity", tiada: "Non-repudiation" },
    cards: { c1: "Data is encrypted so that third parties cannot read its contents", c2: "The system verifies the user's password and token before allowing access", c3: "The system detects if exam marks are modified during transmission", c4: "A digital signature proves that the sender really did send the message" },
    explanation: "The four pillars of cryptographic security are Confidentiality, Authentication, Integrity and Non-repudiation.",
  },
  "f3-2.1-b03": {
    prompt: "Door 3: Encrypt the message `CUBA JAYA` using **Reverse cipher based on the whole message**.",
    explanation: "Reversing the whole message turns `CUBA JAYA` around starting from the last letter to become `AYAJ ABUC`.",
  },
  "f3-2.1-b04": {
    prompt: "Door 4: Using the textbook's Caesar Cipher table with `K = 3` (Example 2.1):\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`\nDecrypt the word `HXKQFK`.",
    explanation: "Match each letter from the ciphertext row to the plaintext row above it: `H`→`K`, `X`→`A`, `K`→`N`, `Q`→`T`, `F`→`I`, `K`→`N` = `KANTIN`.",
  },
  "f3-2.1-b05": {
    prompt: "Door 5: Encrypt the word `MALAM` using **Rail Fence Cipher** with `kunci = 2`.",
    explanation: "The 2-row zig-zag pattern for `M-A-L-A-M`: Row 1 = `M L M`, Row 2 = `A A`. Ciphertext = `MLMAA`.",
  },
  "f3-2.1-b06": {
    prompt: "Door 6: In **Columnar Transposition**, a ciphertext **28 letters** long uses the keyword `MEJA` (**4 letters**). How many rows does the table need?",
    explanation: "Number of rows = `28 ÷ 4 = 7` rows.",
  },
  "f3-2.1-b07": {
    prompt: "Door 7: Arrange the steps to encrypt a message using **Columnar Transposition** (Example 2.3 in the textbook).",
    steps: { s1: "Choose a key word and number the columns following the alphabetical order A–Z", s2: "Calculate the number of table rows: total letters in the message divided by the number of letters in the key", s3: "Fill in all the plaintext letters horizontally from left to right and fill the empty cells with filler letters", s4: "Write the ciphertext vertically from top to bottom following the order of the column numbers 1, 2, 3 and so on" },
    explanation: "Columnar Transposition sets the key column numbers, builds the table according to the number of rows, fills it in horizontally, and reads it vertically following the order of the column numbers.",
  },
  "f3-2.1-b08": {
    prompt: "Door 8: Select ALL the TRUE statements about **Asymmetric Key Ciphers**.",
    options: { a: "It involves two different keys, namely a public key and a private key", b: "The public key can be used by anyone to do the encryption", c: "The private key must be kept secret by the recipient for decryption", d: "It uses one same key for encryption and decryption" },
    explanation: "An asymmetric key cipher uses a public key for encryption and the recipient's secret private key for decryption.",
  },
  "f3-2.1-b09": {
    prompt: "Door 9: Why is **Columnar Transposition** safer for protecting confidential files than **Caesar Cipher**?",
    options: { a: "Because Caesar has only 25 shifts, which are easy to try by trial and error", b: "Because Columnar Transposition does not need a key at all", c: "Because Caesar Cipher does not change the plaintext letters", d: "Because Columnar Transposition changes letters into emoji" },
    explanation: "The Caesar key has only 25 possible shifts, which are easy to try by trial and error, while the Columnar keyword has a combination of length and column order that is far harder to predict.",
  },
  "f3-2.1-b10": {
    prompt: "Door 10: What happens to the **spaces** between words when encrypting a message using **Rail Fence Cipher** (Figure 2.9 in the textbook)?",
    options: { a: "They are ignored, then put back by the recipient", b: "A space is counted as one character in the zig-zag pattern", c: "Each space forms a new row", d: "The encryption stops as soon as it meets a space" },
    explanation: "The notes on pages 43–44 explain that spaces are ignored during Rail Fence Cipher encryption and are put back when reading the decrypted result.",
  },
  "f3-2.1-b11": {
    prompt: "Door 11: The ciphertext `NVHVQ` uses Reverse cipher based on letters (`A↔Z, B↔Y, ..., M↔N`). What is its plaintext?",
    explanation: "Referring to Table 2.1 in the textbook: `N`↔`M`, `V`↔`E`, `H`↔`S`, `V`↔`E`, `Q`↔`J` gives `MESEJ`.",
  },
  "f3-2.1.1-q01": {
    prompt: "Referring to Figure 2.1 in the textbook, match the four important data security services of cryptography with their descriptions.",
    pairs: { p1: { left: "Confidentiality", right: "Protects the secrecy of information so that it is not known by any party other than the legitimate recipient" }, p2: { left: "Authentication", right: "Identifies the identity of the sender and the recipient involved in a communication" }, p3: { left: "Integrity", right: "Identifies and prevents any alteration of data by a third party" }, p4: { left: "Non-repudiation", right: "Proves that the sender and the recipient cannot deny sending or receiving the information" } },
    explanation: "The four cryptographic security services are Confidentiality, Authentication, Integrity and Non-repudiation.",
  },
  "f3-2.1.1-q02": {
    prompt: "Match the terms and historical examples of cryptography (pages 30 & 34 of the textbook) with their descriptions.",
    pairs: { p1: { left: "Kriptos (Greek)", right: "Means hidden" }, p2: { left: "Graphein (Greek)", right: "Means to write" }, p3: { left: "Hieroglyphic writing", right: "An early example of cryptography by the elite of the Ancient Egyptian Civilisation" }, p4: { left: "Enigma machine", right: "A complex cipher machine used during the Second World War" } },
    explanation: "Cryptography comes from the Greek words 'kriptos' (hidden) and 'graphein' (to write).",
  },
  "f3-2.1.1-q03": {
    prompt: "Match each of the following online banking situations with the related cryptographic security service.",
    pairs: { p1: { left: "A user logs in using a valid username and password", right: "Authentication" }, p2: { left: "A transfer amount of RM500 cannot be changed to RM5,000 by an intruder", right: "Integrity" }, p3: { left: "Account balance details cannot be read by someone spying on the Wi-Fi network", right: "Confidentiality" }, p4: { left: "A digital record proves that the customer really did approve the transaction", right: "Non-repudiation" } },
    explanation: "Internet banking combines all four cryptographic security services to protect users and transactions.",
  },
  "f3-2.1.1-q04": {
    prompt: "Match the following digital communication security threats with the effect of their protection through cryptography.",
    pairs: { p1: { left: "An e-mail message is intercepted while being sent over the Internet", right: "Protected by Confidentiality so that the content is not understood by the intruder" }, p2: { left: "Impersonating the identity of a system administrator", right: "Detected through Authentication of valid users" }, p3: { left: "The recipient's account number is silently altered along the way", right: "Detected through a data Integrity check" } },
    explanation: "Cryptography is not just encryption; it also protects identity authentication and the integrity of data content.",
  },
  "f3-2.1.1-q05": {
    prompt: "Match the following historical communication methods with their cryptographic role.",
    pairs: { p1: { left: "Julius Caesar's cipher (100 BC)", right: "Sending military messages using a shift of Roman letters" }, p2: { left: "Morse code by telegraph", right: "Representing letters with dot and dash signals during war" }, p3: { left: "Modern online cryptography", right: "Protecting digital data on websites, e-mail and social media" } },
    explanation: "Cryptography has developed from classical alphabet ciphers and the telegraph to modern digital data security algorithms.",
  },
  "f3-2.1.1-q06": {
    prompt: "The word **cryptography** comes from a combination of two Greek words, *kriptos* and *graphein*, which mean:",
    options: { a: "Hidden and to write", b: "Count and to arrange", c: "Lock and to open", d: "Fast and to be sent" },
    explanation: "'Kriptos' means hidden while 'graphein' means to write: the study of techniques for keeping data communication secret.",
  },
  "f3-2.1.1-q07": {
    prompt: "Why has the need for cryptography become more and more pressing in the age of modern computing?",
    options: { a: "Because confidential data is now stored and sent over the Internet", b: "Because all letters are still sent using pigeons", c: "To slow down the speed of access to websites", d: "To increase the size of image and audio files stored in a computer" },
    explanation: "Confidential information of individuals, society and the country is now stored digitally and sent over Internet networks that are exposed to intrusion, so cryptography is needed to protect information.",
  },
  "f3-2.1.1-q08": {
    prompt: "Which cryptographic security service makes sure that transaction data is **not changed or added to** by a third party during transmission?",
    options: { a: "Integrity", b: "Confidentiality", c: "Non-repudiation", d: "Decomposition" },
    explanation: "Integrity identifies and prevents any unauthorised alteration of data content.",
  },
  "f3-2.1.1-q09": {
    prompt: "What is the role of the **Non-repudiation** service in data communication?",
    options: { a: "The sender and the recipient cannot deny the message", b: "To confirm a user's identity before logging in to a system", c: "To make sure the message is not changed while being sent", d: "To make sure only the legitimate recipient can read the message" },
    explanation: "Non-repudiation gives valid proof so that neither the sender nor the recipient can deny that they have sent or received the information. Confirming identity is authentication, making sure the message is not changed is integrity, and making sure only the legitimate recipient reads the message is confidentiality.",
  },
  "f3-2.1.1-q10": {
    prompt: "Which statement is CORRECT according to the fact note on page 30 of the textbook?",
    options: { a: "Cryptography covers more than encryption alone", b: "Cryptography is only the process of deleting old files", c: "Cryptography has existed only since the invention of the smartphone", d: "Cryptography is not used at all in Internet banking" },
    explanation: "Although it is often considered the same as encryption, cryptography actually covers all aspects of information security, including authentication, integrity and non-repudiation.",
  },
  "f3-2.1.2-q01": {
    prompt: "Referring to Figure 2.2 in the textbook, separate the following characteristics into **Symmetric Key Cipher** or **Asymmetric Key Cipher**.",
    buckets: { simetri: "Symmetric Key Cipher", tidak: "Asymmetric Key Cipher" },
    cards: { c1: "Uses the same single key for encryption and decryption", c2: "Covers all classical cipher methods", c3: "The information about the single key must be kept secret by the sender and the recipient", c4: "Involves two different keys, that is a public key and a private key", c5: "The public key is used for encryption while the private key is used for decryption", c6: "Used in complex modern ciphers based on mathematical calculations" },
    explanation: "A symmetric key cipher shares the same single secret key, while an asymmetric key cipher uses a pair of keys, a public key (encryption) and a private key (decryption).",
  },
  "f3-2.1.2-q02": {
    prompt: "Separate the statements and examples from Figure 2.3 and Figure 2.4 in the textbook according to the process of **Encryption** or **Decryption**.",
    buckets: { sulit: "Encryption", nyah: "Decryption" },
    cards: { c1: "Converting plaintext to ciphertext", c2: "Changing \"SELAMAT DATANG\" to \"TAMALES GNATAD\"", c3: "Done before the message is sent to the recipient", c4: "Turning ciphertext back into meaningful plaintext", c5: "Changing \"TAMALES GNATAD\" back to \"SELAMAT DATANG\"", c6: "Done by the authorised recipient using the decryption key" },
    explanation: "Encryption changes plaintext into meaningless ciphertext; decryption returns the ciphertext to the original plaintext.",
  },
  "f3-2.1.2-q03": {
    prompt: "Separate the following text examples into the category **Plaintext** or **Ciphertext**.",
    buckets: { biasa: "Plaintext", sifer: "Ciphertext" },
    cards: { c1: "JUMPA DI KANTIN (Meet at the canteen)", c2: "KAMI MURID CEMERLANG (We are excellent students)" },
    explanation: "Plaintext has a meaning that can be read straight away, while ciphertext is the result of encryption and looks meaningless.",
  },
  "f3-2.1.2-q04": {
    prompt: "In an asymmetric key cipher system, separate the characteristics of the **Public Key** and the **Private Key**.",
    buckets: { awam: "Public Key", sendiri: "Private Key" },
    cards: { c1: "Can be shared and used by anyone", c2: "Used by the sender to carry out the message encryption process", c3: "Kept secret by the recipient only", c4: "Used by the recipient to carry out the ciphertext decryption process" },
    explanation: "In asymmetric cryptography, anyone can encrypt a message with the recipient's public key, but only the recipient's secret private key can decrypt it.",
  },
  "f3-2.1.2-q05": {
    prompt: "Separate the following cipher process terms according to their role as **Data** or **Control Mechanism**.",
    buckets: { data: "Form of Message Data", kawalan: "Algorithm & Control Key" },
    cards: { c1: "Plaintext", c2: "Ciphertext", c3: "Pair of cipher algorithms", c4: "Key (number, letter, word or symbol)" },
    explanation: "Plaintext and ciphertext are the states of a message before and after it is processed using a cipher algorithm together with a key.",
  },
  "f3-2.1.2-q06": {
    prompt: "What is the term for the pair of algorithms used to carry out the encryption and decryption processes in cryptography?",
    options: { a: "Cryptographic algorithm or cipher", b: "Plaintext", c: "Machine language compiler", d: "Database foreign key" },
    explanation: "Referring to page 32 of the textbook, the pair of algorithms for encryption and decryption is known as a cryptographic algorithm or cipher.",
  },
  "f3-2.1.2-q07": {
    prompt: "Which flow sequence accurately describes the **encryption process** (Figure 2.3 in the textbook)?",
    options: { a: "Plaintext → Encryption key and algorithm → Ciphertext", b: "Ciphertext → Encryption key and algorithm → Plaintext", c: "Key → Plaintext → Without an algorithm", d: "Ciphertext → Plaintext → Public key" },
    explanation: "During encryption, the plaintext is processed using the encryption key and algorithm to produce the ciphertext.",
  },
  "f3-2.1.2-q08": {
    prompt: "All the classical cipher methods learned in Chapter 2 (such as Caesar Cipher and Columnar Transposition) belong to the category:",
    options: { a: "Symmetric key cipher", b: "Asymmetric key cipher", c: "Cipher without plaintext", d: "Optical hardware cipher" },
    explanation: "Figure 2.2 states that all classical ciphers belong to the group of symmetric key ciphers, which use the same key to encrypt and decrypt.",
  },
  "f3-2.1.2-q09": {
    prompt: "In an asymmetric key cipher, Ali wants to send a confidential document to Siti. Which key does Siti use to **decrypt** the document?",
    options: { a: "Siti's own private key, which is kept secret", b: "A public key belonging to all Internet users", c: "No key is needed", d: "Ali's social media username" },
    explanation: "A message encrypted using the recipient's public key can only be decrypted using the secret private key belonging to that recipient.",
  },
  "f3-2.1.2-q10": {
    prompt: "What happens if an unauthorised party intercepts a ciphertext but does NOT have the decryption key?",
    options: { a: "The ciphertext stays in a meaningless form and cannot be decrypted to the original message", b: "The ciphertext turns into plaintext by itself after 5 minutes", c: "The sender's computer will switch off", d: "The message can be read straight away as usual" },
    explanation: "Without the correct decryption key, the third party sees only a meaningless string of cipher characters.",
  },
  "f3-2.1.3-i-q01": {
    prompt: "Encrypt the word `BUKU` using the **word-based Reverse cipher** (reverse the order of the letters).",
    explanation: "Word-based reversal turns `B-U-K-U` around from back to front to become `UKUB`.",
  },
  "f3-2.1.3-i-q02": {
    prompt: "Referring to Table 2.1 in the textbook, encrypt the message `SAYA BIJAK` using the **word-based Reverse cipher** (the position of each word stays the same, the letters in each word are reversed).",
    explanation: "For word-based reversal: `SAYA` → `AYAS` and `BIJAK` → `KAJIB`, producing `AYAS KAJIB`.",
  },
  "f3-2.1.3-i-q03": {
    prompt: "Encrypt the message `SAYA BIJAK` using the **Reverse cipher based on the whole message** (read from the very last letter to the very first).",
    explanation: "Reversal of the whole message starts from the last character `K` in `SAYA BIJAK` and goes to the first character `S`, producing `KAJIB AYAS`.",
  },
  "f3-2.1.3-i-q04": {
    prompt: "Using the **alphabet-based Reverse cipher (A–Z ↔ Z–A)** (`A=Z, B=Y, C=X, ..., Y=B, Z=A`), what is the ciphertext for the word `SAYA`?",
    explanation: "In the reversed alphabet table: `S` ↔ `H`, `A` ↔ `Z`, `Y` ↔ `B`, `A` ↔ `Z`. So `SAYA` becomes `HZBZ`.",
  },
  "f3-2.1.3-i-q05": {
    prompt: "Using the **alphabet-based Reverse cipher (A–Z ↔ Z–A)** (`B=Y, U=F, K=P`), decrypt the ciphertext `YFPF`.",
    accept: ["BUKU (BOOK)"],
    explanation: "`Y` ↔ `B`, `F` ↔ `U`, `P` ↔ `K`, `F` ↔ `U`. So `YFPF` is decrypted to `BUKU`.",
  },
  "f3-2.1.3-i-q06": {
    prompt: "Decrypt the ciphertext `ADNA TILUS JESEM`, which was encrypted using the **Reverse cipher based on the whole message** (Table 2.1 in the textbook).",
    accept: ["MESEJ SULIT ANDA (YOUR SECRET MESSAGE)"],
    explanation: "Reversing the whole string `ADNA TILUS JESEM` again from end to start produces `MESEJ SULIT ANDA`.",
  },
  "f3-2.1.3-i-q07": {
    prompt: "Decrypt the ciphertext `JESEM TILUS ADNA`, which uses the **word-based Reverse cipher**.",
    accept: ["MESEJ SULIT ANDA (YOUR SECRET MESSAGE)"],
    explanation: "Each word is reversed again in its own place: `JESEM` → `MESEJ`, `TILUS` → `SULIT`, `ADNA` → `ANDA`.",
  },
  "f3-2.1.3-i-q08": {
    prompt: "In the arrangement of the **alphabet-based Reverse cipher (A–Z ↔ Z–A)**, the letter `M` is the 13th letter from `A`. What is its cipher letter?",
    explanation: "The middle pair of the 26-letter alphabet when reversed is `M` (13th) paired with `N` (14th).",
  },
  "f3-2.1.3-i-q09": {
    prompt: "How many types of reversal are there in the **Reverse cipher** according to Table 2.1 in the textbook?",
    options: { a: "3 types: alphabet (A–Z), word and whole message", b: "Only 2 types: word reversal and whole message reversal", c: "2 types, that is public key and private key", d: "4 types according to the number of fence rows" },
    explanation: "Table 2.1 explains three types of Reverse cipher: alphabet reversal (A–Z), word reversal, and whole message reversal.",
  },
  "f3-2.1.3-i-q10": {
    prompt: "Does the **Reverse cipher** method need a secret key to carry out encryption and decryption?",
    options: { a: "It does not need the use of a key", b: "It must use an integer key K", c: "It must use a five-letter word key", d: "It needs a pair of asymmetric keys" },
    explanation: "Referring to Example 2.6 on page 46 of the textbook, the Reverse cipher does not need the use of any key.",
  },
  "f3-2.1.3-i-q11": {
    prompt: "The plaintext `MESEJ SULIT ANDA` is encrypted to `NVHVQ HFORG ZMWZ` (Table 2.1). Which type of Reverse cipher is used?",
    options: { a: "Alphabet-based reversal (A–Z)", b: "Word-based reversal", c: "Reversal based on the whole message" },
    explanation: "`M`→`N`, `E`→`V`, `S`→`H`, `E`→`V`, `J`→`Q` using the A–Z to Z–A alphabet reversal table.",
  },
  "f3-2.1.3-i-q12": {
    prompt: "What is the result of encrypting `JAGA KEBERSIHAN KELAS` using the Reverse cipher based on the **whole message** (Example 2.6 in the textbook)?",
    explanation: "Reversing the whole message from the last character `'S'` in `KELAS` to `'J'` in `JAGA` produces `SALEK NAHISREBEK AGAJ`.",
  },
  "f3-2.1.3-ii-q01": {
    prompt: "According to the textbook's Caesar Cipher table (Figure 2.7, the row of cipher letters is shifted `K = 5` places to the right:\nPlain: `A B C D E F G H I ...`\nCipher: `V W X Y Z A B C D ...`),\nwhat is the ciphertext for the word `BIJAK`?",
    explanation: "With the cipher row shifted 5 to the right: `B`→`W`, `I`→`D`, `J`→`E`, `A`→`V`, `K`→`F`, producing `WDEVF`.",
  },
  "f3-2.1.3-ii-q02": {
    prompt: "Referring to Example 2.1 in the textbook (Caesar Cipher `K = 3`:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`),\ndecrypt the ciphertext `GRJMX`.",
    accept: ["JUMPA (MEET)"],
    explanation: "Match each letter in the cipher row back to the plaintext row above it: `G`→`J`, `R`→`U`, `J`→`M`, `M`→`P`, `X`→`A` = `JUMPA`.",
  },
  "f3-2.1.3-ii-q03": {
    prompt: "Using the same Caesar Cipher `K = 3` table:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `X Y Z A B C D E F G H I J K L M N O P Q R S T U V W`\nEncrypt the plaintext `SAYA`.",
    explanation: "From the plaintext row to the ciphertext row (`K = 3`): `S`→`P`, `A`→`X`, `Y`→`V`, `A`→`X` = `PXVX`.",
  },
  "f3-2.1.3-ii-q04": {
    prompt: "Using the Caesar Cipher `K = 2` table:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `Y Z A B C D E F G H I J K L M N O P Q R S T U V W X`\nDecrypt the ciphertext `ZSIS`.",
    accept: ["BUKU (BOOK)"],
    explanation: "From the ciphertext row to the plaintext row: `Z`→`B`, `S`→`U`, `I`→`K`, `S`→`U` = `BUKU`.",
  },
  "f3-2.1.3-ii-q05": {
    prompt: "Referring to Self-Test 2.1 Question 6 (page 55 of the textbook), given the key tip `K = (30 - (90 ÷ 30)) ÷ 3`. What is the value of the key `K`?",
    explanation: "Calculate the division in the brackets first: `90 ÷ 30 = 3`, then `30 - 3 = 27`, and `27 ÷ 3 = 9`.",
  },
  "f3-2.1.3-ii-q06": {
    prompt: "In the standard **Pigpen Cipher** grid (Figure 2.8 in the textbook), the centre box surrounded by four full border lines WITHOUT a dot represents the letter `E`. What letter is represented by the centre box with four full borders WITH ONE DOT inside it?",
    explanation: "The first `#` grid holds `A–I` (centre = `E`), while the second `#` grid with dots holds `J–R` (centre = `N`).",
  },
  "f3-2.1.3-ii-q07": {
    prompt: "In the `X` cross section without dots of the **Pigpen Cipher** (`S, T, U, V`), which letter does the `V` shaped symbol that is open at the top (the top part of the `X` cross without a dot) represent?",
    explanation: "In Figure 2.8, the first `X` cross (without dots) places `S` at the top (`∨`), `T` on the left, `U` on the right and `V` at the bottom; the second cross with dots represents `W, X, Y, Z`.",
  },
  "f3-2.1.3-ii-q08": {
    prompt: "Caesar Cipher is also known in English as the `____ cipher` (sifer anjakan).",
    explanation: "Caesar Cipher is called a shift cipher because it shifts the position of the alphabet arrangement based on the value of the key K.",
  },
  "f3-2.1.3-ii-q09": {
    prompt: "Why are Caesar Cipher and Pigpen Cipher classified as **monoalphabetic substitution ciphers**?",
    options: { a: "Because the encryption process replaces each letter of the plaintext with one other letter or graphic symbol in a fixed way", b: "Because both only change the arrangement of the letters' positions without changing the letters", c: "Because both use two keys, public and private", d: "Because both can only encrypt binary numbers" },
    explanation: "Page 36 states that both are monoalphabetic substitution because each plaintext letter is replaced one for one with another letter or symbol.",
  },
  "f3-2.1.3-ii-q10": {
    prompt: "What acts as the **key** in the Pigpen Cipher method according to page 37 of the textbook?",
    options: { a: "The border lines of the `#` and `X` grids (together with the dots)", b: "A secret word that determines the arrangement of the columns", c: "The number of zigzag rows in the fence table", d: "No key or symbol table exists" },
    explanation: "The border lines of the `#` and `X` grids (together with the dots) form a unique graphic symbol for each letter, and these grids are the key for the Pigpen Cipher.",
  },
  "f3-2.1.3-ii-q11": {
    prompt: "What is the main difference between the ciphertext produced by the **Caesar Cipher** and by the **Pigpen Cipher**?",
    options: { a: "Caesar Cipher replaces letters with other letters, while Pigpen Cipher replaces letters with geometric graphic symbols", b: "Caesar Cipher uses triangle symbols, while Pigpen Cipher uses octal numbers", c: "Caesar Cipher does not use a key, while Pigpen Cipher uses a number key", d: "Both keep the original letters and only change their positions" },
    explanation: "Caesar Cipher shifts letters to other letters, whereas Pigpen Cipher changes each letter to a graphic symbol based on the border lines.",
  },
  "f3-2.1.3-ii-q12": {
    prompt: "What is the total number of letters placed in the two `#` grids (9 + 9) and the two `X` crosses (4 + 4) in the standard Pigpen Cipher (Figure 2.8)?",
    options: { a: "26 letters (A to Z)", b: "Only 16 letters", c: "Only 20 letters", d: "36 characters including numbers by default" },
    explanation: "The `#` grid without dots (A–I = 9), the `#` grid with dots (J–R = 9), the `X` cross without dots (S–V = 4), and the `X` cross with dots (W–Z = 4) add up to 26 letters; the 0–9 variation is an addition by Thomas Hunter II.",
  },
  "f3-2.1.3-iii-q01": {
    prompt: "In **Columnar Transposition**, if the word `TIKAR` is chosen as the key (Example 2.6 in the textbook), what is the sequence of column numbers based on A–Z alphabetical order? (Separate them with commas, for example: `2,4,3,1`)",
    explanation: "Arrange the letters `T-I-K-A-R` in alphabetical order: `A`(1), `I`(2), `K`(3), `R`(4), `T`(5). So the sequence of numbers under `T, I, K, A, R` is `5, 2, 3, 1, 4`.",
  },
  "f3-2.1.3-iii-q02": {
    prompt: "Referring to Example 2.3 in the textbook, a plaintext has **25 letters** and is encrypted using Columnar Transposition with the key `BOLA` (**4 letters**). How many table rows are needed to fit the message?",
    explanation: "`25 ÷ 4 = 6.25`, so it is rounded up to `7` rows so that the last remaining letter can be filled in (and the empty boxes are filled with filler letters).",
  },
  "f3-2.1.3-iii-q03": {
    prompt: "Encrypt the word `CERGAS` (6 letters) using **Columnar Transposition** with the key `DUA` (`D=2, U=3, A=1`: 3 columns, exactly 2 rows):\nRow 1: `C  E  R`\nRow 2: `G  A  S`\nRead vertically in the order of columns 1, 2 and 3.",
    explanation: "Column `1` (`A`): `RS`, Column `2` (`D`): `CG`, Column `3` (`U`): `EA`. Joined together they become `RSCGEA`.",
  },
  "f3-2.1.3-iii-q04": {
    prompt: "Encrypt the word `SEKOLAH` using the **Rail Fence Cipher** with `kunci = 2` (2 zigzag rows).",
    explanation: "The 2-row zigzag pattern for `S-E-K-O-L-A-H`: Row 1 contains `S K L H`, Row 2 contains `E O A`. Read across row by row: `SKLHEOA`.",
  },
  "f3-2.1.3-iii-q05": {
    prompt: "Encrypt the message `KAMI BIJAK` using the **Rail Fence Cipher** with `kunci = 2` (remember: spaces are ignored!).",
    explanation: "Ignore the space → `KAMIBIJAK`. Row 1: `K M B J K`, Row 2: `A I I A`. Ciphertext: `KMBJKAIIA`.",
  },
  "f3-2.1.3-iii-q06": {
    prompt: "Decrypt the ciphertext `MREAEDK`, which uses the **Rail Fence Cipher** with `kunci = 2` (7 letters: 4 in the top row `M R E A`, 3 in the bottom row `E D K`).",
    accept: ["MERDEKA (INDEPENDENCE)"],
    explanation: "Row 1: `M . R . E . A`, Row 2: `. E . D . K .`. Read in a zigzag, it produces `MERDEKA`.",
  },
  "f3-2.1.3-iii-q07": {
    prompt: "In **Columnar Transposition**, what is the sequence of column numbers for the keyword `PINTU` (Example 2.4 in the textbook)? (Separate with commas)",
    explanation: "Alphabetical order for `P-I-N-T-U`: `I`=1, `N`=2, `P`=3, `T`=4, `U`=5 → `3, 1, 2, 4, 5`.",
  },
  "f3-2.1.3-iii-q08": {
    prompt: "Rail Fence Cipher is also known as the `____ cipher` because its filling pattern goes up and down like a fence.",
    explanation: "Page 43 of the textbook states that Rail Fence Cipher is also called the zig-zag cipher.",
  },
  "f3-2.1.3-iii-q09": {
    prompt: "What is the basic difference between a **Transposition cipher** and a **Substitution cipher**?",
    options: { a: "Transposition cipher changes the positions of the letters without replacing them", b: "Transposition cipher changes all letters into geometric graphic symbols", c: "Transposition cipher never uses a key", d: "Transposition cipher deletes half of the letters of the plaintext" },
    explanation: "In a Transposition cipher, the letters contained in the plaintext stay the same, only the order of their positions is mixed up or rotated (scrambling).",
  },
  "f3-2.1.3-iii-q10": {
    prompt: "When **decrypting** with Columnar Transposition (Example 2.4), how is the ciphertext put back into the table and read?",
    options: { a: "Filled in vertically following the column numbers, then read horizontally", b: "Filled in horizontally, then read vertically column by column", c: "Filled in diagonally without referring to the keyword", d: "Simply reversed from back to front" },
    explanation: "Encryption fills in horizontally and reads vertically; decryption reverses those steps by filling in vertically according to the column numbers and reading horizontally.",
  },
  "f3-2.1.3-iii-q11": {
    prompt: "In **Rail Fence Cipher**, what does the key value represent (for example `kunci = 3`)?",
    options: { a: "The number of rows in the zig-zag pattern table", b: "The number of columns in the table", c: "The number of letter shifts in the alphabet A–Z", d: "The number of filler letters `X` at the end of the message" },
    explanation: "In Rail Fence Cipher, the key value refers to the number of rows used, while the number of columns is the total number of letters in the message.",
  },
  "f3-2.1.3-iii-q12": {
    prompt: "What is done if there are empty cells in the last row of the table during **Columnar Transposition** encryption?",
    options: { a: "They are filled with filler letters such as X, T or Z", b: "The entire last row is deleted straight away", c: "The empty cells are left as they are and skipped when reading the columns", d: "The encryption is cancelled because it is not valid" },
    explanation: "Referring to Example 2.3 on page 40 of the textbook, empty cells in the last row are filled with any filler letters so that the table is full before it is read vertically.",
  },
  "f3-2.1.4-q01": {
    prompt: "Select ALL the cipher methods that **use a key** during encryption and decryption according to the comparison table on pages 46–47 of the textbook.",
    explanation: "Caesar Cipher, Pigpen Cipher, Rail Fence Cipher and Columnar Transposition use a key, while Reverse cipher does NOT use a key.",
  },
  "f3-2.1.4-q02": {
    prompt: "Select ALL the cipher methods in which **the letters in the ciphertext still consist of the original letters in the plaintext**.",
    explanation: "Referring to page 47 of the textbook, the weakness of Rail Fence Cipher and Columnar Transposition is that the letters in the ciphertext consist of the plaintext letters (only the positions change).",
  },
  "f3-2.1.4-q03": {
    prompt: "Select ALL the statements that are **weaknesses** of Caesar Cipher or Pigpen Cipher.",
    options: { a: "In Caesar Cipher, trial and error (25 possible shifts) can be used to predict the key value", b: "In Pigpen Cipher, the message is easily decrypted if another party knows the symbol representation table", c: "Both are impossible for humans to decrypt without a supercomputer", d: "Both cannot encrypt words in the Malay language" },
    explanation: "The Caesar shift key is limited (it can be guessed by trial and error), while Pigpen symbols are easy to read as soon as the grid pattern is recognised.",
  },
  "f3-2.1.4-q04": {
    prompt: "Select ALL the statements that describe the **strengths** of Columnar Transposition according to page 47 of the textbook.",
    options: { a: "It uses a secret keyword", b: "The numbering order of the columns based on the keyword is hard for an intruder to predict", c: "It does not need any table or calculation of rows", d: "It can be read straight away from back to front without a key" },
    explanation: "The strength of Columnar Transposition lies in the secrecy of the keyword, which determines the number of columns and the vertical reading order of the numbers, and this is hard to predict.",
  },
  "f3-2.1.4-q05": {
    prompt: "Select ALL the cipher methods that are classified under the **Substitution cipher** family.",
    explanation: "Caesar Cipher and Pigpen Cipher are Substitution ciphers, while Rail Fence and Columnar are Transposition ciphers.",
  },
  "f3-2.1.4-q06": {
    prompt: "Select ALL the reasons why a sender needs to compare the strengths and weaknesses of cipher methods before sending an encrypted message (textbook pages 45 to 50).",
    options: { a: "To make sure the encrypted message sent is safe and not easily intruded upon", b: "To make sure the encrypted message can be decrypted correctly by the recipient", c: "To match the complexity of the cipher with the level of confidentiality and the time available", d: "To change the font size of the plaintext so that it looks colourful" },
    explanation: "Comparing cipher methods balances the level of security against intrusion, the recipient's ability to decrypt and the time constraints.",
  },
  "f3-2.1.4-q07": {
    prompt: "Among the five cipher methods compared in Example 2.6 of the textbook, which one has the **weakest** level of security?",
    options: { a: "Reverse cipher, because it does not use a key", b: "Columnar Transposition, because it uses a keyword", c: "Rail Fence Cipher, because the number of rows is hard to predict", d: "Caesar Cipher, because it uses a key shift" },
    explanation: "Reverse cipher is the weakest because the absence of a key lets anyone reverse the ciphertext easily.",
  },
  "f3-2.1.4-q08": {
    prompt: "Among the five classical cipher methods learned, which one is the **strongest** and the hardest to decrypt without knowing its key?",
    options: { a: "Columnar Transposition, because its keyword is hard to predict", b: "Word-based Reverse cipher, because every word is reversed", c: "Pigpen Cipher, because letters are changed into graphic symbols", d: "Caesar Cipher, because every letter is shifted according to the key K" },
    explanation: "Referring to pages 46–50 of the textbook, Columnar Transposition is the most complicated to break because both the number of columns and the order of the column numbers depend on a secret keyword.",
  },
  "f3-2.1.4-q09": {
    prompt: "Why is the key for **Caesar Cipher** easier to break by trial and error than the keyword for **Columnar Transposition**?",
    options: { a: "Because the Caesar shift has only 25 possible keys", b: "Because Caesar Cipher has no key at all", c: "Because Caesar Cipher keeps the letters in the same positions", d: "Because Columnar Transposition has only 2 keys" },
    explanation: "The Roman alphabet has 26 letters, so an intruder only needs to test a maximum of 25 shifts to read the plaintext of a Caesar Cipher.",
  },
  "f3-2.1.4-q10": {
    prompt: "What is the main strength of **Rail Fence Cipher** compared with Reverse cipher according to page 47 of the textbook?",
    options: { a: "It uses a key, namely the number of rows", b: "It replaces letters with pictures of animals", c: "It does not need any decryption steps", d: "It converts the message into an audio file" },
    explanation: "Rail Fence Cipher uses the number of table rows as its key, which mixes up the positions of the characters following a zig-zag pattern. This number of rows is hard to predict directly from the ciphertext.",
  },
  "f3-2.1.4-q11": {
    prompt: "What is the main advantage of the **Reverse cipher** method even though its level of security is low?",
    options: { a: "It is easy and quick to use", b: "It is suitable for protecting the financial transactions of a central bank", c: "It cannot be decrypted by anyone", d: "It uses two keys, public and private" },
    explanation: "The strength of Reverse cipher is that it is easy and quick to use, so it suits situations where time is limited and the level of confidentiality is low. Its weakness is that it does not use a key, so its messages are easy to decrypt.",
  },
  "f3-2.1.4-q12": {
    prompt: "Three of the cipher methods use a number or word key, while ONE method uses the border lines of a geometric grid as its key. Which is the different one?",
    explanation: "Pigpen Cipher uses a key in the form of the border lines of a grid of geometric symbols, unlike number keys (Caesar, Rail Fence) or word keys (Columnar).",
  },
  "f3-2.1.5-q01": {
    prompt: "Referring to pages 48–50 of the textbook, sort the following cipher methods according to their suitability for the **Message Confidentiality Level**.",
    buckets: { rendah: "Low Confidentiality Level", tinggi: "Medium & High Confidentiality Level" },
    cards: { c1: "Reverse cipher (no key, quick)", c2: "Pigpen Cipher (simple symbols)", c3: "Caesar Cipher (shift key)", c4: "Rail Fence Cipher (row key)", c5: "Columnar Transposition (word key, most complicated)" },
    explanation: "Messages of low confidentiality are suited to Reverse or Pigpen Cipher, while medium and high confidentiality needs a cipher with a key (Caesar, Rail Fence or Columnar Transposition).",
  },
  "f3-2.1.5-q02": {
    prompt: "Sort each of the following communication situations into **Low**, **Medium** or **High Confidentiality Level** (Examples 2.7, 2.8 and 2.9 in the textbook).",
    buckets: { rendah: "Low Confidentiality", sederhana: "Medium Confidentiality", tinggi: "High Confidentiality" },
    cards: { c1: "Salim sends a note about this afternoon's revision time to a classmate", c2: "A short message about the lunch menu between siblings", c3: "Cikgu Faizal encrypts the file name of the list of selected prefects before assembly day", c4: "A bank officer sends the quarterly income status to the bank's headquarters", c5: "An officer sends information that is classified as top secret" },
    explanation: "Daily revision notes have low confidentiality, the name of the prefect file has medium confidentiality, while the bank's income status and top secret information have high confidentiality.",
  },
  "f3-2.1.5-q03": {
    prompt: "Sort the following considerations for choosing a cipher method according to whether they support choosing **Reverse Cipher** or **Columnar Transposition**.",
    buckets: { rev: "Choose Reverse Cipher", col: "Choose Columnar Transposition" },
    cards: { c1: "The time to encrypt and decrypt is very short in class", c2: "The information is not very important if other people find out", c3: "The information is highly confidential and must not leak to a third party", c4: "There is enough time to build the key table and decrypt" },
    explanation: "Choosing the best cipher depends on two main factors in Examples 2.7–2.9: the confidentiality level of the message and the length of time allocated.",
  },
  "f3-2.1.5-q04": {
    prompt: "Sort the following security characteristics into **Cipher Methods With a Key** or **Cipher Methods Without a Key**.",
    buckets: { berkunci: "Cipher With a Key", tanpa: "Cipher Without a Key" },
    cards: { c1: "Hard for an intruder to decrypt even if the cipher method is known", c2: "Suitable for protecting an organisation's confidential information", c3: "Anyone who recognises the reversal pattern can read the message straight away", c4: "Only suitable for casual messages of low confidentiality" },
    explanation: "Page 50 stresses that cipher methods with a key are safer and harder to break than ciphers without a key.",
  },
  "f3-2.1.5-q05": {
    prompt: "Match the best suggested cipher method to each of the following scenarios.",
    cards: { c1: "A treasure hunt riddle game during a scout camp", c2: "A birthday greeting to a friend", c3: "Sending the end-of-year exam question paper to the head of the subject panel", c4: "Storing the access code of the school database server" },
    explanation: "Exam papers and server access codes have a high confidentiality level that requires Columnar Transposition, while Reverse/Pigpen is enough for casual activities.",
  },
  "f3-2.1.5-q06": {
    prompt: "Referring to Example 2.7 in the textbook, why did Salim and Hock Chuan choose **Reverse cipher** to set the place and time for revision while in class?",
    options: { a: "Because the confidentiality level of the message is low and the encryption/decryption must be done quickly without a key", b: "Because Reverse cipher is the most impossible method to break in the world", c: "Because Reverse cipher uses a 256-bit private key", d: "Because they need to build a five-column table" },
    explanation: "Time in class is short and the information about the revision time has low confidentiality, which makes Reverse cipher the most practical choice.",
  },
  "f3-2.1.5-q07": {
    prompt: "Referring to Example 2.9 in the textbook, a bank branch officer wants to send a highly confidential quarterly income report to the parent bank. Which classical cipher method is most recommended?",
    options: { a: "Columnar Transposition with a secret keyword", b: "Reverse cipher of the whole message without a key", c: "Sending the plaintext without any encryption", d: "Writing in capital letters only" },
    explanation: "For information of high confidentiality, Columnar Transposition is chosen because its column key structure is the most complicated to break.",
  },
  "f3-2.1.5-q08": {
    prompt: "What are the main factors on which a message sender bases the choice of a cipher method (page 48 of the textbook)?",
    options: { a: "The confidentiality level of the message and the situation in which it is used", b: "The brand of the sender's computer keyboard", c: "The length of the message and the number of vowels in it", d: "The colour of the printer ink" },
    explanation: "The sender assesses the confidentiality level of the information (low, medium or high) as well as the situation and time constraints before choosing a matching cipher method.",
  },
  "f3-2.1.5-q09": {
    prompt: "In Activity 2.5, Puan Aminah keeps a list of all the school Wi-Fi passwords in one file. Why is **Pigpen Cipher** LESS suitable for this purpose?",
    options: { a: "Because the Pigpen symbol pattern is easily recognised and decrypted", b: "Because Pigpen Cipher needs a satellite connection", c: "Because Wi-Fi passwords have low confidentiality and do not need to be protected", d: "Because Pigpen Cipher deletes the original file" },
    explanation: "Network passwords have a high confidentiality level; Pigpen Cipher is easily broken as soon as its symbol representation is known.",
  },
  "f3-2.1.5-q10": {
    prompt: "Cikgu Faizal uses Caesar Cipher to encrypt the file name of the list of selected prefects (Example 2.8). What additional step must Cikgu Faizal take care of?",
    options: { a: "Keeping the value of the key K secret from other people", b: "Putting up the value of the key K on the students' notice board", c: "Using the key K = 0 so that the letters do not change", d: "Deleting the names of the prefects from the computer" },
    explanation: "As a symmetric key cipher, the security of Caesar Cipher depends on keeping the key K secret among the authorised parties only.",
  },
  "f3-2.1.6-q01": {
    prompt: "Referring to Example 2.10 in the textbook (Safri's new cipher method uses keys `1` to `6`), if `kunci (k) = 5` is chosen (Uji Minda 2.7 on page 52), what is the sequence of the 6 key numbers in the base table? (Separate with commas, example: `2,3,4,5,6,1`)",
    explanation: "The base table starts with the chosen value of `k`, which is `5`, followed by `6`, and then wraps around to `1, 2, 3, 4`.",
  },
  "f3-2.1.6-q02": {
    prompt: "In Safri's new cipher method (Example 2.10), each key row produces **4 rotated symbols** (`0°, 90°, 180°, 270°`) for 6 keys (`6 × 4 = 24` letters: `A` to `X`). How many last letters remain that are represented specially?",
    explanation: "Of the 26 letters of the Roman alphabet, 24 letters (`A–X`) use the combinations of rotations of the 6 keys, leaving the last `2` letters, `Y` and `Z`.",
  },
  "f3-2.1.6-q03": {
    prompt: "You create a simple number cipher method: each letter is changed to its position in the alphabet (`A=1, B=2, ..., Z=26`) and then the key `K = 10` is added. What is the cipher code for the word `AKU`? (Separate each number with a hyphen `-`)",
    explanation: "`A` = 1 + 10 = `11`, `K` = 11 + 10 = `21`, `U` = 21 + 10 = `31` → `11-21-31`.",
  },
  "f3-2.1.6-q04": {
    prompt: "Based on the same cipher method (`Kedudukan abjad + 10`, meaning alphabet position plus the key), decrypt the code `12-19-20-11-21` back to the original word.",
    explanation: "Subtract 10 from each number: `12-10=2 (B)`, `19-10=9 (I)`, `20-10=10 (J)`, `11-10=1 (A)`, `21-10=11 (K)` → `BIJAK`.",
  },
  "f3-2.1.6-q05": {
    prompt: "A student creates a **two-step combined cipher**: (1) Reverse the word, then (2) Add the key letter `'X'` at the start and `'Z'` at the end. What is the ciphertext for `BUKU`?",
    explanation: "Step 1 reverses `BUKU` to become `UKUB`. Step 2 puts letters on both sides of it to become `XUKUBZ`.",
  },
  "f3-2.1.6-q06": {
    prompt: "Referring to Praktis Komputer 2.1 (page 54 of the textbook), what is the name of the cipher game web application that encrypts messages using **emoji** symbols?",
    explanation: "Praktis Komputer 2.1 introduces Codemoji (`codemoji.org`), which replaces the plaintext characters with emoji symbols based on a key.",
  },
  "f3-2.1.6-q07": {
    prompt: "Referring to page 51 of the textbook, what are the **two main things** that must be emphasised when creating a new cipher method?",
    options: { a: "The advantages and disadvantages of the cipher method to be developed", b: "The price of the paper and the thickness of the pen used", c: "Only the size of the recipient's smartphone screen", d: "Removing the recipient's ability to decrypt the message" },
    explanation: "Every creator of a new cipher needs to assess the advantages (the strength in protecting secrets) and the disadvantages (the risk if the method/key is leaked) of the cipher.",
  },
  "f3-2.1.6-q08": {
    prompt: "The new cipher method created by Safri in Example 2.10 (replacing the letters A–Z with combinations of symbol 1 rotated inside symbol 2) is based on the category:",
    options: { c: "Reverse cipher without a key", d: "Bucket sort" },
    explanation: "Safri replaces each letter with a new graphic symbol based on the key `k` (1–6), so it is a Substitution cipher.",
  },
  "f3-2.1.6-q09": {
    prompt: "Why does combining **two different cipher techniques** (for example Caesar Cipher followed by Rail Fence Cipher) produce a new cipher that is stronger?",
    options: { a: "Because both the identity of the letters and the order of their positions have been changed using two separate keys", b: "Because the recipient no longer needs any key to read the message", c: "Because the ciphertext automatically turns back into plaintext", d: "Because the length of the message becomes zero characters" },
    explanation: "Combining replacement (substitution) and rotation of positions (transposition) doubles the difficulty of analysis for an intruder.",
  },
  "f3-2.1.6-q10": {
    prompt: "Arrange the steps Safri takes to produce and use the new cipher method to propose the name of the Computer Club chairperson (Example 2.10).",
    steps: { s1: "Choose the secret key value k (between 1 and 6) and build the base table of the key order", s2: "Form the representation table for the 26 letters A–Z by rotating Symbol 1 (0°, 90°, 180°, 270°) inside Symbol 2", s3: "Change the candidate's name (plaintext) into ciphertext symbols by referring to the representation table", s4: "Hand over the ciphertext together with the key value k confidentially to the advisor teacher for decryption" },
    explanation: "Safri sets the key `k`, builds the A–Z mapping table with symbol rotations, encrypts the candidate's name, and shares the key with the advisor teacher.",
  },
  "f3-2.1.6-q11": {
    prompt: "If a message is encrypted with **(1) Caesar Cipher** followed by **(2) Rail Fence Cipher**, arrange the correct steps for the recipient to **decrypt** the message.",
    steps: { s1: "Receive the ciphertext and both keys (the Rail Fence row key and the Caesar shift key)", s2: "Do the Rail Fence Cipher decryption first to restore the order of the letter positions", s3: "Do the Caesar Cipher decryption on that result to restore the original letters", s4: "Read the plaintext that has been fully restored" },
    explanation: "Decryption of a layered cipher must be done in the reverse order of its encryption process (decrypt the outer Rail Fence layer first, then the inner Caesar layer).",
  },
  "f3-3.1-b01": {
    prompt: "Door 1: Sort the following characteristics or formulas into the correct algorithm.",
    cards: { c1: "Checks from index 0 one by one in a random list", c2: "Calculates the middle index m = (i + j) // 2 in a sorted list", c3: "Swaps L[j] and L[j+1] using the variable temp", c4: "Distributes items by range into nB = ⌈√n⌉ buckets" },
    explanation: "Each of the four algorithms in Chapter 3 has its own core mechanism.",
  },
  "f3-3.1-b02": {
    prompt: "Door 2: Arrange the binary search steps to find the letter `'F'` (index `5`) in the list of 26 letters `A..Z` (`i = 0`, `j = 25`, Uji Minda 3.8 in the textbook).",
    steps: { s1: "m = (0 + 25) // 2 = 12 ('M'); since 'F' < 'M', set j = 11", s2: "m = (0 + 11) // 2 = 5 ('F'); compare 'F' == L5 ('F')", s3: "Match found! Display 'Item is in the list' and exit the loop" },
    explanation: "At `i=0, j=25`, `m=12` (`'M'`). After `j = 12 - 1 = 11`, the second iteration calculates `m = (0 + 11) // 2 = 5`, which finds `'F'` (index number 5) straight away!",
  },
  "f3-3.1-b03": {
    prompt: "Door 3: Click the line that causes this ascending bubble sort algorithm to fail to swap the values correctly.",
    lines: { "1": "    Set j = 0", "3": "        If L[j] > L[j+1]", "5": "        Calculate j = j + 1", "6": "    Calculate i = i + 1" },
    explanation: "`temp = L[j]; L[j+1] = L[j]; L[j] = temp` makes both `L[j]` and `L[j+1]` hold the original value of `L[j]`, and the original value of `L[j+1]` is lost. The correct order is `temp = L[j]; L[j] = L[j+1]; L[j+1] = temp`.",
  },
  "f3-3.1-b04": {
    prompt: "Door 4: Click the line in the binary search pseudocode that causes the WRONG half of the list to be ignored when `b > Lm`.",
    lines: { "2": "    If b == Lm: Display 'Found' & Exit loop", "3": "    If b < Lm: j = m - 1", "4": "    If b > Lm: j = m + 1" },
    explanation: "When `b > Lm`, it is the START index `i` that must be moved to the right (`i = m + 1`), instead of increasing `j`! The condition `i <= j` is correct; the condition `i < j` in Figure 3.6 of the textbook stops too early.",
  },
  "f3-3.1-b05": {
    prompt: "Door 5: Given the list `[8, 3, 6, 2]`. After the **full first pass (`i = 0`) of bubble sort in ascending order**, what number is at the last index (`L3`)?",
    explanation: "In ascending bubble sort, the first pass is certain to float the largest value, which is `8`, to the very last index (`[3, 6, 2, 8]`).",
  },
  "f3-3.1-b06": {
    prompt: "Door 6: Using the formula nB = ⌈√n⌉ (the ceiling of the square root of n), how many buckets nB are needed to sort **30 items** using bucket sort?",
    explanation: "√30 ≈ 5.477. Its ceiling (rounded up) is `6` buckets.",
  },
  "f3-3.1-b07": {
    prompt: "Door 7: Given the list `L = [14, 29, 7, 45, 19, 33]`. How many `Li == T` comparisons take place in a **linear search** to find `T = 45`?",
    explanation: "The checks are made on `14` (1st), `29` (2nd), `7` (3rd), and `45` (4th, index `3`), a total of `4` comparisons.",
  },
  "f3-3.1-b08": {
    prompt: "Door 8: Select ALL the TRUE statements about the comparison between search and sort.",
    options: { a: "Binary search must be done on a list that has been sorted", b: "Linear search can be used on a list that has not been sorted", c: "Bucket sort is suitable for large lists and combines internal sorting in each bucket", d: "Bubble sort does not use any repetition loops" },
    explanation: "Bubble sort uses two nested loops, so the statement that it uses no loop is false. The other three statements are true.",
  },
  "f3-3.1-b09": {
    prompt: "Door 9: A librarian separates 800 new books onto 10 trolleys by DDC hundreds number (`000–900`), then arranges the books on each trolley in ascending number order. What combination of techniques is used?",
    options: { a: "A combination of two sort techniques: Bucket sort followed by Bubble sort", b: "A combination of two search techniques: Linear search followed by Binary search", c: "Linear search only", d: "Binary search only" },
    explanation: "Distributing 800 books to 10 range trolleys is bucket sort, and arranging the order of the books on each trolley is bubble sort. The number of trolleys (10) is set by the DDC hundreds classes, not by the formula nB = ⌈√n⌉.",
  },
  "f3-3.1-b10": {
    prompt: "Door 10: Given `L = [5, 10, 15, 20, 25, 30, 35, 40, 45]` (`i = 0, j = 8`). When searching for `b = 40` with binary search, what is the sequence of middle items `Lm` that are checked?",
    options: { a: "25 (index 4) → 35 (index 6) → 40 (index 7)", c: "25 (index 4) → 10 (index 1) → 40 (index 7)", d: "45 (index 8) → 40 (index 7)" },
    explanation: "1) `m=(0+8)//2=4` (`25`); `40>25` → `i=5`. 2) `m=(5+8)//2=6` (`35`); `40>35` → `i=7`. 3) `m=(7+8)//2=7` (`40`), found!",
  },
  "f3-3.1-b11": {
    prompt: "Door 11: In the linear search flowchart (Figure 3.4), when is the message `'Item tiada dalam senarai'` (item is not in the list) displayed?",
    options: { a: "When `i >= n`, that is when all items have been checked without a match", b: "As soon as the first item `L0` is not the same as `T`", c: "Every time `Li == T` is No, before `i` is increased by 1 and the loop repeats", d: "When `Li == T` is Yes" },
    explanation: "The not found message can only be displayed after the whole list (`i = 0` to `n - 1`) has been checked and `i` reaches `n`.",
  },
  "f3-3.1.1-q01": {
    prompt: "Sort the following characteristics into the **Linear Search** or **Binary Search** method (pages 63–68 of the textbook).",
    cards: { c1: "Items in the list do NOT need to be sorted first", c2: "Checks one by one starting from the first item in the list", c3: "Suitable for lists with a small number of items", c4: "Items in the list MUST be sorted in ascending order first", c5: "Compares the search item with the item in the middle of the list (two-way decision)", c6: "More efficient and time-saving for lists with many items" },
    explanation: "Linear search checks sequentially through a small random list, while binary search divides a sorted list in two for fast searching on a large scale.",
  },
  "f3-3.1.1-q02": {
    prompt: "Sort the following characteristics into the **Bubble Sort** or **Bucket Sort** method (pages 69–72 of the textbook).",
    cards: { c1: "Compares two adjacent items and swaps them if they are in the wrong order", c2: "Suitable for lists with a small number of items", c3: "Separates items into several buckets according to category ranges first", c4: "Suitable for sorting lists that have a very large number of items", c5: "Items in each bucket are sorted separately before being combined again" },
    explanation: "Bubble sort compares pairs of adjacent items (suitable for small lists), while bucket sort distributes items according to bucket ranges (suitable for large lists).",
  },
  "f3-3.1.1-q03": {
    prompt: "Sort the following everyday situations into the category **Search** or **Sort**.",
    buckets: { search: "Search", sort: "Sort" },
    cards: { c1: "Erina looks for mangoes along the sales area of a supermarket", c2: "Shalina opens the middle page of a telephone directory to look for the name James", c3: "A postman separates letters at the post office by state", c4: "A teacher arranges the list of students' names in a class in alphabetical order from A to Z" },
    explanation: "Search finds a particular item in a list, while sort arranges items in order or by category.",
  },
  "f3-3.1.1-q04": {
    prompt: "Referring to Figure 3.1 in the textbook, sort the following algorithm techniques according to the most suitable list size.",
    buckets: { sedikit: "List With Few Items", banyak: "List With Many Items" },
    explanation: "Figure 3.1 summarises that linear search and bubble sort are suitable for lists with few items, while binary search and bucket sort are suitable for lists with many items.",
  },
  "f3-3.1.1-q05": {
    prompt: "In Example 3.3 (`[12, 30, 35, 39, 42, 48, 50, 53, 62]`, the middle item is `42`), sort the correct binary search actions according to the value of the item being searched for.",
    buckets: { kiri: "Ignore 42 and all items to its RIGHT", kanan: "Ignore 42 and all items to its LEFT" },
    cards: { c1: "Searching for the number 35 (35 < 42)", c2: "Searching for the number 12 (12 < 42)", c3: "Searching for the number 50 (50 > 42)", c4: "Searching for the number 62 (62 > 42)" },
    explanation: "If the search value is smaller than the middle item (42), ignore 42 and everything to its right; if it is larger, ignore 42 and everything to its left.",
  },
  "f3-3.1.1-q06": {
    prompt: "In computing (fact note on page 66 of the textbook), what is the index value of the **first item** in a list?",
    explanation: "The index of a list always starts with `0`, so a list of 9 items has indexes `0` to `8`.",
  },
  "f3-3.1.1-q07": {
    prompt: "In binary search, if the midpoint calculation gives a decimal number such as `2.5` (for example `(0 + 5) / 2`), which index does the computer read?",
    options: { a: "Index 2", b: "Index 3", c: "Index 5", d: "The computer stops with an error" },
    explanation: "The fact note on page 66 states that a midpoint with a decimal is read by the computer as the smallest whole number for that index. So `2.5` is read as index `2`, not rounded up to `3`, and no error occurs.",
  },
  "f3-3.1.1-q08": {
    prompt: "Referring to Example 3.5 in the textbook, given the list `[4, 1, 9, 5, 3]`. What is the order of the list after the first and second comparisons using **bubble sort in descending order**?",
    explanation: "For descending order, a pair is swapped if the left item is smaller. First comparison: `4 > 1`, no swap. Second comparison: `1 < 9`, so 1 and 9 swap places to give `4, 9, 1, 5, 3`. Swapping 4 and 1 is the condition for ascending order, and 9 cannot jump to the front in only two comparisons.",
  },
  "f3-3.1.1-q09": {
    prompt: "What are the two main **similarities** between *search* algorithms and *sort* algorithms according to Figure 3.1 in the textbook?",
    options: { a: "Both need a list and an algorithm", b: "Both must sort items in descending order", c: "Both need a list that has already been sorted", d: "Both need a search target value T" },
    explanation: "Figure 3.1 states that the similarities between search and sort are that both need a list of data and need the steps of an algorithm. The target value T is only needed by search, a sorted list is only compulsory for binary search, and sort can arrange in ascending or descending order.",
  },
  "f3-3.1.1-q10": {
    prompt: "Cikgu Indra needs to arrange a list of names of 150 Form 3 students according to their percentage exam marks (Uji Kendiri 3.1 Question 3). Which sorting technique is most suitable?",
    explanation: "This task is sorting (sort), so linear search and binary search are not suitable. Among the sort techniques, bubble sort is suitable for small lists, while bucket sort is more efficient for lists with many items such as 150 mark records (distributed by grade/tens ranges).",
  },
  "f3-3.1.2-i-q01": {
    prompt: "Referring to Figure 3.3 in the textbook, arrange the lines of the **linear search** pseudocode to find the search value `T` in a list `L` that has `n = 10` items.",
    steps: { s1: "Start & Set list L, n = 10, i = 0", s2: "Enter the search value T", s3: "for i < n: If Li == T, display 'Item is in the list' and skip to End", s4: "    Else, calculate i = i + 1 and End if", s5: "If i >= n, display 'Item is not in the list'", s6: "End" },
    explanation: "Linear search starts with `i = 0`, reads `T`, checks `Li == T` while increasing `i = i + 1` as long as `i < n`, and displays that the item is not there if `i >= n`.",
  },
  "f3-3.1.2-i-q02": {
    prompt: "Referring to Figure 3.2 in the textbook, arrange the algorithm steps of the **linear search** process in natural language.",
    steps: { s1: "Start with the first item in the list", s2: "Compare the search item with the current item in the list", s3: "If the value of the search item is the same as the current item, stop the search", s4: "If not the same, repeat the comparison with the next item in the list", s5: "End the search when the item is found or all items have been checked" },
    explanation: "The linear search algorithm checks item by item in sequence until a match is found or the list ends. The 'if the same' and 'if not the same' steps are two branches of the same comparison, so both branches can be written in any order.",
  },
  "f3-3.1.2-i-q03": {
    prompt: "Arrange the flow of the linear search flowchart (Figure 3.4) **in the order of execution for a failed search** (the value `T` is not in the list), starting from the input of the search value `T`.",
    steps: { s1: "Input: Enter the search value T", s2: "Loop condition: Is i < n?", s3: "If Yes (i < n): Check the condition, is Li == T?", s4: "If No (Li != T): Carry out the process i = i + 1 and return to the condition i < n?", s5: "If No (i < n is false, that is i >= n): Display 'Item is not in the list' and END" },
    explanation: "As long as `i < n` and `Li != T`, the index `i` is increased by 1 and the flow goes back to the condition `i < n?`. In a failed search, the exit through the No branch of `i < n?` happens last, that is after all items have been checked and `i` reaches `n`.",
  },
  "f3-3.1.2-i-q04": {
    prompt: "Referring to Activity 3.3 in the textbook (`L = [1.3, 3.7, 4.8, 1.5, 2.5]`, search item `T = 1.5`), arrange the desk check trace of linear search until the item is found.",
    steps: { s1: "Compare 1.3 with T → not the same, calculate i = i + 1", s2: "Compare 3.7 with T → not the same, calculate i = i + 1", s3: "Compare 4.8 with T → not the same, calculate i = i + 1", s4: "Compare 1.5 with T → the same, display 'Item is in the list' and stop" },
    explanation: "The value `1.5` is in the 4th position, which is index `i = 3`, so 4 comparisons take place from `i = 0` to `i = 3`.",
  },
  "f3-3.1.2-i-q05": {
    prompt: "Arrange the linear search pseudocode to find a student's name `namaCari` in a list of 5 prefects `P`.",
    steps: { s1: "Start & Set list P = ['Ali', 'Bala', 'Chong', 'Devi', 'Ema']", s2: "Set n = 5 and i = 0", s3: "Enter namaCari", s4: "for i < n: If Pi == namaCari, display 'Found' and exit the loop; Else, calculate i = i + 1", s5: "If i >= n, display 'Name not found' and End" },
    explanation: "The same linear search structure is used whether the items in the list are numbers or name text. Setting `n` and `i` and entering `namaCari` do not depend on each other, so those two steps can swap order as long as they happen before the loop.",
  },
  "f3-3.1.2-i-q06": {
    prompt: "In the linear search pseudocode of Example 3.7 (page 74 of the textbook), what do the four variables `L`, `T`, `i` and `n` represent?",
    options: { a: "L = list, T = search value, i = index, n = number of items", b: "L = list, T = number of items, i = current item, n = search value", c: "L = column, T = search value, i = sorting, n = index number", d: "L = list, T = last index, i = input, n = middle value" },
    explanation: "The fact note on page 74 explains `L` (List), `T` (Target), `i` (index) and `n` (number of items).",
  },
  "f3-3.1.2-i-q07": {
    prompt: "Referring to Uji Minda 3.6 (page 75 of the textbook) for the list `L = [10, 82, 5, 18, 27, 15, 44, 100, 42, 99]`, what output is displayed if `T = 90`?",
    options: { a: "Item is not in the list", b: "Item is in the list", d: "No output is displayed" },
    explanation: "The number `90` does not exist in list `L`. After 10 checks, `i` reaches `10` (`i >= n`) and then displays `'Item tiada dalam senarai'` (item is not in the list).",
  },
  "f3-3.1.2-i-q08": {
    prompt: "Based on the list `L = [10, 82, 5, 18, 27, 15, 44, 100, 42, 99]` (Uji Minda 3.6 Question 2), how many `Li == T` comparison checks take place when searching for `T = 44`?",
    options: { a: "7 times", b: "6 times", c: "10 times", d: "1 time" },
    explanation: "`44` is the 7th item (index `6`). The checks take place on `10 (0), 82 (1), 5 (2), 18 (3), 27 (4), 15 (5), 44 (6)`, which is 7 times.",
  },
  "f3-3.1.2-i-q09": {
    prompt: "What is the function of the statement `i = i + 1` in the linear search flowchart?",
    options: { a: "Moves the index to the next item in the list", b: "Adds 1 to the search value T before it is compared again", c: "Swaps the positions of two adjacent items in the list", d: "Calculates the middle index for the next half of the list" },
    explanation: "The statement `i = i + 1` is executed when the current item does not match yet, and the search then moves one step to the next index. The value of `T` does not change, swapping adjacent items is bubble sort, and the middle index is binary search.",
  },
  "f3-3.1.2-i-q10": {
    prompt: "When does the worst case (the maximum number of checks) happen in the **linear search** algorithm?",
    options: { a: "The item is at the end of the list or is not in the list", b: "The item is at index 0, the first item in the list", c: "The item is exactly in the middle of a list that is already sorted in ascending order", d: "The list has already been sorted in ascending order before the search starts" },
    explanation: "If the item is at the end of the list or does not exist, linear search has to check all `n` items one by one.",
  },
  "f3-3.1.2-ii-q01": {
    prompt: "Referring to Figure 3.6 in the textbook, if a list `L` contains `n = 26` items (`A` to `Z`) and the first index is `i = 0`, what is the starting value of the last index `j` (`j = n - 1`)?",
    explanation: "Since the index starts at `0`, the last index `j` for 26 items is `26 - 1 = 25`.",
  },
  "f3-3.1.2-ii-q02": {
    prompt: "Given the sorted list `L = [10, 20, 30, 40, 50, 60, 70]` (Activity 3.4 in the textbook, 7 items: `i = 0`, `j = 6`). What is the **value of the middle item `Lm`** in the first check?",
    explanation: "Middle index `m = (0 + 6) / 2 = 3`. The item at index `3` is `40`.",
  },
  "f3-3.1.2-ii-q03": {
    prompt: "Based on the list `L = [10, 20, 30, 40, 50, 60, 70]` (`i = 0, j = 6, m = 3, L3 = 40`), if we are searching for `b = 30`, what is the new value of `j` after the first check (`j = m - 1`)?",
    explanation: "Since `30 < 40` (`b < Lm`), the right half is ignored by updating `j = m - 1 = 3 - 1 = 2`.",
  },
  "f3-3.1.2-ii-q04": {
    prompt: "Referring to Uji Kendiri 3.1 Question 2: given the list `[6, 8, 10, 12, 14, 16, 18, 20]` (`i = 0`, `j = 7`). What is the middle index `m = (0 + 7) // 2` in the first iteration?",
    explanation: "`(0 + 7) / 2 = 3.5`; the computer takes the smallest whole number, which is index `3` (`L3 = 12`).",
  },
  "f3-3.1.2-ii-q05": {
    prompt: "A binary search looks for the number `14` in `L = [6, 8, 10, 12, 14, 16, 18, 20]`. The first middle index is `m = 3`, where `L3 = 12`. Because `14 > 12`, the value of `i` is updated using `i = m + 1`. What is the new value of `i`?",
    explanation: "When `b > Lm` (`14 > 12`), the middle item and everything to its left are ignored through `i = m + 1 = 3 + 1 = 4`.",
  },
  "f3-3.1.2-ii-q06": {
    prompt: "In Example 3.3 in the textbook (`L = [12, 30, 35, 39, 42, 48, 50, 53, 62]`, searching for `35`), how many times is a middle item comparison made until `35 == 35` is found?",
    explanation: "Check 1: compare `35` with `42` (`m=4`). Check 2: compare `35` with `30` (`m=1`). Check 3: compare `35` with `35` (`m=2`), done in `3` checks!",
  },
  "f3-3.1.2-ii-q07": {
    prompt: "Complete the index update operator in the binary search pseudocode when the search value is smaller than the middle item (`Jika b < Lm`):\n\n`j = m ____ 1`",
    explanation: "If `b < Lm`, the right boundary `j` is reduced to the left side of the middle index through `j = m - 1`.",
  },
  "f3-3.1.2-ii-q08": {
    prompt: "What condition MUST a list meet before the **binary search** algorithm can be carried out?",
    options: { a: "The items in the list must already be sorted", b: "The items must be arranged completely at random", c: "The number of items in the list must be an even number", d: "The list must contain fewer than 100 items" },
    explanation: "Step 1 of the binary search algorithm (Figure 3.5) states that the items in the list must be sorted first (for example in ascending order). The number of items can be odd or even because the middle index is rounded down, and binary search is most useful for large lists.",
  },
  "f3-3.1.2-ii-q09": {
    prompt: "In the binary search pseudocode (Figure 3.6), what control structure is found inside the `while` loop?",
    options: { a: "Nested selection control structure", b: "Sequence control structure only", c: "Nested repetition control structure (a loop inside a loop)", d: "Single selection control structure (one `Jika` only)" },
    explanation: "Inside the `while` loop, binary search uses nested selection: `Jika b == Lm`, and inside `Jika tidak` there is `Jika b < Lm` (`j = m - 1`) or `b > Lm` (`i = m + 1`). A nested loop is a characteristic of bubble sort, not binary search.",
  },
  "f3-3.1.2-ii-q10": {
    prompt: "Which of the following everyday situations applies the principle of **binary search** (page 77 of the textbook)?",
    options: { a: "Opening the middle part of a dictionary to look for a word", b: "Checking every messy shirt in a basket one by one", c: "Reading every line of a receipt from top to bottom to look for a price", d: "Arranging plates by size from small to large" },
    explanation: "Dictionaries and telephone directories are already arranged alphabetically, which allows the search to start in the middle and ignore half of the pages at every step.",
  },
  "f3-3.1.2-ii-q11": {
    prompt: "Why is binary search much faster than linear search when searching for one record in a list of **1,000 items that has been sorted**?",
    options: { a: "Each comparison discards half of the remaining list", b: "Binary search jumps straight to the last index of the list", c: "Binary search checks two adjacent items at the same time from the left", d: "Binary search does not need a loop or index variables" },
    explanation: "Repeated halving reduces 1,000 items to ~500 → 250 → 125 ... until it is done in only around 10 comparisons!",
  },
  "f3-3.1.2-ii-q12": {
    prompt: "What happens if the condition `b == Lm` is **Yes** in the binary search flowchart (Figure 3.7)?",
    options: { a: "The message 'Item is in the list' is displayed and the search ends", b: "The value of `j` is updated to `m - 1` and the loop continues", c: "The value of `i` is updated to `m + 1` and the loop continues", d: "All the items are sorted again using bubble sort" },
    explanation: "When the search item `b` is the same as the middle item `Lm`, the search has succeeded, so the message is displayed and the algorithm ends.",
  },
  "f3-3.1.3-i-q01": {
    prompt: "Referring to Figure 3.10 in the textbook, arrange the three steps for swapping positions (`swap`) between `L[j]` and `L[j+1]` using a temporary variable `temp`. (`L[j+1]` is the item at index `j + 1`, that is the item to the right of `L[j]`.)",
    explanation: "The original value of `L[j]` is first stored in `temp`, then `L[j]` is filled with the value of `L[j+1]`, and finally `L[j+1]` takes the original value from `temp`.",
  },
  "f3-3.1.3-i-q02": {
    prompt: "Arrange the lines of the complete pseudocode for **bubble sort in ascending order** (Figure 3.10 & Figure 3.25 in the textbook).",
    steps: { s1: "Start & Set list L, n = number of items, i = 0, temp = 0", s2: "for i < n - 1: Set j = 0", s3: "    for j < n - i - 1: If L[j] > L[j+1], swap positions using temp", s4: "        Calculate j = j + 1", s5: "    Calculate i = i + 1", s6: "Display the list and End" },
    explanation: "The outer loop `for i < n - 1` controls the number of iteration passes, while the inner loop `for j < n - i - 1` compares the adjacent pair `L[j]` and `L[j+1]`.",
  },
  "f3-3.1.3-i-q03": {
    prompt: "Referring to Figure 3.9 in the textbook, arrange the algorithm steps of the **bubble sort** process in natural language.",
    steps: { s1: "Check and compare the first item with the second item in the list", s2: "If the two items are not in order, swap their positions", s3: "Continue comparing the next pairs of adjacent items until the last pair of items", s4: "Repeat the whole checking pass until all items in the list are in the correct order" },
    explanation: "Like light bubbles rising to the surface of water, each iteration moves an extreme value to the end of the list.",
  },
  "f3-3.1.3-i-q04": {
    prompt: "Trace the changes to the list `[7, 2, 5, 4]` during the **first pass (`i = 0`) of bubble sort in ascending order**.",
    steps: { s1: "Compare 7 and 2 (7 > 2, swap) → [2, 7, 5, 4]", s2: "Compare 7 and 5 (7 > 5, swap) → [2, 5, 7, 4]", s3: "Compare 7 and 4 (7 > 4, swap) → [2, 5, 4, 7]" },
    explanation: "The first pass compares the pairs at `j = 0`, `j = 1` and `j = 2` in order. Each time `7` is larger than its neighbour, it is swapped to the right, so by the end of the first pass (`i = 0`) the largest number `7` has floated to the rightmost position `[2, 5, 4, 7]`.",
  },
  "f3-3.1.3-i-q05": {
    prompt: "Referring to the analogy in Uji Minda 3.10 (page 83 of the textbook): you have **a glass of milk** and **a cup of coffee**. Arrange the steps to swap the contents of the two containers using one **empty container (`temp`)**.",
    steps: { s1: "Pour the milk from the glass into the temporary empty container (temp)", s2: "Pour the coffee from the cup into the glass that is now empty", s3: "Pour the milk from the temporary container (temp) into the cup" },
    explanation: "The analogy of the glass of milk and the cup of coffee explains why the `temp` variable must be used so that the first value is not overwritten and lost.",
  },
  "f3-3.1.3-i-q06": {
    prompt: "In the bubble sort pseudocode, what is the role of the variable `temp`?",
    options: { a: "Stores one value temporarily while two items are swapped", b: "Calculates the total of all the numbers in the list", c: "Stores the number of buckets needed in bucket sort", d: "Stores the index of the midpoint of the list in binary search" },
    explanation: "`temp` (short for *temporary*) holds the value of `L[j]` for a while when two adjacent items are swapped, so that the value is not lost and the two items do not become the same value.",
  },
  "f3-3.1.3-i-q07": {
    prompt: "Which comparison condition is used in bubble sort to sort numbers in **ascending order** compared with **descending order**?",
    options: { a: "Ascending order swaps if `L[j] > L[j+1]`; descending order swaps if `L[j] < L[j+1]`", b: "Ascending order swaps if `L[j] < L[j+1]`; descending order swaps if `L[j] > L[j+1]`", c: "Both use `L[j] == L[j+1]`", d: "Ascending order does not use any comparison condition" },
    explanation: "For ascending order (small to large), the larger value on the left (`L[j] > L[j+1]`) is pushed to the right; for descending order, the smaller value on the left (`L[j] < L[j+1]`) is swapped.",
  },
  "f3-3.1.3-i-q08": {
    prompt: "Referring to Uji Minda 3.9 (page 82 of the textbook): what happens in bubble sort if there are **two adjacent items with the same value** (for example `27.2` and `27.2`)?",
    options: { a: "Both items stay in their original positions", b: "One of the values is deleted from the list", c: "The algorithm stops with a run-time error", d: "The two values are added together to become one item" },
    explanation: "The swap condition `>` (or `<`) is False because `27.2 > 27.2` is False, so no swap takes place. Both items stay in their own positions and the comparison moves on to the next pair without any error.",
  },
  "f3-3.1.3-i-q09": {
    prompt: "How many `for` loops are used in the bubble sort flowchart (Figure 3.11 in the textbook)?",
    options: { a: "Two nested `for` loops", b: "One `for` loop only", c: "Two separate `for` loops, one after the other", d: "Three nested `for` loops" },
    explanation: "Bubble sort uses two nested loops: the outer loop `i < n - 1` for the iteration passes and the inner loop `j < n - i - 1` for comparing adjacent pairs. Two separate loops (distribute, then sort each bucket) is the pattern of bucket sort.",
  },
  "f3-3.1.3-i-q10": {
    prompt: "For a list `L` that has `n = 6` items, what is the maximum number of passes of the outer loop `for i < n - 1`?",
    options: { a: "5 passes", b: "6 passes", c: "3 passes", d: "12 passes" },
    explanation: "`n - 1 = 6 - 1 = 5`. The index `i` runs from `0` to `4`, which is 5 passes.",
  },
  "f3-3.1.3-ii-q01": {
    prompt: "Referring to Figure 3.12 in the textbook, arrange the five algorithm steps of the **bucket sort** process in the correct order.",
    steps: { s1: "Create several empty buckets to store items temporarily", s2: "Determine the category range for each bucket", s3: "Put each item from the list into a bucket based on the set range", s4: "Sort the items inside each bucket separately", s5: "Combine all the sorted items from the buckets and put them back into the list" },
    explanation: "Bucket sort does two levels of sorting: distribution by bucket range followed by sorting inside each bucket before they are combined again.",
  },
  "f3-3.1.3-ii-q02": {
    prompt: "Referring to Figure 3.13 in the textbook, arrange the outline of the **bucket sort** pseudocode.",
    steps: { s1: "Start & Set list L, senaraiBaharu[], n = number of items, nB = number of buckets", s2: "Create empty buckets and set i = 0", s3: "for i < n: Put senarai[i] into a Bucket according to the range, calculate i = i + 1", s4: "Set j = 0; for j < nB: If Baldi[j] is not empty, sort the items inside it; calculate j = j + 1", s5: "Combine and put the items into senaraiBaharu[], display senaraiBaharu[] and End" },
    explanation: "The first loop (`i < n`) distributes the items into the buckets; the second loop (`j < nB`) sorts each non-empty bucket before they are combined and displayed.",
  },
  "f3-3.1.3-ii-q03": {
    prompt: "Based on Activity 3.7 (modified): sort the list `[2, 9, 4, 6, 7, 1, 5, 3, 8]` in **descending order** using bucket sort. For 9 items, the number of buckets is nB = ⌈√9⌉ = 3 (Bucket 1: range `7–9`, Bucket 2: range `4–6`, Bucket 3: range `1–3`). Arrange the steps to carry it out.",
    steps: { s1: "Prepare Bucket 1 (range 7–9), Bucket 2 (range 4–6) and Bucket 3 (range 1–3)", s2: "Distribute the items: Bucket 1 receives [9, 7, 8]; Bucket 2 receives [4, 6, 5]; Bucket 3 receives [2, 1, 3]", s3: "Sort in descending order inside each bucket: [9, 8, 7], [6, 5, 4] and [3, 2, 1]", s4: "Combine Bucket 1, Bucket 2 and Bucket 3 into [9, 8, 7, 6, 5, 4, 3, 2, 1]" },
    explanation: "Three buckets are used because ⌈√9⌉ = 3. For an overall descending order, the bucket with the highest value range is combined first, and each bucket is sorted in descending order before being combined.",
  },
  "f3-3.1.3-ii-q04": {
    prompt: "Based on Example 3.6 in the textbook (modified to 9 letters): sort `[H, C, D, A, F, G, B, E, I]` in ascending order using bucket sort. For 9 items, the number of buckets is nB = ⌈√9⌉ = 3. Arrange the processes that take place.",
    steps: { s1: "Set 3 buckets: Bucket 1 (A–C), Bucket 2 (D–F) and Bucket 3 (G–I)", s2: "Put in the items by range: [C, A, B], [D, F, E] and [H, G, I]", s3: "Sort each bucket with bubble sort: [A, B, C], [D, E, F] and [G, H, I]", s4: "Combine all the buckets again into [A, B, C, D, E, F, G, H, I]" },
    explanation: "Dividing 9 letters into ⌈√9⌉ = 3 letter ranges makes the sorting inside each bucket much shorter before all the buckets are combined again.",
  },
  "f3-3.1.3-ii-q05": {
    prompt: "Arrange the actions in the second loop of the bucket sort flowchart (`j < nB?`, Figure 3.14) to check each bucket.",
    steps: { s1: "Set the first bucket index j = 0", s2: "Check the loop condition: Is j < nB?", s3: "If Yes: Check whether Baldi[j] is empty. If not empty, sort the items inside Baldi[j]", s4: "Increase the bucket counter j = j + 1 and go back to the condition j < nB?", s5: "When j < nB is No, combine the items into senaraiBaharu[] and display" },
    explanation: "Each bucket is checked to see whether it is empty; a bucket that has items is sorted before moving on to the next bucket.",
  },
  "f3-3.1.3-ii-q06": {
    prompt: "Referring to the formula on page 87 of the textbook, nB = ⌈√n⌉ (that is, the ceiling of the square root of n), how many buckets nB are needed for a list containing **15 items** (Example 3.10)?",
    options: { a: "4 buckets", b: "3 buckets", c: "15 buckets", d: "8 buckets" },
    explanation: "√15 ≈ 3.873. Its ceiling (rounded up to an integer) is 4, so nB = 4 buckets. Rounding down gives 3, while 15 and 8 do not use the square root at all.",
  },
  "f3-3.1.3-ii-q07": {
    prompt: "Using the formula nB = ⌈√n⌉ (the ceiling of the square root of n, page 87 of the textbook), how many buckets are there for a list containing **20 items**?",
    options: { a: "5 buckets", b: "4 buckets", c: "10 buckets", d: "20 buckets" },
    explanation: "√20 ≈ 4.472, and its ceiling (rounded up) is `5` buckets, as in the example on page 87. Rounding down gives 4, while 10 and 20 do not use the square root.",
  },
  "f3-3.1.3-ii-q08": {
    prompt: "How many times does the sorting process take place in the **bucket sort** algorithm according to page 86 of the textbook?",
    options: { a: "Twice (bucket ranges, then inside each bucket)", b: "Only once, when the items are distributed into the buckets", c: "None, because bucket sort is a search algorithm", d: "Three times (bucket ranges, inside the buckets, and when combined)" },
    explanation: "The first sorting distributes the items into the bucket ranges; the second sorting arranges the items inside each bucket (for example using bubble sort). The combining step only joins buckets that are already in order, so it is not a third sorting.",
  },
  "f3-3.1.3-ii-q09": {
    prompt: "Why does the note on page 86 state that **bucket sort needs to be used together with another sort** (such as bubble sort)?",
    options: { a: "The items inside the same bucket are still not in order", b: "Bucket sort cannot accept whole numbers", c: "Each bucket can only hold one item", d: "Empty buckets need to be filled with items from other buckets" },
    explanation: "Distribution into buckets only groups the ranges (for example A–C gives `[C, A, B]`), so a sorting method such as bubble sort is needed to arrange `[A, B, C]`.",
  },
  "f3-3.1.3-ii-q10": {
    prompt: "In the bucket sort pseudocode (Figure 3.13), what is done when `Baldi[j]` is found to be **empty**?",
    options: { a: "That bucket is not sorted; `j = j + 1` is carried out straight away", b: "The algorithm stops because an empty bucket is a run-time error", c: "All the other buckets are also emptied before being combined", d: "The value 0 is forced into that bucket" },
    explanation: "Step 12.1 states `Jika Baldi[j] kosong: Kira j = j + 1` to go straight on to check the next bucket.",
  },
  "f3-3.1.4-i-q01": {
    prompt: "Referring to Example 3.11 in the textbook (Melanie's pseudocode only checks the first value again and again without stopping), click the line that causes `i` never to increase to the next item.",
    lines: { "0": "Set i = 0, n = 12, T = 8", "2": "    If Li == T: Display T and Exit loop", "3": "    Else: Calculate n = n + 1", "4": "End" },
    explanation: "The `Jika tidak` branch increases `n`, not `i`. So `i` stays at `0`, the first item `L0` is checked again and again, and the condition `i < n` is always true because `n` keeps increasing (an endless loop). The line should be `Jika tidak: Kira i = i + 1`.",
  },
  "f3-3.1.4-i-q02": {
    prompt: "Referring to Example 3.11 in the textbook (Melanie wants to display the search value `T`, which is `8`, when it is found, but by mistake displays the number of items `12`), click the line that has the error.",
    lines: { "0": "Enter a search value T", "2": "    If Li == T", "3": "        Display n", "4": "        Exit loop", "5": "    Else: Calculate i = i + 1" },
    explanation: "`n` represents the number of items in the list (`12`). The 4th line should be `Papar T` because `T` is the search value that was found.",
  },
  "f3-3.1.4-i-q03": {
    prompt: "Referring to Example 3.11 in the textbook: Melanie wants the user to give the search value `T` before the search starts, but the check `Li == T` in the loop is made with a `T` that does not have a value yet. Click the line that causes this error.",
    lines: { "0": "Declare variables i, n, T", "1": "Set i = 0, n = 12", "2": "Display T", "4": "    If Li == T: Display T and Exit loop", "5": "    Else: Calculate i = i + 1" },
    explanation: "The line `Papar T` is an output instruction, so `T` is only displayed and never receives a value. The line should be `Masukkan satu nilai carian T` (input) so that `Li == T` has a target value before the loop starts.",
  },
  "f3-3.1.4-i-q04": {
    prompt: "Dayang Arni's binary search pseudocode (Activity 3.8 in the textbook) has been partly corrected: the input `nilaiCari` and the line `nilaiTengah = L[indeksTengah]` have been added. Click the line that still wrongly uses the assignment operator `=` instead of the comparison operator `==`.",
    lines: { "0": "Enter nilaiCari", "1": "Set indeksAwal = 0, indeksAkhir = n - 1", "5": "    If nilaiTengah = nilaiCari", "6": "        Display nilaiCari & Exit loop", "7": "    If nilaiCari < nilaiTengah: indeksAkhir = indeksTengah - 1", "8": "    If nilaiCari > nilaiTengah: indeksAwal = indeksTengah + 1" },
    explanation: "In a selection condition `Jika`, an equality comparison must be written `Jika nilaiTengah == nilaiCari` and not `=`. The `=` sign on the other lines is a correct assignment of a value.",
  },
  "f3-3.1.4-i-q05": {
    prompt: "Click the line that has a **binary search direction logic error** when the search value `b` is smaller than `Lm`.",
    lines: { "1": "    Set m = (i + j) // 2", "2": "    If b == Lm: Display 'Found' & Exit loop", "3": "    If b < Lm: Calculate i = m + 1", "4": "    If b > Lm: Calculate i = m + 1" },
    explanation: "When `b < Lm`, the search should move to the LEFT half with `Kira j = m - 1`, instead of moving `i = m + 1` to the right. The last line (`b > Lm`: `i = m + 1`) is already correct because the left half is ignored when the search value is larger. The condition `i <= j` is also correct; the condition `i < j` in Figure 3.6 of the textbook stops before the last remaining item is checked.",
  },
  "f3-3.1.4-i-q06": {
    prompt: "Referring to Uji Minda 3.14 (page 94 of the textbook): the list `L` has `n = 12` items (indexes `0` to `11`). Click the line that causes access past the index limit of the list (`L12` does not exist).",
    lines: { "0": "Set list L (12 items, indexes 0 to 11)", "1": "Set i = 0, n = 12", "2": "Enter a search value T", "4": "    If Li == T: Display T and Exit loop", "5": "    Else: Calculate i = i + 1" },
    explanation: "Changing `for i < n` to `for i <= n` makes the loop try to check `L12` when `i = 12`, whereas the last index is only `11`!",
  },
  "f3-3.1.4-i-q07": {
    prompt: "Click the line that contains an error in the declaration of the first index of the list, so that the first item (`L0`) is missed by the search.",
    lines: { "0": "Set list L = [15, 22, 38, 41, 59]", "1": "Set n = 5", "2": "Set i = 1", "3": "Enter the search value T", "5": "    If Li == T: Display 'Found' and Exit loop", "6": "    Else: Calculate i = i + 1" },
    explanation: "List indexes start with `0`. Starting with `Setkan i = 1` means that the first item `15` at `L0` is never checked.",
  },
  "f3-3.1.4-i-q08": {
    prompt: "What are the two main checking techniques stated on page 90 of the textbook for detecting errors in pseudocode and flowcharts?",
    options: { a: "Desk check and step-by-step check", b: "Syntax check and automatic spelling check", c: "Alpha testing by the programmer and beta testing by users", d: "Decomposition technique and pattern recognition technique" },
    explanation: "Page 90 lists the desk check (*desk checking*) and the step-by-step check (*stepping through*). Both are used on pseudocode and flowcharts before the program is coded; decomposition and pattern recognition are computational thinking techniques, not techniques for detecting errors.",
  },
  "f3-3.1.4-i-q09": {
    prompt: "Referring to Uji Minda 3.12 (page 91 of the textbook), what type of error did Melanie make when her algorithm repeated endlessly and displayed the wrong variable?",
    options: { a: "Logic error", b: "Hardware error", c: "Database error", d: "Network error" },
    explanation: "The mistake in the loop flow (no `i = i + 1`) and displaying the wrong variable (`Papar n` instead of `Papar T`) come from the programmer's logic mistakes.",
  },
  "f3-3.1.4-i-q10": {
    prompt: "In Activity 3.8 (Dayang Arni's binary search pseudocode), apart from the missing input `nilaiCari` and the use of `=`, what is one more important error inside her `while` loop?",
    options: { a: "`nilaiTengah` is never assigned `L[indeksTengah]`", b: "The number list `[1, 6, 10, 18, ...]` has not been sorted", c: "`indeksAwal` should start at 1, not 0", d: "The midpoint formula should multiply `indeksAwal * indeksAkhir`" },
    explanation: "Dayang Arni calculates `indeksTengah`, but forgets to set `nilaiTengah = L[indeksTengah]` before making the check `Jika nilaiTengah == nilaiCari`.",
  },
  "f3-3.1.4-i-q11": {
    prompt: "Why are logic errors considered the hardest to detect and fix compared with syntax errors (Uji Minda 3.11)?",
    options: { a: "No error message is displayed, so you have to trace the flow of values yourself", b: "The translator marks the logic error line in red", c: "The program stops straight away before it can display any output", d: "Logic errors only appear after the program is installed on another computer" },
    explanation: "A program with a logic error still runs without an error message, but its output is wrong. Without automatic hints, the programmer has to trace the flow of values using sample data through a step-by-step desk check.",
  },
  "f3-3.1.4-ii-q01": {
    prompt: "Referring to Example 3.12 in the textbook: Soon Huat wants to sort `[11, 5, 77, 8, 44, 7]` in **ascending order**, but the output obtained is `77, 44, 11, 8, 7, 5` (descending). Click the line that has the error.",
    lines: { "0": "Set i = 0, temp = 0", "2": "    Set j = 0", "4": "        If L[j] < L[j+1]", "6": "        Calculate j = j + 1", "7": "    Calculate i = i + 1" },
    explanation: "The condition `Jika L[j] < L[j+1]` swaps the pair when the left item is smaller, so the list is arranged in descending order (`77, 44, 11, 8, 7, 5`). For ascending order, the correct condition is `Jika L[j] > L[j+1]` (Figure 3.23 in the textbook).",
  },
  "f3-3.1.4-ii-q02": {
    prompt: "Based on Activity 3.9 in the textbook: Nurul's bucket sort program for coins runs to the end, but the coins displayed are still in the original unsorted order. Click the line that causes this problem.",
    lines: { "0": "Set j = 0", "1": "for j < nB: If Baldi[j] is not empty, Sort items; j = j + 1", "2": "Combine and put the items into senaraiBaharu[]", "3": "Display senarai[]", "4": "END" },
    explanation: "The sorted items are combined into `senaraiBaharu[]`, but the output line displays the original unsorted `senarai[]`. The line should be `Papar senaraiBaharu[]`. (In Nurul's original flowchart on page 100 of the textbook, this output step is missing altogether before `TAMAT`.)",
  },
  "f3-3.1.4-ii-q03": {
    prompt: "Click the swap line (`swap`) in bubble sort that has a **logic error** so that both `L[j]` and `L[j+1]` hold the same value.",
    lines: { "0": "If L[j] > L[j+1]", "4": "End if" },
    explanation: "After `L[j] = L[j+1]`, `L[j]` already holds the original value of `L[j+1]`. The line `L[j+1] = L[j]` copies that value back, so both items have the same value and the original value of `L[j]` stored in `temp` is not used. The line should be `L[j+1] = temp`.",
  },
  "f3-3.1.4-ii-q04": {
    prompt: "Click the line in the bubble sort pseudocode that causes the inner loop `j` to become an **infinite loop**.",
    lines: { "1": "    Set j = 0", "3": "        If L[j] > L[j+1]: swap L[j] and L[j+1]", "4": "        Set j = 0", "5": "    Calculate i = i + 1" },
    explanation: "`Setkan j = 0` inside the inner loop returns `j` to `0` on every repetition, so the condition `j < n - i - 1` is always true and the loop never ends. The line should be `Kira j = j + 1`. `Setkan j = 0` before the inner loop, on the other hand, is correct because it is only carried out once at the start of each `i` pass.",
  },
  "f3-3.1.4-ii-q05": {
    prompt: "Click the line in the **bucket sort** pseudocode that wrongly sorts EMPTY buckets and skips buckets that CONTAIN items!",
    lines: { "0": "Set j = 0", "2": "    If Baldi[j] is empty", "3": "        Sort items in Baldi[j]", "4": "    Calculate j = j + 1", "5": "Combine items into senaraiBaharu[]" },
    explanation: "The condition `Jika Baldi[j] kosong` is reversed: sorting should only be carried out when `Baldi[j]` is NOT empty, so the line should be `Jika Baldi[j] tidak kosong`. The instruction `Isih item dalam Baldi[j]` itself is correct, and `Kira j = j + 1` outside the `Jika` makes sure every bucket is visited.",
  },
  "f3-3.1.4-ii-q06": {
    prompt: "In the following bubble sort pseudocode, the first pass (`i = 0`) runs correctly, but the following passes do not make any comparisons. Click the line that causes this problem.",
    lines: { "0": "Set i = 0, j = 0, temp = 0", "2": "    Set temp = 0", "3": "    for j < n - i - 1: If L[j] > L[j+1], swap; Calculate j = j + 1", "4": "    Calculate i = i + 1" },
    explanation: "The line `Setkan temp = 0` at the start of each pass should be `Setkan j = 0`. After the first pass, `j` stays at `n - 1`, so the condition `j < n - i - 1` is immediately false in pass `i = 1` and onwards, and the comparisons do not start again from the beginning of the list.",
  },
  "f3-3.1.4-ii-q07": {
    prompt: "The output of the following bucket sort pseudocode is arranged by bucket range, but the items within the same range are still not in order. Click the line that causes this problem.",
    lines: { "0": "Create empty buckets according to range; set i = 0, j = 0", "1": "for i < n: Put senarai[i] into a Bucket; i = i + 1", "2": "for j < nB: Calculate j = j + 1", "3": "Combine all Buckets into senaraiBaharu[]", "4": "Display senaraiBaharu[]" },
    explanation: "The loop `for j < nB` visits each bucket but only increases `j`; the instruction `Jika Baldi[j] tidak kosong, isih item dalam Baldi[j]` is missing inside it. Without this second sorting, the items in the same range stay random and the final list is not completely in order.",
  },
  "f3-3.1.4-ii-q08": {
    prompt: "In Example 3.12 (Soon Huat got `77, 44, 11, 8, 7, 5` whereas he wanted `5, 7, 8, 11, 44, 77`), what is the only change that fixes the error?",
    options: { a: "Change `Jika L[j] < L[j+1]` to `Jika L[j] > L[j+1]`", b: "Swap the order of the lines `temp = L[j]` and `L[j] = L[j+1]`", c: "Change `Setkan j = 0` to `Setkan j = 1`", d: "Change `Kira i = i + 1` to `Kira i = i - 1`" },
    explanation: "Changing `<` to `>` makes sure larger values are pushed to the right so that the list is arranged in ascending order. Changing the swap steps, the starting index `j` or the direction of `i` does not correct the sorting direction and can break the algorithm.",
  },
  "f3-3.1.4-ii-q09": {
    prompt: "In Activity 3.9, Nurul sorts 30 coins made up of the values **5 sen, 10 sen, 20 sen and 50 sen** using bucket sort. What is the most natural number of buckets based on the types of coin values?",
    options: { a: "4 buckets", b: "1 bucket", c: "30 buckets", d: "100 buckets" },
    explanation: "There are 4 different coin value categories (5, 10, 20 and 50 sen), so one bucket for each value gives 4 buckets. The formula nB = ⌈√n⌉ (30 items → 6 buckets) is a guide for when you have to determine the bucket ranges yourself; here the coin types already set the bucket categories.",
  },
  "f3-3.1.4-ii-q10": {
    prompt: "What happens if the condition of the inner loop of bubble sort is written `for j < n` instead of `for j < n - i - 1`?",
    options: { a: "When `j = n - 1`, `L[j+1]` is `L[n]`, which is outside the list limit", b: "The loop makes extra comparisons but the sorting result is still correct", c: "The first item `L[0]` is no longer compared with `L[1]`", d: "The list will be sorted in descending order instead of ascending" },
    explanation: "Since we compare `L[j]` with `L[j+1]`, the maximum value of `j` must not reach `n - 1`. With `for j < n`, `j` reaches `n - 1` and the check `L[j] > L[j+1]` tries to access `L[n]`, whereas the last index is `n - 1`. The loop condition does not change the sorting direction and does not skip `L[0]`.",
  },
  "f3-3.1.4-ii-q11": {
    prompt: "In a bucket sort flowchart, the rhombus `Baldi[j] kosong?` (is the bucket empty?) has the branches `Ya` and `Tidak` (yes and no). If `Baldi[j]` is empty (`Ya`), the flow should:",
    options: { a: "Go straight to `j = j + 1` without passing through the process `Isih item` (sort items)", b: "Carry out `Isih item` (sort items) on the empty bucket again and again", c: "Go back to `MULA` (start)", d: "Delete `senaraiBaharu[]`" },
    explanation: "Referring to Figure 3.14 in the textbook, the `Ya` branch of `Baldi[j] kosong?` skips `Isih item` and goes straight to increasing `j = j + 1`.",
  },
  "f3-3.1.5-q01": {
    prompt: "Referring to the Double Bubble Map in Figure 3.27 (page 101 of the textbook), sort the following characteristics into **Search Algorithms only**, **Similarities of Both**, or **Sort Algorithms only**.",
    buckets: { search: "Search Algorithms Only", sama: "Similarities of Both", sort: "Sort Algorithms Only" },
    cards: { c1: "Compares the search item with certain items in the list", c2: "Can be used for lists that have been sorted or have not been sorted", c3: "Uses a list", c4: "Uses a loop control structure (repetition)", c5: "Used specifically for lists that have not been sorted", c6: "Ends when all items are in the correct ascending or descending order" },
    explanation: "Figure 3.27 shows that search and sort both share the use of lists and loops, while their purposes and ending conditions are different.",
  },
  "f3-3.1.5-q02": {
    prompt: "Compare the structural patterns of **Linear Search** and **Binary Search** (Uji Kendiri 3.1 Question 5).",
    buckets: { linear: "Linear Search Pattern", sama: "Similarities of Both Searches", binary: "Binary Search Pattern" },
    cards: { c1: "Moves the index one step at a time (`i = i + 1`)", c2: "Accepts one search target value and stops as soon as a match is found", c3: "Calculates the middle index `m = (i + j) // 2` on every repetition", c4: "Updates the left boundary `i` or the right boundary `j` to discard half of the list" },
    explanation: "Both look for a target value in a list, but linear search moves by +1 while binary search divides the index range in two.",
  },
  "f3-3.1.5-q03": {
    prompt: "Compare the structural patterns of **Bubble Sort** and **Bucket Sort**.",
    buckets: { bubble: "Bubble Sort Pattern", sama: "Similarities of Both Sorts", bucket: "Bucket Sort Pattern" },
    cards: { c1: "Uses the variable `temp` to swap two adjacent elements", c2: "Produces an output list arranged in ascending or descending order", c3: "Creates temporary buckets by range before combining them again into `senaraiBaharu[]`", c4: "Does two levels of sorting (bucket ranges and inside the buckets)" },
    explanation: "Both arrange unsorted lists, but bubble sort swaps adjacent pairs directly while bucket sort splits the list according to bucket ranges.",
  },
  "f3-3.1.5-q04": {
    prompt: "Referring to Activity 3.10 (page 102 of the textbook), recognise whether the pattern of each of the following step extracts comes from the **Bucket Sort Algorithm** or the **Binary Search Algorithm**.",
    buckets: { bucket: "Algorithm 1: Bucket Sort", binary: "Algorithm 2: Binary Search" },
    cards: { c1: "Determine the range for each bucket so that items can be put into it", c2: "Combine the sorted items and put them back into the list", c3: "Look at the item in the middle of the list and compare it with the search item", c4: "Ignore the middle item and the half of the list that is not relevant" },
    explanation: "Activity 3.10 trains students to recognise step patterns: buckets + ranges + combine refers to bucket sort, while middle item + ignore half refers to binary search.",
  },
  "f3-3.1.5-q05": {
    prompt: "Sort the forms of **Input** and **Output** for Search algorithms compared with Sort algorithms.",
    buckets: { search: "Search Input / Output", sort: "Sort Input / Output" },
    cards: { c1: "The input needs one list AND one search target value (T or b)", c2: "The output displays whether the item searched for exists or its value", c3: "The input needs one list of unsorted items (without a target value T)", c4: "The output displays the whole list of items in ascending or descending order" },
    explanation: "Recognising the form of the input and output helps a programmer tell a search problem from a sorting problem immediately.",
  },
  "f3-3.1.5-q06": {
    prompt: "Why is **pattern recognition** very important to a programmer when developing search and sort algorithms (page 101 of the textbook)?",
    options: { a: "Reusing algorithms for similar problems", b: "Allowing the programmer to delete all loops from the algorithm", c: "Making sure every new problem is rewritten from scratch without reference", d: "Converting pseudocode into program code automatically" },
    explanation: "Pattern recognition allows a programmer to identify similar problems that have been solved before. Existing solutions can be reused or improved, so new problems do not need to be written from scratch. Loops and lists are still needed.",
  },
  "f3-3.1.5-q07": {
    prompt: "Referring to Figure 3.27 in the textbook, apart from 'Uses a list', what is one more similar structural characteristic of all search and sort algorithms?",
    options: { a: "Using loops (repetition control structure)", b: "Using the variable `temp`", c: "Requiring the list to be sorted before starting", d: "Stopping as soon as the first item in the list is checked" },
    explanation: "Both linear/binary search and bubble/bucket sort use loops (`for` or `while`) to process the elements in the list.",
  },
  "f3-3.1.5-q08": {
    prompt: "If a pseudocode has the pattern `m = (i + j) / 2` followed by the comparisons `<` and `>`, what algorithm is being carried out?",
    explanation: "The midpoint calculation `(i + j) / 2` is a pattern unique to binary search.",
  },
  "f3-3.1.5-q09": {
    prompt: "If a pseudocode has the pattern `temp = L[j]`, `L[j] = L[j+1]`, `L[j+1] = temp` inside two nested loops, what algorithm is it?",
    explanation: "Swapping pairs of adjacent items using `temp` inside two nested loops is the classic pattern of bubble sort.",
  },
  "f3-3.1.5-q10": {
    prompt: "Why does Figure 3.27 state that *search* algorithms 'can be used for lists that have been sorted or have not been sorted', while *sort* algorithms are 'used for lists that have not been sorted'?",
    options: { a: "Linear search can be used on random lists and binary search on sorted lists, while sort aims to arrange random lists", b: "Binary search only works on unsorted lists, while sort only rearranges lists that are already sorted", c: "Linear search and binary search both need a sorted list, so sort must always be done first", d: "Bubble sort deletes lists that have been sorted, so sort can only be used on random lists" },
    explanation: "The search family covers both cases (linear for unsorted, binary for sorted), whereas sort aims to change an unsorted list into a sorted list.",
  },
  "f3-3.1.6-q01": {
    prompt: "Referring to Example 3.13 in the textbook (fishermen catching fish at sea, Figure 3.28), arrange the steps of the combined **search followed by sort** algorithm.",
    steps: { s1: "Haul the net with the fish catch up onto the boat", s2: "Search for quality fish that have market value and put them into a basket", s3: "If a fish is not of good quality, release it back into the sea", s4: "Sort the quality fish in the basket by type" },
    explanation: "The fishermen do a search (linear search) to filter the quality fish first so that no time is wasted sorting fish that will be released. Keeping the quality fish and releasing the poor quality fish are two results of the same check, so both steps can be written in any order before the sorting.",
  },
  "f3-3.1.6-q02": {
    prompt: "Referring to Activity 3.11 in the textbook: given the random list `[16, 5, 27, 13, 9, 1, 6]`. Arrange the combined **sort followed by binary search** algorithm to find the number `13`.",
    steps: { s1: "Receive the random list L = [16, 5, 27, 13, 9, 1, 6]", s2: "Sort the list in ascending order using bubble sort to become [1, 5, 6, 9, 13, 16, 27]", s3: "Set i = 0, j = 6 and target b = 13 for binary search", s4: "Check the midpoint m = 3 (L3 = 9); since 13 > 9, update i = 4", s5: "Check the new midpoint m = (4 + 6) // 2 = 5 (L5 = 16); since 13 < 16, update j = 4 and then find L4 = 13!" },
    explanation: "Binary search cannot be run directly on a random list; the list must be sorted first (sort → search).",
  },
  "f3-3.1.6-q03": {
    prompt: "Referring to Uji Kendiri 3.1 Question 6 (Jessica has 100 cards numbered 1 to 100 in random order, and needs to find the cards that contain the digit `5` and sort them in descending order). Arrange the algorithm.",
    steps: { s1: "Check all 100 random cards one by one using linear search", s2: "Collect every card that contains the digit 5 into a new list", s3: "Sort the list of cards with the digit 5 in descending order using bubble sort", s4: "Display the list of cards with the digit 5 that is now in descending order" },
    explanation: "Since the original cards are scattered at random, linear search is used to filter the cards with the digit 5 (only 19 cards), then bubble sort arranges them in descending order.",
  },
  "f3-3.1.6-q04": {
    prompt: "A sports teacher wants to choose the Form 3 students who run 100m in under `13.0 saat` (seconds) from an unordered table of recorded times, and arrange the winners from fastest to slowest. Put the steps of the algorithm in order.",
    steps: { s1: "Use linear search on the table of recorded times to find all students with a time < 13.0 seconds", s2: "Store the records of qualified students in the list layak[]", s3: "Use bubble sort in ascending order on layak[] so that the smallest recorded time is in first place", s4: "Display the positions of the winners at the final stage" },
    explanation: "Filtering the qualified participants first through linear search makes the list smaller before it is sorted using bubble sort.",
  },
  "f3-3.1.6-q05": {
    prompt: "A new library receives 5,000 books in no order and will receive hundreds of book code search queries every day. Arrange the best combined strategy.",
    steps: { s1: "Sort all 5,000 book records by book code in ascending order using bucket sort", s2: "Store the book list that is now neatly arranged", s3: "Each time a visitor searches for a book code, carry out binary search on that sorted list" },
    explanation: "For large data (5,000 books) that will be searched repeatedly, sorting once with bucket sort allows the very fast binary search to be run many times.",
  },
  "f3-3.1.6-q06": {
    prompt: "Referring to Uji Minda 3.15 (page 103 of the textbook) about the fishermen in Example 3.13: is it reasonable for the fishermen to sort the whole catch by type first BEFORE searching for and throwing out the poor quality fish?",
    options: { a: "Less efficient, because fish that will be released are also sorted", b: "More efficient, because fish that have been sorted are easier to search", c: "Impossible to do because fish cannot be searched before they are sorted", d: "Must be done because linear search needs a sorted list" },
    explanation: "Although it can be done, sorting first is inefficient because it involves the work of arranging worthless items that will be thrown away; filtering (search) first reduces the number of items that need to be sorted.",
  },
  "f3-3.1.6-q07": {
    prompt: "In Activity 3.11 (`[16, 5, 27, 13, 9, 1, 6]`, searching for `13` after sorting), which combination of techniques is the most suitable to choose?",
    options: { a: "Bubble sort followed by binary search", b: "Binary search first followed by bucket sort", c: "Bucket sort followed by linear search", d: "Binary search directly on `[16, 5, 27, 13, 9, 1, 6]` without sorting" },
    explanation: "A list of 7 items is small, so bubble sort is suitable (bucket sort is more suitable for large lists). As soon as the list is in ascending order, binary search can find `13` efficiently; binary search cannot be run on a random list.",
  },
  "f3-3.1.6-q08": {
    prompt: "In word processing software (fact note on page 103 of the textbook), what shortcut key is used to search for words quickly?",
    explanation: "Pressing `Ctrl + F` opens the search box (Find) in a word processing application or web browser.",
  },
  "f3-3.1.6-q09": {
    prompt: "What is the main benefit of combining *search* and *sort* algorithms in solving real-world problems?",
    options: { a: "Data is processed faster, in a more orderly way and more efficiently", b: "It removes the need to store data in a list", c: "It makes program code free from the need for testing", d: "Each item only needs to be checked once without any loop" },
    explanation: "The right combination of search and sort reduces the number of checks or the total number of items that need to be processed.",
  },
  "f3-3.1.6-q10": {
    prompt: "In Jessica's problem (100 random cards 1–100, find the cards containing the digit `5` and arrange them in descending order), why is **binary search** NOT suitable for the first step?",
    options: { a: "The cards are not sorted and many different cards need to be found, not one value", b: "Binary search cannot compare two-digit numbers", c: "100 cards is too few, because binary search is only suitable for more than 1,000 items", d: "Binary search must start from the last card, not the middle card" },
    explanation: "The list of cards is not sorted and the search condition cuts across various tens ranges (`5, 15, ..., 50–59, ..., 95`), which makes linear search the right choice.",
  },
  "f3-3.1.7-q01": {
    prompt: "Referring to Example 3.14 in the textbook (Naresh looks for a book in the category `513.2 Operasi` using the Dewey Decimal system DDC, Figure 3.30), arrange the steps of his combined **binary search and linear search**.",
    steps: { s1: "Use binary search on the DDC chart (more than 900 ordered labels) to find the main shelf 500 Pure Science", s2: "Use linear search on the first shelf of 500 to get section 510 Mathematics", s3: "Use binary search on the range 510–519 to find the middle section 513 Arithmetic", s4: "Use linear search on subsection 513 to get the shelf 513.2 Operations and the reference book" },
    explanation: "Naresh combines binary search (when the label range is large and the label is in the middle) with linear search (when the section is at the beginning or the list is small).",
  },
  "f3-3.1.7-q02": {
    prompt: "Referring to Example 3.15 in the textbook (clinic assistant Adila arranges patient files, Figure 3.31), arrange the steps of her combined **bucket sort and bubble sort**.",
    steps: { s1: "Check the birth year recorded on each patient file", s2: "Use bucket sort to separate the patient files into several boxes by birth year", s3: "Use bubble sort to sort the files in each box in alphabetical order of the patients' names" },
    explanation: "Bucket sort groups thousands of patient files by birth year box first, then bubble sort arranges the names in each box.",
  },
  "f3-3.1.7-q03": {
    prompt: "Referring to Activity 3.12 in the textbook (Amira needs to find **Hall D** out of 6 exam halls, then find **desk number 38** out of 60 desks labelled 1–60 in ascending order). Arrange a suitable combination of search techniques.",
    steps: { s1: "Find the location of Hall D among the 6 halls using linear search (the number of halls is small)", s2: "Enter Hall D, which has 60 desks arranged from 1 to 60", s3: "Use binary search starting from the middle row of desks (~desk 30) to go quickly to desk 38" },
    explanation: "6 halls is a small list (linear search), while 60 desks numbered in ascending order 1–60 is a larger, sorted list (binary search).",
  },
  "f3-3.1.7-q04": {
    prompt: "Referring to Activity 3.13 in the textbook (postman Matthew Lucas delivers letters to a housing estate following odd and even house numbers in ascending order). Arrange the algorithm for his combined sort techniques.",
    steps: { s1: "Prepare two category bags/buckets: one for odd house numbers and one for even house numbers (bucket sort)", s2: "Distribute all the letters into the odd bag or the even bag based on the house number", s3: "Sort the letters in the odd bag in ascending number order using bubble sort", s4: "Sort the letters in the even bag in ascending number order using bubble sort" },
    explanation: "Matthew combines bucket sort (separating odd/even) with bubble sort (arranging house numbers in ascending order in each bag). The odd bag and the even bag can be sorted in any order after the letters are distributed. The number of bags (2) is set by the odd and even categories, not by the formula nB = ⌈√n⌉.",
  },
  "f3-3.1.7-q05": {
    prompt: "A textbook coordinator wants to arrange 400 returned books by Form (1 to 5), and within each Form arrange them by title A–Z. Put the steps of the algorithm in order.",
    steps: { s1: "Prepare 5 bucket shelves representing Form 1 to Form 5 (bucket sort)", s2: "Put each returned book on the shelf of the matching Form", s3: "For each Form shelf, arrange the books alphabetically by title A–Z using bubble sort" },
    explanation: "The combination of bucket sort + bubble sort breaks a big pile into small groups before they are arranged alphabetically. The number of shelves (5) is set by the five Forms, not by the formula nB = ⌈√n⌉, which is used when you have to determine the bucket ranges yourself.",
  },
  "f3-3.1.7-q06": {
    prompt: "What is the meaning of **a combination of search or sort techniques** in Subtopic 3.1.7 compared with Subtopic 3.1.6?",
    options: { a: "Two search techniques (linear + binary) or two sort techniques (bucket + bubble)", b: "One search technique followed by one sort technique (for example bubble sort + binary search)", c: "Only one search technique or one sort technique, chosen according to the data size", d: "The same technique run twice (for example repeated bubble sort)" },
    explanation: "Subtopic 3.1.6 combines search + sort, while Subtopic 3.1.7 combines search + search OR sort + sort.",
  },
  "f3-3.1.7-q07": {
    prompt: "In Example 3.14, why does Naresh use **binary search** first when looking at the Dewey Decimal system (DDC) chart?",
    options: { a: "The many DDC labels are already arranged in ascending number order", b: "The DDC chart is arranged at random, so the labels need to be divided in two first", c: "Label 500 is in the first position in the DDC chart", d: "Binary search can sort the messy books on the shelves" },
    explanation: "The DDC chart has more than 900 numbered labels in ascending order (000–900), and label 500 is in the middle part. A list that is large and sorted makes it ideal for binary search; binary search does not sort anything.",
  },
  "f3-3.1.7-q08": {
    prompt: "In Example 3.15 (arranging patient files at a clinic), why does Adila use **bucket sort** followed by **bubble sort**?",
    options: { a: "Bucket sort separates the files by birth year; bubble sort arranges the names in each box", b: "Bubble sort creates the birth year boxes, while bucket sort swaps two adjacent files", c: "Bubble sort cannot arrange letters, so bucket sort needs to arrange the names first", d: "Both sort the files alphabetically by name; the birth year is not used" },
    explanation: "Separating by birth year box makes the groups of files smaller so that bubble sort can arrange the names alphabetically in each box quickly.",
  },
  "f3-3.1.7-q09": {
    prompt: "What does the abbreviation **DDC** mean, which is widely used by libraries in more than 138 countries (fact note on page 104 of the textbook)?",
    explanation: "DDC is the Dewey Decimal Classification (Dewey Decimal system) for classifying library books by subject number.",
  },
  "f3-3.1.7-q10": {
    prompt: "In Activity 3.13 (postman Matthew Lucas), what is the **bucket** criterion at the first stage and what is the **order** criterion at the second stage?",
    options: { a: "Buckets: odd or even house numbers; order: ascending house numbers", b: "Buckets: street names; order: recipients' names in alphabetical order", c: "Buckets: ascending house numbers; order: odd or even", d: "Buckets: house number ranges 1–50 and 51–100; order: descending house numbers" },
    explanation: "Houses on the left/right of a road are usually divided into odd and even numbers (buckets), followed by a route of ascending numbers along the lane.",
  },
  "f3-4.1-b01": {
    prompt: "Door 1: Match each relational database term with its definition.",
    pairs: { p1: { left: "Entity", right: "A unique group of objects of the same type, represented as one table" }, p2: { left: "Attribute", right: "A characteristic that describes an entity and is represented as a column (field)" }, p3: { left: "Primary Key", right: "A unique attribute that cannot be empty (null), used to identify each record" }, p4: { left: "Foreign Key", right: "An attribute that links one table to the primary key of another table" } },
    explanation: "These four basic concepts form the structure of a relational database.",
  },
  "f3-4.1-b02": {
    prompt: "Door 2: Arrange the complete SQL statement to select `ID_Murid` and `Nama_Murid` for male Malay students, sorted by name in ascending order.",
    steps: { s2: "FROM MURID" },
    explanation: "The SQL statement is arranged by clause: `SELECT` → `FROM` → `WHERE (... AND ...)` → `ORDER BY ... ASC;`.",
  },
  "f3-4.1-b03": {
    prompt: "Door 3: Sort the following layouts (*layout*) according to the window that displays them in the textbook: **Form Wizard (Form)** or **grouped Report Wizard (Report, Figure 4.41)**, that is the Report Wizard after a grouping level (*grouping*) has been chosen.",
    buckets: { form: "Form Wizard layouts", report: "Grouped Report Wizard layouts (Figure 4.41)" },
    explanation: "The Form Wizard provides Columnar, Datasheet and Justified (as well as Tabular). The Report Wizard that uses a grouping level (Figure 4.41) provides Stepped Layout, Block Layout and Outline Layout. Without a grouping level, the Report Wizard also offers Columnar and Justified, which is why the second bucket is limited to the grouped Report Wizard.",
  },
  "f3-4.1-b04": {
    prompt: "Door 4: What SQL keyword is used after the attribute name in `ORDER BY` to arrange records in descending alphabetical order (`Z` to `A`)?",
    explanation: "`DESC` arranges records in descending order (Z–A or large to small).",
  },
  "f3-4.1-b05": {
    prompt: "Door 5: The table `BUKU` has 5 records:\n1. Sains (Science), Shelf A\n2. Matematik (Mathematics), Shelf A\n3. Sejarah (History), Shelf B\n4. Sains (Science), Shelf B\n5. Bahasa (Language), Shelf C\n\nHow many records are returned by `SELECT * FROM BUKU WHERE Subjek = \"Sains\" OR Rak = \"A\"`?",
    explanation: "The records that meet `Subjek = \"Sains\"` OR `Rak = \"A\"` are record #1 (Sains, A), #2 (Matematik, A) and #4 (Sains, B) = `3` records.",
  },
  "f3-4.1-b06": {
    prompt: "Door 6: What is the maximum character length limit for the data type `Short Text` in Microsoft Access?",
    explanation: "Table 4.4 sets `Text / Short Text` to a maximum limit of `255` characters.",
  },
  "f3-4.1-b07": {
    prompt: "Door 7: Click the line of the following SQL statement that contains a **syntax error**.",
    explanation: "The text string value `3 EFISIEN` in the `WHERE` clause is not enclosed in quotation marks (`WHERE Nama_Kelas = \"3 EFISIEN\"`).",
  },
  "f3-4.1-b08": {
    prompt: "Door 8: Select ALL the situations that have a **One to Many (1:M)** cardinality.",
    options: { a: "A biological mother gives birth to several children", b: "A state has many administrative districts", c: "A principal leads one school", d: "An advisor teacher guides many club members" },
    explanation: "Mother–child, state–district and advisor teacher–club member are `1:M`, while principal–school is `1:1`.",
  },
  "f3-4.1-b09": {
    prompt: "Door 9: What happens when the **Enforce Referential Integrity** box is ticked while building the relationship between the table `MURID` and the table `MARKAH`?",
    options: { a: "A `MARKAH` record cannot refer to an `ID_Murid` that is not in `MURID`", b: "A `MURID` record is deleted automatically when a `MARKAH` record is deleted", c: "Each `ID_Murid` in `MARKAH` must be unique and cannot be repeated", d: "`ID_Murid` in `MARKAH` is changed into a field of type `AutoNumber`" },
    explanation: "Enforce Referential Integrity makes sure that every foreign key value refers to a valid primary key value in the parent table, so marks cannot be entered for an `ID_Murid` that does not exist in `MURID`. It does not delete parent records, does not make the foreign key unique and does not change data types.",
  },
  "f3-4.1-b10": {
    prompt: "Door 10: Why does the statement `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Jantina = \"PEREMPUAN\";` return **0 records**?",
    options: { a: "No single record can have the values `LELAKI` (male) and `PEREMPUAN` (female) at the same time", b: "The symbol `*` cannot be combined with a `WHERE` clause", c: "The `AND` operator needs two different attributes, not the same attribute", d: "The text values `LELAKI` and `PEREMPUAN` need to be written without quotation marks" },
    explanation: "`AND` requires both conditions to be true for the same record; for one attribute with a single value, two exclusive values must be combined with `OR`.",
  },
  "f3-4.1-b11": {
    prompt: "Door 11: Which Microsoft Access object is used to extract data from two related tables before it is generated into a formatted report?",
    options: { a: "Query", b: "Form with a subform", c: "Table", d: "Report" },
    explanation: "A Query is used to access and combine information from several tables before it is generated through the Report Wizard. A table only stores data, a form (including a subform) is used for data entry, and a report is the final result that displays the data.",
  },
  "f3-4.1.1-q01": {
    prompt: "Referring to Figure 4.5 in the textbook, sort the following characteristics into **File System** or **Database System**.",
    buckets: { fail: "File System", db: "Database System" },
    cards: { c1: "Access to data is slow and cannot be done simultaneously", c2: "Data repetition happens often and data sharing is limited", c3: "Data security is less assured", c4: "Data can be accessed by all parties simultaneously in a short time", c5: "Centralised data control avoids repetition of the same data", c6: "Has special passwords and solid data backup" },
    explanation: "The evolution from file systems to database systems solves the problems of slow access, data repetition and data security.",
  },
  "f3-4.1.1-q02": {
    prompt: "Referring to Figure 4.2 in the textbook, sort the following characteristics into **Manual File System** or **Electronic File System**.",
    buckets: { manual: "Manual File System", elektronik: "Electronic File System" },
    cards: { c1: "Data is stored in paper files inside a filing cabinet", c2: "Needs a large physical space and records are hard to change", c3: "Data is recorded in computer files and stored on a storage device", c4: "Records are easier to change using a computer" },
    explanation: "File systems are divided into manual (paper & cabinets) and electronic (computer storage), but neither is integrated yet like a database.",
  },
  "f3-4.1.1-q03": {
    prompt: "Referring to Figure 4.1 in the textbook, sort the following statements into the concept of **Data** or **Information**.",
    buckets: { maklumat: "Information" },
    cards: { c1: "Raw facts that have not been processed and do not yet give complete meaning", c2: "Isolated words such as \"Bunga Raya\", \"Hibiscus\", \"28 July 1960\"", c3: "The meaningful result of collecting, processing and analysing data", c4: "A complete profile of the National Flower that is used to make decisions" },
    explanation: "Data is raw facts that have not been processed; when collected, processed and analysed, it becomes meaningful information.",
  },
  "f3-4.1.1-q04": {
    prompt: "Sort the following roles of individuals and languages in a database environment (pages 114 & 117 of the textbook).",
    buckets: { peranan: "Human Role", sql: "Characteristic of the SQL Language" },
    cards: { c1: "A database administrator makes sure the system is always working and up to date", c2: "A database analyst analyses and prepares data reports", c3: "A fourth-generation high-level programming language (4GL)", c4: "Not sensitive to uppercase or lowercase letters in its keywords" },
    explanation: "Administrators and analysts manage the system, while SQL is a fourth-generation language that is not case sensitive.",
  },
  "f3-4.1.1-q05": {
    prompt: "Sort the following system examples according to whether they are real **Database System** applications or **Not a Database**.",
    buckets: { ya: "Example of a Database System", bukan: "Not a Database System" },
    cards: { c1: "School Examination Analysis System (SAPS)", c2: "Goods Inventory System in a supermarket", c3: "SABRE System (IBM flight booking 1960)", c4: "A basic pocket calculator without record storage" },
    explanation: "SAPS, the Supermarket Inventory System, SABRE (1960) and IMS Apollo (1968) are examples of database systems in the textbook.",
  },
  "f3-4.1.1-q06": {
    prompt: "What is the definition of a **database** according to page 114 of the textbook?",
    options: { a: "A collection of interrelated data stored centrally without data repetition", b: "A collection of separate electronic files for each department without central control", c: "The result of processing and analysing data until it becomes meaningful", d: "Paper files arranged alphabetically in a central filing cabinet in the school office" },
    explanation: "A database is a place for collecting and storing a collection of interrelated data centrally without unwanted data repetition. Separate electronic files and paper files in cabinets are file systems, while data that has been processed until it is meaningful is information.",
  },
  "f3-4.1.1-q07": {
    prompt: "What does the abbreviation **SQL** mean and what is its main use?",
    options: { a: "Structured Query Language, a language for accessing and manipulating data", b: "Structured Query Language, database software such as Microsoft Access", c: "Standard Query List, a list of questions stored in a database", d: "Structured Question Language, a general programming language like Python" },
    explanation: "SQL (Structured Query Language) is a fourth-generation high-level language for storing, manipulating and retrieving data from a database. Microsoft Access is a DBMS (software), not SQL, and SQL is not a general programming language like Python.",
  },
  "f3-4.1.1-q08": {
    prompt: "Does the statement `SELECT * FROM murid;` give the same result as `select * from murid;` in SQL?",
    options: { a: "Yes, SQL keywords are not case sensitive", b: "No, lowercase letters trigger a syntax error immediately", c: "No, only uppercase letters are recognised as SQL keywords", d: "Yes, but only if the table name is also written in lowercase letters" },
    explanation: "The fact note on page 117 stresses that SQL is not case sensitive; its keywords can be written in uppercase or lowercase letters.",
  },
  "f3-4.1.1-q09": {
    prompt: "Which of the following is an **advantage** of using a database system according to Figure 4.3 in the textbook?",
    options: { a: "It avoids data repetition and maintains data integrity and security", b: "It allows each department to keep its own copy of the data separately", c: "It limits data access to one user at a time", d: "It stores data in paper files so that it cannot be hacked" },
    explanation: "Figure 4.3 lists four advantages of a database system: making data easier to access, manage and update, avoiding data repetition, maintaining data integrity and maintaining data security. Separate copies for each department, access by one person at a time and paper files are characteristics of file systems.",
  },
  "f3-4.1.1-q10": {
    prompt: "What is the name of the first database system, introduced in 1960 by IBM to help American Airlines manage flight bookings?",
    explanation: "The fact on page 115 states that the SABRE System was introduced in 1960 by IBM together with American Airlines. IBM IMS is a DBMS developed later for the Apollo space programme, SAPS is a school examination analysis system, and Oracle Database is a more modern DBMS.",
  },
  "f3-4.1.2-q01": {
    prompt: "Referring to Example 4.3 (school canteen environment, Figure 4.10 in the textbook), sort the following items into **Entity** or **Attribute**.",
    buckets: { entiti: "Entity", atribut: "Attribute" },
    explanation: "`PEKERJA` and `MAKANAN` are unique groups of objects (entities), while `Nombor_Telefon`, `Alamat`, `Jenis_Makanan` and `Harga` describe their characteristics (attributes).",
  },
  "f3-4.1.2-q02": {
    prompt: "Referring to Figure 4.6 and Table 4.1 in the textbook, sort the following characteristics into **Entity** or **Attribute**.",
    buckets: { entiti: "Entity", atribut: "Attribute" },
    cards: { c1: "Represented by a rectangle symbol in an ERD", c2: "Represented as one relational table in a database", c3: "A group of objects of the same type such as people, places or things", c4: "Represented by an oval shape in an ERD", c5: "Is a column or field in a database table", c6: "Describes the characteristics of an entity" },
    explanation: "An entity is drawn with a rectangle (table), while an attribute is drawn with an oval (column/field).",
  },
  "f3-4.1.2-q03": {
    prompt: "For the **School Resource Centre** environment (Uji Minda 4.2), sort the following items into attributes of the entity **BUKU** or attributes of the entity **AHLI_MURID**.",
    buckets: { buku: "Attributes of Entity BUKU", murid: "Attributes of Entity AHLI_MURID" },
    explanation: "Each attribute is placed under the entity that it directly describes.",
  },
  "f3-4.1.2-q04": {
    prompt: "Referring to Activity 4.5 (hospital records have patient data and doctor/ward data), sort the following attributes into the entity **PESAKIT** or the entity **RAWATAN_WAD**.",
    buckets: { pesakit: "Attributes of Entity PESAKIT", wad: "Attributes of Entity RAWATAN_WAD" },
    cards: { c4: "No_Wad and No_Katil" },
    explanation: "The patient's personal details are placed in the entity PESAKIT, while the information about bed placement and the treating doctor is placed in the entity RAWATAN_WAD.",
  },
  "f3-4.1.2-q05": {
    prompt: "Referring to Table 4.1 in the textbook, sort the following relational table terms according to their structure.",
    buckets: { jadual: "Represents an Entity", lajur: "Represents an Attribute", baris: "Represents One Record" },
    cards: { c1: "The whole relational table MURID", c2: "Vertical fields such as ID_Murid, Nama and Jantina", c3: "One complete row belonging to '2016020, Lee Yong Yong, 4.10.01, Lelaki'", c4: "One complete row belonging to '2016288, Elizabeth Paul, 30.4.01, Perempuan'" },
    explanation: "In a relational table: table = entity, column (field) = attribute, and row = one record.",
  },
  "f3-4.1.2-q06": {
    prompt: "In an Entity Relationship Diagram (ERD), what are the standard symbols for an **entity** and an **attribute** (Figure 4.7 in the textbook)?",
    options: { a: "Entity: rectangle; Attribute: oval", b: "Entity: oval; Attribute: rectangle", c: "Entity: rectangle; Attribute: rhombus (diamond)", d: "Entity: rhombus (diamond); Attribute: oval" },
    explanation: "The standard ERD symbols represent an entity with a rectangle and an attribute with an oval. The rhombus symbol represents a relationship between entities, not an entity or an attribute.",
  },
  "f3-4.1.2-q07": {
    prompt: "In a relational database table, **each single horizontal row** that contains the complete set of data for one student is known as:",
    options: { a: "Record", b: "Field", c: "Query", d: "SQL clause" },
    explanation: "The set of attributes in one table row forms one record, while the set of records forms an entity.",
  },
  "f3-4.1.2-q08": {
    prompt: "Referring to Example 4.2 (computer laboratory environment, Figure 4.9 in the textbook), which is the correct **Entity → Attribute** pair?",
    options: { a: "Entity: KOMPUTER → Attributes: Nombor_Siri, Jenama, Model", b: "Entity: Nombor_Siri → Attributes: KOMPUTER, Jenama, Model", c: "Entity: MAKMAL → Attributes: KOMPUTER, Nombor_Siri, Jenama", d: "Entity: Jenama → Attributes: KOMPUTER, Model, Buatan, Harga" },
    explanation: "Figure 4.9 sketches the entity `KOMPUTER`, which has four attributes: `Nombor_Siri`, `Jenama`, `Model` and `Buatan`. `KOMPUTER` is an entity, so it cannot be an attribute, while `Nombor_Siri` and `Jenama` are attributes, not entities.",
  },
  "f3-4.1.2-q09": {
    prompt: "Why is the database design of a hospital different from that of a supermarket?",
    options: { a: "Each organisation has different entities and attributes", b: "SQL can only be used by hospitals, not by supermarkets", c: "Hospitals are not allowed to have more than one entity", d: "Supermarkets only use manual file systems" },
    explanation: "Entities exist based on the environment in which the database is developed (for example PESAKIT/DOKTOR in a hospital compared with BARANGAN/PEMBEKAL in a supermarket).",
  },
  "f3-4.1.2-q10": {
    prompt: "In relational database software, the term **column** in a table is also known as:",
    options: { a: "A field, which represents one attribute", b: "A record, which represents one row of data", c: "A primary key, which identifies each record", d: "An entity, which represents the whole table" },
    explanation: "Each column in a table is called a field and represents one attribute of the entity. A row is a record, the whole table is an entity, and the primary key is only one special field.",
  },
  "f3-4.1.3-q01": {
    prompt: "Select ALL the TRUE statements about the **Primary Key** according to Figure 4.11 and page 123 of the textbook.",
    options: { a: "It has a unique value to identify each record in the table", b: "It cannot contain repeated or identical data", c: "It cannot be left empty (null)", d: "There can be three separate primary keys in the same table" },
    explanation: "A primary key must be unique, must not be repeated, cannot be empty (`null`), and there is only one primary key in a table.",
  },
  "f3-4.1.3-q02": {
    prompt: "Select ALL the statements that describe the **importance of the Primary Key** according to Figure 4.12 in the textbook.",
    options: { a: "It avoids overlap between old and new records", b: "It maintains data integrity", c: "It saves computer storage space and gives a unique value for data storage", d: "It encrypts the database using Caesar Cipher" },
    explanation: "Figure 4.12 lists four reasons why the primary key is important: avoiding overlapping records, maintaining data integrity, saving storage and giving a unique value.",
  },
  "f3-4.1.3-q03": {
    prompt: "Select ALL the attributes that are **SUITABLE** as the **Primary Key** for the entity `MURID`.",
    options: { a: "ID_Murid (e.g. SM101, SM102)", c: "Jantina (Male / Female)" },
    explanation: "`ID_Murid` and `No_Kad_Pengenalan` are unique for each individual, while `Jantina` and `Rumah_Sukan` are repeated for many students.",
  },
  "f3-4.1.3-q04": {
    prompt: "Select ALL the TRUE statements about the **Foreign Key** (Figure 4.11 & page 123 of the textbook).",
    options: { a: "It is an attribute in one table that refers to the primary key in another relational table", b: "It links records from two or more entities that have a relationship", c: "A relational table can have more than one foreign key", d: "It must have a value that is never repeated even in a 1:M relationship" },
    explanation: "A foreign key links two relational tables, there can be more than one in a table, and its values can be repeated in a one-to-many relationship (`1:M`).",
  },
  "f3-4.1.3-q05": {
    prompt: "Select ALL the attributes that are **NOT SUITABLE** as a primary key in a school database.",
    options: { a: "Nama_Murid (because two students can share the same name)", b: "Tarikh_Lahir (because many students are born on the same date)", c: "Kaum (because its values are repeated)", d: "No_Daftar_Sekolah, which is unique for each student" },
    explanation: "Names, birth dates and ethnicity can be repeated among different students, so none of the three can be a primary key.",
  },
  "f3-4.1.3-q06": {
    prompt: "Referring to Example 4.4 in the textbook:\n- Entity `BUTIR_MURID`: `(ID_Murid, Nama, Jantina, Kaum, Agama)`\n- Entity `BUTIR_PENJAGA`: `(No_Daftar, ID_Murid, Nama_Ibu, Nama_Bapa, No_Telefon)`\nSelect ALL the CORRECT key matches.",
    options: { a: "`ID_Murid` is the primary key for the entity `BUTIR_MURID`", b: "`No_Daftar` is the primary key for the entity `BUTIR_PENJAGA`", c: "`ID_Murid` in `BUTIR_PENJAGA` is a foreign key", d: "`Nama_Bapa` is the primary key for `BUTIR_PENJAGA`" },
    explanation: "`ID_Murid` uniquely identifies a student in `BUTIR_MURID` and acts as a foreign key in `BUTIR_PENJAGA` (which has the primary key `No_Daftar`).",
  },
  "f3-4.1.3-q07": {
    prompt: "Referring to Uji Minda 4.4 (page 122 of the textbook): a form only contains **name, gender, ethnicity, home address and mobile phone number**. Which of these attributes is the most suitable to choose as the primary key?",
    options: { a: "Mobile phone number", b: "Home address", c: "Full name", d: "A combination of name and gender" },
    explanation: "A primary key must be unique for each record. A personal mobile phone number is usually different for each individual. A home address is shared by siblings, a full name can be the same for two people, and a combination of name and gender can also be repeated. In a real design, it is better to add a special ID attribute.",
  },
  "f3-4.1.3-q08": {
    prompt: "What is the difference between a primary key and a foreign key in terms of accepting empty values (`null`) according to the table on page 123 of the textbook?",
    options: { a: "A primary key cannot be empty; a foreign key can be empty", b: "Neither key can accept empty values (null)", c: "A primary key can be empty, while a foreign key cannot be empty", d: "Both keys can be empty as long as their values are not repeated" },
    explanation: "The comparison table on page 123 states that a primary key cannot accept empty values (`null`), while a foreign key can accept empty values.",
  },
  "f3-4.1.3-q09": {
    prompt: "The table `BUKU` has the fields `(Kod_Buku, Judul, ID_Murid, ISBN, Tarikh_Pinjaman)` and is linked to the table `MURID (ID_Murid, Nama, Kelas)`. What are the primary key and the foreign key in the table `BUKU`?",
    options: { a: "Primary key: `Kod_Buku`; Foreign key: `ID_Murid`", b: "Primary key: `ID_Murid`; Foreign key: `Judul`", c: "Primary key: `Tarikh_Pinjaman`; Foreign key: `Kod_Buku`", d: "There is no foreign key in the table `BUKU`" },
    explanation: "Referring to page 125 of the textbook, each copy of a book is uniquely identified by `Kod_Buku` (primary key), while `ID_Murid` links the book to the borrower in the table `MURID` (foreign key).",
  },
  "f3-4.1.3-q10": {
    prompt: "Where is the usual position of the primary key in the column arrangement of a database table (fact note on page 121)?",
    options: { a: "In the first field on the far left of the table", b: "In the first row at the very top of the table", c: "In the last field on the far right of the table", d: "In any field, as long as its value is a number" },
    explanation: "A primary key is a field (column), not a row, and is usually placed in the first field on the left side of the table. Its value does not have to be a number, for example `SM101`.",
  },
  "f3-4.1.3-q11": {
    prompt: "Why can a database programmer not enter two student records that both have `ID_Murid = 'SM101'` into the table `MURID`?",
    options: { a: "`ID_Murid` is a primary key that must be unique", b: "`ID_Murid` is a foreign key that cannot be repeated", c: "The letter `S` is not allowed in a field of type `Short Text`", d: "The table `MURID` can only store one record" },
    explanation: "A primary key guarantees that each record is unique and rejects duplicate values automatically. A foreign key, on the other hand, can be repeated, and `Short Text` accepts letters and numbers.",
  },
  "f3-4.1.3-q12": {
    prompt: "In the table `BUKU` on page 125, student `PSS002` (Adam Aqil) appears in two different book rows (`F101` and `F102`). Why is `PSS002` allowed to be repeated in the table `BUKU`?",
    options: { a: "In `BUKU`, `ID_Murid` is a foreign key", b: "In `BUKU`, `ID_Murid` is a primary key", c: "Each table can have more than one primary key", d: "The primary key `ID_Murid` in `MURID` can be repeated" },
    explanation: "In the table `BUKU`, `ID_Murid` is a foreign key. Foreign key values can be repeated to represent a student who borrows more than one book. A primary key, on the other hand, must be unique and there is only one for each table.",
  },
  "f3-4.1.4-q01": {
    prompt: "Referring to Table 4.2, Example 4.5 and Uji Kendiri 4.1 in the textbook, sort each of the following entity relationship situations into **One to One (1:1)** or **One to Many (1:M)**.",
    cards: { c1: "A principal manages only one school", c2: "A class teacher manages only one class", c3: "A citizen owns one Malaysian International Passport", c4: "A student borrows many books from the library", c5: "A student registers for more than one sports event", c6: "A teacher checks many folios handed in by students" },
    explanation: "A 1:1 relationship matches exactly one record with one record, while a 1:M relationship matches one record with one or many records.",
  },
  "f3-4.1.4-q02": {
    prompt: "Referring to Activity 4.3 (ASK digital folio, page 126 of the textbook), sort the following statements according to their cardinality.",
    buckets: { satu: "1:1 Relationship", banyak: "1:M Relationship" },
    cards: { c1: "Each student needs to complete one unique folio assignment of their own", c2: "Each student has only one identity card number", c3: "Each student refers to various reference sources for the assignment", c4: "One subject teacher checks all the folios of the students in that class" },
    explanation: "One student → one folio assignment and one student → one identity card number are `1:1`. One student → many reference sources and one teacher → many student folios are `1:M`.",
  },
  "f3-4.1.4-q03": {
    prompt: "Sort the following Entity Relationship Diagram (ERD) components according to the shape of their standard geometric symbols.",
    buckets: { segiempat: "Rectangle", bujur: "Oval", rombus: "Rhombus (Diamond)" },
    cards: { c1: "The entity MURID and the entity BUKU", c2: "The attributes ID_Murid and Judul", c3: "The relationship verb 'meminjam' (borrows)", c4: "The relationship verb 'mengurus' (manages)" },
    explanation: "In an ERD, entities are drawn as rectangles, attributes as ovals, and relationship verbs as rhombuses.",
  },
  "f3-4.1.4-q04": {
    prompt: "Sort the following real-world situations into the cardinality **1:1** or **1:M**.",
    cards: { c1: "A registered car has only one registration plate number", c2: "A country has one official capital city", c3: "A sports house has many students as members", c4: "A customer makes many online purchase orders" },
    explanation: "One sports house has many members (`1:M`) and one customer has many orders (`1:M`), unlike a car's number plate (`1:1`).",
  },
  "f3-4.1.4-q05": {
    prompt: "In the ERD sketch `MURID [1] – <meminjam> – [M] BUKU`, sort the interpretation of each part of the notation.",
    buckets: { ent: "Entity Name", hub: "Relationship Verb", kard: "Cardinality Notation" },
    cards: { c1: "MURID and BUKU", c2: "meminjam (borrows)", c3: "The symbol 1 next to MURID", c4: "The symbol M next to BUKU" },
    explanation: "`MURID` and `BUKU` are entities, `meminjam` (borrows) is the relationship verb inside the rhombus, and `1` and `M` are the cardinality indicators.",
  },
  "f3-4.1.4-q06": {
    prompt: "What is meant by **cardinality** in a relational database?",
    options: { a: "The relationship in the number of records between one entity and another entity", b: "The number of attributes (fields) that one entity has in a table", c: "The number of records (rows) stored in one table", d: "The rhombus symbol that represents a relationship in an ERD" },
    explanation: "Page 124 explains that cardinality refers to the relationship between entities in a database, such as `1:1` and `1:M`. The number of attributes or records in one table is not cardinality, and the rhombus is only the relationship symbol in an ERD.",
  },
  "f3-4.1.4-q07": {
    prompt: "In an Entity Relationship Diagram (ERD), what type of word and what symbol shape are used to represent a **relationship** between two entities?",
    options: { a: "A verb inside a rhombus symbol", b: "A proper noun inside a circle symbol", c: "A decimal number inside a triangle", d: "An SQL command inside a capsule" },
    explanation: "The relationship between two entities is usually written using a verb (such as *mengurus* (manages), *meminjam* (borrows), *mendaftar* (registers)) inside a rhombus symbol.",
  },
  "f3-4.1.4-q08": {
    prompt: "Apart from the cardinalities `one to one (1:1)` and `one to many (1:M)`, what is one more type of cardinality stated in the fact note on page 125 of the textbook?",
    explanation: "The fact note on page 125 mentions the third type of cardinality, which is *many to many* (`M:N`). `M:1` is only a `1:M` relationship read from the opposite direction, while the relationship between an entity and an attribute is not cardinality.",
  },
  "f3-4.1.4-q09": {
    prompt: "In a school, a `JABATAN` (department, for example the Science & Mathematics field) has many `GURU` (teachers), while each teacher belongs to only one main `JABATAN`. What is the cardinality between `JABATAN` and `GURU`?",
    options: { c: "No relationship at all" },
    explanation: "One `JABATAN` record is related to many `GURU` records, which gives a `1:M` relationship from `JABATAN` to `GURU`. This relationship is not `M:N` because each teacher belongs to only one department.",
  },
  "f3-4.1.4-q10": {
    prompt: "How is the `1:M` relationship between `MURID (1)` and `BUKU (M)` implemented in the relational tables of a database?",
    options: { a: "`ID_Murid` from `MURID` becomes a foreign key in `BUKU`", b: "All the book titles are stored in one field of the table `MURID`", c: "`ID_Buku` from `BUKU` becomes a foreign key in `MURID`", d: "`ID_Murid` becomes the primary key in the table `BUKU`" },
    explanation: "In a `1:M` relationship, the primary key on the `1` side (`MURID.ID_Murid`) becomes a foreign key on the `M` side (`BUKU.ID_Murid`). If `ID_Buku` is placed in `MURID`, a student can only be linked to one book; `ID_Murid`, on the other hand, cannot be the primary key of `BUKU` because it is repeated.",
  },
  "f3-4.1.5-q01": {
    prompt: "Referring to Table 4.3 in the textbook, match the four main database objects in Microsoft Access with their uses.",
    pairs: { p1: { left: "Table", right: "Stores the data of an entity in columns (fields/attributes) and rows (records)" }, p2: { left: "Query", right: "Requests and accesses particular data from one or more tables" }, p3: { left: "Form", right: "A user interface that makes it easier to enter, display and change data" }, p4: { left: "Report", right: "Provides a formatted presentation of data from tables or queries for printing" } },
    explanation: "The four core objects in Microsoft Access are Table, Query, Form and Report.",
  },
  "f3-4.1.5-q02": {
    prompt: "Referring to Table 4.4 in the textbook, match the field data types (*data type*) in Microsoft Access with their descriptions.",
    pairs: { p1: { right: "Generates a unique counter number automatically in ascending order" }, p2: { right: "Stores character text with a maximum length limited to 255 characters" }, p3: { right: "Stores long text up to one Gigabyte" }, p4: { right: "Only stores numeric values for calculation" }, p5: { right: "Stores date and time values for the years 100 to 9999" } },
    explanation: "Choosing the right data type for each field (attribute) saves storage and keeps the input accurate.",
  },
  "f3-4.1.5-q03": {
    prompt: "Referring to Figure 4.23 (page 136 of the textbook), match the three check boxes in the **Edit Relationships** window with their functions.",
    pairs: { p1: { right: "Makes sure that the foreign key value in a table exists as a primary key in the referenced table" }, p2: { right: "Updates the foreign key automatically when the related primary key changes" }, p3: { right: "Deletes the related foreign key records when the primary key record is deleted" } },
    explanation: "The three referential integrity options keep the data consistent between the parent table and the related table.",
  },
  "f3-4.1.5-q04": {
    prompt: "Match the views and menus in Microsoft Access with the tasks they perform.",
    pairs: { p1: { left: "Design View on a Table", right: "Creates field names (Field Name), chooses data types and sets the Primary Key" }, p2: { left: "Datasheet View on a Table", right: "Enters data records directly into the rows and columns of the table" }, p3: { right: "Links the matching attributes between two tables (for example MURID and MARKAH)" } },
    explanation: "Design View builds the structure of the fields and keys, Datasheet View fills in the records, and Relationships builds the relationship lines.",
  },
  "f3-4.1.5-q05": {
    prompt: "Match each of the following attributes with the most suitable Microsoft Access data type.",
    pairs: { p1: { left: "Nama_Murid and Nama_Kelas" }, p2: { left: "Bilangan_Murid (e.g. 35)" } },
    explanation: "Names use Short Text, the number of students uses Number because its value is digits only, dates use Date/Time and long comments use Long Text.",
  },
  "f3-4.1.5-q06": {
    prompt: "What does the abbreviation **DBMS** mean and what are examples of DBMS software other than Microsoft Access listed on page 127 of the textbook?",
    options: { a: "Database Management System, for example MySQL and Oracle", b: "Database Management System, for example the languages SQL and Python", c: "Data Base Machine Software, for example MySQL and Oracle", d: "Database Management System, for example Microsoft Excel and Word" },
    explanation: "DBMS means Database Management System. Examples are Microsoft Access, MySQL, Oracle, DB2, Informix, Sybase, PostgreSQL and SQL Server. SQL and Python are languages, while Excel and Word are not database software.",
  },
  "f3-4.1.5-q07": {
    prompt: "Which symbols are **NOT allowed** in an attribute/field name in Microsoft Access?",
    options: { a: "Full stop (`.`) and exclamation mark (`!`), as in `ID.Murid!`", b: "Underscore (`_`) and hyphen (`-`), as in `ID_Murid`", c: "Uppercase letters A to Z and lowercase letters a to z", d: "Digits 1 to 9 at the end of a name, as in `Markah1`" },
    explanation: "The textbook (page 131) states that attribute names cannot contain symbols such as full stops (`.`), exclamation marks (`!`) and equals signs (`=`). Letters, digits, underscores and hyphens are allowed.",
  },
  "f3-4.1.5-q08": {
    prompt: "Referring to the fact note on page 132 of the textbook, why is the practice of using an underscore `_`, as in `Nama_Murid` (without spaces), strongly encouraged even though Access allows spaces?",
    options: { a: "In SQL statements, attribute names cannot be separated by spaces", b: "Spaces change the data type of the field to `Number`", c: "The underscore automatically makes the field a primary key", d: "Field names with an underscore are automatically displayed as the form title" },
    explanation: "When writing SQL (such as `SELECT Nama_Murid FROM MURID`), an attribute name separated by spaces without special enclosing symbols will trigger a syntax error.",
  },
  "f3-4.1.5-q09": {
    prompt: "Referring to Uji Minda 4.13 (page 148): if `ID_Murid` in the table `MURID` uses the format `'SM101'` (`Short Text`), what data type MUST be set for the foreign key `ID_Murid` in the table `MARKAH`?",
    explanation: "The data type of a foreign key must match the primary key it refers to, so `ID_Murid` in `MARKAH` is also `Short Text`. To create a relationship and Enforce Referential Integrity, the linking fields in both tables must have matching data types; `AutoNumber` and `Number` cannot store values like `SM101`.",
  },
  "f3-4.1.5-q10": {
    prompt: "Referring to Figure 4.15 in the textbook, what is the correct order of planning steps before producing the table, form, query and report objects for the `SisMaP` system?",
    options: { a: "Purpose → Entities → Attributes → Relationships and cardinality → Produce the database", b: "Purpose → Attributes → Entities → Relationships and cardinality → Produce the database", c: "Entities → Attributes → Purpose → Relationships and cardinality → Produce the database", d: "Purpose → Entities → Attributes → Produce the database → Relationships and cardinality" },
    explanation: "Figure 4.15 outlines 5 ordered steps: purpose → entities → attributes → relationships/cardinality → building the database. The purpose determines the entities needed, attributes can only be determined after the entities have been identified, and relationships are planned before the database is produced.",
  },
  "f3-4.1.6-q01": {
    prompt: "Referring to Figure 4.25 in the textbook, arrange the steps to produce `BORANG MURID` (the student form) using the **Form Wizard** in Microsoft Access.",
    steps: { s1: "On the menu bar, click the Create tab and choose Form Wizard", s2: "Choose the table MURID and click the >> button to move all fields to Selected Fields, then click Next", s3: "Choose the Columnar layout type and click Next", s4: "Type the form title as BORANG MURID and click Finish" },
    explanation: "The Form Wizard guides you in building a form by choosing the table/fields (`>>`), choosing the layout (`Columnar`), and naming the form (`Finish`).",
  },
  "f3-4.1.6-q02": {
    prompt: "Referring to Figure 4.27 in the textbook, arrange the steps to build a combined form from **two related tables** (`MURID` and `MARKAH`).",
    steps: { s1: "Click the Create tab >> Form Wizard, choose the table MURID and click >>", s2: "Next choose the table MARKAH in the same window, click >> and click Next", s3: "Choose the option Form with subform(s) and click Next", s4: "Choose the Datasheet layout for the subform, name both forms and click Finish" },
    explanation: "Choosing fields from two related tables produces one main form with a subform (`Form with subform(s)`).",
  },
  "f3-4.1.6-q03": {
    prompt: "Referring to Figure 4.28 in the textbook, arrange the steps for **adding a new record** to a database using a form that has been built.",
    steps: { s1: "Open the form and click the New (blank) record icon [>*] on the navigation bar at the bottom of the form", s2: "Type the student data in the empty spaces of Borang Murid and the mark data in the Subform", s3: "Press the Enter key to save and move on to the next entry", s4: "Open the tables MURID and MARKAH to confirm that the number of new records has increased" },
    explanation: "Records entered through a form are automatically saved into the original relational tables.",
  },
  "f3-4.1.6-q04": {
    prompt: "If you accidentally move all the fields to `Selected Fields` and only want to choose **two particular fields**, arrange the corrective actions in the Form Wizard window.",
    steps: { s1: "Click the << button to move all the fields back to the Available Fields area", s2: "Click the first field you want and click the single > button", s3: "Click the second field you want and click the single > button, then click Next" },
    explanation: "The `<<` button returns all the fields, while the `>` button moves one selected field at a time.",
  },
  "f3-4.1.6-q05": {
    prompt: "Arrange the record navigation flow at the bottom of a form (Table 4.5): from the first record, go to the next record, then jump to the last record, and finally create a new blank record.",
    steps: { s1: "Click the |< button", s2: "Click the > button", s3: "Click the >| button", s4: "Click the >* button" },
    explanation: "Table 4.5 explains the functions of the record navigation buttons: `|<` (first), `<` (previous), `>` (next), `>|` (last) and `>*` (new record).",
  },
  "f3-4.1.6-q06": {
    prompt: "What is the main function of the **form** object in a database system?",
    options: { a: "An interface for entering, displaying and modifying records", b: "Displaying a summary of grouped data in a format ready for printing", c: "Replacing the table so that data is not stored in a table", d: "Filtering records that meet certain criteria from a table" },
    explanation: "A form acts as a user interface so that entering and managing records is more orderly than editing the raw table directly. The data is still stored in the table; a printed summary is the function of a report and filtering records is the function of a query.",
  },
  "f3-4.1.6-q07": {
    prompt: "In the Form Wizard window (page 141 of the textbook), what is the difference between the `>` button and the `>>` button?",
    options: { a: "`>` moves one selected field; `>>` moves all the fields", b: "`>` moves all the fields; `>>` moves one selected field", c: "`>` moves one field; `>>` returns all the fields to the original list", d: "`>` is for ascending sort; `>>` is for descending sort" },
    explanation: "`>` moves the single selected field; `>>` moves all the fields at once to the selected fields area. The `<` and `<<` buttons, on the other hand, return fields to the original list.",
  },
  "f3-4.1.6-q08": {
    prompt: "Referring to the table of form layout types on page 142 of the textbook, which layout **displays records one by one** on the screen?",
    options: { b: "Tabular (displays all records in table form)", c: "Datasheet (displays all records like a data sheet)" },
    explanation: "The `Columnar` layout displays one record at a time so that the user can focus on filling in the fields without getting the wrong row.",
  },
  "f3-4.1.6-q09": {
    prompt: "When entering a new record using `Borang Murid`, which has a `Borang Markah (Subform)` (pages 146–147), why does the user NOT need to type `ID_Murid` again in the Subform?",
    options: { a: "The form and subform are linked through `ID_Murid`, so it is filled in automatically", b: "The table `MARKAH` does not have an `ID_Murid` field at all", c: "The subform only displays data and does not store any records", d: "`ID_Murid` is an `AutoNumber` field generated by Access itself in every table" },
    explanation: "The advantage of `Form with subform(s)` is that the linking key `ID_Murid` is matched automatically without having to be typed repeatedly.",
  },
  "f3-4.1.6-q10": {
    prompt: "If the data type of a field is set to `Number`, what **default value** is displayed in a new blank form space (fact note on page 146)?",
    options: { c: "Empty (no value)" },
    explanation: "In Microsoft Access, a field with the data type `Number` is given a default value of zero (`0`).",
  },
  "f3-4.1.7-q01": {
    prompt: "Complete the special character symbol in the following SQL statement to access **all the attributes** of the entity `MURID` (Example 2 on page 151 of the textbook):\n\n`SELECT ____ FROM MURID;`",
    explanation: "The asterisk symbol (`*`) after `SELECT` accesses all the attributes (fields) in the table.",
  },
  "f3-4.1.7-q02": {
    prompt: "Complete the SQL clause keyword to filter only the records that meet certain criteria:\n\n`SELECT Nama_Murid, Kaum FROM MURID ____ Jantina = \"PEREMPUAN\";`",
    explanation: "The `WHERE` clause is used to state the criteria condition for filtering records.",
  },
  "f3-4.1.7-q03": {
    prompt: "Complete the SQL keyword to sort the query results by `Nama_Murid` in **ascending order (A to Z)** (Table 4.8 in the textbook):\n\n`SELECT Nama_Murid FROM MURID ORDER BY Nama_Murid ____;`",
    explanation: "`ASC` (Ascending) sorts records in ascending order from A to Z (or small values to large).",
  },
  "f3-4.1.7-q04": {
    prompt: "Complete the SQL keyword to sort the `ID_Guru` records in **descending order (Z to A / large to small)** as in Query 4 of Activity 4.6:\n\n`SELECT ID_Guru, Nama_Guru FROM GURU_PENASIHAT ORDER BY ID_Guru ____;`",
    explanation: "`DESC` (Descending) sorts records in descending order from Z to A (for example GP05 to GP01).",
  },
  "f3-4.1.7-q05": {
    prompt: "Complete the SQL keyword that states the name of the source entity/table for data access:\n\n`SELECT ID_Murid, Nama_Murid ____ MURID;`",
    explanation: "The `FROM` statement specifically states the name of the entity (table) from which the attributes are accessed.",
  },
  "f3-4.1.7-q06": {
    prompt: "Given the table `MURID` (Figure 4.30 in the textbook: 8 students made up of 4 `PEREMPUAN` (female) and 4 `LELAKI` (male)). How many rows of records are displayed for the following query?\n\n```sql\nSELECT Nama_Murid, Jantina\nFROM MURID\nWHERE Jantina = \"PEREMPUAN\";\n```",
    explanation: "Only the records that meet the criterion `Jantina = \"PEREMPUAN\"` are returned, which is 4 records (Damia, Dhia, Jessica and Devi).",
  },
  "f3-4.1.7-q07": {
    prompt: "Why does the statement `SELECT Nama_Murid FROM MURID WHERE Kaum = MELAYU;` not display the list of Malay students as wanted (fact note on page 152)?",
    options: { a: "The text value `MELAYU` is not enclosed in quotation marks (`\"MELAYU\"`)", b: "The keyword `SELECT` must be written in lowercase letters", c: "The semicolon `;` is not allowed at the end of a statement", d: "The `WHERE` clause must be written before the `FROM` clause" },
    explanation: "A text criterion in a `WHERE` clause must be placed inside quotation marks (`\"MELAYU\"` or `'MELAYU'`). The textbook (page 152) calls this mistake a syntax error. Without quotation marks, `MELAYU` is treated as a field name, not a text value: Access displays the *Enter Parameter Value* box, while other DBMSs report that the field `MELAYU` does not exist.",
  },
  "f3-4.1.7-q08": {
    prompt: "Referring to Activity 4.6 (table `GURU_PENASIHAT`), which SQL statement displays `ID_Guru`, `ID_Murid`, `Nama_Guru` and `Unit_Beruniform` specifically for the **KADET POLIS** (police cadet) unit only?",
    explanation: "The four attributes wanted are listed after `SELECT`, followed by `FROM GURU_PENASIHAT` and the condition `WHERE Unit_Beruniform = \"KADET POLIS\"`. Text values must be enclosed in quotation marks, `ORDER BY` only sorts (does not filter), and `FROM` must be written before `WHERE`.",
  },
  "f3-4.1.7-q09": {
    prompt: "In Microsoft Access, what is the menu sequence to open the space for typing SQL commands directly (Figure 4.36 in the textbook)?",
    options: { a: "Create >> Query Design, add a table, then View >> SQL View", b: "Create >> Query Wizard, choose a table, then View >> Design View", c: "Create >> Table Design, add fields, then View >> SQL View", d: "Create >> Form Wizard, choose a table, then View >> Layout View" },
    explanation: "Figure 4.36 shows the steps `Create >> Query Design`, choose a table, click `View >> SQL View`, type the SQL statement and click `Run`. Table Design and Form Wizard build tables and forms, while Design View is not a space for typing SQL.",
  },
  "f3-4.1.7-q10": {
    prompt: "Arrange the four clauses of the following SQL statement in the correct standard syntax order.",
    steps: { s2: "FROM MURID" },
    explanation: "The order of SQL clauses must follow `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
  },
  "f3-4.1.7-q11": {
    prompt: "Referring to Figure 4.36 in the textbook, arrange the steps for running and saving an SQL query as `PERTANYAAN 1` in Microsoft Access.",
    steps: { s1: "Open Query Design and change the view to SQL View", s2: "Type the statement SELECT * FROM MURID;", s3: "Click the Run (!) button to display the data access results", s4: "Right-click on the Query1 tab, choose Save and name it PERTANYAAN 1" },
    explanation: "After typing the code in SQL View, click Run to test the output before saving it with a meaningful name.",
  },
  "f3-4.1.8-q01": {
    prompt: "Referring to Example 4.6 (Figures 4.37 & 4.38 in the textbook), given 8 `MURID` records:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nHow many records are displayed for `WHERE Jantina = \"PEREMPUAN\" OR Kaum = \"MELAYU\"`?",
    explanation: "The `OR` operator selects records that meet one or both of the conditions: SM101, SM102, SM103, SM106, SM107 and SM108 (6 records; only SM104 and SM105 do not meet either one).",
  },
  "f3-4.1.8-q02": {
    prompt: "Referring to Contoh 4.7 (Rajah 4.39 in the textbook), here are 8 `MURID` records:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nHow many records are displayed for `WHERE Jantina = \"PEREMPUAN\" AND Kaum = \"MELAYU\"`?",
    explanation: "The `AND` operator only selects records that meet BOTH criteria at the same time, namely SM101 (Damia) and SM102 (Dhia) = `2` records.",
  },
  "f3-4.1.8-q03": {
    prompt: "Here are 8 `MURID` records:\n- SM101: PEREMPUAN, MELAYU\n- SM102: PEREMPUAN, MELAYU\n- SM103: LELAKI, MELAYU\n- SM104: LELAKI, CINA\n- SM105: LELAKI, INDIA\n- SM106: PEREMPUAN, CINA\n- SM107: LELAKI, MELAYU\n- SM108: PEREMPUAN, INDIA\n\nHow many records are returned by the query:\n`SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Kaum = \"CINA\";`?",
    explanation: "Only `SM104` (Tan Xue Lieh) meets both conditions `LELAKI` and `CINA` at the same time (`1` record).",
  },
  "f3-4.1.8-q04": {
    prompt: "Referring to the table `GURU_PENASIHAT` (page 160 of the textbook):\n- GP01: BAHASA MELAYU, KADET POLIS, BOLA JARING\n- GP02: BAHASA MELAYU, KADET POLIS, BOLA KERANJANG\n- GP03: MATEMATIK, KADET POLIS, BOLA KERANJANG\n- GP04: MATEMATIK, PANDU PUTERI, BADMINTON\n- GP05: SAINS, PANDU PUTERI, BADMINTON\n\nHow many records are there for `WHERE Persatuan = \"MATEMATIK\" AND Sukan = \"BADMINTON\"`?",
    explanation: "Only `GP04` meets both `Persatuan = \"MATEMATIK\"` AND `Sukan = \"BADMINTON\"`.",
  },
  "f3-4.1.8-q05": {
    prompt: "Based on the table `GURU_PENASIHAT` below (page 160 of the textbook), how many records are displayed for `WHERE Persatuan = \"SAINS\" OR Unit_Beruniform = \"KADET POLIS\"`?",
    explanation: "`KADET POLIS` has 3 records (`GP01, GP02, GP03`) and `SAINS` has 1 record (`GP05`). Combining them with `OR` returns `4` records.",
  },
  "f3-4.1.8-q06": {
    prompt: "Complete the SQL Boolean operator to access the records of students who are in class `'3 ASERTIF'` **OR** class `'3 BIJAK'`:\n\n`SELECT * FROM MURID WHERE Nama_Kelas = \"3 ASERTIF\" ____ Nama_Kelas = \"3 BIJAK\";`",
    explanation: "A student is only in one class at a time; to display students from both classes, the `OR` operator must be used (if you use `AND`, the result is 0 records!).",
  },
  "f3-4.1.8-q07": {
    prompt: "Referring to Tables 4.9 and 4.10 in the textbook (`1` represents TRUE, `0` represents FALSE): what is the result of `1 AND 0` (`1 ∧ 0`)?",
    accept: ["0", "FALSE"],
    explanation: "In the truth table for `AND` (`P ∧ Q`), if one of the criteria has the value `0` (FALSE), the result is `0` (FALSE).",
  },
  "f3-4.1.8-q08": {
    prompt: "When does the Boolean expression `kriteria_1 OR kriteria_2` in a `WHERE` clause return the value `PALSU` (false, the record is not selected)?",
    options: { a: "When both criteria are FALSE", b: "When `kriteria_1` is TRUE and `kriteria_2` is FALSE", c: "When both criteria are TRUE", d: "When only one of the criteria is FALSE" },
    explanation: "Referring to Table 4.9 in the textbook, `P OR Q` only gives `PALSU` (false) when `P = PALSU` and `Q = PALSU`. If at least one criterion is TRUE, the result of `OR` is TRUE and the record is selected.",
  },
  "f3-4.1.8-q09": {
    prompt: "A teacher wants to find female students who got an ASK mark of at least 80 from the table `KEPUTUSAN`. Which `WHERE` clause is correct?",
    explanation: "Both conditions (female AND mark >= 80) must be met at the same time, and the attribute name must be written in full on both sides of `AND`.",
  },
  "f3-4.1.8-q10": {
    prompt: "Why does the clause `WHERE Kaum = \"MELAYU\" OR \"CINA\"` not display the CINA (Chinese) students?",
    options: { a: "The attribute needs to be repeated: `Kaum = \"MELAYU\" OR Kaum = \"CINA\"`", b: "The `OR` operator only selects records that meet the first criterion", c: "The `AND` operator should be used to select two ethnic groups", d: "The quotation marks need to be removed: `Kaum = MELAYU OR CINA`" },
    explanation: "The general syntax on page 158 sets out `WHERE kriteria_1 OR kriteria_2`, where each criterion is a complete expression `atribut = nilai` (attribute = value). `\"CINA\"` alone is not a complete criterion because it is not compared with `Kaum`, so in most DBMSs (for example SQLite and MySQL) this statement runs without an error message but only displays the MELAYU (Malay) students. `AND`, on the other hand, returns 0 records because a student cannot be both MELAYU and CINA at the same time.",
  },
  "f3-4.1.8-q11": {
    prompt: "In the mathematical logic notation on pages 158–159 of the textbook, what symbols represent the `OR` operator and the `AND` operator?",
    options: { a: "`OR` is represented by the symbol `∨`, while `AND` is represented by the symbol `∧`", b: "`OR` is represented by the symbol `∧`, while `AND` is represented by the symbol `∨`", c: "`OR` is represented by the symbol `*`, while `AND` is represented by the symbol `/`", d: "Both are represented by the symbol `#`" },
    explanation: "The textbook shows the truth table `P ∨ Q` for the `OR` operator and `P ∧ Q` for the `AND` operator.",
  },
  "f3-4.1.8-q12": {
    prompt: "Consider the following two queries on the same table:\n- Query X: `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" OR Kaum = \"INDIA\";`\n- Query Y: `SELECT * FROM MURID WHERE Jantina = \"LELAKI\" AND Kaum = \"INDIA\";`\nWhich statement is always true?",
    options: { a: "X returns a number of records greater than or equal to Y", b: "Y returns a number of records greater than or equal to X", c: "X and Y always return exactly the same records", d: "X always returns more records than Y" },
    explanation: "The result of `AND` is a subset of the result of `OR`: every record that meets both conditions certainly meets at least one condition. The numbers can be equal (for example if all the LELAKI (male) students are INDIA (Indian) and all the INDIA students are male), but Y is never more than X. So X is not necessarily more, and the two are not necessarily the same.",
  },
  "f3-4.1.9-q01": {
    prompt: "Referring to Figure 4.40 in the textbook, arrange the steps for generating a report using the **Report Wizard** in Microsoft Access.",
    steps: { s1: "On the menu bar, click the Create tab and choose Report Wizard", s2: "Choose the source query or table and click >> to select fields into Selected Fields", s3: "Determine the grouping level/order of the fields and choose the sort field (Ascending or Descending)", s4: "Choose the layout (Stepped/Block/Outline) and the page orientation (Portrait/Landscape)", s5: "Enter the report title and click Finish" },
    explanation: "The Report Wizard guides the user in choosing the source query, fields, sort order, layout/orientation and report title before clicking Finish.",
  },
  "f3-4.1.9-q02": {
    prompt: "If the report wanted involves combining information from **several different tables** with filter criteria (page 161 of the textbook), arrange the correct workflow.",
    steps: { s1: "Make sure the related tables already have relationships (Relationships)", s2: "Build and save a Query to access the combined information wanted", s3: "Launch Create >> Report Wizard and choose that Query in the Tables/Queries list", s4: "Complete the report format and check the report output for printing" },
    explanation: "When the information comes from several tables or needs filter criteria, a Query has to be produced first before generating a Report.",
  },
  "f3-4.1.9-q03": {
    prompt: "Referring to Praktis Amali 4.6 (page 164 of the textbook), arrange the steps to produce a printed report for female Malay students.",
    steps: { s1: "Write the SQL query: SELECT * FROM MURID WHERE Jantina = \"PEREMPUAN\" AND Kaum = \"MELAYU\";", s2: "Run the query and save it as OPERATOR AND", s3: "Open the Report Wizard, choose Query: OPERATOR AND and move all the fields", s4: "Generate the report and print it for the teacher to check" },
    explanation: "The report is generated directly from the results of the saved query `OPERATOR AND`.",
  },
  "f3-4.1.9-q04": {
    prompt: "Arrange the four main stages of developing a complete database system from the beginning until the final report is produced.",
    steps: { s1: "Build the entity Tables, set the primary keys and build the Relationships", s2: "Build Forms and enter the data records through the forms", s3: "Build Queries using SQL commands to filter specific data", s4: "Generate Reports based on the query results for presentation/printing" },
    explanation: "Tables must be built first because the other objects depend on them, and reports are generated last from the query results. Forms and queries are separate objects, so they can be built in any order; the textbook uses the flow Table → Form (data entry) → Query (access/filtering) → Report (presentation/printing).",
  },
  "f3-4.1.9-q05": {
    prompt: "Arrange the way to rename (*Rename*) a report that has been saved in the All Access Objects panel (Uji Minda 4.16).",
    steps: { s1: "Make sure the tab of the report you want to rename has been closed first", s2: "Right-click the mouse on the name of the report in the All Access Objects area", s3: "Choose the Rename menu, type the new report name and press Enter" },
    explanation: "A report object in Access needs to be closed first before it can be renamed through right-click >> Rename.",
  },
  "f3-4.1.9-q06": {
    prompt: "Referring to Figure 4.41 (page 164 of the textbook), what are the **three report layout options** provided in the Report Wizard?",
    options: { a: "Stepped, Block and Outline", b: "Columnar, Datasheet and Justified", c: "Short Text, Long Text and AutoNumber", d: "Portrait, Landscape and Stepped" },
    explanation: "Figure 4.41 shows three types of report layout in the Report Wizard, namely Stepped, Block and Outline. Columnar, Datasheet and Justified are Form Wizard layouts, Portrait and Landscape are page orientations, and Short Text through AutoNumber are data types.",
  },
  "f3-4.1.9-q07": {
    prompt: "What are the two database objects that can be chosen as the data source when generating a **Report** (Uji Minda 4.15)?",
    options: { a: "Table or Query", b: "Existing Form or Report", c: "Table only", d: "Macro or Module" },
    explanation: "In Step 2 of the Report Wizard (`Tables/Queries`), the user can choose any existing Table or Query. A Query can also be a source, so the answer is not Table only; forms, reports, macros and modules are not listed as data sources.",
  },
  "f3-4.1.9-q08": {
    prompt: "What is the maximum number of attributes (fields) that can be included in a Microsoft Access report (fact note on page 164)?",
    options: { a: "255 attributes", b: "4 attributes only", c: "10 attributes only", d: "1 attribute only" },
    explanation: "The fact note on page 164 states that the maximum number of attributes that can be included in a report is 255.",
  },
  "f3-4.1.9-q09": {
    prompt: "Apart from using the `Report Wizard`, what is the fastest way to generate an instant report from one table or query that is currently selected (fact note on page 161)?",
    options: { a: "Click the `Report` icon on the Create tab", b: "Click the `Report Design` icon on the Create tab", c: "Click the `Form` icon on the Create tab", d: "Click `Print Preview` on the File tab" },
    explanation: "The `Report` button on the `Create` tab generates a report immediately with just one click based on the active table/query. `Report Design` opens a blank report for you to design yourself, `Form` generates a form, and `Print Preview` only previews an existing object.",
  },
  "f3-4.1.9-q10": {
    prompt: "What is the difference in main purpose between the **Form** object and the **Report** object?",
    options: { a: "A Form is for entering and updating data; a Report is for presentation and printing", b: "A Form is for presentation and printing; a Report is for entering and updating data", c: "A Form is for filtering records with SQL; a Report is for storing data permanently", d: "Forms and Reports are both used for entering and updating data" },
    explanation: "A Form makes it easier for users to input/edit records, while a Report formats the results of data/queries for neat display and printing.",
  },
  "f3-4.2-b01": {
    prompt: "Classify each of the following calls or definitions as a Built-in Function, User-defined Function or Procedure.",
    cards: { c1: "`sum(markah)` and `round(purata, 2)` from the Python library", c3: "`def papar_menu(): print(\"1. Tambah  2. Keluar\")` (no return)", c4: "`abs(peratus)` and `min(senarai_masa)`" },
    explanation: "`sum`, `round`, `abs` and `min` are Python built-in functions; a `def` subroutine that returns a value with `return` is a user-defined function; a `def` subroutine without `return` is a procedure.",
  },
  "f3-4.2-b02": {
    prompt: "Trace the Python code below and state its final output.",
    explanation: "`max(skors) - min(skors) = 92 - 64 = 28`. The index of `92` in the list is `1`. So `28 + 1 = 29`.",
  },
  "f3-4.2-b03": {
    prompt: "Trace this function that returns two values and type the output that is printed.",
    explanation: "`a` receives 5 and `b` receives 2. The first value returned, `b * 2 = 2 * 2 = 4`, is stored in `x`, while the second value, `a + 3 = 5 + 3 = 8`, is stored in `y`. So `x - y = 4 - 8 = -4`. If the order of the returned values is reversed, the answer becomes `4`.",
  },
  "f3-4.2-b04": {
    prompt: "Tarmini buys a pair of shoes at a cost price of RM80 (`h1 = 80`) and sells it at RM68 (`h2 = 68`). What number is printed by `abs(round(((h2 - h1) / h1) * 100, 2))`?",
    explanation: "`((68 - 80) / 80) * 100 = (-12 / 80) * 100 = -15.0`. The function `abs(-15.0)` makes it positive, giving `15.0`.",
  },
  "f3-4.2-b05": {
    prompt: "A programmer wants to calculate the average mark using the *function* `purata_senarai`, but the call `print(purata_senarai(data) + 10)` triggers `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. Click the line that is the cause of the bug.",
    explanation: "Line 4 uses `print(p)` instead of `return p`, so `purata_senarai(data)` returns `None` and cannot be added to `10`.",
  },
  "f3-4.2-b06": {
    prompt: "Click the line that causes a `NameError` when the code below is run.",
    explanation: "The parameters defined on line 1 are `(panjang, lebar)`, but line 2 refers to the variables `p` and `l`, which do not exist, so it triggers `NameError: name 'p' is not defined`. Line 2 should be `perimeter = 2 * (panjang + lebar)`.",
  },
  "f3-4.2-b07": {
    prompt: "Arrange the following lines of code to build a modular program that converts a Celsius temperature to Fahrenheit using a `function` and prints the result. Define the function first, before the main program.",
    steps: { s4: "suhu_c = float(input(\"Celsius temperature: \"))", s6: "print(\"Fahrenheit temperature:\", suhu_f)" },
    explanation: "Define the function `tukar_fahrenheit(celsius)` with `return round(f, 1)` first, then read `float(input(...))`, call the function and print the result.",
  },
  "f3-4.2-b08": {
    prompt: "Select **all** the correct statements about writing and testing a `function` and a `procedure` in Python.",
    options: { a: "Every function and procedure should be tested separately before being combined into the main program.", b: "A function in Python can return more than one value by using commas in the `return` statement.", c: "A procedure in Python must begin with the keyword `proc` and not `def`.", d: "Passing the argument `kira(\"x\")` sends the letter string `\"x\"` and not the value of the variable `x`." },
    explanation: "In Python, both functions and procedures use `def` (there is no `proc` keyword); separate modular testing, returning multiple values with commas, and the difference between `\"x\"` and `x` are all true.",
  },
  "f3-4.2-b09": {
    prompt: "What output is displayed by the following program?",
    explanation: "`mata_ganjaran(85)` → `0`, `mata_ganjaran(150)` → `10`, `mata_ganjaran(220)` → `30`. Total points = `0 + 10 + 30 = 40`.",
  },
  "f3-4.2-b10": {
    prompt: "Why does calling `random.randint(1, 10)` directly on the first line of a Python file trigger `NameError: name 'random' is not defined`?",
    options: { a: "Because the `random` module has not been imported using the statement `import random`.", b: "Because `randint` only accepts negative numbers as arguments.", c: "Because Python 3.6.5 does not support generating random numbers.", d: "Because `random.randint` is a procedure that does not return any value." },
    explanation: "`random` is a library module that must be brought in with `import random` at the top of the code before its functions are used.",
  },
  "f3-4.2-b11": {
    prompt: "In `def semak(n):`, if `n` is an even number the function returns `\"Genap\"`, but for an odd number it returns `None`. What is the cause?",
    options: { a: "There is no `return` for the odd case, so Python returns the default value `None`.", b: "The modulus operator `%` cannot be used inside the body of a function.", c: "The string `\"Genap\"` cannot be returned by a `return` statement in Python.", d: "The parameter `n` must be named `nombor` so that the `if` condition can be evaluated." },
    explanation: "When `n` is odd (`n % 2 == 0` is `False`), execution reaches the end of the function without meeting any `return`, so Python implicitly returns `None`. It is fixed by adding the branch `else: return \"Ganjil\"`.",
  },
  "f3-4.2.1-q01": {
    prompt: "Classify each of the following subprogram characteristics as either Function or Procedure according to the KSSM programming concept.",
    cards: { c1: "Returns one or several values to the caller using a return statement", c2: "Carries out a specific task such as displaying a menu without returning a calculated value", c3: "The result of its call can be stored directly in a variable, such as baki = kiraBaki(220, 200)", c4: "In Python, it is regarded as an implicit function that returns the default value None" },
    explanation: "A function processes data and returns a value through return, while a procedure carries out an action (such as printing to the screen) without returning a calculated value (it returns None implicitly in Python).",
  },
  "f3-4.2.1-q02": {
    prompt: "Based on the Python code segment `def sambut(nama):` and the call `sambut(\"Aina\")`, classify each element as Parameter or Argument.",
    buckets: { arg: "Argument" },
    cards: { c1: "The variable `nama` in the definition `def sambut(nama):`", c2: "The actual data `\"Aina\"` during the call `sambut(\"Aina\")`", c3: "The variables `(panjang, lebar)` in the header `def kiraLuas(panjang, lebar):`", c4: "The values `(12, 5)` passed in the statement `luas = kiraLuas(12, 5)`" },
    explanation: "A parameter is the receiving variable in the header of a def definition, while an argument is the actual value or data passed when the subprogram is called.",
  },
  "f3-4.2.1-q03": {
    prompt: "In the farm simulation game *MyStemVille*, classify each of the following tasks as more suitable to be built as a Function or a Procedure.",
    buckets: { fn: "Suitable as a Function", proc: "Suitable as a Procedure" },
    cards: { c1: "Calculates and returns the balance of funds after buying a Paddy Field (220 - 200 = 20)", c2: "Displays the welcome screen and the game rules", c3: "Determines and returns the player's total reward points", c4: "Prints the list of crop choices in the main menu" },
    explanation: "Any subprogram that needs to send back a calculated value (such as the fund balance of 20 in MyStemVille) is built as a function, while displaying a menu or instructions is built as a procedure.",
  },
  "f3-4.2.1-q04": {
    prompt: "Classify the following statements as Advantages of Modular Subprograms or Non-Modular Programming Practices.",
    buckets: { mod: "Advantages of Modular Subprograms", nonmod: "Non-Modular Program" },
    cards: { c1: "The same instruction code can be called again and again without copying the lines of code", c2: "Easy to debug and maintain because the problem is broken into small parts", c3: "Writing similar calculation blocks again and again in every part of a long program", c4: "Hard to check when an error occurs because all the instructions are mixed in one single block" },
    explanation: "Using functions and procedures makes a program neat, organised, modular, reusable and easy to debug.",
  },
  "f3-4.2.1-q05": {
    prompt: "Classify the following Python subprogram syntax components according to their roles.",
    buckets: { definisi: "Subprogram Definition Components", pulangan: "Return / Return Value Components" },
    cards: { c1: "The keyword `def` followed by the subprogram name and a colon `:`", c2: "The block of statements in the subprogram body that is indented from the left margin", c3: "The `return` statement that sends the processing result to the caller", c4: "The default value `None` when a subprogram ends without a `return` statement" },
    explanation: "A subprogram definition uses `def nama(parameter):` with an indented body, while `return` (or an implicit `None` for a procedure) handles the return value.",
  },
  "f3-4.2.1-q06": {
    prompt: "What is the main difference between a `function` and a `procedure` in the structure of instruction code?",
    options: { a: "A function returns a value to the caller through `return`, while a procedure does not return a value.", b: "A procedure must have a return statement, while a function is not allowed to use return.", c: "A function cannot receive any parameters, while a procedure must receive at least two parameters.", d: "A procedure only exists as a built-in in Python and cannot be written by the programmer." },
    explanation: "The defining characteristic of a function is that it returns one or more values using a `return` statement, whereas a procedure carries out a specific task without returning a value.",
  },
  "f3-4.2.1-q07": {
    prompt: "In the Python programming language, what value is returned automatically by a `procedure` (a subprogram without a `return` statement) when it is called?",
    options: { d: "Empty string \"\"" },
    explanation: "In Python, a procedure is an implicit function that returns the default value `None` when there is no `return` statement.",
  },
  "f3-4.2.1-q08": {
    prompt: "Look at the code below. What are the correct terms for `x, y` on line 1 and `8, 3` on line 4?",
    options: { a: "`x, y` are arguments; `8, 3` are parameters.", b: "`x, y` are parameters; `8, 3` are arguments.", c: "Both `x, y` and `8, 3` are global constants.", d: "`x, y` are return values; `8, 3` is a built-in function." },
    explanation: "`x, y` in the definition header `def tolak(x, y):` are parameters, while `8, 3` in the call `tolak(8, 3)` are arguments.",
  },
  "f3-4.2.1-q09": {
    prompt: "In the *MyStemVille* game example in the textbook, a player has a balance of 220 and buys a Paddy Field costing 200. Why is the subprogram for calculating the balance of funds suitable to be written as a `function`?",
    options: { a: "Because the balance of 20 needs to be returned to the main program to update the player's current funds.", b: "Because a procedure is not allowed to do any subtraction operation `-` in its body.", c: "Because the keyword `def` in Python is only valid for financial calculations.", d: "Because a function does not need any input arguments from the player." },
    explanation: "The new balance (20) must be returned through `return` so that the main program can store it and use it for the next purchase.",
  },
  "f3-4.2.1-q10": {
    prompt: "Which of the following is **not** a purpose of dividing a large program into several `function` and `procedure` subprograms?",
    options: { a: "To make the structure of the instruction code neater, more organised and modular.", b: "To allow the same subprogram to be reused again and again without rewriting the code.", c: "To make debugging and maintaining the program easier.", d: "To prevent the programmer from using selection and repetition control structures." },
    explanation: "Functions and procedures can combine sequence, selection and repetition structures inside them; their purpose is modularity, code reuse and ease of maintenance.",
  },
  "f3-4.2.2-q01": {
    prompt: "Trace the Python code below (based on Example 4.8 in the textbook) and state the output displayed.",
    explanation: "The built-in function `sum()` adds up all the elements in the list: 87 + 70 + 80 + 78 = 315.",
  },
  "f3-4.2.2-q02": {
    prompt: "State the output printed when the following code segment is executed.",
    explanation: "`max(markah)` returns 87 and `min(markah)` returns 70. So 87 - 70 = 17.",
  },
  "f3-4.2.2-q03": {
    prompt: "What index value is displayed by the sub-function `.index()` in the code below?",
    explanation: "`min(jumlah)` is 70. In a Python list, which is indexed from 0 (`87` at index 0, `70` at index 1), `jumlah.index(70)` returns `1`.",
  },
  "f3-4.2.2-q04": {
    prompt: "Trace the calls to the built-in functions `abs()` and `len()` below, then type the output.",
    explanation: "`len(\"KRIPTO\")` returns 6 characters and `abs(-14)` makes the negative value positive, giving 14. So 6 + 14 = 20.",
  },
  "f3-4.2.2-q05": {
    prompt: "What value is displayed by the built-in function `round()` in the following statement?",
    explanation: "`round(78.8674, 2)` rounds the decimal value to 2 decimal places; the third digit is 7 (>= 5), so the result is `78.87`.",
  },
  "f3-4.2.2-q06": {
    prompt: "Trace the *user-defined function* for cake orders below and state its final output.",
    explanation: "The user-defined function `jumlah_harga(3, 45)` multiplies 3 × 45 = 135 and returns 135 into the variable `bayaran`.",
  },
  "f3-4.2.2-q07": {
    prompt: "Complete the first line that must be written so that `random.randint(1, 6)` can be used in Python.",
    explanation: "The module `random` needs to be called using the statement `import random` before the sub-function `random.randint(1, 6)` can be executed.",
  },
  "f3-4.2.2-q08": {
    prompt: "Which statement is true about a *built-in function* in Python?",
    options: { a: "It is stored in the Python library, its source code is hidden and its function name cannot be changed as you like.", b: "It must be redefined using the keyword `def` at the start of every new program file.", c: "It is limited to only the functions `print()` and `input()` in Python 3.6.5.", d: "It cannot receive lists or variables as arguments." },
    explanation: "Built-in functions are provided ready-made in the Python library with fixed descriptive names such as `print()`, `sum()`, `max()`, `min()`, `len()`, `abs()` and `round()`.",
  },
  "f3-4.2.2-q09": {
    prompt: "Which of the following calls in a Python program calls a *user-defined function*?",
    explanation: "`max()`, `round()` and `len()` are built-in functions available in the Python library. `kira_diskaun()` is not in the Python library, so it must be written by the programmer using `def kira_diskaun(harga, kadar):`, which is a user-defined function.",
  },
  "f3-4.2.2-q10": {
    prompt: "What is the range of random integers that can be generated by the call `random.randint(0, 5)` after `import random`?",
    options: { a: "Any integer from 0 to 5, including both 0 and 5.", b: "Integers from 0 to 4 only (5 is not included, as with range).", c: "Random decimal numbers between 0.0 and 5.0.", d: "Only the value 0 or the value 5." },
    explanation: "Unlike `range(0, 5)`, the function `random.randint(a, b)` returns a random integer `N` that satisfies `a <= N <= b` (including 0 and 5).",
  },
  "f3-4.2.2-q11": {
    prompt: "What output is displayed by the following Python code?",
    explanation: "The value `25.0` has a decimal point, so the built-in function `type(x)` returns `<class 'float'>`.",
  },
  "f3-4.2.2-q12": {
    prompt: "In the example of the cake order program in the textbook, why does the programmer build `def jumlah_harga():` as *user-defined* even though Python already has `sum()`?",
    options: { a: "Because the special calculation of the quantity of each type of cake × its unit price is not available as a built-in function.", b: "Because the built-in function `sum()` is not allowed to be used together with the function `print()` in the same program.", c: "Because Python forbids a list of cake prices from being used in the main program.", d: "Because a user-defined function does not need the keyword `return` to return the total price." },
    explanation: "`sum()` only adds up existing values, whereas the shop needs to multiply the quantity of each type of cake by its unit price. A special calculation like this is not available as a built-in function, so the programmer writes their own user-defined function.",
  },
  "f3-4.2.3-q01": {
    prompt: "Fill in the Python keyword used to start the definition of a `function` or `procedure`.",
    explanation: "In Python, both functions and procedures are defined using the lowercase keyword `def`.",
  },
  "f3-4.2.3-q02": {
    prompt: "Complete the statement on the last line so that the function `tambah(x, y)` returns the sum of `x + y`.",
    explanation: "The statement `return jumlah` returns the calculated value to the calling statement.",
  },
  "f3-4.2.3-q03": {
    prompt: "Based on Example 4.12 in the textbook (the song *Selamat Hari Jadi*, Happy Birthday), write the line that calls the `procedure` `lirik` by passing the string argument `\"Ali\"`.",
    explanation: "A procedure is called directly by its name together with the string argument in quotation marks: `lirik(\"Ali\")`.",
  },
  "f3-4.2.3-q04": {
    prompt: "A Python function can return more than one value (textbook page 176). What output is printed by the following code?",
    explanation: "Because `19 > 7` is `True`, the function returns `(7, 19)` into `kecil, besar`. `print(kecil, besar)` prints `7 19`.",
  },
  "f3-4.2.3-q05": {
    prompt: "Complete the definition header of the `procedure` `cetak_garis` that receives one parameter named `panjang` (do not forget the symbol that closes the block header).",
    explanation: "A subprogram definition header must have `def`, the subprogram name, `(panjang)` and end with a colon `:`.",
  },
  "f3-4.2.3-q06": {
    prompt: "In the *Batu Seremban* (five stones) simulation, suppose `random.randint(0, x)` returns the value `4` when `x = 5`. What is the output of the code below?",
    explanation: "`asal` receives 5 and `dikutip` receives 4, so `5 - 4` returns `1`.",
  },
  "f3-4.2.3-q07": {
    prompt: "Look at the code segment below. Why is `cetak_salam` categorised as a `procedure` and not a `function`?",
    options: { a: "Because it only prints to the screen without a `return` statement.", b: "Because it uses the keyword `def` on the first line of its definition.", c: "Because it receives only one parameter `waktu` and not two.", d: "Because the `print()` inside it makes it a built-in function of the Python library." },
    explanation: "In Python, both functions and procedures are written using `def`; the absence of a return value (`return`) makes it a procedure.",
  },
  "f3-4.2.3-q08": {
    prompt: "Which is the correct way of calling to store the two values returned by `def kira_luas_perimeter(sisi): return luas, perimeter`?",
    explanation: "When a function returns two values separated by a comma (`return luas, perimeter`), the caller receives them with two variables on the left of `=` in the matching order.",
  },
  "f3-4.2.3-q09": {
    prompt: "What happens as soon as a `return` statement is executed inside a `function`?",
    options: { a: "The function ends immediately and the return value is sent back to the calling line.", b: "The function will automatically repeat the first `def` line like a `while` loop.", c: "All the lines of code after `return` in the same block still run until the end.", d: "The return value is printed straight to the screen even without the `print()` function in a `.py` script." },
    explanation: "`return` ends the execution of the subprogram immediately and returns the value to the statement that called it.",
  },
  "f3-4.2.3-q10": {
    prompt: "Arrange the following lines of Python code to form the complete *function* for the *Batu Seremban* (five stones) simulation and its call. Follow the usual practice: put the `import` statement on the first line.",
    explanation: "Import the module `random` on the first line (Python only requires the import to happen before `random.randint` is called, but the usual practice is to put it at the top), define `def bilangan_batu(x):` together with the calculation and `return hasil`, then call the function in the main program.",
  },
  "f3-4.2.3-q11": {
    prompt: "Arrange the following lines of code to write a *procedure* for a verse of the song *Chan Mali Chan* and call it twice so that the program displays the output below (the `kambing` (goat) verse first, followed by the `itik` (duck) verse).",
    explanation: "The procedure `korus(haiwan)` is defined first with two indented `print` lines following the output order of each verse, then called with the argument `\"kambing\"` first and `\"itik\"` after that so that the verses are displayed in the required order.",
  },
  "f3-4.2.4-q01": {
    prompt: "Arrange the lines of code to form the *function* `dptPilihanPengguna()` in *Kalkulator Bermenu_2.py* (Example 4.13 in the textbook), which validates an input of 1 to 5.",
    explanation: "The variable `noPilihan` is set to 0 so that the `while` loop asks for input until the user enters a valid number 1..5, then `return noPilihan` returns it.",
  },
  "f3-4.2.4-q02": {
    prompt: "Arrange the lines of code for the *function* `dptDuaNombor()` that reads two integers from the user and returns both of them at the same time.",
    explanation: "`dptDuaNombor()` reads both integers using `int(input(...))` and returns the pair `nombor1, nombor2` through `return`.",
  },
  "f3-4.2.4-q03": {
    prompt: "Arrange the flow of the **main program** section of *Kalkulator Bermenu_2.py* so that the menu loop works correctly until the user chooses `5` (End).",
    explanation: "In the loop `while aktif == 1:`, the procedure `menu()` is displayed and `dptPilihanPengguna()` is obtained; if it is 5 the loop is ended (`aktif = 0`), otherwise two numbers are obtained and passed to the procedure `kiraCetak()`.",
  },
  "f3-4.2.4-q04": {
    prompt: "Arrange the lines of code for the *procedure* `kiraCetak(jenisOperator, a, b)` that carries out an addition or subtraction operation and prints the answer.",
    explanation: "`kiraCetak` receives the operator choice and two numbers `a` and `b`, then selects the operation using `if-elif` and prints the output straight away without `return`.",
  },
  "f3-4.2.4-q05": {
    prompt: "Arrange a modular program for calculating an electricity bill that has one title *procedure* and one calculation *function*. Define both subprograms first before the main program.",
    explanation: "Both subprograms are defined first (the order of the two definitions is free). In the main program, `papar_tajuk()` and `jumlah = kira_caj(150)` can swap places because `kira_caj` does not print anything, but `print(\"Jumlah RM:\", jumlah)` must come after `jumlah` is calculated.",
  },
  "f3-4.2.4-q06": {
    prompt: "In *Kalkulator Bermenu_2.py* (Example 4.13), there are four subprograms: `menu()`, `dptPilihanPengguna()`, `dptDuaNombor()` and `kiraCetak(jenisOperator, a, b)`. Which pair are **procedures**?",
    options: { a: "`menu()` and `kiraCetak(jenisOperator, a, b)`", b: "`dptPilihanPengguna()` and `dptDuaNombor()`", c: "`menu()` and `dptDuaNombor()`", d: "All four are functions because they all use `def`." },
    explanation: "`menu()` and `kiraCetak()` only display text/results on the screen without a `return` statement, while `dptPilihanPengguna()` and `dptDuaNombor()` return input values to the main program.",
  },
  "f3-4.2.4-q07": {
    prompt: "What is the function of the statement `[nom1, nom2] = dptDuaNombor()` in the main program of *Kalkulator Bermenu_2.py*?",
    options: { a: "Stores the two values returned by `dptDuaNombor()` in `nom1` and `nom2`.", b: "Passes the values `nom1` and `nom2` as arguments to the function `dptDuaNombor()`.", c: "Defines a new procedure `dptDuaNombor` that receives the parameters `nom1` and `nom2`.", d: "Changes `nom1` and `nom2` into text strings before they are passed to `kiraCetak()`." },
    explanation: "When `dptDuaNombor()` ends with `return nombor1, nombor2`, the statement `[nom1, nom2] = dptDuaNombor()` assigns the first value to `nom1` and the second value to `nom2`.",
  },
  "f3-4.2.4-q08": {
    prompt: "In `dptPilihanPengguna()`, the loop is written as `while (noPilihan < 1) or (noPilihan > 5):`. If the user types `0`, then `7`, and finally `3`, how many times is the `input()` line inside the loop executed?",
    options: { a: "1 time", b: "2 times", c: "3 times", d: "5 times" },
    explanation: "The initial value `0` starts the loop: first attempt `0` (< 1, repeat), second attempt `7` (> 5, repeat), third attempt `3` (the condition becomes False, so it exits the loop and returns 3), a total of 3 times.",
  },
  "f3-4.2.4-q09": {
    prompt: "Based on Figure 4.58 in the textbook, which of the following explains the importance of using `function` and `procedure` when developing a group project?",
    options: { a: "Subprograms can be divided among group members, shared and reused.", b: "Every group member is forced to write the whole program from start to finish separately.", c: "The program no longer needs to be tested because using `def` automatically removes all logic errors.", d: "The size of the source code file always becomes zero bytes." },
    explanation: "A modular approach allows subprograms to be split by task, tested separately, shared and reused by teammates, which saves time and reduces errors.",
  },
  "f3-4.2.4-q10": {
    prompt: "Trace the complete code below and determine the output displayed.",
    explanation: "`ganda(4)` returns 8 and `ganda(3)` returns 6; `hasil = 8 + 6 = 14`. The procedure `papar(\"Jumlah:\", 14)` prints `Jumlah: 14`.",
  },
  "f3-4.2.5-q01": {
    prompt: "Based on Example 4.16 in the textbook (calculating the volume of a pyramid), click the line that triggers a `NameError` when this function is tested.",
    explanation: "The function header on line 1 defines the parameters `(a, b)`, but line 2 uses the variables `sisi` and `tinggi`, which were never defined (`NameError`). It should be `(1/3) * (a * a) * b`, or the parameters should be changed to `(sisi, tinggi)`.",
  },
  "f3-4.2.5-q02": {
    prompt: "Based on Example 4.17 in the textbook, the user types `'X'` straight away without entering any numbers (so `senaraiNo` is empty). Click the line that triggers a `ZeroDivisionError`.",
    explanation: "When `senaraiNo` is empty, `len(senaraiNo)` is `0`. The division `jumlah / bilangan` on line 4 tries to divide by zero and triggers the run-time error `ZeroDivisionError` (it needs to be controlled with `if bilangan > 0:`).",
  },
  "f3-4.2.5-q03": {
    prompt: "Based on Example 4.18 in the textbook (maths addition quiz), even though the student types the correct answer for `3 + 4`, which is `7`, the program still displays `Salah!` (Wrong!). Click the line that needs to be fixed so that the variable `jawapan` stores an integer value.",
    explanation: "On line 3, `input()` returns the string `\"7\"` (`str`), which makes the comparison `\"7\" == 7` on line 4 always `False` (logic error). Line 3 must be written `jawapan = int(input(\"Jawapan anda: \"))` so that `jawapan` stores an integer. Changing line 4 to `int(jawapan) == jumlah` also corrects the comparison, but `jawapan` still stores a string.",
  },
  "f3-4.2.5-q04": {
    prompt: "Based on Activity 4.12 in the textbook, the programmer wants to print the symbol entered by the user (for example `*`), but the program prints the word `aksara` instead. Click the line that has an argument error.",
    explanation: "Line 6 writes `bilangturun(\"aksara\")` with quotation marks, so it passes the literal string `\"aksara\"` instead of the value of the variable `aksara`. It must be called as `bilangturun(aksara)`.",
  },
  "f3-4.2.5-q05": {
    prompt: "Look at the function `banding(x, y)` (Activity 4.12). When it is tested with `banding(10, 4)`, the error `UnboundLocalError: local variable 'kecil' referenced before assignment` occurs. Click the line in the `if` branch that is incomplete.",
    explanation: "When `x > y` is `True` (for example `10 > 4`), the `if` branch on line 3 only sets `besar = x` but forgets to set `kecil = y`, which causes `return kecil, besar` to fail to find a value for `kecil`. The error is reported on the `return` line, but the cause is that `if` branch: every variable that is returned must be given a value in every branch.",
  },
  "f3-4.2.5-q06": {
    prompt: "The function `kira_luas_segitiga` should return the area value so that `jumlah = kira_luas_segitiga(10, 6) + 5` can be calculated, but a `TypeError` occurs because of `None + 5`. Click the line in the function that is wrong.",
    explanation: "Line 3 only uses `print(luas)` without `return luas`, which causes the subprogram to return `None`. `None + 5` triggers a `TypeError`; line 3 should be `return luas`.",
  },
  "f3-4.2.5-q07": {
    prompt: "Click the line that contains a **syntax error** in the procedure definition below.",
    explanation: "The definition header `def papar_markah(nama, skor)` on line 1 is missing the colon `:` at the end of the line (`SyntaxError`).",
  },
  "f3-4.2.5-q08": {
    prompt: "According to the modular program testing practice in the textbook, when should each `function` and `procedure` be tested?",
    options: { a: "Separately, as soon as each subprogram has been written, before they are combined.", b: "Only after all the hundreds of lines of the main program have been fully combined.", c: "There is no need to test if no red syntax errors are displayed by IDLE while typing.", d: "Only procedures need to be tested, because functions that return values are always error free." },
    explanation: "Modular unit testing (such as calling `print(nama_fungsi(2, 3))` separately) makes it easier for the programmer to detect the real source of an error before integration.",
  },
  "f3-4.2.5-q09": {
    prompt: "What type of error is it when the addition quiz program runs smoothly without any Python error message, but displays `Salah!` (Wrong!) even though the user types the correct mathematical answer, because the `int()` function is missing?",
    options: { a: "Syntax error", b: "Run-time error", c: "Logic error", d: "Hardware error" },
    explanation: "The program is executed successfully from start to finish without stopping, but produces output that does not meet the actual requirement because the comparison `str == int` has the value `False`. This is a logic error.",
  },
  "f3-4.2.5-q10": {
    prompt: "What is the best way to avoid a `ZeroDivisionError` in `def kira_purata(senaraiNo):` when `senaraiNo` might be empty?",
    options: { a: "Checking `if len(senaraiNo) > 0:` before the division is done.", b: "Changing the function `len(senaraiNo)` to `max(senaraiNo)` in the division.", c: "Removing the `return` statement from the function.", d: "Putting quotation marks around `\"senaraiNo\"` when calling `sum()`." },
    explanation: "The selection control structure `if bilangan > 0:` makes sure the division is only carried out when there is at least one number in the list.",
  },
  "f3-4.2.5-q11": {
    prompt: "After the error in Example 4.16 is fixed to become the code below, what output is printed?",
    explanation: "`(1/3) * (6 * 6) * 5 = (1/3) * 36 * 5 = 12 * 5 = 60.0`.",
  },
  "f3-4.2.6-q01": {
    prompt: "Based on Example 4.19 in the textbook (*Peratus Keuntungan dan Kerugian Tarmini*, Tarmini's Percentage of Profit and Loss), complete the line `harga = ...` in the function `inputPengguna` so that the price input is returned as a decimal number.",
    explanation: "The price of goods in Ringgit Malaysia involves sen (decimal points), so `float(input())` is used to convert the input string into a decimal number.",
  },
  "f3-4.2.6-q02": {
    prompt: "In `def kiraPeratus(h1, h2):` (Example 4.19), `h1` is the cost price and `h2` is the selling price. When there is a loss (`peratus < 0`), what *built-in function* is used to make the percentage value positive before it is printed?",
    explanation: "When `h2 < h1`, the value of `peratus` is negative (for example `-15.0`). The function `abs(peratus)` makes it positive, giving `15.0`, so that the sentence `Kerugian ialah 15.0 %` (the loss is that percentage) is displayed neatly.",
  },
  "f3-4.2.6-q03": {
    prompt: "Trace the call `kiraPeratus(50, 60)` below (cost price RM50, selling price RM60). What is the value of `peratus` that is printed?",
    explanation: "`((60 - 50) / 50) * 100 = (10 / 50) * 100 = 0.2 * 100 = 20.0`.",
  },
  "f3-4.2.6-q04": {
    prompt: "Trace the modular BMI check program below when a weight of `45` kg and a height of `1.5` m are passed. What output is printed?",
    explanation: "`45 / (1.5 ** 2) = 45 / 2.25 = 20.0`. In `status_bmi(20.0)`, `20.0 < 18.5` is `False`, while `20.0 < 25.0` is `True`, so it prints `Normal`.",
  },
  "f3-4.2.6-q05": {
    prompt: "Trace the combination of a `for` loop, `if` and a `function` below for counting the total passing marks (>= 50). State the final output.",
    explanation: "The marks that meet `m >= 50` are `65`, `80` and `50` (each one returns `1`), so `bil_lulus` is `3`.",
  },
  "f3-4.2.6-q06": {
    prompt: "Complete the condition in the main program of Example 4.19 to detect the situation where there is neither profit nor loss (the cost price is the same as the selling price).",
    explanation: "The equality comparison operator `h1 == h2` (or `(h1 == h2)` in brackets) checks whether the cost price and the selling price are the same before calling `kiraPeratus(h1, h2)`.",
  },
  "f3-4.2.6-q07": {
    prompt: "Based on the program development workflow in Figure 4.61 in the textbook (Example 4.19), which sequence is practised by a good programmer?",
    options: { a: "Build and test the function `inputPengguna` → build and test the procedure `kiraPeratus` → build and test the main program code.", b: "Write the main program code first and run it without defining any function or procedure.", c: "Combine all the code without any testing until the end user reports an error.", d: "Change all functions into string constants so that there is no need to use `def`." },
    explanation: "Figure 4.61 shows that each subprogram (`inputPengguna`, followed by `kiraPeratus`) is built and tested separately first before being integrated into the main program.",
  },
  "f3-4.2.6-q08": {
    prompt: "In the formula `peratus = round(((h2 - h1) / h1) * 100, 2)`, what logic mistake happens if the programmer wrongly writes the denominator as `h2`, that is `((h2 - h1) / h2) * 100`?",
    options: { a: "The percentage of profit or loss is calculated based on the selling price instead of the original cost price of the goods.", b: "Python will trigger a `SyntaxError` because `h2` cannot come after the `/` sign.", c: "The function `round()` will delete all the decimal places.", d: "The values `h1` and `h2` turn into text strings." },
    explanation: "Mathematically, the percentage of profit or loss must be divided by the original cost price (`h1`), not the selling price (`h2`).",
  },
  "f3-4.2.6-q09": {
    prompt: "What is the full output when the program below is executed?",
    explanation: "The first item `120 >= 100` gets a 10% discount: `120 * 0.9 = 108.0`. The second item `50 < 100` stays `50`. Total = `108.0 + 50 = 158.0`, printed as `158`.",
  },
  "f3-4.2.6-q10": {
    prompt: "Arrange the lines of code to complete the *procedure* `kiraPeratus(h1, h2)` in Example 4.19 in the textbook.",
    explanation: "The procedure calculates `peratus` rounded to 2 decimal places, checks `if peratus > 0:` for profit, and uses `abs(peratus)` in the `else:` branch for loss.",
  },
  "f3-4.2.6-q11": {
    prompt: "Arrange the main program of *Peratus Keuntungan dan Kerugian* (Percentage of Profit and Loss) so that it calls `inputPengguna` twice and makes the decision correctly.",
    explanation: "The main program gets `h1` and `h2` through the function `inputPengguna()` (the order of these two input lines can be swapped because each prompt names its price), checks the case `h1 == h2`, and if they are different calls the procedure `kiraPeratus(h1, h2)`.",
  },
};
