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
  "f3-1.1-b12": {
    prompt: "Door 12: Area of a trapezium = 0.5 × (a + b) × t. With the values below the area should be `50.0`, but the program shows `62.0`. Click the line with the **logic error**.",
    explanation: "Without brackets, Python works out `0.5 * 4.0 + 6.0 * 10.0 = 62.0`. The correct code is `luas = 0.5 * (a + b) * t`.",
  },
  "f3-1.1-b13": {
    prompt: "Door 13: A program works out a home's water payment. Sort each task by computational thinking technique.",
    buckets: { lerai: "Decomposition", corak: "Pattern recognition", skala: "Abstraction", itlak: "Generalisation" },
    cards: { c1: "Notice that both of these calculations use the meter reading", c2: "Pick the meter reading and the rate as the important information", c3: "Ignore the house address because it does not affect the payment", c4: "Split the problem into finding the water used and finding the payment", c5: "Write pseudocode that can be used for any house" },
    explanation: "Decomposition breaks up the problem, pattern recognition finds similarities, abstraction picks what is important, and generalisation builds a solution that can be used again.",
  },
  "f3-1.1-b14": {
    prompt: "Door 14: What value does this program display (with the decimal point)?",
    explanation: "`12.5 * 4 = 50.0`, then `50.0 - 5 = 45.0`. The final value of `bayaran` is shown by `print()`.",
  },
  "f3-1.1-b15": {
    prompt: "Door 15: Choose ALL the correct statements about **runtime errors**.",
    options: { a: "The program runs to the end but its answer is wrong", b: "The error message states the line of code that is wrong", c: "It can happen when the data does not suit the instruction", d: "Its main cause is a documentation phase that was skipped", e: "The program stops suddenly while it is running" },
    explanation: "A runtime error stops the program suddenly, and its error message states the wrong line. A wrong answer without stopping is a logic error.",
  },
  "f3-1.1-b16": {
    prompt: "Door 16: Match each phase with the result obtained at the end of that phase.",
    pairs: { p1: { left: "Problem analysis", right: "A list of input, process and output" }, p2: { left: "Program design", right: "Pseudocode and flowchart" }, p3: { left: "Coding", right: "Complete Python code" }, p4: { left: "Testing and debugging", right: "A program that is free of errors" }, p5: { left: "Documentation", right: "Library document and user guide" } },
    explanation: "Each phase produces something that the next phase uses, from the list of input, process and output through to the documentation.",
  },
  "f3-1.1-b17": {
    prompt: "Door 17: This program stops at the last line with a `TypeError`. Which correction shows the age properly?",
    explanation: "The `+` symbol only joins a string with a string, but `umur` is a `float`. A comma separates text and a value of a different data type.",
  },
  "f3-1.1-b18": {
    prompt: "Door 18: Mr Tan's shop program works correctly. But his workers do not know how to install it and the new programmer does not understand the code. Which phase was not completed?",
    options: { a: "Coding phase", b: "Program design phase", c: "Documentation phase", d: "Testing and debugging phase" },
    explanation: "A user guide helps the workers install the program, and internal documentation helps the new programmer understand the code. Both are prepared in the documentation phase.",
  },
  "f3-1.1-b19": {
    prompt: "Door 11: The user enters `2.50` as the price and `4` as the quantity. What does this program display?",
    explanation: "`harga` is a `float`, so the product 2.5 × 4 is also a `float`. Python displays it as `10.0`.",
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
  "f3-1.1.1-i-q18": {
    prompt: "A program calculates BMI with the formula **BMI = weight ÷ (height × height)**. In the problem analysis phase, choose ALL the inputs needed.",
    options: { a: "Height in m", b: "The result of height × height", c: "The BMI value", d: "Age in years", e: "Weight in kg" },
    explanation: "Inputs are the data the user enters: weight and height. Height × height is a process, BMI is the output, and age is not used in this formula.",
  },
  "f3-1.1.1-i-q11": {
    prompt: "What does **computational thinking** mean?",
    options: { a: "A thinking process to solve problems with basic computer science concepts", b: "The skill of typing code quickly without first planning the solution to the problem", c: "The ability of a computer to solve every problem without human help", d: "A way of memorising syntax so that a program has no errors" },
    explanation: "Computational thinking is a thinking process for solving problems by people, with the help of machines or by both together, using basic computer science concepts.",
  },
  "f3-1.1.1-i-q12": {
    prompt: "Aiman wants to build a program that works out the cost of a school camp. Which action shows problem solving by computational thinking?",
    options: { a: "Guessing the total cost first, then changing the figure until it looks reasonable", b: "Separating the cost of food, tents and buses, then solving each one step by step", c: "Typing all the code at once, and only then thinking about the problem to be solved", d: "Copying a friend's program without checking what the school camp needs" },
    explanation: "Computational thinking breaks a problem into smaller components and looks for the solution systematically, not by guessing.",
  },
  "f3-1.1.1-i-q13": {
    prompt: "Who is responsible for and involved in the phases of program development?",
    options: { a: "End user", b: "Hardware technician", c: "Software developer", d: "Network administrator" },
    explanation: "The software developer is involved from the problem analysis phase to the documentation phase. The end user only uses the finished program.",
  },
  "f3-1.1.1-i-q14": {
    prompt: "A program works out parking fees at RM2 an hour. Member card holders get RM1 off. Sort each item into Input, Process or Output.",
    buckets: { in: "Input", pr: "Process", out: "Output" },
    cards: { c1: "The total payment shown on the screen", c2: "The number of hours typed by the user", c3: "Member card status (yes or no) that is typed in", c4: "The number of hours multiplied by RM2", c5: "RM1 is taken off a member's payment" },
    explanation: "Data typed by the user is input, the calculation is the process, and the total shown is the output.",
  },
  "f3-1.1.1-i-q15": {
    prompt: "Two big problems have been decomposed. Put each small problem under the matching big problem.",
    buckets: { ujian: "Class test marks program", kantin: "Canteen sales program" },
    cards: { c1: "Work out the average mark of all pupils", c2: "Count the pupils who passed", c3: "Find the highest mark", c4: "Work out the customer's change", c5: "Work out the total price of the food bought" },
    explanation: "Decomposition breaks a big problem into small parts that are easier to solve. Each small part must help to solve its big problem.",
  },
  "f3-1.1.1-i-q16": {
    prompt: "Sort each task into the correct phase of program development.",
    buckets: { analisis: "Problem Analysis Phase", kod: "Coding Phase", dok: "Documentation Phase" },
    cards: { c1: "Observing how the customer works", c2: "Identifying the system and software needs", c3: "Deciding who the target users are", c4: "Choosing a programming language", c5: "Writing code from the flowchart", c6: "Preparing a guide for the end user" },
    explanation: "The analysis phase studies the problem and the users. The programming language is chosen and the code is written in the coding phase. The guide is prepared in the documentation phase.",
  },
  "f3-1.1.1-i-q17": {
    prompt: "A programmer sits at a shop counter for a day and notes how the cashier works. He asks nothing. Which method does he use to find out what the customer needs?",
    options: { a: "Observation", b: "Interview", c: "Questionnaire", d: "Debugging" },
    explanation: "Watching and noting without asking is observation. An interview needs a conversation and a questionnaire needs written questions.",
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
  "f3-1.1.1-ii-q11": {
    prompt: "What is the benefit of recognising patterns in the small problems during the design phase?",
    options: { a: "The flowchart and pseudocode need not be prepared after that", b: "The small problems no longer need to be solved", c: "The program is guaranteed to be free of all types of error", d: "The solution to the problem can be found more efficiently" },
    explanation: "When a shared pattern is found, the same solution can be used again. So the solution is found more efficiently.",
  },
  "f3-1.1.1-ii-q12": {
    prompt: "What is the term for a problem solution arranged **step by step** that can be written as pseudocode or a flowchart?",
    options: { a: "Documentation", b: "Variable", c: "Algorithm", d: "User interface" },
    explanation: "An algorithm solves a problem step by step. Pseudocode and flowcharts are two ways to show it.",
  },
  "f3-1.1.1-ii-q13": {
    prompt: "Arrange the pseudocode that works out the area of a triangle (area = 0.5 × base × height).",
    steps: { s1: "Start", s2: "Enter base, height", s3: "Calculate area = 0.5 × base × height", s4: "Display area", s5: "End" },
    explanation: "Pseudocode begins with Start, takes the input, does the calculation, displays the result and finishes with End.",
  },
  "f3-1.1.1-ii-q14": {
    prompt: "Arrange the flowchart symbols from top to bottom for the algorithm that finds the average of two numbers.",
    steps: { s1: "Capsule shape: Start", s2: "Parallelogram: Enter nombor1, nombor2", s3: "Rectangle: Calculate jumlah = nombor1 + nombor2", s4: "Rectangle: Calculate purata = jumlah ÷ 2", s5: "Parallelogram: Display purata", s6: "Capsule shape: End" },
    explanation: "The total (jumlah) must be found first because the average (purata) uses it. Input and output use a parallelogram, while calculations use a rectangle.",
  },
  "f3-1.1.1-ii-q15": {
    prompt: "In a flowchart, inside which symbol should the step `Kira luas = panjang × lebar` be drawn?",
    options: { a: "Parallelogram", b: "Rectangle", c: "Capsule shape", d: "Diamond shape" },
    explanation: "A rectangle is used for a process such as a calculation. A parallelogram is for input and output, and a capsule is for Start and End.",
  },
  "f3-1.1.1-ii-q16": {
    prompt: "Farah designs a program that works out the cost of painting a rectangular wall. Which information should be **left out** through abstraction?",
    options: { a: "The length of the wall", b: "The height of the wall", c: "The price of paint per square metre", d: "The age of the building" },
    explanation: "Abstraction leaves out the less important aspects. The cost depends only on the length, the height and the price of paint, so the age of the building is not needed.",
  },
  "f3-1.1.1-ii-q17": {
    prompt: "First small problem: floor area = length × width. Second small problem: room volume = length × width × height. What is the same pattern in both?",
    options: { a: "They need length and width", b: "They need the height", c: "They use addition", d: "They give answers of the same value" },
    explanation: "Pattern recognition looks for similarities between small problems. Length and width are used in both formulas, while height is only used for the volume.",
  },
  "f3-1.1.1-ii-q18": {
    prompt: "Match each flowchart symbol with its use.",
    pairs: { p1: { left: "Oval", right: "Start or End" }, p2: { left: "Parallelogram", right: "Input or output" }, p3: { left: "Rectangle", right: "Process, such as a calculation" }, p4: { left: "Rhombus", right: "A Yes or No decision" } },
    explanation: "Each shape stands for one type of action, so a flowchart is easy for others to understand.",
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
    prompt: "Look at the code below. What is the similarity in the data type of the four variables `panjang`, `lebar`, `luas` and `perimeter`?",
    options: { a: "All the variables use the `float` data type", b: "All the variables are of the `boolean` data type", c: "All the variables store character text only", d: "All the variables are constants that do not change" },
    explanation: "`panjang` and `lebar` are converted to `float` at input. Multiplying and adding `float` values also gives `float`, so `luas` and `perimeter` are `float` too.",
  },
  "f3-1.1.1-iii-q10": {
    prompt: "Arrange the lines of Python code for calculating the area and perimeter of a football field in the order Input → Process → Output (Figure 1.8).",
    explanation: "The instruction code is divided into the input part (`panjang`, `lebar`), the process part (`luas`, `perimeter`) and the output part (`print`). Within the input part and within the process part, the two lines can be swapped.",
  },
  "f3-1.1.1-iii-q11": {
    prompt: "Arrange the lines of Python code to calculate the total surface area of a closed cylinder (L = 2πj² + 2πjt) according to the coding phase.",
    explanation: "The constant `pi` and the inputs `j` and `t` must be available (in any order, although the constant is usually declared first) before the surface area formula is calculated, and the output is printed last of all.",
  },
  "f3-1.1.1-iii-q12": {
    prompt: "In the football field code, the variables `panjang` and `lebar` are the same pattern. Why is the **value** of these variables seen as a different pattern?",
    options: { a: "Each value must use a different data type", b: "The user may enter any value", c: "The value is chosen by the Python interpreter itself", d: "The value is written in a different language" },
    explanation: "The same variables are used every time, but their values depend on what the user enters.",
  },
  "f3-1.1.1-iii-q13": {
    prompt: "Abstraction is used while writing code. Which set lists the important aspects to consider?",
    options: { a: "Interviews, questionnaires, observation and target users", b: "User guide, library document, date and programmer's name", c: "Variables, input code, formulas and output code", d: "Editor colour, font size, folder name and computer brand" },
    explanation: "During coding, abstraction stresses the correct variables, the input code, the formulas and the output code.",
  },
  "f3-1.1.1-iii-q14": {
    prompt: "The user enters `6` for the length and `2.5` for the width. What value does this code display (with the decimal point)?",
    explanation: "Both inputs are changed to `float`, so `6.0 * 2.5` gives `15.0`.",
  },
  "f3-1.1.1-iii-q15": {
    prompt: "Complete the Python function that shows a prompt message and takes a value from the user:\n\n`tinggi = float(____(\"Masukkan tinggi: \"))`",
    explanation: "The `input()` function shows the prompt message and waits for the user to type a value. `float()` then changes the value to a decimal number.",
  },
  "f3-1.1.1-iii-q16": {
    prompt: "Complete the Python function in the output part so that the total payment is shown on the screen:\n\n`____(\"Jumlah bayaran ialah RM\", jumlah)`",
    explanation: "The `print()` function shows text and the value of a variable in the output part.",
  },
  "f3-1.1.1-iii-q17": {
    prompt: "Arrange the Python code that works out a ticket payment after RM5 off, in the order input, process and output.",
    explanation: "The input comes first. `jumlah` is worked out before `bayaran` because the reduction is taken from the total, and the output comes last. The two input lines may swap places.",
  },
  "f3-1.1.1-iii-q18": {
    prompt: "Which statement about Python and IDLE is correct?",
    options: { a: "Python is a language, IDLE is programming software", b: "IDLE is a language, Python is programming software", c: "Both of them are different programming languages", d: "Both of them are types of flowchart in the design phase" },
    explanation: "In the coding phase, the programmer chooses a programming language such as Python and programming software such as Pyscripter or IDLE.",
  },
  "f3-1.1.1-iii-q19": {
    prompt: "The formula for the perimeter of a rectangle is (length + width) × 2. Which Python line writes this formula correctly?",
    explanation: "Python uses `*` to multiply. The brackets are needed so that the length and width are added first before multiplying by 2.",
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
  "f3-1.1.1-iv-q12": {
    prompt: "What does **debugging** mean?",
    options: { a: "The process of writing comments in the code", b: "The process of turning pseudocode into code", c: "The process of finding and fixing errors", d: "The process of identifying what the customer needs" },
    explanation: "Debugging is the process of finding errors in a program and fixing them.",
  },
  "f3-1.1.1-iv-q13": {
    prompt: "What is the main purpose of testing the code?",
    options: { a: "To find out what the customer needs before the program is designed", b: "To make sure the program works well and its output is correct", c: "To prepare an installation guide for the end user to use", d: "To shorten the code so that the file is small" },
    explanation: "Testing makes sure the program works well and shows the correct output. The other tasks belong to different phases.",
  },
  "f3-1.1.1-iv-q14": {
    prompt: "The code below has no spelling or punctuation mistakes. While the program is running, the user types the word `lima`, not a number. What happens?",
    options: { a: "A syntax error, because the word was typed by the user", b: "A logic error, because the program shows a wrong answer", c: "No error, because the word turns into 5", d: "A runtime error, because the data does not suit the instruction" },
    explanation: "`float()` needs a number. The data `lima` does not suit the instruction, so a runtime error happens while the program is running.",
  },
  "f3-1.1.1-iv-q15": {
    prompt: "What is the sign that a **runtime error** has happened?",
    options: { a: "The program stops suddenly and an error message appears", b: "The program keeps running but the output shown is wrong", c: "The program cannot start because the syntax of its code is wrong", d: "The program fixes the wrong code and keeps running" },
    explanation: "A runtime error makes the program stop suddenly and show an error message. Wrong output without stopping is a logic error.",
  },
  "f3-1.1.1-iv-q16": {
    prompt: "The program stops and shows the message below. Where should the programmer check the code first?",
    options: { a: "The first line, because code is read from the top", b: "Line 13, as stated in the message", c: "All the comment lines, because the message is a comment", d: "The last line, because the output is always printed there" },
    explanation: "A runtime error message states the line where the code is wrong, here `line 13`. The programmer can go straight to that line.",
  },
  "f3-1.1.1-iv-q17": {
    prompt: "In debugging, which aspects does abstraction stress?",
    options: { a: "Interviews, questionnaires and observation of the customer", b: "Pseudocode, flowchart and the user interface of the program", c: "Language syntax, ways to trace errors and program logic", d: "Date, programmer's name and software price" },
    explanation: "To debug, a programmer needs to know the syntax of the programming language, how to trace errors or their position, and the logic of the program.",
  },
  "f3-1.1.1-iv-q18": {
    prompt: "The Python interpreter runs code line by line. What happens after the user enters `5`?",
    options: { a: "`Mula` is shown, then an error message appears", b: "An error message appears before `Mula` is shown", c: "`Mula` and `Tamat` are shown, then an error message appears", d: "`Mula`, the result and `Tamat` are shown without any error" },
    explanation: "The second line runs first, so `Mula` is shown. The third line joins a string with a `float`, so the program stops before it reaches `Tamat`.",
  },
  "f3-1.1.1-iv-q19": {
    prompt: "The Python 3.6 interpreter stops and marks the third line (`lebar`) in red. Where is the syntax error really?",
    options: { a: "On the `lebar` line, because that line is red", b: "On the `luas` line, below the red line", c: "On the comment line, because `#` is not allowed", d: "On the `panjang` line, above the red line" },
    explanation: "The `panjang` line is missing one bracket `)`. The interpreter only notices it on the next line, so the syntax error is above the line marked red.",
  },
  "f3-1.1.1-iv-q20": {
    prompt: "Click the line that triggers a **runtime error** when this average mark program is run.",
    explanation: "`bilangan` is 0, so the third line divides by zero. Division by zero is a cause of runtime errors.",
  },
  "f3-1.1.1-iv-q21": {
    prompt: "This program should **subtract** a RM10 discount from a price of RM50, but `60.0` is shown. Click the line with the **logic error**.",
    explanation: "The discount must be subtracted, `harga - diskaun`. The wrong `+` operator gives wrong output without any error message.",
  },
  "f3-1.1.1-iv-q22": {
    prompt: "Click the line with a **syntax error** because one quotation mark is missing.",
    explanation: "Text in `print()` must open and close with quotation marks: `print(\"Jumlah:\", jumlah)`. The opening quotation mark is missing.",
  },
  "f3-1.1.1-iv-q23": {
    prompt: "This code has a logic error. What number is **displayed** when the length is 2 and the width is 3?",
    explanation: "Python multiplies first: 3 × 2 = 6, then 2 + 6 = 8. The real perimeter is 10, so the correct code is `(panjang + lebar) * 2`.",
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
  "f3-1.1.1-v-q17": {
    prompt: "Sort each Python line: is it a **comment** (ignored when the program runs) or an **instruction** (carried out)?",
    buckets: { b1: "Comment", b2: "Instruction" },
    explanation: "A line that starts with `#` and text between triple quotes are comments. `# print(luas)` is also a comment because it starts with `#`, so it displays nothing.",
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
  "f3-1.1.1-v-q18": {
    prompt: "Who is the main reader of the **User Guide**?",
    options: { a: "The programmer who will maintain the code", b: "The designer who sketches the pseudocode and flowchart", c: "The programmer who writes the comments in the code", d: "The person who installs and uses the program" },
    explanation: "The User Guide explains how to install and use the program, so its reader is the end user. Programmers refer to the Library Document and the comments in the code.",
  },
  "f3-1.1.1-v-q10": {
    prompt: "Which of the following information is contained in the **Library Documentation** but is usually NOT needed by ordinary users in the User Guide?",
    options: { a: "Pseudocode, flowchart and source code", b: "The name and purpose of the program developed", c: "Operating system requirements", d: "The steps for installing and launching the software" },
    explanation: "Referring to page 22 of the textbook, the algorithm (pseudocode and flowchart) and the source code are included in the Library Documentation for technical reference and maintenance.",
  },
  "f3-1.1.1-v-q11": {
    prompt: "This program works out the volume of a box. Match each line of code with the comment that best explains it.",
    explanation: "A good comment explains what a piece of code means. This helps programmers remember the code and maintain the program.",
  },
  "f3-1.1.1-v-q12": {
    prompt: "Why is the important information in internal documentation different from the information in a user guide?",
    options: { a: "Because they are written in different programming languages", b: "Because the user guide must be written before the analysis phase starts", c: "Because the people who will use them are different", d: "Because internal documentation can only be stored as a video" },
    explanation: "The information needed depends on who will use it. A programmer needs to understand the code, while an end user needs to know how to use the program.",
  },
  "f3-1.1.1-v-q13": {
    prompt: "Six months ago Devi wrote a program. Now she has forgotten what some parts of the code mean, and her friend does not understand them either. What should she write inside the code?",
    options: { a: "A guide to installing the program", b: "Comments on the code segments", c: "A questionnaire for the customer", d: "Extra variables" },
    explanation: "Comments help a programmer remember and help other programmers understand the code. This makes the program easier to maintain.",
  },
  "f3-1.1.1-v-q14": {
    prompt: "Siti's group has decided on the important information for their user guide. Now they produce the real guide. Which technique are they using?",
    options: { a: "Decomposition", b: "Abstraction", c: "Pattern recognition", d: "Generalisation" },
    explanation: "Deciding on the important information is abstraction. After that, the real documentation is produced through generalisation.",
  },
  "f3-1.1.1-v-q15": {
    prompt: "Decomposition is used on the big problem \"Preparing documentation\". Which breakdown is correct?",
    options: { a: "Internal, and external (library document and user guide)", b: "External, and internal (library document and user guide)", c: "Syntax errors, and logic errors (with runtime errors)", d: "Pseudocode, and flowchart (with the user interface)" },
    explanation: "Documentation is broken down into internal and external documentation. External documentation is made up of the library document and the user guide.",
  },
  "f3-1.1.1-v-q16": {
    prompt: "The first line of this code should be a one-line comment. Which line should replace it?",
    explanation: "In Python, a one-line comment begins with the symbol `#`. Three quotation marks `\"\"\"` are used at the start and the end of a comment longer than one line.",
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
  "f3-1.1.2-q18": {
    prompt: "Computational thinking techniques are reported in every phase. Sort each report by its phase.",
    buckets: { b1: "Problem Analysis Phase", b2: "Coding Phase" },
    cards: { c1: "Decomposition: the customer's problem is broken into input, process and output", c2: "Abstraction: only the important information in the problem statement is chosen", c3: "Pattern recognition: all the measurement variables in the code use `float`", c4: "Decomposition: the code is broken into `input()` lines, calculation and `print()` lines" },
    explanation: "The problem analysis phase studies the problem statement. The coding phase writes instructions such as `float`, `input()` and `print()`.",
  },
  "f3-1.1.2-q06": {
    prompt: "What is the meaning and main purpose of **reporting** in program development according to page 18 of the textbook?",
    options: { a: "To report the use of computational thinking techniques systematically", b: "To hide the algorithm so that no other group member can read it", c: "To replace the testing phase so that the code does not need to be tested", d: "To convert Python files to an SQL database automatically" },
    explanation: "Reporting means reporting the use of computational thinking techniques in an organised and planned way following a particular format, so that it is clear how each technique is applied in each phase.",
  },
  "f3-1.1.2-q08": {
    prompt: "A program calculates the area and perimeter of a rectangular field. In the Phase 2 report (Program Design) for this program, what is stated under the **Differences** section when doing pattern recognition?",
    options: { a: "The different formulas for calculating area and perimeter", b: "The names of the input variables used", c: "A different programming language for each line", d: "Different computer operating systems" },
    explanation: "The similarity is the input variables (`panjang` and `lebar`), while the difference is the mathematical formula: `Luas = panjang × lebar` compared with `Perimeter = (panjang + lebar) × 2`.",
  },
  "f3-1.1.2-q19": {
    prompt: "Lina's group tests the part of the code that declares the variables. Choose THREE important things to check.",
    options: { a: "The file name of the program", b: "The starting value of the variable", c: "The data type of the variable", d: "The spelling of the variable name", e: "The number of pages in the user guide" },
    explanation: "Declaring a variable involves its name, data type and starting value. The file name and the user guide do not affect the variables.",
  },
  "f3-1.1.2-q10": {
    prompt: "Which application software is most suitable for typing and formatting the report document, the Library Documentation and the User Guide (Computer Practice 1.1)?",
    options: { a: "Word processing software", b: "Digital audio editing software", c: "Antivirus scanning software", d: "File compression software only" },
    explanation: "Computer Practice 1.1 on page 24 specifies the use of word processing software to produce the Library Documentation, the User Guide and the complete report.",
  },
  "f3-1.1.2-q11": {
    prompt: "Besides showing how computational thinking techniques are used, what can pupils learn when they make a report?",
    options: { a: "How to install computer hardware", b: "How to encrypt a secret message", c: "How to manage information systematically", d: "How to draw a user interface" },
    explanation: "A report is arranged in an orderly way that follows a format. So pupils learn how to manage information systematically.",
  },
  "f3-1.1.2-q12": {
    prompt: "Arif's group writes the Phase 2 report for a program that works out the area of a football field. What must be listed in the **Abstraction** part?",
    options: { a: "The length and width values and the area formula", b: "The big problem and all the small problems", c: "The pseudocode from Start to End", d: "The team's name and the colour of the grass" },
    explanation: "Abstraction decides the important aspects, which are the length and width values and the formula area = length × width. The pseudocode is written in the generalisation part.",
  },
  "f3-1.1.2-q13": {
    prompt: "A Phase 2 report compares two small problems: finding the **area** and finding the **perimeter** of a rectangular garden. Sort each detail.",
    buckets: { sama: "Similarity", beza: "Difference" },
    cards: { c1: "The formula (length + width) × 2", c2: "The formula length × width", c3: "The length of the garden is needed", c4: "The width of the garden is needed" },
    explanation: "Both small problems use the same variables, length and width. Their formulas are different.",
  },
  "f3-1.1.2-q14": {
    prompt: "Sort each statement from two Phase 1 reports into Big problem or Small problem.",
    buckets: { besar: "Big problem", kecil: "Small problem" },
    cards: { c1: "Work out how long the bicycle is rented", c2: "Building a program that manages the sales of a bookshop", c3: "Work out the total price of the books bought", c4: "Work out the payment for the rental time", c5: "Work out the book buyer's change", c6: "Building a program that manages bicycle rentals" },
    explanation: "In the Phase 1 report, decomposition lists the big problem, building the whole program, and the small problems, the calculations that make it up.",
  },
  "f3-1.1.2-q15": {
    prompt: "A Phase 4 report lists the important things to check. Sort each one into the part being tested.",
    buckets: { isytihar: "Variable declaration", proses: "Process code", output: "Output code" },
    cards: { c1: "The formula used is correct", c2: "The display format is as required", c3: "The result shown is accurate", c4: "The order of the calculations is logical", c5: "The data type chosen is correct", c6: "An initial value has been given" },
    explanation: "Declarations are checked for data type, name and initial value. Process code is checked for formula and logic, while the output must be accurate and in the right format.",
  },
  "f3-1.1.2-q16": {
    prompt: "Four groups explain their projects to the teacher. Which group makes a proper **report**?",
    options: { a: "The group that hands in only the code without any explanation", b: "The group that talks at random about the problems it had", c: "The group that shows pictures of its members and its team name", d: "The group that writes the result of each phase in a set format" },
    explanation: "Reporting means telling about something in an orderly and planned way that follows a certain format.",
  },
  "f3-1.1.2-q17": {
    prompt: "Devi's group writes in the report: \"The brand of the calculator and the colour of the book are left out because they do not affect the calculation.\" Which computational thinking technique is being reported?",
    options: { a: "Decomposition", b: "Pattern recognition", c: "Abstraction", d: "Generalisation" },
    explanation: "Abstraction means leaving out unimportant things so that the focus stays on what affects the solution.",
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
  "f3-1.1.3-q19": {
    prompt: "A mini project calculates the total weight of books with the formula **total = number of books × weight of one book**. Match each phase with its work.",
    pairs: { p1: { left: "Problem analysis", right: "Identify the inputs, the number of books and the weight of one book" }, p2: { left: "Design", right: "Draw the flowchart for the calculation" }, p3: { left: "Coding", right: "Type the Python code that multiplies the two values" }, p4: { left: "Testing and debugging", right: "Compare the output with an answer worked out by hand" }, p5: { left: "Documentation", right: "Write the user guide" } },
    explanation: "Each phase produces something for the next one: requirements, a design, code, tested code and finally documentation.",
  },
  "f3-1.1.3-q05": {
    prompt: "Referring to Figure 1.19 in the textbook, arrange the User Guide steps for downloading, installing and opening a new Python file.",
    steps: { s1: "Visit the Python download site and download the installer file python-3.6.5.exe", s2: "Double-click the installer file, click Run and choose Install Now", s3: "Open the menu Start >> Python 3.6 >> IDLE (Python 3.6)", s4: "In the Python Shell window, click File >> New File to start writing code" },
    explanation: "The user guide leads the end user from downloading the installer, installing the software and launching IDLE through to opening a new file.",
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
  "f3-1.1.3-q11": {
    prompt: "How are program development projects usually done?",
    options: { a: "Alone only", b: "By the end user only", c: "In groups", d: "By a computer without people" },
    explanation: "Program development projects are usually done in groups. That is why the mini project is also done in a group.",
  },
  "f3-1.1.3-q12": {
    prompt: "Mei Ling's group builds a program that changes a Celsius temperature to Fahrenheit. Arrange their work by the phases of program development.",
    steps: { s1: "Decide that the Celsius temperature is the input and Fahrenheit the output", s2: "Draw the flowchart of the temperature conversion", s3: "Type the Python code from that flowchart", s4: "Test the code with several temperatures and fix the errors", s5: "Prepare the user guide for the finished program" },
    explanation: "The order of the phases is problem analysis, program design, coding, testing and debugging, then documentation.",
  },
  "f3-1.1.3-q13": {
    prompt: "Ravi's group designs a program for the cost of a carpet and the cost of edging in a room. Arrange their work in the order decomposition, pattern recognition, abstraction and generalisation.",
    steps: { s1: "Separate the problem into finding the carpet cost and finding the edging cost", s2: "Notice that both calculations need the length and width of the room", s3: "Leave out the carpet colour and keep only the measurements, prices and formulas", s4: "Write the pseudocode and draw the flowchart for the full solution" },
    explanation: "Decomposition breaks up the problem, pattern recognition finds similarities, abstraction picks what is important, and generalisation produces the solution.",
  },
  "f3-1.1.3-q14": {
    prompt: "The mini project code has been typed and it runs. But its answer is different from the group's manual calculation. What is the best action?",
    options: { a: "Go straight on to write the user guide for the program", b: "Find the error, fix the code, then test again", c: "Interview the customer again about what is needed", d: "Change the manual calculation to match the program" },
    explanation: "Wrong output shows that there is a logic error. In the testing and debugging phase, errors are found and fixed before the documentation is made.",
  },
  "f3-1.1.3-q15": {
    prompt: "Farid's mini project works out the cost of a carpet: `kos = panjang * lebar * harga`. He tests the program with length 4, width 3 and price 20. What is the cost if the program is correct?",
    explanation: "`4 * 3 * 20 = 240`. A manual calculation with sample data helps the group confirm that the output of the program is correct.",
  },
  "f3-1.1.3-q16": {
    prompt: "Your group's mini project is finished. The Resource Centre teacher wants to install and use it without help. Which document should you give?",
    options: { a: "The user guide", b: "The comments in the code", c: "The Phase 1 report", d: "A list of syntax errors" },
    explanation: "The user guide explains how to install and use the program to the end user.",
  },
  "f3-1.1.3-q17": {
    prompt: "A mini project calculates parking fees: RM2 for the first hour and RM1 for each hour after that. During the problem analysis phase, what **input** must be identified?",
    options: { a: "The total parking fee", b: "How to multiply and add", c: "The number of hours parked", d: "The user guide document" },
    explanation: "The rates are already fixed, so the user only needs to give the number of hours. The total fee is the output, while multiplying and adding are the process.",
  },
  "f3-1.1.3-q18": {
    prompt: "Sara's group tests their parking fee program. The rate is RM2 for the first hour and RM1 for each hour after that. If the test data is 5 hours, what output should be displayed?",
    explanation: "The first hour is RM2. The next four hours are 4 × RM1 = RM4. The total is RM2 + RM4 = RM6.",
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
  "f3-2.1-b12": {
    prompt: "Door 12: This message was encrypted with the Caesar Cipher, `K = 4`.\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `W X Y Z A B C D E F G H I J K L M N O P Q R S T U V`\nDecrypt `NWLWP LWCE`.",
    explanation: "Read the letters in the cipher row and take the letters above them: `NWLWP`→`RAPAT`, `LWCE`→`PAGI`.",
  },
  "f3-2.1-b13": {
    prompt: "Door 13: Each card shows a plaintext and its ciphertext. Sort them by type of cipher.",
    buckets: { sub: "Substitution cipher", tra: "Transposition cipher" },
    explanation: "In a transposition cipher, the same letters only change position. In a substitution cipher, the plaintext letters are replaced by other letters.",
  },
  "f3-2.1-b14": {
    prompt: "Door 14: Choose ALL the correct statements about **symmetric key ciphers**.",
    options: { a: "Encryption and decryption use the same key", b: "The Caesar Cipher and the Rail Fence Cipher belong to this type", c: "A public key is used for encryption", d: "Only the receiver has the key", e: "Its key must be kept secret" },
    explanation: "A symmetric key cipher uses one secret key shared by the sender and the receiver. All classical ciphers belong to this type.",
  },
  "f3-2.1-b15": {
    prompt: "Door 15: Arrange the decryption steps for the **Rail Fence Cipher**.",
    steps: { s1: "Build the table: rows from the key, columns from the number of letters", s2: "Mark the cells to form a zig-zag pattern", s3: "Fill the ciphertext letters into the marked cells, row by row", s4: "Read the letters along the zig-zag pattern", s5: "Put in the spaces between the words" },
    explanation: "The table and the zig-zag marks must be ready first so that the letters go into the right cells. The message is then read along the zig-zag, and you put in the spaces yourself.",
  },
  "f3-2.1-b16": {
    prompt: "Door 16: The word `SUNGAI` is encrypted in four ways. Match each ciphertext with its method.",
    pairs: { p1: { right: "Reverse cipher by word" }, p2: { right: "Reverse cipher by alphabet (A swapped with Z)" }, p3: { right: "Caesar Cipher (the letter A becomes X)" }, p4: { right: "Rail Fence Cipher with two rows" } },
    explanation: "Check the letter `A` first: `Z` shows reversal by alphabet and `X` shows the Caesar Cipher. The other two still use the original letters, either from back to front or in a zig-zag.",
  },
  "f3-2.1-b17": {
    prompt: "Door 17: With the Caesar Cipher `K = 3`, `AKU` becomes `XHR`. Faiz uses the `K = 2` table by mistake, where `Y` in the cipher row is read as `A`. What does he get?",
    explanation: "The `K = 2` table moves each cipher letter two places forward: `X`→`Z`, `H`→`J`, `R`→`T`. Without the right key, the message has no meaning.",
  },
  "f3-2.1-b18": {
    prompt: "Door 18: A message of 23 letters is encrypted with **Columnar Transposition**. Its key is `RAJIN`. After all the letters are filled in, how many empty cells must be filled with other letters?",
    explanation: "The key has 5 letters, so `23 ÷ 5 = 4.6` is rounded up to 5 rows. The table has `5 × 5 = 25` cells, so `25 - 23 = 2` cells are empty.",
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
  "f3-2.1.1-q17": {
    prompt: "Why is cryptography needed more and more today?",
    options: { a: "Encrypted data uses less storage space", b: "Computers can only process data that has been encrypted", c: "Encrypted data reaches the receiver faster", d: "Confidential data is stored and sent over the Internet, so it can be stolen" },
    explanation: "Cryptography protects confidential information from being read by people without permission. Its purpose is security, not smaller files or faster sending.",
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
  "f3-2.1.1-q11": {
    prompt: "What does **cryptography** mean?",
    options: { a: "The study of secrecy techniques for data communication", b: "The study of ways to speed up Internet access", c: "The study of building computer hardware", d: "The study of website design" },
    explanation: "Cryptography is the study of secrecy techniques, also known as data communication security.",
  },
  "f3-2.1.1-q12": {
    prompt: "What is the main purpose for which cryptography was created?",
    options: { a: "To make files smaller so that they can be sent quickly", b: "To correct syntax errors in a program", c: "To delete old data from computer storage", d: "To protect information from being exposed and intercepted" },
    explanation: "Cryptography protects information so that it is not exposed to other parties or intercepted by them.",
  },
  "f3-2.1.1-q13": {
    prompt: "Which statement about the history of cryptography is correct?",
    options: { a: "Cryptography existed only after computers and the Internet were invented", b: "People long ago used it to work out sales income", c: "People have long used it to keep messages private", d: "Cryptography was first used after social media became popular" },
    explanation: "Since long ago, people have used cryptography to keep messages private, well before computers existed.",
  },
  "f3-2.1.1-q14": {
    prompt: "Match each question about message security with the cryptography service that answers it.",
    pairs: { p1: { left: "\"Can other people read this message?\"", right: "Confidentiality" }, p2: { left: "\"Who is really communicating with me?\"", right: "Authentication" }, p3: { left: "\"Has the content of this message been changed?\"", right: "Integrity" }, p4: { left: "\"Can he say that he never sent it?\"", right: "Non-repudiation" } },
    explanation: "Confidentiality stops others from reading, authentication identifies the parties, integrity detects changes, and non-repudiation prevents denial.",
  },
  "f3-2.1.1-q15": {
    prompt: "A school uses an online system. Match each event with the cryptography service involved.",
    pairs: { p1: { left: "Only the counsellor can read the counselling report", right: "Confidentiality" }, p2: { left: "The system makes sure the person logging in really is Teacher Lim", right: "Authentication" }, p3: { left: "The system detects that the canteen account balance was changed", right: "Integrity" }, p4: { left: "The book supplier cannot deny receiving the order", right: "Non-repudiation" } },
    explanation: "Confidentiality limits who can read, authentication identifies people, integrity detects changes to data, and non-repudiation prevents denial.",
  },
  "f3-2.1.1-q16": {
    prompt: "A cheat sends an email and pretends to be the headmaster. Which cryptography service helps the receiver identify the real sender?",
    options: { a: "Confidentiality", b: "Authentication", c: "Integrity", d: "Non-repudiation" },
    explanation: "Authentication identifies the parties in a communication. In this way, impersonation can be prevented.",
  },
  "f3-2.1.1-q18": {
    prompt: "Choose ALL the situations that need cryptography.",
    options: { a: "Putting a sports day poster on a notice board", b: "Sending a patient's health report to a doctor", c: "Sending a bank account number over the Internet", d: "Announcing the school holiday dates to everyone", e: "Storing users' passwords on a server" },
    explanation: "Cryptography protects confidential information from being read or changed. Public information does not need to be kept secret.",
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
  "f3-2.1.2-q18": {
    prompt: "Match each term with its meaning.",
    pairs: { p1: { left: "Plaintext", right: "The original message that can be read" }, p2: { left: "Ciphertext", right: "The message after it is encrypted" }, p3: { left: "Encryption", right: "The process of changing the original message into a secret form" }, p4: { left: "Decryption", right: "The process of getting the original message back" }, p5: { left: "Key", right: "A number, letter, word or symbol that controls the cipher" } },
    explanation: "Encryption turns plaintext into ciphertext. Decryption does the opposite. Both are controlled by a key.",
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
  "f3-2.1.2-q17": {
    prompt: "A hacker intercepts a ciphertext but does not have the decryption key. What does the hacker see?",
    options: { a: "The decryption key, because it is the same as the ciphertext", b: "The original message, because the key is sent inside the ciphertext", c: "The original message, because encryption only hides the sender's name", d: "Characters that have no meaning" },
    explanation: "Ciphertext can only be turned back into plaintext with the correct decryption key. Without the key, it looks meaningless.",
  },
  "f3-2.1.2-q11": {
    prompt: "What is meant by a **classical cipher**?",
    options: { a: "A cipher that uses a public key and a private key", b: "A cipher made by computers for pictures and videos", c: "A cipher that the receiver cannot decrypt", d: "A cipher made long ago for written text" },
    explanation: "Classical ciphers were made long ago and were used to encrypt and decrypt written text.",
  },
  "f3-2.1.2-q12": {
    prompt: "The growth of computer technology has made very complex ciphers possible. What is the advantage of these ciphers over classical ciphers?",
    options: { a: "They can encrypt any form of data", b: "They can encrypt written text only", c: "They do not need any algorithm", d: "They need not be decrypted by the receiver" },
    explanation: "Classical ciphers were used for written text. Complex ciphers made with computers can encrypt any form of data.",
  },
  "f3-2.1.2-q13": {
    prompt: "Lina and Kumar use a symmetric key cipher. Their classmates have found out their secret key. What can they do?",
    options: { a: "Tell the key to the whole class", b: "Generate a new secret key", c: "Send their messages as plaintext", d: "Use the old key for encryption only" },
    explanation: "The key must be kept secret. In a symmetric key cipher, the sender and the receiver can generate a new secret key.",
  },
  "f3-2.1.2-q14": {
    prompt: "Which flow shows the steps of **decryption** correctly?",
    options: { a: "Plaintext → key and encryption algorithm → ciphertext", b: "Ciphertext → key and encryption algorithm → ciphertext", c: "Ciphertext → key and decryption algorithm → plaintext", d: "Plaintext → key and decryption algorithm → ciphertext" },
    explanation: "Decryption starts with the ciphertext. The key and the decryption algorithm turn it into plaintext that the receiver can read.",
  },
  "f3-2.1.2-q15": {
    prompt: "Sort each description into Classical cipher or Modern cipher.",
    buckets: { klasik: "Classical cipher", moden: "Modern cipher" },
    cards: { c1: "Used for written text", c2: "Complex and involves mathematics", c3: "Caesar Cipher is an example", c4: "Uses a public key and a private key", c5: "Created long ago" },
    explanation: "All classical ciphers are symmetric key ciphers for written text. Modern ciphers are complex, involve mathematics and use a public key and a private key.",
  },
  "f3-2.1.2-q16": {
    prompt: "Sort each action into Encryption or Decryption.",
    buckets: { sulit: "Encryption", nyah: "Decryption" },
    cards: { c1: "The receiver gets back a message that can be read", c2: "The sender produces text that has no meaning", c3: "Ravi changes `GNATAD` back to `DATANG`", c4: "Aina changes `SELAMAT` to `TAMALES`" },
    explanation: "Encryption turns plaintext into ciphertext that has no meaning. Decryption turns the ciphertext back into plaintext.",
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
  "f3-2.1.3-i-q13": {
    prompt: "Use the **Reverse cipher by alphabet**:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `Z Y X W V U T S R Q P O N M L K J I H G F E D C B A`\nWhat is the ciphertext for `PADI`?",
    explanation: "Find each letter in the plain row, then take the letter below it: `P`→`K`, `A`→`Z`, `D`→`W`, `I`→`R`.",
  },
  "f3-2.1.3-i-q14": {
    prompt: "Your friend uses the **Reverse cipher by alphabet** to write the name of a state: `NVOZPZ`.\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `Z Y X W V U T S R Q P O N M L K J I H G F E D C B A`\nDecrypt the name of the state.",
    explanation: "Find each letter in the cipher row and read the letter above it: `N`→`M`, `V`→`E`, `O`→`L`, `Z`→`A`, `P`→`K`, `Z`→`A`.",
  },
  "f3-2.1.3-i-q15": {
    prompt: "A club captain wants to encrypt `KELAB CATUR` with the **Reverse cipher by word**. What is the ciphertext?",
    explanation: "The letters inside each word are reversed, but the words stay in place: `KELAB`→`BALEK`, `CATUR`→`RUTAC`.",
  },
  "f3-2.1.3-i-q16": {
    prompt: "You receive the note `KOSE APMUJ`. It was encrypted with the **Reverse cipher by whole message**. What is the original message?",
    explanation: "Read the ciphertext from the last letter to the first to get `JUMPA ESOK`.",
  },
  "f3-2.1.3-i-q17": {
    prompt: "In the **Reverse cipher by alphabet**, the first letter from the front is swapped with the first letter from the back, the second with the second from the back, and so on. What is the cipher letter for `H`?",
    explanation: "`H` is the 8th letter from the front. The 8th letter from the back is `S` (`Z Y X W V U T S`).",
  },
  "f3-2.1.3-i-q18": {
    prompt: "The message `RUMAH BIRU` is encrypted to `URIB HAMUR`. Which type of Reverse cipher is used?",
    options: { a: "By the whole message", b: "By each word", c: "By the order of the alphabet A to Z", d: "By the value of a key K" },
    explanation: "The ciphertext starts with the last letter of the message, and the order of the words is also turned round. That is reversal by the whole message.",
  },
  "f3-2.1.3-i-q19": {
    prompt: "The plaintext `SUKAN HARI INI` is encrypted with the **Reverse cipher by word**. Which ciphertext is correct?",
    explanation: "Each word is reversed in its own place: `SUKAN`→`NAKUS`, `HARI`→`IRAH`, `INI`→`INI`.",
  },
  "f3-2.1.3-i-q20": {
    prompt: "The word `KATAK` is encrypted with the **Reverse cipher by word**. Why does the result not protect the message?",
    options: { a: "Its letters turn into geometric symbols", b: "Its key is too short for five letters", c: "Its spelling stays the same after reversing", d: "A five-letter word cannot be reversed" },
    explanation: "`KATAK` reads the same from the front and from the back. So its ciphertext is the same as its plaintext.",
  },
  "f3-2.1.3-i-q21": {
    prompt: "`CUTI` is encrypted with the alphabet Reverse cipher, where A becomes Z, B becomes Y and so on. Tap the wrong step.",
    lines: { "0": "C becomes X", "1": "U becomes F", "2": "T becomes H", "3": "I becomes R" },
    explanation: "T is the 7th letter from the end, so it becomes the 7th letter from the start, which is G. The correct ciphertext is `XFGR`.",
  },
  "f3-2.1.3-ii-q01": {
    prompt: "Use the Caesar Cipher table below with `K = 5`. The top row is plaintext and the bottom row is ciphertext. What is the ciphertext for the word `BIJAK`?",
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
  "f3-2.1.3-ii-q06": {
    prompt: "In the **Pigpen Cipher**, the first grid without dots is filled with `A` to `I`. The second grid, which has one dot in each cell, is filled with `J` to `R` in the same order (left to right, top to bottom). Which letter does the **middle cell with one dot** stand for?",
    explanation: "The first `#` grid holds `A–I` (centre = `E`), while the second `#` grid with dots holds `J–R` (centre = `N`).",
  },
  "f3-2.1.3-ii-q07": {
    prompt: "The **Pigpen Cipher** cross below is filled with `S`, `T`, `U` and `V`. Each letter is represented by the shape of the lines beside it. Which letter does the symbol `<` stand for?",
    explanation: "The space on the right of the cross is enclosed by two lines that meet on the left, which is the shape `<`. The letter in that space is `U`. The `T` space on the left has the shape `>`.",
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
  "f3-2.1.3-ii-q22": {
    prompt: "In the Pigpen Cipher, the 26 letters are filled in order from A to Z. Each `#` grid has 9 spaces and each `X` cross has 4 spaces. The order is: `#` without dots, `#` with dots, `X` without dots, `X` with dots. Match each shape with its letters.",
    pairs: { p1: { left: "`#` without dots", right: "A to I" }, p2: { left: "`#` with dots", right: "J to R" }, p3: { left: "`X` without dots", right: "S to V" }, p4: { left: "`X` with dots", right: "W to Z" } },
    explanation: "9 + 9 + 4 + 4 = 26, enough for every letter. The dots tell the second grid apart from the first.",
  },
  "f3-2.1.3-ii-q13": {
    prompt: "A substitution cipher replaces one **unit** of plaintext with another unit of text. What can be one unit?",
    options: { a: "One table row, one column or one cell", b: "One letter, a pair of letters or a group of letters", c: "One file, one folder or one drive", d: "One type of key, either public or private" },
    explanation: "One unit need not be one letter. A unit can be one letter, a pair of letters or a group of letters.",
  },
  "f3-2.1.3-ii-q14": {
    prompt: "What tool did Julius Caesar use to match letters in the Caesar Cipher?",
    options: { a: "An Enigma machine with a keyboard", b: "A telegraph with a code of dots and dashes", c: "A geometric grid with dots", d: "A wheel device with 26 letters" },
    explanation: "Julius Caesar used a wheel device with letters on the inside and the outside. The inner part is turned so that its letters line up with the outer letters.",
  },
  "f3-2.1.3-ii-q15": {
    prompt: "Thomas Hunter II made a variation of the Pigpen Cipher. What was added in that variation?",
    options: { a: "The numbers 0 to 9", b: "A public key", c: "Emoji symbols", d: "Greek letters" },
    explanation: "The usual Pigpen Cipher stands for the letters A to Z. Thomas Hunter II's variation also includes the numbers 0 to 9.",
  },
  "f3-2.1.3-ii-q16": {
    prompt: "Use this Caesar Cipher table with `K = 4`:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `W X Y Z A B C D E F G H I J K L M N O P Q R S T U V`\nEncrypt `PASAR`.",
    explanation: "Find the letter in the plain row, then take the letter below it: `P`→`L`, `A`→`W`, `S`→`O`, `A`→`W`, `R`→`N`.",
  },
  "f3-2.1.3-ii-q17": {
    prompt: "Use this Caesar Cipher table with `K = 6`:\nPlain: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z`\nCipher: `U V W X Y Z A B C D E F G H I J K L M N O P Q R S T`\nDecrypt `EYXUC` to find out the meeting place.",
    explanation: "Find the letter in the cipher row, then read the letter above it: `E`→`K`, `Y`→`E`, `X`→`D`, `U`→`A`, `C`→`I`.",
  },
  "f3-2.1.3-ii-q18": {
    prompt: "In the Caesar Cipher, the alphabet is shifted K places to the **right**. Below is the start of a table:\nPlain: `A B C D E F G H I`\nCipher: `S T U V W X Y Z A`\nWhat is the value of K?",
    explanation: "The letter `A` in the cipher row is below `I`, which is 8 places to the right of where it started. So `K = 8`.",
  },
  "f3-2.1.3-ii-q19": {
    prompt: "The first grid of the **Pigpen Cipher** is filled as below, without dots.\n`A | B | C`\n`D | E | F`\n`G | H | I`\nA symbol has a line on the **left** and at the **bottom** only. Which letter does it stand for?",
    explanation: "The cell `C` is in the top right corner of the grid. It is only bordered by the line on its left and the line below it.",
  },
  "f3-2.1.3-ii-q20": {
    prompt: "In a Caesar Cipher with `K = 1`, the alphabet is shifted one place to the right, so `B` is replaced by `A` and `A` is replaced by `Z`. What is the ciphertext for `BOLA`?",
    explanation: "Each letter is replaced by the letter before it: `B`→`A`, `O`→`N`, `L`→`K`, `A`→`Z`.",
  },
  "f3-2.1.3-ii-q21": {
    prompt: "Use the Caesar Cipher table below with `K = 2`. The top row is plaintext and the bottom row is ciphertext. Encrypt `RUMAH`.",
    explanation: "Find each letter on the Plain row and take the letter below it: R→P, U→S, M→K, A→Y, H→F. The ciphertext is `PSKYF`.",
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
  "f3-2.1.3-iii-q13": {
    prompt: "In a transposition cipher, the positions of the plaintext letters are changed without changing the letters. What is this change of position called?",
    options: { a: "Replacing (substitution)", b: "Fixing errors (debugging)", c: "Mixing (scrambling)", d: "Proving identity (authentication)" },
    explanation: "The change of letter positions is known as scrambling. Replacing letters happens in a substitution cipher.",
  },
  "f3-2.1.3-iii-q14": {
    prompt: "Hafiz encrypts a message with **Columnar Transposition** using the key `KOMPUTER`. How many **columns** are in his table?",
    explanation: "The number of letters in the key sets the number of columns. `KOMPUTER` has 8 letters, so the table has 8 columns.",
  },
  "f3-2.1.3-iii-q15": {
    prompt: "Nurul receives a **Columnar Transposition** ciphertext of 20 letters with the key `RAJIN`. How does she find the number of columns for decryption?",
    options: { a: "Count the letters in the key, which is 5", b: "Count the letters in the ciphertext, which is 20", c: "Divide 20 by 5, which is 4", d: "Guess numbers until the message can be read" },
    explanation: "The receiver counts the letters in the key word. `RAJIN` has 5 letters, so the table has 5 columns, while `20 ÷ 5 = 4` is the number of rows.",
  },
  "f3-2.1.3-iii-q16": {
    prompt: "You receive the **Rail Fence Cipher** ciphertext `MNANAADKNIKIT` with key = 3. How many **columns** must the decryption table have?",
    explanation: "The number of columns equals the number of letters in the ciphertext, which is 13. The key 3 is the number of rows.",
  },
  "f3-2.1.3-iii-q17": {
    prompt: "Encrypt `PASAR MALAM` with **Columnar Transposition**. The two empty cells have been filled with `X`.\nKey: `L I M A` (column numbers `3 2 4 1`)\nFirst row: `P A S A`\nSecond row: `R M A L`\nThird row: `A M X X`\nType the ciphertext, read from top to bottom, starting with column 1.",
    explanation: "Column 1 is `ALX`, column 2 `AMM`, column 3 `PRA` and column 4 `SAX`. Join them in order of the column numbers.",
  },
  "f3-2.1.3-iii-q18": {
    prompt: "Decrypt `NRABGAUAY`, which was encrypted with **Columnar Transposition**. The key `S U P` gives the column numbers `2 3 1`, and the table has 3 rows.",
    explanation: "Column 1 (under `P`) is filled with `NRA`, column 2 (under `S`) with `BGA` and column 3 (under `U`) with `UAY`. Read across: `BUN`, `GAR`, `AYA`.",
  },
  "f3-2.1.3-iii-q19": {
    prompt: "Encrypt `DATANG PETANG` with the **Rail Fence Cipher**, key = 3. Spaces are ignored.\nFirst row of the zig-zag pattern: `D . . . N . . . T . . .`",
    explanation: "The first row is `DNT`, the second row `AAGEAG` and the third row `TPN`. Join them row by row.",
  },
  "f3-2.1.3-iii-q20": {
    prompt: "The word `JOHAN` is chosen as the key for **Columnar Transposition**. Number its columns by alphabetical order A to Z. (Separate with commas, from left to right)",
    explanation: "In alphabetical order: `A`=1, `H`=2, `J`=3, `N`=4, `O`=5. So `J O H A N` becomes `3,5,2,1,4`.",
  },
  "f3-2.1.3-iii-q21": {
    prompt: "The plaintext `RIMAU` is encrypted with a **transposition cipher**. Which ciphertext could be the result?",
    explanation: "A transposition cipher only changes the positions of letters. Only `RMUIA` has the same letters as `RIMAU`, which are R, I, M, A and U.",
  },
  "f3-2.1.3-iii-q22": {
    prompt: "Each word is encrypted with the **Rail Fence Cipher**, key = 2. Match the word with its ciphertext.",
    explanation: "The 1st and 3rd letters are on the top row, the 2nd and 4th on the bottom row. Read the top row first, then the bottom row.",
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
  "f3-2.1.4-q21": {
    prompt: "Sort each feature into the correct cipher method.",
    cards: { c1: "The letters A to Z are reversed, so A becomes Z", c2: "The message is written from back to front", c3: "The letters of the message are written in a zig-zag pattern", c4: "The key is the number of rows" },
    explanation: "The Reverse Cipher only reverses the order. The Rail Fence Cipher needs a key, the number of rows, so it is harder to guess.",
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
  "f3-2.1.4-q13": {
    prompt: "Choose ALL the correct statements about the **Rail Fence Cipher**.",
    options: { a: "It uses a key, which is the number of rows", b: "The letters of its ciphertext are the same as those of the plaintext", c: "Each letter is replaced by a geometric symbol", d: "The message is written backwards without using a key", e: "Its number of rows is hard to guess" },
    explanation: "The Rail Fence Cipher rearranges the letters in a zig-zag pattern. Its key is the number of rows, and the plaintext letters can still be seen in the ciphertext.",
  },
  "f3-2.1.4-q14": {
    prompt: "Choose ALL the statements that are **strengths** of the Caesar Cipher.",
    options: { a: "Its encryption uses a key", b: "Plaintext letters are replaced by other letters", c: "Its number of rows is hard to guess", d: "Plaintext letters are replaced by symbols", e: "The numbers on its columns are hard to guess" },
    explanation: "The Caesar Cipher uses a key and replaces letters with other letters. Columns and rows belong to transposition ciphers, while symbols belong to the Pigpen Cipher.",
  },
  "f3-2.1.4-q15": {
    prompt: "Choose ALL the features that the Caesar Cipher and Columnar Transposition **share**.",
    options: { a: "Both of them use a key", b: "Both of them put letters into a table with columns", c: "Both of them are classical ciphers", d: "Both of them replace letters with other letters", e: "The sender and the receiver use the same key" },
    explanation: "Both are classical ciphers with a symmetric key. Only the Caesar Cipher replaces letters, and only Columnar Transposition puts letters into a table with columns.",
  },
  "f3-2.1.4-q16": {
    prompt: "Abu writes a diary with the **Pigpen Cipher**. His brother finds the table of symbols that Abu drew. Why is the diary no longer safe?",
    options: { a: "Geometric symbols turn into letters when kept for too long", b: "His brother can try each shift value K one by one", c: "The message is easy to decrypt once the symbols are known", d: "His brother can reverse the symbols from back to front" },
    explanation: "The weakness of the Pigpen Cipher is that its messages are easy to decrypt if someone knows which letter each symbol stands for.",
  },
  "f3-2.1.4-q17": {
    prompt: "Mei does not know the key, but she tries `K = 1`, `K = 2`, `K = 3` and so on until the message can be read. Which cipher's weakness does she use?",
    explanation: "The key of the Caesar Cipher can be guessed by trial and error because K is the number of letter shifts.",
  },
  "f3-2.1.4-q18": {
    prompt: "A pupil finds the note `ASAIB TAPMET` and can read it at once. Which weakness of the Reverse cipher does this show?",
    options: { a: "Other people can easily guess its number of table rows", b: "Its table of symbols is easy to find in a book", c: "Its letter shift is too small for the message", d: "The message can be read just by reversing it" },
    explanation: "The note is `TEMPAT BIASA` written from the back. The Reverse cipher is easy to decrypt because the message only has to be reversed.",
  },
  "f3-2.1.4-q19": {
    prompt: "Cipher X uses a word as its key. Its column numbers are hard to guess, but the letters of its ciphertext are the same as those of the plaintext. What is cipher X?",
    explanation: "Columns numbered from a key word are a feature of Columnar Transposition. The Rail Fence Cipher uses the number of rows as its key.",
  },
  "f3-2.1.4-q20": {
    prompt: "The ciphertext `HTNUA` contains all the letters of `HUTAN`. Which pair of methods has this weakness?",
    options: { a: "Caesar Cipher and Pigpen Cipher", b: "Rail Fence Cipher and Columnar Transposition", c: "Caesar Cipher and Rail Fence Cipher", d: "Pigpen Cipher and Columnar Transposition" },
    explanation: "Both transposition ciphers only change the positions of letters. So the plaintext letters are still found in the ciphertext.",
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
  "f3-2.1.5-q17": {
    prompt: "What should a sender consider first before choosing a cipher method?",
    options: { a: "How secret the message is and the situation in which it is used", b: "The type of computer the receiver uses", c: "The language used in the message", d: "Only the number of words in the message" },
    explanation: "A very secret message needs a stronger cipher. The situation, such as having little time, also affects the choice.",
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
  "f3-2.1.5-q11": {
    prompt: "Two friends want to encrypt the time of their chess game. The message is not very important and must be written quickly before class starts. Which method is the most suitable?",
    explanation: "The secrecy level of this message is low and time is short. The Reverse cipher is easy to do without a key.",
  },
  "f3-2.1.5-q12": {
    prompt: "A club secretary wants to encrypt the name of a file that holds the list of winners before the closing ceremony. Its secrecy level is **medium**. Which choice is the most suitable?",
    options: { a: "Caesar Cipher, because this method needs a key", b: "Reverse cipher, because this method does not use a key", c: "Plaintext, because only a file name is sent", d: "Pseudocode, because club members can read it" },
    explanation: "For medium secrecy, a method with a key such as the Caesar Cipher or the Rail Fence Cipher is suitable.",
  },
  "f3-2.1.5-q13": {
    prompt: "Four pupils choose a cipher. Sort each choice into Suitable or Less suitable.",
    buckets: { ya: "Suitable", tidak: "Less suitable" },
    cards: { c1: "Low secrecy: Pigpen Cipher", c2: "High secrecy: Reverse cipher", c3: "Low secrecy: Reverse cipher", c4: "High secrecy: Columnar Transposition" },
    explanation: "The Reverse cipher and the Pigpen Cipher suit low secrecy. A message of high secrecy needs a method that is harder to break into, such as Columnar Transposition.",
  },
  "f3-2.1.5-q18": {
    prompt: "Sort each item: does it need to be considered when choosing a cipher method?",
    buckets: { b1: "Needs to be considered", b2: "Does not need to be considered" },
    cards: { c1: "The time available to encrypt the message", c2: "How secret the message is", c3: "The strengths and weaknesses of the cipher method", c4: "The font used to type the message", c5: "The age of the receiver" },
    explanation: "The choice of cipher depends on how secret the message is, the time available, and the strengths and weaknesses of the method. The font and the receiver's age do not change how safe the message is.",
  },
  "f3-2.1.5-q15": {
    prompt: "A company wants to send the secret formula of its product to a factory. Why is Columnar Transposition more suitable than the Reverse cipher?",
    options: { a: "It is quicker to write without a table", b: "It allows anyone at all to read it", c: "It changes the formula into a picture", d: "It has a key and is complicated to decrypt" },
    explanation: "A message of high secrecy needs a method that has a key and is complicated to decrypt, so that others find it hard to break into.",
  },
  "f3-2.1.5-q16": {
    prompt: "Teacher Aida has to send three messages: a clean-up schedule, the name of the prefect list file and a confidential financial report. What is the best way to choose a cipher?",
    options: { a: "Use the Reverse cipher for all three of the messages", b: "Choose a method by the length of the receiver's name", c: "Choose a method by the secrecy level of each message", d: "Send all three messages as plaintext only" },
    explanation: "Each message has a different secrecy level. The sender chooses a cipher by the secrecy level of the message.",
  },
  "f3-2.1.5-q19": {
    prompt: "Match each cipher method with its description.",
    pairs: { p1: { right: "Quick and does not need a key" }, p2: { right: "The key is the number of places letters shift" }, p3: { right: "The key can be a word" }, p4: { right: "Letters are replaced with symbols" } },
    explanation: "The Reverse cipher suits less important messages. Methods that need a key suit more secret messages.",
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
  "f3-2.1.6-q20": {
    prompt: "You want to create a new cipher method. What are the two main things to think about?",
    options: { a: "The strengths and weaknesses of the method", b: "The date and time the message is sent", c: "The name of the method and of its creator", d: "The number of vowels and consonants in the message" },
    explanation: "The strengths show how well the cipher protects a secret. The weaknesses show how the cipher could be broken.",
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
  "f3-2.1.6-q21": {
    prompt: "New cipher: every letter is replaced by the letter **after** it in the alphabet. A student encrypts `BUKU`. Tap the wrong step.",
    lines: { "0": "Letter 1: B becomes C", "1": "Letter 2: U becomes V", "2": "Letter 3: K becomes J", "3": "Letter 4: U becomes V" },
    explanation: "The letter after K is L. J is the letter before K. The correct ciphertext is `CVLV`.",
  },
  "f3-2.1.6-q12": {
    prompt: "The Internet, smartphones and debit cards make life easier, but they can give intruders a chance. Which list shows information at risk of intrusion?",
    options: { a: "Public holiday dates, state names and prayer timetables", b: "Email passwords, debit card PINs and company secrets", c: "Phone colour, computer screen size and keyboard brand", d: "Textbook titles, capital city names and the daily weather forecast" },
    explanation: "Passwords, debit card PINs, personal information and company secrets are important information that can be broken into through digital facilities.",
  },
  "f3-2.1.6-q13": {
    prompt: "Mrs Rohana keeps customer data on her shop's computer. Which way protects the content of the data if a hacker steals the file?",
    options: { a: "Renaming the file with the name of her shop", b: "Keeping two copies of the file on the same computer", c: "Changing the background colour of the file so it is hard to read", d: "Encrypting the data with a complex cipher" },
    explanation: "Ciphers protect important information from being hacked. A complex cipher makes it hard for others to break into the information.",
  },
  "f3-2.1.6-q14": {
    prompt: "Hana says, \"All my files are encrypted, so I do not need any other cyber security steps.\" Why is her statement not quite right?",
    options: { a: "Ciphers are only one of the cyber security methods", b: "Ciphers cannot be used on digital data", c: "Ciphers only protect messages written by hand", d: "Ciphers can only be made by computer experts" },
    explanation: "Ciphers help to protect data, but they are only one of the cyber security methods that keep data and computer systems safe.",
  },
  "f3-2.1.6-q15": {
    prompt: "Zul makes his own cipher: each letter is changed to its position in the alphabet (`A = 1`, `B = 2`, ..., `Z = 26`), then the number is **multiplied by 2**. What is the code for `BAS`? (Separate each number with a hyphen `-`)",
    explanation: "`B` = 2, `A` = 1 and `S` = 19. After multiplying by 2, the result is `4-2-38`.",
  },
  "f3-2.1.6-q16": {
    prompt: "A new cipher uses the key numbers 1 to 6. Its base table starts with the chosen key, followed by the next numbers up to 6, then starts again from 1. If the chosen key is `4`, what is the order of the six numbers? (Separate with commas)",
    explanation: "Start with 4, go on to 6, then start again from 1: `4,5,6,1,2,3`.",
  },
  "f3-2.1.6-q17": {
    prompt: "Aina makes a two-step cipher. To encrypt, she reverses the word, then changes each letter to its position number (`A = 1` to `Z = 26`). Arrange what the receiver does to get the original message from the code `14-1-11-9`.",
    steps: { s1: "Separate the code into the numbers 14, 1, 11 and 9", s2: "Change the numbers to letters: N, A, K, I", s3: "Reverse the order of the letters", s4: "Read the original message: IKAN" },
    explanation: "Decryption is done in the opposite order to encryption. The numbers are changed to letters first, then the order of the letters is reversed.",
  },
  "f3-2.1.6-q18": {
    prompt: "A group uses the Rail Fence Cipher for its project. The key number is written on the whiteboard and another group sees it. What is the result?",
    options: { a: "Their messages turn into plaintext by themselves", b: "The other group can easily decrypt their messages", c: "The other group cannot build the zig-zag table", d: "Nobody can read their messages any more" },
    explanation: "The secret of the Rail Fence Cipher is the key number used to build its table. If the secret leaks, the information can be decrypted easily.",
  },
  "f3-2.1.6-q19": {
    prompt: "Farah creates a two-step cipher: (1) reverse the word, then (2) replace each letter with the letter **after** it in the alphabet (`A` becomes `B`). What is the ciphertext for `NASI`?",
    explanation: "Reverse `NASI` to get `ISAN`. Then I→J, S→T, A→B, N→O. The ciphertext is `JTBO`.",
  },
  "f3-3.1-b01": {
    prompt: "Door 1: Sort the following characteristics or formulas into the correct algorithm.",
    cards: { c1: "Checks from index 0 one by one in a random list", c2: "Calculates the middle index m = (i + j) // 2 in a sorted list", c3: "Swaps L[j] and L[j+1] using the variable temp", c4: "Distributes items by range into nB = ⌈√n⌉ buckets" },
    explanation: "Each of the four algorithms in Chapter 3 has its own core mechanism.",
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
  "f3-3.1-b12": {
    prompt: "Door 12: Match each term with its meaning.",
    pairs: { p1: { left: "Algorithm", right: "An ordered set of steps to reach a result" }, p2: { left: "Pseudocode", right: "Representation of steps in language that can be understood" }, p3: { left: "Flowchart", right: "Representation of steps in graphic form" }, p4: { left: "Pattern recognition", right: "A technique to identify the features, structure, input and output of a problem" } },
    explanation: "An algorithm is the set of steps itself, while pseudocode and a flowchart are two ways to represent it. Pattern recognition identifies the features of a problem so that similar problems can be compared.",
  },
  "f3-3.1-b13": {
    prompt: "Door 13: Select ALL the correct roles of the variables.",
    options: { a: "`temp`: holds data for a while when two items are swapped (bubble sort)", b: "`m`: the number of items in the list (binary search)", c: "`nB`: the number of buckets needed (bucket sort)", d: "`T`: the value of the item searched for (linear search)", e: "`j`: the value of the largest item (bubble sort)" },
    explanation: "`temp` holds data for a while, `nB` stands for the number of buckets and `T` for the value searched for. `m` is the position of the middle item and `j` in bubble sort is the position of an item.",
  },
  "f3-3.1-b14": {
    prompt: "Door 14: The list `[3, 1, 6, 2]` is sorted in **ascending** order using bubble sort. How many **swaps** happen in the first pass only?",
    explanation: "3 > 1 is swapped, 3 and 6 are not swapped, and 6 > 2 is swapped. The list becomes [1, 3, 2, 6] after two swaps.",
  },
  "f3-3.1-b15": {
    prompt: "Door 15: This linear search always displays \"Item tiada dalam senarai\", even though the value `T` really is in the list. Click the line with the error.",
    explanation: "`i` should start at 0, the position of the first item. When `i` starts at `n`, the condition `i < n` is false at once and no item is checked.",
  },
  "f3-3.1-b16": {
    prompt: "Door 16: Is the technique in each of these situations suitable? Separate the situations.",
    buckets: { ya: "Suitable", tidak: "Not suitable" },
    cards: { c1: "Linear search to find one name among 8 random names", c2: "Binary search straight away on 2,000 random numbers", c3: "Bubble sort to sort 6 quiz marks", c4: "Bucket sort to sort 5,000 sales records", c5: "Bucket sort without sorting the items inside each bucket", c6: "Binary search on 2,000 numbers already sorted in ascending order" },
    explanation: "Binary search needs an ascending list and bucket sort needs another sort inside each bucket. Linear search and bubble sort suit few items, while bucket sort suits many items.",
  },
  "f3-3.1-b17": {
    prompt: "Door 17: Binary search looks for `b = 41` in `L = [3, 8, 14, 20, 27, 35, 41, 50, 58, 66, 79]`. Put the steps that happen in order.",
    steps: { s1: "Set i = 0 and j = 10", s2: "m = 5, L5 = 35; 41 is larger, so i = 6", s3: "m = 8, L8 = 58; 41 is smaller, so j = 7", s4: "m = 6, L6 = 41; equal to b", s5: "Display 'Item ada dalam senarai' and leave the loop" },
    explanation: "The search starts with i = 0 and j = 10. Item 35 is too small, so i = 6; item 58 is too large, so j = 7; finally m = 6.5 is read as 6 and 41 is found.",
  },
  "f3-3.1-b18": {
    prompt: "Door 18: A shop has 400 receipts that are not in order. The owner wants all receipts above RM500, then wants them arranged from the highest value. Which combination is suitable?",
    options: { a: "Binary search, then sort in descending order", b: "Linear search, then sort in ascending order", c: "Binary search, without any sorting", d: "Linear search, then sort in descending order" },
    explanation: "The receipts are not in order and many must be picked, so every receipt is checked with linear search. The chosen receipts are then sorted in descending order so that the highest value comes first.",
  },
  "f3-3.1-b19": {
    prompt: "Door 2: The list `[4, 1, 3, 2]` is sorted in ascending order with **bubble sort**. Arrange the states of the list in the **first pass**, starting with the original list.",
    explanation: "4 is larger than 1, 3 and 2, so 4 swaps places with each of them: `[1, 4, 3, 2]`, `[1, 3, 4, 2]`, then `[1, 3, 2, 4]`.",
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
  "f3-3.1.1-q11": {
    prompt: "What is meant by an **algorithm**?",
    options: { a: "The final result displayed after a program has finished running", b: "A series of clear steps to produce the wanted output", c: "A list of items arranged in ascending or descending order", d: "The language a programmer uses to write code" },
    explanation: "An algorithm is a series of clear steps or actions. They must be carried out to produce the wanted output; it is not the output itself and not a programming language.",
  },
  "f3-3.1.1-q12": {
    prompt: "Developing an algorithm involves building the steps to solve a problem. According to the textbook, developing an algorithm is which technique?",
    options: { a: "Sorting", b: "Pattern recognition", c: "Error detection", d: "Generalisation" },
    explanation: "The textbook states that developing an algorithm is a generalisation (pengitlakan) technique. It involves building the steps to solve a problem.",
  },
  "f3-3.1.1-q13": {
    prompt: "Separate these statements: which are **benefits** of studying and developing algorithms, and which are **not**?",
    buckets: { ya: "Benefit of studying algorithms", bukan: "Not a benefit" },
    cards: { c1: "Understanding how a computer processes a sequence of actions", c2: "Learning to write algorithms that are tidy and easy to understand", c3: "Learning to write algorithms efficiently", c4: "Learning to improve an algorithm", c5: "Programs can be built without any steps", c6: "An algorithm need not be checked after it is written" },
    explanation: "The textbook lists four benefits: understanding how a computer processes a sequence of actions, writing algorithms that are tidy and easy to understand, writing them efficiently, and improving algorithms. Programs still need algorithms and still need checking.",
  },
  "f3-3.1.1-q14": {
    prompt: "A list contains 5,000 unsorted names. Why does linear search take a long time for a list like this?",
    options: { a: "The names have to be checked one by one", b: "The list has to be sorted before the search starts", c: "The search must start with the name in the middle of the list", d: "The names must first be separated into several buckets" },
    explanation: "Linear search checks every item in the list, starting with the first. The more items there are, the more checks may be needed, so this technique is not very efficient for a long list.",
  },
  "f3-3.1.1-q15": {
    prompt: "Farah wants to use bucket sort. According to the textbook, what does the number of buckets needed depend on?",
    options: { a: "The value of the first item and of the last item in the list", b: "The direction of the sort, ascending or descending", c: "The programmer and the number of items in the list", d: "The number of searches to be made after the sort" },
    explanation: "The number of buckets is not fixed. It depends on the programmer and on the number of items in the list to be sorted.",
  },
  "f3-3.1.1-q16": {
    prompt: "Each situation below works like one technique. Match the situation to its technique.",
    cards: { c1: "Opening the first drawer, the second and so on until the key is found", c2: "Checking each bag on the rack from left to right until your own bag is found", c3: "Looking at the file in the middle of an ordered shelf, then ignoring half the shelf", c4: "Comparing the heights of two pupils side by side and swapping their places", c5: "Separating eggs into containers by weight range, then ordering the eggs in each container" },
    explanation: "Look at how it works: checking one by one is linear search, starting in the middle and ignoring half is binary search, comparing two neighbours is bubble sort, and separating into groups first is bucket sort.",
  },
  "f3-3.1.1-q17": {
    prompt: "Search and sort only happen when there is what?",
    options: { a: "A list or a database", b: "Whole numbers or decimal numbers", c: "Buckets or a range of values", d: "Items already sorted in ascending order" },
    explanation: "Search gets an item from a list and sort arranges the items in a list. So both only happen when there is a list or a database.",
  },
  "f3-3.1.1-q18": {
    prompt: "Given the list `[8, 15, 23, 42, 57]`. Which item is at **index 3**?",
    explanation: "An index fixes the position of each item and starts at 0. So index 0 is 8, index 1 is 15, index 2 is 23 and index 3 is 42.",
  },
  "f3-3.1.1-q19": {
    prompt: "A linear search looks for the number 9 in the list `[4, 7, 9, 2]`, starting from the left. How many items are checked until 9 is found?",
    explanation: "4 is checked, then 7, then 9. The item is found, so 2 does not need to be checked.",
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
    prompt: "**Linear search** is used to find `T = 44` in the list `L = [10, 82, 5, 18, 27, 15, 44, 100, 42, 99]`. How many `Li == T` comparison checks take place until `44` is found?",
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
  "f3-3.1.2-i-q11": {
    prompt: "Which pair describes **pseudocode** and a **flowchart** correctly?",
    options: { a: "Pseudocode: graphic form; flowchart: understandable language", b: "Pseudocode: a sorted list of data; flowchart: graphic form", c: "Pseudocode: understandable language; flowchart: graphic form", d: "Pseudocode: understandable language; flowchart: the program output" },
    explanation: "Both represent an algorithm. Pseudocode uses language that can be understood, while a flowchart uses graphic form.",
  },
  "f3-3.1.2-i-q12": {
    prompt: "Algorithms also exist in daily activities such as cooking. Which of these is an **algorithm** for cooking noodles?",
    options: { a: "The noodles, water, vegetables, pot and spoon needed", b: "Boil water, add the noodles, then drain", c: "A bowl of noodles that is ready to eat", d: "Wanting to cook tasty noodles quickly" },
    explanation: "An algorithm is an ordered set of steps to reach a wanted result. A list of ingredients, an aim and a result are not sets of steps.",
  },
  "f3-3.1.2-i-q13": {
    prompt: "Rina writes a correct algorithm, but her friend carries out the steps in the wrong order. What is likely to happen?",
    options: { a: "The output stays the same because all the steps were done", b: "The wrong steps are put back in order automatically", c: "The algorithm turns into a sort algorithm", d: "The output obtained is not what was wanted" },
    explanation: "An algorithm is an ordered set of steps. If the steps are not followed correctly, the result or output may not be what was wanted.",
  },
  "f3-3.1.2-i-q14": {
    prompt: "Why must pseudocode and a flowchart be built before solving a problem in computing?",
    options: { a: "The program built does not need testing any more", b: "The steps are clear and errors are easier to find", c: "The list of data will be sorted before the search starts", d: "The computer no longer needs to process any data" },
    explanation: "Pseudocode and flowcharts make the set of steps clear and easy to understand. Building them also makes errors easier to find if the output is wrong.",
  },
  "f3-3.1.2-i-q15": {
    prompt: "Teacher Aiman wants to display **all** marks of 90 and above from list `L`. Put the pseudocode in order.",
    steps: { s1: "Set list L = [98, 76, 90, 78, 64]", s2: "Set n = 5 and i = 0", s4: "    If Li >= 90, display Li", s5: "    Calculate i = i + 1", s6: "End" },
    explanation: "The index starts at 0 and each mark is checked before `i` goes up by 1. The loop does not stop when one mark is found, because every mark of 90 and above must be displayed.",
  },
  "f3-3.1.2-i-q16": {
    prompt: "The linear search pseudocode starts with `i = 0` and looks for `T = 16` in `L = [23, 7, 41, 16, 9, 38]`. What is the value of `i` when the message \"Item ada dalam senarai\" is displayed?",
    explanation: "`i` goes up by 1 each time the item is not equal to `T`: 23 (i = 0), 7 (i = 1), 41 (i = 2), then 16 is found at i = 3. The search stops there.",
  },
  "f3-3.1.2-i-q17": {
    prompt: "The linear search pseudocode uses the loop `for i < n` with `i = 0` at the start. The list has 8 items and the value `T` is **not** in the list. What is the value of `i` when the loop ends?",
    explanation: "All items from index 0 to 7 are checked. After the last item, `i` becomes 8, so the condition `i < n` is no longer true and the message \"Item tiada dalam senarai\" is displayed.",
  },
  "f3-3.1.2-i-q18": {
    prompt: "Almost all programming languages already supply search and sort in their libraries. Why do pupils still need to learn to build the algorithms?",
    options: { a: "So that the programming language library can be deleted", b: "To understand how problems can be solved", c: "Because the search and sort in the library cannot be used", d: "Because a computer cannot process data in a list" },
    explanation: "By learning to build algorithms, pupils understand how problems can be solved and how a computer processes data. This knowledge can be used for other similar problems.",
  },
  "f3-3.1.2-i-q19": {
    prompt: "This linear search pseudocode can find only the first item. If the first item is not the value `T`, the search goes wrong. Tap the wrong line.",
    explanation: "The index needs to move to the next item, so the line is `Kira i = i + 1`.",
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
    prompt: "Look at the binary search pseudocode below. Which control structure is found inside the `while` loop?",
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
  "f3-3.1.2-ii-q13": {
    prompt: "In the binary search pseudocode (Rajah 3.6), what do the variables `m`, `b` and `i` stand for?",
    options: { a: "`m`: value searched for; `b`: position of the middle item; `i`: number of items", b: "`m`: number of items in the list; `b`: number of buckets; `i`: value searched for", c: "`m`: position of the middle item; `b`: value searched for; `i`: position of an item", d: "`m`: position of the last item; `b`: value of the first item; `i`: value searched for" },
    explanation: "`m` stands for the position of the middle item, `b` for the value being searched for and `i` for the position of an item in the list. The number of items is `n`.",
  },
  "f3-3.1.2-ii-q21": {
    prompt: "Arrange the steps of a binary search to find a number in a list.",
    steps: { s1: "Make sure the list is sorted", s2: "Find the item in the middle of the list", s3: "Compare the middle item with the number you are looking for", s4: "Leave out the half of the list that cannot contain the number", s5: "Repeat on the remaining half until the search ends" },
    explanation: "Each round throws away half of the list. This only works if the list is sorted.",
  },
  "f3-3.1.2-ii-q15": {
    prompt: "When writing pseudocode, when does **indentation** become very important?",
    options: { a: "When many control structures are used", b: "When the list contains only a few items", c: "When all the items in the list are numbers", d: "When the pseudocode has only one output" },
    explanation: "Indentation shows which steps belong under a control structure. When many control structures are used, it is hard to see which step belongs to which structure without it.",
  },
  "f3-3.1.2-ii-q16": {
    prompt: "Binary search looks for `b = 63` in `L = [4, 9, 15, 22, 30, 41, 56, 63, 78]`. The first middle item checked is 30. What is the **second** middle item checked?",
    explanation: "Because 63 > 30, i = 5 and j stays 8. The new middle index is (5 + 8)/2 = 6.5, read as 6, and the item at index 6 is 56.",
  },
  "f3-3.1.2-ii-q17": {
    prompt: "A sorted list has 16 items. Binary search starts with `i = 0` and `j` at the last index. What is the first value of `m`?",
    explanation: "The last index is 16 - 1 = 15. So m = (0 + 15)/2 = 7.5, and the computer reads it as the lower whole number, 7.",
  },
  "f3-3.1.2-ii-q18": {
    prompt: "The list `[Aina, Chong, Devi, Farid, Hana, Kumar, Siti]` is sorted alphabetically. Binary search looks for **Chong** and the first middle item is Farid. Which names are left for the next search?",
    explanation: "Chong comes before Farid in the alphabet, so Farid and every name after it are ignored. The names left are Aina, Chong and Devi.",
  },
  "f3-3.1.2-ii-q19": {
    prompt: "Binary search looks for `b = 36` in `L = [11, 24, 36, 47, 58]`. How many items must be compared with `b` before the search stops?",
    explanation: "The first middle index is (0 + 4)/2 = 2 and L2 = 36. The search item equals the middle item, so the search stops after only one comparison.",
  },
  "f3-3.1.2-ii-q20": {
    prompt: "Which list can be searched **straight away** with binary search, without any sorting first?",
    explanation: "Binary search needs the items in the list to be sorted in ascending order already. Only one list has every item larger than the one before it.",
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
    prompt: "**Bubble sort** swaps two items with the help of the variable `temp`. Picture this with **a glass of milk**, **a cup of coffee** and one **empty container (`temp`)**. Arrange the steps to swap the contents of the glass and the cup, starting with the milk.",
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
  "f3-3.1.3-i-q11": {
    prompt: "Which of these is an example of **sort** in computing?",
    options: { a: "Copying all the files into another folder", b: "Getting one file named Laporan", c: "Deleting the records of pupils who have moved", d: "Arranging the files in a folder by date" },
    explanation: "Sort refers to arranging data such as names, numbers, records and files in a certain order. Copying, opening or deleting files does not put anything in order.",
  },
  "f3-3.1.3-i-q12": {
    prompt: "A list of 800 club members contains some names that were entered twice. Why is it good to sort the list before the duplicate data is removed?",
    options: { a: "The repeated names are easier to find", b: "Sorting deletes the repeated names", c: "Sorting reduces the number of club members", d: "The repeated names are changed into numbers" },
    explanation: "Once data is sorted, repeated data sits side by side. It is easier to find so that it can be removed or merged; sorting itself does not delete it.",
  },
  "f3-3.1.3-i-q13": {
    prompt: "In the bubble sort pseudocode (Rajah 3.10), what do `i` and `j` stand for?",
    options: { a: "`i`: position of an item; `j`: number of iterations", b: "`i`: number of iterations; `j`: position of an item", c: "`i`: number of items; `j`: temporary value", d: "`i`: value searched for; `j`: number of items" },
    explanation: "`i` stands for the number of iterations that happen in the loop, while `j` stands for the position of an item in list `L`. That is why `Lj` and the item after it are compared.",
  },
  "f3-3.1.3-i-q14": {
    prompt: "An ascending bubble sort has compared every pair of neighbouring items in the list, and **no swap** happened. What can be concluded?",
    options: { a: "The list is sorted and can be displayed", b: "The list is in descending order", c: "The largest item is still at the start of the list", d: "The variable temp was not declared first" },
    explanation: "If no more swaps happen, every item is already in the right order. The sorted list can be displayed.",
  },
  "f3-3.1.3-i-q15": {
    prompt: "The list `[9, 4, 7, 1]` is sorted in **ascending** order using bubble sort. Put the states of the list in order from start to finish, after each full pass.",
    explanation: "Each pass moves the largest remaining item to the right: 9 first, then 7, then 4. After three passes all the items are in ascending order.",
  },
  "f3-3.1.3-i-q16": {
    prompt: "The list `[2, 6, 4, 9, 5]` is sorted in **descending** order using bubble sort. Put the comparisons of the **first pass** in order.",
    steps: { s1: "2 < 6, swap: [6, 2, 4, 9, 5]", s2: "2 < 4, swap: [6, 4, 2, 9, 5]", s3: "2 < 9, swap: [6, 4, 9, 2, 5]", s4: "2 < 5, swap: [6, 4, 9, 5, 2]" },
    explanation: "For descending order, two items swap if the first is smaller than the second. Item 2 is smaller than each neighbour, so it moves all the way to the right.",
  },
  "f3-3.1.3-i-q17": {
    prompt: "Which repetition structure repeats a statement for a number of times that has been **fixed**?",
    explanation: "The `for` structure repeats a statement a fixed number of times. Bubble sort uses it because the number of iterations is known from the number of items.",
  },
  "f3-3.1.3-i-q18": {
    prompt: "Why is this sorting technique called **bubble** sort?",
    options: { a: "The list is split in two like a bubble", b: "Each item is kept in a separate bubble", c: "Equal items disappear like bursting bubbles", d: "Items move like bubbles that float up" },
    explanation: "Items swap places until they are in the right order, like light bubbles that float to the surface of water. The name bubble sort comes from this idea.",
  },
  "f3-3.1.3-i-q19": {
    prompt: "A bubble sort arranges `[5, 2, 4]` in **ascending** order. What is the list after the first round ends? Type three numbers, separated by commas.",
    explanation: "5 and 2 are compared and swapped: 2, 5, 4. Then 5 and 4 are swapped: 2, 4, 5.",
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
  "f3-3.1.3-ii-q11": {
    prompt: "In the bucket sort pseudocode (Rajah 3.13), what do `nB`, `j` and `i` stand for?",
    options: { a: "`nB`: position of a bucket; `j`: number of buckets; `i`: number of items", b: "`nB`: number of buckets; `j`: position of a bucket; `i`: position of an item", c: "`nB`: number of items; `j`: position of an item; `i`: position of a bucket", d: "`nB`: number of buckets; `j`: position of an item; `i`: position of a bucket" },
    explanation: "`nB` stands for the number of buckets needed, `j` for the position of a bucket and `i` for the position of an item in the list. So the loop `j < nB` visits buckets, not items.",
  },
  "f3-3.1.3-ii-q12": {
    prompt: "The items `[35, 12, 58, 27, 44, 9]` are put into three buckets: Bucket 1 (1 to 20), Bucket 2 (21 to 40) and Bucket 3 (41 to 60). Which items are in **Bucket 2** right after all the items are put in?",
    options: { a: "12 and 9", b: "35 and 27", c: "35, 27 and 44", d: "58 and 44" },
    explanation: "Each item goes into the bucket whose range covers its value. Only 35 and 27 lie between 21 and 40.",
  },
  "f3-3.1.3-ii-q13": {
    prompt: "The list of masses `[72, 15, 48, 33, 90, 26, 61]` is sorted in **ascending** order with bucket sort using three buckets. Put the steps in order.",
    steps: { s1: "Create three buckets and set the ranges 1 to 30, 31 to 60 and 61 to 90", s2: "Put the items in: [15, 26], [48, 33] and [72, 90, 61]", s3: "Sort each bucket: [15, 26], [33, 48] and [61, 72, 90]", s4: "Join the items from all the buckets into senaraiBaharu[ ]", s5: "Display [15, 26, 33, 48, 61, 72, 90]" },
    explanation: "Bucket sort prepares the buckets and ranges first, then puts the items in, sorts each bucket and finally joins all the buckets before the list is displayed.",
  },
  "f3-3.1.3-ii-q14": {
    prompt: "Using the formula nB = √n rounded up, how many buckets are needed for a list of **40 items**?",
    options: { a: "6", b: "20", c: "40", d: "7" },
    explanation: "√40 is about 6.32. Rounded up it is 7, so 7 buckets are needed.",
  },
  "f3-3.1.3-ii-q15": {
    prompt: "In the bucket sort pseudocode, where are the items joined after all the buckets are sorted, before the result is displayed?",
    explanation: "The items from each bucket are joined and put into `senaraiBaharu[ ]`. This is the list displayed, because it holds the sorted items.",
  },
  "f3-3.1.3-ii-q16": {
    prompt: "Just before the loop `for j < nB` starts, the buckets hold `Baldi[0] = [8, 3, 6]`, `Baldi[1] = [ ]` and `Baldi[2] = [25, 21]`. Which buckets will be **sorted** in that loop?",
    options: { a: "`Baldi[1]` only", b: "`Baldi[0]` only", c: "`Baldi[0]` and `Baldi[2]`", d: "`Baldi[0]`, `Baldi[1]` and `Baldi[2]`" },
    explanation: "Each bucket is checked to see if it is empty. Baldi[1] is empty, so it is skipped; the buckets that are not empty, Baldi[0] and Baldi[2], are sorted.",
  },
  "f3-3.1.3-ii-q17": {
    prompt: "The list `[14, 7, 11, 2]` is sorted in ascending order with two buckets: Bucket 1 (1 to 8) and Bucket 2 (9 to 16). If the **second sort** inside each bucket is not done, what list results after joining?",
    explanation: "The first sort only separates the items by range: [7, 2] and [14, 11]. Without the second sort inside the buckets, joining gives [7, 2, 14, 11], which is not fully in order.",
  },
  "f3-3.1.3-ii-q18": {
    prompt: "The first step of a bucket sort: put each number into the correct bucket.",
    buckets: { b1: "Bucket 1 (1 to 10)", b2: "Bucket 2 (11 to 20)", b3: "Bucket 3 (21 to 30)" },
    explanation: "Each number goes into the bucket whose range contains it. After that, each bucket is sorted and all the buckets are joined.",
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
    prompt: "This binary search pseudocode has one line that wrongly uses the assignment operator `=` instead of the comparison operator `==`. Click that line.",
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
    prompt: "What type of error is made when an algorithm repeats endlessly and displays the wrong variable?",
    options: { a: "Logic error", b: "Hardware error", c: "Database error", d: "Network error" },
    explanation: "The mistake in the loop flow (no `i = i + 1`) and displaying the wrong variable (`Papar n` instead of `Papar T`) come from the programmer's logic mistakes.",
  },
  "f3-3.1.4-i-q11": {
    prompt: "Why are logic errors considered the hardest to detect and fix compared with syntax errors (Uji Minda 3.11)?",
    options: { a: "No error message is displayed, so you have to trace the flow of values yourself", b: "The translator marks the logic error line in red", c: "The program stops straight away before it can display any output", d: "Logic errors only appear after the program is installed on another computer" },
    explanation: "A program with a logic error still runs without an error message, but its output is wrong. Without automatic hints, the programmer has to trace the flow of values using sample data through a step-by-step desk check.",
  },
  "f3-3.1.4-i-q12": {
    prompt: "The pseudocode and flowchart written by Faiz contain errors. What is the effect on the program developed from them?",
    options: { a: "The errors fix themselves while the program runs", b: "The program is still correct because pseudocode is only a sketch", c: "The list of data in the program turns into a flowchart", d: "The wanted output cannot be produced" },
    explanation: "A program is developed from the pseudocode and flowchart. If there are errors in them, the program cannot give the wanted output.",
  },
  "f3-3.1.4-i-q13": {
    prompt: "When must the finished pseudocode and flowchart be checked, and why?",
    options: { a: "After the program is tested, so that the wrong output can be displayed", b: "Before the algorithm is built, so that the list can be sorted in order", c: "Before the program is tested, so that errors can be found and fixed", d: "After the program is used, so that the pseudocode need not be fixed" },
    explanation: "Pseudocode and flowcharts must be checked before the program is tested. This way all errors can be found and fixed early.",
  },
  "f3-3.1.4-i-q14": {
    prompt: "This linear search should stop when an item equals the search value `T`, but it does not find `T = 17` even though 17 is in the list. Click the line with the error.",
    explanation: "Every item must be compared with the search value `T`. That line compares the item with `n`, the number of items, so the condition should be `Li == T`.",
  },
  "f3-3.1.4-i-q15": {
    prompt: "Melanie's program keeps checking only the first item when that item is not the search value. Click the line that causes this problem.",
    explanation: "The `Jika tidak` line only repeats the check without changing `i`, so the first item is checked again every time. The line should calculate `i = i + 1` so that the next item is checked.",
  },
  "f3-3.1.4-i-q16": {
    prompt: "When the value `T` is not in the list, the message \"Item tiada dalam senarai\" is never displayed. Click the line with the error.",
    explanation: "After all the items are checked, `i` equals `n`. So the condition for that message should be `i >= n`, not `i < n`.",
  },
  "f3-3.1.4-i-q17": {
    prompt: "This segment is inside the binary search loop. The middle position `m` it works out is always wrong. Click the line with the error.",
    explanation: "The middle index is found with the formula `m = (i + j)/2`. Taking `j` away from `i` does not give the position in the middle of the list.",
  },
  "f3-3.1.4-i-q18": {
    prompt: "This linear search pseudocode was written to find and display the value 8. Which of these is **NOT** an error in this pseudocode?",
    options: { a: "The search value `T` is not entered", b: "List `L` is not sorted yet", c: "The variable `n` is what is displayed", d: "The value of `i` is not increased by 1" },
    explanation: "The three errors are that the search value `T` is not entered, `n` is displayed instead of `T`, and `i` is not increased by 1. Linear search does not need a sorted list, so the order of the list is not an error.",
  },
  "f3-3.1.4-i-q19": {
    prompt: "The list `L` has 10 sorted items, but this binary search ends at once without checking any item. Click the line that has an error.",
    lines: { "0": "Enter b", "1": "Set i = 0, j = n - 1", "3": "    Calculate m = (i + j) // 2", "4": "    If b == Lm: Display m and Exit loop", "5": "    If b < Lm: Calculate j = m - 1", "6": "    If b > Lm: Calculate i = m + 1" },
    explanation: "At the start `i = 0` and `j = 9`, so the condition `i > j` is False and the loop is never entered. The correct condition is `while i <= j`.",
  },
  "f3-3.1.4-i-q20": {
    prompt: "This linear search pseudocode has an error: one number in the list is never checked. Type that number.",
    explanation: "The indexes checked are 0, 1 and 2, so `L[3]`, which is 2, is missed. The correct condition is `i < 4`.",
  },
  "f3-3.1.4-ii-q01": {
    prompt: "Referring to Example 3.12 in the textbook: Soon Huat wants to sort `[11, 5, 77, 8, 44, 7]` in **ascending order**, but the output obtained is `77, 44, 11, 8, 7, 5` (descending). Click the line that has the error.",
    lines: { "0": "Set i = 0, temp = 0", "2": "    Set j = 0", "4": "        If L[j] < L[j+1]", "6": "        Calculate j = j + 1", "7": "    Calculate i = i + 1" },
    explanation: "The condition `Jika L[j] < L[j+1]` swaps the pair when the left item is smaller, so the list is arranged in descending order (`77, 44, 11, 8, 7, 5`). For ascending order, the correct condition is `Jika L[j] > L[j+1]` (Figure 3.23 in the textbook).",
  },
  "f3-3.1.4-ii-q02": {
    prompt: "Nurul sorts 30 coins using **bucket sort** with the flowchart below. The flowchart runs to the end, but the coins displayed are still in the original order. Choose the step that causes this problem.",
    lines: { "0": "Set j = 0", "2": "Baldi[j] empty ?", "3": "Sort items", "5": "Combine the items into senaraiBaharu[]", "6": "Display senarai[]" },
    explanation: "The sorted items are combined into `senaraiBaharu[]`, but the output step displays the original unsorted `senarai[]`. The step should be `Papar senaraiBaharu[]`.",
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
  "f3-3.1.4-ii-q12": {
    prompt: "Madam Rita wants to sort the prices `[12, 30, 8, 25]` in **descending** order, but the output obtained is `8, 12, 25, 30`. Click the line with the error.",
    explanation: "The output obtained is ascending, which differs from the wanted output. For descending order, items swap if the first is smaller, so the condition should be `L[j] < L[j+1]`.",
  },
  "f3-3.1.4-ii-q13": {
    prompt: "The first pass of this bubble sort runs correctly, but the outer loop never ends and the list is not displayed. Click the line with the error.",
    explanation: "The outer loop depends on `i`. The line after the inner loop increases `j` instead of `i`, so `i` stays 0 and the condition `i < n - 1` is always true.",
  },
  "f3-3.1.4-ii-q14": {
    prompt: "After the swap, both items have the same value, the original value of `L[j+1]`. Click the line with the error.",
    explanation: "`temp` should hold the value of `L[j]` before `L[j]` is given a new value. Here `temp` holds `L[j+1]`, so the original value of `L[j]` is lost.",
  },
  "f3-3.1.4-ii-q15": {
    prompt: "This bucket sort pseudocode sorts 15 names using 4 buckets (`n = 15`, `nB = 4`). Only 4 names are put into the buckets. Click the line with the error.",
    explanation: "The first loop puts every item into a bucket, so it must repeat while `i < n`. Using `nB` makes the loop stop after 4 items.",
  },
  "f3-3.1.4-ii-q16": {
    prompt: "After this bucket sort is run, only the items from the **first** bucket are still not in order. Click the line with the error.",
    explanation: "The position of the first bucket is 0. When `j` starts at 1, `Baldi[0]` is never checked or sorted, so the line should be `Setkan j = 0`.",
  },
  "f3-3.1.4-ii-q17": {
    prompt: "Nurul's bucket sort flowchart joins the items into `senaraiBaharu[ ]`, then goes straight to TAMAT. When it is tested, no list is displayed. What is the right correction?",
    options: { a: "Add the step Setkan `j = 0` just before the TAMAT symbol", b: "Remove the step Isih item so that the flowchart is shorter", c: "Change the condition `j < nB` to `j < n` in the second loop", d: "Add the step Papar `senaraiBaharu[ ]` before TAMAT" },
    explanation: "After the items are joined, the sorted list must be displayed before the program ends. This output step is missing from Nurul's flowchart.",
  },
  "f3-3.1.4-ii-q18": {
    prompt: "A bubble sort pseudocode swaps two neighbouring items when `L[j] < L[j+1]`. What is the output for the list `[14, 3, 20, 8]`?",
    explanation: "The condition `L[j] < L[j+1]` moves the smaller item to the right, so the list ends up in descending order. For ascending order the condition must be `L[j] > L[j+1]`.",
  },
  "f3-3.1.4-ii-q19": {
    prompt: "Match each bubble sort problem with its cause.",
    pairs: { p1: { left: "The list is in descending order, but it should be ascending", right: "The comparison sign is reversed" }, p2: { left: "One value is lost after a swap", right: "The value is not stored in `temp` first" }, p3: { left: "The loop never stops", right: "The loop counter is not increased" } },
    explanation: "Look at the wrong output first, then find the step that causes it.",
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
  "f3-3.1.5-q17": {
    prompt: "Match each algorithm with the list it suits.",
    pairs: { p1: { right: "Finds an item in a list that is sorted or not sorted" }, p2: { right: "Finds an item, but only in a list that is already sorted" }, p3: { right: "Arranges a list that is not sorted yet" } },
    explanation: "Linear search checks items one by one, so the order does not matter. Binary search leaves out half of the list, so the list must be sorted. Bubble sort produces the sorted list.",
  },
  "f3-3.1.5-q11": {
    prompt: "What is done in the **pattern recognition** technique?",
    options: { a: "Identifying the features, structure, input and output of a problem", b: "Changing complete pseudocode into a tested program", c: "Deleting repeated data found in a list", d: "Finding errors in pseudocode with the desk checking technique" },
    explanation: "Pattern recognition is a technique to identify the features, structure, and the form of input and output in a problem. The pattern is then compared with similar problems.",
  },
  "f3-3.1.5-q12": {
    prompt: "A programmer identifies and understands the pattern of the problem to be solved. How does this understanding help?",
    options: { a: "The program can be developed without an algorithm", b: "All problems will have the same output", c: "It is easy to build an efficient algorithm", d: "The pseudocode built is sure to be free of errors" },
    explanation: "When the pattern of a problem is understood, it is easier for the programmer to build an efficient and effective algorithm. The algorithm must still be built and checked.",
  },
  "f3-3.1.5-q13": {
    prompt: "Each line of pseudocode below is the typical pattern of one technique. Match the line to its technique.",
    cards: { c1: "If Li == T", c2: "Calculate j = m - 1", c3: "Calculate i = m + 1", c5: "If Lj > Lj + 1", c6: "If Baldi[j] is empty", c7: "Display senaraiBaharu[ ]" },
    explanation: "Linear search compares `Li` with `T` one by one, binary search changes `j` or `i` based on `m`, bubble sort swaps `Lj` with its neighbour, and bucket sort works with buckets.",
  },
  "f3-3.1.5-q14": {
    prompt: "An algorithm takes the input `[9, 4, 6]` and displays the output `[4, 6, 9]`. Based on the pattern of its input and output, which algorithm is it?",
    options: { a: "Search, because both use a list", b: "Sort, because all the items are put in order", c: "Search, because item 4 is found at the start of the list", d: "Sort, because a search value has been entered" },
    explanation: "The output is all the original items in ascending order, and no search value is entered. This is the pattern of a sort algorithm.",
  },
  "f3-3.1.5-q15": {
    prompt: "Hana has built an algorithm to find a member number in a list. Now she needs to find a book code in another list, a problem with the same pattern. What is the most suitable action?",
    options: { a: "Build a sort algorithm because the data is book codes", b: "Write a new algorithm without looking at the old one", c: "Reuse that search algorithm", d: "Change the list of book codes into a flowchart" },
    explanation: "When two problems have the same pattern, an existing solution can be reused or used as the base for a better algorithm.",
  },
  "f3-3.1.5-q16": {
    prompt: "Recognise the pattern of each problem. Is its solution like **search** or like **sort**?",
    buckets: { search: "Search pattern", sort: "Sort pattern" },
    cards: { c1: "Deciding whether Aina was present based on the attendance list", c2: "Preparing a price list from cheap to expensive", c3: "Getting Siva's phone number from the member list", c4: "Listing participants from youngest to oldest", c5: "Checking whether item code 305 is in stock", c6: "Displaying the class marks from highest to lowest" },
    explanation: "A problem that needs one certain item from a list has the search pattern. A problem that needs all items listed in order has the sort pattern.",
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
    prompt: "Is it more efficient if the fishermen sort all the fish caught by type first, BEFORE searching for the good quality fish and releasing the others back into the sea?",
    options: { a: "No, less efficient because fish that will be released are also sorted", b: "Yes, more efficient because fish that have been sorted are easier to search", c: "Impossible to do because fish cannot be searched before they are sorted", d: "Must be done because linear search needs a sorted list" },
    explanation: "Although it can be done, sorting first is inefficient because it involves the work of arranging worthless items that will be thrown away; filtering (search) first reduces the number of items that need to be sorted.",
  },
  "f3-3.1.6-q07": {
    prompt: "The list `[16, 5, 27, 9, 13, 1, 6]` must be sorted first before the number `13` is searched for. Which combination of techniques is correct and needs the fewest checks during the search?",
    options: { a: "Bubble sort followed by binary search", b: "Binary search first followed by bucket sort", c: "Bucket sort followed by linear search", d: "Binary search directly on `[16, 5, 27, 9, 13, 1, 6]` without sorting" },
    explanation: "After sorting, the list is `[1, 5, 6, 9, 13, 16, 27]`. Binary search checks 9, 16 and 13, which is 3 checks. Linear search checks 1, 5, 6, 9 and 13, which is 5 checks. Binary search cannot be run on an unsorted list.",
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
  "f3-3.1.6-q11": {
    prompt: "A librarian wants a list of books **not yet returned**, arranged from the earliest loan date. The loan records are not in order. Put the suitable combined search and sort algorithm in order.",
    steps: { s1: "Get the records of all book loans", s2: "Check the records one by one with linear search to find books not yet returned", s3: "Store the records found in a new list", s4: "Sort that new list by loan date with bubble sort", s5: "Display the sorted list" },
    explanation: "The records are not in order, so linear search is used to pick the loans concerned. Only the chosen records are sorted, and then the list is displayed.",
  },
  "f3-3.1.6-q12": {
    prompt: "The random list `[34, 7, 19, 50, 28, 41, 12]` must be sorted first, then the number **12** is searched for with binary search. Put the steps that happen in order.",
    steps: { s1: "Sort the list into [7, 12, 19, 28, 34, 41, 50]", s2: "Compare 12 with the middle item 28", s3: "Ignore 28 and all the items to its right", s4: "Compare 12 with the new middle item, 12", s5: "Display the message that the item is in the list" },
    explanation: "Binary search needs an ascending list, so the sort is done first. The first middle item is 28; 12 is smaller, so the search goes on in [7, 12, 19], whose middle item is 12.",
  },
  "f3-3.1.6-q13": {
    prompt: "Kamal uses binary search straight away to look for 5 in the list `[40, 5, 22, 13, 31]`. The number 5 is not found even though it is in the list. What is the right correction?",
    options: { a: "Sort the list in ascending order before the binary search", b: "Sort the list in ascending order after the binary search ends", c: "Sort the list in descending order before the binary search", d: "Repeat the same binary search twice" },
    explanation: "Kamal's list is still random. Binary search only suits a list already sorted in ascending order, so the sort must be done before the search.",
  },
  "f3-3.1.6-q14": {
    prompt: "A clinic sorts 2,000 patient records by identity card number, then uses search each time a patient comes. What is the benefit of combining these two techniques?",
    options: { a: "Records typed wrongly will correct themselves", b: "Patient records need not be kept in a list", c: "The clinic does not need an algorithm to find records", d: "Getting a record is faster and easier" },
    explanation: "Combining search and sort makes solving the problem faster and easier. The records must still be kept and the algorithm is still needed.",
  },
  "f3-3.1.6-q15": {
    prompt: "3,000 random serial numbers must be sorted once, then searched many times. Which combination of techniques best suits a list with many items?",
    options: { a: "Binary search, then bucket sort", b: "Bubble sort, then linear search", c: "Bucket sort, then binary search", d: "Linear search, then bubble sort" },
    explanation: "Bucket sort and binary search suit lists with many items. The sort must be done first because binary search needs an ascending list.",
  },
  "f3-3.1.6-q16": {
    prompt: "A fishing net holds 50 fish and 18 of them are of good quality. The algorithm is: find the quality fish, release the others into the sea, then sort the fish by type. How many fish must be **sorted**?",
    options: { a: "50", b: "32", c: "68", d: "18" },
    explanation: "The search is done first, followed by the sort. The fish that are not of good quality have been released, so only the 18 quality fish are sorted.",
  },
  "f3-3.1.6-q17": {
    prompt: "Sort each problem by the suitable order of work.",
    buckets: { b1: "Sort first, then search", b2: "Search first, then sort" },
    cards: { c1: "Arrange 3000 records by number so that records are easy to find again and again", c2: "Use binary search on a list that is not in order yet", c3: "Find all the students who passed, then arrange only their names", c4: "Pick the big fish, then arrange those fish by weight" },
    explanation: "Binary search needs a sorted list, so sort first. If only some items are needed, find them first so that fewer items need sorting.",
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
  "f3-3.1.7-q11": {
    prompt: "In the DDC system, 513.2 Operasi (Operations) is under 513 Aritmetik (Arithmetic), 513 is under 510 Matematik (Mathematics), and 510 is under 500 Sains Tulen (Pure Sciences). What form does a classification system like this take?",
    options: { a: "Hierarchy", b: "Random", c: "Two-way choice", d: "Side by side" },
    explanation: "DDC is a classification system in the form of a hierarchy. Each main class is broken down into more specific sections below it.",
  },
  "f3-3.1.7-q12": {
    prompt: "Adila sorts the clinic's patient files by year of birth with bucket sort. Why was this technique chosen for the first step?",
    options: { a: "All the patient files are already in alphabetical order", b: "The patients are of many different ages", c: "Only one patient file has to be found by Adila", d: "The patient names need not be put in order in each box" },
    explanation: "Bucket sort was chosen because the patients are of many different ages. The files can be put into several boxes by year, and the names in each box are sorted afterwards.",
  },
  "f3-3.1.7-q13": {
    prompt: "A hotel has 4 floors. The rooms on Floor 2 are numbered 201 to 250 in ascending order. Put in order the combination of **two search techniques** to find room 245.",
    steps: { s1: "Check the floor signs one by one until Floor 2 is found", s2: "Look at the number of the room in the middle of the row on Floor 2", s3: "Ignore the middle room and those before it because 245 is larger", s4: "Repeat with the rooms that are left until room 245 is found" },
    explanation: "There are few floors, so linear search suits. The room numbers are many and in ascending order, so binary search is used, starting in the middle.",
  },
  "f3-3.1.7-q14": {
    prompt: "A courier company wants to arrange 300 parcels by state, and by ascending weight within each state. Put the suitable combination of **two sort techniques** in order.",
    steps: { s1: "Prepare one space for each state", s2: "Check the state written on each parcel", s3: "Put the parcels into the space of the matching state (bucket sort)", s4: "Sort the parcels in each space by ascending weight (bubble sort)" },
    explanation: "Bucket sort separates the parcels by state first. Then bubble sort arranges the parcels by weight inside each space.",
  },
  "f3-3.1.7-q15": {
    prompt: "A stadium has 5 entrances labelled with letters that are not in order. Inside there are 4,000 seats numbered in ascending order. Which combination of search techniques is most suitable for finding Pintu C (Gate C) and seat 2750?",
    options: { a: "Linear search for the gate, binary search for the seat", b: "Binary search for the gate, linear search for the seat", c: "Bucket sort for the gate, bubble sort for the seat", d: "Binary search for the gate, binary search for the seat" },
    explanation: "Linear search suits a list with few items that is not in order. Binary search suits a list with many items that is already in ascending order.",
  },
  "f3-3.1.7-q16": {
    prompt: "The shelf labelled 500 Sains Tulen (Pure Sciences) has ten sections arranged by number: 500, 510, 520, 530 and so on up to 590. Why does Naresh use **linear search** to find section 510 Matematik (Mathematics)?",
    options: { a: "The section is in the middle of the arrangement", b: "The labels on the shelf must be sorted first", c: "The section is near the start of the arrangement", d: "The section has over 900 labels" },
    explanation: "Section 510 is near the start of the arrangement. If the search starts from the beginning, the section is found quickly, so linear search is enough.",
  },
  "f3-3.1.7-q17": {
    prompt: "Puan Lina wants to arrange 200 member cards by **birth month**, and by **name A–Z** within each month. She uses bucket sort followed by bubble sort. What is the role of each technique?",
    options: { a: "Bucket sort arranges names, bubble sort separates months", b: "Bucket sort separates months, bubble sort arranges names", c: "Both arrange names without regard to the month", d: "Bucket sort searches for cards, bubble sort counts the cards" },
    explanation: "Bucket sort separates the cards into 12 buckets, one for each month. Bubble sort then arranges the names inside each bucket.",
  },
  "f3-3.1.7-q18": {
    prompt: "Match each problem with the suitable combination of techniques.",
    pairs: { p1: { left: "The numbered shelves are in order, but the books on a shelf are not", right: "Binary search, then linear search" }, p2: { left: "The halls are not in order, but the numbered chairs inside are", right: "Linear search, then binary search" }, p3: { left: "Cards are grouped by month, then the names in each month are arranged", right: "Bucket sort, then bubble sort" } },
    explanation: "Use binary search when items are in order and linear search when they are not. Bucket sort groups items, bubble sort arranges the items in each group.",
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
  "f3-4.1-b19": {
    prompt: "Door 3: Sort each layout: is it for a **form** or for a **grouped report**?",
    buckets: { b1: "Form (Form Wizard)", b2: "Grouped report (Report Wizard)" },
    explanation: "The Form Wizard offers Columnar, Tabular, Datasheet and Justified. When report data is grouped, the Report Wizard offers Stepped, Block and Outline.",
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
  "f3-4.1-b12": {
    prompt: "Door 12: Match each term with its meaning.",
    pairs: { p1: { left: "Syntax", right: "Rules on how to write commands" }, p2: { left: "Query", right: "A request to get the data that is stored" }, p3: { right: "A diagram that shows entities and their relationships" }, p4: { right: "Software for building and managing databases" } },
    explanation: "Syntax is the rules of the language, a query asks the database, an ERD is the entity relationship diagram, and a DBMS is the software.",
  },
  "f3-4.1-b13": {
    prompt: "Door 13: Sort these features into **Primary Key** or **Foreign Key**.",
    buckets: { p: "Primary Key", a: "Foreign Key" },
    cards: { c1: "Identifies each record in its own table", c2: "Its value cannot repeat or be empty", c3: "Only one in a table", c4: "Can accept several empty (null) values", c5: "Is the primary key of another table", c6: "Can be more than one in a table" },
    explanation: "A primary key identifies records, so its value must be unique and not empty. A foreign key only refers to another table's primary key, so its rules are looser.",
  },
  "f3-4.1-b14": {
    prompt: "Door 14: How many records are chosen by `WHERE Kategori = \"MINUMAN\" AND Harga < 3`?",
    accept: ["2", "2 records", "two"],
    explanation: "Both criteria must be true: M2 (2.50) and M5 (1.80) are drinks that cost less than 3. M1 is a drink, but 3.00 is not less than 3.",
  },
  "f3-4.1-b15": {
    prompt: "Door 15: Pak Din's bicycle shop wants to build a rental database. Put the building steps in order.",
    steps: { s1: "Decide the purpose: record bicycle rentals quickly", s2: "Decide the entities: `BASIKAL` and `SEWAAN`", s3: "Decide the attributes of each entity", s4: "Decide the keys, relationships and cardinality", s5: "Produce the database by building tables, forms, queries and reports" },
    explanation: "The purpose comes first, then the entities, their attributes and the relationships. Only after this planning is the database produced.",
  },
  "f3-4.1-b16": {
    prompt: "Door 16: The manager wants the **most expensive stationery in the top row**, but this query shows the cheapest first. Click the line that must be fixed.",
    explanation: "`ASC` sorts in ascending order, so low prices come first. Change it to `DESC` to show the highest price at the top.",
  },
  "f3-4.1-b17": {
    prompt: "Door 17: Choose ALL the correct statements about **forms** in Microsoft Access.",
    options: { a: "A form can be built from two related tables", b: "A form's name must be the same as its table's name", c: "The Columnar layout shows records one at a time", d: "Data can only be entered through a form, not a table", e: "A form works as a user interface" },
    explanation: "A form is an interface for entering and changing data. Its name can differ from the table's name, and data can still be typed straight into the table.",
  },
  "f3-4.1-b18": {
    prompt: "Door 18: The **Cascade Update Related Fields** box is ticked for the relationship of `AHLI` with `PINJAMAN`. In the table `AHLI`, the `ID_Ahli` value `A05` is changed to `A50`. What happens in `PINJAMAN`?",
    options: { a: "Every `A05` record is deleted from the table", b: "The value `A05` stays because the table is separate", c: "Every `A05` also changes to `A50`", d: "The value `A05` becomes empty until it is typed again" },
    explanation: "Cascade Update changes the foreign key automatically when the primary key changes. Deleting records is the job of Cascade Delete Related Records.",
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
  "f3-4.1.1-q17": {
    prompt: "Choose ALL the situations that use a **database system**.",
    options: { a: "A calculator works out 25 × 4 without saving the answer", b: "A library records the books borrowed by each member", c: "A digital clock shows the current time", d: "A school stores and searches all students' marks in SAPS", e: "A supermarket records the stock of every item in an inventory system" },
    explanation: "A database system stores many related records so that they are easy to search and update. A calculator and a clock do not store records.",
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
  "f3-4.1.1-q11": {
    prompt: "Puan Salmah keeps pupils' information on paper files in a cabinet. She then moves everything into computer files. What changes about **data access**?",
    options: { a: "Access that was quick takes longer", b: "Access that took long becomes quick", c: "Access does not change because the data is the same", d: "Access needs a large storage space" },
    explanation: "In a manual file system, getting to the data takes a long time. In an electronic file system, access takes a short time.",
  },
  "f3-4.1.1-q12": {
    prompt: "What are the **two ways** of managing data in an organisation?",
    options: { a: "Database administrator and database analyst", b: "SQL and English", c: "Collecting data and making reports", d: "File system and database system" },
    explanation: "An organisation manages data with a file system (manual or electronic) or with a database system.",
  },
  "f3-4.1.1-q13": {
    prompt: "Sort these statements about database systems into **function**, **advantage** or **example**.",
    buckets: { f: "Function", k: "Advantage", e: "Example" },
    cards: { c1: "Build an efficient data processing system", c2: "Integrate collections of data", c3: "Avoid repeated data", c4: "Protect data integrity", c5: "Keep data secure", c6: "Goods inventory system in a supermarket", c7: "School Examination Analysis System (SAPS)" },
    explanation: "A function is the job of the system (processing and integrating data). An advantage is the benefit gained. An example is a real system that uses one.",
  },
  "f3-4.1.1-q14": {
    prompt: "A database **integrates** the collections of data inside it. What is the purpose?",
    options: { a: "To ease data storage, processing, access and security", b: "To make more copies of the same data so each department has its own files", c: "To limit data sharing so that only one party can use it", d: "To move computer data into paper files in a cabinet" },
    explanation: "Integrated data is easier to store, process, access and keep secure. That is why a database is more than electronic files.",
  },
  "f3-4.1.1-q15": {
    prompt: "Sort these statements about **SQL** into **True** or **False**.",
    buckets: { b: "True", p: "False" },
    cards: { c1: "Short and easy to read", c2: "Has a limited set of commands", c3: "A high-level programming language", c4: "Can be used to store data", c5: "Its keywords must be written in capital letters", c6: "Has no particular syntax at all", c7: "Software for building tables, like Microsoft Access" },
    explanation: "SQL is a fourth-generation high-level language that is short, easy to read and has a limited set of commands. It has its own syntax but is not case-sensitive.",
  },
  "f3-4.1.1-q16": {
    prompt: "Which database was used in the **Apollo moon landing project**?",
    options: { b: "School Examination Analysis System (SAPS)", d: "Goods inventory system" },
    explanation: "IMS was introduced in 1968 and used in the Apollo landing project. SABRE was used for American Airlines flight booking data.",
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
  "f3-4.1.2-q17": {
    prompt: "Study the relational table `MURID` below. Match each part with its term.",
    pairs: { p1: { left: "The `MURID` table", right: "Entity" }, p2: { left: "The `Kelas` column", right: "Attribute" }, p3: { left: "The row `M02, Devi, 3 Bestari`", right: "One record" } },
    explanation: "A table represents an entity, a column represents an attribute and each row is one record.",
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
  "f3-4.1.2-q11": {
    prompt: "Dr. Lim wants to build a database for his clinic. The entities `PESAKIT`, `DOKTOR` and `UBAT` exist in the clinic. What is the clinic, the place the database is built for, called?",
    options: { a: "Attribute", b: "Cardinality", c: "Environment", d: "Record" },
    explanation: "Entities exist in an environment, which is the place where the database is or where we want to build the database.",
  },
  "f3-4.1.2-q12": {
    prompt: "A badminton club records information about its members, coaches and the courts that are booked. Sort these items into **Entity** or **Attribute**.",
    buckets: { e: "Entity", a: "Attribute" },
    explanation: "Members, coaches and courts are people or places whose data is kept, so they are entities. Phone number, experience, rental rate and date of birth only describe those entities.",
  },
  "f3-4.1.2-q13": {
    prompt: "Which one suits being an **entity** in a public library's database, and why?",
    options: { a: "`AHLI`, because data about each member can be collected and stored", b: "`Nama_Ahli`, because every library member surely has a name", c: "`Tarikh_Pinjam`, because the date changes each time a book is borrowed", d: "`Harga_Buku`, because its value is written as a number" },
    explanation: "An entity is a group of people, places or things whose data can be collected and stored. Name, date and price are attributes because they only describe an entity.",
  },
  "f3-4.1.2-q14": {
    prompt: "The table `KERETA` has 5 columns and 12 rows of records. How many attributes and records are in the table?",
    options: { a: "12 attributes and 5 records", b: "60 attributes and 12 records", c: "5 attributes and 60 records", d: "5 attributes and 12 records" },
    explanation: "Each column (field) represents one attribute and each row is one record. So 5 columns = 5 attributes and 12 rows = 12 records.",
  },
  "f3-4.1.2-q15": {
    prompt: "In an ERD, the rectangle `KERETA` is joined to three ovals: `No_Plat`, `Jenama` and `Warna`. What does the sketch mean?",
    options: { a: "The attribute `KERETA` has three entities", b: "The entity `KERETA` has three attributes", c: "The table `KERETA` has only three records", d: "The entity `KERETA` is related to three other entities" },
    explanation: "In an ERD, an entity is drawn as a rectangle and an attribute as an oval. Three ovals mean three attributes of `KERETA`.",
  },
  "f3-4.1.2-q16": {
    prompt: "Based on the table `HAIWAN` below, sort the items into **Entity**, **Attribute** or **Record**.",
    buckets: { e: "Entity", a: "Attribute", r: "Record" },
    explanation: "The whole table stands for one entity. The column names are attributes. One full row, such as `H02, Kucing, 3`, is one record.",
  },
  "f3-4.1.3-q01": {
    prompt: "Select ALL the TRUE statements about the **Primary Key** according to Figure 4.11 and page 123 of the textbook.",
    options: { a: "It has a unique value to identify each record in the table", b: "It cannot contain repeated or identical data", c: "It cannot be left empty (null)", d: "There can be three separate primary keys in the same table" },
    explanation: "A primary key must be unique, must not be repeated, cannot be empty (`null`), and there is only one primary key in a table.",
  },
  "f3-4.1.3-q21": {
    prompt: "Choose ALL the reasons a **primary key** is important in a table.",
    options: { a: "It lets the key be left empty", b: "It lets two records share the same key value", c: "It keeps the integrity of the data", d: "It gives every record a unique value", e: "It prevents the same record from being stored twice" },
    explanation: "A primary key must be unique and cannot be empty. So every record can be identified and records are not repeated.",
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
  "f3-4.1.3-q22": {
    prompt: "The tables below record the books borrowed by students. Match each attribute with its description.",
    pairs: { p1: { left: "`ID_Murid` in `MURID`", right: "Primary key: its value cannot repeat" }, p2: { left: "`ID_Murid` in `BUKU`", right: "Foreign key: its value can repeat" }, p3: { left: "`Judul` in `BUKU`", right: "Ordinary attribute: not a key" } },
    explanation: "In `BUKU`, `M01` appears twice because Adam borrowed two books. This is allowed because `ID_Murid` there is a foreign key that refers to the `MURID` table.",
  },
  "f3-4.1.3-q13": {
    prompt: "Farah builds the entity `UBAT` with the attributes `Nama_Ubat`, `Harga` and `Tarikh_Luput` without setting any key. What **must** be corrected?",
    options: { a: "The entity must have a foreign key", b: "The attribute `Harga` must become another entity", c: "The attribute `Tarikh_Luput` must be left empty", d: "The entity must have a primary key" },
    explanation: "Every entity needs a primary key to identify each of its records. A foreign key is needed only to link related entities.",
  },
  "f3-4.1.3-q14": {
    prompt: "Where is the **foreign** key usually placed in a table?",
    options: { a: "In the first field on the left of the table", b: "In the second field, after the primary key", c: "In the last field on the right of the table", d: "In the first record at the top of the table" },
    explanation: "Usually the primary key is in the first field on the left and the foreign key is in the second field after it.",
  },
  "f3-4.1.3-q15": {
    prompt: "Two entities are related through `Kod_Kelab`:\n- `KELAB (Kod_Kelab, Nama_Kelab, Hari_Perjumpaan)`\n- `PESERTA (No_Peserta, Kod_Kelab, Nama, Tingkatan)`\nChoose ALL the correct statements.",
    options: { a: "`Kod_Kelab` is the primary key of `KELAB`", b: "`Nama` is the primary key of `PESERTA`", c: "`No_Peserta` is the primary key of `PESERTA`", d: "`Kod_Kelab` is a foreign key in `PESERTA`", e: "`No_Peserta` is a foreign key in `KELAB`" },
    explanation: "`Kod_Kelab` is unique in `KELAB`, so it is the primary key there. When `Kod_Kelab` appears in `PESERTA`, it becomes a foreign key that links the two entities.",
  },
  "f3-4.1.3-q16": {
    prompt: "Check the data in the table `BARANG` below. Which field suits the **primary key** best?",
    explanation: "Only `No_Siri` has a different value for every record. `Nama`, `Jenama` and `Rak` have repeated values, so they cannot identify a single record.",
  },
  "f3-4.1.3-q17": {
    prompt: "In the table `PEMAIN (No_Jersi, Nama)`, `No_Jersi` is the primary key and the table already has jersey numbers 7, 9 and 10. Choose ALL the new records that **cannot** be entered.",
    options: { c: "`(empty), Lina`" },
    explanation: "Numbers 9 and 7 are already used, so the values repeat. Lina's record has no jersey number, but a primary key cannot be empty (null).",
  },
  "f3-4.1.3-q18": {
    prompt: "`ID_Tetamu` is the primary key of the table `TETAMU` and `No_Bilik` is the primary key of the table `BILIK`. How many **foreign** keys are in the table `TEMPAHAN (No_Tempahan, ID_Tetamu, No_Bilik, Tarikh)`?",
    options: { a: "Two, namely `ID_Tetamu` and `No_Bilik`", b: "One, namely `No_Tempahan` only", c: "One, because a table can only have one foreign key", d: "None, because a foreign key must be unique" },
    explanation: "A foreign key is the primary key of another table. `ID_Tetamu` and `No_Bilik` both fit, and a table can have more than one foreign key.",
  },
  "f3-4.1.3-q19": {
    prompt: "The table `PESANAN` does not store `ID_Pelanggan`, the primary key of the table `PELANGGAN`. What is the effect?",
    options: { a: "The records of the two tables cannot be linked", b: "The table `PELANGGAN` cannot store new records", c: "The table `PESANAN` cannot have a primary key", d: "The table `PELANGGAN` loses all of its primary keys" },
    explanation: "A foreign key links records of related tables. Without `ID_Pelanggan` in `PESANAN`, we cannot tell which customer an order belongs to.",
  },
  "f3-4.1.3-q20": {
    prompt: "Compare the primary key with the foreign key. Choose ALL the correct statements.",
    options: { a: "A foreign key can accept empty (null) values", b: "A primary key can accept several empty (null) values", c: "A table can have more than one foreign key", d: "Primary key values can repeat in the same table" },
    explanation: "A primary key must be unique and cannot be empty. A foreign key can be empty, and a table can have more than one of them.",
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
  "f3-4.1.4-q11": {
    prompt: "A diagram of how entities are related is known as an **ERD**. What is the full name of ERD?",
    explanation: "ERD is Entity Relationship Diagram. It shows the entities, the attributes and the relationships between entities in a database.",
  },
  "f3-4.1.4-q12": {
    prompt: "Study the data in the two tables below. Each coach trains one team. What is the cardinality between `JURULATIH` and `PASUKAN`, and what is the evidence?",
    options: { a: "1:1, because each table has three records and two fields", b: "1:1, because each record matches only one record", c: "1:M, because `Kod_Pasukan` is written in both tables", d: "1:M, because there are three coaches for three teams" },
    explanation: "In a 1:1 relationship, each record in one table relates to only one record in the other table, and the other way round. Having the same number of records or fields is not the evidence.",
  },
  "f3-4.1.4-q13": {
    prompt: "Sort these record matches between tables into **1:1** or **1:M**.",
    cards: { c1: "One `PENGETUA` record matches only one `SEKOLAH` record", c2: "One `KETUA_KELAS` record matches only one `KELAS` record", c3: "One `KELAS` record matches 30 `MURID` records", c4: "One `PENERBIT` record matches five `BUKU` records", c5: "One `PELANGGAN` record matches many `PESANAN` records" },
    explanation: "1:1 means one record relates to only one record. 1:M means one record can relate to one or more records in the other table.",
  },
  "f3-4.1.4-q14": {
    prompt: "One teacher can write many questions, but each question is written by only one teacher. Which ERD is correct? (`< >` stands for the diamond.)",
    explanation: "Put 1 beside `GURU` because each question has only one teacher, and M beside `SOALAN` because one teacher writes many questions. The diamond holds the verb, not 1 or M.",
  },
  "f3-4.1.4-q15": {
    prompt: "You are drawing an ERD for the entities `DOKTOR` and `PESAKIT`. Which word suits the inside of the **diamond** between them?",
    options: { b: "treats", c: "foreign key" },
    explanation: "The diamond stands for the relationship, and a relationship is named with a verb: a doctor **treats** patients. `ID_Pesakit` and `Nama_Doktor` are attributes, so they go in ovals.",
  },
  "f3-4.1.4-q16": {
    prompt: "The table `LAGU` below stores `ID_Penyanyi` as a foreign key. Each song has one singer. What is the cardinality of `PENYANYI` to `LAGU`?",
    options: { a: "1:1, because each `ID_Lagu` appears only once", b: "1:1, because each song has only one title", c: "M:N, because the table has more than one column", d: "1:M, because `S01` appears in several `LAGU` records" },
    explanation: "One singer (`S01`) relates to three song records, while each song has only one singer. So the relationship is one to many (1:M).",
  },
  "f3-4.1.4-q17": {
    prompt: "Match each situation with its cardinality.",
    pairs: { p1: { left: "A school has one principal, and a principal leads one school" }, p2: { left: "A class has many students, and each student is in one class" }, p3: { left: "A student joins many clubs, and each club has many students" } },
    explanation: "Check from both directions. If both directions are \"many\", the relationship is M:N.",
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
  "f3-4.1.5-q11": {
    prompt: "DBMS software such as Microsoft Access comes with various software tools. What are these tools for?",
    options: { a: "To build, manage and maintain databases", b: "To replace data with a new programming language", c: "To turn all relational tables into paper files", d: "To calculate a company's profit and loss percentage" },
    explanation: "A DBMS is database management system software. Its tools make it easier to build, manage and maintain relational databases.",
  },
  "f3-4.1.5-q12": {
    prompt: "Hana builds a table in Microsoft Access with the attributes in the order `Nama_Pelawat`, `No_Pas`, `Tarikh`. Only `No_Pas` has unique values. What happens and what should Hana do?",
    options: { a: "`No_Pas` becomes the primary key at once because it is unique; Hana need not do anything", b: "`Tarikh` becomes the primary key because it is the last attribute; click Enforce Referential Integrity", c: "`Nama_Pelawat` becomes the primary key; choose `No_Pas` and click Primary Key", d: "`Nama_Pelawat` becomes the primary key and can never be changed; delete the table" },
    explanation: "Access automatically makes the first attribute the primary key, but you can set another field. Choose the unique attribute, then click Primary Key.",
  },
  "f3-4.1.5-q13": {
    prompt: "Match each action in Microsoft Access with its result.",
    pairs: { p1: { left: "Click **Blank database**", right: "A new empty database is started" }, p2: { left: "Click **Table** on the Create tab", right: "A new table is built" }, p3: { left: "Click **Show Table**", right: "The list of tables to link is shown" }, p4: { left: "Drag `ID_Ahli` onto `ID_Ahli` in another table", right: "The Edit Relationships window is shown" } },
    explanation: "Blank database starts the database file, Table builds a table, Show Table picks the tables, and dragging the shared attribute opens the Edit Relationships window.",
  },
  "f3-4.1.5-q14": {
    prompt: "A company needs 40 entities in one database. Is this allowed?",
    options: { a: "No, a database can only have two entities", b: "No, the limit is 10 entities for each database", c: "Yes, the number of entities depends on the need", d: "Yes, but all the entities must be kept in one table" },
    explanation: "There is no maximum number of entities in a database because it depends on what is needed. Each entity has its own table.",
  },
  "f3-4.1.5-q15": {
    prompt: "Match each description with the correct database term.",
    pairs: { p1: { left: "A set of attributes", right: "Record" }, p2: { left: "A set of records", right: "Entity" }, p3: { left: "A column in a table", right: "Field" }, p4: { left: "Software for building databases" } },
    explanation: "Several attributes form a record, and several records form an entity. A table column is called a field, and a database is built with DBMS software.",
  },
  "f3-4.1.5-q16": {
    prompt: "The field `No_Telefon` will store data such as `012-345 6789`. Why does the data type **Short Text** suit it better than **Number**?",
    options: { a: "Number stores numerals only, not the symbol `-`", b: "Number only makes counters automatically", c: "Short Text can store up to one gigabyte", d: "Short Text is a special data type for time and date" },
    explanation: "Number stores numeric values only, but this phone number has a `-` sign. Short Text stores up to 255 characters, so it fits.",
  },
  "f3-4.1.5-q17": {
    prompt: "The table `AHLI` is built in Microsoft Access. Sort each field by its suitable data type.",
    cards: { c1: "Nama (name), for example Siti", c2: "No_Telefon (phone number), for example 012-345 6789", c3: "Umur (age), for example 15", c4: "Bilangan_Buku (number of books), for example 3", c5: "Tarikh_Lahir (date of birth), for example 5/3/2010" },
    explanation: "A phone number is not used in calculations and contains the `-` symbol, so it is stored as text. Age and quantity can be calculated, so use Number.",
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
  "f3-4.1.6-q17": {
    prompt: "Which form layout displays **one record at a time**?",
    explanation: "`Columnar` displays one record at a time. `Tabular` and `Datasheet` display many records in rows and columns.",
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
  "f3-4.1.6-q11": {
    prompt: "Which form layout is matched **correctly** with what it shows?",
    options: { a: "Columnar: all records in the form of a table", b: "Datasheet: records shown one at a time", c: "Justified: all records in the form of a data sheet", d: "Tabular: all records in the form of a table" },
    explanation: "Tabular shows all records as a table. Columnar shows records one at a time, Datasheet shows a data sheet, and Justified arranges fields in block rows.",
  },
  "f3-4.1.6-q12": {
    prompt: "Encik Raju wants his form to show all records as a **data sheet**. Which layout should he choose in Form Wizard?",
    explanation: "The Datasheet layout shows all records as a data sheet. Outline is a layout for reports, not for forms.",
  },
  "f3-4.1.6-q13": {
    prompt: "On Mei Ling's form, all fields are arranged in **block rows** with fixed left and right margins. Which layout did she choose?",
    explanation: "Justified arranges all fields in block rows that have fixed left and right margins.",
  },
  "f3-4.1.6-q14": {
    prompt: "What are the **two ways** to enter data into a database?",
    options: { a: "Through a query or through a report", b: "Straight into a table or through a form", c: "Through a report or straight onto an ERD", d: "Straight into the primary key or the foreign key" },
    explanation: "Data can be typed straight into a table (Datasheet View) or entered through a form. A query gets data and a report presents it.",
  },
  "f3-4.1.6-q15": {
    prompt: "Nadia wants to build `BORANG GURU` that shows **three fields only** with the **Justified** layout. Put her steps in Microsoft Access in order.",
    steps: { s1: "Click the Create tab, then Form Wizard", s2: "Choose the table `GURU` as the source of the fields", s3: "Move each wanted field with the `>` button, then click Next", s4: "Choose the Justified radio button, then click Next", s5: "Type the name `BORANG GURU` and click Finish" },
    explanation: "Form Wizard moves from the table, to the fields, to the layout and finally the form name. The `>` button is used because only some fields are needed.",
  },
  "f3-4.1.6-q16": {
    prompt: "`BORANG PELANGGAN` is built from the table `PELANGGAN`. The bottom of the form shows a record count of 40. What does it mean?",
    options: { a: "The table `PELANGGAN` has 40 fields", b: "The form has been opened 40 times", c: "The table `PELANGGAN` has 40 records", d: "Only 40 more records can be added on the form" },
    explanation: "The record count shown on a form is the same as the number of records in its source table.",
  },
  "f3-4.1.6-q18": {
    prompt: "In the Form Wizard, the **Available Fields** list is on the left and **Selected Fields** is on the right. Match each button with its function.",
    pairs: { p1: { right: "Selects one field" }, p2: { right: "Selects all the fields" }, p3: { right: "Takes out one selected field" }, p4: { right: "Takes out all the selected fields" } },
    explanation: "One arrow moves one field and two arrows move all fields. The arrow points in the direction the fields move.",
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
  "f3-4.1.7-q12": {
    prompt: "SQL has a particular **syntax** that must be followed. What does syntax mean?",
    options: { a: "Rules about which commands can be used and how to write them", b: "The list of records shown after a query is run", c: "Software used to build and manage databases", d: "A group of tables linked by primary and foreign keys" },
    explanation: "Syntax sets which commands can be used and how to write them so that the DBMS understands and carries them out.",
  },
  "f3-4.1.7-q13": {
    prompt: "The table `AHLI` has the fields `ID_Ahli`, `Nama`, `Umur` and `Kelas` and 5 records. How many columns and rows of data does the query below show?",
    options: { a: "2 columns and 5 rows", b: "4 columns and 5 rows", c: "2 columns and 2 rows", d: "5 columns and 2 rows" },
    explanation: "`SELECT Nama, Kelas` chooses only two attributes, so there are 2 columns. There is no `WHERE` to filter, so all five records are shown.",
  },
  "f3-4.1.7-q14": {
    prompt: "Suresh types an SQL statement to **ask** the database and get the data stored in it. What is the object he makes called?",
    options: { a: "Report", b: "Form", c: "Query", d: "Foreign key" },
    explanation: "A query is a question put to a relational database in a query language to get the data and information stored in it.",
  },
  "f3-4.1.7-q15": {
    prompt: "Fill in the **two missing SQL keywords** so that the food is sorted from the highest price to the lowest.",
    explanation: "`ORDER BY` sorts the data by the named field. `DESC` at the end sets a descending order.",
  },
  "f3-4.1.7-q16": {
    prompt: "The table `BUAH` stores five fruit names. Put the fruit names in the **output** order (from top to bottom) of the query below.",
    explanation: "`DESC` sorts from Z to A, so R, P, M, D, B. With `ASC` the order would be reversed.",
  },
  "f3-4.1.7-q17": {
    prompt: "How many **sort fields** can be used in the `ORDER BY` clause?",
    options: { a: "Exactly one field, the primary key", b: "One or more than one field", c: "Exactly two fields, `ASC` and `DESC`", d: "All the fields in the table, with no choice" },
    explanation: "`ORDER BY` can sort by one or more sort fields. `ASC` and `DESC` are sort directions, not fields.",
  },
  "f3-4.1.7-q18": {
    prompt: "Aina writes `SELECT * FROM BUKU` without the `;` symbol at the end. Which comment is the most accurate?",
    options: { a: "Wrong, because `;` is required to show all attributes", b: "It is allowed, because `;` is used only with `ORDER BY`", c: "Wrong, because `;` closes the `*` symbol", d: "It is allowed, but writing `;` is good practice" },
    explanation: "The last line of an SQL statement does not have to end with `;`, but writing it is good programming practice.",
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
  "f3-4.1.8-q13": {
    prompt: "What is **another name** for logical operators in SQL?",
    options: { a: "Arithmetic operators", b: "Boolean operators", c: "Sort operators", d: "Comparison operators" },
    explanation: "Logical operators are also known as boolean operators because their expressions give a boolean value, TRUE or FALSE.",
  },
  "f3-4.1.8-q14": {
    prompt: "Which list contains **only** SQL logical operators?",
    explanation: "The SQL logical operators are `OR`, `AND`, `EQV`, `NOT` and `XOR`. `ASC` and `DESC` are sort directions, while `SELECT`, `FROM` and `WHERE` are clauses.",
  },
  "f3-4.1.8-q15": {
    prompt: "Based on the table `BUKU` below, how many records are chosen by `WHERE Jenis = \"NOVEL\" OR Bahasa = \"MELAYU\"`?",
    accept: ["5", "5 records", "five"],
    explanation: "With `OR`, one true criterion is enough: B1, B3, B4, B5 and B6 are chosen. Only B2 (comic, English) meets neither criterion.",
  },
  "f3-4.1.8-q16": {
    prompt: "Based on the table `KASUT` below, which records are chosen by `WHERE Warna = \"HITAM\" AND Saiz = 7`?",
    options: { a: "K2 and K5", b: "K1, K2, K3 and K5", c: "K1 and K3 only", d: "K2, K3 and K5" },
    explanation: "`AND` needs both criteria to be true together. Only K2 and K5 are black **and** size 7.",
  },
  "f3-4.1.8-q17": {
    prompt: "What are logical operators such as `OR` and `AND` used for in the `WHERE` clause?",
    options: { a: "To sort records in ascending or descending order", b: "To choose the attributes to be shown", c: "To combine two or more criteria", d: "To name the table to be accessed" },
    explanation: "Logical operators combine several criteria into one boolean expression that is TRUE or FALSE for each record.",
  },
  "f3-4.1.8-q18": {
    prompt: "For one record, criterion P is TRUE and criterion Q is FALSE. What is the boolean value of `P OR Q`? Type BENAR or PALSU.",
    accept: ["TRUE"],
    explanation: "`OR` gives TRUE if either criterion is true. The result is FALSE only when both P and Q are FALSE.",
  },
  "f3-4.1.8-q19": {
    prompt: "A hotel manager wants a list of rooms whose type is `DELUXE` **or** that are on floor 5. Which clause is correct?",
    explanation: "Each criterion is written in full (attribute = value) and joined with `OR` in the `WHERE` clause. `AND` would only give deluxe rooms that are on floor 5.",
  },
  "f3-4.1.8-q20": {
    prompt: "A coach wants pupils who are **both**: male and older than 15. Fill in the missing operator.",
    explanation: "Both criteria must be met together, so use `AND`. With `OR`, a 16-year-old girl would be chosen too.",
  },
  "f3-4.1.8-q21": {
    prompt: "Choose ALL the students displayed by this SQL statement.",
    explanation: "With `OR`, meeting one criterion is enough. Ali and Bina are in 3A, and Chong scored 90. Devi meets neither criterion.",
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
  "f3-4.1.9-q11": {
    prompt: "According to the textbook (page 162), in Report Wizard, after the fields are chosen, the `>` and `<` icons can be clicked. What do these icons set?",
    options: { a: "The arrangement of the fields shown in the report", b: "The ascending or descending order of the records", c: "The report orientation, upright or sideways", d: "The name of the report to be saved in the database" },
    explanation: "The `>` and `<` icons set how the fields are arranged in the report. Records are sorted with Ascending or Descending in the next step. Note: on the real Access screen, these icons also set the grouping levels.",
  },
  "f3-4.1.9-q12": {
    prompt: "A teacher wants the marks report to start with the **highest** mark. What should be done at the sorting step of Report Wizard?",
    options: { a: "Choose the field `Markah`, then click Ascending", b: "Choose the field `Nama`, then click Descending", c: "Choose the Block layout, then click Ascending", d: "Choose the field `Markah`, then click Descending" },
    explanation: "Descending sorts from large values to small. The sort field must be `Markah` because the report is ordered by marks.",
  },
  "f3-4.1.9-q13": {
    prompt: "Kumar's report has many columns and does not fit an upright page. At which step of Report Wizard can Kumar set the report format so that the page is sideways?",
    options: { a: "When choosing the report's sort field", b: "When choosing Layout and Orientation", c: "When choosing the source table or query", d: "When typing the report name and clicking Finish" },
    explanation: "The report format is set at the Layout and Orientation step. Orientation decides whether the page is upright or sideways.",
  },
  "f3-4.1.9-q14": {
    prompt: "Jason wants a report `JUALAN MEI` sorted by date. Put Jason's steps in **Report Wizard** in order.",
    steps: { s1: "Choose the query `JUALAN` as the source of the report", s2: "Click `>>` to choose all the fields, then Next", s3: "Choose the field `Tarikh` and click Ascending to sort", s4: "Choose the report's Layout and Orientation", s5: "Enter the name `JUALAN MEI` and click Finish" },
    explanation: "The order is data source, fields, sorting, format, then the report name. A sort field can only be chosen after the report's fields are chosen.",
  },
  "f3-4.1.9-q15": {
    prompt: "A report must show customer names from the table `PELANGGAN` and the amount paid from the table `PESANAN`. What must be done **first**?",
    options: { a: "Delete the table `PESANAN` so that one source table is left", b: "Build an empty form for every field in the report", c: "Change the primary key of `PELANGGAN` to the amount paid", d: "Make a query that gets the data from both tables" },
    explanation: "When the information comes from several tables, make a query first. The report is then generated from that query.",
  },
  "f3-4.1.9-q16": {
    prompt: "A shop manager wants the stock list **printed** in an attractive format for a meeting. Which database object suits this best?",
    options: { a: "Form", b: "Report", c: "Table", d: "Relationships" },
    explanation: "A report sets the data in an attractive and informative format for printing and screen display. A form is better for entering data.",
  },
  "f3-4.1.9-q17": {
    prompt: "A teacher wants a report that **groups** student names under their own classes. What must be done in Report Wizard?",
    options: { a: "Choose the `Kelas` field as the grouping level", b: "Sort the `Nama` field in Ascending order", c: "Change the Orientation to Landscape", d: "Type `Kelas` as the report title" },
    explanation: "The grouping level sets the field that groups the records. When `Kelas` is chosen, students are listed under their own classes. Sorting only changes the order of the records.",
  },
  "f3-4.1.9-q18": {
    prompt: "Sort each task: is a **form** or a **report** more suitable?",
    buckets: { b1: "Form", b2: "Report" },
    cards: { c1: "Entering a new student's record", c2: "Correcting a student's phone number", c3: "Printing a summary of marks for parents", c4: "Showing total sales to a manager in a meeting" },
    explanation: "A form is used to enter and change data. A report is used to present and print information.",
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
  "f3-4.2-b12": {
    prompt: "Classify each situation under the correct type of error.",
    buckets: { s: "Syntax error", m: "Runtime error", l: "Logic error" },
    cards: { c1: "The `:` is missing at the end of the line `def kira(x)`", c2: "A line is written `print \"Hai\"` without brackets", c3: "The program stops while trying to divide by zero", c4: "The program runs, then stops suddenly because of a certain input", c5: "The average is worked out with the wrong divisor but there is no error message", c6: "`semak()` shows `Salah` for a correct answer until the program ends" },
    explanation: "A syntax error breaks the rules of the language. A runtime error stops the program while it is running. A logic error does not stop the program, but the output is wrong.",
  },
  "f3-4.2-b13": {
    prompt: "Match each phase of program development with its activity.",
    pairs: { p1: { left: "Problem Analysis", right: "Identify the input, process and output" }, p2: { left: "Program Design", right: "Sketch the flowchart and the user interface" }, p3: { left: "Coding", right: "Write instructions that follow the language's syntax" }, p4: { left: "Testing and Debugging", right: "Trace and fix errors" } },
    explanation: "Analysis understands the problem, design plans the solution, coding writes the program, and testing makes sure the program is free of errors.",
  },
  "f3-4.2-b14": {
    prompt: "The function `kira_luas` has been tested and is free of errors, but this program causes a `NameError`. Click the line that must be fixed.",
    explanation: "In the main program there is no variable called `l`; that name is a parameter of the function. The correct arguments are `kira_luas(panjang, lebar)`.",
  },
  "f3-4.2-b15": {
    prompt: "The function below works out a parking charge. Type the output of this program.",
    explanation: "`kira_caj(5)` returns 3 + (5 - 2) * 2 = 9. `kira_caj(1)` returns 3 because 1 <= 2. The total is 9 + 3 = 12.",
  },
  "f3-4.2-b16": {
    prompt: "Choose **all** the correct statements about built-in functions and user-defined functions.",
    options: { a: "A built-in function's name can be changed as the programmer likes", b: "The source code of a user-defined function can be seen and changed", c: "Both have a name and a function body", d: "A user-defined function can be named `if` or `def`", e: "Built-in functions already exist in the programming language's library" },
    explanation: "Built-in functions are ready-made and their names cannot be changed. User-defined functions are written by you, so the code can be changed, but the name must not clash with a keyword.",
  },
  "f3-4.2-b17": {
    prompt: "Order the lines so that the program prints the cubes of 1, 2 and 3. Define the function first.",
    explanation: "The function is defined at the start of the program and `hasil` is worked out before it is returned. The `for` loop then calls the function for each number.",
  },
  "f3-4.2-b18": {
    prompt: "A bookshop program has two subtasks: (i) work out the total payment to be used in the discount calculation, (ii) show the receipt on the screen. Which choice of sub-programs suits best?",
    options: { d: "(i) parameter, (ii) argument" },
    explanation: "The total payment must be returned for the next calculation, so use a function. Showing a receipt returns no value, so a procedure suits better.",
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
  "f3-4.2.1-q17": {
    prompt: "A program is used in a canteen. Choose ALL the tasks suited to a **function** because they return a value.",
    options: { a: "Display the menu list on the screen", b: "Work out the change and return it to be stored", c: "Work out the total price and return it for further calculation", d: "Print \"Terima kasih\"" },
    explanation: "A function returns a value to the line that called it. A procedure only carries out a task, such as displaying a menu or a message.",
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
  "f3-4.2.1-q11": {
    prompt: "The problem of building a canteen system is split into sub-problems: take orders, work out payment and print the receipt. What is this process called and what is its purpose?",
    options: { a: "Decomposition, so that the problem is easier to solve", b: "Documentation, so that the problem is fully recorded", c: "Debugging, so that errors in the code can be traced", d: "Coding, so that the problem is written in Python" },
    explanation: "Decomposition splits a big problem into several sub-problems. Each one looks less complicated and its algorithm is easier to produce.",
  },
  "f3-4.2.1-q12": {
    prompt: "During the coding phase, what are the algorithms for the **main task** and the **small tasks** translated into?",
    options: { a: "Main task: main program; small tasks: function or procedure", b: "Main task: function or procedure; small tasks: main program", c: "Main task: parameters and arguments; small tasks: main program", d: "Main task: built-in function; small tasks: flowcharts of subtasks" },
    explanation: "The main task becomes the main program. Each small task becomes a sub-program (function or procedure) that the main program calls.",
  },
  "f3-4.2.1-q13": {
    prompt: "Sort these features of Python sub-programs into **Function only**, **Procedure only** or **Both**.",
    buckets: { f: "Function only", p: "Procedure only", k: "Both" },
    cards: { c1: "Returns one or several values to the caller", c2: "The result it works out can be kept in a variable", c3: "Returns only the default value `None`", c4: "Has its own explicit name", c5: "Carries out instructions for one specific task", c6: "Can be used again and again in other programs" },
    explanation: "Both sub-programs have their own name, carry out one specific task and can be reused. The difference is that a function returns values while a procedure returns only `None`.",
  },
  "f3-4.2.1-q14": {
    prompt: "The procedure `menu()` shows a list of choices without receiving any argument. Is this allowed?",
    options: { a: "No, a procedure must receive one argument or more", b: "No, a list of choices can only be shown by a function", c: "Yes, a procedure need not receive arguments", d: "Yes, but `menu()` must return the list of choices" },
    explanation: "A procedure does not have to receive input (arguments). `menu()` can carry out its task directly, which is to show the list of choices.",
  },
  "f3-4.2.1-q15": {
    prompt: "In a game, the player's profile window is shown each time the profile button is clicked. Why does a **procedure** suit this button?",
    options: { a: "The task returns a new profile to the caller", b: "The task repeats but does not return a value", c: "The task can be carried out only once", d: "The task works out the player's balance after a purchase" },
    explanation: "A procedure suits a task that is carried out again and again without returning a value, such as showing a profile window.",
  },
  "f3-4.2.1-q16": {
    prompt: "When the function below is called, which value does the parameter `l` receive?",
    explanation: "The arguments `5, 2, 3` are sent to the parameters `p, l, t` by position. So `p` receives 5, `l` receives 2 and `t` receives 3.",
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
  "f3-4.2.2-q21": {
    prompt: "Given `markah = [60, 75, 90]`. Match each built-in function call with its value.",
    explanation: "`sum()` adds up, `max()` gives the largest value, `min()` gives the smallest and `index()` gives the position. Positions start from 0, so 75 is at index 1.",
  },
  "f3-4.2.2-q22": {
    prompt: "In a program, a student writes `def kira_luas(p, l):` and `def papar_menu():`. Sort each function by its type.",
    explanation: "Built-in functions are already provided by Python. User-defined functions are written by the programmer with `def`.",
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
  "f3-4.2.2-q23": {
    prompt: "What is `random.randint(1, 6)` used for in a dice game program?",
    options: { a: "To sort the numbers 1 to 6", b: "To get one whole number at random", c: "To add up the numbers 1 to 6", d: "To repeat the game 6 times" },
    explanation: "`randint()` returns one random whole number, just like rolling a dice. The line `import random` is needed first.",
  },
  "f3-4.2.2-q24": {
    prompt: "Arrange this code so that the area of a 4 × 3 rectangle is calculated and displayed.",
    explanation: "A function must be defined before it is called. The returned value, 12, is stored in `jawapan` and then displayed.",
  },
  "f3-4.2.2-q12": {
    prompt: "In the example of the cake order program in the textbook, why does the programmer build `def jumlah_harga():` as *user-defined* even though Python already has `sum()`?",
    options: { a: "Because the special calculation of the quantity of each type of cake × its unit price is not available as a built-in function.", b: "Because the built-in function `sum()` is not allowed to be used together with the function `print()` in the same program.", c: "Because Python forbids a list of cake prices from being used in the main program.", d: "Because a user-defined function does not need the keyword `return` to return the total price." },
    explanation: "`sum()` only adds up existing values, whereas the shop needs to multiply the quantity of each type of cake by its unit price. A special calculation like this is not available as a built-in function, so the programmer writes their own user-defined function.",
  },
  "f3-4.2.2-q13": {
    prompt: "Aiman writes `print(max(6, 9))` without any `import` line, and his program runs correctly. Why?",
    options: { a: "`max` was written by Aiman himself in the program", b: "Some built-in functions can be used directly", c: "Python has no library files for any function", d: "No function, including `random`, ever needs `import`" },
    explanation: "Python has a group of built-in functions such as `print()` and `max()` that can be used directly. Functions in other libraries, such as `random`, must be named first at the top of the program.",
  },
  "f3-4.2.2-q14": {
    prompt: "Which name suits best to replace `xyz` for the user-defined function below?",
    explanation: "A user-defined function needs a descriptive name that reflects its task. This function turns metres into centimetres, so `tukar_ke_cm` is the clearest.",
  },
  "f3-4.2.2-q15": {
    prompt: "Which name **cannot** be given to a user-defined function in Python?",
    explanation: "The name of a user-defined function must not clash with the keywords of the language. `while` is Python's keyword for a loop.",
  },
  "f3-4.2.2-q16": {
    prompt: "Lina wants to change the **source code** of one of the functions in the program below. Which function can she change?",
    explanation: "`kira_gaji` is a user-defined function, so its source code can be seen and changed. `sum`, `round` and `print` are built-in functions whose source code cannot be seen.",
  },
  "f3-4.2.2-q17": {
    prompt: "Compare a built-in function with a user-defined function. What do they have **in common**?",
    options: { a: "Written by the programmer for a special task", b: "Comes together with the programming language", c: "Has a name, a function body and a return statement", d: "Its source code can be seen and modified" },
    explanation: "Both types of function have a name (header), a function body (instructions) and a return statement. What differs is who wrote them and whether the source code can be seen.",
  },
  "f3-4.2.2-q18": {
    prompt: "State the output of the code segment below.",
    explanation: "`sum(masa)` is 12 + 9 + 15 + 11 = 47 and `max(masa)` is 15. So 47 - 15 = 32.",
  },
  "f3-4.2.2-q19": {
    prompt: "The user-defined function below works out a taxi fare. What output is shown?",
    explanation: "The argument 6 is received by the parameter `km`. The function works out 3 + 6 * 2 = 3 + 12 = 15 and returns it to `print()`.",
  },
  "f3-4.2.2-q20": {
    prompt: "The code below finds the contestant with the highest mark. What is its output?",
    explanation: "`max(markah)` returns 91 and `markah.index(91)` returns index 1. Indexes start from 0, so `nama[1]` is `Mei`.",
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
  "f3-4.2.3-q19": {
    prompt: "What is the output of this code?",
    explanation: "`wang` receives 10 and `harga` receives 7. The function returns 10 − 7 = 3, then `print()` displays it.",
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
  "f3-4.2.3-q20": {
    prompt: "This function should return the sum of 4 and 6, which is 10. However, the output is 4. Tap the wrong line.",
    explanation: "The total is calculated correctly, but the function returns `a`. The line should be `return jumlah`.",
  },
  "f3-4.2.3-q10": {
    prompt: "Arrange the following lines of Python code to form the complete *function* for the *Batu Seremban* (five stones) simulation and its call. Follow the usual practice: put the `import` statement on the first line.",
    explanation: "Import the module `random` on the first line (Python only requires the import to happen before `random.randint` is called, but the usual practice is to put it at the top), define `def bilangan_batu(x):` together with the calculation and `return hasil`, then call the function in the main program.",
  },
  "f3-4.2.3-q11": {
    prompt: "Arrange the following lines of code to write a *procedure* for a verse of the song *Chan Mali Chan* and call it twice so that the program displays the output below (the `kambing` (goat) verse first, followed by the `itik` (duck) verse).",
    explanation: "The procedure `korus(haiwan)` is defined first with two indented `print` lines following the output order of each verse, then called with the argument `\"kambing\"` first and `\"itik\"` after that so that the verses are displayed in the required order.",
  },
  "f3-4.2.3-q12": {
    prompt: "Which pair of **function name** and **task** follows good naming practice?",
    options: { a: "`cetak_resit`: works out the user's age", b: "`semak_umur`: adds up the prices of goods", c: "`abc`: turns a temperature into Fahrenheit", d: "`kira_purata`: works out the average mark" },
    explanation: "A function's name should reflect the special task it does. Only `kira_purata` tells what it really does.",
  },
  "f3-4.2.3-q13": {
    prompt: "The procedure `garis` has no parameter at all. Write the complete **first line** of its definition.",
    explanation: "A definition starts with `def`, followed by the procedure's name and brackets. With no parameter the brackets are left empty, and the line ends with a colon.",
  },
  "f3-4.2.3-q14": {
    prompt: "Line 5 calls `tajuk()`. After the procedure **has finished**, which line is carried out next?",
    options: { a: "Line 1", b: "Line 6", c: "Line 4", d: "Line 5" },
    explanation: "Once a procedure has finished, the program goes on at the line after the call. The call is on line 5, so line 6 is carried out next.",
  },
  "f3-4.2.3-q15": {
    prompt: "Order these lines so that the function `kira_bayaran` is defined first and then called for 3 tickets at RM4 each.",
    explanation: "The function is defined at the start of the program. `jumlah` must be worked out before it is returned, and the returned value is kept in `bayaran` before it is printed.",
  },
  "f3-4.2.3-q16": {
    prompt: "The function below returns **two values**. What is the output of this code?",
    explanation: "`julat(8, 3, 11)` returns 3 and 11 in that order. So `kecil` is 3, `besar` is 11, and 11 - 3 = 8.",
  },
  "f3-4.2.3-q17": {
    prompt: "The function below cannot be run. What must be fixed?",
    options: { a: "The `:` on line 1 must be removed from the definition", b: "The parameter `tahun` on line 1 must be put in quotation marks", c: "The keyword `def` must be put on line 3 together with `return`", d: "Lines 2 and 3 must be indented from the left margin" },
    explanation: "The function body starts on the line after the function name and must be indented from the left margin. Without the indent, Python cannot tell which lines form the body.",
  },
  "f3-4.2.3-q18": {
    prompt: "Cikgu Tan must print the same certificate for 30 pupils; only the name differs. Why is the procedure `cetak_sijil(nama)` better than typing the certificate code 30 times?",
    options: { a: "The procedure returns the pupil's name to the caller", b: "Typing time is saved and there are fewer errors", c: "Python allows `print` to be written only once", d: "The procedure need not be called for each pupil" },
    explanation: "The certificate code is written only once, then the procedure is called with a different name as the argument. This saves typing time, cuts errors and keeps the code neat.",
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
  "f3-4.2.4-q18": {
    prompt: "Four students build one program together. Choose ALL the benefits of using functions and procedures.",
    options: { a: "A finished sub-program can be used again", b: "Each member must write the whole program", c: "The program does not need testing any more", d: "Each member can write a different part", e: "Each sub-program can be tested separately" },
    explanation: "A program broken into sub-programs is easy to share out, test and reuse. However, it still needs to be tested.",
  },
  "f3-4.2.4-q10": {
    prompt: "Trace the complete code below and determine the output displayed.",
    explanation: "`ganda(4)` returns 8 and `ganda(3)` returns 6; `hasil = 8 + 6 = 14`. The procedure `papar(\"Jumlah:\", 14)` prints `Jumlah: 14`.",
  },
  "f3-4.2.4-q11": {
    prompt: "Put the **five phases of program development** in the correct order.",
    steps: { s1: "Problem Analysis", s2: "Program Design", s3: "Coding", s4: "Testing and Debugging", s5: "Documentation" },
    explanation: "The problem is analysed first, then the solution is designed and coded. After the program is tested and fixed, the documentation is completed.",
  },
  "f3-4.2.4-q12": {
    prompt: "Zikri wants to build a zoo ticket price program. He writes: the input is age, the process is deciding the price, the output is the ticket price. Which phase is Zikri in?",
    options: { a: "Coding", b: "Documentation", c: "Problem Analysis", d: "Testing and Debugging" },
    explanation: "In the problem analysis phase, we identify the problem and its input, process and output before designing a solution.",
  },
  "f3-4.2.4-q13": {
    prompt: "Which group is doing activities of the **program design phase**?",
    options: { a: "Group A: writing pseudocode and drawing a flowchart", b: "Group B: identifying the input, process and output of the problem", c: "Group C: writing functions and procedures in Python", d: "Group D: tracing and fixing errors in a function" },
    explanation: "The design phase covers the algorithm, pseudocode, flowchart and user interface. B is problem analysis, C is coding, and D is testing and debugging.",
  },
  "f3-4.2.4-q14": {
    prompt: "In the pseudocode below, the steps that ask for two numbers are written again for each operation. Which improvement makes it more compact and **modular**?",
    options: { a: "Separate those steps into one sub-pseudocode", b: "Delete those steps from both operations", c: "Move those steps to the end of the pseudocode after Tamat", d: "Copy those steps once more for each new operation" },
    explanation: "The repeated set of statements is separated into one sub-pseudocode, for example `dptDuaNombor`, and called when needed. The pseudocode becomes better organised, compact, neat and modular.",
  },
  "f3-4.2.4-q15": {
    prompt: "Lina's program design is ready. What must she identify during the **coding phase**?",
    options: { a: "The problem that the program is to solve", b: "The shape of the flowchart and the user interface", c: "The correct syntax and the input data type", d: "The sub-problems that come from decomposition" },
    explanation: "In the coding phase we identify the syntax for functions, procedures, input, process and output, and the input data type. The other choices belong to the analysis or design phase.",
  },
  "f3-4.2.4-q16": {
    prompt: "What is the output when the procedure below is called?",
    explanation: "The first argument is 3, so `jenisOperator == 3` is true and `a * b` is printed: 6 * 4 = 24.",
  },
  "f3-4.2.4-q17": {
    prompt: "Order this program: define the **function** `dptUmur` first, then the **procedure** `cetakUmur`, and finally the main program that calls both.",
    explanation: "`dptUmur` returns a value, so it is a function. `cetakUmur` only shows information, so it is a procedure. `nilai` must be obtained before it is sent to `cetakUmur`.",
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
  "f3-4.2.5-q12": {
    prompt: "What are the terms for a **programming error** and for the **process of tracing** such errors?",
    options: { a: "Error: debugging; tracing errors: bug", b: "Error: bug; tracing errors: coding", c: "Error: syntax; tracing errors: documentation", d: "Error: bug; tracing errors: debugging" },
    explanation: "A programming error is called a bug. The process of tracing errors is called debugging.",
  },
  "f3-4.2.5-q13": {
    prompt: "Hafiz has finished writing his ticket sales program. Why must he still test it and fix errors?",
    options: { a: "A tested program no longer needs input", b: "A good program must be free of errors", c: "Testing replaces the problem analysis phase", d: "Python only runs programs that have documentation" },
    explanation: "Testing and fixing errors is an important phase of program development because a good program must be free of errors.",
  },
  "f3-4.2.5-q14": {
    prompt: "What are the **three categories** of programming errors?",
    options: { a: "Syntax error, parameter error and argument error", b: "Input error, process error and data output error", c: "Logic error, flowchart error and pseudocode error", d: "Syntax error, runtime error and logic error" },
    explanation: "Errors are divided into syntax errors, runtime errors and logic errors.",
  },
  "f3-4.2.5-q15": {
    prompt: "Like the Malay language, a programming language has **grammar, laws and rules** that control how it is used. What is the term for this set of rules?",
    options: { a: "Syntax", b: "Algorithm", c: "Argument", d: "Pseudocode" },
    explanation: "Syntax is the grammar, laws and rules of a programming language. Code that breaks them causes a syntax error.",
  },
  "f3-4.2.5-q16": {
    prompt: "Click the line that contains a **syntax error** in this receipt program.",
    explanation: "The data printed by `print` must be inside brackets: `print(\"Jumlah: RM\", jumlah)`. Without the brackets, the line breaks Python's rules.",
  },
  "f3-4.2.5-q17": {
    prompt: "What happens when the Python interpreter meets a line of code with a **syntax error**?",
    options: { a: "The line is skipped and the next line is carried out", b: "The line is fixed automatically without any error message", c: "The program stops and an error message is shown", d: "The program runs to the end but gives wrong output" },
    explanation: "The interpreter does not understand a line that breaks the syntax. The program stops and the error message points to the problem line. Wrong output without stopping is a sign of a logic error.",
  },
  "f3-4.2.5-q18": {
    prompt: "Two pupils test the function `tiga_kali` in different ways. What is the output of each way?",
    options: { a: "Way A prints 15; Way B prints `None`", b: "Way A prints `h`; Way B prints 15", c: "Both ways print 15", d: "Both ways print only 5" },
    explanation: "Way A keeps the returned value in `h` before printing it. Way B prints the returned value directly. Both test the same function and give 15.",
  },
  "f3-4.2.5-q19": {
    prompt: "Devi's program contains the function `kira_luas`, which has an error. Which checking order is **systematic**?",
    options: { a: "Test the function → fix its error → test the main program → test the function call", b: "Test the main program → test the function call → test the function → fix its error", c: "Fix its error → test the function call → test the function → test the main program", d: "Test the function call → test the function → test the main program → fix its error" },
    explanation: "The function is tested and fixed first until it is free of errors. Only then is the main program tested, and last the statement that calls the function.",
  },
  "f3-4.2.5-q20": {
    prompt: "The syntax of Kavita's program is correct and the program starts running. When the user enters `0`, the program **stops suddenly** with an error message. What type of error is this?",
    options: { a: "Syntax error", b: "Logic error", c: "Documentation error", d: "Runtime error" },
    explanation: "A runtime error appears while the program is running and stops it suddenly. A syntax error is found at a wrongly written line, and a logic error does not stop the program.",
  },
  "f3-4.2.5-q21": {
    prompt: "A customer pays RM50 for goods worth RM35. The program shows `Baki: RM 85` with no error message, but the real change is RM15. Click the line with the **logic error**.",
    explanation: "Change is the payment minus the price, so the line should be `baki = bayar - harga`. Logic errors are hard to spot because the program still runs with no error message.",
  },
  "f3-4.2.5-q22": {
    prompt: "The secret code is the integer `7`. Even when the user types `7`, the program still shows `Salah`. Click the line that must be changed so that the input is compared as an **integer**.",
    explanation: "`input()` gives data of type `str`, so `\"7\" == 7` is false. Change the line to `teka = int(input(\"Teka nombor: \"))`.",
  },
  "f3-4.2.5-q23": {
    prompt: "This function should return the average of 4 and 6, which is 5. What number is **actually** displayed?",
    explanation: "Division is done first: 6 ÷ 2 = 3, then 4 + 3 = 7. This is a logic error. The correct code is `return (a + b) / 2`.",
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
  "f3-4.2.6-q12": {
    prompt: "Encik Ismail maintains a program written by someone else. What is the advantage if the program is organised in a systematic, logical and **modular** way?",
    options: { a: "The program need not be tested after it is changed", b: "The task of each module is easy to identify", c: "All errors in the program are fixed automatically", d: "Functions can be used without being defined first" },
    explanation: "A systematic, logical and modular structure makes it easy for programmers and maintainers to identify the task of each structure or module.",
  },
  "f3-4.2.6-q13": {
    prompt: "Siva splits the water bill problem into three small parts: get the meter reading, work out the payment, and show the bill. Which technique and phase are involved?",
    options: { a: "Decomposition technique, testing and debugging phase", b: "Pattern recognition technique, documentation phase", c: "Pattern recognition technique, problem analysis phase", d: "Decomposition technique, problem analysis phase" },
    explanation: "In the problem analysis phase, the decomposition technique splits a problem into small parts such as input, process and output that are easier to manage.",
  },
  "f3-4.2.6-q14": {
    prompt: "During the design phase, Tarmini looks for a **pattern** in the two formulas below. Which pattern is correct?",
    options: { a: "Both formulas divide the price difference by the selling price", b: "Both formulas need the cost price and the selling price", c: "The profit formula needs one input, the loss formula two inputs", d: "The loss formula need not be multiplied by 100" },
    explanation: "Both calculations use the same inputs (cost price and selling price) and divide by the cost price. This pattern lets one procedure do both.",
  },
  "f3-4.2.6-q15": {
    prompt: "Mei Hua wants to build a program that works out the attendance percentage. Put her work in order from start to end.",
    steps: { s1: "Split the problem into input, process and output parts", s2: "Prepare an algorithm that solves the problem", s3: "Translate the algorithm into pseudocode or a flowchart", s4: "Code the functions and procedures, then test until free of errors", s5: "Code the main program that calls those sub-programs", s6: "Test the complete program with several sets of data" },
    explanation: "The algorithm is prepared after the analysis, then translated into pseudocode or a flowchart. During coding, sub-programs are built and tested before the main program.",
  },
  "f3-4.2.6-q16": {
    prompt: "In a bus booking program, which process should become a **function** or **procedure** so that the solution is simpler and more modular?",
    options: { a: "Showing a welcome message at the start of the program, done once", b: "Giving `jumlah` the starting value 0, done once", c: "Asking for and checking a seat number, done 8 times", d: "Showing a thank-you message before the end, done once" },
    explanation: "A repeated process should become a function or procedure so that its code is written only once and called when needed.",
  },
  "f3-4.2.6-q17": {
    prompt: "You are about to code the function `kira_diskaun(harga)`. What should be decided **before** coding it?",
    options: { a: "The function's input data type, process and output", b: "The complete, error-free code of the main program", c: "The error message that the interpreter will show", d: "The built-in function whose name will be changed" },
    explanation: "First decide the input data type received by the parameter, the process and the output. For example, `harga` is a float, the process works out the discount, and the output is the discount value.",
  },
  "f3-4.2.6-q18": {
    prompt: "Which set of test data makes the testing of the procedure below **the most complete**?",
    options: { a: "5, 0 and -4", b: "5, 9 and 12", c: "0, 0 and 0", d: "-4, -8 and -9" },
    explanation: "A procedure must be tested with a variety of situations. The set `5, 0, -4` tests all three branches: above, at and below freezing. The other sets test only one branch.",
  },
  "f3-4.2.6-q19": {
    prompt: "The program below works out the total ticket price for a family. What is its output?",
    explanation: "Ages 8 and 12 are below 13, so RM5 each. Ages 40 and 35 are RM10 each. Total: 5 + 10 + 5 + 10 = 30.",
  },
  "f3-4.2.6-q20": {
    prompt: "Complete the keyword so that this discount program **can be used again and again** as long as the user types `Y`.",
    explanation: "The whole code is put in a `while` loop so that the program can be used again and again without being started again. With `if`, the code would run only once.",
  },
};
