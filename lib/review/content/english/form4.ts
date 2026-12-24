import type { ItemEnglish } from "../../english";

/** Form 4: the teacher's English, keyed by question id. Update it when the Malay changes. */
export const english: Record<string, ItemEnglish> = {
  "f4-1.1-b01": {
    prompt: "Puan Sabariah is planning a study trip for class 4 Mesra. Match her planning tasks with the computational thinking technique used.",
    pairs: { p1: { left: "Dividing the trip arrangements into transport, accommodation, food and activities", right: "Decomposition Technique" }, p2: { left: "Examining the similarities in schedule and budget across three trip proposals from last year", right: "Pattern Recognition" }, p3: { left: "Focusing on the number of participants and the main costs while ignoring the colour of each student's shirt", right: "Abstraction" }, p4: { left: "Arranging a step-by-step procedure from registration to the students' return", right: "Algorithm" } },
    explanation: "The four computational thinking techniques make it easier to plan a complex trip project in an organised way.",
  },
  "f4-1.1-b02": {
    prompt: "Match the following project management concepts with their correct descriptions.",
    pairs: { p1: { left: "Direct cost", right: "Costs directly involved in project activities, such as the salaries of project workers" }, p2: { left: "Indirect cost", right: "Costs not directly involved in the project, such as telephone bills and security" }, p3: { left: "Crashing cost", right: "The cost of the maximum effort to complete a project in the shortest time" }, p4: { left: "PERT Chart", right: "A project management tool for determining the sequence of tasks and the minimum and maximum time of activities" } },
    explanation: "Controlling costs and scheduling time using Gantt Charts and PERT Charts ensures that a project does not suffer delays that increase spending.",
  },
  "f4-1.1-b03": {
    prompt: "Pak Ali is evaluating three choices of route from town to his house. Classify each of the following factors to consider under the aspect of Cost, Time or Resources.",
    buckets: { kos: "Cost", masa: "Time", sumber: "Resources" },
    cards: { c1: "Toll payment of RM2.00 on the highway", c2: "Money spent on buying additional fuel", c3: "Delays from waiting at five traffic lights", c4: "Travel time in minutes to arrive before nightfall", c5: "The petrol already in the car's tank and the distance of the route", c6: "The physical condition of the vehicle used by Pak Ali" },
    explanation: "Choosing the best route takes into account the balance between cost (toll payment/spending), time (smooth traffic lights/duration), and resources (fuel/vehicle/distance).",
  },
  "f4-1.1-b04": {
    prompt: "Classify the following problem-solving activities by phase: Analysis & Generation (Steps 1 to 4) or Action & Review (Steps 5 to 8).",
    buckets: { awal: "Analysis & Generation Phase (Steps 1 to 4)", akhir: "Action & Review Phase (Steps 5 to 8)" },
    cards: { c1: "Collecting and analysing data on the causes of dengue fever cases", c2: "Determining the main problem of stagnant water and rubbish in the car park", c3: "Generating ideas to eliminate obstacles and drafting a list of solutions", c4: "Determining the best community clean-up action and fogging schedule", c5: "Carrying out the cleaning work using the municipal council's equipment", c6: "Evaluating the drop in dengue cases and making regular improvements" },
    explanation: "Steps 1 to 4 focus on understanding the data, determining the problem and generating solutions, while steps 5 to 8 involve choosing the action, implementation, evaluation and improvement.",
  },
  "f4-1.1-b05": {
    prompt: "Company X needs to develop a student attendance application within 3 months. Arrange the team's work steps according to the model of 8 problem-solving processes.",
    steps: { s1: "Collecting and analysing the manual attendance records and complaints from teachers on duty", s2: "Determining the main problem, which is the delay in calculating the daily attendance percentage", s3: "Generating ideas to overcome limited Internet coverage and listing application designs", s4: "Choosing the QR code scanning application design as the best action", s5: "Developing and implementing the attendance scanning system at the school gate", s6: "Evaluating the accuracy of the daily reports and improving the scanning speed" },
    explanation: "A systematic application development process follows the flow from collecting data, determining the problem, generating solutions, choosing the action and implementation, through to evaluation and improvement.",
  },
  "f4-1.1-b06": {
    prompt: "Arrange the flow of how a problem solution is translated until it is executed by the computer hardware.",
    steps: { s1: "The programmer understands the problem and plans a solution strategy", s2: "The solution is translated into an algorithm representation (pseudocode or flowchart)", s3: "The algorithm is written in a programming language following the correct syntax rules", s4: "The Central Processing Unit (CPU) executes the instructions to produce the output of the solution" },
    explanation: "Problem solving begins with human understanding, is drafted as an algorithm, is coded according to a specific syntax, and is finally processed by the CPU.",
  },
  "f4-1.1-b07": {
    prompt: "Select ALL the TRUE statements about managing time and cost in effective problem solving.",
    options: { a: "Project activities that are delayed or completed late will increase the cost", b: "Completing a project in the shortest time (crashing) usually increases the cost because of added resources", c: "The length of each bar in a Gantt Chart represents the start date and end date of the activity concerned", d: "A shortage of human resources will speed up the project completion time without any additional cost", e: "The salaries of the project's programmers are categorised as an indirect cost of the company" },
    explanation: "Both delays and extreme shortening of time increase the cost; the Gantt Chart, meanwhile, shows the period from start to end of each activity through the length of its bar.",
  },
  "f4-1.1-b08": {
    prompt: "In the activity of brushing teeth using computational thinking, select ALL the characteristics that are GENERAL CHARACTERISTICS (important patterns of the model) and not specific characteristics.",
    options: { a: "Using a toothbrush and toothpaste to clean the surface of the teeth", b: "Rinsing the mouth with clean water after brushing", c: "The toothbrush handle must be light blue", d: "The toothpaste must be strawberry flavoured only", e: "The rinsing cup must have a cartoon pattern" },
    explanation: "Through pattern recognition and abstraction, using a toothbrush/toothpaste and rinsing the mouth are general characteristics of the tooth-brushing model, while the brush colour, flavour and cup pattern are specific characteristics that are ignored.",
  },
  "f4-1.1-b09": {
    prompt: "Ten members of the Nature Lovers' Society want to travel 850 metres from Damai Beach Resort to the Sarawak Cultural Village. Walking takes 11 minutes with no fare, while taking three taxis takes 3 minutes with a fare to pay. If the weather is good and there is no time emergency, which choice is the most effective, together with its justification?",
    options: { a: "Walk, because the distance of 850 m is short, there is no fare and 11 minutes is still reasonable", b: "Hire a luxury tour bus, because the crashing cost is always the cheapest", c: "Cancel the visit, because any movement of more than 500 m fails to meet the criteria of an algorithm", d: "Take a taxi back and forth ten times so that the time taken increases" },
    explanation: "An effective decision balances cost, time and resources: for a short distance of 850 m with no critical time constraint, walking optimises cost savings with a reasonable time of 11 minutes.",
  },
  "f4-1.1-b10": {
    prompt: "Which step is carried out immediately AFTER the step 'Generating ideas: eliminating obstacles' in the model of 8 problem-solving processes?",
    options: { a: "Generating solutions", b: "Determining the problem", c: "Implementing the solution", d: "Making an evaluation" },
    explanation: "The sequence of steps 3 and 4 is: (3) Generating ideas: eliminating obstacles, followed by (4) Generating solutions.",
  },
  "f4-1.1-b11": {
    prompt: "Company X is building a student attendance application (duration 3 months) and at the same time receives a new project for a bus ticket application (also 3 months). Which of the following approaches is the most appropriate for managing cost, time and resources?",
    options: { a: "Mapping overlapping activities in a Gantt Chart and distributing skilled staff evenly", b: "Letting the programmers work without any schedule until one of the projects is abandoned", c: "Using a Gantt Chart only to calculate the workers' annual net salary", d: "Ignoring the check on available resources because two simultaneous projects do not need additional cost" },
    explanation: "When handling multiple projects at the same time, the project manager needs to list the needs of both projects, arrange the activity durations in a Gantt Chart, and carefully schedule skilled staff and costs.",
  },
  "f4-1.1-b12": {
    prompt: "Match each term with its meaning.",
    pairs: { p1: { left: "Problem", right: "A doubt, challenge, opportunity or unwanted situation" }, p2: { left: "Problem solving", right: "The process of studying details to get a solution" }, p3: { left: "Computational thinking", right: "Lets us understand a complex problem and build a reasonable solution" }, p4: { left: "Algorithm", right: "A set of instruction steps to solve a problem" } },
    explanation: "A problem is the thing faced, problem solving is the process, computational thinking is the way of thinking that helps, and an algorithm is the plan of steps.",
  },
  "f4-1.1-b13": {
    prompt: "Select ALL the information that can be seen at a glance on a Gantt chart.",
    options: { a: "The duration of each activity", b: "The pay of each project worker", c: "Activities that overlap", d: "The number of computers needed", e: "The date the project is expected to end" },
    explanation: "A Gantt chart shows activities against time: the list of activities, when they start and end, the duration, overlapping activities and the date the project is expected to end. Pay and equipment are not shown.",
  },
  "f4-1.1-b14": {
    prompt: "Rania wants to build a big computer game. She breaks it into characters, maps, scores and sounds so that each part is easy to manage. Type the name of the computational thinking technique used.",
    accept: ["decomposition"],
    explanation: "Breaking a problem into smaller, controlled parts is the **decomposition** technique (leraian).",
  },
  "f4-1.1-b15": {
    prompt: "Pupils want to build an algorithm for looking after the plants in the school garden. Arrange their work in the order of the four computational thinking techniques, from the big problem to the step-by-step instructions.",
    steps: { s1: "Break the care work into watering, fertilising and weeding", s2: "Find what is similar in those small parts, that is every plant needs water and fertiliser", s3: "Ignore the colour of the pots and form one model of plant care", s4: "Write the care steps based on that model from start to end" },
    explanation: "Decomposition gives small parts, patterns are found in those parts, abstraction forms a model, and only then is the algorithm built from the model.",
  },
  "f4-1.1-b16": {
    prompt: "A school will organise a Robotics Competition. Sort these resources by type.",
    buckets: { wang: "Financial resources", manusia: "Human resources", tek: "Technology resources" },
    cards: { c1: "A RM5 000 donation from the PTA", c2: "Entry fees collected from participants", c3: "Three invited judges", c4: "Pupils on duty at the registration desk", c5: "Ten lab computers", c6: "Software to control the robot's movement" },
    explanation: "Money is a financial resource, people on duty are human resources, while computers and software are technology resources.",
  },
  "f4-1.1-b17": {
    prompt: "Three projects were planned to finish in 4 months at a cost of RM8 000. The table shows what really happened. Select ALL the correct statements.",
    options: { a: "Project P followed the normal duration", b: "Project Q was cheaper because its duration was short", c: "Project Q involved crashing cost", d: "The delay in project R raised its cost", e: "Project R followed the time and cost allocated" },
    explanation: "Project P followed the time and cost allocated. Project Q was shortened, so its cost went up. Project R was delayed, and a delay also raises cost.",
  },
  "f4-1.1-b18": {
    prompt: "Kamal starts writing the algorithm straight away although he does not yet know how to solve his client's problem. What should Kamal do first?",
    options: { a: "Check for syntax errors in the algorithm", b: "Buy a computer with a faster CPU", c: "Understand how the problem can be solved", d: "Ask the CPU to translate the problem into code" },
    explanation: "A programmer needs to **understand how to solve the problem** first, and only then translate it into an algorithm. The CPU only carries out the instructions it receives.",
  },
  "f4-1.1.1-q01": {
    prompt: "Match each computational thinking technique with its correct definition.",
    pairs: { p1: { left: "Decomposition Technique", right: "Breaking a complex problem into smaller, manageable parts" }, p2: { left: "Pattern Recognition", right: "Looking for similarities in characteristics between problems and within parts of a problem" }, p3: { left: "Abstraction", right: "Focusing on important general characteristics to build a model and ignoring specific characteristics" }, p4: { left: "Algorithms", right: "Developing a step-by-step plan or rules to solve a problem" } },
    explanation: "The four computational thinking techniques are Decomposition, Pattern Recognition, Abstraction and Algorithms, which complement one another in handling complex problems.",
  },
  "f4-1.1.1-q02": {
    prompt: "Match the examples from a case study of a bicycle with the computational thinking technique applied.",
    pairs: { p1: { left: "Separating the study of a bicycle into wheels, handlebars, pedals and chain", right: "Decomposition Technique" }, p2: { left: "Identifying that all bicycles share the features of two rotating wheels and handlebars", right: "Pattern Recognition" }, p3: { left: "Ignoring the frame colour, wheel size and basket to form a model of a bicycle", right: "Abstraction" }, p4: { left: "Writing pseudocode that checks features step by step to identify a bicycle", right: "Algorithm" } },
    explanation: "In the bicycle study, decomposition breaks down the components, pattern recognition looks at similarities in function, abstraction ignores specific decorations, and the algorithm arranges the checking steps.",
  },
  "f4-1.1.1-q03": {
    prompt: "Your class is running a Campaign to Reduce Electricity Use at school. Match the following actions with the correct computational thinking technique.",
    pairs: { p1: { left: "Breaking the electricity audit down by classroom block, computer lab, canteen and office", right: "Decomposition Technique" }, p2: { left: "Finding that fans and lights are often left on during recess in almost every classroom", right: "Pattern Recognition" }, p3: { left: "Setting aside the brand of lights and the wall colour, and focusing on the number of hours the switches are on", right: "Abstraction" }, p4: { left: "Preparing a schedule of steps for the class monitor to turn off the switches at the end of every session", right: "Algorithm" } },
    explanation: "The problem of rising electricity bills is managed systematically when it is broken down by location, the pattern of waste is identified, the main factors are abstracted, and rules of action are set.",
  },
  "f4-1.1.1-q04": {
    prompt: "Match the following basic programming and problem-solving terms with their descriptions.",
    pairs: { p1: { left: "Central Processing Unit (CPU)", right: "The computer hardware component that executes the instructions it receives" }, p2: { left: "Syntax", right: "The specific writing rules a computer needs in order to execute instructions correctly" }, p3: { right: "A representation of a problem or general idea formed after the abstraction process" }, p4: { right: "The founding figure who interpreted the concept of computational thinking" } },
    explanation: "Programmers translate problem solutions into algorithms and programming language syntax so that they can be executed by the CPU.",
  },
  "f4-1.1.1-q05": {
    prompt: "Match each benefit of using problem-solving strategies with an example situation.",
    pairs: { p1: { left: "Improving thinking skills", right: "Critically analysing various alternative paths before making a decision" }, p2: { left: "Encouraging self-directed learning", right: "Exploring the cause of an error on your own and trying new approaches without depending entirely on others" }, p3: { left: "Helping to develop a concept", right: "Developing the basic idea of daily calorie calculation into the design of a nutrition application" }, p4: { left: "Creating two-way communication", right: "Discussing and exchanging feedback among team members while drawing up a solution plan" } },
    explanation: "The four main needs for strategic problem solving are improving thinking skills, encouraging self-directed learning, helping to develop concepts, and creating two-way communication.",
  },
  "f4-1.1.1-q06": {
    prompt: "Which of the following is NOT a benefit of using strategies in problem solving according to the Computer Science syllabus?",
    options: { a: "Eliminating program testing", b: "Improving thinking skills", c: "Encouraging self-directed learning", d: "Creating two-way communication" },
    explanation: "Problem-solving strategies improve thinking skills, self-directed learning, concept development and two-way communication, but testing must still be carried out.",
  },
  "f4-1.1.1-q07": {
    prompt: "When building a model of a bicycle, Amir keeps the features of two wheels, handlebars and pedals but ignores the pink colour and the basket on the handlebars. What technique is Amir using?",
    options: { a: "Abstraction", b: "Decomposition Technique", c: "Pattern Recognition", d: "Syntax Compilation" },
    explanation: "Abstraction filters and keeps the important general characteristics to form a model of the problem while setting aside specific characteristics such as the colour or basket.",
  },
  "f4-1.1.1-q08": {
    prompt: "What is the effect if a student fails to abstract general characteristics from specific characteristics when solving a bicycle design problem?",
    options: { a: "The solution model becomes inaccurate because it is tied to specific characteristics such as having a basket", b: "The problem becomes impossible to break down into small parts", c: "The model becomes more accurate and suitable for all types of bicycles because it keeps all the decorative details", d: "The CPU will fix the specific characteristics automatically without instructions from the programmer" },
    explanation: "Without proper abstraction, specific characteristics are treated as compulsory, producing a solution that is narrow or inaccurate for representing the general problem.",
  },
  "f4-1.1.1-q09": {
    prompt: "Siti uses the Waze app to plan the shortest, congestion-free journey from KL Sentral to KLCC, then drives by following the turn-by-turn instructions. Which is the correct matching of concepts?",
    options: { a: "Planning the journey is computational thinking; following step-by-step instructions is programming", b: "Planning the journey is programming; following step-by-step instructions is abstraction", c: "Both are syntax errors in the navigation system", d: "Following step-by-step instructions is the decomposition technique only" },
    explanation: "Planning the choice of the optimum route involves computational thinking, while carrying out a sequence of step-by-step instructions is in line with the concept of programming.",
  },
  "f4-1.1.1-q10": {
    prompt: "Before winning a Pacman game, a player identifies the items to be eaten, the safe paths, the obstacles to avoid and how to destroy the enemies. Why is this breakdown important before writing the algorithm?",
    options: { a: "So that the complex problem is understood in small parts that are easy to manage", b: "So that all the game's background colours are stored as compulsory features of the model", c: "So that the computer can write the game's objectives itself without any syntax", d: "So that the evaluation step does not need to be carried out after the game ends" },
    explanation: "The decomposition technique breaks a complex system or game into small, manageable aspects so that the way to solve it is clearly understood.",
  },
  "f4-1.1.1-q11": {
    prompt: "What does **problem** mean in the topic Problem Solving Strategies?",
    options: { a: "A spelling mistake found by the compiler while program code is written", b: "A set of instruction steps arranged to get a certain result", c: "A doubt, an unwanted situation, a challenge or an opportunity in life", d: "The rules a computer needs to carry out instructions correctly" },
    explanation: "A problem is not only something bad. The textbook defines it as a doubt, an unwanted situation, a challenge and also an **opportunity** faced in a person's life.",
  },
  "f4-1.1.1-q12": {
    prompt: "Dina studies every detail of the complaints about the slow lab Internet until she finds a way to restore it. What is this whole process called?",
    options: { a: "Code translation", b: "Problem solving", c: "Abstraction", d: "Pattern recognition" },
    explanation: "Problem solving is the process of studying the details of a problem to get a solution. Abstraction and pattern recognition are only two techniques that can help the process.",
  },
  "f4-1.1.1-q13": {
    prompt: "What can we do with the help of **computational thinking** when we face a complex problem?",
    options: { a: "Understand the problem and develop a reasonable solution", b: "Leave every decision to the computer without understanding the problem", c: "Avoid the problem so that no algorithm has to be built at all", d: "Memorise an old solution and use it for every new problem" },
    explanation: "Computational thinking helps us **understand** a complex problem first, then **develop a reasonable solution**. The way to solve it must be clear before a computer is used.",
  },
  "f4-1.1.1-q14": {
    prompt: "Hakim writes an algorithm for making coffee:\n1. Boil water\n2. Put coffee powder into a cup\n3. Pour the hot water\n4. Stir\n\nHis brother stirs the cup first and only then pours the water. Which feature of an algorithm does his brother not follow?",
    options: { a: "Instructions are written in the Java programming language", b: "Instructions can be carried out in any order a person likes", c: "Instructions keep all specific features such as the cup's colour", d: "Instructions are carried out in the planned order" },
    explanation: "In an algorithm, every instruction is identified and carried out in the planned order. When step 4 is done before step 3, the result is not what was wanted.",
  },
  "f4-1.1.1-q15": {
    prompt: "The Computer Club wants to build a book-loan app for the school resource centre. Match each task with the computational thinking technique used.",
    pairs: { p1: { left: "Dividing the app into register, borrow and return parts", right: "Decomposition" }, p2: { left: "Finding that every loan has a borrower's name, a title and a date", right: "Pattern Recognition" }, p3: { left: "Ignoring the colour of the book covers, then building a loan record model", right: "Abstraction" }, p4: { left: "Writing the steps to borrow a book one by one from start to end", right: "Algorithm" } },
    explanation: "Decomposition breaks up the problem, pattern recognition finds similarities, abstraction ignores specific features to form a model, and an algorithm sets out the solution step by step.",
  },
  "f4-1.1.1-q16": {
    prompt: "Every day we make choices, for example choosing the route to school. Which skill is much needed so that a person is able to plan problem solving strategies?",
    options: { a: "Fast typing skill", b: "Decision-making skill", c: "Diagram drawing skill", d: "Skill in memorising keywords" },
    explanation: "Planning a strategy means choosing the best way out of several ways. That is why decision-making skill is much needed.",
  },
  "f4-1.1.2-q01": {
    prompt: "Separate each of the following items from a software development project according to the three characteristics of effective problem solving.",
    buckets: { kos: "Cost", masa: "Time", sumber: "Resources" },
    cards: { c1: "Spending on the monthly salaries of the project's programmers", c2: "Payment for server maintenance and software licences", c3: "The start date and expected completion date of the project in the Gantt Chart", c4: "The duration for carrying out each activity so that it is not late", c5: "A team of skilled software engineers and database designers", c6: "The organisation's computer hardware and network equipment" },
    explanation: "The effectiveness of problem solving is evaluated on three main characteristics, namely Cost (spending of money/maintenance), Time (schedule & completion period), and Resources (human, financial, technological).",
  },
  "f4-1.1.2-q02": {
    prompt: "Classify the following project expenses as Direct Cost or Indirect Cost.",
    buckets: { langsung: "Direct Cost", taklangsung: "Indirect Cost" },
    cards: { c1: "Salaries of the programmers who write the project's application code", c2: "Wages of a software tester assigned specifically to the project's modules", c3: "Purchase of hardware components specifically for the project's system", c4: "The cost of security for the company's office building", c5: "General monthly telephone bills for office administration", c6: "Payment for cleaning and utilities in the company's lobby area" },
    explanation: "Direct costs involve project activities directly (such as the salaries of project workers), while indirect costs involve general support activities such as security costs and telephone bills.",
  },
  "f4-1.1.2-q03": {
    prompt: "Compare the features of the following project management tools and place them in the Gantt Chart or PERT Chart category.",
    buckets: { gantt: "Gantt Chart", pert: "PERT Chart" },
    cards: { c1: "A list of activities on the left and a time scale at the top", c2: "Each activity is represented by the length of one bar according to its start and end dates", c3: "Shows overlapping project activities at a glance", c4: "Shows the flow of the sequence of tasks to be carried out in the project", c5: "Determines the minimum time and maximum time for carrying out project activities" },
    explanation: "A Gantt Chart uses horizontal bars to show the schedule and the overlap of activities over time, while a PERT Chart shows the sequence of tasks and the minimum and maximum time for carrying them out.",
  },
  "f4-1.1.2-q04": {
    prompt: "Classify the following examples of an organisation's assets as Financial Resources, Human Resources or Technological Resources.",
    buckets: { kewangan: "Financial Resources", manusia: "Human Resources", teknologi: "Technological Resources" },
    cards: { c1: "A capital allocation fund of RM50,000 for project development", c2: "A cash sponsorship fund for implementing the system", c3: "The project manager and the team of Java programmers", c4: "The officer who monitors activity scheduling", c5: "The NetBeans IDE software and a cloud database", c6: "A high-speed server computer and a fibre optic network" },
    explanation: "Project resources include financial resources (allocated money/funds), human resources (staff and expertise), and technological resources (hardware and software).",
  },
  "f4-1.1.2-q05": {
    prompt: "Decide whether the following project situations describe Normal Duration or Crashing Cost.",
    buckets: { normal: "Normal Duration Project", cepat: "Crashing Cost" },
    cards: { c1: "The project is completed within the original planned time and cost allocation", c2: "The existing number of workers is kept according to the usual 4-month schedule", c3: "Maximum effort is mobilised to complete the project in the shortest time", c4: "Adding new programmers because the completion period is shortened to 1 month", c5: "The total cost rises when the project duration is reduced drastically" },
    explanation: "A normal duration project keeps to the original time and cost, while the crashing cost rises when the project duration is shortened because additional resources are needed, such as more workers.",
  },
  "f4-1.1.2-q06": {
    prompt: "What happens to the crashing cost when the time taken to complete a project is reduced?",
    options: { a: "The crashing cost will increase", b: "The crashing cost will decrease proportionally", c: "The crashing cost becomes zero because the project finishes early", d: "There is no change in cost or human resources" },
    explanation: "Completing a project in the shortest time requires maximum effort such as overtime pay or additional workers, so the crashing cost increases as the time decreases.",
  },
  "f4-1.1.2-q07": {
    prompt: "Which of the following information CAN be seen at a glance from a Gantt Chart?",
    options: { a: "The activities, their duration, overlapping activities, and the project's start and end dates", b: "Syntax errors in the Java code written by the programmers", c: "The company's total electricity bills and monthly telephone bills throughout the project", d: "The capacity in bytes of each variable in computer memory" },
    explanation: "A Gantt Chart shows the list of activities, the start and end time of each activity, the duration, overlapping activities, and the expected start and end of the whole project.",
  },
  "f4-1.1.2-q08": {
    prompt: "What is the chain effect when a project suffers from a shortage of resources (such as a shortage of skilled staff or materials)?",
    options: { a: "The project is completed late, and the project cost then increases", b: "The project can be completed faster at a lower cost", c: "The project is delayed but the overall project cost is sure to fall", d: "The PERT Chart no longer needs a sequence of tasks" },
    explanation: "A shortage of resources will slow down project activities, and any delay in completing the project will increase the overall cost.",
  },
  "f4-1.1.2-q09": {
    prompt: "A programmer needs 4 months to complete a student attendance module but will take 3 months of maternity leave during that period. What is the most appropriate resource management action for the project manager to take?",
    options: { a: "Redistribute the tasks or appoint a replacement according to the Gantt Chart", b: "Stop the whole project for 3 months without informing the customer", c: "Remove the testing step so that the module is handed over straight away without checking", d: "Change all the direct costs into office security costs" },
    explanation: "Careful resource scheduling, including handing over the code/documentation before the leave and redistributing tasks to other skilled staff or a replacement according to the priorities in the Gantt Chart, ensures that the project is completed on schedule with costs under control.",
  },
  "f4-1.1.2-q10": {
    prompt: "Which of the following is a recommended step in scheduling project resources to avoid a shortage of resources?",
    options: { a: "Using a queue system based on priority and appointing a monitoring officer", b: "Starting all projects at the same time without considering the financial resources available", c: "Leaving resource management entirely to the system's end users", d: "Avoiding any activity scheduling until the project is almost over" },
    explanation: "Resource scheduling requires monitoring by an officer/unit, a queue system based on project priority, careful management of existing resources/finances, and balanced activity scheduling.",
  },
  "f4-1.1.2-q11": {
    prompt: "Who is responsible for planning project resources, and what is the purpose of good resource planning?",
    options: { a: "The management; to increase the number of overlapping activities", b: "The app users; to get the optimum result", c: "The app users; to shorten the list of activities in the Gantt chart", d: "The management; to get the optimum result" },
    explanation: "Resource planning is the responsibility of **the management**. Financial, human and technology resources are planned well so that the **optimum** result is obtained.",
  },
  "f4-1.1.2-q12": {
    prompt: "The school cooperative is planning a Sale Day project. Sort each detail into the **cost**, **time** or **resources** aspect.",
    buckets: { kos: "Cost", masa: "Time", sumber: "Resources" },
    cards: { c1: "Tent rental at RM400", c2: "Poster printing charge of RM60", c3: "Preparation must be finished within two weeks", c4: "The sale starts on 3 March and ends on 5 March", c5: "Eight cooperative members as helpers", c6: "Two laptops owned by the school" },
    explanation: "Cost is the price that must be paid. Time is the period set for completion. Resources are the staff, materials and assets the organisation can use.",
  },
  "f4-1.1.2-q13": {
    prompt: "The Gantt chart below shows a project to build a club website. Which two activities **overlap**?",
    options: { a: "Gather information and Write content", b: "Build pages and Test the website", c: "Write content and Build pages", d: "Gather information and Test the website" },
    explanation: "The `Tulis kandungan` bar covers February and March, while the `Bina halaman` bar covers March and April. Both run in March, so the activities overlap.",
  },
  "f4-1.1.2-q14": {
    prompt: "Sort the statements about project resources into **resource scheduling steps** or **effects of a lack of resources**.",
    buckets: { langkah: "Resource scheduling step", kesan: "Effect of a lack of resources" },
    cards: { c1: "An officer or unit monitors the resource scheduling", c2: "Projects line up by priority in a queue system", c3: "Activities are scheduled to be balanced throughout the project", c4: "The project becomes slow to finish", c5: "The project cost also goes up" },
    explanation: "Resource scheduling is done **before** a problem happens to avoid a shortage. If there are still not enough resources, the project is delayed and its cost goes up.",
  },
  "f4-1.1.2-q15": {
    prompt: "The project committee is discussing the **cost** aspect only. Which question is suitable to raise?",
    options: { a: "Will that spending increase productivity?", b: "When will each activity start and end?", c: "Who will monitor the resource scheduling?", d: "Which activities overlap in February?" },
    explanation: "The three cost questions are: how much does the project cost, will the cost increase **productivity**, and can the cost solve the problem. The other options are about time or resources.",
  },
  "f4-1.1.2-q16": {
    prompt: "An app project is planned to finish in 6 months at a cost of RM30 000. The client wants it finished in 3 months, so the manager adds more workers. Which cost prediction is reasonable?",
    options: { a: "More than RM30 000", b: "Exactly RM15 000", c: "Stays at RM30 000", d: "Between RM15 000 and RM30 000" },
    explanation: "Crashing cost **increases** when the project duration decreases. Extra workers must be paid so that the project finishes earlier, so the cost goes above the original plan.",
  },
  "f4-1.1.2-q17": {
    prompt: "After an exhibition project ended, it was found that a lot of paper, paint and manpower had been wasted. What should have been done to avoid this kind of waste of resources?",
    options: { a: "Cut the project duration by half", b: "Add staff at the last minute", c: "Plan carefully", d: "Delay all purchases until the project ends" },
    explanation: "Waste of resources can be avoided with **careful planning**, that is by knowing which resources are needed before the project runs.",
  },
  "f4-1.1.3-q01": {
    prompt: "Rearrange all eight steps in the generic model of the Problem-Solving Process from the first step to the eighth step.",
    steps: { s1: "Collecting and analysing data", s2: "Determining the problem", s3: "Generating ideas: eliminating obstacles", s4: "Generating solutions", s5: "Determining the action", s6: "Implementing the solution", s7: "Making an evaluation", s8: "Making improvements" },
    explanation: "The eight problem-solving processes begin with collecting & analysing data, determining the problem, generating ideas (eliminating obstacles), generating solutions, determining the action, implementing the solution, making an evaluation, and making improvements.",
  },
  "f4-1.1.3-q02": {
    prompt: "Arrange the four early phases of the problem-solving process that come before the best choice is implemented.",
    steps: { s1: "Collecting data about the cause, scope and effect of the problem", s2: "Identifying the most important problem and the secondary problem", s3: "Listing initial ideas while filtering and eliminating obstacles", s4: "Drafting a list of suitable solution plans" },
    explanation: "Data must be collected first to determine the main problem, followed by generating ideas to eliminate obstacles before drafting a list of solutions.",
  },
  "f4-1.1.3-q03": {
    prompt: "Arrange the four final phases of the problem-solving process that come after the list of solutions has been generated.",
    steps: { s1: "Determining the best action from the list of solution ideas", s2: "Implementing the solution using the chosen tools and techniques", s3: "Evaluating whether the result reaches a satisfactory level", s4: "Making improvements to the weaknesses that still exist" },
    explanation: "After generating solutions (step 4), we choose the best action (step 5), implement it (step 6), evaluate the impact (step 7), and improve (step 8).",
  },
  "f4-1.1.3-q04": {
    prompt: "Based on the case study of a complaint about road humps on Jalan Maju to the Sandakan Municipal Council (MPS), arrange the MPS officer's actions in the order of the problem-solving process.",
    steps: { s1: "Examining the complaint letter stating that there are 9 humps and that 5 accidents have occurred", s2: "Determining the related issues such as congestion, stagnant water, slow ambulances and accidents", s3: "Filtering the complaints and suggesting warning signs, repairing the drains and reducing the humps", s4: "Discussing with residents and choosing to install warning signs and flashing lights first", s5: "Installing the warning signs and flashing light poles with the allocated cost and resources", s6: "Evaluating whether the accident rate on Jalan Maju has fallen and making improvements if needed" },
    explanation: "The MPS officer begins by analysing the complaint letter (step 1), determining the problem (step 2), generating ideas & solutions (steps 3 to 4), determining the action (step 5), implementing it (step 6), and evaluating & improving (steps 7 to 8).",
  },
  "f4-1.1.3-q05": {
    prompt: "Arrange the following self-check questions in the order of the steps in the problem-solving process from beginning to end.",
    steps: { s1: "How far does the problem have an effect and when does it need to be solved?", s2: "Is this problem the most important problem?", s3: "Is this choice of action the best compared with the other choices?", s4: "Can this action be carried out successfully using the chosen tools?", s5: "Is the result achieved satisfactory and what improvements can be suggested?" },
    explanation: "The guiding questions move from the scope/duration of the effect (step 1), the main problem (step 2), choosing the action (step 5) and implementation (step 6), through to evaluation & improvement (steps 7 to 8).",
  },
  "f4-1.1.3-q06": {
    prompt: "What is the FIRST step in the generic model of the eight problem-solving processes?",
    options: { a: "Collecting and analysing data", b: "Determining the problem", c: "Implementing the solution", d: "Determining the action" },
    explanation: "Before the main problem can be determined accurately, data about the causes, effects and scope of the situation must first be collected and analysed.",
  },
  "f4-1.1.3-q07": {
    prompt: "What is the main focus of step 5, 'Determining the action'?",
    options: { a: "Choosing the best solution by taking cost, time and resources into account", b: "Collecting questionnaires from users to find the cause of the problem", c: "Evaluating whether the solution already implemented has reached its target", d: "Identifying side problems before understanding the main problem" },
    explanation: "In the step of determining the action, the team evaluates the list of solutions generated and chooses the most suitable action to be implemented first.",
  },
  "f4-1.1.3-q08": {
    prompt: "After carrying out the solution step, the project team finds during the 'Making an evaluation' phase that the result is still NOT satisfactory and has failed to solve the problem. What is the appropriate action?",
    options: { a: "Look for other actions or new ideas for improvement", b: "Close the project immediately and ignore the users' problem", c: "Change the original data so that it looks as if the problem has been solved", d: "Delete all the evaluation records so that no weaknesses are detected" },
    explanation: "If the evaluation finds that the level of effectiveness is not satisfactory, the problem solver needs to look for other actions or put forward discussion and new ideas in the improvement phase.",
  },
  "f4-1.1.3-q09": {
    prompt: "The school discipline committee is checking the monthly attendance records of Form 4 students to see how often and when truancy occurs. Which step does this activity belong to?",
    options: { a: "Collecting and analysing data", b: "Implementing the solution", c: "Making an evaluation", d: "Making improvements" },
    explanation: "Checking attendance records to understand the causes and scope of truancy is the process of collecting and analysing data (step 1).",
  },
  "f4-1.1.3-q10": {
    prompt: "What is the difference between the step 'Generating solutions' (step 4) and 'Implementing the solution' (step 6)?",
    options: { a: "Generating solutions plans the steps, while implementing the solution carries them out", b: "Generating solutions is done after the evaluation, while implementing the solution is done at the start of the project", c: "Both steps do the same thing without needing to choose an action", d: "Generating solutions involves only hardware, while implementing the solution involves only questionnaire papers" },
    explanation: "Step 4 drafts proposed solution plans, step 5 chooses the best action, and step 6 actually implements it using the tools and techniques that have been set.",
  },
  "f4-1.1.3-q11": {
    prompt: "What do the suitable steps in the problem solving process depend on?",
    options: { a: "The brand of computer the pupil uses", b: "The number of members in the group", c: "The length of the report to hand in to the teacher", d: "The type of problem to be solved" },
    explanation: "The problem solving process uses steps that suit the **type of problem**. The generic model of eight processes is used as a guide.",
  },
  "f4-1.1.3-q12": {
    prompt: "The eight-process problem solving model is called a **generic** model. What does that word mean for this model?",
    options: { a: "A special model that suits only one problem", b: "A general model that can guide many kinds of problems", c: "A model whose steps can be arranged in any order", d: "A model produced by a computer without human help" },
    explanation: "Generic means **general**. So this model is a guide for different problems, even though the details of the work in each step differ.",
  },
  "f4-1.1.3-q13": {
    prompt: "Pupils of a school are often late for class after recess because the canteen queue is too long. Arrange the prefects' actions according to the problem solving process.",
    steps: { s1: "Record the queue length and the waiting time every day", s2: "Identify that having a single payment counter is the main problem", s3: "List ideas such as a second counter, coupons and staggered recess", s4: "Choose the use of coupons as the best idea", s5: "Sell and use the food coupons in the canteen", s6: "Check whether the waiting time has dropped" },
    explanation: "Data is collected first, then the main problem is decided, ideas are generated, and the best action is chosen and carried out. Evaluation can only be done after the solution has been carried out.",
  },
  "f4-1.1.3-q14": {
    prompt: "Aina's team has a list of four ideas to reduce plastic waste in the canteen. Today they compare the ideas and pick the best one. Which process are they doing?",
    options: { a: "Generating ideas", b: "Carrying out the solution", c: "Determining the problem", d: "Deciding the action" },
    explanation: "Deciding the action means making the **best choice** from the list of ideas already made. The ideas were generated earlier and have not been carried out yet.",
  },
  "f4-1.1.3-q15": {
    prompt: "A new attendance card system works and the result is satisfactory. However, pupils suggest that the card should also show the class name, so the project team adds that feature. Which process does adding the feature show?",
    options: { a: "Making an evaluation", b: "Making improvements", c: "Collecting and analysing data", d: "Generating ideas and removing obstacles" },
    explanation: "Evaluation checks whether the result is satisfactory. After that, any remaining shortcoming is improved as needed in the process of **making improvements**.",
  },
  "f4-1.1.3-q16": {
    prompt: "Arrange the questions asked by the school bus app team according to the order of the problem solving process.",
    steps: { s1: "How far does the late bus affect the pupils?", s2: "Between lateness and crowded buses, which is the main problem?", s3: "What ideas can be listed to overcome the lateness?", s4: "Among all the ideas in the list, which one should be chosen?", s5: "Does the app now in use give a satisfactory result?", s6: "What improvements can be suggested for the app?" },
    explanation: "The question about the effect comes when collecting data, followed by the main problem, ideas and the best choice. Questions about results and improvements only fit after the solution has been carried out.",
  },
  "f4-1.1.3-q17": {
    prompt: "Besides helping pupils solve problems, what else does **programming** contribute to the way pupils think?",
    options: { a: "Helps them think creatively and innovatively", b: "Lets the evaluation process be left out", c: "Makes all problems the same type with the same steps", d: "Replaces the pupils' thinking with the computer's thinking" },
    explanation: "Programming helps pupils think **creatively and innovatively**, solve problems and carry out all the processes correctly. Pupils still have to think for themselves.",
  },
  "f4-1.2-b01": {
    prompt: "Match each concept in the Algorithm subtopic with its correct description.",
    pairs: { p1: { left: "Desk-checking", right: "A technique of testing the logic of an algorithm manually using paper and pencil before coding" }, p2: { left: "Logic error", right: "An error that comes from the algorithm, such as a wrong formula or incomplete output" }, p3: { left: "Syntax error", right: "An error from carelessness in the grammar of the programming language, detected by the compiler" }, p4: { left: "Run-time error", right: "An error while the program is running, such as division by zero or an infinite loop" } },
    explanation: "Distinguishing between desk-checking, logic errors, syntax errors and run-time errors helps programmers prevent bugs from the algorithm design stage.",
  },
  "f4-1.2-b02": {
    prompt: "Classify the following algorithm extracts according to the three programming control structures.",
    buckets: { urutan: "Sequence Control Structure", pilihan: "Selection Control Structure", ulangan: "Repetition Control Structure" },
    cards: { c3: "JIKA kos_kereta < harga_tiket_bas MULA_JIKA ... JIKA_TIDAK ...", c4: "JIKA nombor % 2 == 0 MULA_JIKA OUTPUT \"Even\" TAMAT_JIKA", c5: "SELAGI kiraan < 5 MULA_SELAGI INPUT nombor ... TAMAT_SELAGI", c6: "The True arrow from the condition rhombus goes back up to the condition node" },
    explanation: "Sequence carries out statements linearly one by one, Selection branches according to the JIKA condition, and Repetition repeats the block as long as (SELAGI) the condition is still True.",
  },
  "f4-1.2-b03": {
    prompt: "Arrange the pseudocode to receive and add up 5 numbers using a repetition control structure, then display their average (Formative Exercise 1.2 Question 8).",
    steps: { s4: "  INPUT nombor", s5: "  jumlah = jumlah + nombor", s9: "PAPAR purata AND TAMAT" },
    explanation: "The variables `jumlah` and `bil` are initialised to 0 before the loop `SELAGI bil < 5`. Inside the loop, `INPUT nombor` must come before `jumlah = jumlah + nombor`, while `bil = bil + 1` can be placed anywhere in the loop body because `bil` is only tested in the SELAGI condition. After 5 rounds, `purata = jumlah / 5` is calculated and displayed.",
  },
  "f4-1.2-b04": {
    prompt: "Arrange the four systematic steps of algorithm testing (desk-checking) in the correct order.",
    steps: { s1: "Identify the Expected Output through manual calculation without the algorithm", s2: "Determine the Actual Output by tracing the algorithm level table using the test input", s3: "Compare the Actual Output with the Expected Output", s4: "Analyse the cause of any discrepancy and correct the error in the algorithm" },
    explanation: "Algorithm testing begins with determining the Expected Output, tracing the Actual Output, comparing the two, and correcting the algorithm if they differ.",
  },
  "f4-1.2-b05": {
    prompt: "This algorithm is meant to calculate the net area of a room's walls to be painted (not including the area of a window), but the painting cost obtained is too expensive. Tap the line that has the logic error.",
    explanation: "The window is not painted, so its area must be subtracted from the wall: `luas_dicat = luas_dinding - luas_tingkap`, not added (`+`).",
  },
  "f4-1.2-b06": {
    prompt: "This algorithm compares the cost of driving a car with the price of a bus ticket from Kemaman to Kuantan, but its suggestion messages are the wrong way round! Tap the condition line that has the wrong relational operator.",
    lines: { "4": "  PAPAR \"Driving a car saves more money\"", "7": "  PAPAR \"Taking the bus saves more money\"" },
    explanation: "Driving a car saves more money only when `kos_kereta < harga_tiket_bas`. Using the operator `>` causes the suggestion to drive a car to appear when the car cost is more expensive.",
  },
  "f4-1.2-b07": {
    prompt: "Trace the algorithm below carefully. What is the final value displayed on line 7?",
    explanation: "Line 2: 40 → Line 3: 40/4 = 10 → Line 4: 10+15 = 25 → Line 5: 25*2 = 50 → Line 6: 50-8 = 42 → Line 7 displays `42`.",
  },
  "f4-1.2-b08": {
    prompt: "If the input `bil_tiket = 4` is entered for an online purchase of Zoo Taiping tickets, what is the `jumlah_bayar` displayed?",
    explanation: "`jumlah = 4 * 15 = 60`. Since `60 >= 50` is True, `potongan = 10`. So `jumlah_bayar = 60 - 10 = 50`.",
  },
  "f4-1.2-b09": {
    prompt: "Complete the Java code in the space `____` to translate the statement `PAPAR \"Jumlah: \" + jumlah` without moving to a new line after printing.",
    explanation: "`System.out` is Java's standard output stream for displaying text on the console screen, while `System.in` is used for the keyboard input stream.",
  },
  "f4-1.2-b10": {
    prompt: "While checking the efficiency of an algorithm, you find that the condition in the selection control structure `JIKA` always produces only the result 'True' every time for any input at all. What correction does the textbook recommend?",
    options: { a: "Remove the branch that is never reached and change to a sequence control structure", b: "Add five more nested JIKA_TIDAK blocks so that the code becomes longer", c: "Change the selection structure to a SELAGI loop so that it repeats without stopping", d: "Leave the unused statements because they speed up CPU execution" },
    explanation: "According to the guide on correcting inefficient algorithms, unused statements should be removed; if the selection condition is always True (or always False), the redundant branch is removed and changed to a sequence control structure.",
  },
  "f4-1.2-b11": {
    prompt: "Determine the TRUE statement based on Formative Exercise 1.2 in the textbook.",
    options: { a: "Logic errors come from algorithm errors and from failing to meet the design criteria", b: "Algorithm testing is only done after all the Java code has been written and compiled", c: "Syntax errors come directly from algorithm errors in the flowchart", d: "The rhombus symbol is used to represent the beginning and end of an algorithm" },
    explanation: "Algorithm testing is done before the Java code is written; syntax errors do NOT come from the algorithm, instead logic errors come from algorithm errors, including failing to meet the criteria.",
  },
  "f4-1.2-b12": {
    prompt: "Match each algorithm error with the way to fix it.",
    pairs: { p1: { left: "Hard to understand", right: "Use simple, short and consistent language" }, p2: { left: "Incomplete", right: "Add pseudocode lines for the missing function" }, p3: { left: "Not efficient", right: "Remove statements that are not used at all" }, p4: { left: "Does not meet the criteria", right: "Check the expressions, line order and value assignments" } },
    explanation: "Identify the type of error first, then choose the fix. For example, an obtained output that differs from the expected output shows that the algorithm does not meet the criteria.",
  },
  "f4-1.2-b13": {
    prompt: "Arrange the work of producing an algorithm in the textbook's order.",
    steps: { s1: "Identify the input, the goal of the process and the output of the problem", s2: "Write general instructions to process the input into the output", s3: "Judge whether each general instruction is clear and can be carried out", s4: "Refine the general instructions that are still unclear", s5: "Make sure the last instruction produces the required output" },
    explanation: "The problem is analysed first, general instructions are written, their clarity is judged, and unclear ones are refined. The last instruction produces the output, which is the algorithm's limit.",
  },
  "f4-1.2-b14": {
    prompt: "This algorithm should read 3 marks, but it stops after only 2 marks. The starting value `bil = 1` is correct. Tap the line with the error.",
    explanation: "With `bil` starting at 1, the condition `bil < 3` is Benar (true) only for 1 and 2. The correct condition is `bil <= 3` so that the block repeats three times.",
  },
  "f4-1.2-b15": {
    prompt: "A player earns points through the algorithm below. What value is shown on line 11?",
    explanation: "The loop repeats three times, so `mata` = 5 + 5 + 5 = 15. Because 15 > 12 is Benar (true), a bonus of 10 is added and `mata` becomes 25.",
  },
  "f4-1.2-b16": {
    prompt: "Select ALL the correct statements about **pseudocode**.",
    options: { a: "Can be carried out directly by a computer", b: "Written in everyday human language", c: "Each instruction goes on a new numbered line", d: "Uses a graphic symbol for each instruction", e: "Is not a computer programming language" },
    explanation: "Pseudocode is written in everyday language and numbered, but it is not a programming language. Graphic symbols are used in flowcharts.",
  },
  "f4-1.2-b17": {
    prompt: "Sort these situations by the type of program error.",
    buckets: { sin: "Syntax error", log: "Logic error", lar: "Run-time error" },
    cards: { c1: "The compiler reports a missing `;`", c2: "The keyword `public` is written as `pulbic`", c3: "Two outputs are needed, but only one is shown", c4: "The area is worked out using the circumference formula", c5: "The program divides a number by zero", c6: "The program stops responding while it is running" },
    explanation: "Syntax errors are found by the compiler. Logic errors give a wrong function or output. Run-time errors appear while the program is running.",
  },
  "f4-1.2-b18": {
    prompt: "Aishah is drawing a flowchart. Match each content with the node shape she must draw.",
    pairs: { p1: { right: "Parallelogram" }, p2: { right: "Rectangle" }, p3: { right: "Rhombus" }, p4: { left: "A link to a separate part of the flowchart", right: "Small circle" } },
    explanation: "Input and output use a parallelogram, calculations use a rectangle, conditions use a rhombus, and a small circle joins separate parts of a flowchart.",
  },
  "f4-1.2.1-q01": {
    prompt: "A piece of software asks for the user's year of birth to calculate and display their age. Separate the following elements according to an Input-Process-Output (IPO) analysis.",
    buckets: { proses: "Process" },
    cards: { c1: "The year of birth entered by the user", c2: "Getting the current year from the computer system", c3: "Calculating umur = tahun_semasa - tahun_kelahiran", c4: "Subtracting the year of birth from the current year", c5: "The user's age displayed on the screen" },
    explanation: "The user only enters tahun_kelahiran (year of birth), so that is the Input. Getting tahun_semasa (current year) from the computer system and subtracting the two years are Process steps. The age displayed on the screen is the Output.",
  },
  "f4-1.2.1-q02": {
    prompt: "Classify the following algorithm instruction words into the Input node group or the Output node group.",
    buckets: { in: "Input Node Words", out: "Output Node Words" },
    cards: { c1: "BACA (read)", c3: "DAPATKAN (get)", c4: "PAPAR (display)", c5: "CETAK (print)", c6: "LAPORKAN (report)" },
    explanation: "The common words for an input node are baca (read), input or dapatkan (get); while for an output node they are papar (display), cetak (print), tulis (write), output or laporkan (report).",
  },
  "f4-1.2.1-q03": {
    prompt: "Match the following functions or geometric shapes to the correct category of standard Flowchart symbol.",
    buckets: { terminal: "Start / End Terminal (Capsule)", io: "Input / Output (Parallelogram)", proses: "Process (Rectangle)", syarat: "Condition (Rhombus)" },
    cards: { c1: "Marks the beginning and end of the algorithm in a flowchart", c2: "Reads user data or displays results on the screen", c3: "Carries out a mathematical expression or value assignment", c4: "Tests a condition with 1 incoming arrow and 2 outgoing arrows", c5: "Represents the statement jumlah = nombor1 + nombor2", c6: "Represents the statement INPUT jejari" },
    explanation: "The standard flowchart symbols use a capsule for the Start/End Terminal, a parallelogram for Input/Output, a rectangle for Process, and a rhombus for Condition.",
  },
  "f4-1.2.1-q04": {
    prompt: "Compare the following features of algorithm representations and separate them into Pseudocode or Flowchart.",
    buckets: { pseudo: "Pseudocode", carta: "Flowchart" },
    cards: { c1: "Written in everyday human language following line sequence numbers", c2: "Uses paired keywords such as MULA and TAMAT in a list of lines", c3: "Uses standard graphic symbols to represent instruction nodes", c4: "Connects nodes using connecting lines with arrows showing the flow of activities", c5: "Uses a small circle symbol to connect separated parts" },
    explanation: "Pseudocode describes the steps of an algorithm using everyday language text with serial numbers, while a flowchart represents it graphically using nodes and flow arrows.",
  },
  "f4-1.2.1-q05": {
    prompt: "An application calculates a worker's net income based on the number of hours worked, the hourly wage and the SOCSO (PERKESO) deduction. Classify the following details according to an IPO Chart.",
    buckets: { proc: "Process" },
    cards: { c1: "The number of hours worked and the hourly wage rate", c2: "The value of the SOCSO (PERKESO) contribution deduction", c5: "The display of the total gross income and net income on the screen" },
    explanation: "The raw data (hours worked, hourly wage, SOCSO deduction) are the Input; the formula calculations are the Process; the display of gross pay and net pay is the Output.",
  },
  "f4-1.2.1-q06": {
    prompt: "What are the three compulsory characteristics that a good algorithm must have?",
    options: { a: "Clear details, can be carried out, and has limits", b: "Written in Java code, has no time limit, and uses colour graphics", c: "Brief without details, repeats without stopping, and depends on the brand of computer", d: "Contains at least ten global variables" },
    explanation: "The diagram of the compulsory characteristics of an algorithm states that every algorithm must have clear details, be able to be carried out, and have limits (a beginning and an end that produces output).",
  },
  "f4-1.2.1-q07": {
    prompt: "In an algorithm for buying a canned drink from a vending machine, the instruction 'Insert enough money' is detailed further into the steps of inserting coins into the slot and checking the balance until it is zero. What is this process called?",
    options: { a: "Refinement of the algorithm", b: "Compiling source code into machine code", c: "Removing the limits of the algorithm", d: "Declaring a global constant" },
    explanation: "When a general instruction in an algorithm is still vague, the programmer carries out refinement by adding detailed instructions so that it is clear and can be carried out.",
  },
  "f4-1.2.1-q08": {
    prompt: "What important rule must be followed when drawing the activity flow arrows in a flowchart?",
    options: { a: "The tip of the arrow must touch the node symbol that it connects", b: "The arrow line must be drawn dashed and must not touch any node", c: "The condition rhombus node must have two incoming arrows and one outgoing arrow", d: "All arrows must point from bottom to top only" },
    explanation: "When drawing a flowchart, make sure that the arrows touch the node symbols; if they are broken or left hanging, the flowchart is considered incomplete.",
  },
  "f4-1.2.1-q09": {
    prompt: "Adam takes a picture of his family using a smartphone and sends the picture to his grandparents in the village. What is the OUTPUT in this smartphone system situation?",
    options: { a: "The family picture received and displayed on the grandparents' device", b: "The original picture just captured by Adam's camera as input", c: "The process of sending data through network hardware and software", d: "The battery capacity of Adam's smartphone" },
    explanation: "The Input is the family picture taken by Adam, the Process is the sending of it using hardware and software, while the Output is the picture received by his grandparents.",
  },
  "f4-1.2.1-q10": {
    prompt: "What is the actual relationship between an algorithm and a computer program?",
    options: { a: "A computer program is an algorithm written in a programming language", b: "Pseudocode is a computer programming language that the CPU understands directly without translation", c: "An algorithm can only be written after the program has been compiled", d: "Flowcharts are only used for hardware and have nothing to do with software" },
    explanation: "An algorithm is a logical plan for solving a problem (such as pseudocode or a flowchart), while a computer program is the translation of that algorithm into a programming language.",
  },
  "f4-1.2.1-q11": {
    prompt: "Hana designs an algorithm for a bus ticket machine. Sort her work according to the steps for producing an algorithm.",
    buckets: { analisis: "Analyse the problem", umum: "Write general instructions", halus: "Refine the instructions" },
    cards: { c1: "Identify the input: destination and money", c2: "Identify the output: a printed ticket", c3: "Write the instruction `Accept payment`", c4: "Write the instruction `Print ticket`", c5: "Break `Accept payment` into steps of inserting money and checking the balance", c6: "Add details to an instruction that is still unclear" },
    explanation: "The problem is analysed first to identify the input, process and output. Then general instructions are written, and unclear ones are refined with detailed instructions.",
  },
  "f4-1.2.1-q12": {
    prompt: "The algorithm below is designed to tell the user the area of a sheet of paper. Why does it not yet meet the **limit** (batasan) feature?",
    options: { a: "Too many inputs are read for one algorithm", b: "The required output has not been produced", c: "The instructions are not written in Java", d: "The first line should contain the area formula" },
    explanation: "The last instruction of an algorithm must produce the **required output**, and this is the algorithm's limit. Here `luas` is worked out but not shown, so a line such as `PAPAR luas` must be added.",
  },
  "f4-1.2.1-q13": {
    prompt: "Which statement gives a complete definition of a **computer**?",
    options: { a: "An electronic device that only stores data, while all input processing is done by the users themselves", b: "An electronic device that shows information but cannot store data, information or programs", c: "An electronic device that receives and processes input data into information, and stores data and information", d: "A set of instructions written step by step in everyday language to solve a problem" },
    explanation: "A computer **receives** and **processes** input data, produces information as output, and **stores** both data and information. A set of instructions is an algorithm.",
  },
  "f4-1.2.1-q14": {
    prompt: "Farid wants to build an app that works out the cost of fares. Which order of work is correct?",
    options: { a: "IPO analysis → write the algorithm → write the code", b: "Write the algorithm → IPO analysis → write the code", c: "Write the code → write the algorithm → IPO analysis", d: "IPO analysis → write the code → write the algorithm" },
    explanation: "IPO analysis is done **before** the algorithm is written so that the input data, process and output are clear. After that, the algorithm guides the writing of the code.",
  },
  "f4-1.2.1-q15": {
    prompt: "Suresh types pseudocode into a computer and is surprised that the computer cannot run it. What is the reason?",
    options: { a: "Pseudocode must be written without line numbers", b: "Pseudocode can only run if it is drawn as a flowchart", c: "The pseudocode he typed has Java syntax errors", d: "Pseudocode is not a programming language" },
    explanation: "Pseudocode is written in **everyday spoken language** to explain a solution to people. A computer needs code in a programming language such as Java.",
  },
  "f4-1.2.1-q16": {
    prompt: "Lina starts drawing a flowchart for a program that reads `harga` (price) and then works out `cukai` (tax). Which drawing order is correct?",
    options: { a: "Start node → connecting line → process node → connecting line → input node", b: "Input node → connecting line → Start node → connecting line → process node", c: "Start node → connecting line → input node → connecting line → process node", d: "Start node → input node → process node → End node → connecting line" },
    explanation: "The drawing starts with the Start terminal node. A connecting line is drawn after each node, and the input node comes before the process node because the data must be read first.",
  },
  "f4-1.2.1-q17": {
    prompt: "Which item at home is an example of an **algorithm** in daily life?",
    options: { a: "A photo of a cupboard in a catalogue", b: "A manual for assembling a cupboard", c: "The receipt for a cupboard", d: "A price list of various cupboards" },
    explanation: "An algorithm is a set of instructions followed step by step until the task is done. A furniture assembly manual and a cooking recipe give instructions like that.",
  },
  "f4-1.2.1-q18": {
    prompt: "Yusuf tries to write an algorithm, but one process in his solution cannot be described with basic computer instructions at all. What is a reasonable conclusion?",
    options: { a: "The process may not be suitable for a computer to carry out", b: "The computer will describe the process by itself when the program runs", c: "The process must be drawn as a small circle in a flowchart", d: "The process must be placed after the End terminal node" },
    explanation: "An algorithm is built from basic instructions. If a process cannot be described with a computer's basic instructions, it may not be suitable for a computer.",
  },
  "f4-1.2.1-q19": {
    prompt: "A prepaid top-up app takes a phone number and a top-up amount, then shows the new balance. Sort the details according to the IPO analysis.",
    buckets: { proses: "Process" },
    cards: { c1: "The phone number typed by the user", c2: "The top-up amount chosen by the user", c3: "new_balance = old_balance + top_up", c4: "The new balance shown on the screen", c5: "The message \"Top-up successful\" on the screen" },
    explanation: "Input is the data read from the user, the process changes that data with a formula, and output is what is shown on the screen.",
  },
  "f4-1.2.2-q01": {
    prompt: "Arrange the following lines of sequence control structure pseudocode to receive the radius of a circle, calculate its circumference and area, and display the results.",
    explanation: "In a sequence control structure, the value of the constant PI and the input jejari (radius) must be obtained before the formulas for ukur_lilit (circumference) and luas (area) are calculated, and only then are the results displayed. The order of `PI = 3.142` and `INPUT jejari`, and of the two formula lines, can be swapped because neither depends on the other.",
  },
  "f4-1.2.2-q02": {
    prompt: "Arrange the selection control structure pseudocode to check eligibility to apply for a driving licence (minimum age 17 years).",
    steps: { s2: "PAPAR \"Enter the applicant's age:\"", s4: "JIKA umur >= 17 MULA_JIKA", s5: "  OUTPUT \"You can apply for a licence.\"", s8: "  OUTPUT \"You are not old enough.\"", s9: "TAMAT_JIKA_TIDAK AND TAMAT" },
    explanation: "The KSSM selection block tests the condition after JIKA (enclosed by MULA_JIKA and TAMAT_JIKA), followed by the false branch JIKA_TIDAK (enclosed by MULA_JIKA_TIDAK and TAMAT_JIKA_TIDAK).",
  },
  "f4-1.2.2-q03": {
    prompt: "Arrange the selection control structure pseudocode that uses the modulo operator (%) to determine whether a ping pong ball number is even ('E') or odd ('A').",
    steps: { s1: "MULA AND INPUT NOMBOR_BOLA", s2: "JIKA NOMBOR_BOLA % 2 == 0 MULA_JIKA" },
    explanation: "The test NOMBOR_BOLA % 2 == 0 checks whether the remainder of division by 2 is zero (even -> 'E'); if the remainder is not zero, the JIKA_TIDAK branch displays 'A'.",
  },
  "f4-1.2.2-q04": {
    prompt: "Arrange the repetition control structure pseudocode to print the sentence 'I am happy to come to school today.' 5 times.",
    steps: { s4: "  OUTPUT \"I am happy to come to school today.\"" },
    explanation: "The variable pembilang is initialised to 0 before SELAGI, then inside the MULA_SELAGI...TAMAT_SELAGI block the message is displayed and pembilang is increased by 1 in every round. The two lines in the loop can be swapped because the message does not use the value of pembilang; the sentence is still displayed 5 times.",
  },
  "f4-1.2.2-q05": {
    prompt: "Arrange the repetition pseudocode based on a stopping condition (sentinel) that keeps displaying the ball number as long as the number taken is not negative.",
    steps: { s5: "  TAKE THE NEXT BALL AND INPUT NOMBOR_BOLA" },
    explanation: "The initial value of NOMBOR_BOLA is read before the SELAGI loop is tested; inside the loop, the number is displayed and a new ball is read so that the loop stops as soon as a negative number (-1 or -2) is found.",
  },
  "f4-1.2.2-q06": {
    prompt: "What is the most obvious difference in flowchart design between the repetition control structure and the selection control structure?",
    options: { a: "In the repetition structure, the 'True' decision arrow goes back to the condition node after the statement block to be tested again", b: "The repetition structure uses a rectangle symbol to test the condition while selection uses a rhombus", c: "In the selection structure, both the 'True' and 'False' branches are carried out at the same time every time", d: "The repetition structure does not have a 'False' decision arrow" },
    explanation: "In a repetition flowchart, the 'True' path carries out the statement block and then goes back up to the condition node; when the condition becomes 'False', the flow leaves the loop.",
  },
  "f4-1.2.2-q07": {
    prompt: "The user enters the value of `ketinggian` (height) in centimetres. Which logical expression is correct for testing whether the height reaches at least the minimum of 150 cm?",
    explanation: "'A minimum of 150 cm' means that the value 150 is included as eligible, so the correct relational operator is `>= 150` (or `> 149`). Using `> 150` would reject the exact value 150.",
  },
  "f4-1.2.2-q08": {
    prompt: "In the Relational Operator Table, what do the operators `!=` and `==` mean when used in an algorithm condition?",
    options: { a: "`!=` means not equal to, while `==` means equal to", b: "`!=` means value assignment, while `==` means remainder division", c: "`!=` means less than, while `==` means greater than", d: "Both are used to assign a value to a variable" },
    explanation: "The relational operator `!=` tests inequality (not equal to) while `==` tests the equality of two values to produce the result True or False.",
  },
  "f4-1.2.2-q09": {
    prompt: "What is the difference between getting a variable's value by 'interactive input' and by 'fixed assignment' in an algorithm?",
    options: { a: "Interactive input accepts the user's value, while fixed assignment gives the same value every time", b: "Fixed assignment requires the user to type a new value on the keyboard every time the algorithm is run", c: "Interactive input places the receiving variable on the right side of the `=` symbol", d: "Fixed assignment can only be used inside a repetition control structure such as SELAGI" },
    explanation: "The `INPUT` statement makes an algorithm interactive because it accepts user data, while an assignment such as `tahun_lahir = 1963` sets the same value every time it is run.",
  },
  "f4-1.2.2-q10": {
    prompt: "Cikgu Hashim instructs students to run 20 laps around the field without stopping. If `pusingan = 1` before the loop begins, which `SELAGI` condition will repeat exactly 20 times when `pusingan = pusingan + 1` is inside the loop?",
    explanation: "When `pusingan` starts from 1, the condition `pusingan <= 20` allows laps 1 to 20 to be carried out (20 times) before stopping at the value 21.",
  },
  "f4-1.2.2-q11": {
    prompt: "In pseudocode, the line `INPUT umur` stores the typed data in `umur`. What is `umur` really?",
    options: { a: "A keyword that starts a repetition control structure", b: "A message shown on the screen before the user types", c: "A flowchart node that tests whether a condition is met", d: "A memory space set aside to receive and store data" },
    explanation: "`umur` is a **variable**, a memory space set aside to receive and store data. `INPUT` is the statement that receives data from the keyboard.",
  },
  "f4-1.2.2-q12": {
    prompt: "The value of the variable `harga` (price) is 85. What is the result of the logical expression `harga > 100`?",
    options: { a: "True (Benar)", b: "False (Palsu)" },
    explanation: "A logical expression only gives **Benar** (true) or **Palsu** (false), not a number. Because 85 is not greater than 100, the result is Palsu.",
  },
  "f4-1.2.2-q13": {
    prompt: "Why are the symbols `*` and `/` used for multiply and divide in algorithm expressions?",
    options: { a: "Those symbols calculate faster than the multiply symbol", b: "Those symbols show that the result must be a whole number", c: "The multiply and divide symbols are already used as relational operators", d: "A standard keyboard has no multiply and divide symbols" },
    explanation: "A standard keyboard has no keys for the mathematical multiply and divide symbols. So the asterisk `*` is used for multiply and the slash `/` for divide.",
  },
  "f4-1.2.2-q14": {
    prompt: "A basketball player must be at least 170 cm tall. Arrange these pseudocode lines so that the correct message is shown.",
    steps: { s2: "JIKA tinggi >= 170 MULA_JIKA", s3: "    OUTPUT \"Qualified to join the team\"", s6: "    OUTPUT \"Not tall enough yet\"" },
    explanation: "The data is read before the condition is tested. The block for Benar (true) sits between `MULA_JIKA` and `TAMAT_JIKA`, while the Palsu (false) block sits between `MULA_JIKA_TIDAK` and `TAMAT_JIKA_TIDAK`.",
  },
  "f4-1.2.2-q15": {
    prompt: "Arrange the pseudocode that shows the countdown 5, 4, 3, 2, 1 and finally the word `Lancar!` (Launch!).",
    explanation: "The starting value is given before the loop. Inside the loop, `kiraan` is shown first and then reduced by 1. When `kiraan` becomes 0, the condition is Palsu (false) and `Lancar!` is shown once.",
  },
  "f4-1.2.2-q16": {
    prompt: "Arrange the sequence pseudocode that takes two numbers and shows their average.",
    explanation: "In the sequence control structure, instructions are carried out one by one. `jumlah` must be worked out before `purata`, and `purata` must have a value before it is shown.",
  },
  "f4-1.2.3-q01": {
    prompt: "This algorithm should ask for the user's name and display 'Hello ' followed by the user's name (for example: `Hello Adam`). Tap the line that contains the algorithm error.",
    explanation: "Line 3 only displays the string `\"Hello \"` without including the variable `nama`. It should be corrected to `PAPAR \"Hello \" + nama`.",
  },
  "f4-1.2.3-q02": {
    prompt: "This algorithm is meant to determine the area of a circle using the mathematical formula area = π × radius², but it gives the wrong output. Tap the line that has the logic error (wrong function).",
    explanation: "Line 4 uses the circumference formula (`2 * PI * jejari`) instead of the formula for the area of a circle (`PI * jejari * jejari`). This is a classic example of a wrong-function logic error.",
  },
  "f4-1.2.3-q03": {
    prompt: "The software criteria state that both values, the `ukur_lilit` (circumference) AND the `luas` (area) of the circle, must be displayed to the user. Tap the line that causes the incomplete function error.",
    explanation: "Although `luas` has been calculated on line 5, line 6 only displays `ukur_lilit`. It needs to be corrected to `OUTPUT ukur_lilit, luas` so that all the criteria are met.",
  },
  "f4-1.2.3-q04": {
    prompt: "This algorithm calculates the average of three test marks, but produces a value much larger than the actual marks. Tap the line that contains the expression precedence error.",
    explanation: "In Java, division is done before addition. Without brackets, only `m3` is divided by 3 (`m3 / 3`). Line 3 must be written as `purata = (m1 + m2 + m3) / 3`.",
  },
  "f4-1.2.3-q05": {
    prompt: "The condition for being eligible to apply for a driving licence is to be aged 17 years and above. However, when tested with the input `17`, the algorithm displays `Tidak dibenarkan` (Not allowed). Tap the faulty line.",
    lines: { "3": "  OUTPUT \"Application allowed\"", "6": "  OUTPUT \"Not allowed\"" },
    explanation: "The condition `umur > 17` excludes applicants aged exactly 17. It should be written as `JIKA umur >= 17 MULA_JIKA` or `JIKA umur > 16 MULA_JIKA`.",
  },
  "f4-1.2.3-q06": {
    prompt: "This repetition algorithm should print the word `Ulang` (Repeat) 3 times and then stop, but it gets trapped in an infinite loop (run-time error). Tap the line that causes the counter value to fail to increase.",
    lines: { "3": "  OUTPUT \"Repeat\"" },
    explanation: "Since `kira` starts at `0`, the statement `kira = kira * 1` keeps the value of `kira` at `0` forever, so the condition `kira < 3` is always True. It should be `kira = kira + 1`.",
  },
  "f4-1.2.3-q07": {
    prompt: "This algorithm has a mistake in the order of its lines because it calculates `jumlah` before the value of `harga_barang` is read from the user. Tap the line that is placed too early.",
    explanation: "On line 3, the variable `harga_barang` does not have a value yet because `INPUT harga_barang` only happens on line 4. This wrong sequence control structure results in an error.",
  },
  "f4-1.2.3-q08": {
    prompt: "Why must algorithm testing (desk-checking) be done BEFORE the algorithm is written as computer program code?",
    options: { a: "Because fixing errors at the code stage takes longer and costs more", b: "Because Java syntax errors can only be detected using paper and pencil before typing the code", c: "Because the Java compiler does not allow any code to be edited after it is saved", d: "Because the algorithm testing table can completely replace the CPU" },
    explanation: "Desk-checking using paper and pencil detects logic errors earlier, before coding, which saves time and repair costs.",
  },
  "f4-1.2.3-q09": {
    prompt: "Which of the following statements is TRUE about the relationship between algorithm errors and the types of program errors?",
    options: { a: "Algorithm errors cause logic or run-time errors, not syntax errors", b: "Syntax errors come directly from logic errors in the flowchart", c: "Logic errors are always detected automatically by the programming language compiler", d: "Run-time errors only happen when the pseudocode has no line numbers" },
    explanation: "Syntax errors do not exist in algorithms (they come from carelessness in writing a programming language such as Java), while algorithm errors result in logic errors or run-time errors.",
  },
  "f4-1.2.3-q10": {
    prompt: "If a pseudocode has 3 variables (`x`, `y`, and `jumlah`), how many columns need to be prepared in the Algorithm Level Testing Table according to the textbook format?",
    options: { a: "5 columns (No, x, y, jumlah and I/O)", b: "3 columns (x, y and jumlah only)", c: "4 columns (without the I/O column)", d: "6 columns (separate Input and Output columns)" },
    explanation: "The formula for the number of columns in the algorithm level testing table is `number of variables + 2`, that is, the first column for the line number (`No`), followed by each variable, and the last column `I/O`.",
  },
  "f4-1.2.3-q11": {
    prompt: "Which of the following situations will trigger a RUN-TIME ERROR when the program is executed?",
    options: { a: "Dividing a number by zero while the program is running", b: "Leaving out the semicolon `;` at the end of a Java statement", c: "Using an addition formula instead of subtraction, but the program still ends smoothly", d: "Writing an explanatory comment using the `//` sign next to the code" },
    explanation: "Division by zero, a reference to an empty object (`NullPointerException`), and an endless loop cause failures while the program is running (run-time errors).",
  },
  "f4-1.2.3-q12": {
    prompt: "What is the **goal** of testing an algorithm?",
    options: { a: "Find syntax errors so that a compiler is no longer needed later", b: "Translate the algorithm into Java code and run it straight away", c: "Make sure its logic is correct and think of improvements to make it more efficient", d: "Make sure the algorithm is written with the largest number of lines" },
    explanation: "Testing an algorithm makes sure its **logic is correct** and helps us think of improvements so that the algorithm is **more efficient**, before code is written.",
  },
  "f4-1.2.3-q13": {
    prompt: "An algorithm that has been tested has four features. Which of the following is **NOT** one of them?",
    options: { a: "Written in one programming language only", b: "Complete, that is it meets all the needs of the solution", c: "Efficient, that is fast and does not take up much memory space", d: "Easy to understand, so it is easy to write as a program" },
    explanation: "The four features are easy to understand, complete, efficient and meets the software design criteria. An algorithm is not tied to any programming language.",
  },
  "f4-1.2.3-q14": {
    prompt: "The area of a circle with radius 5 cm should be 78.55, but the program shows 78 without the decimal point. What is the most likely cause?",
    options: { a: "The data type for `luas` (area) is unsuitable", b: "The circumference formula is used to work out `luas`", c: "The line that shows `luas` has been left out", d: "The program divides the value of `luas` by zero" },
    explanation: "This is a logic error of the **inexact output** type. The decimal part is lost because of an unsuitable data type or a wrong assignment. The circumference formula would give 31.42, not 78.",
  },
  "f4-1.2.3-q15": {
    prompt: "The code of an app compiles successfully. But when it is run, the app becomes very slow and then stops responding. What type of error is this?",
    options: { a: "Syntax error", b: "Keyword spelling error", c: "Run-time error", d: "Incomplete function error" },
    explanation: "A run-time error appears when the program **is run**. The signs include a program that cannot start, becomes very slow or does not respond.",
  },
  "f4-1.2.3-q16": {
    prompt: "The pseudocode below will be tested using an algorithm test table. How many rows and columns are needed (not counting the heading row)?",
    options: { a: "6 rows and 3 columns", b: "5 rows and 6 columns", c: "4 rows and 5 columns", d: "6 rows and 5 columns" },
    explanation: "The number of table rows equals the number of algorithm lines, which is 6. Number of columns = number of variables + 2. There are 3 variables (`sisi`, `luas`, `kos`), so 3 + 2 = 5 columns.",
  },
  "f4-1.2.3-q17": {
    prompt: "While testing some pseudocode, Devi is confused because the sentences are long and the same mark is called `markah`, `skor` and `mata` on different lines. Which fix is suitable?",
    options: { a: "Add pseudocode lines for the missing function", b: "Use language that is simple, short and consistent", c: "Remove one branch from the selection control structure", d: "Change all the sentences into Java statements first" },
    explanation: "The problem is that the algorithm is **hard to understand**. Check the language used: use simple, short and consistent language, for example only one name for one value.",
  },
  "f4-1.2.3-q18": {
    prompt: "In the pseudocode below, the loop condition always gives Palsu (false). What should be checked first?",
    options: { a: "Whether the computer has enough memory to repeat", b: "Whether the Java code has been written without syntax errors", c: "Whether the block repeats too many times and never stops", d: "Whether the repetition block is really needed" },
    explanation: "`bil` starts at 10, so `bil < 5` is Palsu (false) straight away and the block is never carried out. Check whether the repetition block is really needed.",
  },
  "f4-1.2.3-q19": {
    prompt: "This algorithm shows the area of a square correctly, but it is not **efficient**. Tap the line that should be removed because its value is never used.",
    explanation: "The value of `perimeter` is worked out but never shown or used in any other line. Statements that are not used at all should be removed so that the algorithm is more efficient.",
  },
  "f4-1.2.3-q20": {
    prompt: "A customer buys 3 books at RM5 each and pays RM20. The expected change is RM5, but the algorithm shows 15. Tap the line with the logic error.",
    explanation: "The change must be found by subtracting the **total** price, 20 - 15 = 5. That line subtracts the price of only one book, 20 - 5 = 15. The fix is `baki = bayaran - jumlah`.",
  },
  "f4-1.2.3-q21": {
    prompt: "This algorithm should show 1, 2, 3, 4 and then stop, but its loop never ends. The value of `i` already increases correctly. Tap the wrong line.",
    explanation: "`i` starts at 1 and keeps growing, so `i > 0` is always Benar (true). The correct condition is `i <= 4` so that the loop stops after showing 4.",
  },
  "f4-1.2.4-q01": {
    prompt: "Trace the pseudocode below. What is the value of the variable `z` immediately after line 4 has been executed?",
    explanation: "Line 2: z = 100. Line 3: z = 100 / 2 = 50. Line 4: z = 50 * 4 = 200. (Line 5 then makes it 250, but at line 4 its value is 200).",
  },
  "f4-1.2.4-q02": {
    prompt: "Trace the algorithm below. What is the final value of `z` after line 5 is executed?",
    explanation: "Line 2: z = 75 → Line 3: 75 / 5 = 15 → Line 4: 15 * 6 = 90 → Line 5: 90 * 0.30 + 90 = 27 + 90 = 117.",
  },
  "f4-1.2.4-q03": {
    prompt: "Trace the changes in the variables `a` and `b`. What is the value of `a` after line 5?",
    explanation: "Line 2: a = 12, Line 3: b = 5, Line 4: a = 12 + 5 = 17, Line 5: a = 17 - 3 = 14.",
  },
  "f4-1.2.4-q04": {
    prompt: "The following algorithm swaps the values of two variables using `temp`. What is the value of `x` after line 6?",
    explanation: "Line 4 stores the original value of x (25) in `temp`. Line 5 assigns the value of y (40) to `x`. Line 6 changes `y` to 25, while `x` stays at 40.",
  },
  "f4-1.2.4-q05": {
    prompt: "Trace the selection control structure below. What is the value of `bayaran` on line 9?",
    explanation: "Since `harga` (120) meets the condition `>= 100`, the True branch is executed (`diskaun = 20`) and the `JIKA_TIDAK` branch is ignored. So `bayaran = 120 - 20 = 100`.",
  },
  "f4-1.2.4-q06": {
    prompt: "Trace the following `SELAGI` loop carefully. What is the value of `jumlah` as soon as the loop ends at line 7?",
    explanation: "Round 1 (i=1): jumlah = 0 + 2 = 2, i=2. Round 2 (i=2): jumlah = 2 + 4 = 6, i=3. Round 3 (i=3): jumlah = 6 + 6 = 12, i=4 (the condition i <= 3 becomes False).",
  },
  "f4-1.2.4-q07": {
    prompt: "Trace the loop below. What is the value of the counter variable `i` at the moment the condition `i <= 3` is evaluated as False to exit the loop?",
    explanation: "After `i = 3` is displayed, line 5 increases `i` to `4`. When it goes back to line 3, the test `4 <= 3` gives False and the loop stops with `i = 4`.",
  },
  "f4-1.2.4-q08": {
    prompt: "In the algorithm level testing table, what is the initial value of a text data type variable (such as `nama`) on the line `1. Mula` before any input or assignment is made?",
    explanation: "According to the notes in the KSSM textbook, `null` is the value of a text data type variable that has not been assigned any value.",
  },
  "f4-1.2.4-q09": {
    prompt: "What happens to the values of all the variables in the trace table when the algorithm reaches the last line `Tamat`?",
    options: { a: "All the variable values are cleared (marked `–`) because the execution of the algorithm has ended", b: "All the variable values are automatically multiplied by two", c: "The variables store the values permanently on the hard disk after it ends", d: "The line `Tamat` reprints all the variable values in the I/O column" },
    explanation: "A variable is a temporary storage space; when the line `Tamat` is reached, all the values in the variable table are cleared (`–`).",
  },
  "f4-1.2.4-q10": {
    prompt: "Study the pseudocode below. What is the sequence of changes in the value of `k` from line 2 to line 4?",
    options: { a: "Line 2: 20 → Line 3: 14 → Line 4: 7", b: "Line 2: 20 → Line 3: 14 → Line 4: 10", c: "Line 2: 20 → Line 3: 26 → Line 4: 13", d: "Line 2: 20 → Line 3: 20 → Line 4: 20" },
    explanation: "On line 3, `k` becomes `20 - 6 = 14`. On line 4, the latest value `14` is used (not the original value 20), giving `14 / 2 = 7`.",
  },
  "f4-1.2.4-q11": {
    prompt: "Without using a third variable `temp`, what are the final values of `(p, q)` after line 4?",
    options: { a: "p = 3 and q = 3", b: "p = 3 and q = 8", c: "p = 8 and q = 8", d: "p = 8 and q = 3" },
    explanation: "Line 3 overwrites the value of `p` with the value of `q` (3), so the original value 8 is lost. Then on line 4, `q = p` assigns the value 3 to `q` as well.",
  },
  "f4-1.2.4-q12": {
    prompt: "In the Algorithm Level Testing Table, when is a value written in the `I/O` column?",
    options: { a: "Only on a line that reads user input or a line that displays program output", b: "On every mathematical calculation line even though there is no INPUT or PAPAR statement", c: "On the MULA line and the TAMAT line only", d: "Only when a syntax error occurs" },
    explanation: "The `I/O` column is reserved for recording the input values entered by the user and the output shown by the `PAPAR`/`OUTPUT` statements; internal process lines are marked `–` in the `I/O` column.",
  },
  "f4-1.2.4-q13": {
    prompt: "Some pseudocode uses the variables `x` and `y`. What is the complete preparation for the table that traces the values of its variables?",
    options: { a: "A numbered row for each algorithm line, and one column shared by `x`, `y` and I/O", b: "A numbered row for each algorithm line, an I/O column, and columns for `x` and `y`", c: "An I/O column and columns for `x` and `y`, with rows only for statements that show output", d: "A numbered row for each algorithm line, and columns for `x` and `y` without an I/O column" },
    explanation: "The three preparations are: a numbered row for **every** line of the algorithm, an input and output column, and one special column for **each** variable.",
  },
  "f4-1.2.4-q14": {
    prompt: "Trace the algorithm below. What is the value of `jumlah` when line 6 is carried out?",
    explanation: "`jumlah` is assigned on line 4: 50 * 3 = 150. Line 5 only changes `harga`, so `jumlah` stays 150 because no other line works it out again.",
  },
  "f4-1.2.4-q15": {
    prompt: "Trace the loop below using a variable table. What is the value of `k` when the algorithm reaches line 8?",
    explanation: "`n` changes 16 → 8 → 4 → 2, which is three repetitions. `k` grows by 1 each time: 1 → 2 → 3 → 4. When `n` is 2, the condition `n > 2` is Palsu (false) and the loop stops.",
  },
  "f4-1.2.4-q16": {
    prompt: "Trace the selection control structure below. What is the value of `kuasa` on line 10?",
    explanation: "`suhu` is 28, so `suhu > 30` is Palsu (false) and the `JIKA_TIDAK` block gives `kipas = 1`. So `kuasa` = 1 * 40 = 40.",
  },
  "f4-1.2.4-q17": {
    prompt: "A daily wage `gaji` is increased by 10%, then RM15 is taken off. What is the value of `gaji` right after line 4 is done?",
    explanation: "Line 3: 10% of 200 is 20, so `gaji` = 20 + 200 = 220. Line 4: 220 - 15 = 205. The latest value, not the original 200, is used on line 4.",
  },
  "f4-1.2.4-q18": {
    prompt: "The columns of the test table are `No | x | y | I/O`. Which is the correct content for **line 4** of this algorithm?",
    explanation: "On line 3, `y` = 6 + 4 = 10. On line 4, `x` = 10 * 2 = 20 while `y` stays 10. The I/O column is empty because `x` is only shown on line 5.",
  },
  "f4-1.2.4-q19": {
    prompt: "After line 4 is carried out, what are the values of `x` and `y`?",
    options: { a: "x = 10 and y = 10", b: "x = 9 and y = 9", c: "x = 10 and y = 9", d: "x = 9 and y = 10" },
    explanation: "Line 3 stores the value of `x` at that moment, 9, in `y`. Line 4 changes only `x` to 10, so `y` stays 9.",
  },
  "f4-1.2.4-q20": {
    prompt: "What is the sequence of all values of `x` from line 2 until the loop ends?",
    explanation: "`x` starts at 3. The loop repeats three times (`i` = 1, 2, 3) and each time the **latest** value of `x` is doubled: 6, 12, then 24.",
  },
  "f4-1.2.5-q01": {
    prompt: "If the user enters `x = 15` and `y = 31`, what output is displayed by this algorithm?",
    explanation: "With the integer inputs `x = 15` and `y = 31`, line 4 calculates `15 + 31 = 46`, and line 5 displays `46`.",
  },
  "f4-1.2.5-q02": {
    prompt: "If the user enters `jam_kerja = 8`, `upah_sejam = 12` and `perkeso = 6`, what output is displayed on line 7?",
    explanation: "`kasar = 8 * 12 = 96`, then `bersih = 96 - 6 = 90`. Since line 7 displays `bersih`, the output is `90`.",
  },
  "f4-1.2.5-q03": {
    prompt: "If the input `markah` is `78`, what output word is displayed by the algorithm below?",
    accept: ["Credit"],
    explanation: "For `markah = 78`, the test `78 >= 80` gives False. So the flow enters the `JIKA_TIDAK` block and displays `Kepujian` (Credit).",
  },
  "f4-1.2.5-q04": {
    prompt: "In a ping pong ball game in class, 4 balls are drawn one after another with the numbers `4`, `7`, `10`, and `3`. If each number goes through the rule below and the output letters are joined in one line (such as `AEAA`), what combination of 4 letters is produced?",
    explanation: "An even number (`% 2 == 0`) gives `E` while an odd number gives `A`: 4→E, 7→A, 10→E, 3→A, forming `EAEA`.",
  },
  "f4-1.2.5-q05": {
    prompt: "Balls are drawn one by one in the input order: `5`, `2`, `8`, `-1`, `6`. If the output digits are written joined together without spaces, as in the textbook activity, what output is produced?",
    explanation: "5 (> -1, display 5), 2 (> -1, display 2), 8 (> -1, display 8), then the input `-1` makes the condition `-1 > -1` False and the loop ends immediately before `6` is read. The output is `528`.",
  },
  "f4-1.2.5-q06": {
    prompt: "Given the input `n = 4`, what is the value of `hasil` displayed on line 8?",
    explanation: "The loop multiplies the values of `n` in descending order: `1 * 4 = 4` (n becomes 3) → `4 * 3 = 12` (n becomes 2) → `12 * 2 = 24` (n becomes 1, the loop stops). The output is `24`.",
  },
  "f4-1.2.5-q07": {
    prompt: "If the user enters `jejari = 10`, what is the output `ukur_lilit` that is displayed?",
    explanation: "`ukur_lilit = 2 * 3.142 * 10 = 62.84`.",
  },
  "f4-1.2.5-q08": {
    prompt: "The variable `z` changes from `100` (line 2) → `50` (line 3) → `200` (line 4) → `250` (line 5), and the statement `PAPAR z` is only called on line 6. Which value becomes the output of the algorithm?",
    options: { a: "250 only, which is the value of `z` when `PAPAR z` is executed", b: "All the values 100, 50, 200 and 250 are displayed at the same time", c: "100 only, because the first value cannot be overwritten", d: "There is no output because z has been changed more than once" },
    explanation: "The output of an algorithm is determined by the current value in the variable exactly at the line where the `PAPAR` statement is executed, which is `250`.",
  },
  "f4-1.2.5-q09": {
    prompt: "How are the validity and accuracy of an algorithm's output confirmed during testing?",
    options: { a: "By comparing the Actual Output with the Expected Output for several test inputs", b: "By testing only one input, which is zero, and ignoring all other inputs", c: "By counting the number of lines and words in the algorithm's pseudocode", d: "By making sure that no bracket symbols are used in any formula" },
    explanation: "The only way to confirm the accuracy of an algorithm's output is by comparing the Actual Output with the Expected Output (manual calculation) across several test input cases.",
  },
  "f4-1.2.5-q10": {
    prompt: "If the user enters `jawapan = \"Palsu\"`, what display is produced by the following algorithm?",
    options: { a: "Hang the clothes on the line.", b: "Take the clothes off the line. Put them in the basket.", c: "Put them in the basket. Hang the clothes on the line.", d: "There is no display on the screen" },
    explanation: "When `jawapan` is `\"Palsu\"`, the test `jawapan == \"Benar\"` is False; the `MULA_JIKA...TAMAT_JIKA` block is skipped and only the `JIKA_TIDAK` block (`Sidai baju di ampaian.`, Hang the clothes on the line.) is displayed.",
  },
  "f4-1.2.5-q11": {
    prompt: "How many times will the word `Hebat` (Great) be displayed when the algorithm below is run with the input `x = 10`?",
    options: { a: "0 times (only 'Selesai' (Done) is displayed)", b: "1 time because the SELAGI block always runs at least once", c: "5 times", d: "Infinite" },
    explanation: "With `x = 10`, the condition `10 < 5` is False straight away at the first check, so the block inside `SELAGI` is completely ignored and only `Selesai` (Done) is displayed.",
  },
  "f4-1.2.5-q12": {
    prompt: "An algorithm is tested with the inputs `x = 0` and `y = 0` to find the product `x * y`, but the programmer mistakenly wrote `x + y`. The Actual Output (`0`) happens to be the same as the Expected Output (`0`). What important lesson can be learned from this case?",
    options: { a: "Testing needs to be repeated with several different pairs of test inputs", b: "One successful test is enough to prove that the algorithm is 100% perfect", c: "The value zero is not allowed in any trace table", d: "Addition and multiplication have the same function in an algorithm" },
    explanation: "The textbook stresses that even if the Actual Output matches the Expected Output for one input, the testing step needs to be repeated with several different test inputs to avoid a false coincidence. For example, with `x = 4` and `y = 5`, the Expected Output is `20` but the Actual Output is `9`, so the error is exposed.",
  },
  "f4-1.2.5-q13": {
    prompt: "Five tasks for deciding whether an algorithm's output is correct are given below. Which order is correct?\n\n(P: draw the table and trace the values, Q: work out the expected result by hand, R: determine the variables, S: compare the two outputs, T: choose test data)",
    explanation: "Determine the variables, choose test data, work out the expected result by hand, draw the table to trace the values, and finally compare the algorithm's output with the expected output.",
  },
  "f4-1.2.5-q14": {
    prompt: "The user enters `harga = 45` and `bil = 4`. What is the output of this algorithm?",
    explanation: "`jumlah` = 45 * 4 = 180. `diskaun` = 180 * 0.10 = 18. `bayaran` = 180 - 18 = 162, and this is the value shown on line 7.",
  },
  "f4-1.2.5-q15": {
    prompt: "This algorithm changes a temperature from Celsius to Fahrenheit. Work out the **expected output** for the input `c = 25`.",
    explanation: "Work out the brackets first: 25 * 9 = 225, then 225 / 5 = 45. After that 45 + 32 = 77. The algorithm's output should be the same as this value worked out by hand.",
  },
  "f4-1.2.5-q16": {
    prompt: "The user enters numbers one by one: `6`, `4`, `9`, `0`. What output is shown?",
    explanation: "The loop repeats while the number is not 0: `jumlah` becomes 6, 10, then 19. When 0 is entered, the condition is Palsu (false), the loop ends and 19 is shown.",
  },
  "f4-1.2.5-q17": {
    prompt: "A cinema-goer aged 12 uses the ticket algorithm below. What output is shown?",
    options: { a: "Tiket dewasa (adult ticket), then Selamat menonton (enjoy the show)", b: "Tiket kanak-kanak (child ticket), then Selamat menonton (enjoy the show)", c: "Tiket dewasa (adult ticket) only", d: "Tiket kanak-kanak (child ticket) only" },
    explanation: "12 is not smaller than 12, so `umur < 12` is Palsu (false) and the `JIKA_TIDAK` block is carried out. Line 9 is outside both blocks, so it is always carried out.",
  },
  "f4-1.2.5-q18": {
    prompt: "This algorithm has two `PAPAR` lines. Which two values are shown, in order?",
    options: { a: "15, then 15", b: "5, then 5", c: "15, then 5", d: "5, then 15" },
    explanation: "The output depends on the value of `x` **at the moment** `PAPAR` runs. On line 3, `x` is 5. On line 5, `x` has become 5 * 3 = 15.",
  },
  "f4-1.2.5-q19": {
    prompt: "What are all the numbers shown by the algorithm below?",
    explanation: "`i` is shown before 2 is added, so the output starts with 2. When `i` is 8, `8 <= 8` is still Benar (true). When `i` becomes 10, the condition is Palsu (false) and the loop stops.",
  },
  "f4-1.2.5-q20": {
    prompt: "Rule: the minimum age for a licence is 17 years. The programmer writes the wrong condition `umur > 17`. Which test input will show an algorithm output that is **different** from the expected output?",
    explanation: "For 17, the expected output is eligible, but `17 > 17` is Palsu (false), so the algorithm gives not eligible. For 15, 18 and 30 both outputs are the same, so the error is not seen. That is why several different inputs must be tested.",
  },
  "f4-1.2.6-q01": {
    prompt: "Complete the blank `____` to translate the algorithm statement `PAPAR \"Hello \" + nama` into Java display code with a new line.",
    explanation: "The algorithm statement `PAPAR` is translated to `System.out.println(...)` in Java to print text together with a new line.",
  },
  "f4-1.2.6-q02": {
    prompt: "In Example 20 of the textbook, the algorithm line `Mula` is translated to the header of the Java main method. Fill in the missing keyword at `____`.",
    explanation: "The starting point for executing a Java program is written as `public static void main(String[] args) {`.",
  },
  "f4-1.2.6-q03": {
    prompt: "Translate the algorithm line `INPUT nama` (one full line of text) into a Java `Scanner` method call by filling in the blank `____`.",
    explanation: "According to Example 20 in the textbook, `INPUT nama` is translated to `String nama = new java.util.Scanner(System.in).nextLine();` to read one line of a text string.",
  },
  "f4-1.2.6-q04": {
    prompt: "Every instruction statement in Java must end with one punctuation symbol so that no syntax error occurs. Type the symbol.",
    explanation: "In the Java programming language, every assignment, declaration or display statement ends with a semicolon (`;`).",
  },
  "f4-1.2.6-q05": {
    prompt: "Translate the algorithm's selection control structure `JIKA umur >= 17 MULA_JIKA` into the Java condition keyword in the space `____`.",
    explanation: "The pseudocode keywords `JIKA <syarat> MULA_JIKA` are translated to `if (<syarat>) {` in the Java programming language (`<syarat>` stands for the condition).",
  },
  "f4-1.2.6-q06": {
    prompt: "Translate the pseudocode repetition keywords `SELAGI pembilang < 5 MULA_SELAGI` into the Java loop keyword in the space `____`.",
    explanation: "The repetition control structure `SELAGI <syarat> MULA_SELAGI` corresponds to the loop `while (<syarat>) {` in Java (`<syarat>` stands for the condition).",
  },
  "f4-1.2.6-q07": {
    prompt: "Why does the textbook state that an algorithm is 'universal'?",
    options: { a: "It does not rely on one language and can be translated to Java, Python or C#", b: "An algorithm can be run directly by the CPU without needing to be translated into computer code", c: "All programming languages in the world must use the same semicolon syntax", d: "An algorithm can only be written in English" },
    explanation: "An algorithm represents the solution logic independently of any language; therefore the same algorithm can be converted into Java, Python, C#, Visual Basic and other code.",
  },
  "f4-1.2.6-q08": {
    prompt: "Which of the following lines of Java code is the CORRECT translation of the algorithm line `luas = PI * jejari * jejari`?",
    explanation: "In Java, the variable together with its data type is on the left of `=`, multiplication uses the asterisk symbol `*`, and the statement ends with `;`.",
  },
  "f4-1.2.6-q09": {
    prompt: "What is the matching translation of the closing symbol `Tamat` in Example 20 for the Java `main` method?",
    options: { a: "A closing curly brace `}`", b: "The word `TAMAT;` in the Java code", c: "Only the comment symbol `// Tamat Kelas` without a brace", d: "The statement `Scanner.closeProgram();`" },
    explanation: "The block `public static void main(String[] args) {`, which represents `Mula`, is closed with a closing curly brace `}` to represent `Tamat`.",
  },
  "f4-1.2.6-q10": {
    prompt: "Arrange the following lines of Java code according to the translation of the algorithm in Example 20, to ask for the user's name and display a greeting.",
    steps: { s2: "  System.out.print(\"Enter the user's name: \");", s5: "} // closes main" },
    explanation: "The translation follows the sequence of the algorithm: open the `main` block, display the name prompt, read the user's input into `nama`, display the greeting `Hello ` + `nama`, and close the `main` block.",
  },
  "f4-1.2.6-q11": {
    prompt: "Arrange the Java code translation of an algorithm that assigns the message `\"Hello Malaysia\"` to the variable `x` and displays it (Figure 1.2).",
    steps: { s6: "  } } // end of the main method and the class" },
    explanation: "Figure 1.2 shows the basic structure of the Java class `HelloMalaysia`, the `main` method, the declaration `String x;`, the assignment `x = \"Hello Malaysia\";`, the display `System.out.println(x);`, and the two braces `} }` that close the `main` method and the class.",
  },
  "f4-1.2.6-q12": {
    prompt: "An algorithm can be translated into many languages. Which list contains only **programming languages**?",
    options: { b: "Java, pseudocode, C#", c: "Flowchart, Visual Basic, Java", d: "C#, algorithm, Visual Basic" },
    explanation: "Visual Basic (VB), Java and C# are commonly used programming languages. Pseudocode and flowcharts are ways to represent an algorithm, not programming languages.",
  },
  "f4-1.2.6-q13": {
    prompt: "Besides Java, there are many popular programming languages. Which of the following is **NOT** a programming language?",
    explanation: "Ruby, Perl and Logo are popular programming languages. PERT is a chart, a project management tool that shows the order of tasks.",
  },
  "f4-1.2.6-q14": {
    prompt: "The algorithm line `Mula` is translated into the Java line below. Type the missing method name at `____`.",
    explanation: "`Mula` becomes `public static void main(String[] args){`. The `main` method is where a Java program starts running.",
  },
  "f4-1.2.6-q15": {
    prompt: "The algorithm line `INPUT nama` reads text typed by the user. Type the missing Java data type at `____`.",
    explanation: "`nama` stores text, so its data type is `String`. Java treats capital and small letters differently, so `string` in small letters is wrong.",
  },
  "f4-1.2.6-q16": {
    prompt: "Translate `PAPAR \"Selamat datang \", nama` into Java. Type the symbol that joins the text and the variable at `____`.",
    explanation: "In pseudocode, a comma separates the things to show. In Java, text and a variable are joined with the `+` symbol, for example `\"Hello \" + nama`.",
  },
  "f4-1.2.6-q17": {
    prompt: "The Java line below is the translation of which algorithm line?",
    options: { c: "Start (Mula)" },
    explanation: "`Scanner(System.in)` reads text from the keyboard and stores it in `bandar`. This is the job of the line `INPUT bandar` in the algorithm.",
  },
  "f4-1.2.6-q18": {
    prompt: "Which Java code is correct for the algorithm line `PAPAR \"Masukkan kelas:\"`?",
    explanation: "`PAPAR` is translated into `System.out.print(...)` or `System.out.println(...)`. `System.in` is used to read input from the keyboard.",
  },
  "f4-1.2.6-q19": {
    prompt: "Arrange the lines of Java code so that they translate the algorithm below.",
    explanation: "Each algorithm line is converted one by one: `Mula` to `main`, `PAPAR` to `System.out`, `INPUT` to `Scanner`, and `Tamat` to the closing brace `}`.",
  },
  "f4-1.3-b01": {
    prompt: "Classify each of the following Java declarations as a variable of a primitive data type, a variable of a non-primitive data type, or a constant (`final`).",
    buckets: { prim: "Variable of a Primitive Data Type", nonprim: "Variable of a Non-Primitive Data Type", const: "Constant (final)" },
    cards: { c1: "`int markah = 88;` and `char gred = 'A';`", c4: "`boolean hadir = true;` (capacity 1 bit)" },
    explanation: "`markah`, `gred` and `hadir` are variables of primitive data types (`int`, `char`, `boolean`); `emel` is a variable of a non-primitive data type (`String`); `KADAR_DISKAUN` is declared with `final`, so it is a constant and no longer a variable.",
  },
  "f4-1.3-b02": {
    prompt: "A Java class declares `int a, b;` and `double c;`. Based on Table 1.6 in the textbook (`int` = 4 bytes, `double` = 8 bytes), what is the total memory space in **bytes** allocated for the three variables?",
    explanation: "Two `int` variables take `2 × 4 = 8` bytes, plus one `double` variable of `8` bytes: `8 + 8 = 16` bytes.",
  },
  "f4-1.3-b03": {
    prompt: "Note the effect of *shadowing* between the global and local variables in the Java code below. What value is printed?",
    explanation: "According to Table 1.7 in the textbook, when a local variable shares the same name as a global variable, references are made to the nearest local variable (`45 + 15 = 60`).",
  },
  "f4-1.3-b04": {
    prompt: "Trace the following Java code carefully and state the number output that is displayed.",
    explanation: "Since `x` and `y` are both `int`, `25 / 4` gives the integer division `6` (not `6.25`). Then `6 + 1.5 = 7.5`.",
  },
  "f4-1.3-b05": {
    prompt: "Based on Formative Exercise 1.3 Question 9 (`purataBerat`), click the calculation line that contains a data type mistake and a wrong average formula.",
    lines: { "6": "        System.out.println(\"The average weight is : \" + purata);" },
    explanation: "Line 6 uses the data type `char` (character) and multiplies `* 3`; it should use `double purata = (b1 + b2 + b3) / 3.0;` to calculate the average weight.",
  },
  "f4-1.3-b06": {
    prompt: "Click the line that triggers a compilation error because it breaks the rule for constants in Java.",
    explanation: "`POTONGAN_BAUCAR` has been declared as a constant using `final` on line 3, so the attempt to change its value on line 5 causes a compilation error.",
  },
  "f4-1.3-b07": {
    prompt: "Arrange the lines of Java code to calculate the selling price of an item after deducting the voucher constant `RM3.00` (Individual Work 18, page 72).",
    steps: { s6: "    System.out.println(\"Net price RM: \" + (hargaBarang - BAUCAR)); } }" },
    explanation: "The `Scanner` library is imported, the constant `final double BAUCAR = 3.00;` and the `Scanner` object are prepared, the `double` input is read, then the balance to pay is printed. The declaration of `BAUCAR` can be placed anywhere in `main` as long as it is before the print line that uses it.",
  },
  "f4-1.3-b08": {
    prompt: "Select **all** the Java variable and constant declarations that are **valid** without syntax errors.",
    explanation: "The declaration `string namaMurid = 'Aisyah';` has two Java syntax errors: `string` is written in lowercase (it should be `String`) and the string uses single quotes (it should be double quotes `\"Aisyah\"`). The other three declarations are valid: the constant `final int`, the literal `48.5f` ending in `f` for `float`, and the lowercase literal `true` for `boolean`.",
  },
  "f4-1.3-b09": {
    prompt: "In Formative Exercise 1.3 Question 3 (page 73), which set of Java data types is the most accurate for representing `Student name`, `Gender ('L'/'P')`, `Whole number mark`, and `Average mark`?",
    options: { d: "`String`, `boolean`, `char`, `float` without a suffix" },
    explanation: "A student's name is a `String`, a one-character gender code is `char`, a whole mark is an integer `int`, while an average mark with decimals is `double`.",
  },
  "f4-1.3-b10": {
    prompt: "What happens at run time if a program calls `int umur = input.nextInt();` but the user types the words `\"enam belas\"` (sixteen) on the keyboard?",
    options: { a: "The program stops with the run-time error `InputMismatchException`.", b: "Java automatically converts the words `\"enam belas\"` to the integer `16`.", c: "The variable `umur` receives the default value `0` without any error.", d: "The data type of `umur` changes to `String`." },
    explanation: "`nextInt()` only accepts a valid sequence of integer digits; letter input does not match the data type `int`, so it triggers `java.util.InputMismatchException` at run time.",
  },
  "f4-1.3-b11": {
    prompt: "A room has a total wall area of `L_dinding`, one door with an area of `L_pintu` and two windows that each have an area of `L_tingkap` (Individual Work 18). Which Java expression is correct for calculating the wall area to be painted (not including the door and two windows)?",
    explanation: "The total area of the openings is `(L_pintu + (2 * L_tingkap))`; without the outer brackets, `(2 * L_tingkap)` would be added to the wall instead of subtracted.",
  },
  "f4-1.3-b12": {
    prompt: "Match each Java value with its data type.",
    explanation: "Double quotes show a `String`, single quotes show a `char`, a number without decimals is an `int`, a decimal number is a `double`, and `false` is a `boolean` value.",
  },
  "f4-1.3-b13": {
    prompt: "How much memory in total, in **bait** (bytes), is needed for all the variables in this code?",
    explanation: "Two `double` = 2 × 8 = 16 bait (bytes), two `int` = 2 × 4 = 8 bait and two `char` = 2 × 2 = 4 bait. The total is 16 + 8 + 4 = 28 bait.",
  },
  "f4-1.3-b14": {
    prompt: "The user types `4`. What number does this code show?",
    explanation: "`bil` receives 4. The brackets are worked out first: 15 * 4 = 60, then the charge of 10 is added to make 70. The constant `HARGA` stays 15.",
  },
  "f4-1.3-b15": {
    prompt: "This shop code cannot be compiled because one variable is used outside its scope. Tap the line that causes the error.",
    explanation: "`jumlah` is declared inside `kira()`, so this local variable cannot be accessed in `main`. `harga` is a global variable, so the line that shows it is correct.",
  },
  "f4-1.3-b16": {
    prompt: "Dina reads for 2 hours a day. Arrange the code to work out and show her total reading hours in a week.",
    explanation: "The constant and the variable must be declared before they are used in the calculation. The first two lines can swap places, but the result must be worked out before it is shown.",
  },
  "f4-1.3-b17": {
    prompt: "Select ALL the correct statements about variables and constants in Java.",
    options: { a: "A constant's value stays fixed while the program runs", b: "A variable holds its value after the program ends", c: "Both must be declared before they are used", d: "A variable's name changes when its value changes", e: "A variable's value can change during processing" },
    explanation: "A constant has a fixed value. A variable's value can change but its name stays, and a variable does not hold any value after the program ends.",
  },
  "f4-1.3-b18": {
    prompt: "Complete the data type diagram. Sort each data type into its group.",
    buckets: { i: "Primitive: Integer", n: "Primitive: Real number", b: "Non-primitive" },
    explanation: "`short` and `long` belong to the integer group together with `byte` and `int`. `float` and `double` are real numbers. `String` and `Array` combine several basic values, so they are non-primitive.",
  },
  "f4-1.3.1-q01": {
    prompt: "According to Table 1.6 in the Form 4 Computer Science textbook, what is the computer memory capacity (in **bytes**) of one variable of data type `int` (Integer)?",
    explanation: "The data type `int` (Integer) allocates `4 bytes` (32 bits) of memory space to store values between -2,147,483,648 and 2,147,483,647.",
  },
  "f4-1.3.1-q02": {
    prompt: "What is the computer memory capacity (in **bytes**) allocated for one variable of data type `double`?",
    explanation: "The double-precision real number data type `double` needs `8 bytes` of computer memory, which is twice the size of `float` (4 bytes).",
  },
  "f4-1.3.1-q03": {
    prompt: "What is the computer memory capacity (in **bytes**) for storing one variable of the character data type `char`?",
    explanation: "In Java (Table 1.6), the data type `char` stores one Unicode character using a memory capacity of `2 bytes`.",
  },
  "f4-1.3.1-q04": {
    prompt: "What is the minimum memory capacity (in **bits**) for one variable of data type `boolean` according to Table 1.6?",
    explanation: "The data type `boolean` only represents one of two states, `true` (1) or `false` (0), so its information capacity in Table 1.6 is `1 bit`.",
  },
  "f4-1.3.1-q05": {
    prompt: "Calculate the total computer memory capacity (in **bytes**) allocated by the declaration of the three variables below.",
    explanation: "Each `float` variable uses `4 bytes`. For 3 variables (`panjang`, `lebar`, `luas`), the total memory capacity is `3 × 4 bytes = 12 bytes`.",
  },
  "f4-1.3.1-q06": {
    prompt: "What is the total computer memory capacity (in **bytes**) for all the variables declared in the following Java code extract?",
    explanation: "Total memory capacity = `int` (4 bytes) + `double` (8 bytes) + `char` (2 bytes) = `14 bytes`.",
  },
  "f4-1.3.1-q07": {
    prompt: "Given that `1 byte = 8 bits`, what is the total number of **bits** for one `int` variable (4 bytes) plus one `char` variable (2 bytes)?",
    explanation: "The total number of bytes is `4 + 2 = 6 bytes`. Converted to bits: `6 bytes × 8 bits = 48 bits`.",
  },
  "f4-1.3.1-q08": {
    prompt: "According to Figure 1.20 in the textbook, which pair is categorised as **Non-Primitive Data** (structured data)?",
    options: { a: "String and Array", b: "int and double", c: "char and boolean", d: "float and byte" },
    explanation: "Primitive (unstructured) data includes `byte`, `short`, `int`, `long`, `float`, `double`, `char` and `boolean`, while non-primitive (structured) data consists of combinations of basic values such as `String` and `Array`.",
  },
  "f4-1.3.1-q09": {
    prompt: "Why does a programmer need to choose suitable data types when developing a large information system?",
    options: { a: "To save memory space and ensure that every value fits in a suitable size", b: "So that all variables use the maximum capacity of 8 bytes regardless of their value", c: "Because the operating system only allows one data type in a program", d: "So that variables stay stored in RAM even when the computer is switched off" },
    explanation: "Based on the data type of a variable, the operating system allocates a matching memory size; choosing the correct data type saves computer memory capacity.",
  },
  "f4-1.3.1-q10": {
    prompt: "What is the estimated computer memory capacity stated in Table 1.6 for the data type `String`?",
    options: { a: "More than 10 bytes (>10 bytes)", b: "Exactly 2 bytes only for a sentence of any length", c: "Exactly 1 bit only", d: "Exactly 4 bytes, the same as int" },
    explanation: "Table 1.6 states that a `String` can contain from 0 to an unlimited number of characters and uses a memory capacity of `>10 bytes`.",
  },
  "f4-1.3.1-q11": {
    prompt: "A programmer declares 1,000 small whole number variables (students' ages between 7 and 18 years) using `double` (8 bytes) instead of `int` (4 bytes). How much memory space is wasted?",
    options: { a: "4,000 bytes are wasted (8,000 bytes compared with 4,000 bytes)", b: "There is no waste because `double` is smaller than `int`", c: "2,000 bytes are saved", d: "Only 1,000 bits are wasted" },
    explanation: "1,000 `double` variables need `8,000 bytes`, whereas `int` only needs `4,000 bytes` (and in fact ages have no decimal point), causing a waste of 4,000 bytes.",
  },
  "f4-1.3.1-q12": {
    prompt: "What is the main difference between the definitions of **Primitive Data** and **Non-Primitive Data**?",
    options: { a: "Primitive data are unstructured basic values, while non-primitive data are combinations of basic values", b: "Primitive data are only for long text, while non-primitive data are only for true/false values", c: "Primitive data do not use any computer memory space while the program is running", d: "Non-primitive data do not need to be declared before being used in a Java program" },
    explanation: "Primitive data are unstructured basic values that cannot be simplified any further, while non-primitive data (structured data) are formed from combinations of basic values.",
  },
  "f4-1.3.1-q13": {
    prompt: "What is meant by a **data type** in a programming language?",
    options: { a: "A set of instructions arranged to solve a problem", b: "A name chosen to represent a variable or a function", c: "A set of data whose values and characteristics have been fixed", d: "A marker written by the programmer to explain the code" },
    explanation: "A data type refers to a set of data with **fixed values and characteristics**. For example, `char` accepts only one character, while `boolean` accepts true or false.",
  },
  "f4-1.3.1-q14": {
    prompt: "Which of these values **cannot** be stored in an `int` variable?",
    explanation: "The maximum value of `int` is 2147483647 and its minimum is -2147483648. Three billion is above the maximum, while the other values are within the limits.",
  },
  "f4-1.3.1-q15": {
    prompt: "In the data type diagram, which list contains only data types from the **integer** group?",
    explanation: "The integer group is made up of `byte`, `short`, `int` and `long`. `float` and `double` are real numbers, `char` is a character, and `String` is non-primitive data.",
  },
  "f4-1.3.1-q16": {
    prompt: "What information does the operating system use to decide what can be stored in memory for a variable?",
    options: { a: "The number of lines of code in the program", b: "The number of functions that use the variable", c: "The data type used for the variable", d: "The position of the variable in the program's flowchart" },
    explanation: "The operating system looks at the variable's **data type**. For example, `int` is given 4 bait (bytes) for a whole number and `char` 2 bait for one character.",
  },
  "f4-1.3.1-q17": {
    prompt: "How much memory in total, in **bait** (bytes), is needed for all the variables below?",
    explanation: "One `char` variable uses 2 bait (bytes). There are five variables, so 5 × 2 = 10 bait.",
  },
  "f4-1.3.1-q18": {
    prompt: "Work out the total memory, in **bait** (bytes), used by these four variables.",
    explanation: "Two `float` = 2 × 4 = 8 bait (bytes), one `double` = 8 bait and one `char` = 2 bait. The total is 8 + 8 + 2 = 18 bait.",
  },
  "f4-1.3.1-q19": {
    prompt: "All the variables in a program are of type `double`. The total memory used is 32 bait (bytes). How many variables are there?",
    explanation: "One `double` uses 8 bait (bytes). So 32 ÷ 8 = 4 variables.",
  },
  "f4-1.3.1-q20": {
    prompt: "A programmer changes 6 variables from `double` to `float` because their values are small. How many **bait** (bytes) of memory are saved?",
    explanation: "Six `double` variables use 6 × 8 = 48 bait (bytes), while six `float` variables use 6 × 4 = 24 bait. The saving is 48 - 24 = 24 bait.",
  },
  "f4-1.3.2-q01": {
    prompt: "Put each of the following Java literal values into the basket of the matching data type.",
    cards: { c8: "\"Visitors to Malaysia\"" },
    explanation: "A whole number is `int`, a standard decimal number is `double`, one character in single quotes `' '` is `char`, and a text string in double quotes `\" \"` is `String`.",
  },
  "f4-1.3.2-q02": {
    prompt: "Based on Formative Exercise 1.3 (calculating marks and student profile), choose the most suitable data type for each of the following pieces of information.",
    cards: { c1: "A student's full name (example: \"Nurul Aina\")", c2: "A one-letter gender code ('L' or 'P')", c3: "The number of subjects taken (example: 9)", c4: "The average examination mark (example: 82.75)", c5: "A student's Body Mass Index / BMI (example: 21.4)", c6: "A one-character achievement grade ('A', 'B', 'C')" },
    explanation: "A full name uses `String`, a one-letter code uses `char`, a discrete count uses `int`, and an average or BMI with decimals uses `double`.",
  },
  "f4-1.3.2-q03": {
    prompt: "Classify the following Java values as `float`, `boolean` or `String`.",
    explanation: "Note the difference made by quotation marks: `true` and `false` without quotes are `boolean`, a decimal number ending in `f` is `float`, while any value inside double quotes `\" \"` becomes a `String`!",
  },
  "f4-1.3.2-q04": {
    prompt: "Determine whether each of the following Java statements is **Valid (Free of Syntax Errors)** or **Invalid (Syntax Error)**.",
    buckets: { sah: "Valid in Java", ralat: "Invalid (Syntax Error)" },
    explanation: "`int` cannot store the decimal `54.8`, `char` only accepts ONE character (not `'AB'`), and `String` must begin with a capital letter `S` and use double quotes `\"Ali\"`.",
  },
  "f4-1.3.2-q05": {
    prompt: "Separate the following e-commerce application data into the groups Whole Number (`int`), Real Number (`double`) or Logical Choice (`boolean`).",
    buckets: { int: "Whole Number (int)", double: "Real Number (double)", bool: "Logical Choice (boolean)" },
    cards: { c1: "The quantity of shoes in the shopping cart", c2: "The number of items left in stock in the warehouse", c3: "The price of a pair of shoes (example: 56.90)", c4: "A currency exchange rate (example: 3.03)", c5: "The status of whether the customer is a VIP member or not", c6: "The status of whether payment has been completed (true or false)" },
    explanation: "The quantity of units is `int`, money values and currency exchange rates with decimals are `double`, and a two-choice true/false status is `boolean`.",
  },
  "f4-1.3.2-q06": {
    prompt: "Why are mobile phone numbers such as `\"012-3456789\"` or `\"0198765432\"` more suitably stored using the data type `String` rather than `int`?",
    options: { a: "Because the leading zero and the `-` sign need to be kept, and the number is not used in calculations", b: "Because the data type `String` only needs 1 bit of memory space for each number", c: "Because the data type `int` can only store letters of the alphabet and not digits", d: "Because phone numbers need to be multiplied by the value of Pi in every program" },
    explanation: "If stored as `int`, the leading zero is lost (the input `0198765432` is read as `198765432`). The `-` sign, meanwhile, is treated as a subtraction operator if written in the code (`012-3456789` becomes a subtraction operation), or triggers the run-time error `InputMismatchException` if read with `nextInt()`. Phone numbers are also not used in arithmetic calculations, so `String` is more suitable.",
  },
  "f4-1.3.2-q07": {
    prompt: "You are asked to develop a program that divides two numbers (for example `7` divided by `2` gives `3.5`). Which data type is most suitable for storing the result of the division?",
    options: { a: "`double` or `float`", b: "`int`, because `7` and `2` are integers", c: "`String`, because `3.5` contains a dot" },
    explanation: "The result of dividing two numbers usually involves a fraction or decimal point (a real number), so `double` or `float` needs to be used so that precision is not lost.",
  },
  "f4-1.3.2-q08": {
    prompt: "Which of the following are the three valid styles of **comment** notation in the Java programming language?",
    options: { a: "`// comment`, `/* comment */`, and `/** comment */`", b: "`# comment`, `-- comment`, and `<!-- comment -->`", c: "`%% comment`, `@@ comment`, and `** comment **`", d: "`KOMEN:` at the beginning of the line without a symbol" },
    explanation: "In Java, the three set styles of comment are the single-line comment `// ...`, the multi-line comment `/* ... */`, and the documentation comment `/** ... */`.",
  },
  "f4-1.3.2-q09": {
    prompt: "What is the difference in the syntax for writing values between the data types `char` and `String` in Java?",
    options: { a: "`char` uses single quotes (`'A'`), while `String` uses double quotes (`\"A\"`)", b: "`char` uses double quotes, while `String` uses single quotes", c: "`char` is written with a capital letter as `Char`, while `String` is written with a lowercase letter as `string`", d: "There is no difference in quotation marks between `char` and `String`" },
    explanation: "Java strictly distinguishes between quotation marks: single quotes `' '` are specifically for one `char` character, while double quotes `\" \"` are for a `String` object that stores zero or more characters.",
  },
  "f4-1.3.2-q10": {
    prompt: "What is the pair of literal value keywords allowed for a variable of data type `boolean` in Java?",
    options: { a: "`true` and `false` (all lowercase)", b: "`True` and `False` (first letter capitalised)", c: "`Benar` and `Palsu`", d: "`1` and `0`" },
    explanation: "In Java, the data type keyword `boolean` only accepts the literals `true` or `false` entirely in lowercase.",
  },
  "f4-1.3.2-q11": {
    prompt: "A scientific reading is a very large decimal number that is above the limit of `float`. Which data type must be declared to store it?",
    explanation: "`double` is used to store **large decimal numbers**. `int` is only for numbers without decimals, `char` for one character and `boolean` for true or false.",
  },
  "f4-1.3.2-q12": {
    prompt: "What is the purpose of the first line in the Java code below?",
    options: { a: "A message shown on the screen when the program runs", b: "A marker from the programmer that explains the code", c: "An instruction that declares a variable named `harga`", d: "A text value stored in a `String` variable" },
    explanation: "A line that starts with `//` is a **comment**, a marker made by the programmer to explain code in one line.",
  },
  "f4-1.3.2-q13": {
    prompt: "The school resource centre builds a book-loan system. Sort the data by the most suitable data type.",
    cards: { c1: "The number of pages in a book", c2: "The number of days a book is late", c3: "A late fine, for example RM0.20", c4: "The title of a book", c5: "The full name of the borrower", c6: "Whether a book has been returned or not" },
    explanation: "Counts are whole numbers (`int`), a fine has a decimal point (`double`), titles and names are text (`String`), while returned or not is a true or false choice (`boolean`).",
  },
  "f4-1.3.2-q14": {
    prompt: "Quotation marks change the data type. Sort these Java values into `char`, `String` or `boolean`.",
    explanation: "Single quotes are used for one character (`char`) and double quotes for a string (`String`). A `boolean` value is written without quotes, so `\"false\"` is text.",
  },
  "f4-1.3.2-q15": {
    prompt: "Sort these numbers into **integers** or **real numbers**.",
    buckets: { n: "Real number" },
    explanation: "Integers have no fraction or decimal, whether positive, negative or zero. Numbers written with a decimal point, including 7.0, are real numbers.",
  },
  "f4-1.3.2-q16": {
    prompt: "The Java line `int suhu = 36.5;` causes an error. Which fix keeps the value 36.5?",
    explanation: "36.5 has a decimal point, so it is a real number and is suitably stored as `double`. `int` is only for numbers without decimals.",
  },
  "f4-1.3.3-q01": {
    prompt: "Compare the features in Table 1.7 of the textbook and separate them into Global Variables or Local Variables.",
    buckets: { sejagat: "Global Variable", setempat: "Local Variable" },
    cards: { c1: "Declared outside any function in the class", c2: "Can be accessed in any function in the program of that class", c3: "Also known as a static variable in Java", c4: "Declared inside a function or subprogram", c5: "Cannot be accessed outside the function where it is declared", c6: "Only valid from the place where it is declared until the end of that function" },
    explanation: "Global variables are declared at class level (outside functions, usually with `static`) and can be accessed by all functions; local variables are declared inside a function and are limited to that function only.",
  },
  "f4-1.3.3-q02": {
    prompt: "Study the Java code below (based on Figure 1.21 and Formative Exercise 1.3). Classify each variable as Global or Local.",
    buckets: { global: "Global Variable", local: "Local Variable" },
    explanation: "`kodSekolah` and `kadarYuran` are outside the `main()` function (class level), while `bilMurid` and `namaKelas` are declared inside the `main()` block (local).",
  },
  "f4-1.3.3-q03": {
    prompt: "The class `KiraMarkah` has two functions, `main()` and `cetakSlip()`. Classify the variables in the code below according to their scope.",
    buckets: { sejagat: "Global Scope (Whole Class)", setempat: "Local Scope (One Function Only)" },
    cards: { c3: "markahKuiz (only valid in main)", c4: "peratus (only valid in cetakSlip)" },
    explanation: "`namaSekolah` and `MARKAH_LULUS` can be accessed by both `main()` and `cetakSlip()`, while `markahKuiz` and `peratus` are each confined to their own function.",
  },
  "f4-1.3.3-q04": {
    prompt: "Based on the class structure below, determine whether each suggested variable access statement is **Allowed** or **Produces a Scope Error**.",
    buckets: { ok: "Allowed (Valid)", err: "Not Allowed (Out of Scope)" },
    cards: { c1: "Accessing mataSejagat inside fungsiA()", c2: "Accessing mataSejagat inside fungsiB()", c3: "Accessing bonusA inside fungsiA()", c4: "Accessing bonusA inside fungsiB()", c5: "Accessing bonusB inside fungsiA()" },
    explanation: "`mataSejagat` can be accessed by all functions in the class, but `bonusA` does not exist inside `fungsiB()` and `bonusB` does not exist inside `fungsiA()`.",
  },
  "f4-1.3.3-q05": {
    prompt: "When designing a school canteen application, determine which data should be made a Global Variable/Constant and which a Local Variable.",
    buckets: { sejagat: "Suitable as Global", setempat: "Suitable as Local" },
    cards: { c1: "The official name of the school canteen, which is referred to by all the report and receipt functions", c2: "The school's fixed discount rate, which is shared across all the calculation modules", c3: "The temporary counter variable `i` for a loop inside one function only", c4: "The variable `bakiSementara`, which is only used when calculating the change for one transaction" },
    explanation: "Values that need to be shared by many functions are suitable as global, while temporary working values in one function are better made local so that they are manageable and safe.",
  },
  "f4-1.3.3-q06": {
    prompt: "What happens if a local variable inside the `main()` function has the **same name** as a global variable of the class?",
    options: { a: "Inside that function, references are only made to the nearest variable, which is the local variable", b: "The value of the global variable will always override and delete the local variable", c: "The computer will automatically add up both the global and local values", d: "The operating system will delete the entire Java source code file" },
    explanation: "According to Table 1.7 in the textbook, when the name of a local variable is the same as a global variable, references inside that function are made to the nearest variable, which is the local variable.",
  },
  "f4-1.3.3-q07": {
    prompt: "Based on that scope priority rule, what output will be displayed by the Java code below?",
    explanation: "Inside `main()`, `int markah = 75;` is the nearest local variable, so `System.out.println(markah);` displays `75`.",
  },
  "f4-1.3.3-q08": {
    prompt: "What happens if two different functions (for example `kiraLuas()` and `kiraPerimeter()`) each declare a local variable named `hasil`?",
    options: { a: "There is no conflict because the scope of each local variable is isolated within its own function", b: "A syntax error occurs because a variable name cannot be repeated in any function", c: "The value of `hasil` in `kiraLuas()` will overwrite the value of `hasil` in `kiraPerimeter()`", d: "Both variables automatically turn into global constants" },
    explanation: "Table 1.7 explains that if two functions use the same local variable name, no problem will occur because their scopes are separate.",
  },
  "f4-1.3.3-q09": {
    prompt: "In the Java programming language, a global variable that can be accessed directly by the `public static void main` method is declared at class level using which keyword?",
    options: { a: "static (example: `static int m = 100;`)", b: "local (example: `local int m = 100;`)", c: "global (example: `global int m = 100;`)", d: "scanner (example: `scanner int m = 100;`)" },
    explanation: "Java does not have a `global` keyword; instead, a global variable at class level is known as a static variable and is declared with the keyword `static`.",
  },
  "f4-1.3.3-q10": {
    prompt: "Why does the Java code below fail to compile at the line `System.out.println(n);`?",
    options: { a: "Because `n` is a local variable of `kira()` and does not exist in `main()`", b: "Because the value `90` exceeds the maximum limit that can be stored by the data type `int`", c: "Because the `main()` function does not allow the use of `System.out.println`", d: "Because a variable name of only one letter such as `n` is not allowed" },
    explanation: "The local variable `n` only exists and is valid inside the `kira()` block; an attempt to access it inside `main()` is outside its scope.",
  },
  "f4-1.3.3-q11": {
    prompt: "Variables and constants have a **scope**. What does scope mean?",
    options: { a: "The largest value that can be stored in a variable", b: "The area where a variable or constant can validly be used", c: "The number of bytes of memory given to a variable or constant", d: "The name chosen by the programmer for a variable or constant" },
    explanation: "Scope is the **area** where a variable or constant can validly be used. The two scopes are global (sejagat) and local (setempat).",
  },
  "f4-1.3.3-q12": {
    prompt: "A global variable `skorTertinggi` (highest score) is declared in a game. Until when can the variable be used?",
    options: { a: "Until the end of the program", b: "Until the first function ends", c: "Until its value is changed for the first time", d: "Until a local variable is declared" },
    explanation: "A global variable can be accessed in any function and used **until the end of the program**. A local variable is limited to its own function.",
  },
  "f4-1.3.3-q13": {
    prompt: "A procedure uses the variable `jumlah`. What happens to the memory space for `jumlah` when the procedure has ended?",
    options: { a: "The memory space becomes twice as big", b: "The memory space turns into a global constant", c: "The allocation of that memory space also ends", d: "The memory space is reserved for `jumlah` for ever" },
    explanation: "Memory space is allocated while the procedure runs. When the procedure ends, **the allocated memory space also ends**, so the value of `jumlah` is no longer kept.",
  },
  "f4-1.3.3-q14": {
    prompt: "Study the bookshop code below. Sort each variable by its scope.",
    buckets: { g: "Global variable", l: "Local variable" },
    explanation: "`namaKedai` and `jualanHarian` are declared outside any function, so their scope is global. The other three are declared inside `main` or `kiraBaki`, so their scope is local.",
  },
  "f4-1.3.3-q15": {
    prompt: "Check these statements about variable scope in Java. Sort them into **Correct** or **Wrong**.",
    buckets: { b: "Correct", s: "Wrong" },
    cards: { c1: "Two functions can use the same local variable name", c2: "A global variable can be accessed in any function", c3: "If the names are the same, the local variable is used", c4: "A local variable can be accessed outside its function", c5: "A global variable must be declared inside `main`" },
    explanation: "A local variable is tied to its own function, so the same name in two functions causes no problem. A global variable is declared outside any function.",
  },
  "f4-1.3.3-q16": {
    prompt: "In the code below, which value of `stok` is referred to by the function `semak()` and the function `lapor()`?",
    explanation: "In `semak()`, the local variable `stok` is the nearest one, so its value is 12. `lapor()` has no local `stok`, so the global variable with the value 40 is used.",
  },
  "f4-1.3.4-q01": {
    prompt: "Complete the Java keyword to declare the constant `BILANGAN_HARI_DALAM_SEMINGGU` so that its value stays `7` throughout the execution of the program (page 67 of the textbook).",
    explanation: "In Java, a constant is declared using the lowercase keyword `final` followed by the data type, the constant name and its fixed value.",
  },
  "f4-1.3.4-q02": {
    prompt: "Complete the correct Java data type to declare the variable `nama` and assign it the text string value `\"hardeep\"`.",
    explanation: "A string of several characters in double quotes, `\"hardeep\"`, uses the data type `String` (capital letter `S`).",
  },
  "f4-1.3.4-q03": {
    prompt: "In the Java `float` declaration on page 67 of the textbook, complete the number literal, including the compulsory suffix letter, for the value `342.234`.",
    explanation: "A decimal literal in Java is treated as `double` by default; for a variable of type `float`, the suffix `f`, as in `342.234f`, must be included.",
  },
  "f4-1.3.4-q04": {
    prompt: "Complete the assignment of the single character value `L` (representing the gender Lelaki (Male) in Individual Work 16) to the variable `char jantina`.",
    explanation: "The data type `char` stores one single character, which must be enclosed in single quotes `'L'`, not double quotes `\"L\"`.",
  },
  "f4-1.3.4-q05": {
    prompt: "Complete the Java Boolean value to set the true state for the variable `boolean v`.",
    explanation: "In Java, Boolean literals are written entirely in lowercase, that is `true` or `false`, without quotation marks.",
  },
  "f4-1.3.4-q06": {
    prompt: "What is the Computer Science term (Did You Know, page 64) for a name used to represent objects, variables, constants, procedures and functions?",
    accept: ["identifier"],
    explanation: "An identifier is a specific name given by the programmer to represent a variable, constant, class, procedure or function.",
  },
  "f4-1.3.4-q07": {
    prompt: "Which of the following combines the **declaration** and the **initial value assignment** of a variable in one line of a valid Java statement?",
    options: { d: "`int bilanganPengunjung = 199` (without a semicolon)" },
    explanation: "The Java syntax for a declaration together with a value assignment is `JenisData NamaPembolehUbah = nilai;` (data type, variable name, value), ending with a semicolon `;`.",
  },
  "f4-1.3.4-q08": {
    prompt: "What will happen if a Java program tries to execute the second line in the following code segment?",
    options: { a: "A syntax error, because the value of a `final` constant cannot be changed.", b: "The value of `PI` is updated to `3.14` without any problem.", c: "The value of `PI` is doubled to `6.282`.", d: "The data type of `PI` changes automatically from `double` to `float`." },
    explanation: "A variable declared with `final` is a constant; any attempt to assign a new value to it is rejected by the Java compiler (`cannot assign a value to final variable`).",
  },
  "f4-1.3.4-q09": {
    prompt: "Which Java statement is valid for declaring three variables of type `double` at once in one line, like the example on page 66 of the textbook?",
    explanation: "Several variables of the same data type can be declared and initialised at once by separating them with commas `,` and ending with `;`.",
  },
  "f4-1.3.4-q10": {
    prompt: "Arrange the following lines of Java code to form a complete class that declares a variable separately first before assigning its value.",
    steps: { s4: "        tajukKempen = \"Visitors to Malaysia\";" },
    explanation: "The data type of the variable `tajukKempen` must be declared (`String tajukKempen;`) first, before it is assigned a value and displayed.",
  },
  "f4-1.3.4-q11": {
    prompt: "Arrange the lines of Java code to calculate the circumference of a circle using the constant `final double PI`.",
    steps: { s4: "System.out.println(\"Circumference: \" + lilitan);" },
    explanation: "The constant `PI` and the variable `jejari` are declared and given initial values first (in any order) before being used in the formula `2 * PI * jejari`.",
  },
  "f4-1.3.4-q12": {
    prompt: "Which statement describes a **variable** correctly?",
    options: { a: "A permanent storage space that holds a value after the program ends", b: "A fixed value that does not change while the program runs", c: "A temporary storage space for numbers, text and objects", d: "A programmer's note that is ignored while the program runs" },
    explanation: "A variable is a **temporary** storage space for numbers, text and objects. After the program ends, the variable no longer holds any value.",
  },
  "f4-1.3.4-q13": {
    prompt: "A ticket price is stored in the variable `hargaTiket`. The price goes up from RM12.00 to RM15.00 while the program is running. What happens to the variable?",
    options: { a: "Its value changes but its name stays the same", b: "Its name changes but its value stays the same", c: "Both its name and its value change", d: "Both its name and its value stay the same" },
    explanation: "The name `hargaTiket` is a reference that **stays the same**. Only the value stored in it changes from 12.00 to 15.00.",
  },
  "f4-1.3.4-q14": {
    prompt: "A program stores a pupil's total marks. Which variable name is the most suitable?",
    explanation: "A variable's name should be **consistent with its value**. `jumlahMarkah` tells the reader of the code straight away what is stored, just as `kosKasut` does for the cost of a pair of shoes.",
  },
  "f4-1.3.4-q15": {
    prompt: "Before a program is developed, variables and constants must go through three processes. What are the three processes?",
    options: { a: "Data collection, testing and improvement", b: "Data input, calculation process and output display", c: "Declaration, initialisation and assigning a value", d: "Problem analysis, writing pseudocode and drawing a flowchart" },
    explanation: "The three processes are **declaration** (giving a data type and a name), **initialisation** and **assigning a value**.",
  },
  "f4-1.3.4-q16": {
    prompt: "Every variable in Java has a certain type. What does that **type** decide?",
    options: { a: "The number of functions that can be written in the class and its name", b: "Memory size and layout and the operations that can be used", c: "The position of the variable in the lines of code and its text colour", d: "The time the programmer takes to write the code" },
    explanation: "A variable's type decides the **size and layout of memory** and the **set of operations** that can be used. For example, `int` can be added and subtracted because it stores numbers.",
  },
  "f4-1.3.4-q17": {
    prompt: "When the line `System.out.println(umur);` runs, what does the computer use to find the value in memory?",
    options: { a: "The variable name `umur`", b: "The line number of that code", c: "The comment beside that code", d: "The class name of that program" },
    explanation: "The computer uses the **variable name** as a reference to find its value in memory. That is why every variable must be given a name.",
  },
  "f4-1.3.4-q18": {
    prompt: "Complete the missing data type at `____` so that this declaration is correct.",
    explanation: "`false` is one of the two Boolean values, so its data type is `boolean`. This keyword is written in small letters.",
  },
  "f4-1.3.4-q19": {
    prompt: "One data type is missing at `____`. Which type lets both of these decimal values be written **without** the letter `f` at the end?",
    explanation: "Decimal values without the ending `f` are stored as `double`. If `float` is used, the values must be written as `0.5f` and `1.1f`.",
  },
  "f4-1.3.4-q20": {
    prompt: "A pupil's first grade is B, then it is updated to A after a review. Arrange the code so that the output is `Gred terkini : A`.",
    explanation: "A variable must be declared before it is used. The value `'B'` is assigned first, then replaced by `'A'`, and the latest value is shown on the last line.",
  },
  "f4-1.3.5-q01": {
    prompt: "Trace the example arithmetic expression in Figure 1.23 of the textbook (page 68) and state the final value of `hasil`.",
    explanation: "`2 * 3 = 6`, then `6 / 3 = 2`. Next, from left to right: `30 - 5 + 2 = 25 + 2 = 27`.",
  },
  "f4-1.3.5-q02": {
    prompt: "Trace the chained assignment statement (Figure 1.22(b) of the textbook) below and state the value displayed.",
    explanation: "`p`, `q`, and `r` each receive the initial value `255`. After `q = q - 55`, the value of `q` becomes `200` while `p` stays `255`. So `255 + 200 = 455`.",
  },
  "f4-1.3.5-q03": {
    prompt: "Based on Table 1.8 in the textbook (page 69), what is the final value of `i` printed by the following code?",
    explanation: "The value of `i * j`, which is `30 * 20 = 600`, is assigned back to the variable `i`, overwriting the old value `30`.",
  },
  "f4-1.3.5-q04": {
    prompt: "Be careful with integer division in Java! What is the exact output printed when `(1 / 2)` is written using two integer literals?",
    explanation: "In Java, `1 / 2` is a division of two integers that gives `0` (the decimal part is truncated before multiplying), so `luas` is zero. Since `luas` is of type `double`, `println` prints `0.0`. That is why Example 21 in the textbook writes `(1.0 / 2)` so that the result is `12.0`!",
  },
  "f4-1.3.5-q05": {
    prompt: "What is the exact output printed by the following mark calculation code segment?",
    explanation: "The brackets make sure that the three marks are added up first (`75 + 85 + 80 = 240`), then divided by `3.0` to give the `double` `80.0`. Java prints `double` values with a decimal point, so the output is `80.0` and not `80`.",
  },
  "f4-1.3.5-q06": {
    prompt: "Trace the value of `bayaran` after the RM3.00 voucher deduction and the calculation for two units below.",
    explanation: "The expression in brackets is evaluated first: `18 - 3 = 15`, then `2 * 15 = 30`.",
  },
  "f4-1.3.5-q07": {
    prompt: "The modulus operator `%` in Java returns the remainder of an integer division. What value is printed by the following code?",
    explanation: "`29` divided by `6` is `4` full groups (`4 * 6 = 24`) with a remainder of `5`. So `29 % 6` returns `5`.",
  },
  "f4-1.3.5-q08": {
    prompt: "Which of the following Java assignment statements is **invalid** and triggers a syntax error?",
    explanation: "In a Java assignment statement, the left side of the `=` symbol must consist of one receiving variable name, while the calculation expression is on the right side.",
  },
  "f4-1.3.5-q09": {
    prompt: "A student wants to calculate the average of three marks `berat1`, `berat2` and `berat3` in Java. Which arithmetic statement is free of operator precedence logic errors?",
    explanation: "In Java, division is done before addition. Without brackets around `(berat1 + berat2 + berat3)`, only `berat3` is divided by `3.0`.",
  },
  "f4-1.3.5-q10": {
    prompt: "Based on Table 1.8 in the textbook, which is the correct matching of mathematical operation symbols with Java programming notation?",
    options: { a: "Multiply `×` is written as `*` and divide `÷` is written as `/`", b: "Multiply `×` is written as `x` and divide `÷` is written as `:`", c: "Multiply `×` is written as `^` and divide `÷` is written as `%`", d: "Add `+` is written as `&&` and subtract `−` is written as `--`" },
    explanation: "In Java, multiplication is represented by the asterisk `*` while division is represented by the slash `/`.",
  },
  "f4-1.3.5-q11": {
    prompt: "What is the complete output displayed by `System.out.println(\"Hasil Tambah ialah: \" + 10 + 20);` compared with `System.out.println(\"Hasil Tambah ialah: \" + (10 + 20));`?",
    options: { a: "Without brackets it prints `Hasil Tambah ialah: 1020`, with brackets it prints `Hasil Tambah ialah: 30`.", b: "Both print `Hasil Tambah ialah: 30`.", c: "Both print `Hasil Tambah ialah: 1020`.", d: "Without brackets it prints `Hasil Tambah ialah: 30`, with brackets it prints `Hasil Tambah ialah: 1020`." },
    explanation: "When the `+` operator begins with a `String` on the left without brackets, Java joins `10` and `20` as text (`1020`); the brackets `(10 + 20)` force the mathematical addition to be done first (`30`).",
  },
  "f4-1.3.5-q12": {
    prompt: "In Formative Exercise 1.3 Question 8 (page 73), why is the data type `double` more suitable than `int` for storing the result of dividing two numbers in a general program?",
    options: { a: "Because the decimal part of the division result is lost if it is stored as `int`.", b: "Because the data type `int` does not allow the use of the `/` operator in Java.", c: "Because `double` uses less memory space (1 bit) than `int`.", d: "Because `double` can store error message text directly." },
    explanation: "The result of dividing two numbers often contains a fractional part that is truncated if stored as `int`. The real number data type `double` preserves decimal precision for division operations such as `7.0 / 2 = 3.5`.",
  },
  "f4-1.3.5-q13": {
    prompt: "Trace the bracketed expression below. What number is shown?",
    explanation: "The innermost brackets are worked out first: 4 * 5 = 20. Then 50 - 20 = 30, and finally 30 / 3 = 10.",
  },
  "f4-1.3.5-q14": {
    prompt: "What number does this code show?",
    explanation: "`x = y` stores the value of `y` at that moment, 18, in `x`. When `y` is later changed to 5, the value of `x` does not change.",
  },
  "f4-1.3.5-q15": {
    prompt: "Three variables are given the same value in one statement. What number is shown?",
    explanation: "`a = b = c = 12` makes all three variables 12. Then only `c` changes: 12 + 8 = 20. So `a + c` = 12 + 20 = 32.",
  },
  "f4-1.3.5-q16": {
    prompt: "The value of `i` is updated twice. What number is shown?",
    explanation: "Third line: `i` = 48 / 6 = 8. The fourth line uses the latest value, so `i` = 8 - 3 = 5.",
  },
  "f4-1.3.5-q17": {
    prompt: "This code works out the area of a triangle. What value is shown?",
    explanation: "The brackets are worked out first: 0.5 * 8 = 4.0. Then 4.0 * 5 = 20.0, which is half of height times base.",
  },
  "f4-1.3.5-q18": {
    prompt: "An adult ticket costs RM12 and a child ticket costs RM6. `d` is the number of adults and `k` is the number of children. Which statement works out the correct `jumlah` (total)?",
    explanation: "Each price is multiplied by its own number first, then the two results are added. The brackets show clearly that the multiplications are done first.",
  },
  "f4-1.3.5-q19": {
    prompt: "What does the Java statement `mata = mata + 5;` mean?",
    options: { a: "The computer tests whether the value of `mata` is equal to `mata` plus 5", b: "5 is added to the old value of `mata`, and the result is stored back in `mata`", c: "The old value of `mata` is kept, and the new value is stored in another variable", d: "The statement is an error because the same name cannot appear twice" },
    explanation: "The symbol `=` is an **assignment**, not a test for equality. The expression on the right is worked out first using the old value, then the result is stored in `mata`.",
  },
  "f4-1.3.5-q20": {
    prompt: "Which line of Java is an **assignment statement**?",
    explanation: "An assignment statement gives a value to a variable using the `=` symbol. `double p;` only declares the variable without giving it a value.",
  },
  "f4-1.3.6-q01": {
    prompt: "Complete the first line of the Java program (Example 21 in the textbook, page 70) to call the `Scanner` library before reading input from the keyboard.",
    explanation: "The `Scanner` class in the `java.util` package must be imported with a capital letter `S`: `import java.util.Scanner;`.",
  },
  "f4-1.3.6-q02": {
    prompt: "Complete the method of the object `Scanner input` to read the integer value `tapak` typed by the user on the keyboard.",
    explanation: "The method `input.nextInt()` is used specifically to read integer (`int`) input from the keyboard.",
  },
  "f4-1.3.6-q03": {
    prompt: "Based on Example 22 in the textbook (`infoAnda`, page 71), complete the `Scanner` method to read one string word such as `\"Haziq\"` into `String nama`.",
    explanation: "In the Java `Scanner`, there is no `nextString()` method; a string is read using `input.next()` (one word) or `input.nextLine()` (one line of a sentence).",
  },
  "f4-1.3.6-q04": {
    prompt: "Which `Scanner` method is suitable for reading a decimal number of type `double`, such as a weight of `54.5` kg?",
    explanation: "For a variable of type `double`, the method `input.nextDouble()` is used so that the decimal point can be read without an error.",
  },
  "f4-1.3.6-q05": {
    prompt: "Complete the standard input stream object inside the brackets of the constructor `new Scanner(...)` to read input from the keyboard.",
    explanation: "`System.in` refers to the standard input stream (keyboard), while `System.out` refers to the standard output stream (screen display).",
  },
  "f4-1.3.6-q06": {
    prompt: "Trace Example 21 in the textbook (`luasSegiTiga`) when the user enters `tapak = 6` and `tinggi = 4`. What is the exact output printed?",
    explanation: "`(1.0 / 2)` evaluates to `0.5` (because `1.0` is a real number), then `0.5 * 6 * 4 = 12.0`. Since `luas` is of type `double`, Java prints `12.0`.",
  },
  "f4-1.3.6-q07": {
    prompt: "What is the difference between a program that uses `Scanner` (`Example 21`) and a program that is assigned fixed values in the code (`luasSegiTiga2`)?",
    options: { a: "The `Scanner` program accepts different values from the user every time it is run.", b: "The `Scanner` program does not need the method `public static void main(String[] args)`.", c: "The program without `Scanner` cannot display any output on the screen.", d: "The `Scanner` program does not need to declare the data type of the variables that receive input." },
    explanation: "`Scanner` makes a program interactive because the user is free to enter different values through the keyboard every time the program is run, without editing the source code again.",
  },
  "f4-1.3.6-q08": {
    prompt: "Referring to Formative Exercise 1.3 Question 9 (`purataBerat`, page 74), why does the line `Scanner input = new (System.in);` trigger a syntax error?",
    options: { a: "The class name `Scanner` is missing after the keyword `new`.", b: "`System.in` needs to be replaced with `System.out` because this object displays input.", c: "The keyword `new` does not exist in Java; objects are created without any keyword.", d: "An object variable is not allowed to be named `input`." },
    explanation: "Creating a `Scanner` object must mention the class constructor after `new`, that is `Scanner input = new Scanner(System.in);`.",
  },
  "f4-1.3.6-q09": {
    prompt: "What is the difference between `System.out.println(\"Nama : \");` and `System.out.print(\"Nama : \");` in Java?",
    options: { a: "`println` moves to a new line after printing; `print` stays on the same line.", b: "`print` can only print integer numbers, while `println` is only for `String` strings.", c: "`println` reads keyboard input, while `print` displays output.", d: "`print` clears the console screen before displaying output." },
    explanation: "The ending `ln` in `println` means *line* (new line); `print`, on the other hand, prints without moving to the next line.",
  },
  "f4-1.3.6-q10": {
    prompt: "Arrange the following lines of Java code to read the length and width of a room from the keyboard and display its area.",
    steps: { s6: "    System.out.println(\"Room area: \" + (panjang * lebar)); } }" },
    explanation: "Import `java.util.Scanner` at the very top, create the object `Scanner(System.in)` inside `main`, read `panjang` and `lebar` (in any order, because there is no prompt and the product does not change), then print their product.",
  },
  "f4-1.3.6-q11": {
    prompt: "Arrange the following Java statements to read a student's name and age and display the information as in Example 22 of the textbook.",
    steps: { s2: "System.out.println(\"What is your name? : \");", s4: "System.out.println(\"How old are you? : \");", s6: "System.out.println(\"Name : \" + nama + \", Age : \" + umur);" },
    explanation: "The `Scanner` object must be created before the first read (either before or after the first prompt). Each prompt is displayed before reading the `String` (`input.next()`) and the `int` (`input.nextInt()`), followed by printing a summary of the output.",
  },
  "f4-1.3.6-q12": {
    prompt: "The first line of this program allows `Scanner` to be used. Type the missing keyword at `____`.",
    explanation: "The line `import java.util.Scanner;` is placed at the top of the program so that `Scanner` can be used to read input.",
  },
  "f4-1.3.6-q13": {
    prompt: "Complete the keyword at `____` to create a `Scanner` object that reads the keyboard.",
    explanation: "A `Scanner` object is created with `new Scanner(System.in)`. `System.in` refers to input from the keyboard.",
  },
  "f4-1.3.6-q14": {
    prompt: "Complete the data type at `____` so that it matches the method that reads a whole number.",
    explanation: "`nextInt()` reads a whole number from the keyboard, so its value is stored in a variable of type `int`.",
  },
  "f4-1.3.6-q15": {
    prompt: "The user types `8` when this code runs. Type the number that appears after `Luas : ` on the screen.",
    explanation: "`nextInt()` stores 8 in `sisi`. Then `luas` = 8 * 8 = 64, and `println` shows the text `Luas : ` followed by the value of `luas`.",
  },
  "f4-1.3.6-q16": {
    prompt: "Why is the line `int hobi = input.next();` wrong?",
    options: { a: "`next()` only shows text and does not read any input", b: "`hobi` is a Java keyword that cannot be used as a name", c: "`next()` reads text, so the type should be `String`", d: "`input` must be written after `next()` and not before it" },
    explanation: "A hobby is text and `next()` reads text. So the correct line is `String hobi = input.next();`. A whole number is read with `nextInt()`.",
  },
  "f4-1.3.6-q17": {
    prompt: "The Java line below causes an error. What is the mistake?",
    options: { a: "The text is not written in double quotes", b: "The text should be read with `System.in`", c: "The number 3 cannot be in the output text", d: "The word `println` must be changed to `Scanner`" },
    explanation: "The text to be shown must be inside double quotes: `System.out.println(\"Sila masukkan berat 3 : \");`.",
  },
  "f4-1.3.6-q18": {
    prompt: "When this code inside `main` runs, how many values must the user type?",
    options: { a: "None, because the values are already assigned in the code", b: "One, that is the value for `jumlah` only", c: "Two, that is the values for `harga` and `bil`", d: "Three, that is one value for each variable" },
    explanation: "This code does not use `Scanner`. The values of `harga` and `bil` have been assigned in the program, so the answer is worked out straight away without keyboard input.",
  },
  "f4-1.3.6-q19": {
    prompt: "Arrange the lines of a Java program that asks for the user's age and shows their age five years from now.",
    explanation: "`Scanner` is imported and its object is created before input is read. The message is shown before the user types, then the value is worked out, and finally the result is shown.",
  },
  "f4-1.4-b01": {
    prompt: "Trace the following combination of a `for` loop and an `if-else` selection. What is the final value of `jumlah`?",
    explanation: "The odd numbers `1, 3, 5` are added (`1 + 3 + 5 = 9`), while the even numbers `2, 4` each subtract `1` (`9 - 1 - 1 = 7`).",
  },
  "f4-1.4-b02": {
    prompt: "What is the complete output printed by the following `while` loop and `switch`?",
    explanation: "`k=1` prints `X` (there is a `break`). `k=2` prints `Y` and falls straight through to `default`, printing `Z` (`YZ`). `k=3` goes into `default` and prints `Z`. Combined: `XYZZ`.",
  },
  "f4-1.4-b03": {
    prompt: "This program should calculate the sum `50 + 51 + ... + 60`, but its loop does not stop after 11 rounds as expected. Tap the line that contains the error.",
    explanation: "Line 5 (`i--;`) decreases `i` to `49, 48, ...`, moving away from `60`, so the condition `i <= 60` stays true. It should be `i++;`. (If it is run, Java only exits the loop after about 2 billion rounds when the `int` value overflows, and the `jumlah` printed is completely wrong.)",
  },
  "f4-1.4-b04": {
    prompt: "This code is meant to validate that the egg incubator temperature is between `37` and `39`°C, but a temperature of `45`°C is also accepted as `Normal`. Tap the wrong line.",
    lines: { "4": "  System.out.println(\"Warning\");" },
    explanation: "Line 2 uses `||` (OR) instead of `&&` (AND). Because `45.0 >= 37.0` is true, the whole condition immediately becomes true.",
  },
  "f4-1.4-b05": {
    prompt: "Select ALL the TRUE statements about control structures in the Java language.",
    options: { a: "A `do-while` loop is guaranteed to execute its loop body at least once", b: "The expression `(int)(Math.random() * 6) + 1` produces a random integer between `1` and `6`", c: "In an `if-else-if`, the following conditions will not be tested as soon as one true condition is found", d: "A `for` loop must have a `default:` block at the end of the loop", e: "The operator `&&` gives `true` when one condition is `true` and the other is `false`" },
    explanation: "`do-while` is a post-test loop (at least 1 time), `(int)(Math.random()*6)+1` generates `1..6`, and `if-else-if` stops testing after the first match.",
  },
  "f4-1.4-b06": {
    prompt: "Select ALL the Java loops that display exactly FIVE numbers, namely `9 18 27 36 45 `.",
    explanation: "The `for` loop with `c <= 45`, the `for` loop that prints `i * 9`, and the `do-while` with `c <= 45` print `9 18 27 36 45 `. The `do-while` loop with `c < 45` stops before printing `45`, while the `while` loop that increases `c` before printing starts with `18` and goes up to `54`.",
  },
  "f4-1.4-b07": {
    prompt: "Match each of the following Java syntax elements with its exact function in a control structure.",
    pairs: { p1: { right: "Exits a `switch` block or loop immediately" }, p2: { right: "Skips the remaining instructions of the current round to go to the next loop round" }, p3: { right: "The fallback choice in a `switch` if no `case` value matches" }, p4: { right: "Changes the boolean value of the condition (syarat) to its opposite value" } },
    explanation: "`break` ends a block, `continue` jumps to the next iteration, `default` handles unexpected cases in a `switch`, and `!` is the logical NOT operator.",
  },
  "f4-1.4-b08": {
    prompt: "Evaluate each of the following boolean expressions given `int x = 10, y = 0;` and `boolean aktif = false;`.",
    buckets: { benar: "Evaluates to true", palsu: "Evaluates to false" },
    explanation: "With `x = 10`, `y = 0`, `aktif = false`: `!aktif` is `true`, `x > 10` is `false`, and `!(x == 10)` inverts `true` to `false`.",
  },
  "f4-1.4-b09": {
    prompt: "Arrange the following lines of Java code to build a `while` loop that allows the user to try a password a maximum of 3 times and displays the number of the successful attempt. Assume that the object `Scanner sc` has been declared.",
    steps: { s4: "  if (input.equals(\"Pisang\")) { berjaya = true; System.out.println(\"Successful on attempt \" + cubaan); }", s6: "} // end of the attempt loop" },
    explanation: "The counter `cubaan` and the flag `berjaya` are declared before the `while` and tested together with `&&`. In the loop, the password is read first, then the `if` checks it and displays the current attempt number, and only then is `cubaan++` executed so that the number displayed is correct.",
  },
  "f4-1.4-b10": {
    prompt: "Aida saves RM500 with compound interest of 10% a year for 5 years: `for (int i = 1; i <= 5; i++) { baki = baki + (0.1 * baki); }`. Why does `baki` need to be declared as `double` and not `int`?",
    options: { a: "`0.1 * baki` produces a decimal value (sen) that cannot be stored by an `int`", b: "A `for` loop in Java does not allow a variable of type `int` to be updated inside the loop body", c: "The value `500` exceeds the maximum limit that can be stored by the data type `int`", d: "The operator `+` only works for adding values of type `double`, not `int`" },
    explanation: "The balances for years 1 and 2 are still whole numbers (`550.0`, `605.0`), but decimal values appear from year 3 (`605 × 1.1 = 665.5`). If `baki` is an `int`, this statement cannot be compiled because a `double` result cannot be assigned directly to an `int`; if it is forced with `(int)`, the sen value will be lost. So `double` is needed.",
  },
  "f4-1.4-b11": {
    prompt: "What is displayed by the following code that determines user access when `kod` is `\"PENTADBIR\"` (administrator)?",
    options: { a: "`Sistem dan data` (System and data)", b: "`Sistem dan data` (System and data) followed by `Tidak diterima` (Not accepted)", c: "`Tidak diterima` (Not accepted)", d: "`Data sahaja` (Data only)" },
    explanation: "The `.equals()` method compares the content of strings exactly. The match occurs at the second condition, the `else if` (`Sistem dan data`, System and data) and the `else` block is skipped.",
  },
  "f4-1.4-b12": {
    prompt: "Match each problem with the control structure that suits it best.",
    pairs: { p1: { left: "Showing `Genap` or `Ganjil` (even or odd) for one number", right: "`if-else`" }, p2: { left: "Showing the day name for a number from 1 to 7", right: "`switch-case`" }, p3: { left: "Printing a receipt exactly 50 times", right: "`for`" }, p4: { left: "Asking for a PIN at least once, and repeating if the PIN is wrong", right: "`do-while`" } },
    explanation: "Two possible results suit `if-else`, while many candidate values suit `switch-case`. A fixed number of repeats suits `for`, and a block that must happen at least once suits `do-while`.",
  },
  "f4-1.4-b13": {
    prompt: "Trace this game code. What is the final value of `mata`?",
    explanation: "The condition is true for `i = 1`, `3` and `6`, so `mata` goes up by `30`. For `i = 2`, `4` and `5`, `2` is taken away each time, giving `30 - 6 = 24`.",
  },
  "f4-1.4-b14": {
    prompt: "This loop should stop after three rounds, but it repeats without end. Tap the wrong line.",
    explanation: "On the third round, `flag` should be changed to `false` so that the condition `while (flag)` becomes false. As long as `flag` is `true`, the loop repeats.",
  },
  "f4-1.4-b15": {
    prompt: "Select ALL the TRUE statements about control structures.",
    options: { a: "In a `while` flowchart, the condition test symbol comes before the statement block", b: "Sequence control has three variations: `for`, `while` and `do-while`", c: "`Math.random()` uses the system time as its seed value", d: "The `&&` operator belongs to the category of relational operators", e: "Without `break;`, the statements of the next `case` also run" },
    explanation: "Sequence control has no variations; `for`, `while` and `do-while` are repetition control. `&&` is a logical operator because it joins conditions.",
  },
  "f4-1.4-b16": {
    prompt: "Sort each Java operator into its category.",
    buckets: { hubungan: "Relational operators", logikal: "Logical operators", tokok: "Increment or decrement operators" },
    explanation: "Relational operators compare two values. Logical operators join or reverse conditions, while `++` and `--` raise or lower the value of a counter.",
  },
  "f4-1.4-b17": {
    prompt: "Arrange the code to find the total of the even numbers `2 + 4 + 6 + ... + 20` using a `while` loop.",
    explanation: "`n` is added to `jumlah` first, and only then updated to the next even number. If `n += 2` comes first, the number `2` is left out and `22` is added instead.",
  },
  "f4-1.4-b18": {
    prompt: "Code A and Code B differ only in where the condition is tested. For which starting value of `x` do the two codes give **different** output?",
    explanation: "If `x = 4`, the condition `4 > 5` is false: `while` prints nothing, but `do-while` still prints `4` once. For values greater than `5`, both print the same numbers.",
  },
  "f4-1.4.1-i-q01": {
    prompt: "What output is displayed by the following Java code snippet?",
    accept: ["Not yet eligible"],
    explanation: "The condition `19 > 20` is `false`, so the `else` block is executed and displays `Belum layak` (Not yet eligible).",
  },
  "f4-1.4.1-i-q02": {
    prompt: "Predict the grade assigned to the variable `gred`.",
    explanation: "The condition `75 >= 80` is false, but `75 >= 75` is true (`A-`). The remaining `else if` branches will not be tested any more.",
  },
  "f4-1.4.1-i-q03": {
    prompt: "What is the final value of `bayaran` printed by this program?",
    explanation: "The expression `50 > 50` is `false` because the operator `>` does not include the value 50. The `if` block is skipped and `bayaran` stays `50`.",
  },
  "f4-1.4.1-i-q04": {
    prompt: "Trace the following nested `if` structure and type its output.",
    accept: ["Register first"],
    explanation: "The outer condition `20 >= 18` is true, so it enters the inner `if`. Since `daftar` is `false`, the inner `else` block displays `Daftar dahulu` (Register first).",
  },
  "f4-1.4.1-i-q05": {
    prompt: "What number is displayed at the end of the execution of the following code?",
    explanation: "Although `12 >= 5` is also true, the `if-else-if` structure stops testing as soon as the first condition `12 >= 10` is met (`hasil = 1`).",
  },
  "f4-1.4.1-i-q06": {
    prompt: "What is the final value of `mata` when both of these separate `if` statements are finished?",
    explanation: "Both blocks are separate `if` statements (not `else if`). `mata` becomes `15` in the first `if`, then meets the condition `15 >= 15` in the second `if` and becomes `18`.",
  },
  "f4-1.4.1-i-q07": {
    prompt: "What word is displayed by the Java code below?",
    explanation: "`37 > 37` is `false`. Next, `37 == 37` is `true`, so `Normal` is displayed.",
  },
  "f4-1.4.1-i-q08": {
    prompt: "What happens in a single `if` control structure (without `else`) when the boolean condition is `false`?",
    options: { a: "The `if` block is skipped and control goes straight to the line after it", b: "The program stops immediately with a run-time error", c: "The statement block in the `if` is still executed once", d: "The compiler rejects the code because there is no `else` block" },
    explanation: "An `if` control structure only executes the statements inside it if the condition is true; if it is false, the block is simply skipped.",
  },
  "f4-1.4.1-i-q09": {
    prompt: "In an `if-else-if` structure that has four conditions, what happens as soon as the second condition gives the value `true`?",
    options: { a: "Only the block of the second condition is executed and the remaining conditions are not tested", b: "The third and fourth conditions are still tested and executed if true", c: "The statements in the last `else` block are also executed together with the second condition", d: "The program repeats the tests from the first condition" },
    explanation: "In an `if-else-if` chain, only the statements attached to the first true condition will be executed; the remaining conditions are ignored.",
  },
  "f4-1.4.1-i-q10": {
    prompt: "Why does the following code always display `Lulus` (Pass) even though `markah` is `20`?",
    options: { a: "The `;` sign after `if (markah >= 40)` ends the `if` too early", b: "The operator `>=` is not valid when used with the data type `int`", c: "The value `20` is considered greater than `40` in Java", d: "There is no `else` statement placed after the closing brace of the `if` block" },
    explanation: "The semicolon `;` immediately after `if (...)` acts as an empty statement, so the `{ ... }` block below it is executed unconditionally.",
  },
  "f4-1.4.1-i-q11": {
    prompt: "What data type is produced by evaluating the condition expression inside the brackets of `if (<syarat>)` in Java?",
    options: { a: "boolean (`true` or `false`)", b: "int (`0` or `1` only)", c: "String (`\"Ya\"` or `\"Tidak\"`)", d: "double (`0.0` to `1.0`)" },
    explanation: "A conditional statement in Java evaluates the expression to the data type `boolean`, which has only two values, `true` (Benar) or `false` (Palsu).",
  },
  "f4-1.4.1-i-q12": {
    prompt: "A BMI table sets the category `Kurus` (Underweight) for a BMI of less than `20.6` and `Normal` for `20.6` to `26.4`. Which arrangement of conditions is the most accurate?",
    options: { a: "`if (bmi < 20.6)` for Underweight, followed by `else if (bmi <= 26.4)` for Normal", b: "`if (bmi <= 26.4)` for Normal, followed by `else if (bmi < 20.6)` for Underweight", c: "`if (bmi <= 20.6)` for Underweight, followed by `else if (bmi < 26.4)` for Normal", d: "`if (bmi = 20.6)` for Underweight, followed by `else if (bmi = 26.4)` for Normal" },
    explanation: "If `bmi <= 26.4` is tested first, a value such as `18.5` will wrongly go into `Normal`. Testing `bmi < 20.6` first separates `Kurus` (Underweight) accurately.",
  },
  "f4-1.4.1-i-q13": {
    prompt: "Programming has three types of control structure. Which group names all three?",
    options: { a: "for control, while control and do-while control only", b: "Sequence control, selection control and repetition control", c: "Input control, process control and output control", d: "Syntax control, logic control and runtime control" },
    explanation: "Control structures are divided into sequence, selection and repetition. `for`, `while` and `do-while` are only the forms of repetition control.",
  },
  "f4-1.4.1-i-q14": {
    prompt: "Which of these statements about sequence control is TRUE?",
    options: { a: "Instructions are chosen by a condition, and its variations are if-else and switch-case", b: "Instructions repeat while a condition is true, and its variations are for and while", c: "Instructions run from the last line to the first, with no variations", d: "Instructions run in order, and this structure has no variations" },
    explanation: "In sequence control, the program simply follows the instructions from top to bottom. Variations such as `if-else` or `while` exist only in selection control and repetition control.",
  },
  "f4-1.4.1-i-q15": {
    prompt: "In a drinks machine program, **step P** decides whether there is enough money, while **step Q** adds water little by little until the cup is full. What are the structures for P and Q?",
    options: { a: "P branching, Q repeating", b: "P repeating, Q branching", c: "P linear, Q branching", d: "P repeating, Q linear" },
    explanation: "A branching structure lets a decision be made, such as checking the money. A repeating structure lets the same step be done many times, such as adding water.",
  },
  "f4-1.4.1-i-q16": {
    prompt: "An ATM shows a different screen when the customer chooses \"view balance\" or \"withdraw money\". What is the role of selection control here?",
    options: { a: "It lets the same screen be shown again and again without end", b: "It lets every screen be shown one after another in sequence", c: "It lets a decision be made automatically based on the input", d: "It lets the customer change the machine's own program code" },
    explanation: "Selection control is a mechanism that lets a decision or choice be made automatically. The customer's choice is tested, and only the matching block of instructions runs.",
  },
  "f4-1.4.1-i-q17": {
    prompt: "Complete the sentence with two words. A program sentence such as \"Did the user choose to view the balance?\", which is a statement about the computer making a decision, is called a ______ ______ statement.",
    accept: ["Boolean conditional"],
    explanation: "A Boolean conditional statement compares values and gives a True or False result. That result decides which block of instructions runs.",
  },
  "f4-1.4.1-i-q18": {
    prompt: "Which group contains only forms of **selection** control structure?",
    explanation: "These four forms make a decision from a condition. `for`, `while` and `do-while` are forms of repetition control.",
  },
  "f4-1.4.1-i-q19": {
    prompt: "The fan is switched on if the room temperature is higher than 27°C; if not, the fan is switched off. Which `if-else` follows Java syntax?",
    explanation: "The condition goes in brackets `( )` after `if`, and each block of instructions goes in `{ }`. Java does not use the word `then`, and `else` is not followed by a condition.",
  },
  "f4-1.4.1-i-q20": {
    prompt: "The flowchart of an `if-else` structure has one diamond with two arrows going out. Where do the two arrows go?",
    options: { a: "True and False to the same statement box, then straight to the End", b: "True to a statement box and back to the diamond, while False goes to the End", c: "True to one statement box, False to another statement box, then both to the End", d: "True to the End and False back to the Start so that the program reads the input once more" },
    explanation: "In `if-else`, each result has its own statement. After one of the two statements runs, the paths meet again and go to the End.",
  },
  "f4-1.4.1-i-q21": {
    prompt: "In the flowchart of a single `if` structure (without `else`), what does the path reach when the condition is **false**?",
    options: { a: "The same process box as the path for a true condition", b: "The End symbol, without passing any process box", c: "The same diamond symbol, to test the condition once more", d: "A second process box kept for the false result" },
    explanation: "In an `if` structure, only the True path has a statement box. If the condition is false, the flow goes straight to the End.",
  },
  "f4-1.4.1-i-q22": {
    prompt: "What text does this code display?",
    explanation: "`30 >= 80`, `30 >= 60` and `30 >= 40` are all false. When no condition is true, the statement in the last `else` runs.",
  },
  "f4-1.4.1-i-q23": {
    prompt: "An `if-else-if` flowchart has Condition 1, Condition 2 and Condition 3. For one input, Condition 1 is **false** but Condition 2 is **true**. Which path is followed?",
    options: { a: "Condition 1 → Condition 2 → Statement 2 → End", b: "Condition 1 → Condition 2 → Statement 2 → Condition 3 → End", c: "Condition 1 → Statement 1 → Condition 2 → End", d: "Condition 1 → Condition 2 → Condition 3 → Statement 3 → End" },
    explanation: "The No path leads to the next condition, while the Yes path leads to the linked statement. After Statement 2 the flow goes straight to the End, so Condition 3 is not tested.",
  },
  "f4-1.4.1-ii-q01": {
    prompt: "Complete the keyword in the blank `____` to start the block that matches the value of the variable `bulan`.",
    explanation: "The keyword `switch` (entirely lowercase in Java) is used to test the value of a variable against several candidate `case` values.",
  },
  "f4-1.4.1-ii-q02": {
    prompt: "Type the complete statement (including `;`) at `____` so that the flow leaves the `switch` block after printing `Januari` (January).",
    explanation: "The expression `break;` is used as an instruction to exit the `switch` block so that the next `case` is not executed as well.",
  },
  "f4-1.4.1-ii-q03": {
    prompt: "What keyword needs to be placed before the colon `:` at `____:` to handle input that is not in any `case`?",
    explanation: "The `default:` block is executed when the test value does not match any `case` value in the `switch` structure.",
  },
  "f4-1.4.1-ii-q04": {
    prompt: "Note the absence of `break;` in `case 2`. What output is printed on this one line?",
    explanation: "When `kod` is `2`, `B` is printed. Because there is no `break;` in `case 2`, execution falls straight through to `case 3` (`C`) and stops at the `break;` there.",
  },
  "f4-1.4.1-ii-q05": {
    prompt: "What is the final value of `markah` after the following `switch` block has finished executing?",
    explanation: "The value `poin = 3` matches `case 3`. The operation `markah += 26` adds `26` to the original value `10`, giving `36`.",
  },
  "f4-1.4.1-ii-q06": {
    prompt: "Complete the case label to match the character value `'B'` in the blank `____` (include the keyword `case` and the `:` sign).",
    explanation: "A `char` value in a `case` label must be enclosed in single quotation marks and followed by a colon, that is `case 'B':`.",
  },
  "f4-1.4.1-ii-q07": {
    prompt: "What is the main function of the `break;` statement in each `case` block of a `switch-case` structure?",
    options: { a: "To exit the `switch` block after the matching `case` is finished", b: "To end the whole `main` method and close the Java program", c: "To jump straight to the `default` block for a final check", d: "To repeat the `switch` test from the first `case`" },
    explanation: "The instruction `break;` directs control out of the `switch` block. Without it, the statements in the next `case` will also be executed.",
  },
  "f4-1.4.1-ii-q08": {
    prompt: "Which of the following situations is NOT suitable to be written directly using `case` labels in a Java `switch-case` structure?",
    options: { a: "Testing a range of decimal numbers such as `markah >= 75.5`", b: "Matching the integer month numbers `1` to `12` with month names", c: "Matching job codes of type `String` such as `\"KERANI\"` and `\"PENGURUS\"`", d: "Matching grades of type `char` such as `'A'`, `'B'`, and `'C'`" },
    explanation: "A `switch` test matches exact values (integers, characters or strings) and does not accept the type `double` or range relational operators in `case` labels.",
  },
  "f4-1.4.1-ii-q09": {
    prompt: "What is the output of the following code when `pilihan` is `9`?",
    options: { a: "It displays `Tamat` (End) only", b: "It produces a run-time error because there is no `default` block", c: "It displays `Keluar Wang` (Withdraw Money) followed by `Tamat` (End)", d: "No output is displayed at all" },
    explanation: "The `default` block is optional. If no `case` matches and there is no `default`, the `switch` block is skipped and the line after it (`Tamat`) is executed.",
  },
  "f4-1.4.1-ii-q10": {
    prompt: "Arrange the following lines of Java code to form a `switch-case` structure that displays only one service counter message, with `default` placed as the last choice.",
    steps: { s7: "    System.out.println(\"Other Counter\");", s8: "} // end of switch" },
    explanation: "The structure begins with the test variable and the header `switch (kaunter) {`, followed by the `case 1:` block that ends with `break;` (so that `Kaunter Lain` (Other Counter) is not printed as well), then `default:` as the last choice and the closing `}`.",
  },
  "f4-1.4.1-ii-q11": {
    prompt: "Arrange the steps in the execution flow of a `switch-case` structure when the test value does not match `case 1` but matches `case 2`.",
    steps: { s1: "The value of the expression inside `switch (ujian)` is evaluated first", s2: "Compare the test value with `case 1`: the result is no match", s3: "Compare the test value with `case 2`: the result is a match", s4: "Execute the group of statements under `case 2`", s5: "Meet the instruction `break;` and exit the `switch` block straight away without checking `default`" },
    explanation: "Java tests the candidate `case` values in order until a match is found, executes its statements, and exits the `switch` as soon as it meets `break;`.",
  },
  "f4-1.4.1-ii-q12": {
    prompt: "An app has to choose one of 12 month names. What is the weakness if all the choices are written with `if-else-if`?",
    options: { a: "The structure can test only two conditions in one program", b: "The statement must be repeated many times and can be confusing", c: "Every month name will be shown because each condition is carried out", d: "The structure cannot compare whole numbers" },
    explanation: "For many decisions, the `if-else-if` statement has to be repeated many times and this can cause confusion. That is why the `switch-case` structure is used.",
  },
  "f4-1.4.1-ii-q13": {
    prompt: "Why is `switch-case` easier to understand than `if-else-if` when there are many choices?",
    options: { a: "Each `case` can test a range of values such as `>= 80`", b: "The program does not need any value to test", c: "A `case` block stops by itself even without `break;`", d: "One test value is matched with several `case` candidates" },
    explanation: "In `switch-case`, the test value is written only once and then matched with the `case` candidates. This overcomes the weakness of `if-else-if`, which has to repeat the statement.",
  },
  "f4-1.4.1-ii-q14": {
    prompt: "A student adds a `default` block to a `switch` structure that had only `case 1` and `case 2`. What is now guaranteed?",
    options: { a: "The statements of both `case` blocks always run", b: "The test value always matches `case 1`", c: "At least one group of statements runs", d: "The `switch` structure repeats until a `case` matches" },
    explanation: "If no `case` matches, `default` runs instead. So whatever the test value is, at least some statement runs.",
  },
  "f4-1.4.1-ii-q15": {
    prompt: "What output does this code display?",
    explanation: "`bulan` is `8`, so only the statement in `case 8` runs. The day and year are joined with `-Ogos-` to give `5-Ogos-2027`, then `break;` leaves the `switch` block.",
  },
  "f4-1.4.1-ii-q16": {
    prompt: "This code should print only `Teh` when `pilihan` is `1`, but its output is `TehKopi`. Which correction is right?",
    options: { a: "Change the `break;` in `case 2` to `default`", b: "Add `break;` after the line that prints `Teh`", c: "Remove the whole `default` line from the `switch` block", d: "Put `case 2` before `case 1`, and keep the other lines" },
    explanation: "Without `break;` in `case 1`, the statement in `case 2` also runs. The `break;` instruction takes the flow out of the `switch` block as soon as `Teh` is printed.",
  },
  "f4-1.4.1-ii-q17": {
    prompt: "A `switch` block has `case 1`, `case 2` and `default`. The test value is `9`. Put its flow in order.",
    steps: { s1: "The test value `9` is taken from the brackets of `switch`", s2: "The test value is compared with `case 1`: no match", s3: "The test value is compared with `case 2`: no match", s4: "The `default` group of statements runs", s5: "The program goes on to the line after the `switch` block" },
    explanation: "Each `case` is tested in turn. When none matches, `default` runs first, and only then does the flow leave the `switch` block.",
  },
  "f4-1.4.1-ii-q18": {
    prompt: "At a post office, each customer goes to the counter that offers the service he or she needs. If this is compared with `switch-case`, what do the **counters** stand for?",
    options: { a: "The test value in the brackets of `switch`", b: "The `break;` instruction in each block", c: "The loop that repeats the `switch` block", d: "The `case` candidates that are available" },
    explanation: "The customer's need is the input or test value, while each counter is one candidate. The input is matched with the right candidate, just as in `switch-case`.",
  },
  "f4-1.4.1-ii-q19": {
    prompt: "The test value of a `switch` can be a string. What text does this code display?",
    explanation: "The string `\"JURUTEKNIK\"` matches the second `case`, so `Capaian sistem sahaja` is displayed. A `switch` test can be a number, a letter or a string.",
  },
  "f4-1.4.2-q01": {
    prompt: "State the boolean result (`true` or `false`) displayed by the following code.",
    explanation: "`-5 != 0` is `true` and `-5 < -2` is also `true` (because -5 is smaller than -2). The combination `true && true` gives `true`.",
  },
  "f4-1.4.2-q02": {
    prompt: "What output is displayed by this mark range validation program?",
    accept: ["Not valid"],
    explanation: "The operator `&&` requires both conditions to be true. Although `105 >= 0` is true, `105 <= 100` is false, so the result is `false` (`Tidak sah`, Not valid).",
  },
  "f4-1.4.2-q03": {
    prompt: "Predict the output of the fever temperature checking code below.",
    accept: ["Fever"],
    explanation: "The operator `||` (OR) only needs one of the conditions to be true. Since `39.0 > 37.0` is `true`, the whole condition becomes `true` (`Demam`, Fever).",
  },
  "f4-1.4.2-q04": {
    prompt: "What text is displayed when the logical operator `!` is used as follows?",
    accept: ["You passed"],
    explanation: "`83 >= 40` makes `lulus = true`. The expression `!lulus` inverts it to `false`, so the `else` block (`Anda lulus`, You passed) is executed.",
  },
  "f4-1.4.2-q05": {
    prompt: "Type the boolean value (`true` or `false`) printed by the following statement.",
    explanation: "Inside the brackets: `a == 10` is `true` and `b < 15` is `false`, so `true || false` gives `true`. The operator `!` changes it to `false`.",
  },
  "f4-1.4.2-q06": {
    prompt: "What category is displayed by the voting eligibility code below?",
    accept: ["Need to register"],
    explanation: "In the first condition, `18 >= 18 && false` is `false`. In the `else if`, `18 >= 18` is `true` and `!false` is `true`, so `Perlu daftar` (Need to register) is printed.",
  },
  "f4-1.4.2-q07": {
    prompt: "Complete the two-character logical operator at `____` so that the clothes are taken in when it is already `malam` (night) OR `hujan` (raining).",
    explanation: "In Java, the logical operator OR is written using two vertical bars `||`, which is true when at least one condition is true.",
  },
  "f4-1.4.2-q08": {
    prompt: "Which of the following pairs of relational operators and their meanings is CORRECT in the Java language?",
    options: { a: "`!=` means not equal to, while `==` means equal to", b: "`=` means equal to, while `<>` means not equal to", c: "`=>` means greater than or equal to, while `=<` means less than or equal to", d: "`&&` means not equal to, while `||` means equal to" },
    explanation: "The Java relational operator table sets out `==` (equal to), `!=` (not equal to), `>`, `>=`, `<`, and `<=`.",
  },
  "f4-1.4.2-q09": {
    prompt: "The temperature of an egg incubator box must be within the range of `37` to `39`°C (including 37 and 39). Which Java condition expression is correct?",
    explanation: "Both the lower and upper boundaries must be met at the same time using `&&`, and `>=` / `<=` include the values 37 and 39.",
  },
  "f4-1.4.2-q10": {
    prompt: "Why is the expression `if (markah >= 0 || markah <= 100)` WRONG for checking whether a mark is within the valid range of 0 to 100?",
    options: { a: "A number outside the range such as `150` meets `markah >= 0`, so the result is still `true`", b: "The operator `||` cannot be combined with the relational operators `>=` and `<=`", c: "The mark `50` will give `false` because it meets both conditions at the same time", d: "The Java compiler only allows `||` to be used on variables of type `boolean`" },
    explanation: "With `||`, the mark `150` meets `150 >= 0` (`true`) and `-20` meets `-20 <= 100` (`true`), so all numbers are considered valid.",
  },
  "f4-1.4.2-q11": {
    prompt: "Based on the logic truth table, when does the expression `p && q` give the value `true`?",
    options: { a: "Only when both `p` and `q` are `true`", b: "When `p` is `true` and `q` is `false`", c: "When both `p` and `q` are `false`", d: "As long as either `p` or `q` is `true`" },
    explanation: "The logical operator AND (`&&`) requires all the boolean conditions to be `true`; if any one is `false`, the result is `false`.",
  },
  "f4-1.4.2-q12": {
    prompt: "Which expression gives the SAME boolean result as `!(markah >= 40)` for EVERY value of `int markah`?",
    explanation: "The opposite of `markah >= 40` (40 and above) is `markah < 40` (less than 40, not including 40). Check the boundary value 40: `!(40 >= 40)` is `false`, but `40 <= 40` is `true`, so `markah <= 40` is not equivalent.",
  },
  "f4-1.4.2-q13": {
    prompt: "The condition `umur >= 13 && umur <= 17` uses two categories of operators. What are the two categories?",
    options: { a: "Relational operators and logical operators", b: "Arithmetic operators and relational operators", c: "Assignment operators and logical operators", d: "Increment operators and decrement operators" },
    explanation: "`>=` and `<=` are relational operators because they compare two values. `&&` is a logical operator because it joins two conditions.",
  },
  "f4-1.4.2-q14": {
    prompt: "What is the function of logical operators such as `&&` and `||` in a condition?",
    options: { a: "To compare two values and find which one is larger", b: "To store a new value in the variable on the left side", c: "To join Boolean expressions into a more complex condition", d: "To repeat a block of statements until its condition is no longer true" },
    explanation: "Relational operators compare two values, while logical operators join the results of those comparisons. For example, `suhu > 37 && batuk` is a more complex condition.",
  },
  "f4-1.4.2-q15": {
    prompt: "In the expression `kelajuan > 110`, what are its three parts called, in order from left to right?",
    options: { a: "Condition value, comparison operator, variable", b: "Variable, logical operator, condition value", c: "Condition value, logical operator, variable", d: "Variable, comparison operator, condition value" },
    explanation: "`kelajuan` is the variable, `>` is the comparison operator and `110` is the condition value. `>` is not a logical operator because it compares values; it does not join conditions.",
  },
  "f4-1.4.2-q16": {
    prompt: "Three logical operators are commonly used in programs. Two of them are AND and OR. Type the name of the third one.",
    explanation: "The three common logical operators are AND (`&&`), OR (`||`) and NOT (`!`). NOT changes a Boolean value to its opposite.",
  },
  "f4-1.4.2-q17": {
    prompt: "Relational operators are also known as comparison operators. Why?",
    options: { a: "They test whether one value is larger or smaller than another", b: "They change a Boolean value to the opposite value", c: "They join several conditions so that all are tested together", d: "They add one to the value of a variable" },
    explanation: "Operators such as `>` and `<` compare the value of a variable with the condition value. Joining conditions and reversing Boolean values are the work of logical operators.",
  },
  "f4-1.4.2-q18": {
    prompt: "What text does this code display?",
    explanation: "`0 > 0` is false, so the second condition is tested. `0 == 0` is true, so `Pulang modal` is displayed.",
  },
  "f4-1.4.2-q19": {
    prompt: "Free tickets are given to children under 7, senior citizens aged 60 and above, or club members. What Boolean value (`true` or `false`) is printed?",
    explanation: "`15 < 7` is false, `15 >= 60` is false and `ahli` is also `false`. The `||` operator gives `false` only when every condition is false.",
  },
  "f4-1.4.2-q20": {
    prompt: "Type the logical operator in `____` so that the message is shown ONLY when the age is between 13 and 17.",
    explanation: "The age must meet both conditions at the same time, so the AND operator is needed. In Java, AND is written `&&`.",
  },
  "f4-1.4.2-q21": {
    prompt: "A train door may close when there is **no** passenger at the door **and** the signal light is green. Given the Boolean variables `adaPenumpang` and `lampuHijau`, which condition is correct?",
    explanation: "`!adaPenumpang` means there is no passenger, and `&&` makes sure both conditions are true. If the whole expression is put inside `!( )`, the door may close even when the light is not green.",
  },
  "f4-1.4.3-q01": {
    prompt: "Classify each of the following execution features under the `for`, `while`, or `do-while` loop.",
    buckets: { for: "for loop", while: "while loop", dowhile: "do-while loop" },
    cards: { c1: "The initialiser, terminating condition and increment are written together in the brackets at the start of the loop", c2: "Counter-based repetition for a number of rounds that is already known", c3: "Condition-based repetition that tests the condition first, suitable when the number of rounds is not yet known", c4: "The brackets at the start of the loop contain only the condition; the control variable is initialised before the loop and updated inside the loop body", c5: "Tests the boolean condition after the loop body is executed", c6: "Guarantees that the statement block is executed at least once" },
    explanation: "`for` gathers the initialiser, condition and increment in the brackets at the start of the loop and is suitable for counter-based repetition. `while` is condition-based repetition: its brackets contain only the condition, the control variable is managed outside the brackets, and the condition is tested first. `do-while` tests the condition at the end, so the loop body is executed at least once.",
  },
  "f4-1.4.3-q02": {
    prompt: "Separate each component in the header `for (int i = 1; i <= 10; i++)` according to its role.",
    buckets: { pemula: "Initialiser (Start)", penamat: "Terminator (Test Condition)", penambah: "Increment (Update)" },
    cards: { c1: "`int i = 1`: declares the counter with a starting value", c2: "Executed only once, before the first round begins", c3: "`i <= 10`: a boolean expression that determines whether the loop continues", c4: "If it is `false`, the loop will be ended immediately", c5: "`i++`: updates the counter value after every round", c6: "Executed at the end of each repetition before the condition is checked again" },
    explanation: "The header `for (pemula; penamat; penambah)` (initialiser; terminator; increment) initialises the counter once, tests the terminating condition before every round, and updates the counter after the loop body.",
  },
  "f4-1.4.3-q03": {
    prompt: "Determine whether each of the following code snippets produces a Loop That Ends Normally or an Infinite Loop (Endless).",
    buckets: { normal: "Ends Normally", infiniti: "Infinite Loop" },
    explanation: "An infinite loop occurs when the loop condition never becomes `false`: `n` in the loop that only prints its value and the flag `selesai` are never updated, while `i` is always odd (`1, 3, 5, ...`) and so skips `10`, meaning `i != 10` stays `true`. The loops `n -= 1` (5 rounds), `i += 3` until it exceeds `20` (7 rounds) and `k--` until `7` (3 rounds) end normally.",
  },
  "f4-1.4.3-q04": {
    prompt: "Classify each of the following loop snippets according to the number of times the `print` statement is executed.",
    buckets: { sifar: "0 Times", sekali: "1 Time", tiga: "3 Times" },
    explanation: "`for` and `while` loops with a false initial condition run 0 times, while a `do-while` with a false condition still runs 1 time.",
  },
  "f4-1.4.3-q05": {
    prompt: "Match the following problem situations to the category of Counter-Based or Condition-Based Repetition Control.",
    buckets: { pembilang: "Counter-Based Repetition", syarat: "Condition-Based Repetition" },
    cards: { c1: "Calculating Aida's bank savings balance after exactly 5 years of annual interest", c2: "Displaying the 3 times table starting from 1 to 12", c3: "Adding up all the consecutive integers from 2 to 100", c4: "Asking for a password repeatedly as long as the user's input is not equal to `RekodLaluanRahsia`", c5: "Repeating the calculation of the difference between two numbers as long as the user types `\"Ya\"` (Yes)", c6: "An air conditioner keeps cooling the room as long as the room temperature is above the target level" },
    explanation: "If the number of repetitions is known in advance (5 years, 1..12, 2..100), use a counter; if it depends on an event/input, use condition-based repetition.",
  },
  "f4-1.4.3-q06": {
    prompt: "What output is produced by the following `for` loop?",
    explanation: "`n` starts at `2` and increases by `3` every round: `2`, `5`, `8`, and `11` (because `11 <= 11` is still true). When `n` becomes `14`, the loop stops.",
  },
  "f4-1.4.3-q07": {
    prompt: "What is the main difference between the `while` and `do-while` repetition control structures?",
    options: { a: "`while` tests the condition before the loop body is executed, while `do-while` tests it afterwards", b: "`while` only accepts integer conditions, while `do-while` accepts boolean conditions", c: "`do-while` does not need the condition variable to be updated inside the loop", d: "`while` is guaranteed to execute the statements at least once, while `do-while` can be 0 times" },
    explanation: "The position of the condition test distinguishes the two: `while` tests at the start, while `do-while` executes the block once first before testing the condition.",
  },
  "f4-1.4.3-q08": {
    prompt: "Look at the closing syntax of the `do-while` loop in Java. Which way of writing it is CORRECT in terms of notation?",
    explanation: "In Java, the structure `do { ... } while (<ujian>);` must end with a semicolon `;` after the brackets of the `while` condition. Without that `;`, the compiler reports a syntax error.",
  },
  "f4-1.4.3-q09": {
    prompt: "What is the output of the following Java code snippet?",
    options: { d: "An infinite loop prints `4,4,4,...`" },
    explanation: "`n` is printed first before 1 is subtracted: it prints `4,`, `3,`, `2,`, `1,`. When `n` becomes `0`, the condition `0 > 0` is false and the loop ends.",
  },
  "f4-1.4.3-q10": {
    prompt: "What is the role of the `continue;` statement when it is met inside the body of a `for`, `while`, or `do-while` loop?",
    options: { a: "It skips the rest of the current round and goes straight to the next round", b: "It ends the whole loop immediately like the `break;` instruction", c: "It resets the loop counter back to the starting value `0`", d: "It automatically turns the loop into an infinite loop" },
    explanation: "According to the textbook, `continue` carries on directly to the next round of the loop without executing the remaining statements in that round.",
  },
  "f4-1.4.3-q11": {
    prompt: "Which order shows the flow of one round of a `for` loop correctly?",
    options: { a: "Set counter → run block → update counter → test condition → run block again", b: "Set counter → test condition → run block → update counter → test condition again", c: "Set counter → test condition → update counter → run block → test condition again", d: "Test condition → set counter → run block → update counter → set counter again" },
    explanation: "The counter is set only once, then the condition is tested before the block runs. After the block, the counter is updated and the flow returns to the condition test.",
  },
  "f4-1.4.3-q12": {
    prompt: "Sort each flowchart feature into the `while` loop or the `do-while` loop.",
    buckets: { while: "while flowchart", dowhile: "do-while flowchart" },
    cards: { c1: "After Start, the flow reaches the condition test symbol first", c2: "After Start, the flow reaches the statement block first", c3: "The True arrow points straight to the statement block", c4: "The True arrow returns to the flow line before the statement block", c5: "The False path at the first test leads to End without passing the block", c6: "The condition test symbol is placed after the statement block" },
    explanation: "In `while`, the condition diamond comes before the block, and the True arrow points to that block. In `do-while`, the block comes first, and the True arrow returns to the flow line before the block.",
  },
  "f4-1.4.3-q13": {
    prompt: "In the flowchart of a `while` loop, the arrow after the statement block turns back to the condition test symbol. What is its purpose?",
    options: { a: "So that the same Boolean condition is tested again and again", b: "So that one of two different blocks is chosen", c: "So that the variable is declared again on every round of the loop", d: "So that the loop ends after only one round" },
    explanation: "After each round, the same condition is tested again. The loop goes on if the result is still true, and ends when the result is false.",
  },
  "f4-1.4.3-q14": {
    prompt: "The loop below is an infinite loop. Which statement in `____` stops it as soon as three stars are printed?",
    explanation: "`break;` together with `if` takes the flow out of an infinite loop. `continue;` only goes on to the next round, so the loop would not stop.",
  },
  "f4-1.4.3-q15": {
    prompt: "What value of `x` is printed after this `while` loop ends?",
    explanation: "The value of `x` changes from `1` to `3`, `9` and `27`. `9 < 20` is still true, so one more round is made; `27 < 20` is false, so the loop ends.",
  },
  "f4-1.4.3-q16": {
    prompt: "What is the output of this `do-while` loop?",
    options: { a: "No output at all", b: "`8` and then `12`", c: "`8` only", d: "`8`, `12`, `16` and so on without end" },
    explanation: "The block runs first, so `8` is printed and `n` becomes `12`. Only then is `12 < 8` tested; the result is false, so the loop ends after one round.",
  },
  "f4-1.4.3-q17": {
    prompt: "These expressions come from the brackets of several `for (pemula; penamat; penambah)` loops. Put each expression in the right part.",
    buckets: { pemula: "Initialiser (pemula)", penamat: "Stop condition (penamat)", penambah: "Update (penambah)" },
    explanation: "The initialiser declares the counter with a starting value, the stop condition is what is tested, and the update changes the counter. The update does not have to be `++`; you can set its value yourself.",
  },
  "f4-1.4.4-q01": {
    prompt: "What is the new value of `i` after the following statements are executed?",
    explanation: "`i += 2` adds 2 to 5 to make `7`. Then the decrement operator `i--` subtracts 1 from 7, giving the final value `6`.",
  },
  "f4-1.4.4-q02": {
    prompt: "Note the difference made by the postfix increment `x++`. What number is printed by the line `System.out.println(y)`?",
    explanation: "For the postfix increment `x++`, the original value of `x` (`8`) is assigned to `y` first, before `x` is incremented to `9`.",
  },
  "f4-1.4.4-q03": {
    prompt: "Complete the multiplier at `____` so that this expression generates a random dice number in the range `1` to `6`.",
    explanation: "`Math.random() * 6` produces a decimal value from `0.0` to `< 6.0`. The conversion `(int)` gives `0..5`, and `+ 1` shifts it to `1..6`.",
  },
  "f4-1.4.4-q04": {
    prompt: "What is the MAXIMUM integer value that can be stored in `nom` by the statement below?",
    explanation: "`Math.random()` produces a value `< 1.0`, so `Math.random() * 10` is always `< 10.0`. After truncating with `(int)` without `+ 1`, its range is `0` to `9`.",
  },
  "f4-1.4.4-q05": {
    prompt: "Complete the boolean value at `____` so that the flag `flag` stops the `do-while` loop when the user chooses to stop.",
    explanation: "The boolean flag (`flag`) needs to be set to `false` (lowercase) so that the condition `while (flag)` becomes false and the loop ends.",
  },
  "f4-1.4.4-q06": {
    prompt: "What is the final value of the counter `kiraGenap` after the following loop ends?",
    explanation: "Between `1` and `7`, the numbers that meet `i % 2 == 0` are `2`, `4`, and `6`. So `kiraGenap++` is executed `3` times.",
  },
  "f4-1.4.4-q07": {
    prompt: "Which of the following expressions does NOT have the same meaning as `i = i + 1;` in Java?",
    explanation: "`i += 1`, `i++`, and `++i` all increase the value of `i` by 1. In contrast, `i =+ 1` only assigns the positive value `+1` to `i`!",
  },
  "f4-1.4.4-q08": {
    prompt: "Which Java expression is correct for generating one random integer in the range `1` to `100`?",
    explanation: "Note the brackets: `(int)(Math.random() * 100) + 1` produces `1` to `100`. If written as `(int)Math.random() * 100 + 1`, `Math.random()` is truncated to `0` first and so always produces `1`. Without `+ 1`, the range is `0` to `99`, while `Math.round(Math.random() * 100)` can produce `0`.",
  },
  "f4-1.4.4-q09": {
    prompt: "What is the difference between the prefix increment `++i` and the postfix increment `i++` when used inside a larger expression?",
    options: { a: "`++i` increments `i` before its value is used in the expression, while `i++` uses the original value first", b: "`++i` adds `2` to `i`, while `i++` adds only `1`", c: "`++i` is only valid in a `while` loop, while `i++` is only valid in a `for` loop", d: "`i++` increments the value before the expression is evaluated, while `++i` increments it after the expression is evaluated" },
    explanation: "The prefix increment (`++i`) performs the addition before the value is used in the rest of the expression, while the postfix increment (`i++`) performs the addition after the original value is used.",
  },
  "f4-1.4.4-q10": {
    prompt: "Arrange the following lines of code to build a program that calculates the factorial of `5` (`5 * 4 * 3 * 2 * 1 = 120`) using `do-while` and the decrement operator.",
    explanation: "The variables `n` and `faktorial` are initialised first, followed by the `do { ... }` body that multiplies by `n` and decrements it with `n--`, closed with `} while (n >= 1);` before printing the result.",
  },
  "f4-1.4.4-q11": {
    prompt: "Arrange the code steps that use a `boolean` flag and `Math.random()` to roll a dice until the number `6` is obtained.",
    steps: { s7: "} // end of while" },
    explanation: "The flag `dapatEnam` and the counter `kiraan` are initialised before the loop. `while (!dapatEnam)` keeps repeating; in the loop body, `dadu` must be generated before the `if` checks it, and the flag is changed to `true` as soon as `dadu == 6`. `kiraan++` can be placed anywhere in the loop body because it is still executed once for each roll.",
  },
  "f4-1.4.4-q12": {
    prompt: "What is `Math.random()` in Java?",
    options: { a: "An operator that adds one to the counter", b: "A sub-program that generates random numbers", c: "A data type that stores only true or false", d: "A statement that takes the flow out of a loop" },
    explanation: "`Math.random()` is a Java sub-program for generating random numbers. The increment operator is `++`, the true or false type is `boolean`, and the statement that leaves a loop is `break`.",
  },
  "f4-1.4.4-q13": {
    prompt: "To begin generating random numbers, `Math.random()` needs a seed value. Where does the seed value come from?",
    options: { a: "User input through `Scanner`", b: "The loop counter", c: "The value of the Boolean flag `flag`", d: "The system time" },
    explanation: "`Math.random()` uses the system time as its seed value. The programmer does not have to enter it.",
  },
  "f4-1.4.4-q14": {
    prompt: "This expression generates a lucky draw number. What is the **smallest** number it can generate?",
    explanation: "`Math.random()` is between `0` and `1`, so `(int)(Math.random() * 50)` can be `0`. After `+ 1`, the smallest value is `1` and the largest is `50`.",
  },
  "f4-1.4.4-q15": {
    prompt: "This `for` loop uses `i -= 2`. How many times does the statement `kira++;` run?",
    explanation: "`i` is `10`, `8` and `6`, so `kira++` runs 3 times. When `i` becomes `4`, the condition `4 > 4` is false and the loop ends.",
  },
  "f4-1.4.4-q16": {
    prompt: "Arrange the code so that the program prints one random number, then reads the user's answer, and repeats this while the user types `ya`. The object `Scanner sc` has been declared.",
    explanation: "The flag `flag` is declared before the loop so that it can be tested in `while (flag)`. The answer `ya` keeps `flag` as `true`; any other answer makes it `false` and the loop ends.",
  },
  "f4-1.4.4-q17": {
    prompt: "A `for` loop throws a dice 20 times, and the counter `enam` records how many times the number 6 appears. Where should `int enam = 0;` be written?",
    options: { a: "Outside the loop, before the loop starts", b: "Inside the loop, before the dice is thrown", c: "Inside the `if` block that checks for the number 6", d: "Outside the loop, after the loop ends" },
    explanation: "The counter is declared outside the loop and given the starting value 0. If it is written inside the loop, its value goes back to 0 on every throw.",
  },
  "f4-1.4.4-q18": {
    prompt: "What number does this code print?",
    explanation: "`--a` lowers `a` to `3` before its value is used, so `b` is also `3`. The sum is `3 + 3 = 6`.",
  },
  "f4-1.5-b01": {
    prompt: "This program is meant to calculate the DIVISION of two numbers (`nombor1` divided by `nombor2`), but its formula contains a logic error. Tap the wrong line.",
    lines: { "4": "System.out.println(\"The result of the division is \" + hasil);" },
    explanation: "Line 4 calculates the average `(nombor1 + nombor2) / 2.0` (`9.0`) instead of the division operation `(double) nombor1 / nombor2` (`5.0`).",
  },
  "f4-1.5-b02": {
    prompt: "Based on Formative Exercise 1.5 Question 8, the compiler reports `Syntax error, insert \";\" to complete Statement`. Tap the line that has the syntax error.",
    lines: { "4": "System.out.println(x + y + \"to\\n\" + z);" },
    explanation: "Line 3 (`y = \"World \"`) is missing the semicolon `;` at the end of the statement.",
  },
  "f4-1.5-b03": {
    prompt: "Convert the temperature `fahrenheit = 77.0` to `celsius` in the code below. What value of `celsius` is obtained?",
    explanation: "`fahrenheit - 32 = 77.0 - 32 = 45.0`. Then `(5.0 / 9) * 45.0 = 5.0 * 5.0 = 25.0`.",
  },
  "f4-1.5-b04": {
    prompt: "Trace the change in the value of the variable `milo` after a 5% discount in the following statements. Type its final value (two decimal places).",
    explanation: "`20.00 * 3 = 60.00`. After subtracting the 5% discount (`60.00 * 95 / 100.0`), the value of `milo` is `57.00`.",
  },
  "f4-1.5-b05": {
    prompt: "Match each of the following messages or symptoms with its exact cause in Java programming.",
    pairs: { p1: { right: "The statement does not end with a semicolon" }, p2: { right: "The spelling or letter case of the variable is different from the declaration" }, p3: { right: "A run-time error caused by an operation that divides an integer by zero" }, p4: { left: "There is no error message but the difference `20 - 13` displays `33`", right: "A logic error caused by using the operator `+` instead of `-`" } },
    explanation: "Compiler messages refer to syntax errors, `ArithmeticException` refers to a run-time error, while inaccurate output without an error message is a logic error.",
  },
  "f4-1.5-b06": {
    prompt: "Classify each of the following Java code writing practices as a Best Practice or a Weak / Invalid Practice.",
    buckets: { baik: "Best Practice", lemah: "Weak / Invalid Practice" },
    cards: { c1: "Using the names `luasSegitiga` and `tapak`, which clearly describe the data", c2: "Writing consistent indentation for every class, method, and control structure block", c3: "Writing the comment `// Calculate the area of a triangle` before the formula line", c4: "Declaring `int 1nombor = 5;`, which begins with a digit", c5: "Using `double` for all whole number loop counters from `1` to `10`", c6: "Naming five different variables `a`, `b`, `c`, `d`, and `e`" },
    explanation: "Best practice combines valid meaningful names, data types that conserve resources, clear comments, and consistent indentation.",
  },
  "f4-1.5-b07": {
    prompt: "Arrange the following lines of Java code according to best practice structure and style for calculating the difference between two numbers.",
    steps: { s1: "// Program to calculate the difference between two numbers", s6: "    System.out.println(\"Difference: \" + beza);", s7: "  } // end of the main method", s8: "} // end of the TolakDuaNombor class" },
    explanation: "The program begins with a title comment, the class declaration and an indented `main` method, followed by input, process, output, and neatly ordered closing of the blocks.",
  },
  "f4-1.5-b08": {
    prompt: "Select ALL the TRUE statements about the special character `\\n` and the `DecimalFormat` class in Java.",
    options: { a: "The character `\\n` inside a `println` or `print` string creates a new line of text", b: "`new DecimalFormat(\"#.00\")` formats a decimal value to two decimal places", c: "The `DecimalFormat` class needs to be imported using `import java.text.DecimalFormat;`", d: "The character `\\n` is the syntax for starting a multi-line comment", e: "`df.format(harga)` changes the data type of the original variable in memory to `int`" },
    explanation: "`\\n` inserts a new line, it does not start a comment. `java.text.DecimalFormat` (which needs to be imported) with the pattern `\"#.00\"` returns a string (`String`) formatted to two decimal places, while the original variable `harga` remains a `double` and its value does not change.",
  },
  "f4-1.5-b09": {
    prompt: "Select ALL the changes needed to fix all the errors in the following code: `int Kilometer = 20; int meter = Kilometer / 1000; System.out.println(kilometer)`.",
    options: { a: "Change the km to m conversion formula from `Kilometer / 1000` to `Kilometer * 1000` (fixes the logic error)", b: "Change `kilometer` in `println` to `meter` so that it displays the conversion result and does not trigger a letter case error", c: "Add a semicolon `;` at the end of the statement `System.out.println(...)` (fixes the syntax error)", d: "Change the variable name `meter` to `1meter` so that it is shorter" },
    explanation: "1 km = 1000 m requires multiplication (`* 1000`), the output should print the variable `meter` that has been calculated, and the `println` statement must end with `;`.",
  },
  "f4-1.5-b10": {
    prompt: "What type of Java comment uses the notation `/** ... */`, such as `/** Declaration of input and output variables */`?",
    options: { a: "Documentation comment", b: "Single-line comment only (`//`)", c: "An instruction to print documentation output to the screen", d: "A constant declaration statement (`final`)" },
    explanation: "According to Table 1.15 in the textbook, `/** ... */` is a documentation comment, and the compiler ignores it just like a `/* ... */` comment.",
  },
  "f4-1.5-b11": {
    prompt: "A student fixes all the syntax errors in his program, but when it is run with the user input `pembahagi = 0`, the program stops suddenly halfway. What is the most accurate conclusion?",
    options: { a: "Being free of syntax errors does not guarantee that a program is free of run-time errors or logic errors", b: "The Java compiler is broken because it failed to detect the user's input before the program was run", c: "The incident is a syntax error because zero is a character that Java does not recognise", d: "Adding indentation and comments around the division line will prevent the `ArithmeticException`" },
    explanation: "The compiler only validates the grammar rules (syntax); an input value during execution such as `pembahagi = 0` can trigger a run-time error if it is not controlled.",
  },
  "f4-1.5-b12": {
    prompt: "Match each term with its meaning.",
    pairs: { p1: { left: "Indentation", right: "A line of text that starts several characters in from the margin" }, p2: { left: "Comment", right: "A programmer's marker that the compiler ignores" }, p3: { left: "Best practice", right: "A technique that has been proven by experience or study" }, p4: { left: "Logic error", right: "The program runs but does not work as intended" } },
    explanation: "Indentation and comments are part of best practice because they make code easier to read. A logic error is a mistake that is only noticed when the output is checked.",
  },
  "f4-1.5-b13": {
    prompt: "A program that finds the area of a circle has a syntax error **and** a logic error. Put the steps for fixing it in order.",
    steps: { s1: "Run the program and read the message in the error dialog box", s2: "Check the declarations and punctuation, then fix the syntax error", s3: "Run the program again until the output is displayed", s4: "Compare the output with the correct answer", s5: "Correct the formula that causes the wrong answer" },
    explanation: "The syntax error must be fixed first because the program cannot display output while that error exists. Only after the output is displayed can the logic error be found and the formula corrected.",
  },
  "f4-1.5-b14": {
    prompt: "A shop gives a 10% discount on the total purchase. What is the final value of `jumlah`?",
    explanation: "The original total is `30.00 + 25.50 = 55.50`. After the 10% discount the customer pays 90%, which is `55.50 * 90 / 100 = 49.95`.",
  },
  "f4-1.5-b15": {
    prompt: "The compiler reports a syntax error because one line of notes was written without comment syntax. Tap that line.",
    explanation: "The note must start with `//` or be written between `/*` and `*/`. Without comment syntax, the compiler tries to read it as a Java instruction.",
  },
  "f4-1.5-b16": {
    prompt: "The code below fails to compile. Select ALL the causes of **syntax errors** in it.",
    options: { a: "The name `1tapak` starts with a number", b: "The code has no comments at all", c: "The second line does not end with `;`", d: "The variable `tinggi` is used as `Tinggi`", e: "The formula used for the area of the triangle is wrong" },
    explanation: "A variable name cannot start with a number, every complete line needs `;`, and Java treats `tinggi` and `Tinggi` as different. Having no comments only makes the code harder to read, and the formula is in fact correct.",
  },
  "f4-1.5-b17": {
    prompt: "Two versions of a code give the same output. Version A uses the names `a`, `b`, `c` without comments; version B uses meaningful names, comments and indentation. Why is version B better?",
    options: { a: "The compiler can run it much faster than version A", b: "Version B is guaranteed to be free of all logic errors", c: "Version B does not need any input data", d: "Other programmers can read and understand it more easily" },
    explanation: "Indentation, meaningful names and comments are factors of code readability. The compiler ignores comments, so this style helps people, not the speed of the program.",
  },
  "f4-1.5-b18": {
    prompt: "Three programs calculate the volume of a cylinder, the total ticket price, and the temperature in Celsius from Fahrenheit. Sort each variable.",
    buckets: { input: "Input variables", output: "Output variables" },
    explanation: "Input variables store the values entered for processing. Output variables store the new values produced: the volume, the total price and the Celsius temperature.",
  },
  "f4-1.5.1-q01": {
    prompt: "Classify each of the following programming mistake situations under the correct type of error.",
    buckets: { sintaks: "Syntax Error", larian: "Run-time Error", logik: "Logic Error" },
    cards: { c1: "Leaving out the semicolon `;` at the end of the statement `int jejari = 5`", c2: "Leaving out the closing brace `}` that completes the class body of `HelloMalaysia`", c3: "Dividing the sum of three numbers by the digit `0` (`(a + b + c) / 0`)", c4: "Trying to convert non-numeric data such as `\"abc\"` to a number with `Integer.parseInt` at run time", c5: "Writing `nombor1 + nombor2` in a program that should calculate a difference", c6: "Writing the formula for the area of a circle as `pi * jejari` instead of `pi * jejari * jejari`" },
    explanation: "Grammar/notation mistakes are syntax errors; impossible operations while running (such as dividing by 0) are run-time errors; a wrong formula that gives inaccurate output is a logic error.",
  },
  "f4-1.5.1-q02": {
    prompt: "Separate the following detection features according to the matching type of error.",
    buckets: { sintaks: "Syntax Error", larian: "Run-time Error", logik: "Logic Error" },
    cards: { c1: "Detected by the compiler before the program can be run", c2: "Happens because of a misspelt keyword or an undeclared variable", c3: "The program compiles successfully but is interrupted or stops while it is running", c4: "Displays an exception such as `java.lang.ArithmeticException: / by zero` during execution", c5: "Not detected by the compiler, and the program ends without any system error message", c6: "Can only be detected by the programmer by checking the accuracy of the output produced" },
    explanation: "The compiler catches syntax errors; the JVM catches interrupted operations during execution (run time); only human checking/testing detects logic errors.",
  },
  "f4-1.5.1-q03": {
    prompt: "Study the following Java code snippets and classify whether each contains a Syntax Error or a Logic Error.",
    buckets: { sintaks: "Syntax Error", logik: "Logic Error" },
    cards: { c1: "`Tinggi = 4;` is written without the data type `int` the first time it is used", c2: "`System.out.println(\"Hello\"` without the closing bracket `)` and `;`", c3: "Declaring `double luasBulatan;` but printing `luasbulatan` (lowercase `b`)", c4: "Calculating the average of three numbers using `a + b + c / 3` without the brackets `(a + b + c)`", c5: "Converting kilometres to metres by dividing by `1000` instead of multiplying by `1000`", c6: "Writing the pass condition as `markah < 40`, so that excellent students are shown as failing" },
    explanation: "Wrong upper/lower case spelling of a variable, no data type, and missing notation fail to compile (syntax). Operator precedence or an inverted condition can compile but gives wrong output (logic).",
  },
  "f4-1.5.1-q04": {
    prompt: "Classify each situation that occurs while testing a bus fare calculator program as a Run-time Error or a Logic Error.",
    buckets: { larian: "Run-time Error", logik: "Logic Error" },
    cards: { c1: "The program stops with an `ArithmeticException` when a passenger count of `0` is used as the divisor", c2: "The program stops when the user types the word `\"tiga\"` (three) into `scanner.nextInt()`", c3: "The program stops with a `NumberFormatException` when the text `\"RM2.50\"` is converted using `Double.parseDouble`", c4: "The 30% discount is added to the ticket price instead of being subtracted from the original price", c5: "The price of 3 tickets at RM45 is displayed as RM48 (because of `45 + 3` instead of `45 * 3`)", c6: "The label text displays `\"Jumlah berat\"` (Total weight) whereas the value printed is the total ticket price" },
    explanation: "A program that stops because of an impossible operation (dividing by `0`) or input that cannot be converted to a number (`\"tiga\"`, `\"RM2.50\"`) has a run-time error. A discount that is added, the operator `+` that should be `*` and a wrong text label do not stop the program but give wrong output, which is a logic error. (The textbook also gives the square root of a negative number as an example of a run-time error; in Java, `Math.sqrt(-4)` actually returns `NaN` and the program continues to run.)",
  },
  "f4-1.5.1-q05": {
    prompt: "Classify whether each of the following pieces of Java code is Error-Free or Contains an Error.",
    buckets: { bebas: "Error-Free", ralat: "Contains an Error" },
    explanation: "Dividing by `0` (run-time), a missing `;` (syntax), and the difference in capital letters between `Kilometer` and `kilometer` (syntax) mean that the code is not error-free.",
  },
  "f4-1.5.1-q06": {
    prompt: "Which of the following are the three main types of errors in the computer programming process?",
    options: { a: "Syntax errors, run-time errors, and logic errors", b: "Hardware errors, network errors, and comment errors", c: "Indentation errors, variable errors, and compiler errors", d: "Algorithm errors, flowchart errors, and pseudocode errors" },
    explanation: "The errors that often occur during programming are divided into three types, namely syntax errors, run-time errors, and logic errors.",
  },
  "f4-1.5.1-q07": {
    prompt: "Why are logic errors considered the most difficult to detect at the early stage of program development?",
    options: { a: "No error message is displayed and the program still runs to the end", b: "The compiler automatically deletes lines that have logic errors", c: "The program closes straight away before it can display any output", d: "Logic errors only occur when the computer is not connected to the Internet" },
    explanation: "Logic errors obey all the grammar rules of Java, so the compiler does not detect them. The programmer needs to test and check the accuracy of the output personally.",
  },
  "f4-1.5.1-q08": {
    prompt: "Azian writes a program to calculate the area of a triangle with the line `double luas = (1 / 2) * tapak * tinggi;` and gets the output `0.0` for all input values. What type of error is this?",
    options: { a: "Logic error: the integer division `1 / 2` gives `0`, not `0.5`", b: "Syntax error: the brackets `(1 / 2)` are not allowed in Java", c: "Run-time error: dividing by `2` triggers an `ArithmeticException`", d: "Syntax error: the data type `double` cannot receive the product of integers" },
    explanation: "The code is valid in terms of syntax and runs smoothly, but `1 / 2` is an integer division (`0`), causing the output `0.0` (a logic error). It should be written `(1.0 / 2)`.",
  },
  "f4-1.5.1-q09": {
    prompt: "What type of error occurs when a program executes the line `int d = (a + b + c) / 0;`?",
    options: { a: "Run-time error", b: "Syntax error", c: "Logic error", d: "No error because `d` will store the value `0`" },
    explanation: "Dividing an integer by the digit `0` is an impossible arithmetic operation and causes the interruption `ArithmeticException: / by zero` at run time.",
  },
  "f4-1.5.1-q10": {
    prompt: "Which of the following is a cause of syntax errors in Java?",
    options: { a: "Misspelling a keyword or leaving out notation such as `;` and `}`", b: "Using the operator `+` when the problem requires the subtraction operation `-`", c: "Dividing an integer value by zero while the program is running", d: "The absence of an explanatory comment at the top of the program file" },
    explanation: "Syntax errors come from breaking the grammar rules of the programming language, such as misspelling a keyword, leaving out notation (`;` or `}`), using unrecognised characters, or unrecognised variables. A wrong operator is a logic error, while dividing by zero is a run-time error.",
  },
  "f4-1.5.1-q11": {
    prompt: "The textbook gives three examples of impossible arithmetic operations linked to runtime errors. Two of them are calculating with non-numerical data and dividing by the digit 0. What is the third?",
    options: { a: "Finding the product of two negative numbers", b: "Finding the remainder when dividing two even numbers", c: "Finding a difference that is less than zero", d: "Finding the square root of a negative number" },
    explanation: "A negative number has no real square root, so the operation is impossible. In Java, `Math.sqrt(-25)` displays `NaN`, which means not a number. The other three operations can all be calculated.",
  },
  "f4-1.5.1-q12": {
    prompt: "Sort these mistakes by type of error.",
    buckets: { sintaks: "Syntax Error", larian: "Runtime Error", logik: "Logic Error" },
    cards: { c1: "Writing `Sytem.out.println(jumlah);`", c2: "Writing `int bil# = 5;` with the character `#`", c3: "Dividing the total marks by a number of students equal to `0`", c4: "The user types `lapan` (eight) when the program reads a number to calculate", c5: "Finding the perimeter of a rectangle by multiplying length and width", c6: "Showing the label `Luas:` (Area) in front of a volume value" },
    explanation: "Wrong spelling and unknown characters are syntax errors. Dividing by 0 and non-numerical data disrupt a running program, while a wrong formula or label only gives incorrect output.",
  },
  "f4-1.5.1-q13": {
    prompt: "Who or what can detect a logic error, and how?",
    options: { a: "The programmer, by checking the output", b: "The compiler, by checking the spelling of the code", c: "The compiler, by showing the number of the wrong line", d: "The processor, by stopping the program" },
    explanation: "The compiler cannot, or rarely can, detect a logic error because the syntax is correct. Only the programmer can detect it, from the output.",
  },
  "f4-1.5.1-q14": {
    prompt: "The output of a project is not what was wanted. The programmer has checked the calculation and the text. What other aspect of the output should be checked?",
    options: { a: "Speed of the compiler", b: "Number of comment lines in the code", c: "Spacing", d: "Size of the code file" },
    explanation: "To find a logic error, every aspect of the output must be checked, such as calculation, text and spacing. Comments and file size are not part of the output.",
  },
  "f4-1.5.1-q15": {
    prompt: "A payroll program ran well for a month. One day, the number of workers present was `0`, and the program stopped while calculating `jumlahGaji / bilHadir`. What type of error is this, and why?",
    options: { a: "A syntax error, because the compiler found wrong spelling in a variable name", b: "A runtime error, because division by 0 happened while the program was running", c: "A logic error, because the program ended with wrong output without being disrupted", d: "Not an error, because the program had run well for a month before that" },
    explanation: "The code could be run, so there is no syntax error. The program was disrupted only while running, because dividing by 0 is impossible, and this is a runtime error.",
  },
  "f4-1.5.1-q16": {
    prompt: "A student writes `jumlah = 12;` on the first line of the `main` method without stating any data type. What will happen?",
    options: { a: "A syntax error, because the variable is not declared with its data type", b: "A runtime error, because the value `12` cannot be divided by zero while the program runs", c: "A logic error, because the program still runs but shows the wrong total", d: "No error, because Java chooses the data type `int` automatically" },
    explanation: "The data type must be declared together with the variable name, such as `int jumlah = 12;`. Without the data type, the compiler does not recognise `jumlah`.",
  },
  "f4-1.5.2-q01": {
    prompt: "The compiler displays `Syntax error, insert \";\" to complete BlockStatements`. Tap the line that causes this syntax error.",
    explanation: "Line 3 (`int jejari = 5`) does not end with a semicolon `;`, as stated in the compiler message.",
  },
  "f4-1.5.2-q02": {
    prompt: "The compiler reports `luasbulatan cannot be resolved to a variable`. Tap the line that has the upper/lower case mistake.",
    lines: { "4": "    System.out.println(\"Area: \" + luasbulatan);" },
    explanation: "Java is case-sensitive: the variable is declared as `luasBulatan` (capital letter `B`), but it is called as `luasbulatan` on line 5.",
  },
  "f4-1.5.2-q03": {
    prompt: "The compiler displays `Tinggi cannot be resolved to a variable` in the declaration section. Tap the line that is missing its data type.",
    explanation: "On line 4, `Tinggi = 4;` is written without a data type. It needs to be declared together with its data type, that is `int Tinggi = 4;`.",
  },
  "f4-1.5.2-q04": {
    prompt: "This program to calculate the average of three numbers stops with `java.lang.ArithmeticException: / by zero`. Tap the line that triggers the run-time error.",
    explanation: "Line 4 divides the total by `0` instead of the count of numbers, which is `3`, so it triggers `ArithmeticException: / by zero`.",
  },
  "f4-1.5.2-q05": {
    prompt: "This program is meant to calculate the area of a circle (π × r²) for `jejari = 5` (the answer should be `78.55`), but it displays a value of about `15.71`. Tap the line that has the logic error.",
    lines: { "4": "System.out.println(\"The area of the circle is \" + luasBulatan);" },
    explanation: "Line 4 uses the wrong formula `pi * jejari` (Java displays `15.709999999999999` because of decimal number rounding). The correct formula for the area of a circle is `pi * jejari * jejari;`, which displays `78.55`.",
  },
  "f4-1.5.2-q06": {
    prompt: "The specification sets the output `\"Awak langsing\"` (You are slim) if `berat <= 55` AND `tinggi <= 145`. Tap the line that contains a logic error compared with the specification.",
    lines: { "3": "  System.out.println(\"You are slim\");", "5": "  System.out.println(\"You are plump\");" },
    explanation: "Line 3 writes `tinggi >= 155` whereas the specification requires `tinggi <= 145`, so the input `tinggi = 140` wrongly goes into the `else` block.",
  },
  "f4-1.5.2-q07": {
    prompt: "This program should convert a Fahrenheit temperature to Celsius using the formula C = (5 ÷ 9) × (F − 32), but it always gives `0.0`. Tap the problem line.",
    explanation: "On line 3, `5 / 9` is a division of two integers that gives `0` in Java. It must be written `(5.0 / 9) * (fahrenheit - 32);`.",
  },
  "f4-1.5.2-q08": {
    prompt: "What does the compiler message `Syntax error, insert \"}\" to complete ClassBody` mean?",
    options: { a: "A closing brace `}` is missing, so the class block is not closed", b: "There are too many closing braces `}` in the program file", c: "The class name does not match the data type of the variable", d: "The program had a division by zero while it was running" },
    explanation: "The message `insert \"}\" to complete ClassBody` tells the programmer that a `}` is missing, so that the `public class ...` block is not closed completely.",
  },
  "f4-1.5.2-q09": {
    prompt: "What is the most common cause of the compiler error message `kilometer cannot be resolved to a variable` in Java?",
    options: { a: "`kilometer` has not been declared or is spelt with a different letter case, for example `Kilometer`", b: "The value stored in `kilometer` is too small to be converted to metres", c: "The programmer forgot to write a comment before declaring `kilometer`", d: "The line does not use even indentation" },
    explanation: "`cannot be resolved to a variable` means that the compiler did not find a declaration of the variable with exactly the same spelling and letter case.",
  },
  "f4-1.5.2-q10": {
    prompt: "How can the errors in the snippet `int jumlah_belian = milo + susu_pekat;` be fixed if the variables declared above it are `double milo, susu_cair;`?",
    options: { a: "Change `int` to `double`, and `susu_pekat` to `susu_cair`", b: "Change `susu_pekat` to `susu_cair` only", c: "Change the type of `jumlah_belian` from `int` to `double` only", d: "Change the name `jumlah_belian` to `jumlahBelian` only" },
    explanation: "The original code has two errors. `susu_pekat` was never declared (`cannot find symbol`), and the sum of two `double` values cannot be stored in an `int` (`possible lossy conversion from double to int`). Fixing only one error still fails to compile, while the underscore in `jumlah_belian` is indeed allowed.",
  },
  "f4-1.5.2-q11": {
    prompt: "After all the syntax errors have been fixed and the program runs successfully, the output is still inaccurate. What is the best next step?",
    options: { a: "Check the formulas, relational/logical operators and order of assignments to detect logic errors", b: "Add more braces `{}` at random until the output changes", c: "Delete all the comments in the code because comments change the calculation results", d: "Change all the meaningful variable names to single letters such as `x` and `y`" },
    explanation: "Inaccurate output after a successful compilation indicates a logic error; the programmer needs to check the formulas, conditions, and data flow.",
  },
  "f4-1.5.2-q12": {
    prompt: "The compiler shows `Syntax error, insert \";\" to complete BlockStatements` for this book price code. Tap the line that needs to be fixed.",
    explanation: "The line `double jumlah = bilBuku * hargaSebuah` does not end with `;`. Every complete program line must end with that symbol.",
  },
  "f4-1.5.2-q13": {
    prompt: "The code `int panjang = 8;` is followed by `int luas = Panjang * 5;`. The compiler shows `Panjang cannot be resolved to a variable`. Which line fixes the error?",
    explanation: "The variable is declared as `panjang`, so it must be used with the same spelling and letter case. Changing the data type of `luas` does not help because `Panjang` is still unknown.",
  },
  "f4-1.5.2-q14": {
    prompt: "This program stops with the message `java.lang.ArithmeticException: / by zero`. Tap the line that carries out the impossible operation.",
    explanation: "`bilPenderma` is `0`, so `jumlahDerma / bilPenderma` is a division by 0. Declaring a variable with the value 0 is not wrong; the error happens when that value is used as the divisor.",
  },
  "f4-1.5.2-q15": {
    prompt: "The perimeter of a rectangle with length `8` and width `3` should be `22`, but this program displays `19`. Tap the line that has the logic error.",
    explanation: "The formula multiplies only `panjang` by 2, so the result is `16 + 3 = 19`. The correct formula is `2 * (panjang + lebar)`, which is `22`.",
  },
  "f4-1.5.2-q16": {
    prompt: "A dialog box shows that a program has a syntax error. Which check should be made to find the cause?",
    options: { a: "Check whether the calculation formula gives the correct result", b: "Check whether the line spacing in the displayed output looks neat and tidy", c: "Check whether a comment is written for each function", d: "Check the declarations and make sure all punctuation is typed in full" },
    explanation: "Syntax errors come from spelling, declarations or punctuation, so those parts are checked. The formula and the output display are checked to find logic errors.",
  },
  "f4-1.5.2-q17": {
    prompt: "What does `System.out.println(\"Ali\\nAbu\");` display?",
    options: { a: "`Ali\\nAbu` on the same line", b: "`Ali Abu` on the same line with one blank space between them", c: "`Ali` on one line and `Abu` on the next line", d: "A syntax error message because the symbol `\\n` is incomplete" },
    explanation: "`\\n` is not shown as text. It marks a new line of text, so `Abu` appears below `Ali`.",
  },
  "f4-1.5.2-q18": {
    prompt: "For a square with side `6`, the program displays `Luas: 24` and `Perimeter: 24`. The correct area is `36`. Tap the line that causes the logic error.",
    explanation: "`luas` was calculated correctly as `36`, but that line prints `perimeter`. When looking for a logic error, check the text and values displayed, not only the formula.",
  },
  "f4-1.5.3-q01": {
    prompt: "Based on Example 55 in the textbook, what is the value of the output variable `luasBulatan` at the end of the program?",
    explanation: "`luasBulatan = 3.142 * 5 * 5 = 3.142 * 25 = 78.55`.",
  },
  "f4-1.5.3-q02": {
    prompt: "Azliza and two of her friends buy bus tickets. What is the value of `jumlah_harga` displayed by `df.format(jumlah_harga)`?",
    explanation: "`bilangan_tiket` is `3` and `harga_tiket` is `45.00`, so the value of `jumlah_harga` is `3 * 45.00 = 135.00`.",
  },
  "f4-1.5.3-q03": {
    prompt: "The ticket price for Zoo Negara is RM25.00 per person with a 30% discount for students. What is the value of `bayaran` for 2 students?",
    explanation: "`hargaSelepasDiskaun = 25.0 * 70 / 100.0 = 17.5`. For `2` students, `bayaran = 2 * 17.5 = 35.0`.",
  },
  "f4-1.5.3-q04": {
    prompt: "What is the value of the variable `a` immediately after Line 4 is executed?",
    explanation: "On Line 3, `a` becomes `10 + 4 = 14`. On Line 4, only `b` changes, to `14 - 4 = 10`; `a` has not yet been changed by Line 5, so its value at that point is `14`!",
  },
  "f4-1.5.3-q05": {
    prompt: "What is the value of the variable `gula` after the 3% discount is calculated in the following statement?",
    explanation: "`3.00 * 5 = 15.00`. After multiplying by `97 / 100.0` (`0.97`), the value of `gula` is `14.55`.",
  },
  "f4-1.5.3-q06": {
    prompt: "What is the value of `jumlah` immediately after the SECOND round (`i = 2`) has been executed?",
    explanation: "Start: `jumlah = 5`. Round `i = 1`: `5 + 2 = 7`. Round `i = 2`: `7 + 4 = 11`. (We stop tracing at the end of `i = 2`).",
  },
  "f4-1.5.3-q07": {
    prompt: "What is the final value of the variable `baki` at the last line of this code snippet?",
    explanation: "`baki` is first reduced to `100 - 30 = 70`. Because `70 >= 50` is true, another `5` is subtracted, giving `65`.",
  },
  "f4-1.5.3-q08": {
    prompt: "In a program that calculates the area of a circle (`int jejari = 5; final double pi = 3.142; double luasBulatan = pi * jejari * jejari;`), which is the correct pair of input and output variables?",
    options: { a: "Input variable: `jejari`; Output variable: `luasBulatan`", b: "Input variable: `luasBulatan`; Output variable: `jejari`", c: "Input variable: `pi` only; Output variable: `jejari`", d: "There is no output variable because `luasBulatan` is of type `double`" },
    explanation: "`jejari` stores the input data for the measurement of the circle (`5`), `pi` is a constant (`final`), while `luasBulatan` stores the calculated output (`78.55`).",
  },
  "f4-1.5.3-q09": {
    prompt: "What is the function of the statement `DecimalFormat df = new DecimalFormat(\"#.00\");`, which uses a class from the `java.text` package?",
    options: { a: "To set the number display format to two decimal places", b: "To round all decimal numbers to the integer zero", c: "To generate random decimal numbers between `0.00` and `1.00`", d: "To convert comments into text output on the screen" },
    explanation: "The `DecimalFormat` class with the pattern `\"#.00\"` is used to format the display of decimal values (such as prices in RM) to two decimal places.",
  },
  "f4-1.5.3-q10": {
    prompt: "What are the values of `x` and `y` after all three of the following lines have been executed?",
    options: { a: "`x = 20` and `y = 10`", b: "`x = 20` and `y = 24`", c: "`x = 6` and `y = 10`", d: "`x = 12` and `y = 10`" },
    explanation: "Line 2 calculates `y = 6 + 4 = 10`. Line 3 updates `x = 10 * 2 = 20`. The value of `y` stays `10` because line 2 is not run again automatically.",
  },
  "f4-1.5.3-q11": {
    prompt: "Given a cylinder with radius `j = 8` cm, height `t = 12` cm, and `pi = 3.142`. Which value does the expression `double isiPadu = pi * j * j * t;` produce?",
    options: { b: "`301.632` (because `j` is only multiplied once)", c: "`201.088` (because multiplying by `t` was forgotten)", d: "`96.0` (because only `j * t` is multiplied)" },
    explanation: "Volume of a cylinder π × j² × t = 3.142 × 8 × 8 × 12 = 3.142 × 768 = 2413.056.",
  },
  "f4-1.5.3-q12": {
    prompt: "Why is a desk check table (trace table) very helpful when identifying the values of variables in a loop?",
    options: { a: "It records the value of each variable for each round of the loop", b: "It automatically fixes syntax errors in the `.java` file without needing to recompile", c: "It replaces the need to declare the data types of variables in Java", d: "It increases the CPU's processing speed when the program is run" },
    explanation: "Recording the value of each variable step by step in every round lets the programmer see the exact point where a value starts to deviate from what is expected, so the cause of the wrong value is easy to detect.",
  },
  "f4-1.5.3-q13": {
    prompt: "A variable is called a facilitator for the computer. What does a variable help the computer to do?",
    options: { a: "Check spelling and punctuation in the source code", b: "Receive, send and process an input", c: "Explain what the code does to other programmers", d: "Arrange the lines of code so that they are indented" },
    explanation: "Variables let the computer receive, send, process and carry out operations on input. Spelling is checked by the compiler, while explaining the code is the job of comments.",
  },
  "f4-1.5.3-q14": {
    prompt: "This program calculates the payment for several bottles of water. Type the name of the **output** variable.",
    explanation: "`bilBotol` and `hargaBotol` store the input data. The processor multiplies them and the result, the output, is stored in `jumlah`.",
  },
  "f4-1.5.3-q15": {
    prompt: "What is the value of the output variable `luas` after this code runs?",
    explanation: "`1.0 / 2` is `0.5`. So `luas = 0.5 * 10 * 7 = 35.0`.",
  },
  "f4-1.5.3-q16": {
    prompt: "What is the value of `pesanan` after all the lines of this code have run?",
    explanation: "`stok` becomes `40 - 15 = 25`, then `pesanan = 25 + 5 = 30`. Changing `stok` to `10` on the last line does not change `pesanan`.",
  },
  "f4-1.5.3-q17": {
    prompt: "What does this code display? Type the number exactly as it appears on the screen.",
    explanation: "The total is `(3 * 4.20) + (2 * 1.50) = 12.60 + 3.00 = 15.60`. The pattern `#.00` sets two decimal places, so the zero at the end is also displayed.",
  },
  "f4-1.5.3-q18": {
    prompt: "What is the value of `x` after this loop ends?",
    explanation: "The amount taken away changes on each round: `100 - 10 = 90`, `90 - 20 = 70`, then `70 - 30 = 40`.",
  },
  "f4-1.5.3-q19": {
    prompt: "A program calculates the area of a circle with `luas = pi * jejari * jejari` and `pi = 3.142`. The user enters `3` as the radius. Which pair of values is correct?",
    options: { a: "Input value `3`, output value `28.278`", b: "Input value `3`, output value `9.426`", c: "Input value `3.142`, output value `28.278`", d: "Input value `28.278`, output value `3`" },
    explanation: "The user enters `3`, so this is the value of the input variable. The output is `3.142 * 3 * 3 = 28.278`; the value `9.426` comes from multiplying by the radius only once.",
  },
  "f4-1.5.3-q20": {
    prompt: "A student wants to swap the values of `p` and `q` with this code. What are the real values of the two variables after the code runs?",
    options: { a: "`p = 9` and `q = 5`", b: "`p = 5` and `q = 9`", c: "`p = 9` and `q = 9`", d: "`p = 5` and `q = 5`" },
    explanation: "`p = q;` replaces the value `5` with `9`, so the original value of `p` is lost. When `q = p;` runs, `q` receives the current value of `p`, which is `9`.",
  },
  "f4-1.5.4-q01": {
    prompt: "Three of the following are valid comment syntax in the Java language. Choose the ONE that is NOT a valid Java comment.",
    options: { a: "`# Variable declaration`", b: "`// Variable declaration`", c: "`/* Variable declaration */`", d: "`/** Variable declaration */`" },
    explanation: "The `#` sign is used for comments in languages such as Python, not Java. Java uses `//`, `/* ... */`, and the documentation comment `/** ... */`.",
  },
  "f4-1.5.4-q02": {
    prompt: "Three of the following variable names obey the Java identifier rules. Choose the ONE that is INVALID.",
    explanation: "A variable name in Java cannot begin with a digit (`1cara` produces a syntax error), but digits are allowed after the first letter (`cara1`).",
  },
  "f4-1.5.4-q03": {
    prompt: "Three of the following variable names are valid for use in Java. Choose the ONE that BREAKS the naming rules.",
    explanation: "A variable name cannot contain a blank space between words. Use an underscore (`jumlah_harga`) or join the words in camelCase style (`jumlahHarga`).",
  },
  "f4-1.5.4-q04": {
    prompt: "Three of the following are best practices for producing code that is easy to read. Choose the ONE that is NOT a programming best practice.",
    options: { a: "Naming variables with a single letter such as `p` and `q` so that they are quick to type", b: "Using consistent indentation from the beginning to the end of the program code", c: "Writing short and clear comments to explain the function of each section of code", d: "Choosing suitable data types such as `int` for whole numbers to conserve resources" },
    explanation: "Vague abbreviations or single letters such as `p`, `q`, `x`, and `y` make it difficult for other programmers to understand the meaning of the data compared with meaningful names such as `tapak` and `tinggi`.",
  },
  "f4-1.5.4-q05": {
    prompt: "Three of the following words can be used as variable names in Java. Choose the ONE reserved keyword that CANNOT be used.",
    explanation: "`double` is a reserved data type keyword in Java and is not allowed at all as a variable name.",
  },
  "f4-1.5.4-q06": {
    prompt: "Three of the following statements about comments in Java are TRUE. Choose the ONE statement that is NOT TRUE.",
    options: { a: "The more comments are written, the slower the program runs", b: "The compiler ignores all text beginning with `//` until the end of the same line", c: "Text between `/*` and `*/` is ignored by the compiler even if it spans several lines", d: "An explanatory note line on which the comment sign was forgotten will cause a syntax error" },
    explanation: "The compiler ignores all comments during compilation, so comments do not affect the program's run-time speed at all.",
  },
  "f4-1.5.4-q07": {
    prompt: "Three of the following declarations choose data types that conserve resources well. Choose the ONE that wastes memory space unnecessarily.",
    explanation: "The best practice is to choose a suitable data type to conserve resources: the number of students is always a whole number and should use `int` (4 bytes), not `double` (8 bytes). A ticket price needs decimals, so `double` is suitable for it.",
  },
  "f4-1.5.4-q08": {
    prompt: "Three of the following statements describe the purpose of using consistent indentation. Choose the ONE that is WRONG.",
    options: { a: "Indentation must be used because Java code without indentation will be rejected by the compiler with a syntax error", b: "Indentation makes it easier for programmers to identify the `{ ... }` block structure of classes, methods, selections, and loops", c: "Indentation helps other programmers read and maintain the code more quickly", d: "Indentation makes pairs of opening `{` and closing `}` braces easier to check when they are nested" },
    explanation: "The Java compiler still compiles code without indentation as long as the `{}` and `;` notation is correct; indentation is used specifically for human readability.",
  },
  "f4-1.5.4-q09": {
    prompt: "For a program that calculates the volume of a cylinder, three of the following variable names are meaningful and clear. Choose the ONE name that is NOT meaningful.",
    explanation: "The name `z1` does not explain what value is stored, unlike `jejariSilinder`, `tinggiSilinder`, and `isiPaduSilinder`, whose meanings are clear.",
  },
  "f4-1.5.4-q10": {
    prompt: "Select ALL the ways of writing Java comments that PRODUCE A SYNTAX ERROR when compiled.",
    options: { a: "`/* Program to calculate the area of a triangle` (without the closing `*/`)", b: "`\\ Display of the final output` (using a backslash)", c: "`// Process of calculating the difference`", d: "`/** Declaration of input variables */`", e: "`/* Step 1: Read input */`" },
    explanation: "A `/*` comment that is not closed with `*/` and the use of the character `\\` (instead of `//`) are not recognised as valid comments by the Java compiler.",
  },
  "f4-1.5.4-q11": {
    prompt: "Select ALL the pairs of identifiers that are regarded as TWO DIFFERENT VARIABLES by the Java compiler because it is case-sensitive.",
    options: { a: "`caraPertama` and `CaraPertama`", b: "`luasBulatan` and `luasbulatan`", c: "`Kilometer` and `kilometer`", d: "`markah` and `markah`" },
    explanation: "Java distinguishes between uppercase and lowercase letters: any difference in letter case (`C` vs `c`, `B` vs `b`, `K` vs `k`) refers to a different identifier.",
  },
  "f4-1.5.4-q12": {
    prompt: "Based on Figure 1.41 in the textbook, select ALL the main factors that influence the readability and best practice of program code.",
    options: { a: "Using consistent indentation from the beginning to the end of the code", b: "Choosing variable names that are meaningful and obey Java rules", c: "Writing clear and concise comments to explain the function of the code", d: "Choosing suitable data types to conserve memory resources", e: "Writing the whole program in a single line to save lines" },
    explanation: "The four best practices in the textbook are consistent indentation, suitable data types, meaningful variable names, and clear comments.",
  },
  "f4-1.5.4-q13": {
    prompt: "In general, what is meant by best practice?",
    options: { a: "A new technique that nobody has tested yet, but is expected to save time", b: "Rules set by the compiler so that the code can run", c: "A person's favourite way of working that differs from other people's", d: "A technique that has been proven by reliable experience or study" },
    explanation: "Best practice is a technique or method that has been proven by experience or study. Its aim is to get the result that is wanted.",
  },
  "f4-1.5.4-q14": {
    prompt: "Four students write programs. Who shows programming best practice?",
    options: { a: "Mei, who follows programmers' usual practices such as writing comments and indentation", b: "Raju, who writes all the code on one long line so that the file looks shorter", c: "Siti, who copies a friend's code without understanding what it does", d: "Kumar, who names every variable with a single letter so that it is quick to type" },
    explanation: "Programming best practice is when a programmer follows the usual practices to produce a good program. Comments and indentation are two examples.",
  },
  "f4-1.5.4-q15": {
    prompt: "What is meant by a **comment** in a program?",
    options: { a: "A message shown by the compiler when there is an error", b: "Text shown to the user as the output of the program", c: "A marker that the programmer makes in his or her program", d: "An instruction that runs before the `main` method" },
    explanation: "A comment is a marker made by the programmer, and the compiler ignores it. Compiler messages and program output are not comments.",
  },
  "f4-1.5.4-q16": {
    prompt: "Look at this code. What shows that the programmer uses **indentation**?",
    options: { a: "Every complete line of instructions ends with a semicolon", b: "Some lines start several characters in from the left margin", c: "The class name `Salam` starts with a capital letter", d: "The text `Hai` is written between two quotation marks" },
    explanation: "Indentation means that a line of text starts several character positions in from the margin. Semicolons and quotation marks are punctuation, not indentation.",
  },
  "f4-1.5.4-q17": {
    prompt: "Select ALL the names that **break** the rules for naming Java variables.",
    explanation: "`2harga` starts with a number, `jumlah murid` has a blank space, and `double` is a Java keyword. An underscore and a capital letter in the middle of a name are allowed.",
  },
  "f4-1.5.4-q18": {
    prompt: "What value is printed by this code that contains comments?",
    explanation: "The compiler ignores the text after `//` on that line and all the text between `/*` and `*/`, even on different lines. Only `int a = 5;` assigns a value.",
  },
  "f4-1.5.4-q19": {
    prompt: "Select ALL the declarations that choose a data type **suitable** for the value.",
    explanation: "Whole numbers such as a count of books suit `int`, decimal values suit `double`, and true or false suits `boolean`. Using `double` for a count of chairs wastes resources, while `int` cannot store `36.8`.",
  },
  "f4-1.5.4-q20": {
    prompt: "The textbook gives advice on writing good comments. How should comments be written?",
    options: { a: "In capital letters only, on the last line of the program", b: "Clearly, in two to three short lines", c: "In a single word only, so that the code looks neat", d: "As long as possible, so that every symbol in the code is explained" },
    explanation: "Comments should be clear and short, two to three lines, to explain what the code does. Comments that are too long or too brief do not help the reader.",
  },
  "f4-1.5.4-q21": {
    prompt: "This code finds the area of a triangle: `int p = 6, q = 4; double r = (1.0 / 2) * p * q;`. Select ALL the changes that make it easier to read.",
    options: { a: "Change `p` to `tapak` (base), `q` to `tinggi` (height) and `r` to `luas` (area)", b: "Add the comment `// Mengira luas segi tiga` before the calculation", c: "Change `p`, `q` and `r` to `x`, `y` and `z`", d: "Write each declaration on its own line with consistent indentation", e: "Join this code with all the other lines into one long line" },
    explanation: "Good style uses meaningful variable names, comments and indentation that is comfortable to read. The letters `x`, `y` and `z` still do not explain the data, and one long line is hard to read.",
  },
  "f4-1.6-b01": {
    prompt: "This program is supposed to print all 5 marks in the array `markah`, but it triggers the run-time error `ArrayIndexOutOfBoundsException`. Tap the line that contains the error.",
    explanation: "On line 3 (`i <= markah.length`), when `i` reaches `5`, `markah[5]` is outside the valid index bounds (`0` to `4`). The loop condition should be written `i < markah.length`.",
  },
  "f4-1.6-b02": {
    prompt: "The subprogram `kiraPurata` is meant to return the average of an array to `main()`, but it fails to compile. Tap the line that contains the error in the subprogram header.",
    explanation: "Line 6 uses the return data type `void`, whereas this subprogram returns a decimal value through `return jumlah / s.length;` and it is received as `double purata`. The header must be `static double kiraPurata(double[] s)`.",
  },
  "f4-1.6-b03": {
    prompt: "Carefully trace the modular program containing an array below. What output is printed on the screen?",
    explanation: "`t[1]` is the second element, which is `7`. After `gandaElemenKedua(data)`, the array `data` becomes `{4, 14, 2, 9}`. The sum of all the elements is `4 + 14 + 2 + 9 = 29`.",
  },
  "f4-1.6-b04": {
    prompt: "Based on the `Math` utility functions in Java, calculate the value printed by the statement below.",
    explanation: "`Math.sqrt(64)` returns `8.0` (`8`) and `Math.round(4.6)` rounds `4.6` to the nearest integer, which is `5`. So `8 + 5 = 13`.",
  },
  "f4-1.6-b05": {
    prompt: "Choose ALL the true statements about the advantages of using a modular structure (subprograms) in the development of a large program.",
    options: { a: "Computer code is easier to reuse when needed", b: "Complex programming projects become simpler and more manageable", c: "It is easier to test, debug and fix module by module", d: "It allows programming tasks to be divided among different group members", e: "It allows one array to store several different data types at the same time" },
    explanation: "Figure 1.54 of the textbook outlines the advantages of modularisation: reusability, complex projects becoming simpler, easy testing/debugging, and division of tasks among group members.",
  },
  "f4-1.6-b06": {
    prompt: "Choose ALL the Java array declaration or assignment statements that are syntactically VALID.",
    explanation: "`new int[6]`, the initial value list `{\"Misbun\", ...}` and the declaration `double[] tinggi;` which is then allocated `new double[4]` are all valid. `int[4] umur = {...}` is wrong because the size cannot be written in `[]` when initial values are given in `{}`, whereas `int[] campur = {10, \"Sepuluh\", 20}` is wrong because it mixes a `String` into an `int[]` array.",
  },
  "f4-1.6-b07": {
    prompt: "Match each component of the subprogram header `public static int kiraLuas(int panjang, int lebar)` with its role.",
    pairs: { p1: { right: "A special keyword so that the subprogram can be called directly without an object" }, p2: { left: "int (before kiraLuas)", right: "The return data type that the function will return" }, p3: { right: "The subprogram name given by the programmer" }, p4: { right: "The formal parameter container that receives values from the caller" } },
    explanation: "A subprogram header consists of the scope/special keywords (`public static`), the return data type (`int`), the subprogram name (`kiraLuas`) and the parameter container `(int panjang, int lebar)`.",
  },
  "f4-1.6-b08": {
    prompt: "Given `String[] negara = new String[4]; negara[0] = \"Malaysia\"; negara[2] = \"Brunei\";` and `int[] kod = new int[4]; kod[1] = 60;`. Sort each element access according to the value stored in its memory cell.",
    buckets: { bernilai: "Stores assigned data", null: "Stores the default value null", sifar: "Stores the default value 0" },
    explanation: "`String[]` array cells that have not been assigned a value hold `null` (`negara[1]`, `negara[3]`), whereas `int[]` cells that have not been assigned hold the default value `0` (`kod[0]`, `kod[2]`, `kod[3]`).",
  },
  "f4-1.6-b09": {
    prompt: "Arrange the lines of code for the function `kiraLulus`, which receives an array of marks and returns the number of students who scored at least 40 marks.",
    steps: { s5: "    } // end of for loop", s7: "} // end of function kiraLulus" },
    explanation: "The counter `bilLulus` starts at `0`, is increased by `1` each time `senaraiMarkah[i] >= 40` inside the `for` loop, and is returned with `return bilLulus;` after the loop ends.",
  },
  "f4-1.6-b10": {
    prompt: "In the textbook's comparison of concepts, what is the difference between an **algorithm** and a **data structure**?",
    options: { a: "An algorithm processes data, whereas a data structure stores data in an organised way in memory", b: "An algorithm is only used for integers, whereas a data structure is only for String strings", c: "An algorithm is an indexed memory slot, whereas a data structure is a flowchart", d: "An algorithm is a void subprogram, whereas a data structure is a function subprogram" },
    explanation: "An algorithm determines the processing steps applied to data, whereas a data structure (such as an array, stack or queue) organises data in the computer's memory so that access is efficient.",
  },
  "f4-1.6-b11": {
    prompt: "What output is produced by the Java program below?",
    options: { d: "A run-time error, outside the bounds of the array" },
    explanation: "`Math.min(3, 1)` returns the smaller value, which is `1`. So `indeks + 1` has the value `2`, and `gred[2]` refers to the third element, which is `\"C\"`.",
  },
  "f4-1.6-b12": {
    prompt: "Unlock the door of terms: match each term with its meaning.",
    pairs: { p1: { left: "Variable", right: "A memory slot reserved for storing data" }, p2: { left: "Element", right: "One data item stored in an array" }, p3: { left: "Sub-program", right: "A structure for a group of computer code" }, p4: { left: "Parameter", right: "A variable for a value sent to a sub-program" }, p5: { left: "Statement", right: "A line of code that ends with `;`" } },
    explanation: "Variables and elements are about storing data. A sub-program groups statements, and a parameter carries a value into it.",
  },
  "f4-1.6-b13": {
    prompt: "This shop stock program fails to compile. Tap the line with a mistake in the array index.",
    explanation: "An index must be an integer, but `\"1\"` in quotation marks is a `String`. The line should be `stok[1] = 20;`.",
  },
  "f4-1.6-b14": {
    prompt: "Choose ALL the correct statements about the structure of a Java sub-program.",
    options: { a: "The body of a sub-program is between `{` and `}`", b: "Its name may start with a digit or a symbol", c: "Every statement ends with `;`", d: "Statements may be written outside all sub-programs", e: "A sub-program must be written inside the class body" },
    explanation: "A sub-program sits in the class body, its own body is enclosed by `{` and `}`, and every statement ends with `;`. Its name starts with a letter, and statements are valid only inside a sub-program.",
  },
  "f4-1.6-b15": {
    prompt: "`main()` contains `int luas = kiraLuas(5, 4);` and then `System.out.print(luas);`. Arrange the events in the order they happen.",
    steps: { s1: "`main()` calls `kiraLuas` with the values 5 and 4", s2: "Control moves to `kiraLuas`", s3: "The body of `kiraLuas` works out 5 times 4", s4: "`return` gives 20 and control back to `main()`", s5: "The value 20 is stored in `luas`", s6: "`main()` prints 20" },
    explanation: "The caller hands control to the called sub-program. After `return`, control and data come back to `main()`, which stores and prints the value.",
  },
  "f4-1.6-b16": {
    prompt: "Trace the program below, which combines an array with a function. What number is printed?",
    explanation: "`beza(12, 9)` returns 3, which is stored in `n[1]` in place of 5. Then `n[1] + n[2]` is 3 + 9 = 12.",
  },
  "f4-1.6-b17": {
    prompt: "School marks can be stored in two ways. Sort each feature under the right way.",
    buckets: { mudah: "Simple variables", tata: "Array" },
    cards: { c1: "100 marks need 100 names", c2: "Each name holds only one value", c3: "Data sits at separate memory locations", c4: "Values are reached with an index number", c5: "Data sits side by side in one memory block", c6: "New marks are added without a new name" },
    explanation: "A simple variable stores one value per name. An array stores many values of the same type under one name in one indexed memory block.",
  },
  "f4-1.6-b18": {
    prompt: "Four sub-program headers are found on the lab door. Which header is **wrong** because of its parameter names?",
    explanation: "Each parameter in a sub-program must have a unique name. `x` is used twice, even though the data types differ.",
  },
  "f4-1.6-b19": {
    prompt: "The secret code needs the name of a sub-program that, by custom, **returns** a phone number. Which name fits best?",
    explanation: "Sub-programs that return data usually have names starting with `get`, such as `getNama` and `getAlamat`. Names like `papar` and `cetak` suggest display only.",
  },
  "f4-1.6.1-q01": {
    prompt: "Complete the missing Java keyword on the second line to allocate 6 integer memory spaces for the array `senaraiMarkah`.",
    explanation: "The keyword `new` is used in Java to allocate a block of memory space according to the stated size of the array, that is `new int[6]`.",
  },
  "f4-1.6.1-q02": {
    prompt: "Based on the array `hariMinggu` below, what index number needs to be entered in `hariMinggu[____]` to print the element `\"Jumaat\"` (Friday)?",
    explanation: "Array indexes start from `0`: `\"Isnin\"` is `[0]`, `\"Selasa\"` `[1]`, `\"Rabu\"` `[2]`, `\"Khamis\"` `[3]`, and `\"Jumaat\"` is at index `[4]`.",
  },
  "f4-1.6.1-q03": {
    prompt: "The array `senaraiUmur` is declared with the following initial value assignment. What value is displayed by the statement `System.out.println(senaraiUmur[3]);`?",
    explanation: "Index `0` stores `16`, index `1` stores `17`, index `2` stores `18`, while index `3` stores the fourth element, which is `19`.",
  },
  "f4-1.6.1-q04": {
    prompt: "If the array `String[] atlet = new String[6];` is declared, what is the LAST valid index number for the array?",
    explanation: "An array of size `6` has six memory spaces indexed `0, 1, 2, 3, 4` and `5` (`saiz - 1`, size - 1). Index `6` does not exist and is outside the bounds of the array.",
  },
  "f4-1.6.1-q05": {
    prompt: "Complete the Java array attribute in the `for` loop condition below so that the loop repeats according to the actual number of elements in `senaraiMarkah`.",
    explanation: "In Java, the size of an array is obtained through the attribute `.length` (without the brackets `()`), for example `senaraiMarkah.length` gives `4`.",
  },
  "f4-1.6.1-q06": {
    prompt: "The array `int[] markah = new int[4];` has just been declared and only `markah[0] = 75;` has been assigned a value. What default value is stored in `markah[2]`?",
    explanation: "When an array of type `int[]` is allocated memory space using `new int[4]`, every memory cell that has not been given a value holds the default value `0`.",
  },
  "f4-1.6.1-q07": {
    prompt: "Which of the following Java statements is correct for declaring the array `markah` and assigning the initial values `56`, `78` and `34` in one line?",
    explanation: "When assigning initial values using curly braces `{ }`, the size of the array is determined automatically according to the number of elements, without needing to write the size inside `[]`.",
  },
  "f4-1.6.1-q08": {
    prompt: "What happens when the second statement in the Java code segment below is executed?",
    options: { a: "A run-time error, because index 7 is outside the bounds of the array", b: "It prints the last element, \"Ahad\", because the index is counted starting from 1", c: "It prints the first element again, \"Isnin\", because the index wraps around", d: "It prints the number 7 on the output screen" },
    explanation: "`hariMinggu` has a size of `7` with indexes `0` to `6`. Calling `hariMinggu[7]` triggers a run-time error (`ArrayIndexOutOfBoundsException`) because it is outside the bounds of the array.",
  },
  "f4-1.6.1-q09": {
    prompt: "What is the main difference between the memory structure of an array and that of simple variables when storing a long list of marks?",
    options: { a: "Elements of the same data type are stored side by side in one indexed memory block under one name", b: "An array can mix elements of type int, double and String in a single memory cell", c: "Each array element must be given a different variable name such as markah1, markah2 and markah3", d: "Simple variables use an index starting from zero, whereas arrays have no index" },
    explanation: "Unlike simple variables, which are placed at separate memory addresses with different names, an array places all its elements side by side in one indexed memory block under one name.",
  },
  "f4-1.6.1-q10": {
    prompt: "Arrange the following lines of Java code in the correct order to declare the array `senaraiNama`, allocate a size of 3, assign the first element and print it.",
    explanation: "The array name must be declared first (`String[] senaraiNama;`), then its size is allocated with `new String[3]`, a value is assigned at index `[0]`, and only then is the value printed.",
  },
  "f4-1.6.1-q11": {
    prompt: "Arrange the following lines of Java code to declare the array `senaraiTinggi` with initial values and print all 4 elements using a `for` repetition control structure.",
    steps: { s4: "} // end of for loop" },
    explanation: "After the initial values are assigned to `senaraiTinggi`, the `for` loop repeats the index `i` from `0` to `3` (`i < 4`) to print each element in sequence.",
  },
  "f4-1.6.1-q12": {
    prompt: "Why must data be stored in variables while a program runs?",
    options: { a: "So that the data can be processed", b: "So that the data has no data type", c: "So that the source code need not be compiled", d: "So that the data stays after the program ends" },
    explanation: "A program processes data into information. The data must be in a variable before the program can process it.",
  },
  "f4-1.6.1-q13": {
    prompt: "Complete the sentence: a **____** is a memory slot reserved for storing data.",
    accept: ["variable"],
    explanation: "A variable reserves a slot in memory. A simple variable uses only one slot, so it holds one value at a time.",
  },
  "f4-1.6.1-q14": {
    prompt: "Which of these is the correct declaration of a **simple variable** `umur` that stores one integer?",
    explanation: "The syntax is the data type, then the variable name, then `;`. The `[]` sign shows an array, not a simple variable.",
  },
  "f4-1.6.1-q15": {
    prompt: "A teacher wants to store 100 marks. Why is it **uneconomical** to use simple variables?",
    options: { a: "Simple variables cannot store integers", b: "All the marks would be stored in one memory slot", c: "The teacher must declare 100 variables", d: "Java allows only one variable in a program" },
    explanation: "A simple variable stores only one value, so 100 marks need 100 variables. One array can store them all under one name.",
  },
  "f4-1.6.1-q16": {
    prompt: "Given `int[] senaraiMarkah = {86, 78, 80};`. What is the term for each value, such as 86, stored in this array?",
    accept: ["element"],
    explanation: "Each data item in an array is called an element. The index is the element's position number, starting from 0.",
  },
  "f4-1.6.1-q17": {
    prompt: "An array is like a hostel with rooms `no[0]` to `no[5]`. How does the index help the hostel owner?",
    options: { a: "To let six teachers stay in room `no[0]`", b: "To change the type of person allowed to stay in the hostel", c: "To add room `no[6]` automatically when the hostel is full", d: "To find an empty room and update a room's status" },
    explanation: "Each room has its own index number, so the right room is easy to find. In the same way an array element is reached and updated through its index.",
  },
  "f4-1.6.1-q18": {
    prompt: "The diagram below shows the memory block of an array. What are parts P, Q and R called, in order?",
    options: { a: "Array name, elements, index", b: "Array name, index, elements", c: "Elements, array name, index", d: "Data type, elements, array size" },
    explanation: "`senaraiUmur` is the array name, 34 to 95 are the stored elements, and 0 to 5 are the index of each element.",
  },
  "f4-1.6.1-q19": {
    prompt: "The marks of three pupils are stored as `int[] markah = {56, 78, 34};`. The teacher wants to add one more mark, 90. What must be done?",
    options: { a: "Declare a new variable named `markah4`", b: "Declare another array just for 90", c: "Change the array's data type to `String`", d: "Add 90 to the list between `{` and `}`" },
    explanation: "All the marks share one array name. New data is added as an element, so no new variable name is needed.",
  },
  "f4-1.6.1-q20": {
    prompt: "How are the three marks in the code below stored in the computer's memory?",
    options: { a: "In sequence under one name", b: "In one shared memory cell", c: "At different memory locations", d: "As three elements of an array" },
    explanation: "`markah1`, `markah2` and `markah3` are three simple variables, so each has its own memory location. Only array elements are stored side by side in one block.",
  },
  "f4-1.6.1-q21": {
    prompt: "What happens when a program containing the second line below is compiled?",
    options: { a: "A run-time error because index 3 is out of bounds", b: "A syntax error because the index is not an integer", c: "`Khamis` is printed because `\"3\"` is read as the number 3", d: "`Rabu` is printed because the third element is `Rabu`" },
    explanation: "`\"3\"` in quotation marks is a `String`, but an index must be an integer. This is a syntax error, unlike an out-of-bounds index, which gives a run-time error.",
  },
  "f4-1.6.1-q22": {
    prompt: "Computer instructions can be split into small groups called functions. What are the small groups of variables called?",
    accept: ["array"],
    explanation: "An array groups related values under one name. The code becomes easier to write, read and update.",
  },
  "f4-1.6.1-q23": {
    prompt: "Trace the Java code below. What number is printed?",
    explanation: "`a[1] = a[3];` copies the value 9 into `a[1]`. Changing `a[3]` to 4 afterwards does not affect `a[1]`, so 9 is printed.",
  },
  "f4-1.6.1-q24": {
    prompt: "Arrange the lines so that the program prints 17, the stock of the second shop, which is 5 more than the first shop's stock.",
    explanation: "The name is declared first, then the size is set with `new`. `stok[0]` must be given the value 12 before it is used to work out `stok[1]`.",
  },
  "f4-1.6.2-q01": {
    prompt: "Trace the execution of the Java program below starting from `main()`. What output is printed on the screen?",
    explanation: "The call `cariJumlah(4, 6, 10)` assigns `x = 4`, `y = 6` and `z = 10` in order. The sum `4 + 6 + 10 = 20` is printed on the screen.",
  },
  "f4-1.6.2-q02": {
    prompt: "Examine the order of the subprogram calls inside `main()`. What is the full output produced when this program is run?",
    explanation: "Execution always follows the order of the calls inside `main()`, not the order of the subprogram definitions: `cetakB()` → `B`, `cetakA()` → `A`, then `cetakB()` → `B`, producing `BAB`.",
  },
  "f4-1.6.2-q03": {
    prompt: "Trace the value returned by the subprogram `kiraBaki` to `main()`. What output is printed?",
    explanation: "The argument `50` is received by the parameter `wang` and `18` is received by `harga`, in order. The subprogram returns `50 - 18 = 32` into the variable `baki`.",
  },
  "f4-1.6.2-q04": {
    prompt: "In Java, simple variables are passed by value (a copy). What output is printed by `System.out.print(nom);` inside `main()`?",
    explanation: "Java does not change the value of the actual parameter for simple variables. The change `nom = nom + 5` only happens to the local copy of the parameter in `ubahNilai()`, so `nom` in `main()` stays `9`.",
  },
  "f4-1.6.2-q05": {
    prompt: "What is the name of the COMPULSORY subprogram that is the starting point and end point of execution of every Java application program (type the name only, without brackets)?",
    explanation: "The subprogram `main` (`public static void main(String[] args)`) is the main module that must exist and contains the first and last statements executed by the computer.",
  },
  "f4-1.6.2-q06": {
    prompt: "Complete the Java keyword used on the last line of the body of the subprogram `getAlamat()` to return string data to the caller.",
    explanation: "If a subprogram returns data, the last line of its body must use a `return` statement followed by data or a variable that matches the return data type (`String`).",
  },
  "f4-1.6.2-q07": {
    prompt: "Trace the two consecutive calls to `gandaDua()` below. What is the final value of `hasil` that is displayed?",
    explanation: "The first call `gandaDua(3)` returns `6` (`a = 6`). Next, `a + 1 = 7` is passed to `gandaDua(7)`, which returns `7 * 2 = 14`.",
  },
  "f4-1.6.2-q08": {
    prompt: "Given the subprogram definition below, which of the following calls inside `main()` MATCHES its formal parameter declaration?",
    explanation: "The header `(String item, int x)` requires exactly two arguments in the data type order `String` followed by `int`, which is `paparKuantiti(\"telefon pintar\", 30);`.",
  },
  "f4-1.6.2-q09": {
    prompt: "What is the role of the keyword `static` in a subprogram header such as `static void hello()` when it is called from `main()`?",
    options: { a: "The subprogram belongs to the class, so it can be called directly without creating an object", b: "It specifies that the subprogram must return a fixed integer value", c: "It prevents the subprogram from receiving any parameters from the caller", d: "It turns the parameter values into constants that cannot be calculated inside the subprogram body" },
    explanation: "According to the textbook, the keyword `static` means that the subprogram belongs to the `class` and not to an object, which allows it to be used directly from `main()` without creating an object.",
  },
  "f4-1.6.2-q10": {
    prompt: "In the relationship between two subprograms, what is the difference between a *formal parameter* and an *actual parameter*?",
    options: { a: "A formal parameter is declared in the subprogram header, whereas an actual parameter is the value passed by the caller", b: "A formal parameter is only for the String type, whereas an actual parameter is only for the int and double types", c: "A formal parameter is written inside the return statement, whereas an actual parameter is written after the keyword void", d: "A formal parameter is outside the class, whereas an actual parameter is outside main()" },
    explanation: "The term formal parameter refers to the variable in the header of the called subprogram (for example `(int x, int y)`), whereas the actual parameter is the value or variable in the calling subprogram.",
  },
  "f4-1.6.2-q11": {
    prompt: "Inside a subprogram that uses the object `Scanner sc = new java.util.Scanner(System.in);`, which method is used to read an entire line of text including spaces?",
    explanation: "`nextLine()` reads one full line of text, unlike `next()` (one word only), `nextInt()` (an `int` value) and `nextDouble()` (a `double` value).",
  },
  "f4-1.6.2-q12": {
    prompt: "Why does the subprogram definition below fail to compile, giving a syntax error in Java?",
    options: { a: "The String return value does not match the int return type in the header", b: "A subprogram name is not allowed to start with the word get", c: "The return statement can only be used inside a void procedure", d: "The parameter container () must contain at least one parameter" },
    explanation: "The data type of the value in the `return` statement must match the return data type in the subprogram header. To return `\"012-3456789\"`, the header must be `static String getTelefon()`.",
  },
  "f4-1.6.2-q13": {
    prompt: "Complete the sentence: the modules in Java code are called **____**, structures for a group of computer code.",
    accept: ["sub-program (method)"],
    explanation: "A sub-program groups related lines of code under one name. Examples are `main()` and the other sub-programs a programmer writes.",
  },
  "f4-1.6.2-q14": {
    prompt: "The code of a library system has 3000 lines inside `main()` only. Which step matches the idea of **modularisation**?",
    options: { a: "Move all 3000 lines into one new module of the same length", b: "Shorten the name of every variable so the code file becomes smaller", c: "Copy each line of code twice so it is easy to find", d: "Group related code into short modules, each with its own purpose" },
    explanation: "Modularisation splits long code into several modules. Each module is shorter and has its own purpose, so moving everything into one long module does not help.",
  },
  "f4-1.6.2-q15": {
    prompt: "What do Lines A, B and C do in this sub-program, in order?",
    options: { a: "Process data, take input, show information", b: "Take input, show information, process data", c: "Take input, process data, show information", d: "Show information, process data, take input" },
    explanation: "`nextDouble()` takes input, `sisi * sisi` processes the data and `println` shows the information. All three kinds of statement can appear in one sub-program.",
  },
  "f4-1.6.2-q16": {
    prompt: "A sub-program has two parts. `static void hello()` is the header. What is the part that holds the code between `{` and `}` called?",
    accept: ["body"],
    explanation: "The body starts with `{` and ends with `}`. All the statements the sub-program carries out are written here.",
  },
  "f4-1.6.2-q17": {
    prompt: "Which of these sub-program names follows the naming rule?",
    explanation: "A name must start with a letter and may contain digits, but not symbols. `2kiraLuas` starts with a digit, while `#` and `&` are symbols.",
  },
  "f4-1.6.2-q18": {
    prompt: "The sub-program `paparMenu` takes no parameters. Which header is correct?",
    explanation: "The parameter container must be written even when it is empty, as `()`. If there is a parameter, its data type and name go inside the brackets.",
  },
  "f4-1.6.2-q19": {
    prompt: "The code below fails to compile. Which **symbol** is missing at the end of the second line?",
    accept: [";", "semicolon"],
    explanation: "Every Java statement ends with a semicolon `;`. Without it the compiler gives a syntax error.",
  },
  "f4-1.6.2-q20": {
    prompt: "Trace the body of `main()` below from top to bottom. What is the full output? Type it without spaces.",
    explanation: "The statements run one by one from top to bottom. `x` becomes 7 and is printed, then it becomes 14 and is printed next to it, so the output is 714.",
  },
  "f4-1.6.2-q21": {
    prompt: "In `public static void main(String[] args)`, what does the keyword `public` show?",
    options: { a: "It returns no data to the caller", b: "It can be used directly without creating an object", c: "It can be accessed from any code in the project", d: "It takes an array parameter named `args`" },
    explanation: "`public` is the access scope. `static` allows use without an object, `void` means no data is returned, and `args` is the parameter.",
  },
  "f4-1.6.2-q22": {
    prompt: "Why does the code below give an error when it is compiled?",
    options: { a: "The statement that prints `Mula` is outside any sub-program", b: "The `main` sub-program cannot be written inside the class body", c: "The keywords `public` and `static` cannot be written together", d: "One class cannot have two print statements" },
    explanation: "Code statements may only be written inside a sub-program. The line that prints `Mula` sits directly in the class body, so it must be moved into `main()`.",
  },
  "f4-1.6.2-q23": {
    prompt: "Where should a new sub-program `hello()` be written in a Java source file?",
    options: { a: "Inside the body of `main()` before the first statement", b: "Outside `main()` but inside the class body", c: "Outside the class body, after the last `}`", d: "Inside the parameter brackets in the header of `main()`" },
    explanation: "All sub-programs must be inside the class body. A new sub-program is placed outside `main()` and then called from `main()`.",
  },
  "f4-1.6.2-q24": {
    prompt: "Besides `main()`, a programmer can write new sub-programs. Writing such a sub-program is called ____ of a sub-program.",
    accept: ["definition"],
    explanation: "Definition means writing the header and body of the sub-program. A call means using its name so that its code runs.",
  },
  "f4-1.6.2-q25": {
    prompt: "Complete the code that reads user input. The **same** word goes in both blanks.",
    explanation: "`java.util.Scanner` reads user input. Its object is created once with `new java.util.Scanner(System.in)` and then used with `nextInt()`, `nextDouble()` or `nextLine()`.",
  },
  "f4-1.6.2-q26": {
    prompt: "For the statement `paparGaji();` in the code below, which one is the **caller** and which one is **called**?",
    options: { a: "Caller `paparGaji`, called `kiraGaji`", b: "Caller `main`, called `paparGaji`", c: "Caller `paparGaji`, called `main`", d: "Caller `kiraGaji`, called `paparGaji`" },
    explanation: "The caller is the sub-program whose body contains the call. `paparGaji();` is written in the body of `kiraGaji`, so `kiraGaji` is the caller.",
  },
  "f4-1.6.2-q27": {
    prompt: "Zara writes the call `cetakResit();` in `main()`, but there is no sub-program named `cetakResit` in the class. What must be done?",
    options: { a: "Write the call `cetakResit();` twice", b: "Rename `main()` to `cetakResit()`", c: "Declare a variable named `cetakResit`", d: "Define `cetakResit()` in the class" },
    explanation: "A sub-program must first be defined, meaning its header and body are written, before `main()` or another sub-program can call it.",
  },
  "f4-1.6.2-q28": {
    prompt: "In the statement `return harga * kuantiti;`, in what form is the data returned?",
    options: { a: "The result of an expression", b: "A constant value", c: "The data value itself", d: "The value in one variable" },
    explanation: "`harga * kuantiti` is an expression, so its result is returned. `return jumlah;` returns a variable's value and `return 100;` returns the data value itself.",
  },
  "f4-1.6.2-q29": {
    prompt: "Farah wants one sub-program to return a pupil's name (`String`) and age (`int`) together. Why does this not work?",
    options: { a: "A sub-program cannot return `String` data", b: "One sub-program returns only one type of data", c: "A sub-program cannot return data to `main()`", d: "`int` data can only be returned by a `void` sub-program" },
    explanation: "The header of a sub-program has only one return type. Farah can write two sub-programs, such as `getNama()` and `getUmur()`.",
  },
  "f4-1.6.3-q01": {
    prompt: "Sort each of the following Java subprogram features into the category **Procedure (`Procedure`)** or **Function (`Function`)**.",
    buckets: { prosedur: "Procedure", fungsi: "Function" },
    cards: { c1: "Uses the keyword void as the return data type in the header", c2: "Does not return any data value to the calling subprogram", c3: "The subprogram body ends with a return statement followed by a data value", c4: "The return data type in the header is int, double, char, String or an array", c5: "The returned value needs to be received using a variable or an expression", c6: "Called directly as a standalone statement such as hello();" },
    explanation: "A procedure uses `void` and only returns control, whereas a function declares a return data type and uses `return` to return data to the caller.",
  },
  "f4-1.6.3-q02": {
    prompt: "Based on the following Java headers and code statements, classify each one as a **Procedure (`Procedure`)** or a **Function (`Function`)**.",
    buckets: { prosedur: "Procedure", fungsi: "Function" },
    explanation: "Any subprogram with a `void` header (including `main`) is a procedure, whereas a subprogram that returns a `String`, `int` or `double` with `return` is a function.",
  },
  "f4-1.6.3-q03": {
    prompt: "Determine whether each of the following programming situations is better implemented using a **Procedure** or a **Function**.",
    buckets: { prosedur: "Choose Procedure", fungsi: "Choose Function" },
    cards: { c1: "Display a welcome message on the screen without returning any value", c2: "The result of the calculation needs to be stored in a variable inside main() for further calculation", c3: "Ask the user to input marks to be returned to the calling subprogram", c4: "The processing result is only printed once inside that subprogram itself and is no longer needed", c5: "Calculate the hypotenuse of a triangle to be used in another mathematical expression in main()" },
    explanation: "A function is chosen when the result of a process or an input needs to be returned and used again by the caller; a procedure is chosen when the subprogram only displays output or its result ends there.",
  },
  "f4-1.6.3-q04": {
    prompt: "Sort each of the following Java `Math` utility function expressions according to the **numeric value** it returns (`2` or `3`, that is `2.0`/`2` versus `3.0`/`3`).",
    buckets: { dua: "Produces the value 2 (or 2.0)", tiga: "Produces the value 3 (or 3.0)" },
    explanation: "`Math.floor(2.7)` returns the nearest integer that is less than or equal to `2.7`, which is `2.0`, whereas `Math.round(2.7)` rounds to the nearest integer, which is `3`.",
  },
  "f4-1.6.3-q05": {
    prompt: "Given `static int mintaNombor() { return 100; }` and `static void cetakSalam() { System.out.print(\"Hai\"); }`. Sort the call statements inside `main()` into **Correct Call** or **Problematic Call / Error**.",
    buckets: { betul: "Correct Call", salah: "Problematic Call / Error" },
    cards: { c4: "mintaNombor(); // the return value is simply left to be lost" },
    explanation: "The function `mintaNombor()` returns an `int`, so its value needs to be received by a variable or `println()`. The procedure `cetakSalam()` is of type `void` (no return value), so it cannot be assigned to a variable or placed inside `println()`.",
  },
  "f4-1.6.3-q06": {
    prompt: "What is the main similarity between a **Procedure (`Procedure`)** and a **Function (`Function`)** in Java?",
    options: { a: "Both return control to the calling subprogram once they finish", b: "Both must return one data value using a return statement", c: "Both use the keyword void in the subprogram header", d: "Both must be assigned to a variable when called inside main()" },
    explanation: "The comparison table in the textbook states that the similarity between procedures and functions is that both return control to the caller as soon as they finish executing.",
  },
  "f4-1.6.3-q07": {
    prompt: "What value is returned by the Java utility function `Math.floor(-2.7)`?",
    options: { a: "-3 (or -3.0)", b: "-2 (or -2.0)", c: "2 (or 2.0)", d: "3 (or 3.0)" },
    explanation: "`Math.floor(n)` returns the nearest integer that is **less than or equal to** the value `n`. For `-2.7`, the nearest integer less than it is `-3` (`-3.0`).",
  },
  "f4-1.6.3-q08": {
    prompt: "Examine Program A and Program B below (Formative Exercise 1.6). What happens when `System.out.print(inkremen(9));` is executed in both programs?",
    options: { a: "Program A produces a compilation error, whereas Program B prints 10", b: "Both Program A and Program B print 10", c: "Program A prints 9, whereas Program B prints 10", d: "Program A prints 10, whereas Program B produces a compilation error" },
    explanation: "In Program A, `inkremen` is a procedure (`void`) that does not return any value, so it cannot be placed inside `System.out.print(...)`. In Program B, the function `inkremen` returns `10`.",
  },
  "f4-1.6.3-q09": {
    prompt: "Which of the following Java function definitions is correct for calculating and returning the length of the hypotenuse of a right-angled triangle, that is √(x² + y²)?",
    explanation: "`Math.sqrt(double n)` returns a floating-point value (`double`), so the function needs to have the return data type `double` and end with the statement `return Math.sqrt(x * x + y * y);`. A `void` function cannot return a value, a function without `return` fails to compile, and `Math.pow(..., 2)` squares the value instead of finding the square root.",
  },
  "f4-1.6.3-q10": {
    prompt: "What is the common mistake in the function call code segment below?",
    options: { a: "The return value is not received; it should be written x = mintaNombor();", b: "The function mintaNombor() should use the keyword void instead of int", c: "The variable x cannot be declared inside main()", d: "The call to mintaNombor() must pass the argument 100 inside the brackets" },
    explanation: "Without the assignment statement `x = mintaNombor();`, the value `100` returned by the function is simply discarded and `System.out.print(x);` only prints `0`.",
  },
  "f4-1.6.3-q11": {
    prompt: "Why can `Math.sqrt()` be called even though the programmer never wrote its definition?",
    options: { a: "The function is rewritten by `main()` every time", b: "The function is a procedure, so no definition is needed", c: "The function already exists in Java", d: "The function is an array of numbers" },
    explanation: "Utility functions such as `Math.sqrt()` are built-in, meaning they already exist in Java. Other sub-programs must first be defined by the programmer.",
  },
  "f4-1.6.3-q12": {
    prompt: "Put each situation under the `Math` utility function that suits it best.",
    cards: { c1: "Find the higher mark of two tests", c2: "Find the hotter temperature of two towns", c3: "Find the cheaper price of two shops", c4: "Find the shorter running time of two runners", c5: "Turn 36.7 into the nearest integer, 37", c6: "Find the side of a square from its area" },
    explanation: "`Math.max` returns the larger number, `Math.min` the smaller one, `Math.round` the nearest integer and `Math.sqrt` the square root. The side of a square is the square root of its area.",
  },
  "f4-1.6.3-q13": {
    prompt: "Sort these sub-program definitions into **Correct** or **Has an error**.",
    buckets: { ok: "Correct", ralat: "Has an error" },
    explanation: "`void` cannot return data, while `int`, `double` and `String` must return data of the same type with `return`. `gaji()` only prints, so it has no data to return.",
  },
  "f4-1.6.3-q14": {
    prompt: "Trace the program below. What output is printed?",
    explanation: "The first call returns 15, which is stored in `a`. The second call sends 15 and returns 20, which the procedure `papar` prints.",
  },
  "f4-1.6.3-q15": {
    prompt: "A canteen needs a sub-program that works out the total payment. `main()` will use that total again to work out the change. Which type is suitable?",
    options: { a: "A procedure, because the result is used again", b: "A function, because the result is only for display", c: "A procedure, because `void` returns the total", d: "A function, because the result is used again" },
    explanation: "When the caller needs the result again, choose a function because a function returns data. A procedure suits a result that is shown only once.",
  },
  "f4-1.6.3-q16": {
    prompt: "The procedure below is to be turned into a function that returns the area. What changes are needed?",
    options: { a: "Keep `void` and add `return s * s;` at the end of the body", b: "Change `void` to `int` and `System.out.print` to `return`", c: "Change `void` to `int` and keep the body as it is", d: "Remove the parameter `s` and keep everything else" },
    explanation: "A function needs a return type in the header and a `return` statement at the end of the body. The result is `static int luas(int s) { return s * s; }`.",
  },
  "f4-1.6.3-q17": {
    prompt: "Does this feature belong to procedures only, functions only, or both? Put each card in the right place.",
    buckets: { p: "Procedure only", f: "Function only", k: "Both" },
    cards: { c1: "Returns control to the caller", c2: "Can take parameters in brackets", c3: "Its header uses `void`", c4: "Suits showing a message only", c5: "Its body ends with `return` and data", c6: "The result of its call is assigned to a variable" },
    explanation: "Both types return control and can take parameters. The difference is that a function also returns data with `return`, while a procedure uses `void`.",
  },
  "f4-1.6.3-q18": {
    prompt: "What is the value of the expression `Math.max(Math.min(8, 5), Math.sqrt(36))`?",
    explanation: "`Math.min(8, 5)` returns 5 and `Math.sqrt(36)` returns 6.0. `Math.max` then picks the larger number, 6.0.",
  },
  "f4-1.6.4-q01": {
    prompt: "Arrange the subprograms inside `main()` in the correct logical order to read a student's name and marks, determine the grade, and finally display the student's complete information.",
    steps: { s6: "} // end of main" },
    explanation: "The input data (`getNama()` and `getMarkah()`) must be obtained first before the grade can be processed by `setGred()`, and lastly all the information is displayed by `paparInfo()`. `getNama()` is called before `getMarkah()` because `getMarkah()` displays the student's name when it asks for the marks.",
  },
  "f4-1.6.4-q02": {
    prompt: "Arrange the lines of code for the procedure `paparSenarai`, which receives an integer array as a parameter and prints all its elements using a `for` loop.",
    steps: { s4: "    } // end of for loop", s5: "} // end of procedure paparSenarai" },
    explanation: "The header `static void paparSenarai(int[] senaraiNombor)` receives an array parameter, followed by a `for` loop from `i = 0` to `senaraiNombor.length - 1` to print each element.",
  },
  "f4-1.6.4-q03": {
    prompt: "Arrange the lines of code for the procedure `setSenaraiRawak`, which fills 10 elements of an empty array with random integers between 1 and 10 using `Math.random()`.",
    steps: { s4: "    } // end of for loop", s5: "} // end of procedure setSenaraiRawak" },
    explanation: "The expression `(int)(Math.random() * 10) + 1` generates a random integer from `1` to `10` and stores it directly in each indexed space `senaraiNombor[i]`.",
  },
  "f4-1.6.4-q04": {
    prompt: "Arrange the lines of code for the function `cariTerbesar`, which checks each element in the array `double[] terima` and returns the value of the largest element.",
    steps: { s5: "    } // end of checking loop", s7: "} // end of function cariTerbesar" },
    explanation: "The function initialises `maks` with the first element `terima[0]`, compares the remaining elements using a `for` loop, and returns `maks` at the end of the function after the loop finishes.",
  },
  "f4-1.6.4-q05": {
    prompt: "Arrange the lines of code inside `main()` to declare the array `markah`, pass it to the function `kiraJumlah`, and print the total that is returned.",
    steps: { s5: "} // end of main" },
    explanation: "The array `markah` is declared first, passed using its name only (`kiraJumlah(markah)`), received by `jumlah`, and finally displayed.",
  },
  "f4-1.6.4-q06": {
    prompt: "Which of the following subprogram headers is correct for receiving an integer array as a parameter?",
    explanation: "To receive an array as a parameter, the data type followed by empty square brackets, `int[]`, is stated in the subprogram header without a size inside `[]`.",
  },
  "f4-1.6.4-q07": {
    prompt: "What output is displayed by `System.out.print(senarai[0]);` after the procedure `tukarPertama` has finished executing?",
    explanation: "Unlike simple variables, passing an array through a parameter refers to the same array memory block. Changing `data[0] = 99` directly changes `senarai[0]` in `main()` without needing `return`.",
  },
  "f4-1.6.4-q08": {
    prompt: "In Example 64 of the textbook, what is the range of random integers generated by the expression `(int)(Math.random() * 10) + 1`?",
    options: { a: "1 to 10", b: "0 to 9", c: "0 to 10", d: "1 to 9" },
    explanation: "`(int)(Math.random() * 10)` takes the integer part of `0.0` to `9.999...`, which is `0` to `9`. When `1` is added, the range becomes `1` to `10`.",
  },
  "f4-1.6.4-q09": {
    prompt: "If `double[] senaraiNombor = {2.0, 3.142, 37.5};` is declared inside `main()`, what is the correct way to pass the whole array to the function `cariTerbesar`?",
    explanation: "When calling a subprogram, only the array name (`senaraiNombor`) is written as the argument, without `[]` or a data type, and the return value is received by the variable `double maks`.",
  },
  "f4-1.6.4-q10": {
    prompt: "What is the advantage of declaring global variables (*global*, with the keyword `static` inside the `class` body but outside any subprogram), as in the program with `getNama()`, `getMarkah()`, `setGred()` and `paparInfo()`?",
    options: { a: "All subprograms inside the class can read from and write to the same set of variables", b: "The values of global variables stay stored on the hard disk even after the program ends", c: "Global variables allow one simple variable to store 100 marks at the same time like an array", d: "The program no longer needs the main() subprogram in order to run" },
    explanation: "Global variables at the `class` level can be accessed by all subprograms in the program for as long as the program is running, and their memory space ends when the program finishes.",
  },
  "f4-1.6.4-q11": {
    prompt: "What happens to the memory of a global variable after the program ends?",
    options: { a: "The memory ends too", b: "The memory stays until the computer is shut down", c: "The memory is saved into the source code file", d: "The memory is moved to another program" },
    explanation: "A global variable works only while its program is running. When the program ends, its memory ends too.",
  },
  "f4-1.6.4-q12": {
    prompt: "Hakim wants one `static int` function to return 30 pupils' marks at once. Why does this fail?",
    options: { a: "A function cannot return integer data", b: "A function can return only one value", c: "A function can be called only once in a program", d: "A function cannot have any parameters" },
    explanation: "One function returns only one value. For a lot of data, use an array as a parameter, because its elements can be changed directly by the sub-program.",
  },
  "f4-1.6.4-q13": {
    prompt: "A sub-program needs to receive 100 integer temperature readings. Which way of sending the data is **most suitable**?",
    options: { a: "A hundred integer parameters with different names", b: "One integer parameter holding the sum of the temperatures", c: "One integer array parameter", d: "A hundred sub-programs with one parameter each" },
    explanation: "An array holds many elements under one name, so all 100 values are sent as just one parameter.",
  },
  "f4-1.6.4-q14": {
    prompt: "Which of these values can `Math.random()` generate directly?",
    explanation: "`Math.random()` generates only a random decimal between 0.0 and 1.0. To get larger numbers, its result must first be multiplied.",
  },
  "f4-1.6.4-q15": {
    prompt: "Arrange the steps for working out the expression `(int)(Math.random() * 10) + 1` from start to answer.",
    steps: { s1: "`Math.random()` generates 0.47", s2: "0.47 is multiplied by 10 to give 4.7", s3: "`(int)` takes the integer part, 4", s4: "1 is added to 4 to give 5" },
    explanation: "The bracket `(Math.random() * 10)` is worked out first, then `(int)` drops the decimal part. Adding 1 makes sure the number is between 1 and 10.",
  },
  "f4-1.6.4-q16": {
    prompt: "Arrange the lines of the function `kiraPurata`, which takes 5 marks in an array and returns their average.",
    explanation: "The total starts at 0, then the `for` loop adds each element from index 0 to 4. The average is returned after the loop ends.",
  },
  "f4-1.6.4-q17": {
    prompt: "Arrange the lines so that `main()` sends the array `gaji` to the procedure `tambahBonus`, then shows the new first salary.",
    explanation: "The array must exist before it is sent. `tambahBonus` changes the elements of `gaji` directly, so `main()` can show them without catching a return value.",
  },
  "f4-1.6.4-q18": {
    prompt: "The procedure `gandakan` receives an array from `main()`. What number appears on the screen after the loop has changed every element?",
    explanation: "The procedure `gandakan` changes the elements of the original array to 8, 14 and 18. `a[1] + a[2]` is 14 + 18 = 32.",
  },
  "f4-1.6.4-q19": {
    prompt: "`mata` is a global variable in a game. `main()` calls `mula()`, then `kenaPerangkap()` twice, and finally prints `mata`. What value is printed?",
    explanation: "All the sub-programs read and write the same `mata`. `mula()` makes it 10, then each `kenaPerangkap()` takes away 3, giving 7 and finally 4.",
  },
  "f4-1.7-b01": {
    prompt: "Arrange the pseudocode steps of the interface application for choosing and calculating the area of a triangle (Step 2 of Subtopic 1.7.2) in the correct logical order.",
    steps: { s1: "Start", s2: "Display \"Please make your choice\" with a list of 3 objects and read the user's choice", s3: "If the choice is triangle, display the form for calculating the area of a triangle", s4: "Read the input width and height from the user", s5: "Calculate area = 0.5 * width * height and display the area value", s6: "End" },
    explanation: "The algorithm starts by displaying the menu of object choices, opens the form for the chosen object (triangle), reads the input width and height, calculates the area and displays the result before ending.",
  },
  "f4-1.7-b02": {
    prompt: "Arrange the lines of code inside the click event of the **Kira** (Calculate) button (`btnKiraActionPerformed`) to read the width and height from `JTextField`, calculate the area of a rectangle, and display the answer in `lblLuas`.",
    explanation: "The text input from `txtLebar` and `txtTinggi` must be read and converted to `double` first, then multiplied to obtain `luas`, and finally displayed in `lblLuas`.",
  },
  "f4-1.7-b03": {
    prompt: "Match each category of error or check in Table 1.23 (Staff Salary Calculation Checklist) with an example of its checklist item.",
    pairs: { p1: { left: "Syntax Error", right: "Use of unrecognised objects or characters and data type declarations" }, p2: { left: "Run-time Error", right: "Input for the number of hours or the hourly rate that causes the program to stop while running" }, p3: { left: "Logic Error", right: "Checking whether the staff salary output matches the actual calculation formula" }, p4: { left: "Test Script", right: "Written to automate the testing of system modules that needs to be repeated many times" } },
    explanation: "The checklist for the Testing and Debugging phase makes sure that the code is free from syntax errors, run-time errors and logic errors, whereas a test script automates repeated tests.",
  },
  "f4-1.7-b04": {
    prompt: "Match each of the following application development artefacts or work products with the SDLC Waterfall Model phase that produces it.",
    pairs: { p1: { left: "Problem statement and IPO Analysis Chart", right: "Problem Analysis Phase" }, p2: { left: "Pseudocode, flowchart and sketch of the GUI interface", right: "Solution Design Phase" }, p3: { left: "Java source code and executable file", right: "Solution Implementation Phase" }, p4: { left: "Error checking log and Acceptance Test results", right: "Testing and Debugging Phase" } },
    explanation: "Each SDLC phase produces specific output that becomes a reference and an input for the phase that follows.",
  },
  "f4-1.7-b05": {
    prompt: "For the application project **Calculating BMI (Body Mass Index)**, sort each of the following items into the **Input**, **Process** or **Output** component of the IPO Analysis Chart.",
    buckets: { proses: "Process" },
    cards: { c1: "User's body weight (kg)", c2: "User's height (m)", c3: "Calculate the BMI value = weight / (height * height)", c4: "Determine the BMI category using an if-else selection control structure", c5: "The BMI reading", c6: "The health status result (Underweight / Normal / Overweight / Obese)" },
    explanation: "The IPO chart separates the raw data entered by the user (weight and height), the calculation/selection steps (BMI formula and range check), and the information displayed (BMI reading and category).",
  },
  "f4-1.7-b06": {
    prompt: "Choose ALL the main purposes of carrying out the **Testing and Debugging Phase** in the System Development Life Cycle (SDLC).",
    options: { a: "To make sure that all user requirements are met and the coding works as intended", b: "To make sure that all modules can work when combined", c: "To get user feedback for corrections and improvements", d: "To store test results as proof that system development has been completed", e: "To prevent the project team from preparing any system documentation" },
    explanation: "Subtopic 1.7.1.4 lists the purposes of testing: making sure the requirements & code work, testing the combination of modules, getting user feedback, detecting missed errors, helping documentation and storing proof of completion.",
  },
  "f4-1.7-b07": {
    prompt: "Choose ALL the items that belong to the important contents of the **Documentation Phase** for the staff salary calculation application project in the textbook.",
    options: { a: "Explanatory comments (//) within the lines of program code", b: "A Gantt Chart showing the list of activities and development dates", c: "A variable dictionary table, testing report, flowchart and IPO chart", d: "API documentation (input, output and component interaction)", e: "Deleting all source code so that only the executable file is kept" },
    explanation: "Subtopic 1.7.1.5 shows four main examples of documentation for the staff salary application: program code comments, Gantt Chart, testing/variable tables, and an API table together with the IPO chart/flowchart.",
  },
  "f4-1.7-b08": {
    prompt: "The event handling code for the **Kira** (Calculate) button below is supposed to add two integers from the text boxes `txtNom1` and `txtNom2` and then display the result in `lblHasil`, but it fails to compile on one line. Tap the line that contains the error.",
    explanation: "On line 5, the method `.getText()` is used to read text and takes no argument. To display the answer in a `JLabel` component, the correct method is `lblHasil.setText(String.valueOf(jawapan));`.",
  },
  "f4-1.7-b09": {
    prompt: "Refer to the API documentation test table for the staff salary application: if the user enters `bilJam = 20` and `kadarsj = 25.0` into the program below, what is the numeric value of `gajistaf` displayed after the word `RM`?",
    explanation: "Because `kadarsj` and `gajistaf` are of type `double`, the multiplication `25.0 * 20` produces the decimal value `500.0`, which is then displayed as `Gaji anda ialah RM500.0`. The answer `45` is obtained if the two values are added instead of multiplied.",
  },
  "f4-1.7-b10": {
    prompt: "In the Solution Implementation Phase, what is meant by the process of **compilation**?",
    options: { a: "The process of converting source code into executable code", b: "The process of interviewing users to identify the problem statement", c: "The process of sketching the positions of buttons and text boxes on A4 paper", d: "The process of arranging the project deadline schedule in a Gantt Chart" },
    explanation: "Coding converts the design specification into source code (such as `.java`), whereas compilation converts that source code into executable code that can be run by a computer.",
  },
  "f4-1.7-b11": {
    prompt: "Besides the Waterfall Model, the textbook also lists several other SDLC methodologies. What is meant by the **Hybrid Model**?",
    options: { a: "A combination that brings together features from several system development models", b: "A development model that does not need any documentation or testing at all", c: "A special Swing Controls component for displaying a background image on a JFrame", d: "A type of run-time error that occurs when two arrays are combined in one loop" },
    explanation: "SDLC methodologies include the Waterfall Model, RAD, Iterative, Spiral and Agile; the Hybrid Model is a combination of several models according to what suits the project.",
  },
  "f4-1.7-b12": {
    prompt: "Choose ALL the names that are general SDLC methodologies.",
    options: { a: "Waterfall model", b: "Flowchart model", c: "Spiral model", d: "RAD model", e: "Checklist model", f: "Agile model" },
    explanation: "The SDLC methodologies are the waterfall, RAD, iterative, spiral and agile models. Flowcharts and checklists are tools used within a phase, not development models.",
  },
  "f4-1.7-b13": {
    prompt: "The secret plans of a library system are mixed up. Sort each note into logical or physical design.",
    buckets: { log: "Logical design", fiz: "Physical design" },
    cards: { c1: "Abstract specification of the system", c2: "What the system will do", c3: "Input, output and process", c4: "Actual specification of the system", c5: "The hardware that will be used", c6: "The procedure for using the system" },
    explanation: "Logical design describes the system in the abstract, meaning what it does. Physical design is the actual specification, such as hardware and procedures.",
  },
  "f4-1.7-b14": {
    prompt: "Four project products have fallen out of a file. Match each product with its description.",
    pairs: { p1: { left: "Pseudocode", right: "Solution steps in everyday language" }, p2: { left: "Flowchart", right: "Solution steps in graphic form" }, p3: { left: "Source code", right: "The result of coding in a language such as Java" }, p4: { left: "Executable code", right: "The result of compiling" } },
    explanation: "Pseudocode and flowcharts are made during design. Coding produces source code, and compiling turns it into executable code.",
  },
  "f4-1.7-b15": {
    prompt: "This staff pay program runs but shows RM20.5, while the correct pay is RM100. Tap the line that has the logic error.",
    explanation: "Pay is the hourly rate **multiplied** by the number of hours, 12.5 × 8 = 100. Using `+` does not stop the program, but it gives the wrong output.",
  },
  "f4-1.7-b16": {
    prompt: "Hourly rate: RM12.50 for 1 to 3 years of service, RM14.00 for 4 to 6 years, and RM16.00 for 7 years and above. Puan Rosnah has worked for 5 years and works 10 hours this week. What is her pay (RM)?",
    explanation: "5 years falls in the 4 to 6 year range, so the rate is RM14.00 an hour. The pay is 14.00 × 10 = RM140.",
  },
  "f4-1.7-b17": {
    prompt: "The error alarm is ringing. Arrange the programmer's actions from running the test until the error is solved.",
    steps: { s1: "Enter test input into the program", s2: "Check the output and find an error", s3: "Read the log that is shown", s4: "Correct the code that caused the error", s5: "Test the program again" },
    explanation: "An error is found by checking the output, then the log helps the programmer find and correct it. The program is tested again to make sure the error is really gone.",
  },
  "f4-1.7-b18": {
    prompt: "A project team is often late because members do not know when each activity must be finished. Which document should they refer to?",
    options: { a: "IPO chart", b: "Flowchart", c: "Test script", d: "Gantt chart" },
    explanation: "A Gantt chart lists the activities and sets the deadline for each stage. IPO charts and flowcharts describe the solution to a problem, not the timetable.",
  },
  "f4-1.7-b19": {
    prompt: "Choose ALL the correct features of the Waterfall Model.",
    options: { a: "All phases run at the same time", b: "One phase is finished before the next", c: "The project cannot go back to an earlier phase", d: "Testing is done before the problem is analysed", e: "It is the earliest model and easy to understand" },
    explanation: "The Waterfall Model moves one phase at a time, like water flowing down. It is the earliest model, easy to understand and easy to manage.",
  },
  "f4-1.7.1-q01": {
    prompt: "Arrange the five phases of the **Waterfall Model** in the System Development Life Cycle (SDLC) in order from the first phase to the last phase.",
    steps: { s1: "Problem Analysis", s2: "Solution Design", s3: "Solution Implementation", s4: "Testing and Debugging", s5: "Documentation" },
    explanation: "The Waterfall Model has five sequential phases: Problem Analysis → Solution Design → Solution Implementation → Testing and Debugging → Documentation.",
  },
  "f4-1.7.1-q02": {
    prompt: "Arrange the following development activities for a **staff salary calculation** application in the order of the Waterfall Model phases from start to finish.",
    steps: { s1: "Identify the input (hourly rate, number of hours), process and output using an IPO Chart", s2: "Write pseudocode and draw a flowchart for the staff salary calculation algorithm", s3: "Code the program Gajistaf.java and compile it into executable code", s4: "Check for syntax errors, run-time errors and logic errors using a testing checklist", s5: "Gather the testing report, IPO chart, flowchart, code comments and Gantt Chart" },
    explanation: "Development begins with IPO analysis (Problem Analysis), followed by pseudocode/flowchart (Design), coding/compiling (Implementation), testing for errors (Testing and Debugging), and preparation of the complete documents (Documentation).",
  },
  "f4-1.7.1-q03": {
    prompt: "Arrange the three stages of **code review** in the Testing and Debugging phase in the order they are carried out, as in Table 1.22 of the textbook.",
    steps: { s1: "Self Review by the author while coding is being carried out", s2: "Peer Review after a module is completed", s3: "Review by the project team led by a programming language expert after the two earlier stages" },
    explanation: "Code review is done in stages, starting with the authors themselves while coding, followed by peers as soon as a module is completed, and finally the project team led by a programming language expert.",
  },
  "f4-1.7.1-q04": {
    prompt: "Based on the textbook's description of each type of testing, arrange the following four **types of testing** for software from testing the smallest unit to the final confirmation by the system users.",
    steps: { s1: "Self Test (Unit): makes sure that each unit in the system works", s2: "System Test: tests the system as a whole after the individual units have been tested", s3: "Integration Test: makes sure that the new system can work together with existing systems", s4: "Acceptance Test: carried out by the system users to make sure that user requirements are met" },
    explanation: "Testing progresses from individual units (Self Test), to the whole system (System Test), to the combination with existing systems (Integration Test), and finally to confirmation by the real users (Acceptance Test). The textbook (page 174) says the Acceptance Test is carried out during the Integration Test, so either of these last two tests can be placed first.",
  },
  "f4-1.7.1-q05": {
    prompt: "Arrange the steps for filling in an **IPO Analysis Chart** when analysing the staff salary calculation problem according to the solution method in Example 65 of the textbook.",
    steps: { s1: "First determine the desired result of the solution, which is the staff salary, as the Output", s2: "Identify the processing formula, which is the hourly rate of work multiplied by the number of hours worked, as the Process", s3: "Determine the data needed by the formula, which is the hourly rate and the number of hours worked, as the Input" },
    explanation: "Example 65 in the textbook shows a systematic way to fill in an IPO chart: identify the desired Output first, determine the Process formula that produces it, then list the Input needed by that formula.",
  },
  "f4-1.7.1-q06": {
    prompt: "Among the five phases of the SDLC Waterfall Model, which phase takes the **longest** time because the work is divided into submodules and coding activities are carried out?",
    options: { a: "Solution Implementation Phase", b: "Problem Analysis Phase", c: "Solution Design Phase", d: "Documentation Phase" },
    explanation: "The textbook states that the Solution Implementation Phase is the longest phase in the SDLC because it involves dividing the work into submodules/units, source coding and compiling.",
  },
  "f4-1.7.1-q07": {
    prompt: "In the Solution Design Phase, the design is divided into **logical** and **physical** aspects. What is contained in the **logical design**?",
    options: { a: "An abstract specification of what the system does: input, output, process and security controls", b: "The actual physical specification that sets out the computer hardware and installation procedures", c: "The process of converting Java source code into an executable code file through a compiler", d: "Testing the system together with end users to obtain an acceptance signature" },
    explanation: "Figure 1.71 distinguishes logical design (an abstract specification of what the system does: input, output, process, security controls) from physical design (the actual physical specification: hardware, design and procedures).",
  },
  "f4-1.7.1-q08": {
    prompt: "A school is developing a new *Student Registration System* that needs to be connected to and work together with the existing *Book Loan System* at the School Resource Centre. Which type of testing is the most suitable to carry out?",
    options: { a: "Integration Test", b: "Self Test (Unit)", c: "Author's Code Review", d: "IPO Analysis" },
    explanation: "An Integration Test is carried out specifically to make sure that a new system can interact and work smoothly together with existing systems.",
  },
  "f4-1.7.1-q09": {
    prompt: "What are the main roles of the **Gantt Chart** and the **API** (*Application Programming Interface*) in application development documentation?",
    options: { a: "The Gantt Chart schedules development activities, whereas the API sets out how components interact", b: "The Gantt Chart is used to compile Java code, whereas the API is used to draw flowcharts", c: "The Gantt Chart stores a list of syntax errors, whereas the API replaces the need for the problem analysis phase", d: "Both are prepared only for end users without involving the programming team" },
    explanation: "The Gantt Chart helps the team manage the schedule and deadlines of each development stage, whereas the API determines how software components interact (like a restaurant waiter between the customers and the kitchen).",
  },
  "f4-1.7.1-q10": {
    prompt: "Why is the phase structure of the **Waterfall Model** pictured as flowing downwards in one direction like a waterfall?",
    options: { a: "Each phase is completed first and its result becomes the input to the next phase", b: "All five phases are carried out at the same time by one programmer without any sequence", c: "The coding phase is done earliest, before user requirements are gathered", d: "Documentation may only be written after the software has been sold on the market for a year" },
    explanation: "In the Waterfall Model, the phases are structured sequentially, where one phase must be completed before moving to the next phase and the output of the current phase becomes the input of the next phase.",
  },
  "f4-1.7.1-q11": {
    prompt: "What does the short form **SDLC** mean?",
    options: { a: "A checklist of errors in a system's source code", b: "A set of routines and protocols for building applications", c: "The life cycle of system or application development", d: "A timetable of deadlines for each system project activity" },
    explanation: "SDLC stands for *Software Development Life Cycle*. It is a cycle of phases in sequence that is followed when a system or application is developed.",
  },
  "f4-1.7.1-q12": {
    prompt: "Which list contains the processes described by SDLC?",
    options: { a: "Planning, advertising, selling, delivering the product", b: "Planning, designing, testing, implementing", c: "Buying, installing, using, disposing of computers", d: "Typing, printing, binding, distributing the manual" },
    explanation: "SDLC explains the work of developing software, from planning until the software is tested and implemented. Selling or disposing of a product is not part of it.",
  },
  "f4-1.7.1-q13": {
    prompt: "Which of these models is **not** a general SDLC methodology?",
    options: { a: "Relational model", b: "Iterative model", c: "Spiral model", d: "Agile model" },
    explanation: "SDLC methodologies include the waterfall, RAD, iterative, spiral and agile models. The relational model is about databases, not application development.",
  },
  "f4-1.7.1-q14": {
    prompt: "Aiman's team uses the Waterfall Model. While coding, they realise a requirement was missed in the analysis phase. Why is this a problem?",
    options: { a: "This model has no phase for analysing the problem", b: "This model requires all phases to run at the same time", c: "This model allows only one member in a team", d: "This model cannot go back to an earlier phase" },
    explanation: "Each phase in the Waterfall Model must be finished first because the project only moves forward. So the requirements must be fully identified during analysis.",
  },
  "f4-1.7.1-q15": {
    prompt: "Which question is answered in the Solution Design phase?",
    options: { a: "Why must this program be built?", b: "How can the best solution be built?", c: "Have all the errors been corrected?", d: "Who keeps the test report?" },
    explanation: "The design phase looks for an effective and efficient solution, so it answers the question \"how\". Why the program is built is found in the problem analysis phase.",
  },
  "f4-1.7.1-q16": {
    prompt: "What is the difference between pseudocode and a flowchart?",
    options: { a: "Pseudocode is in graphic form, a flowchart is in everyday language", b: "Pseudocode shows input only, a flowchart shows output only", c: "Pseudocode is in everyday language, a flowchart is in graphic form", d: "Pseudocode is written after testing, a flowchart is drawn before analysis" },
    explanation: "Both show the same steps for solving a problem. Pseudocode writes the steps in everyday language, while a flowchart draws them with symbols.",
  },
  "f4-1.7.1-q17": {
    prompt: "Arrange the work of solving a tuition fee calculation problem, from analysis to coding.",
    steps: { s1: "Fill in the IPO chart for the fee problem", s2: "Build the algorithm to work out the fee", s3: "Write pseudocode based on the algorithm", s4: "Draw a flowchart based on the algorithm", s5: "Write Java code based on the design" },
    explanation: "The IPO analysis gives the requirements needed to start the design. The algorithm is the first design step, followed by pseudocode and a flowchart, and only then is code written.",
  },
  "f4-1.7.1-q18": {
    prompt: "A team is building a pupil attendance system. Which of these belongs to the **physical design**?",
    options: { a: "An abstract description of what the system does", b: "The input and output of the system in the abstract", c: "An abstract specification of security control", d: "The card scanner and the procedure for using it" },
    explanation: "Physical design is the real specification: hardware, design and procedures. Input, output, process and security control in the abstract belong to logical design.",
  },
  "f4-1.7.1-q19": {
    prompt: "What is the main purpose of the Solution Implementation phase?",
    options: { a: "To turn the design into a program", b: "To find out why a program is built", c: "To collect the test report and the IPO chart", d: "To make sure modules work when they are combined" },
    explanation: "In this phase the design is turned into a program through coding, so that the problem can be solved. The other options describe the analysis, documentation and testing phases.",
  },
  "f4-1.7.1-q20": {
    prompt: "Arrange the changes that take place from the program specification until the program can run on a computer.",
    steps: { s1: "The program specification is given to the programmer", s2: "Coding is done in Java", s3: "Source code is produced", s4: "The source code is compiled", s5: "Executable code is produced", s6: "The program is run on the computer" },
    explanation: "Coding turns the program specification into source code. Compiling then turns source code into executable code that can be run.",
  },
  "f4-1.7.1-q21": {
    prompt: "After writing a module, Mei Ling asks her friend to read the code line by line. What is the purpose of this **code review**?",
    options: { a: "To find errors in the code", b: "To turn the code into executable code", c: "To set the project deadline", d: "To identify the input and output of the problem" },
    explanation: "A code review is done to find errors so that they can be corrected. Turning code into executable code is done by compiling.",
  },
  "f4-1.7.1-q22": {
    prompt: "What is the process of gathering data, information and summaries of a project at every phase called?",
    options: { a: "Compilation", b: "Coding", c: "Code review", d: "Documentation" },
    explanation: "Documentation gathers materials such as test reports, flowcharts, program code and IPO charts. These become a reference for the next phase.",
  },
  "f4-1.7.1-q23": {
    prompt: "Mr Farid has just become an IT officer at a school. He needs to understand a pay system built two years ago. What is the most suitable reference for him?",
    options: { a: "Only the executable code file of the system", b: "A list of SDLC models the school did not use", c: "The documentation for every phase of the system's development", d: "The first month's payslips of all staff" },
    explanation: "Documents such as flowcharts, IPO charts, code and test reports are important references for system users, IT officers and new staff.",
  },
  "f4-1.7.1-q24": {
    prompt: "Arrange the pseudocode that works out the pay of a staff member who is paid by the hour.",
    steps: { s1: "Start", s2: "Read the hourly rate, `kadarsj`", s3: "Read the number of hours worked, `bilJam`", s4: "Work out `gajistaf = kadarsj * bilJam`", s5: "Show `gajistaf`", s6: "End" },
    explanation: "Both inputs must be read before the pay is worked out, and the output is shown after the calculation. The two reading steps may be swapped.",
  },
  "f4-1.7.2-q01": {
    prompt: "Match each *Swing Controls* component in the **Java NetBeans** software with its use when building the graphical user interface (GUI) of an application that calculates the area of objects.",
    pairs: { p1: { right: "The parent window or form where the graphical interface components are arranged" }, p2: { right: "Displays static label text or displays the output of a calculation" }, p3: { right: "A text box for the user to type and enter input data" }, p4: { right: "An action button to trigger commands such as Kira (Calculate), Reset or Keluar (Exit)" } },
    explanation: "Figure 1.75 in the textbook uses `JFrame` as the application form, `JLabel` to label and display output, `JTextField` for user input, and `JButton` for the action choices Kira (Calculate), Reset and Keluar (Exit).",
  },
  "f4-1.7.2-q02": {
    prompt: "Match each button in the interface of the application that calculates the area of a circle with the Java code statement that is executed when the button is pressed.",
    pairs: { p1: { left: "The Keluar (Exit) button" }, p2: { left: "The Reset button (clears kotakTeks1)" }, p3: { left: "Reads the radius value from txtJejari" }, p4: { left: "Displays the area result in lblJawapan" } },
    explanation: "In a Java Swing GUI, `.getText()` reads the input string (converted to a number with `Float.parseFloat`), `.setText(...)` changes the text displayed or clears it (`\"\"`), and `System.exit(0);` ends the application.",
  },
  "f4-1.7.2-q03": {
    prompt: "Match each development step of the GUI application **Calculating the Area of Objects** (circle, triangle, rectangle) with the corresponding SDLC phase.",
    pairs: { p1: { left: "Problem Analysis", right: "Determine the choice of object shape, width/height/radius and area in the IPO table" }, p2: { left: "Solution Design", right: "Write pseudocode, draw a flowchart and sketch the positions of the Label, TextField and Button" }, p3: { left: "Solution Implementation", right: "Build the JFrame form in Java NetBeans and type the program code for each choice" }, p4: { left: "Testing and Debugging", right: "Enter sample input in the GUI form, check the accuracy of the area output and fix errors" }, p5: { left: "Documentation", right: "Record the activities of each phase and prepare the complete project presentation material" } },
    explanation: "Step 1 to Step 5 in Subtopic 1.7.2 apply all five phases of the Waterfall Model directly to the building of a Java NetBeans GUI application.",
  },
  "f4-1.7.2-q04": {
    prompt: "Match the following Java methods or classes with their roles when processing input and output in a GUI application.",
    pairs: { p1: { right: "Gets the text typed by the user in a JTextField component as a String" }, p2: { left: "Double.parseDouble(text)", right: "Converts a string of numeric text into a decimal number value of type double" }, p3: { left: "Integer.parseInt(text)", right: "Converts a string of numeric text into a whole number value of type int" }, p4: { right: "Displays output or a message to the user through a pop-up dialog window" } },
    explanation: "Input from `JTextField.getText()` is always of type `String`, so it needs to be converted using `Integer.parseInt` or `Double.parseDouble`/`Float.parseFloat` before any mathematical calculation is made.",
  },
  "f4-1.7.2-q05": {
    prompt: "For the GUI application of the *Al Rahmat* grocery shop (Summative Exercise Question 5), which calculates the total price of goods, match each form element with the correct component or process.",
    pairs: { p1: { left: "The shop title 'KEDAI RUNCIT AL RAHMAT'", right: "Displayed using a JLabel component at the top of the JFrame" }, p2: { left: "Input of the quantity (kg) and price per kilogram for one item", right: "Entered by the user through two separate JTextField components" }, p3: { left: "The 'JUMLAH' (Total) button", right: "A JButton component that multiplies the quantity by the price of each item and adds up the results" }, p4: { left: "The 'RESET' button", right: "A JButton component that clears all the input spaces and the price display" } },
    explanation: "The GUI design separates the title/label display (`JLabel`), entry of changeable data (`JTextField`), and the trigger for calculating or resetting (`JButton`).",
  },
  "f4-1.7.2-q06": {
    prompt: "What is the main feature of a **Graphical User Interface** (GUI) in computer and smartphone applications?",
    options: { a: "The user interacts visually using a pointer, icons, buttons and text boxes", b: "It forces the user to memorise and type all command-line instructions without any visual icons", c: "It removes the need to write program code behind the application's buttons", d: "It can only be run without an operating system and without a mouse or touch screen" },
    explanation: "A GUI makes it easier for users to interact with the system through visual elements such as a pointer, graphic icons, a `JFrame` window, `JButton` and `JTextField`.",
  },
  "f4-1.7.2-q07": {
    prompt: "Why does the code `double jejari = txtJejari.getText();` produce a compilation error when reading input from a `JTextField` component?",
    options: { a: "getText() returns a String, so it needs to be converted with Double.parseDouble() first", b: "The JTextField component can only display images and cannot receive user input", c: "The variable jejari is not allowed to use the double data type in Java NetBeans", d: "The getText() method only exists in the System.exit(0) component" },
    explanation: "All text taken from a `JTextField` using `.getText()` is of type `String`. To carry out decimal arithmetic operations, it must be converted first, for example `Double.parseDouble(txtJejari.getText())`.",
  },
  "f4-1.7.2-q08": {
    prompt: "Which of the following Java code statements is correct for clearing the contents of the text box `kotakTeks1` when the **Reset** button is clicked?",
    explanation: "The method `.setText(\"\")` replaces the contents of the `JTextField` with an empty string, which clears the input space for new use.",
  },
  "f4-1.7.2-q09": {
    prompt: "In building the interface of an application that calculates the area of a circle using Java NetBeans *Swing Controls* (Figure 1.75), which component is used specifically to provide the three action choices **Kira** (Calculate), **Reset** and **Keluar** (Exit)?",
    explanation: "The textbook states clearly: the function of `jButton` is to provide three action choices, namely `Kira`, `Reset` and `Keluar`, `jLabel` is for labelling/displaying output, and `jTextField` is for inputting data.",
  },
  "f4-1.7.2-q10": {
    prompt: "A student builds an applet to calculate the area of a triangle with the formula area = ½ × width × height, but writes the code `double luas = (1 / 2) * lebar * tinggi;` so the output always displays `0.0`. Why does this logic error occur?",
    options: { a: "The integer division 1 / 2 produces 0; it should be written 1.0 / 2 or 0.5", b: "The variables lebar and tinggi cannot be multiplied inside a JButton event", c: "Java NetBeans only allows area calculations using integers without a decimal point", d: "The Kira (Calculate) button needs to be replaced with a JLabel component to carry out the multiplication" },
    explanation: "When both the numerator `1` and the denominator `2` are written as integers, `1 / 2` is evaluated as `0` before being multiplied by `lebar * tinggi`, making the final result always `0.0` (a logic error). Write `(1.0 / 2) * lebar * tinggi` or `0.5 * lebar * tinggi`.",
  },
  "f4-1.7.2-q11": {
    prompt: "Alia builds an application in Java NetBeans that changes feet to metres. Match each part of the interface with its component.",
    pairs: { p1: { left: "The text \"Panjang (kaki)\" that cannot be typed into" }, p2: { left: "The box for typing the length" }, p3: { left: "The \"Tukar\" (Convert) choice the user clicks" }, p4: { left: "The empty frame where all the components are arranged" } },
    explanation: "`jLabel` labels and shows text, `jTextField` takes input, and `jButton` gives choices to click. All of them are arranged on a `jFrame`.",
  },
  "f4-1.7.2-q12": {
    prompt: "An application works out the area of a triangle with the formula ½ × width × height. The user chooses the triangle and enters width 6 and height 4. What is the **output** of this application?",
    options: { a: "Area 24", b: "Area 12", c: "Width 6 and height 4", d: "The choice of a triangle" },
    explanation: "The choice of object, the width and the height are inputs. The process is ½ × 6 × 4, so the output shown is an area of 12.",
  },
  "f4-1.7.2-q13": {
    prompt: "A circle area application gives the wrong output. Kavita has corrected its formula. What must be done **next**?",
    options: { a: "Hand the application straight to the users", b: "Write the pseudocode again from the start", c: "Test the application again by entering input", d: "Remove all the `jButton` components" },
    explanation: "After an error is corrected, the system must be tested again to make sure the program is free of errors. A correction can cause a new error.",
  },
  "f4-1.7.2-q14": {
    prompt: "Siti builds an application that works out quiz marks. Match each of her activities with the correct step in creating an application.",
    pairs: { p1: { left: "Listing the marks data that is needed", right: "Analysing the problem" }, p2: { left: "Drawing a flowchart after writing pseudocode", right: "Designing the solution" }, p3: { left: "Building a `jFrame` and writing code in NetBeans", right: "Implementing the solution" }, p4: { left: "Entering sample marks and checking the result", right: "Testing and debugging" }, p5: { left: "Collecting the notes for all the phases", right: "Documenting" } },
    explanation: "Creating an application follows the Waterfall Model phases: analysis, design, implementation, testing and documentation. Each activity shows which phase is being carried out.",
  },
  "f4-1.7.2-q15": {
    prompt: "Which situation shows the use of a **graphical user interface (GUI)**?",
    options: { a: "Danish types a line of text command to open a file", b: "Danish touches the camera icon on his phone screen to take a picture", c: "Danish reads pseudocode printed on paper", d: "Danish writes an algorithm in a notebook" },
    explanation: "A GUI lets users interact with a system through visual pointers and icons. Typing text commands does not use icons.",
  },
  "f4-1.7.2-q16": {
    prompt: "What must be documented once the application for finding the area of an object is complete?",
    options: { a: "Every phase of creating the application", b: "Only the testing phase of the application", c: "Only the code for the Keluar (Exit) button", d: "Only a picture of the final interface" },
    explanation: "Documentation covers all the phases, from problem analysis to testing. This lets other people understand how the application was built.",
  },
  "f4-1.7.2-q17": {
    prompt: "Match each pseudocode line of the triangle area application with its role.",
    pairs: { p1: { left: "If triangle is chosen, show the triangle form", right: "Making a choice based on a condition" }, p2: { left: "Input width and height", right: "Taking data from the user" }, p3: { left: "Area = ½ × width × height", right: "Working out the result with a formula" }, p4: { left: "Show the area", right: "Showing the output to the user" } },
    explanation: "This pseudocode first makes a choice, then takes input, processes it with a formula and shows the output.",
  },
  "f4-2.1-b01": {
    prompt: "A supermarket stores product records in two separate files, the Warehouse File and the Counter File. The price of a carton of milk is updated to RM6.50 in the Warehouse File but stays at RM5.90 in the Counter File. What is the structural cause and the data quality issue that is triggered?",
    options: { a: "It is caused by data redundancy in the file system, which affects data consistency", b: "It is caused by the use of a unique primary key, which damages entity integrity", c: "It is caused by 3NF normalisation, which produces too few relational tables", d: "It is caused by the object-oriented model, which does not support a price attribute" },
    explanation: "Repeated copies of the price data in two separate files (data redundancy) lead to updates that are not uniform, so the product prices conflict and data consistency is lost.",
  },
  "f4-2.1-b02": {
    prompt: "Choose THREE features that are true of a modern Database System compared with a File Processing System.",
    options: { a: "Separates data from application software so that it is easy to manage", b: "Reduces data duplication (redundancy) and maintains data consistency", c: "Provides a query language and various views according to user needs", d: "Requires data to be copied repeatedly into every user's folder to guarantee security", e: "Does not need any secondary storage because all data stays in RAM without electricity" },
    explanation: "A modern Database System features separation of data and applications, less duplication, high data consistency, security, multiple views and a query language.",
  },
  "f4-2.1-b03": {
    prompt: "Choose TWO database models that are able to represent many to many (`M:N`) relationships directly in their structure.",
    options: { a: "Network Database Model", b: "Object-Oriented Database Model", c: "Hierarchical Database Model", d: "Manual Cabinet Paper Processing System" },
    explanation: "The KSSM textbook states that the Network Model overcomes the weakness of the Hierarchical Model by supporting relationships of many parents to many children (`M:N`), and the Object-Oriented Model also has the same feature for `M:N` relationships between objects.",
  },
  "f4-2.1-b04": {
    prompt: "State the cardinality notation (either `1:1`, `1:M` or `M:N`) for the following relationship:\n\"A Malaysian citizen has only one identity card, and one identity card is owned by only one citizen.\"",
    accept: ["1:1", "one to one", "one-to-one"],
    explanation: "When one instance of the `Warganegara` (Citizen) entity matches exactly one instance of the `Kad Pengenalan` (Identity Card) entity and vice versa, the cardinality is one to one (`1:1`).",
  },
  "f4-2.1-b05": {
    prompt: "The records below are entered one by one, in order from top to bottom, into the registration table for participants of the Prefects' Leadership Camp. Tap the record that should be **REJECTED** by the DBMS because it breaks the **entity integrity** rule when it is entered.",
    explanation: "The record `Adam bin Ali` is valid because `123/16` did not yet exist when it was entered. The 5th row tries to register `Fatihah bt Roslan` using the `No_Pendaftaran` `123/16`, which has already been used, so the DBMS rejects it. Entity integrity requires the primary key of every record to be unique and not empty.",
  },
  "f4-2.1-b06": {
    prompt: "Match each profession in the field of database technology or environment concept with its role.",
    pairs: { p1: { left: "Database Environment", right: "An organisation where a database is designed, developed and used, such as a public library" }, p2: { left: "Database Designer", right: "Determines the structure of entities, attributes, relationships and cardinality before the database is built" }, p3: { left: "Database Administrator (DBA)", right: "Manages the operation, security, performance and maintenance of the database management system" }, p4: { left: "Application Developer", right: "Builds the interface and information system software that connects to the database" } },
    explanation: "Database technology in various organisational environments creates specialised careers including Data Administrator (DA), Database Administrator (DBA), Database Designer and Application Developer.",
  },
  "f4-2.1-b07": {
    prompt: "Based on a statement of requirements for a school library database, sort each of the following elements into the correct component category.",
    buckets: { entiti: "Entity", atribut: "Attribute", kekardinalan: "Cardinality" },
    cards: { c1: "Buku (Book)", c2: "Peminjam (Borrower)", c3: "Tarikh_Pulang (Return date)", c4: "Judul_Buku (Book title)", c5: "1:M (One borrower borrows many copies of books with different codes)", c6: "1:1 (One library member has one membership card)" },
    explanation: "`Buku` and `Peminjam` are object/person entities; `Tarikh_Pulang` and `Judul_Buku` are descriptive attributes; `1:M` and `1:1` state the cardinality of the relationship.",
  },
  "f4-2.1-b08": {
    prompt: "The following relationships are given:\n• Cikgu Saad teaches Modern Mathematics.\n• Cikgu Dinesh teaches Additional Mathematics.\n• Cikgu Chong teaches Malay Language.\nBased on the format `<entiti subjek> <hubungan> <entiti objek>` (subject entity, relationship, object entity), what is the verb that represents `<hubungan>` (relationship)?",
    accept: ["teaches", "teach"],
    explanation: "In `<entiti subjek> <hubungan> <entiti objek>`, `Guru` (Teacher) is the subject entity, `Mata Pelajaran` (Subject) is the object entity, and the verb `mengajar` (teaches) represents the relationship set between the two.",
  },
  "f4-2.1-b09": {
    prompt: "Arrange the three stages of the evolution of data management in the textbook in chronological order, followed by the last step, when the stored data is used to produce information.",
    steps: { s1: "The Manual Processing System stores paper records in files and cabinets using human labour", s2: "The File Processing System stores documents in separate digital files through the operating system", s3: "The Database System manages a structured collection of data centrally through DBMS software", s4: "The data stored in the database is processed and analysed into information for making decisions" },
    explanation: "The textbook describes three stages of evolution: manual processing, digital file processing, and the database system through a DBMS. The last step is not a fourth stage of evolution; it shows that stored data is processed into meaningful information for making decisions.",
  },
  "f4-2.1-b10": {
    prompt: "In a school's Relational Database Model, the `MURID` table (primary key `ID_Murid`) and the `SUBJEK` table (primary key `Kod_Subjek`) have a many to many (`M:N`) relationship. How are these two tables combined in Figure 2.15 of the textbook?",
    options: { a: "Through a third table, `PENDAFTARAN`, which contains the foreign keys `ID_Murid` and `Kod_Subjek`", b: "By drawing arrows directly between the student name cells without any key attributes", c: "By changing all the rows of the `MURID` table into the method `PaparSubjek()`", d: "By deleting the primary keys in both tables so that all the data merges into one column" },
    explanation: "In the relational model, the `MURID` and `SUBJEK` tables are linked through the `PENDAFTARAN` table, which holds `ID_Murid` and `Kod_Subjek` as foreign keys that refer to the primary keys of their respective tables.",
  },
  "f4-2.1-b11": {
    prompt: "The following facts are given:\n• The car manufacturer Proton produces the Iriz and Perdana models.\n• The car manufacturer Perodua produces the Axia and Bezza models.\nWhat are the most suitable subject entity, object entity and cardinality?",
    options: { a: "Subject entity: Car Manufacturer, Object entity: Car Model, Cardinality: 1:M", b: "Subject entity: Proton, Object entity: Iriz, Cardinality: 1:1", c: "Subject entity: Car Model, Object entity: Car Manufacturer, Cardinality: M:N", d: "Subject entity: Produces, Object entity: Car, Cardinality: 1:1" },
    explanation: "`Pengeluar Kereta` (Car Manufacturer) is the subject entity (the common noun for Proton, Perodua) and `Model Kereta` (Car Model) is the object entity (Iriz, Perdana, Axia, Bezza) with the cardinality `1:M` because one manufacturer produces many car models.",
  },
  "f4-2.1-b12": {
    prompt: "A hospital keeps the same patient names and addresses in the ward, in the pharmacy and at the payment counter. Name the term for this duplication of data caused by repeated copies in different locations.",
    explanation: "Data redundancy is the duplication of data caused by repeated copies of data in different locations.",
  },
  "f4-2.1-b13": {
    prompt: "The `PENDAFTARAN` (registration) records below link `Murid` (student) with `Subjek` (subject). How many students registered for the subject `FZ1`?",
    explanation: "The records with `FZ1` belong to students `123/16`, `124/16` and `125/16`, that is three students. One subject can have many students and one student can have many subjects.",
  },
  "f4-2.1-b14": {
    prompt: "A teacher wants to know how class 4 Bestari is doing in History. Arrange the steps that show how data becomes useful information.",
    steps: { s1: "Collect every student's History test mark", s2: "Store all the marks in the database", s3: "Process the stored marks to get the class average", s4: "Use the class average to decide whether extra classes are needed" },
    explanation: "Data is collected, stored and then processed. The result is information, the class average, which can be used to make a decision.",
  },
  "f4-2.1-b15": {
    prompt: "User requirement: \"Many viewers watch various films at the cinema.\" Every film has a title. Match each element with the right design component.",
    pairs: { p1: { left: "Penonton (viewer)", right: "Subject entity" }, p2: { left: "menonton (watches)", right: "Relationship" }, p3: { left: "Filem (film)", right: "Object entity" }, p4: { left: "Film title", right: "Attribute" }, p5: { left: "Mr Farid, a viewer", right: "Entity instance" }, p6: { right: "Cardinality" } },
    explanation: "The viewer is the doer (subject entity) and the film receives the effect (object entity). The verb `menonton` (watches) is the relationship, the title describes the film, and Mr Farid is one instance of the entity Penonton (viewer).",
  },
  "f4-2.1-b16": {
    prompt: "These are a student's revision notes about database models. Tap the line that is **WRONG**.",
    lines: { "0": "The relational model arranges data in tables with columns and rows.", "1": "The network model links records through pointers.", "2": "The hierarchical model supports relationships of many parents to many children.", "3": "The object-oriented model stores object definitions and relationships.", "4": "The hierarchical model is the earliest of the four models." },
    explanation: "The hierarchical model uses a tree structure, so one parent can have many children but the model does not support many parents to many children. The network model overcomes this weakness.",
  },
  "f4-2.1-b17": {
    prompt: "The names and phone numbers of a shop's customers are copied into five different files. Choose ALL the effects that can happen if this is left as it is.",
    options: { a: "Updating takes a long time and may be incomplete", b: "The data becomes more consistent because there are many copies", c: "The data can become corrupt until it can no longer be used", d: "More storage is used than is needed", e: "The database becomes more efficient to search" },
    explanation: "Repeated copies waste storage, slow down updating and can make data corrupt. Redundancy makes the database less efficient and the data inconsistent.",
  },
  "f4-2.1-b18": {
    prompt: "The school co-operative wants to store data on members, goods and sales in the form of columns and rows. The database must be easy to build and manage. Which database model suits it best?",
    options: { a: "Relational model", b: "Hierarchical model", c: "Network model", d: "Object-oriented model" },
    explanation: "The relational model arranges data in tables made of columns and rows. It is also easy to build, use and manage.",
  },
  "f4-2.1.1-q01": {
    prompt: "Sort each of the following examples into the category Data or Information.",
    buckets: { maklumat: "Information" },
    cards: { c1: "The monthly History test mark of one 4 Dinamik student, which is 78", c2: "The average monthly History test mark for the whole 4 Dinamik class", c3: "A raw list of the identity card numbers of leadership camp participants", c4: "The monthly attendance percentage of students, used to identify students who often play truant", c5: "The unit price reading for one product barcode at the counter", c6: "An analysis report of the highest sales by supermarket product category" },
    explanation: "Data is raw facts that have not been processed (such as an individual mark), whereas information is the result of collecting, processing and analysing data (such as an average or an analysis report) in order to make decisions.",
  },
  "f4-2.1.1-q02": {
    prompt: "Categorise each of the following database problem situations according to the correct data quality issue.",
    buckets: { integriti: "Data Integrity Issue", ketekalan: "Data Consistency Issue", kelewahan: "Data Redundancy Issue" },
    cards: { c1: "Two different students are registered using the same registration number, 123/16", c2: "Tan updates a customer's telephone number in a diary but forgets to update it in a notebook", c3: "The identity card details and name of Alia bt Roslan are stored repeatedly in three rows in a file system", c4: "The same form name is recorded as '4 Sains', 'Empat sains' and '4 sains' in different rows", c5: "The examination mark attribute value is entered as -45, outside the domain range 0 to 100", c6: "The list of 25 students in class 5 Cerdas becomes 27 records because two student records were copied twice" },
    explanation: "Data integrity guarantees the accuracy and validity of rules (entity uniqueness, referential, domain); data consistency guarantees that values are uniform across copies; data redundancy refers to repeated, overlapping copies of data.",
  },
  "f4-2.1.1-q03": {
    prompt: "Match each of the following rule statements to the correct type of data integrity.",
    buckets: { entiti: "Entity Integrity", rujukan: "Referential Integrity", domain: "Domain Integrity" },
    cards: { c1: "Each record in a table must have at least one unique attribute such as Student Number", c2: "Two different tables are linked by sharing the same attribute value, or it is left empty if there is no relationship", c3: "The attribute value entered must be valid according to the type limits and range set for the problem", c4: "The system rejects the registration of a new participant who uses an existing Participant ID", c5: "The KodVendor value in the PRODUK table must match a KodVendor that exists in the VENDOR table", c6: "The Jantina (Gender) attribute only allows the value 'Lelaki' (male) or 'Perempuan' (female)" },
    explanation: "The three main rules of data integrity are entity integrity (uniqueness of records), referential integrity (matching of the linking key between two tables) and domain integrity (validity of the type and range of attribute values).",
  },
  "f4-2.1.1-q04": {
    prompt: "In a single table that is not normalised and is redundant, sort each of the following operation problems according to the type of anomaly that occurs.",
    buckets: { kemasukan: "Insertion Anomaly", kemaskini: "Update Anomaly", hapus: "Deletion Anomaly" },
    cards: { c1: "A new subject cannot be registered in the table as long as no student has registered for that subject", c2: "A change of form teacher's name requires changes to 35 student rows and some of them are missed", c3: "Deleting the last loan record of a book also deletes the information on the title and author of the book", c4: "A change of a vendor's telephone number has to be edited repeatedly in every row of products supplied", c5: "The details of a new class cannot be stored because the primary key of the table requires a Student ID", c6: "Removing the only student in a club causes the record of the club's advisor teacher's name to be lost as well" },
    explanation: "Data redundancy triggers three anomalies: insertion anomaly (failure to add new data without other data), update anomaly (repeated updates that are not complete) and deletion anomaly (loss of important data when one record is deleted).",
  },
  "f4-2.1.1-q05": {
    prompt: "Classify the following data management features according to the stage of evolution of data processing systems.",
    buckets: { manual: "Manual Processing System", fail: "File Processing System", pd: "Database System" },
    cards: { c1: "Uses human labour entirely and stores paper documents in files and cabinets", c2: "Stores digital documents separately, but it is hard to detect copies of the same data in different files", c3: "Stores a collection of logically related data together with its structure in a small storage space to be shared by various users", c4: "Needs a large room and searching for records becomes very slow as the paper increases", c5: "Has separation of data and applications, less duplication and comes with a query language" },
    explanation: "Data management evolved from the Manual Processing System (paper/cabinets) to the File Processing System (separate digital files that easily become redundant) and finally to the Database System, which is efficient and integrated.",
  },
  "f4-2.1.1-q06": {
    prompt: "What is the meaning of data integrity in a database system?",
    options: { a: "The completeness, accuracy and validity of data throughout the entire data life cycle", b: "Duplication of data caused by repeated copies of data in different locations", c: "Storing many copies of data so that all files have the maximum size", d: "The ability to store all records in volatile memory without a hard disk" },
    explanation: "Data integrity refers to the completeness, accuracy and validity of data (validation) according to the rules set throughout the data life cycle so that the information is not corrupted.",
  },
  "f4-2.1.1-q07": {
    prompt: "What happens if data redundancy in a database is not dealt with?",
    options: { a: "Updates are slow, storage space is wasted and data can become inconsistent", b: "The database becomes smaller and smaller and search access becomes faster", c: "All tables reach the 3NF normal form automatically", d: "Data consistency is always guaranteed even if only one copy location is updated" },
    explanation: "Data redundancy uses extra computer storage space, slows down the update process, affects consistency if updates are not complete and can cause data to become corrupted.",
  },
  "f4-2.1.1-q08": {
    prompt: "A class table lists 30 students of Form 4 Sains together with a `NamaGuruTingkatan` column. When the form teacher changes, the clerk only updates 28 rows of records. What is the direct effect of this situation?",
    options: { a: "Data consistency is affected because the form teacher's name for the same class conflicts", b: "The data reaches a higher level of referential integrity between tables", c: "Data redundancy is successfully removed completely from the table", d: "The primary key of each student automatically changes to an empty value (null)" },
    explanation: "The redundancy of storing `NamaGuruTingkatan` in every student row causes an update anomaly; when not all copies are updated carefully, the consistency of the data is affected.",
  },
  "f4-2.1.1-q09": {
    prompt: "Identity card data at the National Registration Department can be accessed by the Immigration Department for passport applications and by the Road Transport Department for driving licences. This feature shows the advantage of a database in terms of...",
    options: { a: "A standard format that allows data to be shared across different systems", b: "Separate manual duplication of files at every district office", c: "Removing the need for any primary key in citizens' records", d: "Storing data without any structure so that it cannot be updated" },
    explanation: "A database stores data in a standard format so that the same data can be shared and reused by various users through different systems without excessive duplication.",
  },
  "f4-2.1.1-q10": {
    prompt: "Why does data entered into computer memory need to be stored on a hard disk as a database?",
    options: { a: "Data in main memory is lost when the power supply is cut off, but a hard disk stores it permanently", b: "A computer's main memory can only store images and cannot store text or numbers", c: "A hard disk automatically turns raw facts into decisions without any software", d: "Storage on a hard disk removes the need to use a Database Management System (DBMS)" },
    explanation: "Computer memory is volatile (lost when the power supply is cut off), so a database needs to be stored in secondary storage such as a hard disk so that it is permanent and easy to access again.",
  },
  "f4-2.1.1-q11": {
    prompt: "A database is not just any collection of data. Which feature sets it apart from an ordinary collection of data?",
    options: { a: "Its data can be opened by one user only so that nobody else can reach it", b: "Its data is printed on paper and arranged in a certain order in filing cabinets", c: "Its data is kept in a standard format and designed to be shared by many users", d: "Its data is copied into many separate files so that each department has its own copy" },
    explanation: "A database uses a standard format and is specially designed so that many users can share the same data efficiently.",
  },
  "f4-2.1.1-q12": {
    prompt: "Rules of the school system:\n• The student number is written in the format `nnn/nn` and must be unique.\n• Gender is written `L` (male) or `P` (female).\n\nThe number `123/16` is already used by Adam. Aina is a female student and her student number is `125/16`. Which input meets data integrity for Aina's record?",
    explanation: "Input must be accurate and must also follow the rules. `125-16` has the wrong format, `L` is not accurate for Aina, and `123/16` is not unique because Adam already uses it.",
  },
  "f4-2.1.1-q13": {
    prompt: "Suraj's History mark was stored correctly as 78. A week later, the value in the database was found to be 87 although nobody meant to change it. What has happened?",
    options: { a: "The data is redundant because copies are stored repeatedly", b: "The data is consistent because its value is uniform in all locations", c: "The data has been processed into useful information", d: "The data is corrupt because of weak data integrity" },
    explanation: "Corrupt data is data that has changed unintentionally from its original value. This can happen when data integrity is weak.",
  },
  "f4-2.1.1-q14": {
    prompt: "Why must an organisation look after data integrity in its database?",
    options: { a: "To add more copies of the same data so that the data need not be updated", b: "To prevent unintended changes and errors during data entry", c: "To let every user change the data values as they wish", d: "To turn all numeric data into pictures that are easier to understand" },
    explanation: "Data integrity prevents unintended changes to information and makes sure there are no errors in data entry.",
  },
  "f4-2.1.1-q15": {
    prompt: "The principal receives two reports on the same day. The first shows 640 students while the second shows 655 students, because the copies of the data in two locations are not the same. Which importance of data consistency has been affected?",
    options: { a: "The stored data can be reached without using a computer", b: "The data obtained can be trusted and is not questioned", c: "The data entered is always typed by one clerk only", d: "The same data can be copied as many times as possible in many files" },
    explanation: "When the copies of data are not uniform, users do not know which value is right. Data consistency makes sure the data can be trusted and is not questioned.",
  },
  "f4-2.1.1-q16": {
    prompt: "Sort each statement into the right group.",
    buckets: { integriti: "Aims of data integrity", tekal: "Importance of data consistency", lewah: "Effects of data redundancy" },
    cards: { c1: "The data is damaged until it can no longer be used", c2: "The database becomes less efficient", c3: "Computer storage is used more than needed", c4: "Users trust the data and do not question it", c5: "The same data repeated in several locations stays uniform", c6: "No errors happen when data is entered", c7: "Information is kept from unintended changes" },
    explanation: "Integrity protects the accuracy of data, consistency keeps data uniform so that it is trusted, while redundancy wastes storage, makes data corrupt and makes the database less efficient.",
  },
  "f4-2.1.1-q17": {
    prompt: "A clinic has the tables `PESAKIT` (patients), `DOKTOR` (doctors) and `TEMUJANJI` (appointments). Sort each rule into the right type of data integrity.",
    buckets: { entiti: "Entity integrity", rujukan: "Referential integrity", domain: "Domain integrity" },
    cards: { c1: "The patient number `P001` cannot be given to two patients", c2: "Every doctor record has its own doctor ID", c3: "The doctor ID in `TEMUJANJI` has the same value as the doctor ID in `DOKTOR`", c4: "The doctor ID is left empty if the appointment is not yet linked to any doctor", c5: "A patient's age must be between 0 and 120 years", c6: "Blood group can only be filled with A, B, AB or O" },
    explanation: "Entity integrity keeps records unique, referential integrity looks after the attribute shared by two tables, and domain integrity makes sure attribute values are right for the problem domain.",
  },
  "f4-2.1.2-q01": {
    prompt: "Match each database model with the way it organises its data structure.",
    pairs: { p1: { left: "Hierarchical Model", right: "Organises records in a tree structure of one parent to one or many children" }, p2: { left: "Network Model", right: "Links records through pointers and allows an entity to have more than one parent" }, p3: { left: "Relational Model", right: "Organises data in two-dimensional tables made up of columns and rows" }, p4: { left: "Object-Oriented Model", right: "Stores object class definitions that include attributes and methods" } },
    explanation: "The four main database models are distinguished by their structure: a parent-child tree (hierarchical), a graph of pointers with multiple parents (network), row-column tables (relational) and object classes together with methods (object-oriented).",
  },
  "f4-2.1.2-q02": {
    prompt: "Match each database model with its main advantage or feature.",
    pairs: { p1: { left: "Hierarchical Model", right: "The earliest model, with a simple concept for one parent to many children relationships" }, p2: { left: "Network Model", right: "Overcomes the weakness of the hierarchical model by representing many to many (M:N) relationships" }, p3: { left: "Relational Model", right: "The most popularly used because it is easy to build, use and manage without a fixed initial structure" }, p4: { left: "Object-Oriented Model", right: "Has the best search performance for complex relationships between reusable objects" } },
    explanation: "Each model has its own strengths: hierarchical is the earliest and simple for 1:M, network solves M:N, relational is the most widespread and easy to manage, whereas object-oriented excels for complex object structures.",
  },
  "f4-2.1.2-q03": {
    prompt: "Match each component in the Object-Oriented Database Model with its description (example: the class `Pensyarah`).",
    pairs: { p1: { left: "Class", right: "A definition that describes the state of a real object entity such as Pensyarah (Lecturer)" }, p2: { left: "Attributes", right: "Data that represents the properties of an object such as Nama, Staff_No and Fakulti" }, p3: { left: "Method", right: "A procedure or function that describes the behaviour of an object such as KemaskiniProfil()" }, p4: { left: "Class Instance", right: "A specific object in a class that has its own data values such as Staff_No = 0421" } },
    explanation: "In the object-oriented model, a class defines the framework of an entity with attributes (properties) and methods (behaviour/functions), whereas each actual object record is called a class instance.",
  },
  "f4-2.1.2-q04": {
    prompt: "Match the following limitations, notation or historical facts with the related element.",
    pairs: { p1: { left: "Weakness of the Hierarchical Model", right: "Does not support relationships of many parent entities to many child entities" }, p2: { left: "Weakness of the Network Model", right: "The complex pointer structure makes it hard to add new relationships" }, p3: { right: "The Turing Award winner at IBM who put forward the idea of the relational database" }, p4: { left: "The hash symbol (#) in a hierarchical record", right: "Marks the unique attribute chosen as the primary key for an entity record" } },
    explanation: "The hierarchical model cannot represent M:N and marks the primary key with `#`; the network model is hard to modify when adding new relationships; Edgar F. Codd put forward the relational model while working at IBM.",
  },
  "f4-2.1.2-q05": {
    prompt: "Match the requirements of the following system scenarios with the database model that is described most accurately.",
    pairs: { p1: { left: "School → Class → Student arranged by single parent-child levels like a tree", right: "Hierarchical Database Model" }, p2: { left: "The Subject entity is linked directly to two parents at the same time, namely Class and Student, through pointers", right: "Network Database Model" }, p3: { left: "The MURID and SUBJEK tables are combined through primary keys and foreign keys in the PENDAFTARAN table", right: "Relational Database Model" }, p4: { left: "Engineering software stores multimedia objects together with the PaparKod() function for reuse", right: "Object-Oriented Database Model" } },
    explanation: "The choice of model depends on the relationship requirements: a single-parent tree (hierarchical), pointers with multiple parents (network), tables with primary/foreign keys (relational), or objects together with software methods (object-oriented).",
  },
  "f4-2.1.2-q06": {
    prompt: "Why is the Hierarchical Database Model less suitable for representing the registration of subjects by many students?",
    options: { a: "The hierarchical model does not support M:N relationships, that is, many students taking the same subject", b: "The hierarchical model does not allow any primary key attribute to be marked on a record", c: "The hierarchical model requires every record to be stored together with programming methods", d: "The hierarchical model only allows one entity to exist in the whole database" },
    explanation: "In the hierarchical model, each child entity can only have one parent entity, so a subject such as Physics cannot be linked to many different students without duplicating the subject record.",
  },
  "f4-2.1.2-q07": {
    prompt: "How does the Network Database Model overcome the main weakness of the Hierarchical Model?",
    options: { a: "One child entity can have more than one parent through pointers, supporting M:N", b: "It removes all relationships between records and stores all data in one flat text file", c: "It limits each parent so that it can only have exactly one child entity", c4: "It replaces all data attributes with mathematical functions without storing any records" },
    explanation: "The network model uses pointers that allow an entity (for example `Subjek` or `Pendaftaran`) to have two or more parents, thereby supporting many to many (`M:N`) relationships.",
  },
  "f4-2.1.2-q08": {
    prompt: "What is the main advantage of the Relational Database Model that makes it the most popular model?",
    options: { a: "It is easy to build, use and manage in the form of tables of rows and columns", b: "It is the earliest database model, designed for mainframe computers", c: "It automatically stores procedures and methods together with each table row", d: "It does not need any primary key or foreign key to combine data between tables" },
    explanation: "The relational model organises data in two-dimensional tables (rows and columns) that are easy to understand, is flexible without needing to set a rigid initial physical structure, and combines tables through primary keys and foreign keys.",
  },
  "f4-2.1.2-q09": {
    prompt: "Examine the following class representation in the Object-Oriented Database Model. Which component is represented by `KemaskiniProfil()` and `DapatkanKodPenyelidikan()`?",
    options: { a: "Methods that describe the behaviour or functions of the Pensyarah object", b: "Foreign keys that link the Pensyarah table to the Fakulti table", c: "Composite attributes that store fixed text values for each record", d: "A class instance for one particular lecturer" },
    explanation: "`Nama`, `Staff_No`, `Fakulti` and `Jantina` are attributes (properties of the object), whereas `KemaskiniProfil()` and `DapatkanKodPenyelidikan()` are methods, that is, procedures or functions that determine the behaviour of the object.",
  },
  "f4-2.1.2-q10": {
    prompt: "Among the four database models studied, which model has the best search performance for complex relationships between objects?",
    options: { a: "Object-Oriented Database Model", b: "Hierarchical Database Model", c: "Network Database Model", d: "Relational Database Model" },
    explanation: "Based on the comparison of database models in the KSSM textbook, the Object-Oriented Database Model is suitable for complex relationships between objects and has the best search performance. The hierarchical model is limited to parent-child relationships, the network model supports M:N but its structure is hard to change, whereas the relational model is the most popular because it is easy to build and manage.",
  },
  "f4-2.1.2-q11": {
    prompt: "What is meant by a database model?",
    options: { a: "A software package used to develop and maintain databases", b: "The organisation where a database is designed, developed and used", c: "A second copy of the database kept in another location for safety", d: "The conceptual arrangement of a database and a way to define and use its data" },
    explanation: "A database model is a conceptual arrangement and a way to define and use data. The software package is the DBMS, and the organisation is the environment.",
  },
  "f4-2.1.2-q12": {
    prompt: "Study the company's hierarchical database model below. Which entity is a child of `Cawangan` (branch) and at the same time the parent of `Tanggungan` (dependant)?",
    explanation: "`Pekerja` (employee) is under `Cawangan`, so it is a child of `Cawangan`. `Tanggungan` is under `Pekerja`, so `Pekerja` is its parent. `Jabatan` (department) has no child.",
  },
  "f4-2.1.2-q13": {
    prompt: "In a record diagram of the hierarchical model, the class record `4 Amanah` is to be linked to a student record that holds the four attributes below. Which attribute must the arrow from the class record point to?",
    explanation: "The arrow points to the primary key attribute in each data record. The hash symbol `#` shows that `ID murid` is the primary key.",
  },
  "f4-2.1.2-q14": {
    prompt: "In the hierarchical model, `Subjek` (subject) can only be reached through `Kelas` (class) → `Murid` (student) → `Subjek`. In the network model, `Subjek` has two parents, `Kelas` and `Murid`. What is the advantage of the network model in this situation?",
    options: { a: "All Subjek (subjects) in a Kelas (class) can be searched directly", b: "Each Subjek can be registered by only one Murid (student)", c: "New relationships between entities are easier to add later", d: "Subjek records are kept in a table with columns and rows" },
    explanation: "Because `Kelas` is a parent of `Subjek`, the search can be made directly without going through `Murid`. Adding new relationships is actually a weakness of the network model.",
  },
  "f4-2.1.2-q15": {
    prompt: "Study the class `Kereta` (car) and its two class instances below. What do the two class instances share?",
    options: { a: "The data value of each attribute", b: "The method only, not the attribute names", c: "The attribute names and the method", d: "The attribute names and all the data values" },
    explanation: "Each class instance has its own data values, for example Merah (red) and Biru (blue). But both still share the attribute names and the method defined in the class.",
  },
  "f4-2.1.2-q16": {
    prompt: "Match each person or model with the right fact.",
    pairs: { p1: { right: "Put forward the idea of the relational database while working for IBM" }, p2: { right: "Created the Oracle database based on the idea of the relational model" }, p3: { left: "Hierarchical model", right: "Often used in the information management systems produced by IBM" }, p4: { left: "Object-oriented model", right: "A new method that stores object definitions for software to reuse" } },
    explanation: "Codd put forward the idea of the relational model and Larry Ellison built Oracle on that idea. The hierarchical model is the earliest, while the object-oriented model is a new method.",
  },
  "f4-2.1.2-q17": {
    prompt: "A phone shop uses the object-oriented database model. Match each example with the right term.",
    pairs: { p1: { right: "Class" }, p2: { left: "`Jenama` (brand) and `Harga` (price)", right: "Attributes" }, p3: { right: "Method" }, p4: { left: "Siti's phone with `Harga` = 899", right: "Class instance" } },
    explanation: "A class describes the object in general, attributes are data about the properties of the object, a method is the behaviour of the object, and a real object with its own values is a class instance.",
  },
  "f4-2.1.3-q01": {
    prompt: "In school and banking database environments, sort each of the following terms into the category Entity, Attribute or Relationship.",
    buckets: { entiti: "Entity (Common Noun)", atribut: "Attribute (Descriptive Characteristic)", hubungan: "Relationship (Verb)" },
    cards: { c1: "Murid (Student)", c2: "Akaun (Account)", c3: "Tarikh_Lahir (Date of birth)", c4: "Baki_Akaun (Account balance)", c5: "mendaftar (registers)", c6: "meminjam (borrows)" },
    explanation: "An entity is represented by a common noun for an object/concept that has records (`Murid`, `Akaun`); an attribute describes a characteristic of an entity (`Tarikh_Lahir`, `Baki_Akaun`); a relationship is represented by a verb (`mendaftar`, `meminjam`).",
  },
  "f4-2.1.3-q02": {
    prompt: "Decide whether each of the following items is a suitable Entity Name or an Entity Instance (an individual record value).",
    buckets: { nama_entiti: "Entity Name (Common Noun)", kejadian: "Entity Instance (Individual Value)" },
    cards: { c1: "Mata Pelajaran (Subject)", c2: "Sains Komputer (Computer Science)", c3: "Syarikat Penerbangan (Airline)", c5: "Negeri (State)" },
    explanation: "An entity name must be a common noun that represents the whole table (`Mata Pelajaran`, `Syarikat Penerbangan`, `Negeri`), whereas a proper noun such as `Sains Komputer` or `Selangor` is an entity instance (record).",
  },
  "f4-2.1.3-q03": {
    prompt: "Sort each of the following user relationship requirements into the cardinality `1:1`, `1:M` or `M:N`.",
    buckets: { "1:1": "One to One (1:1)", "1:M": "One to Many (1:M)", "M:N": "Many to Many (M:N)" },
    cards: { c1: "A citizen has only one identity card and one identity card is owned by one citizen", c2: "A car manufacturer produces many car models, and each model belongs to that one manufacturer only", c3: "Many customers in a supermarket buy various types of goods", c4: "A principal leads one school at a time and a school has one principal", c5: "A student takes several subjects and each subject is taken by many students", c6: "A form class houses many students, but each student is placed in one class only" },
    explanation: "Cardinality is determined by checking both directions of the relationship: 1:1 (one record A with exactly one record B), 1:M (one record A with many records B, but one B with only one A) and M:N (many A with many B).",
  },
  "f4-2.1.3-q04": {
    prompt: "Based on the syntax of the relationship set `<entiti subjek> <hubungan> <entiti objek>` (subject entity, relationship, object entity) for the statements 'A bank customer deposits money into an Account' and 'A student takes an Examination', sort each component by its role.",
    buckets: { subjek: "Subject Entity (Doer)", hubungan: "Relationship (Action)", objek: "Object Entity (Receiver of the Effect)" },
    cards: { c1: "Pelanggan Bank (Bank Customer)", c2: "Murid (Student)", c4: "mengambil (takes)", c5: "Akaun (Account)", c6: "Peperiksaan (Examination)" },
    explanation: "In the relationship set `<entiti subjek> <hubungan> <entiti objek>`, the subject entity is the doer of the action (`Pelanggan Bank`, `Murid`), the relationship is the verb (`deposit`, `mengambil`) and the object entity receives the effect of the action (`Akaun`, `Peperiksaan`).",
  },
  "f4-2.1.3-q05": {
    prompt: "Categorise each of the following attribute examples according to the type of attribute in a database.",
    buckets: { mudah: "Simple Attribute", komposit: "Composite Attribute", terbitan: "Derived Attribute", gandaan: "Multivalued Attribute" },
    cards: { c1: "A 12-digit identity card number that is atomic and cannot be divided any further", c2: "A student's full name formed from the combination of nama_awal (first name) and nama_akhir (last name)", c3: "A student's age calculated automatically based on the attribute Tarikh_Lahir (date of birth)", c4: "The telephone number of a customer who has more than one active line", c5: "A single Jantina (Gender) code that cannot be broken down into sub-components", c6: "An employee's length of service derived from Tarikh_Lantikan (date of appointment)" },
    explanation: "A simple attribute cannot be broken down any further; a composite attribute combines several simple attributes; a derived attribute is generated from another attribute (such as age from date of birth); a multivalued attribute holds several values at the same time.",
  },
  "f4-2.1.3-q06": {
    prompt: "What is meant by an entity in database design?",
    options: { a: "A unique object such as a person, place or thing whose data needs to be stored", b: "A verb that links two separate tables through a calculation operation", c: "A single value in one table cell such as the number '92' or 'Brenda'", d: "The maximum number of rows allowed by the computer's operating system" },
    explanation: "An entity refers to a unique object (person, place, object, event or concept) in an environment that has descriptive data to be collected and stored as a table.",
  },
  "f4-2.1.3-q07": {
    prompt: "Examine the `PENSYARAH` table below. Which of the following statements is correct about the components of the table?",
    options: { a: "PENSYARAH is an entity, whereas ID_Pensyarah, Nama, Fakulti and Kursus are attributes", b: "AMIN011 and CHONG012 are attributes, whereas PENSYARAH is an attribute value", c: "ID_Pensyarah and Nama are entities, whereas Aminah bt Darus is a relationship set", d: "Each column represents one entity instance and each row represents one attribute" },
    explanation: "A table represents an entity (`PENSYARAH`), the column names represent attributes (`ID_Pensyarah`, `Nama`, `Fakulti`, `Kursus`), and each data row represents one record or entity instance.",
  },
  "f4-2.1.3-q08": {
    prompt: "The following facts about an environment are given:\n• Tze-Ming takes the Additional Mathematics examination.\n• Rahmat takes the Chemistry examination.\n• Ganesh takes the Accounting examination.\nWhat is the most accurate `<entiti subjek> <hubungan> <entiti objek>` (subject entity, relationship, object entity) set?",
    options: { a: "Student takes Examination", b: "Tze-Ming takes Additional Mathematics", c: "Examination takes Rahmat", d: "Takes has Chemistry" },
    explanation: "Tze-Ming, Rahmat and Ganesh are instances of the subject entity `Murid` (Student); Additional Mathematics, Chemistry and Accounting are instances of the object entity `Peperiksaan` (Examination); the relationship is the verb `mengambil` (takes).",
  },
  "f4-2.1.3-q09": {
    prompt: "If the cardinality between Table A and Table B is `1:M` (one to many), what is the condition for the relationship of records between the two tables?",
    options: { a: "One record in Table A is related to many records in Table B, but each record in Table B refers to only one record in Table A", b: "One record row in Table A can only be linked to exactly one record row in Table B", c: "Many record rows in Table A are linked to many record rows in Table B and vice versa", d: "No records in Table A are allowed to have any relationship with records in Table B" },
    explanation: "In `1:M` cardinality, one record on the `1` side (Table A) matches one or many records on the `M` side (Table B), but each record in Table B refers to only one record in Table A.",
  },
  "f4-2.1.3-q10": {
    prompt: "Why are not all objects in an environment suitable to be made into entities in a database?",
    options: { a: "If there is no descriptive data about the object that needs to be stored by the system", b: "Because only living physical objects such as humans are allowed to be entities", c: "Because a relational database is limited to a maximum of two entities only", d: "Because abstract objects such as Akaun (Account) and Kursus (Course) are completely forbidden from being entities" },
    explanation: "An object (physical or abstract) is only made into an entity if there is a user requirement to collect and store descriptive data (attributes) about it in the information system.",
  },
  "f4-2.1.3-q11": {
    prompt: "The following relationships are given:\n• Hafiz takes bus B12.\n• Mei Yee takes bus B07.\n• Ravi takes bus B12.\n\nWhy do the three of them form one **relationship set**?",
    options: { a: "They all have the same object entity value, that is bus B12", b: "They are all subject-object entity pairs with the same relationship", c: "They all have the same subject entity, that is the driver", d: "They are all attributes that describe the features of a bus" },
    explanation: "Hafiz-B12, Mei Yee-B07 and Ravi-B12 are subject-object entity pairs. They all share the relationship `menaiki` (takes), so this collection of pairs is one relationship set.",
  },
  "f4-2.1.3-q12": {
    prompt: "What is stated by cardinality (`1:1`, `1:M` or `M:N`)?",
    options: { a: "The number of attributes to be drawn for an entity in the diagram", b: "The number of records that have been stored in a database table", c: "The number of users who can access the database at the same time", d: "The number of entities that can be linked to another entity through a relationship set" },
    explanation: "Cardinality is about the relationship between entities. For example, `1:M` means that one entity can be linked to more than one other entity.",
  },
  "f4-2.1.3-q13": {
    prompt: "Sort each user requirement by the right cardinality.",
    cards: { c1: "A patient has one treatment file, and one treatment file belongs to one patient only", c2: "A car has one plate number, and one plate number belongs to one car only", c3: "A state has many districts, but each district is in one state only", c4: "A mother has several children, but each child has only one birth mother", c5: "One recipe uses many ingredients, and each ingredient is used in many recipes", c6: "An actor acts in many films, and each film has many actors" },
    explanation: "Check both directions of the relationship. If both directions are one, it is `1:1`. If only one direction is many, it is `1:M`. If both directions are many, it is `M:N`.",
  },
  "f4-2.1.3-q14": {
    prompt: "Sort each example into the right type of attribute.",
    buckets: { tunggal: "Single-valued attribute", gandaan: "Multivalued attribute" },
    cards: { c1: "A worker's identity card number", c2: "A patient's date of birth", c3: "The plate number of a motorcycle", c4: "The phone numbers owned by a customer", c5: "The languages an interpreter knows", c6: "The hobbies of a student" },
    explanation: "A single-valued attribute has only one value for each entity, while a multivalued attribute can have several values for the same entity.",
  },
  "f4-2.1.3-q15": {
    prompt: "Study the `PRODUK` (product) table below. How many attributes and how many records are in this table?",
    options: { a: "4 attributes and 3 records", b: "3 attributes and 5 records", c: "12 attributes and 4 records", d: "3 attributes and 4 records" },
    explanation: "Each column is one attribute, so there are 3 attributes. Each row of data is one record, so there are 4 records. The row of attribute names is not counted as a record.",
  },
  "f4-2.1.3-q16": {
    prompt: "For a car workshop system, Amirul draws a rectangle and writes `Proton Saga` in it as an entity. What correction must be made?",
    options: { a: "Change the symbol to a diamond because an entity is drawn as a diamond", b: "Change the name to `Kereta` (car) because an entity name is a common noun", c: "Change the symbol to an oval because an entity is drawn as an oval", d: "Change the name to `membaiki` (repair) because an entity name is a verb" },
    explanation: "The rectangle symbol is already right. `Proton Saga` is a proper noun, while an entity name should be a common noun such as `Kereta` (car).",
  },
  "f4-2.1.3-q17": {
    prompt: "A student draws the simple connected diagram below for a library. What must be added to make the diagram complete?",
    options: { a: "The data values of each record", b: "The name of the database software", c: "The attributes of each entity", d: "A second entity with the same name" },
    explanation: "A simple diagram shows only entities and the relationship. A complete diagram also shows the attributes of the entities, for example `nama` (name) and `alamat` (address).",
  },
  "f4-2.2-b01": {
    prompt: "Given the ERD `[JABATAN] (KodJabatan, NamaJabatan) ──1── <mengurus> ──M── [PEKERJA] (IDPekerja, NamaPekerja)`. Which relational schema maintains referential integrity correctly?",
    options: { a: "JABATAN(KodJabatan <KP>, NamaJabatan) and PEKERJA(IDPekerja <KP>, NamaPekerja, KodJabatan <KA>)", b: "JABATAN(KodJabatan <KP>, NamaJabatan, IDPekerja <KA>) and PEKERJA(IDPekerja <KP>, NamaPekerja)", c: "JABATAN(KodJabatan <KA>, NamaJabatan) and PEKERJA(IDPekerja <KA>, NamaPekerja)" },
    explanation: "One department manages many employees (`1:M`), so `KodJabatan <KP>` from `JABATAN` is copied into the schema on the `M` side, which is `PEKERJA`, as the foreign key `KodJabatan <KA>`.",
  },
  "f4-2.2-b02": {
    prompt: "Based on Formative Exercise 2.2 of the textbook, choose THREE statements that are **TRUE** about database design and normalisation.",
    options: { a: "Normalisation reduces data redundancy and increases database integrity", b: "The primary key attribute allows each record row to be identified uniquely", c: "A foreign key is an attribute that refers to the primary key in the target table", d: "Normalisation combines several small tables so that they become one large single table", e: "Redundant data and data integrity are two things that are not related at all during updates" },
    explanation: "Normalisation splits tables to reduce redundancy and increase integrity; a primary key identifies records uniquely; a foreign key refers to the primary key of the target table.",
  },
  "f4-2.2-b03": {
    prompt: "A table `MARKAH_MURID(KodSubjek <KP>, IDMurid <KP>, NamaSubjek, NamaMurid, Markah)` has atomic values in all columns and a composite primary key has been identified, but `NamaSubjek` only depends on `KodSubjek <KP>`. State the current normal form level of this table (`0NF`, `1NF`, `2NF` or `3NF`).",
    explanation: "Columns that are already atomic together with a primary key mean that the table has moved past `0NF` to `1NF`, but the existence of a partial functional dependency (`KodSubjek → NamaSubjek`) prevents it from reaching `2NF`.",
  },
  "f4-2.2-b04": {
    prompt: "A student converts a hall booking table into the four `3NF` relational schemas below, but one of the schema lines contains a key marker mistake. Tap the line that is **PROBLEMATIC**.",
    explanation: "On the 3rd line, the target table `KADAR_SEWA` does not have a primary key because `KodKadar` is wrongly marked as `<KA>`. It should be written `KADAR_SEWA(KodKadar <KP>, KadarSejam)` so that `DEWAN.KodKadar <KA>` can refer to it.",
  },
  "f4-2.2-b05": {
    prompt: "Check the draft rules for drawing a Chen notation ERD written by a student below. Tap the rule line that contains a **CONCEPT ERROR**.",
    lines: { "0": "1. Draw a rectangle to represent each entity using a common noun.", "1": "2. Draw an ellipse for each attribute and connect it to the related entity with a straight line.", "2": "3. Draw an ellipse for the relationship verb to connect two entity rectangles.", "3": "4. Write the cardinality such as 1:1, 1:M or M:N on the relationship line between entities." },
    explanation: "The 3rd line is wrong because the relationship verb in a Chen notation ERD must be drawn using a **diamond** symbol, not an ellipse symbol (ellipses are only for attributes).",
  },
  "f4-2.2-b06": {
    prompt: "In the process of normalising the `2NF` schema `SERVIS(KodServis <KP>, JenisServis, KodHarga, HargaServis)` to `3NF` because `HargaServis` depends transitively on `KodHarga`, a new schema `HARGA(____ <KP>, HargaServis)` is created. Complete the name of the primary key attribute for `HARGA`.",
    explanation: "When removing the transitive functional dependency `KodServis → KodHarga → HargaServis`, the determining attribute `KodHarga` becomes the `<KP>` in the new table `HARGA(KodHarga <KP>, HargaServis)` and remains as `KodHarga <KA>` in `SERVIS`.",
  },
  "f4-2.2-b07": {
    prompt: "Match each stage or concept of database design with the function or problem it handles.",
    pairs: { p1: { left: "Conversion of 0NF to 1NF", right: "Makes sure that all table columns are atomic and identifies the primary key" }, p2: { left: "Conversion of 1NF to 2NF", right: "Removes partial functional dependencies on part of a composite key" }, p3: { left: "Conversion of 2NF to 3NF", right: "Removes transitive functional dependencies between non-key attributes" }, p4: { left: "The <KP> and <KA> pair", right: "Maintains referential integrity so that the split tables can still be linked back together" } },
    explanation: "Each normalisation step solves a specific issue (1NF: atomicity + `<KP>`, 2NF: partial, 3NF: transitive), whereas the `<KP>` and `<KA>` pair makes sure that the relational tables stay logically connected.",
  },
  "f4-2.2-b08": {
    prompt: "Classify each relational schema below according to the highest normal form level it has reached (`1NF`, `2NF` or `3NF`).",
    buckets: { "1nf": "Only 1NF (Has Partial Dependency)", "2nf": "Only 2NF (Has Transitive Dependency)", "3nf": "Reaches 3NF (No Partial & Transitive)" },
    cards: { c1: "PINJAMAN(KodBuku <KP>, IDMurid <KP>, NamaBuku, TarikhPinjam): NamaBuku depends on KodBuku only", c2: "MURID(IDMurid <KP>, KodKelas, NamaGuruKelas): NamaGuruKelas depends on KodKelas", c3: "BUKU(KodBuku <KP>, NamaBuku, Pengarang): all attributes depend directly on KodBuku only", c4: "PRODUK(KodProduk <KP>, NamaProduk, KodVendor, PoskodVendor): PoskodVendor depends on KodVendor", c5: "KELAS(KodKelas <KP>, NamaKelas, IDGuruKelas <KA>): no partial or transitive dependencies" },
    explanation: "A table with a composite key that still has a partial dependency is at `1NF`; a table without partial dependencies but with a dependency between ordinary attributes is at `2NF`; a table free of both reaches `3NF`.",
  },
  "f4-2.2-b09": {
    prompt: "Arrange the complete workflow for designing a relational database from user requirements until a `3NF` schema is produced.",
    steps: { s1: "Collect user requirements from the environment to identify entities, attributes, relationships and cardinality", s2: "Sketch an Entity Relationship Diagram (ERD) using rectangle, ellipse and diamond symbols", s3: "Translate the ERD into an initial relational schema by marking the primary key <KP> and foreign key <KA>", s4: "Analyse the functional dependencies and carry out 1NF → 2NF → 3NF normalisation to remove data redundancy" },
    explanation: "Systematic database design moves from analysing the environment's requirements to conceptual modelling (ERD), conversion to a relational schema, and normalisation up to `3NF`.",
  },
  "f4-2.2-b10": {
    prompt: "If a designer mistakenly leaves the transitive functional dependency `KodPoskod → Bandar` in the table `PELANGGAN(IDPelanggan <KP>, Nama, KodPoskod, Bandar)`, what problem can still occur?",
    options: { a: "The `Bandar` value is repeated for the same postcode and there is a risk of update and deletion anomalies", b: "The table goes back to 0NF because it has a single primary key", c: "`IDPelanggan` loses its uniqueness and turns into a multivalued attribute", d: "No redundant data can occur in a 2NF table" },
    explanation: "In a `2NF` table that still has a transitive dependency (`KodPoskod → Bandar`), the city name is repeated for every customer in the same postcode area, and deleting the last customer of a postcode will also delete the postcode-city information.",
  },
  "f4-2.2-b11": {
    prompt: "A student can join a maximum of three clubs at school, and each club is joined by many students (`M:N`). When this is converted into a normalised relational schema, which structure is correct?",
    options: { a: "MURID(IDMurid <KP>, NamaMurid), KELAB(KodKelab <KP>, NamaKelab) and KEAHLIAN(IDMurid <KP> <KA>, KodKelab <KP> <KA>, Jawatan)", b: "MURID(IDMurid <KP>, NamaMurid, KodKelab1, KodKelab2, KodKelab3) and KELAB(KodKelab <KP>, NamaKelab)", c: "MURID(IDMurid <KP>, NamaMurid) and KELAB(KodKelab <KP>, NamaKelab, IDMurid <KA>)", d: "KEAHLIAN(NamaMurid <KA>, NamaKelab <KA>) without any primary key" },
    explanation: "The many to many (`M:N`) relationship between `MURID` and `KELAB` is resolved with the linking table `KEAHLIAN`, which uses the combination of `IDMurid <KP> <KA>` and `KodKelab <KP> <KA>` as a composite primary key that also acts as foreign keys. The columns `KodKelab1`, `KodKelab2`, `KodKelab3` are a repeating group that limits the number of clubs, whereas `IDMurid <KA>` in `KELAB` only allows one student for each club.",
  },
  "f4-2.2-b12": {
    prompt: "In the `1NF` table below, `NamaBarang` (item name) and `Harga` (price) depend on `KodBarang` (item code) only. These attributes are moved into the table `BARANG(KodBarang<KP>, NamaBarang, Harga)` with no repeated records. How many records are in the table `BARANG`?",
    explanation: "The primary key `KodBarang` cannot repeat. The different codes are `B1`, `B2` and `B3`, so the table `BARANG` has only 3 records although the original table has 6 rows.",
  },
  "f4-2.2-b13": {
    prompt: "Which functional dependency is usually hidden because it exists only between ordinary attributes, such as `NamaKilang` (factory name) depending on `KodKilang` (factory code) in `KASUT(KodKasut<KP>, Saiz, KodKilang, NamaKilang)` (shoe)? Type the type of dependency.",
    accept: ["transitive", "transitive functional dependency", "transitive dependency"],
    explanation: "`KodKilang` and `NamaKilang` are both ordinary attributes. A dependency between ordinary attributes is a transitive functional dependency, and it is removed when converting `2NF` to `3NF`.",
  },
  "f4-2.2-b14": {
    prompt: "The schemas below should already be in `2NF`. Tap the schema that still has a partial functional dependency.",
    explanation: "In `KEAHLIAN` (membership), `NamaKelab` (club name) depends on `KodKelab` (club code) only, not on both primary keys. The table stays in `1NF` until `NamaKelab` is taken out of it.",
  },
  "f4-2.2-b15": {
    prompt: "Sort each feature into `ERD` or `Set hubungan` (relation set).",
    buckets: { set: "Relation set" },
    cards: { c1: "The relationship is drawn in a diamond symbol", c2: "Attributes are drawn in an ellipse symbol", c3: "Suited to sketching entities, attributes and relationships", c4: "The primary key is marked with `<KP>` after the attribute name", c5: "Can be shown as a one-row table", c6: "Suited to analysing entity structures that are edited again and again" },
    explanation: "An ERD is a diagram with rectangle, diamond and ellipse symbols. A relation set is written as text or as a one-row table and uses the markers `<KP>` and `<KA>`.",
  },
  "f4-2.2-b16": {
    prompt: "Match each table condition with the normalisation action it needs.",
    pairs: { p1: { left: "The column `Pelanggan` contains `Ali, 012-3456789`", right: "Make the columns atomic (`0NF` to `1NF`)" }, p2: { right: "Remove the partial dependency (`1NF` to `2NF`)" }, p3: { right: "Remove the transitive dependency (`2NF` to `3NF`)" }, p4: { right: "No conversion is needed" } },
    explanation: "`NamaAlat` (tool name) depends on `KodAlat` only (partial). `NamaBaka` (breed name) depends on the ordinary attribute `KodBaka` (transitive). In `HADIAH` (prize), all attributes depend on the primary key only.",
  },
  "f4-2.2-b17": {
    prompt: "Study the ERD below. Choose ALL the correct statements.",
    options: { a: "`Syarikat` and `Lori` are drawn in rectangle symbols", b: "`memiliki` is an attribute drawn in an ellipse symbol", c: "One company can own more than one lorry", d: "One lorry is owned by many companies", e: "The relationship between these two entities is `1:M`" },
    explanation: "`[ ]` is an entity (rectangle) and `< >` is a relationship (diamond). `1` next to `Syarikat` (company) and `M` next to `Lori` (lorry) mean one company with many lorries, but each lorry belongs to one company.",
  },
  "f4-2.2-b18": {
    prompt: "The sports results table below stores one mark for each participant in each event. What is the most suitable primary key?",
    options: { a: "The attribute `NoPeserta` only", b: "The attribute `KodAcara` only", c: "The combination of `NoPeserta` and `KodAcara`", d: "The combination of `KodAcara` and `Markah`" },
    explanation: "`P1`, `P2`, `L1` and `L2` all repeat. The combination of `L1` and 45 also repeats. Only the pair `NoPeserta` (participant number) and `KodAcara` (event code) is unique for every row.",
  },
  "f4-2.2.1-q01": {
    prompt: "Three of the following are compulsory features of a **primary key**. Choose the one statement that is the **ODD ONE OUT** (not a feature of a primary key).",
    options: { a: "Can be left empty (null) if the data has not been obtained yet", b: "Has a unique value to represent each record row", c: "Cannot contain the same value repeatedly in the table", d: "Has a value that is fixed and does not change easily" },
    explanation: "A primary key must be unique, fixed, not repeated and CANNOT be left empty (null). Accepting null values is a feature that can apply to a foreign key, not a primary key.",
  },
  "f4-2.2.1-q02": {
    prompt: "For the entity `MURID` in a secondary school in Malaysia, three of the following attributes are suitable to be considered as unique identifiers, **EXCEPT** one that is not suitable as a primary key. Which one is the odd one out?",
    explanation: "`Nama_Murid` is not suitable as a primary key because two different students may have the same name (repeated), unlike `ID_Murid`, `No_Kad_Pengenalan` or `No_Pendaftaran_Sekolah`.",
  },
  "f4-2.2.1-q03": {
    prompt: "Three of the following statements correctly explain the importance of a primary key. Choose the one statement that is **WRONG**.",
    options: { a: "It duplicates the same record in many tables so that storage space fills up quickly", b: "It gives each record a unique identity so that new records do not overlap with old records", c: "It avoids repeated duplicate records and saves computer storage space", d: "It makes searching for and accessing a record easier and faster" },
    explanation: "The purpose of a primary key is to avoid duplicate records, give a unique identity, save storage and make searching easier, not to duplicate records.",
  },
  "f4-2.2.1-q04": {
    prompt: "Examine the `VENDOR` and `PRODUK` tables below. Which of the following four attributes acts as a **foreign key**?",
    options: { a: "KodVendor in the PRODUK table", b: "KodVendor in the VENDOR table", c: "KodProduk in the PRODUK table", d: "NamaProduk in the PRODUK table" },
    explanation: "`KodVendor` is the primary key in the target table `VENDOR`. When `KodVendor` is placed in the `PRODUK` table to create the supply relationship, it acts as a foreign key in `PRODUK`.",
  },
  "f4-2.2.1-q05": {
    prompt: "Three of the following statements about **foreign keys** are true, whereas one statement is **FALSE**. Choose the false one.",
    options: { a: "Every table in a database must contain at least one foreign key", b: "A foreign key contains the primary key value from the target table it refers to", c: "One table can have more than one foreign key if it is related to several tables", d: "A foreign key can accept an empty value (null) if the record has no relationship" },
    explanation: "Not all tables have a foreign key! For example, parent tables such as `PEMINJAM` or `VENDOR` only have a primary key and no foreign key because they do not refer to the primary key of another table.",
  },
  "f4-2.2.1-q06": {
    prompt: "In the table `PINJAMAN_BUKU(KodBuku, IDMurid, TarikhPinjam, TarikhPulang)`, the same book can be borrowed by different students on different dates, and one student can borrow several books. Which primary key is the most suitable?",
    options: { a: "A composite combination of KodBuku and IDMurid (or together with TarikhPinjam)", b: "IDMurid only, because a student is only allowed to borrow one book in a lifetime", c: "TarikhPulang only, because all students return books on different days", d: "No primary key is needed for a loan transaction table" },
    explanation: "When no single attribute is unique for every transaction row (because `IDMurid` and `KodBuku` can each be repeated), a combination of several attributes is used as the primary key (composite key).",
  },
  "f4-2.2.1-q07": {
    prompt: "You are given a table of Form 4 students that contains only three columns: `Nama_Murid`, `Tarikh_Lahir` and `Alamat_Rumah`. Why are these three attributes not suitable as a single primary key?",
    options: { a: "Names and dates of birth can be the same for different students, and siblings share an address", b: "All three attributes contain letters of the alphabet, whereas a primary key only allows whole numbers", c: "All three attributes are derived attributes that do not physically exist in the table", d: "A home address is a relationship verb and not an entity attribute" },
    explanation: "A primary key requires a value that is guaranteed to be unique and fixed. `Nama_Murid`, `Tarikh_Lahir` and `Alamat_Rumah` are all at risk of being repeated for different students (or changing when they move house), so a unique attribute such as `ID_Murid` is needed.",
  },
  "f4-2.2.1-q08": {
    prompt: "Among the following pairs of comparisons between a primary key and a foreign key, which one is **NOT ACCURATE** (the odd one out)?",
    options: { a: "One table can have three separate primary keys, but is limited to one foreign key only", b: "A primary key does not accept empty values (null), whereas a foreign key can accept empty values (null)", c: "Primary key values cannot be repeated, whereas foreign key values can be repeated in many rows", d: "A primary key identifies records in the current table, whereas a foreign key links it to the target table" },
    explanation: "Each table can only have ONE primary key (whether a single attribute or composite), whereas a table can have many foreign keys that refer to various target tables.",
  },
  "f4-2.2.1-q09": {
    prompt: "Examine the relationship between the tables `PEMINJAM(ID_Murid, Nama, No_Telefon)` and `PINJAMAN(Kod_Buku, ID_Murid, Tarikh_Hantar, Tarikh_Pulang)` in Figure 2.25 of the textbook. Why does the `PEMINJAM` table not have a foreign key?",
    options: { a: "Because PEMINJAM is a parent table that does not refer to the primary key of another table", b: "Because the attribute Nama automatically replaces the functions of the foreign key and the primary key", c: "Because a relational database forbids tables with three attributes from having a key", d: "Because ID_Murid in PEMINJAM is left empty (null) for all record rows" },
    explanation: "The `PEMINJAM` table holds `ID_Murid` as its primary key and does not refer to another table, whereas the `PINJAMAN` table, which needs a link, takes `ID_Murid` as a foreign key.",
  },
  "f4-2.2.1-q10": {
    prompt: "Choose THREE statements that are **TRUE** about relational keys in a relational database.",
    options: { a: "Relational keys maintain the integrity of relational data when a large table is split into several tables", b: "There are two main types of relational key, namely the primary key and the foreign key", c: "A composite key is formed when a combination of two or more attributes is needed together as one unique primary key", d: "Primary key values are encouraged to change every week so that they are hard for users to guess", e: "A foreign key cannot have the same value as the primary key of the target table" },
    explanation: "Relational keys (primary keys including composite keys, and foreign keys) act as logical links between tables so that searches and updates maintain the integrity of relational data.",
  },
  "f4-2.2.1-q11": {
    prompt: "Based on the schemas `MURID(IDMurid, NamaMurid, KodKelas)`, `KELAS(KodKelas, NamaKelas)` and `MARKAH(IDMarkah, IDMurid, KodSubjek, Skor)`, choose THREE attributes that act as **foreign keys**.",
    options: { a: "KodKelas in the MURID table", b: "IDMurid in the MARKAH table", c: "KodSubjek in the MARKAH table (refers to the SUBJEK table)", d: "IDMurid in the MURID table", e: "KodKelas in the KELAS table" },
    explanation: "`IDMurid` in `MURID` and `KodKelas` in `KELAS` are the primary keys of their respective original tables. When they appear in other tables (`MURID.KodKelas`, `MARKAH.IDMurid`, `MARKAH.KodSubjek`), these attributes become foreign keys.",
  },
  "f4-2.2.1-q12": {
    prompt: "Choose TWO candidate attributes that are the most suitable to be made the **primary key** for their respective entities.",
    options: { a: "No_Akaun for the entity AKAUN_BANK", b: "Kod_Produk for the entity PRODUK_PASAR_RAYA", c: "Harga_Seunit for the entity PRODUK_PASAR_RAYA", d: "Baki_Semasa for the entity AKAUN_BANK", e: "Jantina for the entity PELANGGAN" },
    explanation: "`No_Akaun` and `Kod_Produk` are each unique, fixed and not empty for every record, whereas price, account balance and gender are often repeated or always changing.",
  },
  "f4-2.2.1-q13": {
    prompt: "A shop's customer files are full of repeated names, and the address of the same customer is not uniform from one file to another. Why is a database with the relational model suitable?",
    options: { a: "The model stores all customer and sales data in one wide table", b: "The model effectively overcomes data redundancy and inconsistency", c: "The model needs no primary key or foreign key to search for a record", d: "The model lets the same record be stored again and again as a safety copy" },
    explanation: "Repeated names are redundancy and addresses that are not uniform are inconsistency. The relational model overcomes both problems by splitting data into tables that are linked through keys.",
  },
  "f4-2.2.1-q14": {
    prompt: "Without relational keys, the accessibility of data is affected. What does the **accessibility** of data mean?",
    options: { a: "Duplication of data in several different locations", b: "Uniform data values in all storage locations", c: "Splitting a large table into smaller tables", d: "Sharing data with different users" },
    explanation: "Accessibility refers to sharing data with different users. Uniform data is consistency, duplicated data is redundancy, and splitting tables is normalisation.",
  },
  "f4-2.2.1-q15": {
    prompt: "Study the `KENDERAAN` (vehicle) table below. Which attribute is most suitable as the primary key?",
    explanation: "A primary key must be unique and must not repeat. `Proton`, `Biru` and `Lim Wei` all repeat, but every vehicle has a different `NoPlat` (plate number).",
  },
  "f4-2.2.1-q16": {
    prompt: "The primary key of the `AHLI` (member) table is `KodAhli`. Which new record can be entered into this table?",
    options: { b: "`(empty) | Hakim`" },
    explanation: "A primary key value cannot be empty and cannot repeat. `A02` and `A03` are already used. The name `Devi` can repeat because `Nama` is not the primary key.",
  },
  "f4-2.2.1-q17": {
    prompt: "A hotel uses the three tables below. Choose ALL the attributes that are **foreign keys** in the `TEMPAHAN` (booking) table.",
    explanation: "`KodBilik` is the primary key of the `BILIK` (room) table and `NoPelanggan` is the primary key of the `PELANGGAN` (customer) table. In `TEMPAHAN`, both become foreign keys. `NoTempahan` is the primary key of `TEMPAHAN` itself.",
  },
  "f4-2.2.1-q18": {
    prompt: "The table `KELAB(KodKelab, NamaKelab)` (club) is to be linked to the target table `GURU(IDGuru, NamaGuru, Telefon)` (teacher) so that the advisor of each club can be known. What must be added to the `KELAB` table?",
    options: { a: "`IDGuru` as the primary key", b: "`NamaGuru` as a foreign key", c: "`KodKelab` as a foreign key", d: "`IDGuru` as a foreign key" },
    explanation: "The table that wants to create the link adds the primary key attribute of the target table as a foreign key. The primary key of `GURU` is `IDGuru`.",
  },
  "f4-2.2.1-q19": {
    prompt: "Choose ALL the correct statements about the differences between a primary key and a foreign key.",
    options: { a: "A primary key does not accept empty values, but a foreign key can", b: "A table has one primary key, but can have many foreign keys", c: "Foreign key values are taken from the primary key of the target table", d: "Primary key values can repeat, but foreign key values must be unique", e: "A primary key links tables, but a foreign key is only for decoration" },
    explanation: "A primary key must be unique and not empty, and there is only one in each table. A foreign key carries the primary key value of the target table, can be empty, and there can be many in one table.",
  },
  "f4-2.2.1-q20": {
    prompt: "Two gym members have the same name, Lee Wei. The `AHLI` (member) table uses `NoAhli` as the primary key. What is the importance of the primary key in this situation?",
    options: { a: "Their records do not overlap and each one is easy to find", b: "Their names change automatically so that they are no longer the same", c: "Their records are joined into one record to save space", d: "The second member's record is refused because the name is already used" },
    explanation: "`NoAhli` gives each record a unique identity. Old records do not overlap with new ones and each member can be found by `NoAhli` even though their names are the same.",
  },
  "f4-2.2.2-q01": {
    prompt: "Match each component of an Entity Relationship Diagram (ERD) in Chen notation with its graphic symbol.",
    pairs: { p1: { left: "Entity", right: "A rectangle with the entity noun written in the middle" }, p2: { left: "Relationship", right: "A diamond with the relationship verb label in the middle" }, p3: { left: "Attribute", right: "An ellipse (oval) connected to the entity using a straight line" }, p4: { left: "Cardinality", right: "A quantity label such as 1:1, 1:M or M:N above the line connecting the entity and the relationship" } },
    explanation: "In the Chen notation ERD used in KSSM Computer Science: a rectangle represents an entity, a diamond represents a relationship, an ellipse represents an attribute and 1/M/N on the line shows the cardinality.",
  },
  "f4-2.2.2-q02": {
    prompt: "Match each type of common entity environment element (Table 2.6 of the textbook) with the correct examples of entities.",
    pairs: { p1: { left: "Person", right: "Teacher, Student, Doctor" }, p2: { left: "Place", right: "Country, State, District, City" }, p3: { left: "Object", right: "Product, Vehicle, Equipment, Building" }, p4: { left: "Event (occurrence)", right: "Registration, Application, Appeal, Transaction" }, p5: { left: "Concept", right: "Account, Course" } },
    explanation: "Entities can consist of physical elements (Person, Place, Object) as well as abstract elements (Events such as Transaction/Registration and Concepts such as Account/Course).",
  },
  "f4-2.2.2-q03": {
    prompt: "Match the following types of entity with their definitions in ERD modelling.",
    pairs: { p1: { left: "Strong Entity", right: "An entity whose existence is independent and does not depend on another entity" }, p2: { left: "Weak Entity", right: "An entity whose existence depends on another entity" }, p3: { left: "Associative Entity", right: "A linking entity that exists jointly as a result of the relationship between one or many other types of entity" } },
    explanation: "The three types of entity in data modelling are the strong entity (exists on its own), the weak entity (depends on another entity) and the associative entity (occurs jointly between several entities).",
  },
  "f4-2.2.2-q04": {
    prompt: "Match the following text ERD sketches with the correct interpretation of the user requirements.",
    pairs: { p1: { left: "[Warga] ──1── <mempunyai> ──1── [KadPengenalan] (Citizen, has, Identity Card)", right: "A citizen has only one identity card" }, p2: { left: "[Guru] ──1── <ajar> ──M── [Murid] (Teacher, teaches, Student)", right: "One teacher teaches many students in a class" }, p3: { left: "[Pelanggan] ──M── <membeli> ──N── [Barang] (Customer, buys, Goods)", right: "Many supermarket customers buy various types of goods" }, p4: { left: "[Pelanggan] ──1── <memiliki> ──M── [Akaun] (Customer, has, Account)", right: "A bank customer can have one or more bank accounts" } },
    explanation: "An ERD is read starting from the subject entity, through the verb in the diamond `<hubungan>` (relationship), to the object entity according to the cardinality marks `1:1`, `1:M` or `M:N`.",
  },
  "f4-2.2.2-q05": {
    prompt: "Based on the situation 'A bank customer has at least one account; the customer has a name and NoKP; the account has NoAkaun and a balance', match the elements with the correct ERD representation.",
    pairs: { p1: { left: "Pelanggan (Customer) and Akaun (Account)", right: "Drawn using two rectangle symbols as entities" }, p2: { left: "memiliki (has)", right: "Drawn using a diamond symbol between the entities Pelanggan and Akaun" }, p3: { left: "NoKP and Nama", right: "Drawn in ellipse symbols connected directly to the Pelanggan rectangle" }, p4: { left: "NoAkaun and Baki", right: "Drawn in ellipse symbols connected directly to the Akaun rectangle" } },
    explanation: "Each attribute must be connected with a straight line only to the entity that owns it (`NoKP` and `Nama` to `Pelanggan`; `NoAkaun` and `Baki` to `Akaun`), whereas `memiliki` is in the relationship diamond.",
  },
  "f4-2.2.2-q06": {
    prompt: "What is the main function of an Entity Relationship Diagram (ERD) in database development?",
    options: { a: "A graphical technique for modelling data conceptually without being tied to a particular DBMS", b: "A programming language for writing SQL queries and printing final report forms", c: "Physical storage hardware for backing up hard disk files automatically", d: "A technique for encrypting user passwords so that they cannot be read by the administrator" },
    explanation: "An ERD is a graphical technique for conceptual data modelling that shows the structure of entities, attributes and relationships of an environment before it is implemented in any DBMS.",
  },
  "f4-2.2.2-q07": {
    prompt: "Which sequence of basic steps is correct when drawing an ERD for a system environment?",
    options: { a: "Identify the data → Group the data as entities → Identify the relationships and cardinality", b: "Draw the relationship diamonds first → Create print forms → Delete all primary key attributes", c: "Carry out 3NF normalisation first → Combine the tables into 0NF → Draw ellipses as entities", d: "Choose the DBMS software first → Write Java code → Draw hierarchical model arrows" },
    explanation: "The steps for drawing an ERD start with identifying the data requirements from the environment, grouping related data logically into entities (together with attributes), and identifying the associations (relationships and cardinality) between entities.",
  },
  "f4-2.2.2-q08": {
    prompt: "A student draws the word `mendaftar` (registers) inside a rectangle symbol, whereas `Murid` (Student) and `Kursus` (Course) are drawn inside diamond symbols. What is the mistake in the diagram?",
    options: { a: "The symbols are swapped: `Murid` and `Kursus` should be in rectangles, `mendaftar` in a diamond", b: "`Murid` and `Kursus` should be drawn inside ellipse symbols because both are attributes", c: "`mendaftar` should be drawn inside an ellipse symbol as a primary key", d: "There is no mistake because all geometric shapes have the same meaning in an ERD" },
    explanation: "According to the Chen notation ERD standard, entity nouns (`Murid`, `Kursus`) must be drawn using rectangles and the relationship verb (`mendaftar`) must be drawn using a diamond.",
  },
  "f4-2.2.2-q09": {
    prompt: "Jasmin Kaur often visits book fairs to buy various books from various genres, and each book title at the fair is also bought by many other visitors. How is the ERD cardinality between the entities `Pengunjung` (Visitor) and `Buku` (Book) labelled?",
    options: { a: "M next to Pengunjung and N next to Buku for the relationship membeli (buys) (M:N)", b: "1 next to Pengunjung and 1 next to Buku because only Jasmin is mentioned (1:1)", c: "Jasmin Kaur is made a rectangle entity name and membeli (buys) is made an attribute ellipse", d: "No relationship line is needed between Pengunjung and Buku" },
    explanation: "Many visitors buy many books and a book is bought by many visitors, so the general entities are `Pengunjung` and `Buku` with the relationship `membeli` (buys) having the cardinality `M:N`.",
  },
  "f4-2.2.2-q10": {
    prompt: "Besides the conceptual ERD, what are the other two types of ERD stated in the additional information in the textbook?",
    options: { a: "Logical ERD and physical ERD", b: "Manual ERD and cabinet ERD", c: "Partial ERD and transitive ERD", d: "Binary ERD and decimal ERD" },
    explanation: "There are three levels/types of ERD in database engineering, namely the conceptual ERD, logical ERD and physical ERD.",
  },
  "f4-2.2.2-q11": {
    prompt: "A canteen wants to build a sales database. Which choice is suitable as an **entity**, with the right reason?",
    options: { a: "`membeli` (buys), because it links the customer with the food", b: "`Makanan` (food), because there is data about it to store", c: "`RM2.50`, because it is a price that must be recorded", d: "`murah` (cheap), because it describes the food sold" },
    explanation: "An entity is something that has data to store and is labelled with a noun. `membeli` (buys) is a relationship, while `RM2.50` is an attribute value.",
  },
  "f4-2.2.2-q12": {
    prompt: "An entity can be physical or abstract. Which list contains **abstract** entities only?",
    options: { a: "Doctor, state, vehicle", b: "Account, building, student", c: "Course, registration, account", d: "Transaction, town, teacher" },
    explanation: "Concepts (course, account) and events (registration) are abstract. People, objects and places such as a student, a building and a town are physical.",
  },
  "f4-2.2.2-q13": {
    prompt: "A hospital lists five entities. Match each entity with its type and form.",
    pairs: { p1: { left: "Nurse", right: "Person (physical)" }, p2: { left: "District", right: "Place (physical)" }, p3: { left: "Ambulance", right: "Object (physical)" }, p4: { left: "Leave application", right: "Event (abstract)" }, p5: { left: "Account", right: "Concept (abstract)" } },
    explanation: "People, places and objects can be seen, so they are physical. An application is an event and an account is a concept, so both are abstract.",
  },
  "f4-2.2.2-q14": {
    prompt: "An agency stores data about the entity `Rumah` (house). Which list contains only **attributes** of the entity `Rumah`?",
    options: { a: "Address, price, number of rooms", b: "Buyer, agent, bank", c: "Buy, rent, sell", d: "Address, buyer, rent" },
    explanation: "An attribute is a feature or property of an entity. Address, price and number of rooms describe a house. A buyer is another entity, while renting is a relationship.",
  },
  "f4-2.2.2-q15": {
    prompt: "In the ERD below, the labels `1` and `M` are written on the lines. What do these labels show?",
    options: { a: "The number of attributes: `Guru` has one attribute, `Projek` has many", b: "The drawing order: `Guru` is drawn first, `Projek` is drawn later", c: "The quantity of entities: one teacher supervises many projects", d: "The quantity of entities: one project is supervised by many teachers" },
    explanation: "These labels are the cardinality, that is the quantity of entities in the relationship. `1` next to `Guru` (teacher) and `M` next to `Projek` (project) mean that one teacher supervises many projects.",
  },
  "f4-2.2.2-q16": {
    prompt: "Requirement: \"A customer can make many bookings, but each booking is made by one customer only.\" A student draws the ERD below. What correction must be made?",
    options: { a: "Change the label next to `Pelanggan` to `M`", b: "Change `membuat` to a rectangle symbol", c: "Change the two labels to `M` and `N`", d: "Change the label next to `Tempahan` to `M`" },
    explanation: "One customer has many bookings, so the label next to `Tempahan` (booking) is `M`. Each booking has only one customer, so the label next to `Pelanggan` (customer) stays `1`.",
  },
  "f4-2.2.2-q17": {
    prompt: "Match each ERD term with its meaning.",
    pairs: { p1: { right: "A graphical technique for modelling data" }, p2: { left: "Entity", right: "Something that has data to be stored" }, p3: { left: "Attribute", right: "A feature or property of an entity" }, p4: { left: "Relationship", right: "The link that exists between two entities" }, p5: { left: "Cardinality", right: "The quantity of entities in a relationship" } },
    explanation: "An ERD models the environment through entities, attributes and relationships. Cardinality shows the quantity of entities involved in a relationship.",
  },
  "f4-2.2.3-q01": {
    prompt: "Complete the primary key marker in the relational schema text statement below according to the standard format of the KSSM textbook (including the angle brackets):",
    explanation: "In a KSSM relational schema text statement, an attribute that acts as a primary key is marked by adding `<KP>` after the attribute name.",
  },
  "f4-2.2.3-q02": {
    prompt: "Complete the foreign key marker for the attribute `KodVendor` in the relational schema `PRODUK` below according to the KSSM standard format (including the angle brackets):",
    explanation: "An attribute that acts as a foreign key is marked by adding `<KA>` after the name of that attribute in the relational schema.",
  },
  "f4-2.2.3-q03": {
    prompt: "Examine the following `1:M` relationship ERD. Complete the foreign key attribute together with its marker (format `NamaAtribut <KA>`) in the blank `____` in the `AKAUN` schema:",
    explanation: "For the `1:M` relationship between `PELANGGAN` (1) and `AKAUN` (M), the primary key `NoKP` from `PELANGGAN` is placed in the `AKAUN` schema as `NoKP <KA>`.",
  },
  "f4-2.2.3-q04": {
    prompt: "Given the ERD `[KELAS] ──1── <menempatkan> ──M── [MURID]`, where `KELAS` has the primary key `KodKelas <KP>` and `MURID` has the primary key `IDMurid <KP>`. Between `KELAS` and `MURID`, write the name of the entity schema that must receive the attribute `KodKelas <KA>`.",
    explanation: "In a `1:M` relationship, the foreign key is always placed in the entity on the `M` side (`MURID`), because each student has only one `KodKelas` whereas one class has many students.",
  },
  "f4-2.2.3-q05": {
    prompt: "In the linking table schema `PINJAMAN` below, both `KodBuku` and `IDMurid` together form a composite primary key while each refers to the `BUKU` and `MURID` tables respectively. Complete both key markers for `IDMurid`:",
    explanation: "When an attribute is part of a composite primary key and at the same time is a foreign key to a parent table, both markers `<KP> <KA>` are written after the attribute name.",
  },
  "f4-2.2.3-q06": {
    prompt: "Convert the following single-entity ERD into the relational schema entity name in the blank `____`:\nEntity: `Peserta` with the attributes `NoKP` (unique), `Nama`, `Umur`, `Tingkatan`.",
    explanation: "In a relational schema text statement, the entity name is written in front of the brackets in capital letters, that is `PESERTA(NoKP <KP>, Nama, Umur, Tingkatan)`.",
  },
  "f4-2.2.3-q07": {
    prompt: "Between an ERD and a relational schema (set), which one is easier to edit repeatedly during the process of analysing table structures?",
    options: { a: "A relational schema is easy to edit repeatedly, whereas an ERD is suitable for initial sketches", b: "An ERD is far more concise to type in one line of text than a relational schema text statement", c: "A relational schema does not show any primary key or foreign key compared with an ERD", d: "Neither can be changed at all once it has been sketched on paper" },
    explanation: "The textbook states that an ERD is suitable for sketching entities, attributes and relationships visually, whereas a relational set/schema is easier to edit repeatedly during analysis such as normalisation.",
  },
  "f4-2.2.3-q08": {
    prompt: "Choose the relational schema text statement that is **CORRECT** for converting the ERD `[GURU] (IDGuru, NamaGuru) ──1── <ajar> ──M── [SUBJEK] (KodSubjek, NamaSubjek)`.",
    options: { a: "GURU(IDGuru <KP>, NamaGuru) and SUBJEK(KodSubjek <KP>, NamaSubjek, IDGuru <KA>)", b: "GURU(IDGuru <KP>, NamaGuru, KodSubjek <KA>) and SUBJEK(KodSubjek <KP>, NamaSubjek)", c: "GURU(IDGuru <KA>, NamaGuru) and SUBJEK(KodSubjek <KA>, NamaSubjek)" },
    explanation: "`IDGuru <KP>` becomes the primary key of `GURU`, `KodSubjek <KP>` becomes the primary key of `SUBJEK`, and because one teacher teaches many subjects (`1:M`), `IDGuru <KA>` is placed in `SUBJEK`.",
  },
  "f4-2.2.3-q09": {
    prompt: "What are the three main considerations in designing a good relational database according to Figure 2.31 of the textbook?",
    options: { a: "Only the complete data that is needed, a suitable model, and easy to store, search and update", b: "Storing as many redundant columns as possible, combining all entities in one wide table and avoiding primary keys", c: "Using proper nouns as table names, leaving primary keys empty and hiding relationships", d: "Making sure that every table has at least ten foreign keys even if there is no relationship" },
    explanation: "The three main considerations in database design are containing only the complete data that is needed, choosing a suitable database model (such as the relational model), and making storage, searching and updating easy.",
  },
  "f4-2.2.3-q10": {
    prompt: "Arrange the steps for converting a `1:M` relationship ERD into relational schema text statements in a systematic working order.",
    steps: { s1: "Identify each entity in the ERD and write NAMA_ENTITI (the entity name) in capital letters followed by brackets", s2: "List all the attributes belonging to each entity inside the brackets of its own table", s3: "Determine the unique attribute for each entity and mark the primary key with the suffix <KP>", s4: "Copy the primary key attribute from the entity on the '1' side into the schema of the entity on the 'M' side with the marker <KA>" },
    explanation: "Converting a `1:M` ERD to a relational schema starts with writing the entity names and their lists of attributes, setting the `<KP>` of each entity, and then linking the tables by copying the `<KP>` of the `1` side as the `<KA>` on the `M` side.",
  },
  "f4-2.2.3-q11": {
    prompt: "For the 'Mereka Cipta Replika Robot' (Design a Robot Replica) competition, arrange the process of producing a relational schema from the problem statement until the one-row graphical representation is complete.",
    steps: { s1: "Analyse the competition situation to identify the participant details that need to be stored, such as NoKP, Nama, Umur, Jantina and Kelas", s2: "Sketch an ERD with the entity PESERTA (rectangle) connected to the ellipses of its attributes", s3: "Choose NoKP as the unique identifier and write the text statement PESERTA(NoKP <KP>, Nama, Umur, Jantina, Kelas)", s4: "Draw a one-row graphical representation table labelled PESERTA at the top with the column NoKP <KP> followed by the other attributes" },
    explanation: "From the problem situation, the designer identifies the data requirements, sketches an ERD, translates it into a relational schema text statement with `<KP>`, and can represent it as a one-row graphical table.",
  },
  "f4-2.2.3-q12": {
    prompt: "A relation set is produced from an ERD. What are the two formats for stating a relation set?",
    options: { a: "Primary key and foreign key", b: "Text statement and graphic representation", c: "Strong entity and weak entity", d: "One-to-one and many-to-many relationships" },
    explanation: "A relation set can be stated as a text statement, for example `MURID(IDMurid<KP>, Nama)`, or as a graphic representation that uses a one-row table.",
  },
  "f4-2.2.3-q13": {
    prompt: "`PEKERJA(IDPekerja<KP>, Nama, Jawatan)` (employee) is a relation set. What does this relation set show?",
    options: { a: "The set of attributes in the relational table `PEKERJA`", b: "The set of records already filled in the table `PEKERJA`", c: "The set of tables that are targets of `PEKERJA`", d: "The set of symbols used to draw `PEKERJA`" },
    explanation: "A relation set is the set of attributes in a relational table. `IDPekerja`, `Nama` and `Jawatan` are attributes of the table `PEKERJA`, not the values of its records.",
  },
  "f4-2.2.3-q14": {
    prompt: "The relation set `KERETA(NoPlat<KP>, Jenama, Model, Tahun, Warna)` (car) is to be drawn as a graphic representation. How many columns are needed in the one-row table?",
    explanation: "The number of columns depends on the number of attributes. This relation set has five attributes: `NoPlat`, `Jenama`, `Model`, `Tahun` and `Warna`. The entity name `KERETA` is written above the row, not in a column.",
  },
  "f4-2.2.3-q15": {
    prompt: "The ERD of the entity `Majalah` (magazine) has three attributes: `ISSN` (unique for each magazine), `Judul` (title) and `Penerbit` (publisher). Fill in the blank in the text statement below with the attribute name and its marker:\n\n`MAJALAH(____, Judul, Penerbit)`",
    explanation: "`ISSN` is unique for each magazine, so this attribute is the primary key. A primary key is marked by adding `<KP>` after the attribute name.",
  },
  "f4-2.2.3-q16": {
    prompt: "Arrange the parts below into one correct text statement that follows the format `NAMA ENTITI(Atribut 1<KP>, Atribut 2, ... Atribut N)`.",
    explanation: "The entity name is written first and is followed by the bracket. The primary key is the first attribute, the other attributes are separated by commas, and there is no comma after the last attribute. The result is `PEKERJA(IDPekerja<KP>, Nama, KodJabatan<KA>)`.",
  },
  "f4-2.2.3-q17": {
    prompt: "A student writes `(IDPelajar, NAMA PELAJAR<KP>, Nama, Kelas)` for the entity `Pelajar` (student), which has the attributes `IDPelajar` (unique), `Nama` and `Kelas`. Which text statement is correct?",
    explanation: "The entity name is written outside the brackets. The attributes are written inside the brackets and `<KP>` is placed after the primary key attribute, which is `IDPelajar`.",
  },
  "f4-2.2.3-q18": {
    prompt: "A clinic's database design stores patients' `WarnaKegemaran` (favourite colour), which is never used, but does not store their `Telefon`, which is needed for appointments. Which design consideration is not met?",
    options: { a: "The model used must be popular", b: "Storing the data must be easy to do", c: "Updating the data must be easy to do", d: "The data must be complete and only what is needed" },
    explanation: "`Telefon` is needed but missing, so the data is not complete. `WarnaKegemaran` is not needed. The design must hold data that is complete and only what is needed.",
  },
  "f4-2.2.4-q01": {
    prompt: "Based on the schema `BUKU_PINJAMAN(KodBuku <KP>, IDMurid <KP>, NamaBuku, Pengarang, NamaMurid, NoTelefonBimbit, TarikhPinjam, TarikhHantar)` in the textbook, sort the following attribute dependencies.",
    buckets: { sepenuh: "Full Functional Dependency", separa: "Partial Functional Dependency", transitif: "Transitive Functional Dependency" },
    cards: { c1: "TarikhHantar depends on both KodBuku <KP> and IDMurid <KP>", c2: "TarikhPinjam depends on both KodBuku <KP> and IDMurid <KP>", c3: "NamaBuku depends on KodBuku <KP> only, without needing IDMurid <KP>", c4: "Pengarang depends on KodBuku <KP> only, out of the composite key", c5: "NamaMurid is determined by NoTelefonBimbit, that is, a non-key attribute depends on another non-key attribute" },
    explanation: "`TarikhPinjam` and `TarikhHantar` need both primary keys (full); `NamaBuku` and `Pengarang` only depend on `KodBuku` (partial); the dependency of `NamaMurid` on `NoTelefonBimbit` is the dependency of a non-key attribute on another non-key attribute, so it is classified as transitive according to the textbook example.",
  },
  "f4-2.2.4-q02": {
    prompt: "Examine the schema `PEPERIKSAAN(KodUjian <KP>, IDMurid <KP>, Subjek, NamaMurid, Tingkatan, KodGred, KeteranganGred, Markah)`. Categorise the functional dependency of each of the following attributes.",
    buckets: { sepenuh: "Full Functional Dependency", separa: "Partial Functional Dependency", transitif: "Transitive Functional Dependency" },
    cards: { c1: "Markah depends on the combination of KodUjian <KP> and IDMurid <KP>", c2: "Subjek only depends on KodUjian <KP>", c3: "NamaMurid and Tingkatan only depend on IDMurid <KP>", c4: "KeteranganGred ('Cemerlang Tinggi') depends on the non-key attribute KodGred ('A+')", c5: "KodGred is determined by the range of the test Markah (for example Markah 90 and above → 'A+')" },
    explanation: "Test marks are specific to one student in one test paper (`KodUjian` + `IDMurid` → full), `Subjek` only depends on `KodUjian` (partial), student details only on `IDMurid` (partial). `KodGred` is determined by `Markah` and `KeteranganGred` is determined by `KodGred`; both are non-key attributes that depend on another non-key attribute, so both are transitive dependencies.",
  },
  "f4-2.2.4-q03": {
    prompt: "Match the following concept features to the correct type of functional dependency.",
    buckets: { sepenuh: "Full Functional Dependency", separa: "Partial Functional Dependency", transitif: "Transitive Functional Dependency" },
    cards: { c1: "A non-key attribute depends fully on all the primary key attributes in the table", c2: "A non-key attribute depends on only one of the composite key attributes", c3: "An ordinary attribute depends on another ordinary attribute without involving a primary key attribute", c4: "Kept in all tables after normalisation reaches the 3NF level", c5: "Removed when converting a relational schema from 1NF to 2NF", c6: "Removed when converting a relational schema from 2NF to 3NF" },
    explanation: "Partial dependency (on part of a composite key) is removed to reach 2NF; transitive dependency (between ordinary attributes) is removed to reach 3NF; in the end only full functional dependency remains.",
  },
  "f4-2.2.4-q04": {
    prompt: "In the table `REKOD_PELANGGAN(IDPelanggan <KP>, KodServis <KP>, TarikhHantar <KP>, NamaPelanggan, Alamat, TarikhAmbil, JenisServis, KodHarga, HargaServis)`, classify the following dependencies.",
    buckets: { sepenuh: "Full Functional Dependency", separa: "Partial Functional Dependency", transitif: "Transitive Functional Dependency" },
    cards: { c1: "TarikhAmbil depends on the combination of IDPelanggan <KP>, KodServis <KP> and TarikhHantar <KP>", c2: "NamaPelanggan and Alamat only depend on IDPelanggan <KP>", c3: "JenisServis only depends on KodServis <KP>", c4: "HargaServis depends on the non-key attribute KodHarga (example: BB001 → RM12.00)" },
    explanation: "In Formative Exercise 2.2 Question 10, `TarikhAmbil` depends fully on the customer service transaction, `NamaPelanggan`/`Alamat` partially on `IDPelanggan`, `JenisServis` partially on `KodServis`, and `HargaServis` transitively through `KodHarga`.",
  },
  "f4-2.2.4-q05": {
    prompt: "Determine whether it is **POSSIBLE** or **IMPOSSIBLE** for each of the following tables to contain a partial functional dependency based on its primary key structure.",
    buckets: { boleh: "Can Have a Partial Dependency", mustahil: "No Partial Dependency (Single Key)" },
    cards: { c1: "PENDAFTARAN(IDMurid <KP>, KodKursus <KP>, NamaKursus, TarikhDaftar) (registration table)", c2: "MURID(IDMurid <KP>, NamaMurid, KodKelas, GuruKelas) (student table)", c3: "PESANAN_ITEM(NoPesanan <KP>, KodBarang <KP>, HargaBarang, Kuantiti) (order item table)", c4: "PRODUK(KodProduk <KP>, NamaProduk, KodVendor, NamaVendor) (product table)" },
    explanation: "A partial functional dependency can only exist when the primary key consists of a combination of several attributes (a composite key). If the primary key is just one single attribute (`IDMurid <KP>` or `KodProduk <KP>`), any additional dependency on another attribute is transitive, not partial!",
  },
  "f4-2.2.4-q06": {
    prompt: "When does a full functional dependency occur in a relational table?",
    options: { a: "When a non-key attribute depends on all the primary key attributes", b: "When a non-key attribute only depends on one of the composite key attributes", c: "When an ordinary attribute depends on another ordinary attribute without involving the primary key", d: "When the table has neither a primary key nor a foreign key" },
    explanation: "Full functional dependency means that the value of an attribute can only be determined when all the attributes that form the primary key of the table are known.",
  },
  "f4-2.2.4-q07": {
    prompt: "Why is functional dependency analysis very important in relational database design?",
    options: { a: "Tables can be split through normalisation to reduce redundancy without affecting referential integrity", b: "It allows all tables to be merged back into one 0NF text file so that many repeated copies are produced", c: "It removes the need to use any primary key in the database", d: "It changes the relational database model into a paper-based manual processing system" },
    explanation: "Understanding full, partial and transitive functional dependencies guides the normalisation process so that wide tables can be split accurately to reduce data redundancy while preserving referential integrity.",
  },
  "f4-2.2.4-q08": {
    prompt: "Examine the schema `PESERTA_KEMPEN(NoKP <KP>, NamaPeserta, KodKelas, NamaGuruKelas)`. The attribute `NamaGuruKelas` is determined by `KodKelas`, whereas `KodKelas` is determined by `NoKP <KP>`. What type of dependency does `NamaGuruKelas` have?",
    options: { a: "Transitive functional dependency, because `NamaGuruKelas` depends on the ordinary attribute `KodKelas`", b: "Partial functional dependency, because `NoKP` is a composite key of two attributes", c: "Full functional dependency that already meets the 3NF conditions without any issues", d: "There is no functional dependency in the schema" },
    explanation: "Because `NoKP <KP>` is a single primary key and `KodKelas` is a non-key attribute in the table, the chain `NoKP → KodKelas → NamaGuruKelas` creates a transitive functional dependency.",
  },
  "f4-2.2.4-q09": {
    prompt: "In the table `BUKU_PINJAMAN(KodBuku <KP>, IDMurid <KP>, TarikhHantar)`, why is `TarikhHantar` said to have a full functional dependency?",
    options: { a: "Because if `KodBuku` or `IDMurid` is missing, the `TarikhHantar` of the loan cannot be determined", b: "Because `TarikhHantar` depends on `KodBuku` only, without taking the borrower into account", c: "Because `TarikhHantar` is determined by the student's `NoTelefonBimbit` attribute", d: "Because `TarikhHantar` itself is the single primary key of the `BUKU` table" },
    explanation: "The textbook explains that if one of the primary keys (`KodBuku` or `IDMurid`) is missing, the `TarikhHantar` of the book cannot be determined accurately, so it has a full functional dependency on both primary keys.",
  },
  "f4-2.2.4-q10": {
    prompt: "Besides full, partial and transitive functional dependencies, what are the other two types of functional dependency stated in the *Tahukah Anda* (Did You Know) section of the textbook?",
    options: { a: "Single functional dependency and trivial functional dependency", b: "Hierarchical functional dependency and network functional dependency", c: "Manual functional dependency and automatic functional dependency", d: "Composite functional dependency and ellipse functional dependency" },
    explanation: "The *Tahukah Anda* (Did You Know) section on page 229 states two other types of functional dependency, namely single functional dependency and trivial functional dependency.",
  },
  "f4-2.2.4-q11": {
    prompt: "In the table `PELANGGAN(NoPelanggan<KP>, Nama, Telefon, Bandar)` (customer), the values of `Nama`, `Telefon` and `Bandar` can be found once `NoPelanggan` is known. What is the reason?",
    options: { a: "Every attribute in a table is stored in the same data type", b: "The primary key attribute depends on all the ordinary attributes in the table", c: "Every attribute in a table depends on the primary key attribute", d: "Every attribute in a table is a foreign key to another table" },
    explanation: "The primary key represents each record uniquely. So the other attributes such as `Nama` and `Telefon` depend on the primary key, not the other way round.",
  },
  "f4-2.2.4-q12": {
    prompt: "Study the club activity attendance schema below. Each activity is led by one teacher. Sort each dependency into the right type.",
    buckets: { sepenuh: "Full functional", separa: "Partial functional", transitif: "Transitive functional" },
    cards: { c1: "`StatusHadir` on `IDAhli` and `KodAktiviti`", c2: "`MasaTiba` on `IDAhli` and `KodAktiviti`", c3: "`NamaAhli` on `IDAhli` only", c4: "`NamaAktiviti` on `KodAktiviti` only", c5: "`NamaGuru` on `KodGuru`", c6: "`EmelGuru` on `KodGuru`" },
    explanation: "The primary key is the combination of `IDAhli` (member ID) and `KodAktiviti` (activity code). Depending on both is full, on only one of them is partial, and on the ordinary attribute `KodGuru` (teacher code) is transitive.",
  },
  "f4-2.2.4-q13": {
    prompt: "The primary key of the table below is the combination of `KodUjian` (test code) and `IDMurid` (student ID). Look at the value of `Subjek` for each `KodUjian`. What type of functional dependency does the attribute `Subjek` have?",
    options: { a: "Full, because it depends on `KodUjian` and `IDMurid`", b: "Transitive, because it depends on the student's `Markah`", c: "Transitive, because it depends on `KodUjian` only", d: "Partial, because it depends on `KodUjian` only" },
    explanation: "`U01` is always Sejarah (History) and `U02` is always Sains (Science), no matter which student. So `Subjek` depends on only one of the two key attributes, which is a partial functional dependency.",
  },
  "f4-2.2.4-q14": {
    prompt: "In the schema `PEKERJA(IDPekerja<KP>, Nama, KodJabatan, LokasiJabatan)` (employee), each department is in one location only. Which dependency is **transitive**?",
    options: { a: "`KodJabatan` depends on `IDPekerja`", b: "`LokasiJabatan` depends on `KodJabatan`", c: "The employee's `Nama` depends on `IDPekerja`", d: "`IDPekerja` depends on `LokasiJabatan`" },
    explanation: "A transitive functional dependency does not involve the primary key attribute. `LokasiJabatan` (department location) and `KodJabatan` (department code) are both ordinary attributes, while `IDPekerja` is the primary key.",
  },
  "f4-2.2.4-q15": {
    prompt: "Four students analyse the sales schema below. Sort each of their statements as correct or wrong.",
    buckets: { betul: "Correct", salah: "Wrong" },
    cards: { c1: "`Kuantiti` is full because it needs `NoResit` and `KodBarang`", c2: "`NamaBarang` is partial because it depends on `KodBarang` only", c3: "`NamaAhli` is transitive because it depends on the ordinary attribute `NoAhli`", c4: "`NamaBarang` is transitive because `KodBarang` is an ordinary attribute", c5: "`Kuantiti` is partial because it depends on two key attributes", c6: "`NamaAhli` is full because `NoAhli` is the primary key" },
    explanation: "The primary key is `NoResit` (receipt number) and `KodBarang` (item code). `KodBarang` is a key attribute, not an ordinary one, and `NoAhli` (member number) is not marked `<KP>`, so it is an ordinary attribute.",
  },
  "f4-2.2.4-q16": {
    prompt: "A hotel booking schema is `TEMPAHAN(KodBilik<KP>, Tarikh<KP>, JenisBilik, NamaPenempah)`. On any one date, each room is booked by one person only. Which attribute has a **full** functional dependency?",
    options: { a: "`JenisBilik` only", b: "`JenisBilik` and `NamaPenempah`", c: "`NamaPenempah` only", d: "`KodBilik` and `Tarikh`" },
    explanation: "`NamaPenempah` (name of the person who booked) can only be found if both `KodBilik` (room code) and `Tarikh` (date) are known. `JenisBilik` (room type) depends on `KodBilik` only, so it is partial.",
  },
  "f4-2.2.5-q01": {
    prompt: "Arrange the stages of the table normalisation process from the original unnormalised state until it reaches third normal form (`3NF`).",
    steps: { s1: "Identify a table that has non-atomic columns (combined attributes) and a lot of duplicated attribute values", s2: "Make sure that all table columns are atomic and identify the primary key attributes (<KP>) in the relational schema", s3: "Remove partial functional dependencies by separating the attributes concerned into new tables linked through <KA>", s4: "Remove transitive functional dependencies between ordinary attributes so that all tables are free of partial and transitive dependencies" },
    explanation: "Normalisation is done in stages: `0NF → 1NF` (atomic + primary key), `1NF → 2NF` (remove partial dependencies), and `2NF → 3NF` (remove transitive dependencies).",
  },
  "f4-2.2.5-q02": {
    prompt: "Arrange the evolution of the relational schema for the `BUKU PINJAMAN` example in the textbook from `1NF` until it reaches `3NF`.",
    steps: { s1: "The BUKU_PINJAMAN schema with all its values atomic: BUKU_PINJAMAN(KodBuku <KP>, NamaBuku, Pengarang, IDMurid <KP>, NamaMurid, NoTelefonBimbit, TarikhPinjam, TarikhHantar)", s2: "Separate the partial dependencies on IDMurid into MURID(IDMurid <KP>, NamaMurid, NoTelefonBimbit)", s3: "Separate the partial dependencies on KodBuku into BUKU(KodBuku <KP>, NamaBuku, Pengarang)", s4: "According to the textbook example, NamaMurid is considered to depend on the non-key attribute NoTelefonBimbit, so MURID is split into MURID(IDMurid <KP>, NoTelefonBimbit <KA>) and TELEFON(NoTelefonBimbit <KP>, NamaMurid)" },
    explanation: "From the `1NF` schema `BUKU_PINJAMAN`, two partial dependencies are separated to reach `2NF`: the student attributes into `MURID` and the book attributes into `BUKU`. These two separations can be done in either order, and the remainder becomes `PINJAMAN(KodBuku <KP> <KA>, IDMurid <KP> <KA>, TarikhPinjam, TarikhHantar)`. Finally, according to the textbook example, the dependency of `NamaMurid` on `NoTelefonBimbit` is separated into the table `TELEFON` (`3NF`).",
  },
  "f4-2.2.5-q03": {
    prompt: "Given the unnormalised table `PEPERIKSAAN` (Activity 39 of the textbook) with the combined columns `Kertas(KodUjian, Subjek)` and `Murid(IDMurid, NamaMurid, Tingkatan)` as well as `TarikhUjian`, `Markah` and `Gred`. Arrange the steps for normalising it to `3NF`.",
    steps: { s1: "Separate all combined columns so that they are atomic to form the 1NF schema PEPERIKSAAN(KodUjian <KP>, Subjek, IDMurid <KP>, NamaMurid, Tingkatan, TarikhUjian, Markah, Gred)", s2: "Identify the partial dependencies: Subjek and TarikhUjian depend on KodUjian only, whereas NamaMurid and Tingkatan depend on IDMurid only", s3: "Form the 2NF schemas: UJIAN(KodUjian <KP>, Subjek, TarikhUjian), MURID(IDMurid <KP>, NamaMurid, Tingkatan) and MARKAH_UJIAN(KodUjian <KP> <KA>, IDMurid <KP> <KA>, Markah, Gred)", s4: "Remove the transitive dependency Markah → Gred to form 3NF with the table GRED_MARKAH(Markah <KP>, Gred) and Markah <KA> in MARKAH_UJIAN" },
    explanation: "The combined columns `Kertas` and `Murid` are made atomic (`1NF`), the partial dependencies on `KodUjian` and `IDMurid` are split (`2NF`), and the transitive dependency of `Gred` on `Markah` is separated (`3NF`).",
  },
  "f4-2.2.5-q04": {
    prompt: "Arrange the correct procedure for converting a `2NF` `VENDOR_PRODUK` schema, that is `PRODUK(KodProduk <KP>, NamaProduk, HargaSeunit, KodVendor, NamaVendor, TelefonVendor)`, to `3NF`.",
    steps: { s1: "Check the 2NF schema PRODUK and detect that NamaVendor and TelefonVendor depend on the non-key attribute KodVendor", s2: "Create a new relational schema VENDOR(KodVendor <KP>, NamaVendor, TelefonVendor) to store the vendor attributes", s4: "Update the original schema to PRODUK(KodProduk <KP>, NamaProduk, HargaSeunit, KodVendor <KA>) as the link to VENDOR", s5: "Confirm that PRODUK and VENDOR no longer have transitive dependencies" },
    explanation: "To remove the transitive dependency (`KodProduk → KodVendor → NamaVendor, TelefonVendor`), the transitive attributes are first separated into the `VENDOR` table with `KodVendor <KP>`, so that `KodVendor <KA>` in `PRODUK` can refer to that primary key. Finally, both schemas are checked to make sure that there are no more transitive dependencies.",
  },
  "f4-2.2.5-q05": {
    prompt: "For the computer shop table `REKOD_PELANGGAN` (Formative Exercise 2.2 Question 10), arrange the normalisation steps until four `3NF` tables are produced.",
    steps: { s1: "Form the 1NF schema: REKOD_PELANGGAN(IDPelanggan <KP>, TarikhHantar <KP>, KodServis <KP>, NamaPelanggan, Alamat, TarikhAmbil, JenisServis, KodHarga, HargaServis)", s2: "Separate the customer partial dependencies into PELANGGAN(IDPelanggan <KP>, NamaPelanggan, Alamat)", s3: "Separate the service partial dependencies into SERVIS(KodServis <KP>, JenisServis, KodHarga, HargaServis) and keep TRANSAKSI_SERVIS(IDPelanggan <KP> <KA>, TarikhHantar <KP>, KodServis <KP> <KA>, TarikhAmbil) to reach 2NF", s4: "Split the transitive dependency KodHarga → HargaServis in SERVIS into HARGA(KodHarga <KP>, HargaServis) and SERVIS(KodServis <KP>, JenisServis, KodHarga <KA>) to reach 3NF" },
    explanation: "Normalising `REKOD_PELANGGAN` produces four `3NF` tables: `PELANGGAN`, `TRANSAKSI_SERVIS`, `SERVIS` and `HARGA`, which are free of partial and transitive dependencies.",
  },
  "f4-2.2.5-q06": {
    prompt: "What is the accurate definition of **normalisation** in relational database design?",
    options: { a: "A method of analysing the keys and functional dependencies of tables to reduce data duplication", b: "A method of combining several small tables into one very wide single table", c: "A process of deliberately producing data duplication in 2NF tables to speed up searches", d: "A process of deleting all primary keys and foreign keys from the relational schema" },
    explanation: "Normalisation analyses tables based on key attributes and functional dependencies to split unnormalised tables into relational tables that reduce data redundancy/duplication.",
  },
  "f4-2.2.5-q07": {
    prompt: "Why is the original table `BUKU PINJAMAN` in Figure 2.38 of the textbook categorised as being in unnormalised form (`0NF`)?",
    options: { a: "The `Buku` column is not atomic because it combines `KodBuku`, `NamaBuku` and `Pengarang`", b: "All its columns are already atomic and all partial and transitive dependencies have been removed", c: "The table contains only one record row without any student data", d: "The table uses the object-oriented model and not a row-column table" },
    explanation: "A `0NF` table has columns that are not atomic (a combination of several attributes under one column heading or several values in one cell) in addition to a high amount of repeated data.",
  },
  "f4-2.2.5-q08": {
    prompt: "After converting the schema to `2NF`, we obtain the table `BUKU(KodBuku <KP>, NamaBuku, Pengarang)`. Why does this `BUKU` table also already meet the `3NF` criteria without needing to be split further?",
    options: { a: "Because `NamaBuku` and `Pengarang` depend directly on `KodBuku <KP>` only", b: "Because any table that has exactly three attributes is forbidden from undergoing 3NF normalisation", c: "Because `Pengarang` is a foreign key that refers to the `PINJAMAN` table", d: "Because the `BUKU` table still has a hidden partial functional dependency" },
    explanation: "Normalisation to `3NF` aims to remove transitive functional dependencies. Because `BUKU(KodBuku <KP>, NamaBuku, Pengarang)` has neither partial nor transitive dependencies, the schema already meets the `3NF` conditions.",
  },
  "f4-2.2.5-q09": {
    prompt: "What are the complete criteria for a database schema that has reached third normal form (`3NF`)?",
    options: { a: "Atomic columns, every table has a primary key, and there are no partial or transitive dependencies", b: "All columns are atomic but partial and transitive functional dependencies are still kept", c: "There are no partial functional dependencies, but transitive functional dependencies still exist between ordinary attributes", d: "None of the tables have any foreign keys to link records any more" },
    explanation: "At the `3NF` stage, all the criteria of `1NF` (atomic + `<KP>`) and `2NF` (no partial dependencies) are met, and all transitive functional dependencies have been completely removed.",
  },
  "f4-2.2.5-q10": {
    prompt: "What is an example of a normal form that is higher than `3NF`, as stated in the textbook?",
    options: { a: "Boyce-Codd Normal Form (BCNF)", b: "Unnormalised Normal Form (0NF)", c: "Chen-Ellison Normal Form (CENF)", d: "First Hierarchical Normal Form (1HF)" },
    explanation: "The *Tahukah Anda* (Did You Know) section on page 235 states that there are normal forms higher than `3NF`, for example Boyce-Codd Normal Form (`BCNF`).",
  },
  "f4-2.2.5-q11": {
    prompt: "Study the wide sales table below. What problem can be seen clearly in this table?",
    options: { a: "The same customer name and phone number are repeated in many rows", b: "Each row has a different number of attribute columns", c: "The table has too few columns to store the daily sales data", d: "Item names cannot be stored together with customer names in a database" },
    explanation: "A wide table tends to repeat the same attribute values in many rows. The problem is solved by splitting it into smaller tables through normalisation.",
  },
  "f4-2.2.5-q12": {
    prompt: "A `0NF` table can still work. Why is it not suitable for use in a database system?",
    options: { a: "The table can store only one row of data in each database", b: "The table has been split into too many small tables that are hard to link", c: "Much redundant data is stored and data integrity can be harmed during updating", d: "The table has no attribute that users can fill in" },
    explanation: "A `0NF` table stores much redundant data. If there is carelessness while updating all those copies, data integrity is harmed.",
  },
  "f4-2.2.5-q13": {
    prompt: "The `2NF` schemas below have no dependency between ordinary attributes:\n\n`BARANG(KodBarang<KP>, NamaBarang, Harga)`\n`JUALAN(NoResit<KP>, KodBarang<KP><KA>, Kuantiti)`\n\nMust normalisation continue to `3NF`?",
    options: { a: "Yes, because every database must have at least four tables", b: "No, because 2NF is enough when there is no transitive dependency", c: "Yes, because 2NF tables still have partial dependency", d: "No, because 3NF is only used to make columns atomic" },
    explanation: "Normalisation up to `2NF` is usually enough. `3NF` is needed only when there is a transitive functional dependency, that is between ordinary attributes.",
  },
  "f4-2.2.5-q14": {
    prompt: "What is meant by normal forms such as `1NF`, `2NF` and `3NF`?",
    options: { a: "Stages of converting an unnormalised schema into schemas that meet certain criteria", b: "Types of cardinality written on the lines joining entities and relationships in an ERD", c: "Types of keys used to link one table to another", d: "The number of data copies allowed in each database table" },
    explanation: "Normal forms are the stages of converting an unnormalised relational schema into relational schemas that meet the normal form criteria, for example atomic columns for `1NF`.",
  },
  "f4-2.2.5-q15": {
    prompt: "The table `KELAS_TUISYEN` (tuition class) stores `IDMurid`, `NamaMurid`, `TarikhDaftar`, `KodGuru`, `NamaGuru` and one column `Subjek` that joins the code and the name of the subject. Each subject is taught by one teacher. Arrange the steps to normalise it until there is no transitive dependency.",
    steps: { s1: "Split the column `Subjek` into the columns `KodSubjek` and `NamaSubjek` so that they are atomic", s2: "Set the combination of `IDMurid` and `KodSubjek` as the primary key of the atomic table", s3: "Move the attributes that depend on only one key into the tables `MURID` and `SUBJEK`", s4: "In the table `SUBJEK`, notice that `NamaGuru` depends on the ordinary attribute `KodGuru`", s5: "Move `NamaGuru` into the table `GURU` and make `KodGuru` a foreign key in `SUBJEK`" },
    explanation: "The columns are made atomic and given a primary key (1NF), then partial dependencies are separated (2NF), and finally transitive dependencies are separated (3NF).",
  },
  "f4-2.2.5-q16": {
    prompt: "While converting `1NF` to `2NF`, a student writes the schema below. What is the purpose of the brackets around `(IDPekerja<KP>, NamaPekerja, Jawatan)`?",
    options: { a: "To mark all the foreign keys of the table", b: "To mark attributes that must be deleted for good", c: "To mark attributes that have no value yet", d: "To mark a repeating group of data" },
    explanation: "The brackets mark a repeating group of data. The group is then separated as a new schema, for example `PEKERJA(IDPekerja<KP>, NamaPekerja, Jawatan)`.",
  },
  "f4-2.2.5-q17": {
    prompt: "In the schema `BAS(NoBas<KP>, TempatDuduk, KodLaluan, NamaLaluan)` (bus), `NamaLaluan` (route name) depends on `KodLaluan` (route code). Which `3NF` schema is correct?",
    explanation: "The attributes `KodLaluan` and `NamaLaluan` are separated into the schema `LALUAN` (route). `KodLaluan` stays in `BAS` as a foreign key so that the two tables are still linked.",
  },
  "f4-2.3-b01": {
    prompt: "A library has the tables `PEMINJAM(idPeminjam <KP>, namaPeminjam)` and `PINJAMAN(noPinjaman <KP>, idPeminjam <KA>, tarikhPinjam, tarikhPulang)` with `Enforce Referential Integrity` enabled. What happens if a clerk tries to enter a `PINJAMAN` record with `idPeminjam = \"999999\"`, which does not yet exist in the `PEMINJAM` table?",
    options: { a: "Microsoft Access refuses to save the record because it breaks referential integrity with the parent table PEMINJAM", b: "Microsoft Access automatically creates a new blank borrower record numbered 999999 in the PEMINJAM table", c: "The record is saved as usual because the foreign key has no connection with the data in the parent table", d: "The attribute idPeminjam in the PINJAMAN table automatically changes to AutoNumber" },
    explanation: "Enforce Referential Integrity requires every foreign key value in the child table (PINJAMAN) to match an existing primary key value in the parent table (PEMINJAM).",
  },
  "f4-2.3-b02": {
    prompt: "Choose ALL the statements that are TRUE about the `Borang (Form)` and `Laporan (Report)` objects in Microsoft Access.",
    options: { a: "A form allows users to add new records to a table through the New (blank) record button", b: "A report can be generated directly based on the filtered result of a Query object", c: "The presentation design of forms and reports can be modified in Layout View or Design View", d: "A form stores data separately without updating the contents of the original table", e: "A report is specially designed for users to type in new daily transaction records" },
    explanation: "A form handles the input/navigation of table records, a report presents table/query results for printing and decisions, and both can be edited in Layout View or Design View.",
  },
  "f4-2.3-b03": {
    prompt: "In the macro `pinjamBaru`, the `GoToControl` action is added to move the cursor directly to the text box named `idPeminjam`. Type the argument value that needs to be filled in (including the square brackets that are compulsory according to the textbook):",
    explanation: "According to Example 9 in the textbook, the control name argument for the GoToControl action must be written inside square brackets, that is [idPeminjam].",
  },
  "f4-2.3-b04": {
    prompt: "Examine the `PINJAMAN` table and the `Query Design` grid below. Assume that the computer system's current date `Date()` is `12-Okt-2016`. How many records are displayed when the `query` is run?",
    explanation: "Both conditions are in the same Criteria row (AND logic): idPeminjam = \"125007\" AND tarikhPulang < 12-Okt-2016. Only record 1 and record 2 meet both conditions.",
  },
  "f4-2.3-b05": {
    prompt: "A librarian wants to build a single-table `query` to display books that have the subject `\"Komputer\"` AND at the same time are written by an author whose name starts with the letter `\"M\"`. However, the search result also displays a Sains subject book written by Maruyama. Tap the row of the `Query Design` grid settings that contains the logic error.",
    explanation: "Placing Like \"M*\" in the Or row (the 6th line) creates an OR condition; the condition must be placed in the same Criteria row as \"Komputer\" to form an AND condition.",
  },
  "f4-2.3-b06": {
    prompt: "The macro `pinjamBaru` below is supposed to open `BorangPinjaman` as a new blank form for entering records, but the user finds that the form displays old records and all fields are locked from any input. Tap the macro setting line that is wrong.",
    lines: { "3": "Filter Name: (empty)" },
    explanation: "Data Mode is set to Read-Only, which prevents data entry; it should be set to Add so that BorangPinjaman opens as a new blank form.",
  },
  "f4-2.3-b07": {
    prompt: "Match each Microsoft Access tool or object with the most accurate development task.",
    pairs: { p1: { right: "Sets the attribute names, data types, Field Size, Validation Rule and Primary Key" }, p2: { right: "Searches for and filters information across one or more tables using Criteria" }, p3: { right: "Builds the main interface menu that combines forms, reports and the exit system command" }, p4: { right: "Automatically generates technical structure documentation reports for all database objects" } },
    explanation: "Each Access component has a specific role, from building table structures, filtering with queries and bringing everything together in the Switchboard menu to generating documentation.",
  },
  "f4-2.3-b08": {
    prompt: "Classify each of the following work situations under the most suitable Microsoft Access object to use.",
    buckets: { borang: "Form", query: "Query", laporan: "Report" },
    cards: { c1: "A clerk registers the details of a new library member using a single-record input screen", c2: "A user chooses a borrower ID from a combo box and presses a command button", c3: "Filtering combined records from the BUKU and PINJAMAN tables that meet the condition tarikhPulang <Date()", c4: "Extracting a list of only the books with the subject \"Sains\" Or \"Matematik\" from thousands of records", c5: "Preparing an official printed document listing late borrowers to be presented in a meeting", c6: "Checking the layout of the annual results summary sheet in Print Preview mode" },
    explanation: "A form is used for user input and interaction, a Query filters and combines data according to conditions, whereas a Report formats the results for presentation and printing.",
  },
  "f4-2.3-b09": {
    prompt: "Arrange the flow for building the feature for checking a specific borrower's report (Example 10 in the textbook) from the start until testing.",
    steps: { s1: "Build BorangSemakPeminjam in Form Design with the combo box Combo1 (reads idPeminjam) and a Command button", s2: "Build QueryPeminjamSpesifik with the parameter criterion [Forms]![BorangSemakPeminjam]![Combo1] in the idPeminjam field", s3: "Generate LaporanPeminjamSpesifik based on the result of QueryPeminjamSpesifik", s4: "Use Build Event -> Macro Builder on the Command button to call the OpenReport action for LaporanPeminjamSpesifik", s5: "Change the form to Form View, choose one borrower ID in the combo box and click the button to test the report" },
    explanation: "Integrating the form's combo box, the parameter query, the report and the button macro allows users to generate a specific report automatically with one click.",
  },
  "f4-2.3-b10": {
    prompt: "A new database administrator wants to add the attribute `emelPeminjam` to the existing system and first needs to check the naming conventions, data types and character sizes of all existing attributes. Which part of the documentation is the most accurate to refer to?",
    options: { a: "Data dictionary", b: "Data flow diagram", c: "The Display Form setting in Current Database", d: "The end user's manual for using the Switchboard buttons" },
    explanation: "The data dictionary records a catalogue of all attributes together with their data types, formats/sizes and detailed descriptions, which serves as the administrator's standard reference when updating table structures.",
  },
  "f4-2.3-b11": {
    prompt: "Choose ALL the steps or considerations that are CORRECT when producing a `Switchboard` interface system in Microsoft Access.",
    options: { a: "Making sure that users can access the appropriate forms to view, add or update records", b: "Providing menu items that help users launch the reports they need", c: "Providing a menu item to allow users to exit the system after finishing their tasks", d: "Setting Switchboard in Display Form under Current Database so that it opens automatically", e: "Deleting all the original tables after the Switchboard is ready because the Switchboard stores all the data records", f: "Opening the Switchboard Manager through the Create tab because the Switchboard is a type of new form", g: "Leaving the Display Form setting empty because the Switchboard still opens by itself every time the database is opened" },
    explanation: "The Switchboard is a user-friendly interface that brings together forms, reports and the exit system function and can be set to open automatically through Current Database -> Display Form. The Switchboard Manager is opened through the Database Tools tab, and the Switchboard does not open by itself without the Display Form setting.",
  },
  "f4-2.3-b12": {
    prompt: "The school co-operative wants to build a sales database in Microsoft Access. Arrange the development activities in the order given in the textbook.",
    steps: { s1: "Create an empty database named `Koperasi`", s2: "Build the tables `AHLI` and `JUALAN`", s3: "Fill both tables with records", s4: "Create the relationship between `AHLI` and `JUALAN`", s5: "Build and fill in the sales form", s6: "Build a query to find this month's sales", s7: "Build a sales report for the meeting" },
    explanation: "The order is database, tables, filling the tables, relationships, forms, search (query) and finally the report. The report comes last because it needs the query result.",
  },
  "f4-2.3-b13": {
    prompt: "The icons `Table`, `Form`, `Query Design`, `Report` and `Macro` are under the same tab in Microsoft Access. Type the name of the tab.",
    accept: ["create", "create tab"],
    explanation: "All new objects in Access, that is tables, forms, queries, reports and macros, are made through the `Create` tab.",
  },
  "f4-2.3-b14": {
    prompt: "Match each user need with the right macro action (`Action`).",
    pairs: { p1: { left: "The greeting `Selamat Datang` appears in a small box" }, p2: { left: "An empty loan form opens for a new record" }, p3: { left: "The cursor moves to the text box `idPeminjam`" }, p4: { left: "The loan details report is shown" } },
    explanation: "`MsgBox` shows a message box, `OpenForm` opens a form, `GoToControl` moves the cursor to a control on the form, and `OpenReport` opens a report.",
  },
  "f4-2.3-b15": {
    prompt: "A student writes notes about `Macro Builder`. Tap the line that is **WRONG**.",
    lines: { "0": "Action column: choose an action such as MsgBox or OpenForm.", "1": "Arguments column: fill in arguments if the action needs them.", "2": "Run command: tests the macro that has been built.", "3": "Comment column: write the search condition for choosing records.", "4": "Macro Builder: has an empty table for placing macros." },
    explanation: "The `Comment` column is used to write reference notes for the database developer. Search conditions are written in the `Criteria` row of a query, not in a macro.",
  },
  "f4-2.3-b16": {
    prompt: "Besides storing records, a DBMS can do several other tasks. Choose ALL the DBMS tasks mentioned in the textbook.",
    options: { a: "Processing complex data", b: "Storing graphic images, video and audio", c: "Repairing damaged computer hardware parts", d: "Building websites", e: "Replacing the user's mouse and keyboard" },
    explanation: "A DBMS can process complex data, store images, video and audio, and build websites. A DBMS is software, so it cannot repair or replace hardware.",
  },
  "f4-2.3-b17": {
    prompt: "The query below joins the tables `AHLI` (member) and `YURAN` (fee) through `idAhli`, with one criterion. Type the `nama` of the member who is shown **twice** in the query result.",
    explanation: "The `YURAN` records with the status `Belum` (not yet) are A2 (Jan), A1 (Feb) and A2 (Mac). The `idAhli` A2 is Mei Ling, so her name appears twice.",
  },
  "f4-2.3-b18": {
    prompt: "Sort each need into the most suitable Microsoft Access tool.",
    buckets: { makro: "Macro" },
    cards: { c1: "Find only members who live in Ipoh", c2: "Show loans that are past the return date", c3: "Run a series of commands when a button is pressed", c4: "Move the cursor automatically to another text box", c5: "Bring all forms and reports together in one interface", c6: "Provide a menu that has an item for exiting the application" },
    explanation: "A query searches by criteria, a macro runs a series of commands automatically, and a Switchboard is the interface that combines Access components.",
  },
  "f4-2.3.1-q01": {
    prompt: "Match each Microsoft Access data type with its most accurate feature or use.",
    pairs: { p1: { right: "Text or a combination of text and numbers up to 255 characters, such as a name or telephone number" }, p2: { right: "Numeric values that can be processed using arithmetic calculation operations" }, p3: { right: "Data specifically for storing date and time values such as tarikhPinjam" }, p4: { right: "A unique sequential number generated automatically by Access for each new record" }, p5: { right: "Financial or currency values with fixed decimal point precision" } },
    explanation: "Choosing the right data type in Design View saves storage space and makes sure that operations such as calculations or sorting dates work correctly.",
  },
  "f4-2.3.1-q02": {
    prompt: "Match the interface components for building Microsoft Access tables with their functions.",
    pairs: { p1: { right: "A mode for defining the attribute names, data types, descriptions and primary key of a table" }, p2: { right: "A spreadsheet mode with rows and columns for viewing and entering data records directly into the table" }, p3: { right: "Sets the maximum character length limit or value size for an attribute" }, p4: { left: "The Primary Key icon", right: "Marks the selected attribute as the unique identifier for each record in the table" } },
    explanation: "The table schema structure is built in Design View first before data records are entered in Datasheet View or through a form.",
  },
  "f4-2.3.1-q03": {
    prompt: "Based on the School Book Loan System, match each attribute with the most suitable Microsoft Access data type.",
    pairs: { p1: { left: "telefonPeminjam (example: 012-2222222)" }, p2: { left: "tarikhPulang (example: 10-Oct-2016)" }, p3: { left: "statusPulang (Yes or No)" }, p4: { left: "jumlahDendaLewat (example: RM 2.50)" }, p5: { left: "sinopsisPenuhBuku (a review of more than 1,000 characters)" } },
    explanation: "A telephone number contains a leading zero and hyphens and is not used in arithmetic, so it is stored as Short Text, whereas long text of more than 255 characters uses Long Text (Memo).",
  },
  "f4-2.3.1-q04": {
    prompt: "Match each element in the Microsoft Access Relationships window with its role when linking the BUKU, PEMINJAM and PINJAMAN tables.",
    pairs: { p1: { left: "idPeminjam in the PEMINJAM table", right: "The primary key that uniquely identifies each borrower" }, p2: { left: "idPeminjam in the PINJAMAN table", right: "A foreign key that refers to the primary key in the PEMINJAM table" }, p3: { right: "Makes sure that loan records cannot refer to a borrower ID that does not exist in the parent table" }, p4: { left: "The cardinality symbols 1 and ∞ on the relationship line", right: "Show a one-to-many (1:M) relationship between the parent table and the child table" } },
    explanation: "Dragging the primary key attribute to the foreign key and ticking the Enforce Referential Integrity box will display the cardinality symbols and preserve referential integrity.",
  },
  "f4-2.3.1-q05": {
    prompt: "Match each of the following relational schema notations with the correct translation for building tables in Microsoft Access.",
    pairs: { p1: { right: "A table named BUKU with noPanggilanBuku set as the Primary Key" }, p2: { right: "A table named PEMINJAM with three attributes and idPeminjam as the primary key" }, p3: { left: "idPeminjam <KA> in the PINJAMAN table", right: "An attribute with the same data type as the primary key of PEMINJAM so that it can be linked in Relationships" }, p4: { left: "Blank Database -> Name the file -> Click Create", right: "The starting steps for creating a new database file before the table Table1 is saved" } },
    explanation: "Each relational schema is translated into one table; the primary key (<KP>) is marked with the Primary Key icon, whereas the data type of the foreign key (<KA>) must match the primary key it refers to.",
  },
  "f4-2.3.1-q06": {
    prompt: "When a new table `Table1` is created in Microsoft Access, it opens in `Datasheet View` mode. Which mode needs to be chosen to name the attributes and set the data types?",
    explanation: "In Design View mode, the database developer can set the attribute names (Field Name), data types (Data Type), descriptions and primary key for the table.",
  },
  "f4-2.3.1-q07": {
    prompt: "Why is the attribute `telefonPeminjam` (for example `016-6666666`) in the `PEMINJAM` table better given the data type `Short Text` (`Text`) than `Number`?",
    options: { a: "Because it has a leading zero and hyphens and is not involved in arithmetic calculations", b: "Because the Number data type cannot be stored in a Microsoft Access table", c: "Because telephone numbers exceed the 255-character limit for the Number data type", d: "So that the telephone number can be multiplied and divided automatically in a Query" },
    explanation: "If the Number data type is used, the first zero in '016' will be dropped and the hyphen character '-' is not allowed; Short Text keeps the exact format of the telephone number.",
  },
  "f4-2.3.1-q08": {
    prompt: "What is the main difference between the data types `Text` (`Short Text`) and `Memo` (`Long Text`) in Microsoft Access, as described in the textbook?",
    options: { a: "Text is limited to 255 characters, whereas Memo can hold up to 65,535 characters", b: "Memo is limited to 255 characters and is suitable as an indexed primary key, whereas Text stores long text", c: "Text only stores numeric values whereas Memo only stores dates", d: "Memo generates a unique number automatically when a new record is added" },
    explanation: "The Text data type has a maximum size of 255 characters (or according to the Field Size) and can be sorted or indexed, whereas Memo is used for long text of up to 65,535 characters.",
  },
  "f4-2.3.1-q09": {
    prompt: "When building the relationship between the `PEMINJAM` and `PINJAMAN` tables in the `Relationships` window, what is the effect of ticking the `Enforce Referential Integrity` box?",
    options: { a: "It blocks PINJAMAN records that refer to an idPeminjam that does not exist in the PEMINJAM table", b: "It makes the attribute idPeminjam in the PINJAMAN table have to be unique and never be repeated at all", c: "It combines the PEMINJAM and PINJAMAN tables into one unnormalised table (0NF)", d: "It automatically generates forms and printed reports for both tables" },
    explanation: "Enforce Referential Integrity displays the cardinality symbols (1 to ∞) and guarantees that no orphan records can be entered into the child table PINJAMAN.",
  },
  "f4-2.3.1-q10": {
    prompt: "In the `PESERTA` table, the attribute `nokp` is set as `Short Text`. In which part does the developer need to limit the maximum input length to only `14` characters?",
    options: { a: "The Field Size property on the General tab in Design View", b: "The nokp column width dragged on the first record row in Datasheet View", c: "The Switchboard Manager window under the Database Tools tab", d: "The AutoNumber column in the foreign key row" },
    explanation: "The maximum number of characters for a text type attribute is controlled through the Field Size property under the General tab in Design View mode (for example 14 characters for the format XXXXXX-XX-XXXX).",
  },
  "f4-2.3.1-q11": {
    prompt: "A database is compared to a filing cabinet that stores and arranges records. What is the definition of a database?",
    options: { a: "A software package for developing and maintaining databases", b: "One row in a table that stores the information of one user", c: "An integrated collection of data records, files or database objects", d: "A series of commands run automatically when a button is pressed" },
    explanation: "A database is an integrated collection of data records, files or database objects. The software package is a DBMS, one row is a record, and a series of commands is a macro.",
  },
  "f4-2.3.1-q12": {
    prompt: "A school already has student data but needs a DBMS. What use is a DBMS to the school?",
    options: { a: "To turn paper records into digital files without typing", b: "To develop, use and maintain the database", c: "To connect all the school's computers to the same printer", d: "To protect the school's computer room from power cuts" },
    explanation: "A DBMS is a software package with computer programs for developing, using and maintaining databases.",
  },
  "f4-2.3.1-q13": {
    prompt: "Which list contains examples of DBMS only?",
    explanation: "Examples of DBMS are Microsoft Access, Microsoft SQL, MySQL and Oracle SQL. Microsoft Word is a word processor, while Windows and Linux are operating systems.",
  },
  "f4-2.3.1-q14": {
    prompt: "Why is Microsoft Access suitable for students who are just learning database concepts?",
    options: { a: "Access can store data without building any table", b: "Access is the only DBMS software that can be used", c: "Access finds the entities and normalises the data by itself", d: "Access uses a graphical user interface (GUI)" },
    explanation: "The advantage of Microsoft Access is its graphical user interface (GUI). Students can choose icons and menus to build a database.",
  },
  "f4-2.3.1-q15": {
    prompt: "The diagram below shows the first activities in developing a relational database, in order. Which activity should replace the `?` in the diagram?",
    options: { a: "Creating relationships between the tables", b: "Building a report from a query", c: "Building a search with criteria", d: "Editing records through a form" },
    explanation: "After the tables are built and filled, the relationships between them are created. Only then are forms built, records edited, and finally searches and reports built.",
  },
  "f4-2.3.1-q16": {
    prompt: "Match each part of a relational table with its description.",
    pairs: { p1: { left: "Relational table", right: "The logical structure of data as a combination of attributes" }, p2: { left: "One row", right: "One record, for example all the details of the book `IPB124044`" }, p3: { left: "One attribute (field)", right: "One kind of information for all records, for example `namaBuku`" }, p4: { left: "Primary key", right: "A unique value that identifies each record" } },
    explanation: "A relational table combines several attributes to identify each record uniquely. Each row is one record and its information is arranged by attributes (fields).",
  },
  "f4-2.3.1-q17": {
    prompt: "The database `Koperasi` already has the table `AHLI` (member). How is the second table, `BARANG` (goods), added?",
    options: { a: "Click the `Create` tab, then the `Form` icon", b: "Click the `Create` tab, then the `Table` icon", c: "Click the `Home` tab, then the `View` icon", d: "Click the `Format` tab, then the `Table` icon" },
    explanation: "A new table is added with the `Create` tab and the `Table` icon. The `Form` icon makes a form, while the `Format` tab only changes how a form looks.",
  },
  "f4-2.3.1-q18": {
    prompt: "In the `Relationships` window, the table `BUKU` (book) has the primary key `noPanggilanBuku` and the table `PINJAMAN` (loan) has the foreign key `noPanggilanBuku`. How are the two tables linked?",
    options: { a: "Copy all the records of `BUKU` into the existing table `PINJAMAN`", b: "Rename the table `BUKU` so that it has the same name as `PINJAMAN`", c: "Delete `noPanggilanBuku` from the table `PINJAMAN`", d: "Drag `noPanggilanBuku` from one table to the other table" },
    explanation: "The foreign key attribute is linked to the primary key by dragging it from table to table. A relationship line then appears between the two attributes.",
  },
  "f4-2.3.1-q19": {
    prompt: "Microsoft Access has automatically chosen the first attribute, `ID`, as the primary key. The developer wants `noAhli` to be the primary key. What must be done in `Design View`?",
    options: { a: "Click the `ID` row, then type `noAhli` in the data type column", b: "Fill in all the records first, then click the `Save` icon twice", c: "Click the `noAhli` row, then click the `Primary Key` icon", d: "Leave it, because the automatic choice cannot be changed" },
    explanation: "Access usually chooses the first attribute as the primary key. The developer can change this by clicking the attribute on another row and then the primary key icon.",
  },
  "f4-2.3.1-q20": {
    prompt: "An online shop builds the table `PRODUK` (product). Match each attribute with the most suitable Access data type.",
    pairs: { p1: { left: "`namaProduk` (product name), for example `Beg galas A4`" }, p2: { left: "`ulasan` (review), several paragraphs of more than 255 characters" }, p3: { left: "`hargaSeunit` (unit price), to be multiplied by the quantity" }, p4: { left: "`tarikhLuput` (expiry date), for example 31-Dis-2017" } },
    explanation: "`Text` stores up to 255 characters, `Memo` is for long text, `Number` can be processed with arithmetic operations, and `Date/Time` is for dates and times.",
  },
  "f4-2.3.2-q01": {
    prompt: "Arrange the steps for automatically generating and editing `BorangPinjaman` from the `Pinjaman` table in Microsoft Access.",
    steps: { s1: "Select the Pinjaman table in the All Tables navigation pane on the left", s2: "Click the Create tab on the menu bar and click the Form icon to generate an automatic form", s3: "Modify the font, text size, background colour and logo through the Format tab in Layout View", s4: "Right-click the form tab, choose Save and name the form BorangPinjaman" },
    explanation: "The source table is selected first before pressing Create -> Form. After the form is generated, editing on the Format tab and saving it as BorangPinjaman can be done in either order, so both arrangements are accepted.",
  },
  "f4-2.3.2-q02": {
    prompt: "Arrange the steps for producing a new form by selecting only certain attributes using the `Form Wizard`.",
    steps: { s1: "Click the Create tab and choose the Form Wizard icon", s2: "Choose the source table from the Tables/Queries list and move the desired attributes to Selected Fields", s3: "Choose the form layout such as Columnar or Tabular and click Next", s4: "Enter a suitable form title and click Finish to open the form" },
    explanation: "The Form Wizard guides the developer step by step to choose the table/query, determine the fields to be displayed, choose the layout and name the form.",
  },
  "f4-2.3.2-q03": {
    prompt: "Arrange the procedure for reopening `BorangPinjaman`, which has been closed, to browse the records of the `Pinjaman` table.",
    steps: { s1: "Find the BorangPinjaman object in the All Tables navigation pane on the left", s2: "Right-click the BorangPinjaman icon and choose Open from the drop-down menu", s3: "Check the display of the first record's data in Form View mode", s4: "Press the Next record or Previous record button on the bottom navigation bar to browse other records" },
    explanation: "Opening a form through right-click -> Open launches it in Form View, which allows the user to go through each record using the navigation buttons.",
  },
  "f4-2.3.2-q04": {
    prompt: "Arrange the steps for creating a custom form in `Form Design` that has a combo box (`Combo Box`) to read the `idPeminjam` value from the `PEMINJAM` table.",
    steps: { s1: "Click the Create tab and choose the Form Design icon to open a blank form canvas", s2: "Click the Combo Box icon on the Controls ribbon and draw the combo box on the form", s3: "Choose the option to read values from a table or query in the Combo Box Wizard", s4: "Choose the PEMINJAM table and the attribute idPeminjam, then save the form" },
    explanation: "In Form Design, the Combo Box control allows users to choose existing attribute values directly from the related table without typing at random.",
  },
  "f4-2.3.2-q05": {
    prompt: "A form is open in `Form View` and cannot be edited. Arrange the correct steps to modify the title and logo of the form.",
    steps: { s1: "Right-click the form tab or icon and change the display mode to Layout View or Design View", s2: "Click the form header section to edit the title text and insert the organisation's logo", s3: "Save the form design changes using the Save command", s4: "Change the display mode back to Form View to test the user display" },
    explanation: "A form in Form View is only for viewing and entering data; design changes must be made in Layout View or Design View. After editing, the changes can be saved before or after switching back to Form View, so both arrangements are accepted.",
  },
  "f4-2.3.2-q06": {
    prompt: "Which of the following is NOT a purpose of using a form (`Form`) in a database system?",
    options: { a: "To store data separately so that the original table does not change when a new record is added", b: "To display data from each record in a layout that is easier for users to understand", c: "To collect data to be stored as new records through a user-friendly interface", d: "To validate the data entered through the control features on the form" },
    explanation: "A form does not store a separate copy of the data; all data collected and saved through a form is recorded directly in the related base table.",
  },
  "f4-2.3.2-q07": {
    prompt: "The type of Microsoft Access form that shows both a form view and a datasheet table at the same time on one screen is known as...",
    explanation: "Split Form divides the display into two parts, a single-record form and a table list, making it easy for users to select a table row while editing its details.",
  },
  "f4-2.3.2-q08": {
    prompt: "A teacher wants to build a form that shows several student records at once arranged in rows in the same form display. Which type of form is the most suitable?",
    explanation: "According to Table 2.12 in the textbook, the Multiple Items form type shows several table records at the same time in one form.",
  },
  "f4-2.3.2-q09": {
    prompt: "Why do database developers use `Layout View` after automatically generating a form from the `Buku` table?",
    options: { a: "To edit the fonts, colours and layout of the form while viewing the actual data", b: "To change the primary key of the Buku table to a foreign key", c: "Because new records can only be entered into the table through Design View", d: "To break the form's link with the Buku table so that the form data is stored separately" },
    explanation: "An automatic form usually looks simple; Layout View allows the developer to decorate it and adjust field sizes visually based on the actual data.",
  },
  "f4-2.3.2-q10": {
    prompt: "When is the `Form Design` option more suitable to use than one-click form generation (`Create` -> `Form`)?",
    options: { a: "When the form needs to be designed from scratch with your own choice of controls and attributes", b: "When the end user only wants to print an annual report list without any input", c: "When the developer wants to set Enforce Referential Integrity", d: "When the developer wants to change the data type of a table field from Number to Currency" },
    explanation: "Form Design allows a form to be specially designed by placing controls such as text boxes, combo boxes and command buttons according to the needs of the system.",
  },
  "f4-2.3.2-q11": {
    prompt: "The database `Kelab` (club) does not have the table `AHLI` (member) yet. Arrange the steps to prepare the table and its form automatically.",
    steps: { s1: "Click the `Create` tab and the `Table` icon to add a table", s2: "Enter the member attributes and save the table with the name `AHLI`", s3: "Select the table `AHLI` in the `All Tables` window", s4: "Click the `Create` tab and the `Form` icon to generate the form", s5: "Change the design of the generated form in `Layout View`" },
    explanation: "A form is generated from the attributes in a table. So the table must exist and be selected before the `Form` icon is clicked. The form design is changed after the form is produced.",
  },
  "f4-2.3.2-q12": {
    prompt: "A form shows record 4 of 10 records. Zara presses `Next record` three times, then presses `Previous record` once. Which record is shown now?",
    options: { a: "Record 7", b: "Record 5", c: "Record 8", d: "Record 6" },
    explanation: "`Next record` three times: 4 → 5 → 6 → 7. `Previous record` once: 7 → 6. So record 6 is shown.",
  },
  "f4-2.3.2-q13": {
    prompt: "Why does a database developer usually edit a form that was generated automatically?",
    options: { a: "Its records are lost when the form is closed", b: "Its attributes do not come from any table", c: "It looks plain and gives little information", d: "Its data can only be seen after it is printed" },
    explanation: "The attribute names and design of an automatically generated form are usually plain and give little information. The developer can change the font, background colour and logo to make it more attractive.",
  },
  "f4-2.3.2-q14": {
    prompt: "A clinic clerk often reads the wrong row when looking at the table `PESAKIT` (patient), which has 15 columns. How can a form help her?",
    options: { a: "A form shows the data of each record in a layout that is easier to understand", b: "A form keeps a second copy of each record so that the original table can be deleted", c: "A form reduces the number of patients the clinic has to register", d: "A form turns every table column into a primary key automatically" },
    explanation: "A form shows and collects data in a layout that is easier for users to understand. The data is still stored as records in the table.",
  },
  "f4-2.3.2-q15": {
    prompt: "Hafiz wants to change the background colour of `BorangBuku`, make the text bigger and add the school logo. Which tab must he choose?",
    explanation: "Under the `Format` tab, the font, text size, text alignment, background colour and logo can be changed to make the form look more attractive.",
  },
  "f4-2.3.2-q16": {
    prompt: "`BorangAhli` (member form) has been saved and closed. How is the form opened again to view data?",
    options: { a: "Select the table `AHLI`, click the `Create` tab and the `Form` icon again", b: "Right click its icon in the `All Tables` panel, choose `Open`", c: "Right click its icon in the `All Tables` panel, choose `Close`", d: "Choose the `Format` tab, then change the form's background colour and logo" },
    explanation: "A saved form appears in the `All Tables` panel. Right click its icon and choose `Open`. Clicking the `Form` icon again would generate a new form.",
  },
  "f4-2.3.2-q17": {
    prompt: "`BorangPeminjam` (borrower form) is already closed. Aisyah only wants to change its background colour. Arrange the right steps.",
    steps: { s1: "Right click the `BorangPeminjam` icon in the `All Tables` panel", s2: "Choose `Layout View` from the menu that appears", s3: "Choose a new background colour under the `Format` tab", s4: "Click `Save` to keep the changed design", s5: "Right click the form tab and choose `Close`" },
    explanation: "A form opened to view data cannot be edited, so the form is opened in `Layout View`. After the change, the design is saved before the form is closed.",
  },
  "f4-2.3.3-q01": {
    prompt: "Sort each button action on the bottom bar of a Microsoft Access form according to its function category.",
    buckets: { nav: "Navigation for Browsing Existing Records", urus: "Adding & Managing Records" },
    cards: { c1: "Pressing the Next record button to go to the next record", c2: "Pressing the Previous record button to return to the earlier record", c3: "Pressing the Last record button to jump to the last record of the table", c4: "Pressing the New (blank) record button to open a new blank form space", c5: "Typing the details of a new loan and then choosing Save on the form tab", c6: "Choosing Delete Record to remove the record currently being displayed" },
    explanation: "The First, Previous, Next and Last record buttons are used to navigate through existing records, whereas New (blank) record, Save and Delete change the contents of the table records.",
  },
  "f4-2.3.3-q02": {
    prompt: "Classify each of the following data validation conditions as `Validation Rule untuk Atribut` (Validation Rule for an Attribute) or `Validation Rule untuk Rekod` (Validation Rule for a Record).",
    buckets: { atribut: "Validation Rule for an Attribute", rekod: "Validation Rule for a Record" },
    cards: { c1: "Making sure that idPeminjam follows the exact format of 6 digits only", c2: "Limiting the value of the jantina (gender) field to \"Lelaki\" Or \"Wanita\" (male or female) only", c3: "Making sure that the value of the keputusan (result) field only accepts \"Lulus\", \"Gagal\" or \"Tidak Hadir\" (pass, fail or absent)", c4: "Making sure that tarikhPulang must be later than or the same as tarikhPinjam", c5: "Making sure that markahLulus does not exceed markahPenuh in the same table row", c6: "Comparing tarikhTamatKursus so that it is after tarikhMulaKursus in the same record" },
    explanation: "A Validation Rule for an attribute checks the input of one field on its own, whereas a Validation Rule for a record compares two or more attributes in the same table.",
  },
  "f4-2.3.3-q03": {
    prompt: "Sort the following activities according to the correct form display mode in Microsoft Access.",
    cards: { c1: "Entering a new borrower record after pressing New (blank) record", c2: "Editing the telephone number of an existing borrower who has changed lines", c3: "Going through records from the first row to the last row of the table", c4: "Adjusting the width of a text box and changing the background colour of the form", c5: "Adding a new command button control (Command Button) and combo box", c6: "Changing the school logo and font type in the form header title" },
    explanation: "Form View is used by users to interact with record data, whereas Layout View and Design View are used to change the structure and appearance of the form.",
  },
  "f4-2.3.3-q04": {
    prompt: "The attribute `nokp` uses the `Validation Rule`: `Like \"######-##-####\"` and `keputusan` uses `\"Lulus\" Or \"Gagal\"`. Sort the following user input according to the Boolean evaluation by Microsoft Access.",
    buckets: { true: "Evaluates to True (Accepted & Saved)", false: "Evaluates to False (Rejected & Prompted Again)" },
    cards: { c1: "nokp is filled in with \"850415-02-9234\"", c2: "keputusan is filled in with \"Lulus\"", c3: "nokp is filled in with \"081120-10-5432\"", c4: "nokp is filled in with \"850415029234\" without hyphens", c5: "keputusan is filled in with \"Cemerlang\"", c6: "nokp is filled in with \"AB0415-02-9234\", which contains letters" },
    explanation: "A Validation Rule expression is a Boolean expression; if the input evaluates to False, Access refuses to save the record and displays a message so that the user enters a valid value.",
  },
  "f4-2.3.3-q05": {
    prompt: "Match the following form display features to the correct type of Microsoft Access form.",
    cards: { c1: "Displays a single-record form at the same time as a Datasheet table on the same screen", c2: "Makes it easy for users to click a row in the table below to view the full details above", c3: "Shows many table records at once in a repeating form layout", c4: "Resembles a table list but keeps the font styling, colours and header of a form", c5: "Provides a blank grid for freely drawing combo boxes and command buttons", c6: "Allows the developer to choose specific records or controls from one or more tables" },
    explanation: "These three types of form give different flexibility: Split Form combines a form and a table, Multiple Items lists many records, whereas Form Design gives full design control.",
  },
  "f4-2.3.3-q06": {
    prompt: "A library assistant is viewing the first record in `BorangPinjaman` and wants to enter a new loan record. Which button on the bottom bar of the form needs to be clicked to open a blank form?",
    options: { d: "Change to Layout View" },
    explanation: "According to the steps for entering data through a form, pressing the New (blank) record button on the bottom navigation bar will display a blank space for typing a new record.",
  },
  "f4-2.3.3-q07": {
    prompt: "What happens when a user enters data through `BorangPeminjam` and saves the record?",
    options: { a: "The new record is directly added and saved into the PEMINJAM table", b: "The record is only stored in the form file and needs to be copied manually to the PEMINJAM table", c: "The PEMINJAM table will be deleted and replaced with a new table", d: "The data will only go into the table after a Report is generated" },
    explanation: "A form is linked directly to the contents of the table; any addition, editing or deletion of records in the form is updated directly in the original table.",
  },
  "f4-2.3.3-q08": {
    prompt: "What does Microsoft Access do if the Boolean expression in a `Validation Rule` evaluates the user's input to `False`?",
    options: { a: "Access does not save the record and displays a prompt for the user to enter a new valid value", b: "Access still saves the input but changes its colour to red in the table", c: "Access deletes the whole table to protect the integrity of the database", d: "Access changes the data type of the attribute to Memo automatically" },
    explanation: "A Validation Rule evaluates input to True or False only; when it is False, saving is blocked and the user is asked to correct the input in order to preserve data integrity.",
  },
  "f4-2.3.3-q09": {
    prompt: "Why is data validation (`data validation`) during data entry through a form very important for a database system?",
    options: { a: "It makes sure that input follows the set format and range for the sake of data integrity", b: "It converts unnormalised 0NF tables to 3NF form automatically", c: "It allows foreign keys to store values that do not yet exist in the parent table so that input is not blocked", d: "It replaces the need to set a primary key in all database tables" },
    explanation: "Without data validation, random input mistakes (such as a borrower ID that does not follow the 6-digit format) will damage the accuracy and integrity of the data.",
  },
  "f4-2.3.3-q10": {
    prompt: "A developer wants to make sure that in the `PINJAMAN` table, the value of `tarikhPulang` cannot be earlier than `tarikhPinjam`. Which type of validation must be used?",
    options: { a: "A Validation Rule for a record in the PINJAMAN table", b: "A Validation Rule for an attribute in the tarikhPulang field only", c: "Field Size in the namaPeminjam field", d: "AutoNumber in the tarikhPulang field" },
    explanation: "A record-level Validation Rule is used when validation needs to refer to and compare two or more attributes (tarikhPulang >= tarikhPinjam) in the same table.",
  },
  "f4-2.3.3-q11": {
    prompt: "The attribute `bilanganBuku` (number of books) uses the `Validation Rule` `<=5`. A user enters 7. What happens?",
    options: { a: "The expression is `True`, so the input is saved at once", b: "The expression is `False`, so the value is changed to 5", c: "The expression is 2, the amount over the limit of 5", d: "The expression is `False`, so the input is not saved" },
    explanation: "`7 <= 5` is `False`. Access does not save the input and asks the user to enter a new value. A Boolean expression gives only `True` or `False`.",
  },
  "f4-2.3.3-q12": {
    prompt: "`idPeminjam` (borrower ID) uses the `Validation Rule` `Like \"######\"` (six digits) and `bilanganBuku` (number of books) uses `<=5`. Sort each input by the result of the validation.",
    buckets: { simpan: "True (saved)", tolak: "False (asked for a new value)" },
    explanation: "Each `#` stands for one digit, so `12507` is too short and `12A007` has a letter. The value 5 still meets `<=5`, but 6 does not.",
  },
  "f4-2.3.3-q13": {
    prompt: "A hotel and a shop set the following conditions. Sort each condition into the type of `Validation Rule` that is needed.",
    buckets: { atribut: "Validation Rule for an attribute", rekod: "Validation Rule for a record" },
    cards: { c1: "The check-out date must be after the check-in date", c2: "The selling price must be more than the cost price of the same item", c3: "The deposit paid cannot be more than the total payment", c4: "The number of guests in a room is not more than 4", c5: "The item code must have six digits", c6: "The room status is only `Kosong` (empty) or `Berpenghuni` (occupied)" },
    explanation: "A Validation Rule for an attribute checks one attribute only. A Validation Rule for a record compares two or more attributes in the same table, for example two dates.",
  },
  "f4-2.3.3-q14": {
    prompt: "A form is showing the first record. Following the steps in the textbook, what is the order of buttons to go to the end of the records and get a blank form?",
    options: { a: "`Last record`, then `New (blank) record`", b: "`New (blank) record`, then `Previous record`", c: "`Next record`, then `Previous record`", d: "`Previous record`, then `New (blank) record`" },
    explanation: "`Last record` takes the user to the end of the records. `New (blank) record` then shows a blank form for the new record's data.",
  },
  "f4-2.3.3-q15": {
    prompt: "A developer wants to design a custom form that shows chosen records from two tables, `BUKU` (book) and `PINJAMAN` (loan). Which choice is the most suitable?",
    explanation: "Form design lets a custom form be made with records from one or more tables. A split form shows the form together with its table, while multiple items shows several records of one table.",
  },
  "f4-2.3.3-q16": {
    prompt: "The age of a Form 4 student is entered as 160. The value is written as a number, as required. Why should data validation refuse it?",
    options: { a: "The value is not within a logical range", b: "The value is not written in number format", c: "The value is the same as a primary key value of another table", d: "The value was entered through a form, not a table" },
    explanation: "Data validation makes sure input is in a suitable format and within a logical range. The format is right because 160 is a number, but an age of 160 years is not logical.",
  },
  "f4-2.3.4-q01": {
    prompt: "In the Microsoft Access `Query Design` grid, what is the name of the row (in English, as in the Access interface) that is used to fill in the main search condition to limit the records displayed?",
    explanation: "The Query Design grid contains the rows Field, Table, Sort, Show, Criteria and Or; the Criteria row is used to enter the main filter condition.",
  },
  "f4-2.3.4-q02": {
    prompt: "A librarian builds `QueryPeminjamLewat`. Complete the expression in the `Criteria` row for the `tarikhPulang` column to display loan records whose return date is earlier than the computer system's current date:",
    explanation: "A loan is considered late when tarikhPulang has already passed compared with today's date, so the expression <Date() is used to test for dates that are smaller (earlier) than the system's current date.",
  },
  "f4-2.3.4-q03": {
    prompt: "You want to display records from one table, `BUKU`, that include both the subject category `\"Sains\"` and the subject category `\"Matematik\"` in the same `Criteria` row. Type one Access logical operator keyword to complete the following blank:",
    explanation: "A book record has one subject value at a time; to get books of either the Sains or Matematik subject, the logical operator \"Sains\" Or \"Matematik\" (or the Or row) must be used.",
  },
  "f4-2.3.4-q04": {
    prompt: "Complete the `Criteria` expression in the `noPanggilanBuku` field using the keyword `Like` and the Access wildcard character (`wildcard`) so that it displays all books whose call number starts with `IPB`:",
    explanation: "In Microsoft Access, a prefix pattern search uses the Like operator together with the asterisk sign (*), that is Like \"IPB*\", to represent any sequence of characters after IPB.",
  },
  "f4-2.3.4-q05": {
    prompt: "Examine the `BUKU` table data and the single-table `Query Design` settings with two criteria below. How many book records are displayed when the `Run` icon is clicked?",
    explanation: "Placing two conditions in the same Criteria row forms an AND logical relationship: only the 2nd record (C Programming, 2021) and the 4th record (Sistem Pangkalan, 2023) meet both conditions subjek = \"Komputer\" AND tahunTerbit >= 2020.",
  },
  "f4-2.3.4-q06": {
    prompt: "Examine the `query` below, which combines two tables (`PEMINJAM` and `PINJAMAN`) using one criterion. What is the value of `namaPeminjam` displayed in the `query` result?",
    explanation: "Even though the Show box for noPanggilanBuku is not ticked, its criterion \"IPB051375\" still filters the PINJAMAN record belonging to idPeminjam 125096, and so displays the namaPeminjam \"Francis Embong\" from the PEMINJAM table. If the criterion were ignored, both names would be displayed.",
  },
  "f4-2.3.4-q07": {
    prompt: "In the `Query Design` grid for one table, `PESERTA`, the condition `\"Perak\"` is placed in the `Criteria` row under the `negeri` field, whereas the condition `\"Lulus\"` is placed in the `Or` row (the row below it) under the `keputusan` field. Which records will be displayed?",
    options: { a: "All participants from the state of Perak OR any participants who got the result Lulus (pass)", b: "Only participants who come from the state of Perak AND at the same time got the result Lulus (pass)", c: "No records are displayed because two different attributes cannot be tested in one query", d: "All records of participants from states other than Perak who failed the test" },
    explanation: "Placing two conditions in different rows (one in the Criteria row and another in the Or row) produces an OR logical operation, which means records that meet at least one condition will be displayed.",
  },
  "f4-2.3.4-q08": {
    prompt: "What is the function of unticking (removing the tick mark from) the `Show` box for an attribute in the `Query Design` grid?",
    options: { a: "The column is hidden from the query result, but it can still be used in Sort and Criteria", b: "The column is hidden and its Criteria condition is also completely ignored when the query is run", c: "The attribute will be permanently deleted from the original database table", d: "The attribute is automatically changed into a new primary key" },
    explanation: "The Show option controls whether an attribute column is shown in the query output; users often hide criteria columns whose values are already known so that the result display is neater.",
  },
  "f4-2.3.4-q09": {
    prompt: "Why does a `query` that combines two tables (`BUKU` and `PINJAMAN`) need a relationship line between the primary key and the foreign key in the upper ERD panel of `Query Design`?",
    options: { a: "So that Access matches each loan record with the corresponding book record", b: "So that the two tables are permanently merged into one 0NF table in storage", c: "Because Microsoft Access does not allow criteria to be typed if fewer than three tables are selected", d: "To change the Short Text data type to AutoNumber during the search" },
    explanation: "The relationship line on the common attribute (noPanggilanBuku) makes sure that the combined result of the two tables displays the correct book name for each loan transaction record. Without this line, every PINJAMAN record is combined with all the BUKU records (a cross join) and the result is wrong.",
  },
  "f4-2.3.4-q10": {
    prompt: "Arrange the steps for producing a `query` involving two tables with one criterion using `Query Design` in Microsoft Access.",
    steps: { s1: "Click the Create tab on the menu bar and click the Query Design icon", s2: "Double-click both related tables in the Show Table window so that the ERD relationship is displayed", s3: "Double-click the required attributes from the table ERD boxes to add them to the query attribute grid", s4: "Type the search condition in the Criteria row under the target attribute", s5: "Click the Run icon (!) on the Design tab to test the search result and save the query object" },
    explanation: "In Query Design, the related tables are added first, followed by selecting attributes for the grid, setting the condition in the Criteria row, testing with Run and saving.",
  },
  "f4-2.3.4-q11": {
    prompt: "Arrange the steps for producing `QueryPinjaman` across more than one table using the `Query Wizard`.",
    steps: { s1: "Click the Create tab and choose the Query Wizard icon to launch the dialog window", s2: "Choose the first table from the Tables/Queries list and move the selected attributes to the Selected Fields area", s3: "Change the Tables/Queries list selection to the second table and add the related attributes to Selected Fields", s4: "Give the name QueryPinjaman and click Finish to save and display the combined result" },
    explanation: "The Query Wizard allows attributes from several different tables to be selected in sequence in one dialog window before being saved as one query object.",
  },
  "f4-2.3.4-q12": {
    prompt: "A table stores data, a form shows data and a report prints data. Type the name of the Microsoft Access object that is used to **search** a database.",
    accept: ["query", "queries"],
    explanation: "A query is the Microsoft Access object used to search a database and limit the data that is searched.",
  },
  "f4-2.3.4-q13": {
    prompt: "What are the two methods that can be used to make a query in Access?",
    options: { a: "`Datasheet View` and `Layout View`", b: "`Split Form` and `Multiple Items`", c: "`Macro Builder` and `Switchboard Manager`", d: "`Query Wizard` and `Query Design`" },
    explanation: "`Query Wizard` guides the user with instructions in a dialog window. `Query Design` lets the user combine tables and choose attributes in the query panel.",
  },
  "f4-2.3.4-q14": {
    prompt: "The computer's system date, `Date()`, is 10-Mac-2017 (Mac = March). The criterion `<Date()` is set in the column `tarikhPulang` (return date). How many records are shown?",
    explanation: "The return dates earlier than 10-Mac-2017 are 28-Feb-2017, 08-Mac-2017 and 09-Mac-2017. The record dated 10-Mac-2017 is not shown because it is equal, not earlier.",
  },
  "f4-2.3.4-q15": {
    prompt: "In `Query Design`, Jia Min wants to show only books by the author `Shirley Jr`. Where must `\"Shirley Jr\"` be typed?",
    options: { a: "The `Table` row, `pengarang` column", b: "The `Sort` row, `pengarang` column", c: "The `Criteria` row, `pengarang` column", d: "The `Criteria` row, `namaBuku` column" },
    explanation: "A criterion is a specific value of an attribute that is used as the search condition. `Shirley Jr` is a value of the attribute `pengarang` (author), so it is typed in the `Criteria` row of that column.",
  },
  "f4-2.3.4-q16": {
    prompt: "The sports teacher wants to see only the names of participants from the `Merah` (red) sports house. Arrange the steps to make the query with `Query Design`.",
    steps: { s1: "Click the `Create` tab, then the `Query Design` icon", s2: "Double click the table `PESERTA` in the `Show Table` dialog", s3: "Double click the attributes `nama` and `rumahSukan` to add them to the query", s4: "Type `\"Merah\"` in the `Criteria` row under `rumahSukan`", s5: "Click the `Run` icon in the `Design` tab to see the result" },
    explanation: "The table must be added first before its attributes can be chosen. The criterion is set on an attribute already in the query panel, and then the query is tested with `Run`.",
  },
  "f4-2.3.4-q17": {
    prompt: "A supermarket's sales table has thousands of records. Why does the manager use a query instead of reading the table directly?",
    options: { a: "A table with thousands of records cannot be opened", b: "She needs only certain data for her task", c: "A query deletes old records so that the table becomes smaller", d: "A query stores new records that are not in the table" },
    explanation: "A database holds very many records, including old data. Most searches need only certain data, so a query limits the data that is shown.",
  },
  "f4-2.3.4-q18": {
    prompt: "The counter wants a list with `namaPeminjam`, `telefonPeminjam` and `tarikhPulang`. Based on the tables below, which tables must the query use?",
    options: { a: "`PEMINJAM` only", b: "`BUKU` and `PEMINJAM`", c: "`PEMINJAM` and `PINJAMAN`", d: "`BUKU` and `PINJAMAN`" },
    explanation: "`namaPeminjam` (borrower name) and `telefonPeminjam` (borrower phone) are in `PEMINJAM`, while `tarikhPulang` (return date) is in `PINJAMAN`. A query can combine more than one table.",
  },
  "f4-2.3.4-q19": {
    prompt: "A query shows members who have not paid their fees. Which name is most suitable for the query?",
    explanation: "A query is saved with a name that makes its use easy to understand. `QueryYuranTertunggak` (outstanding fees) tells directly that the query finds unpaid fees.",
  },
  "f4-2.3.4-q20": {
    prompt: "The `Query Design` panel has the rows `Field`, `Table`, `Sort`, `Show` and `Criteria`. Which row is used to **sort** data in ascending or descending order?",
    accept: ["sort", "sort row"],
    explanation: "The `Sort` row is the option for sorting data. `Show` is the option for displaying data and `Criteria` is the space for the search condition.",
  },
  "f4-2.3.5-q01": {
    prompt: "Arrange the steps for automatically generating a report based on the result of `QueryPeminjamLewat` in Microsoft Access.",
    steps: { s1: "Click the QueryPeminjamLewat object in the All Tables navigation pane on the left", s2: "Choose the Create tab on the menu bar and click the Report icon to generate the report automatically", s3: "Edit the title, column width or presentation format of the report in Layout View or Design View", s4: "Click Save and give a suitable name such as LaporanPinjamanLewat" },
    explanation: "By selecting the query object first and then pressing Create -> Report, Microsoft Access directly builds a report that displays the records filtered by the query. After the report is generated, editing its format and saving it as LaporanPinjamanLewat can be done in either order.",
  },
  "f4-2.3.5-q02": {
    prompt: "Arrange the steps for generating a detailed report that is grouped and sorted based on a `query` result using the `Report Wizard`.",
    steps: { s1: "Click the Create tab and choose the Report Wizard icon", s2: "Choose the source query object from the Tables/Queries list and add the required fields to Selected Fields", s3: "Determine the grouping level (Grouping) and sort order (Sort order) for the report records", s4: "Choose the layout and page orientation (Portrait/Landscape), name the report and click Finish" },
    explanation: "The Report Wizard makes it easy for developers to choose the source query, group records by category, set the sort order and choose the paper orientation before the report is produced.",
  },
  "f4-2.3.5-q03": {
    prompt: "Arrange the steps for checking the page layout of a report and printing it to a physical printer.",
    steps: { s1: "Open the saved report object from the All Tables navigation pane", s2: "Choose the Home tab, click the View icon and choose Print Preview mode", s3: "Check the margins, page breaks and completeness of all data columns in the print preview", s4: "Click the Print icon to print the report" },
    explanation: "Checking in Print Preview mode makes sure that no columns or text are cut off across sheets of paper before the Print command is carried out.",
  },
  "f4-2.3.5-q04": {
    prompt: "Arrange the complete workflow from raw library data until a printed report listing borrowers who are late in returning books is produced.",
    steps: { s1: "Make sure that the PEMINJAM, BUKU and PINJAMAN tables have been filled with records and linked in Relationships", s2: "Build QueryPeminjamLewat with the criteria condition tarikhPulang <Date() and test it with the Run icon", s3: "Select QueryPeminjamLewat and generate a new report object through the Create -> Report tab", s4: "Update the report title and check the result through Print Preview to be submitted in a meeting" },
    explanation: "A report that filters specific data is not built directly from the raw tables, but is based on a query object whose criteria have been tested for accuracy.",
  },
  "f4-2.3.5-q05": {
    prompt: "Arrange the steps for building the dynamic report `LaporanPeminjamSpesifik`, which displays the details of one borrower based on the combo box selection in `BorangSemakPeminjam`.",
    steps: { s1: "Copy QueryPeminjam to become QueryPeminjamSpesifik in the All Tables pane", s2: "Enter the parameter criterion [Forms]![BorangSemakPeminjam]![Combo1] in the idPeminjam column in Query Design", s3: "Save QueryPeminjamSpesifik and generate a new report using the Create -> Report tab", s4: "Edit the presentation of the report and save the object as LaporanPeminjamSpesifik" },
    explanation: "A report based on a parameter query will filter and display records dynamically according to the borrower ID selected by the user in the form.",
  },
  "f4-2.3.5-q06": {
    prompt: "According to the Form 4 Computer Science textbook, which of the following is a main use of generating reports (`Report`) in an organisation?",
    options: { a: "Producing reports for meetings, helping the organisation make decisions and helping with publishing", b: "Allowing users to enter, edit and delete table records interactively", c: "Defining the data type, Field Size and primary key for each table attribute", d: "Creating the Enforce Referential Integrity constraint between the primary key and the foreign key" },
    explanation: "A report publishes data in a format that is neat and easy to understand for meeting presentations, support for management decision making and publishing purposes.",
  },
  "f4-2.3.5-q07": {
    prompt: "Why is the report `Senarai Peserta Lulus` (List of Participants Who Passed) generated based on a `Query` object and not directly from the original table `UJIAN`?",
    options: { a: "Because the Query filters 'Lulus' (pass) records and can combine names from the PESERTA table", b: "Because Microsoft Access prevents the Report icon from being clicked when a table is selected", c: "Because a report generated from a table cannot be opened in Print Preview", d: "So that users can type new test results directly on the report sheet, as on a form" },
    explanation: "The UJIAN table stores all records including failures and only holds the foreign key nokp; the Query filters the 'Lulus' (pass) results and joins the full details from the related table for the report.",
  },
  "f4-2.3.5-q08": {
    prompt: "What is the main difference in function between the `Borang (Form)` object and the `Laporan (Report)` object in a database system?",
    options: { a: "A Form is for data input and updating, whereas a Report is for presenting and printing information", b: "A Form can only be built from a Query, whereas a Report can only be built from a single table", c: "A Report is used to enter new records, whereas a Form is only for reading printouts", d: "A Form stores the actual data of the database, whereas a Report stores the data dictionary" },
    explanation: "A form handles record by record input/edit interaction by the user, whereas a report presents search results or data summaries in a print-ready form.",
  },
  "f4-2.3.5-q09": {
    prompt: "If three new late loan records are entered into the `PINJAMAN` table today, what needs to be done to make sure that `LaporanPinjamanLewat` displays the latest data?",
    options: { a: "Reopen LaporanPinjamanLewat because it automatically re-evaluates the latest result from QueryPeminjamLewat", b: "Delete the old report and rebuild a new report from scratch through Create -> Report every day", c: "Type the three new records manually in the Design View of the report", d: "Change the data type of tarikhPulang from Date/Time to Short Text first" },
    explanation: "The report object is linked directly to its source query; every time the report is opened, the query is run dynamically on the most up-to-date table data.",
  },
  "f4-2.3.5-q10": {
    prompt: "In which display mode can a database developer manually modify the position of the title, add a logo or readjust the attribute boxes in a report, rather than only viewing the printed sheet?",
    options: { a: "Design View or Layout View", c: "Print Preview (a preview of the printout)" },
    explanation: "The presentation of an automatically generated report can be edited and tidied up manually in Design View or Layout View mode.",
  },
  "f4-2.3.5-q11": {
    prompt: "The club treasurer wants to print a report of members who have not paid their fees. The query `QueryYuranTertunggak` is ready. Arrange the steps.",
    steps: { s1: "Click `QueryYuranTertunggak` in the `All Tables` panel", s2: "Choose the `Create` tab and click the `Report` icon", s3: "Change the title of the generated report in `Design View`", s4: "Choose the `Home` tab, the `View` icon, then `Print Preview`", s5: "Click the `Print` icon to print the report" },
    explanation: "The report is generated from the selected query. Its presentation can be changed in `Design View`, checked with `Print Preview`, and finally printed.",
  },
  "f4-2.3.5-q12": {
    prompt: "Why is a query result turned into a report before it is given to the manager?",
    options: { a: "A report lets the manager type new records straight into the table", b: "A report checks that every record has a unique foreign key", c: "A report deletes records that do not meet the criteria from the table", d: "A report presents data in a format that is easier to understand" },
    explanation: "A report publishes data in a format that is easier to understand for meetings, for making decisions and for publication. Records are entered through a form, not a report.",
  },
  "f4-2.3.5-q13": {
    prompt: "Which situation needs a database **report** the most?",
    options: { a: "A committee looks at the monthly sales total during a meeting", b: "A clerk enters new sales records every afternoon", c: "A developer sets the primary key of the monthly sales table", d: "A cashier looks for the price of an item while a customer waits" },
    explanation: "Reports are used for meetings, to help organisations make decisions and for publication. Entering records uses a form and finding a price uses a query.",
  },
  "f4-2.3.5-q14": {
    prompt: "Farah wants a report of late loans only. She clicks the table `PINJAMAN` (loan) in the `All Tables` panel, then the `Create` tab and the `Report` icon. The report shows all loans. What is her mistake?",
    options: { a: "She chose the `Create` tab, not the `Home` tab", b: "She selected the table, not the late loans query", c: "She has not clicked the `Print` icon after the report was generated", d: "She chose the `Report` icon, not the `Form` icon" },
    explanation: "A report shows data from the object that was selected. The table `PINJAMAN` holds all loans. For late loans only, the query with the late loan criterion must be selected first.",
  },
  "f4-2.3.5-q15": {
    prompt: "Before printing a 20-page report, Mr Lee wants to check on the screen how it will look on paper. Which view must be chosen through the `Home` tab and the `View` icon?",
    explanation: "`Print Preview` shows how the printed report will look. `Design View` is used to change the presentation of the report manually.",
  },
  "f4-2.3.5-q16": {
    prompt: "The query below uses the table `BUKU` (book) and a report is generated from the query. How many records are shown in the report?",
    options: { a: "2 records", b: "5 records", c: "3 records", d: "6 records" },
    explanation: "The report is generated from the query result. The records that meet the criterion `\"Komputer\"` are K01, K03 and K06, so the report shows only 3 records.",
  },
  "f4-2.3.6-q01": {
    prompt: "Arrange the steps for building the macro `pinjamBaru`, which opens `BorangPinjaman` directly as a new blank form (`Add` mode) in Microsoft Access.",
    steps: { s1: "Click the Create tab on the menu bar and choose the Macro icon to open the Macro Builder", s2: "Choose the OpenForm action from the drop-down list in the Action column", s3: "Fill in the Action Arguments panel: choose BorangPinjaman for Form Name, View as Form and Data Mode as Add", s4: "Save the macro object with the name pinjamBaru and click Run to test the blank form display" },
    explanation: "Setting Data Mode to Add in the arguments of the OpenForm action makes sure that the form opens blank for entering a new record.",
  },
  "f4-2.3.6-q02": {
    prompt: "Arrange the steps for embedding a macro that opens a report in the command button (`Command Button`) `Butiran Pinjaman` (Loan Details) on `BorangSemakPeminjam`.",
    steps: { s1: "Open BorangSemakPeminjam in Design View mode", s2: "Right-click the 'Butiran Pinjaman' Command button and choose Build Event", s3: "Choose Macro Builder from the Choose Builder dialog box and click OK", s4: "Choose the OpenReport action and set Report Name to LaporanPeminjamSpesifik, then save the macro" },
    explanation: "Through Build Event -> Macro Builder on the Command button, the OpenReport action will be carried out automatically every time the user clicks the button in Form View.",
  },
  "f4-2.3.6-q03": {
    prompt: "Arrange the steps for building a main menu using the `Switchboard Manager` that includes the items Form, Report and Exit the system.",
    steps: { s1: "Click the Database Tools tab and choose the Switchboard Manager icon", s2: "Choose Main Switchboard, click Edit and give the menu a suitable name", s3: "Click New to add a menu item that opens a Form and a menu item that opens a Report by choosing the matching Command", s4: "Click New once more to add an Exit Application item by choosing the Command Exit Application, then click OK", s5: "Open the Switchboard object and test every menu button to make sure that there are no errors" },
    explanation: "The Switchboard brings together access to Forms, Reports and the Exit system command in one user-friendly interface through the Switchboard Manager.",
  },
  "f4-2.3.6-q04": {
    prompt: "Arrange the steps for changing the Microsoft Access settings so that the `Switchboard` menu opens automatically every time the database file is launched.",
    steps: { s1: "Click the File button / Microsoft Office Button and choose Access Options", s2: "Choose the Current Database category in the left panel of the Access Options window", s3: "Choose Switchboard from the drop-down list in the Display Form area and click OK", s4: "Close and reopen the database file to confirm that the Switchboard appears automatically" },
    explanation: "Setting Switchboard in Display Form under Current Database makes sure that users are greeted directly by the main menu as soon as the database is opened.",
  },
  "f4-2.3.6-q05": {
    prompt: "Arrange the steps for updating the macro `pinjamBaru` so that the cursor automatically moves to the `idPeminjam` text box immediately after the form is opened.",
    steps: { s1: "Right-click the macro object pinjamBaru in the navigation pane and choose Design View", s2: "Select a new action row below OpenForm and choose GoToControl in the Action column", s3: "Enter the control name [idPeminjam] inside square brackets in the Control Name / Arguments area", s4: "Save the macro pinjamBaru and click Run to confirm that the cursor is directly in the ID Peminjam (Borrower ID) field" },
    explanation: "The GoToControl action with the argument [idPeminjam] moves the cursor focus directly to the target text box immediately after the form is opened by the OpenForm action.",
  },
  "f4-2.3.6-q06": {
    prompt: "What is the most accurate definition of the `Makro (Macro)` object in the Microsoft Access software?",
    options: { a: "A series of instructions carried out automatically when an event occurs, such as data being entered or a button being pressed", b: "A catalogue of written documents that lists all attributes, data types and field sizes in tables", c: "An intermediate table for removing many-to-many (M:N) relationships in an ERD", d: "A special print mode for checking report margins before sending it to the printer" },
    explanation: "Macros automate repetitive tasks in Access (such as opening forms, displaying messages or generating reports) when triggered by the user.",
  },
  "f4-2.3.6-q07": {
    prompt: "In the `OpenForm` macro action, which value of the `Data Mode` argument must be chosen if the developer wants users to only be able to view records in the form without allowing any changes or addition of data?",
    explanation: "The Data Mode argument for OpenForm has three options, namely Read-Only (view only), Edit (can edit existing records) and Add (a blank form for a new record). Datasheet is an option for the View argument, not Data Mode.",
  },
  "f4-2.3.6-q08": {
    prompt: "According to Learning Standard 2.3.6, the three main components that need to be included in the interface menu (`Switchboard`) for a simple information system are...",
    options: { a: "Form, Report and Exit the system", b: "Data dictionary, Data Flow Diagram (DFD) and 0NF Schema", c: "Design View, Relationships and Field Size", d: "AutoNumber, Currency and Validation Rule" },
    explanation: "A simple information system through a Switchboard provides complete navigation for users to access Forms (input/update), generate Reports and Exit the system safely.",
  },
  "f4-2.3.6-q09": {
    prompt: "A developer wants to create a macro button `Keluar Sistem` (Exit System) on the main menu form to close the database or exit the Microsoft Access application. Which macro action (`Action`) is suitable to choose in the `Macro Builder`?",
    options: { a: "CloseDatabase or Quit (QuitAccess)", d: "StopAllMacros or CloseWindow" },
    explanation: "The CloseDatabase macro action closes the current database file whereas Quit ends the Microsoft Access application. The textbook (page 265) calls it Quit; newer Access calls it QuitAccess. CloseWindow only closes an object window such as a form, and StopAllMacros only stops macros that are running.",
  },
  "f4-2.3.6-q10": {
    prompt: "In `QueryPeminjamSpesifik`, the `Criteria` row for the `idPeminjam` field contains the expression `[Forms]![BorangSemakPeminjam]![Combo1]`. What is the role of this parameter-type criteria expression?",
    options: { a: "It dynamically reads the borrower ID value chosen by the user from the combo box Combo1 on BorangSemakPeminjam", b: "It searches for borrower records that have the literal text '[Combo1]' as the identity card number", c: "It permanently changes the combo box Combo1 into a printed report", d: "It deletes BorangSemakPeminjam every time the query finishes running" },
    explanation: "The syntax [Forms]![NamaBorang]![NamaKawalan] (form name and control name) allows the query to take the current value from a form control as a filter condition before generating a specific report.",
  },
  "f4-2.3.6-q11": {
    prompt: "Where can a macro be in an Access database?",
    options: { a: "In a macro object only, and never inside a form", b: "In a table only, as an attribute of each record", c: "In a query result only, as an extra row at the end", d: "In a macro object, or inside a form or report component" },
    explanation: "A macro can be in its own macro object or be placed inside a form or report component, for example on a command button.",
  },
  "f4-2.3.6-q12": {
    prompt: "After the `Create` tab and the `Macro` icon are clicked, `Macro Builder` opens. What is in `Macro Builder`?",
    options: { a: "An empty form for entering records", b: "An empty report for the user to print", c: "An empty table for placing macros", d: "A diagram of the links between all tables" },
    explanation: "`Macro Builder` has an empty table for placing the macros the application will use. Actions are chosen from the drop-down list in that table.",
  },
  "f4-2.3.6-q13": {
    prompt: "A student looks at the macro below and says, \"This macro is wrong because `Beep` has no arguments.\" Is this statement correct?",
    options: { a: "Yes, because every `Action` must have at least one argument", b: "No, because not every `Action` needs arguments", c: "Yes, because the arguments of `Beep` must be written in the `Comment` column", d: "No, because arguments are used only for printing reports" },
    explanation: "Arguments are filled in under the `Arguments` column, but not every `Action` needs them. `OpenForm` needs to know the form name, while `Beep` only makes a sound.",
  },
  "f4-2.3.6-q14": {
    prompt: "Kumar wants to write the note \"open this form for the counter only\" in his macro so that other developers understand it. In which column must the note be written?",
    explanation: "The `Comment` column lets notes about an `Action` be written for the database developer's reference. The note does not change how the macro works.",
  },
  "f4-2.3.6-q15": {
    prompt: "What does the user see when the macro below is run (`Run`)?",
    options: { a: "An empty form named `Selamat Pagi`", b: "A report with the title `Selamat Pagi`", c: "A new table named `Selamat Pagi`", d: "A message box with the text `Selamat Pagi`" },
    explanation: "The `MsgBox` action shows a message box to the user. Its text comes from the argument value filled in the `Action Arguments` panel.",
  },
  "f4-2.3.6-q16": {
    prompt: "Arrange the steps to build a macro that shows the message `Terima kasih` (thank you) to the user.",
    steps: { s1: "Click the `Create` tab and the `Macro` icon to open `Macro Builder`", s2: "Choose `MsgBox` under the `Action` column", s3: "Fill in `Terima kasih` in the `Action Arguments` panel", s4: "Click `Run` to test the macro", s5: "Check that the message box appears with the right text" },
    explanation: "The action must be chosen first because the arguments to fill in depend on that action. After the arguments are filled in, the macro is tested with `Run`.",
  },
  "f4-2.3.6-q17": {
    prompt: "A clinic's system interface works without errors. However, patients' addresses are not shown and the patient's name is placed in the middle of the list of medicines. Which interface requirement is not met?",
    options: { a: "To show the needed data logically and completely", b: "To be free of errors when the system is used", c: "To use the background colour and logo set by the clinic", d: "To store every patient record in two different tables" },
    explanation: "Besides being free of errors, an interface must show the needed data logically and completely. The missing address makes it incomplete and the mixed-up arrangement makes it illogical.",
  },
  "f4-2.3.6-q18": {
    prompt: "What is a `Switchboard`?",
    options: { a: "A special Access table that stores all records and primary keys", b: "The Access interface system that combines forms, reports and queries", c: "A series of Access commands run when a button is pressed", d: "A document that explains each attribute, its data type and format" },
    explanation: "A switchboard is the interface system of Microsoft Access. It combines forms, reports, queries and other components to be more user friendly. A series of commands is a macro.",
  },
  "f4-2.3.6-q19": {
    prompt: "A pet shop wants a Switchboard for its forms and reports. Arrange the steps from planning to testing.",
    steps: { s1: "Identify and sketch the arrangement of the forms and reports needed", s2: "Click `Switchboard Manager` in the `Database Tools` tab", s3: "Press the `Edit` button and name the Switchboard", s4: "Press `New`, type the item name, choose the `Command` and click `OK`", s5: "Press each item on the Switchboard to test it" },
    explanation: "The first step is to identify the forms and reports and their arrangement. Only then is the Switchboard built with `Switchboard Manager`, its items added, and each item tested.",
  },
  "f4-2.3.6-q20": {
    prompt: "A library's Switchboard is finished. The librarian wants to add one new item, `Senarai Majalah` (magazine list). What must be done?",
    options: { a: "Build a new database again with all its tables", b: "Open `Access Options`, click `Current Database` and choose `Display Form`", c: "Open `Database Documenter`, choose all objects and click the `OK` button", d: "Open `Switchboard Manager`, select the Switchboard and press `Edit`" },
    explanation: "Switchboard items are added or removed with `Switchboard Manager`: select the Switchboard, press `Edit`, then `New`. `Access Options` only sets the Switchboard to open automatically.",
  },
  "f4-2.3.7-q01": {
    prompt: "Match each component of database documentation with its main content according to the textbook.",
    pairs: { p1: { left: "Database name", right: "Basic details such as development date, version, owner and target users" }, p2: { left: "Database objectives", right: "The goals of the system obtained through questionnaires, interviews, workshops or observation" }, p3: { left: "Data flow diagram", right: "A picture of the form of data and the direction of data flow across the system's processes" }, p4: { left: "Data dictionary", right: "A catalogue of all attributes together with their data types, formats/sizes and detailed descriptions" }, p5: { left: "Conceptual model (ERD)", right: "A diagram of entities, attributes, primary keys, foreign keys and relationship cardinality" } },
    explanation: "Complete documentation includes administrative information, objectives, DFD, data dictionary and conceptual model so that the database structure is easy to understand in the long term.",
  },
  "f4-2.3.7-q02": {
    prompt: "Match each part of the design specification in the documentation with an example of its content for the Book Loan System.",
    pairs: { p1: { left: "Entity and attribute specification", right: "A summary table that explains the purpose of the entities Peminjam, Buku and Pinjaman and lists their attributes" }, p2: { left: "Logical design (table structure)", right: "A normalised relational schema such as PEMINJAM(idPeminjam <KP>, namaPeminjam, telefonPeminjam)" }, p3: { left: "Normalised relational tables and sample data", right: "Tables based on the 3NF schema that are filled with several rows of example data records" }, p4: { left: "Design sketches of queries, forms and reports", right: "The visual layout of input forms, the list of attributes/criteria of queries and the printed appearance of reports" } },
    explanation: "From entity specifications to interface sketches, every design artefact is documented so that developers and administrators can cross-check.",
  },
  "f4-2.3.7-q03": {
    prompt: "Match each column in a Data Dictionary table (`Data Dictionary`) with an example of the information recorded.",
    pairs: { p1: { left: "Attribute name", right: "ID Peminjam (Borrower ID)" }, p2: { left: "Data type", right: "Char (6) or Short Text" }, p3: { right: "999999 (six numeric digits)" }, p4: { left: "Description", right: "A unique identification number for each student who borrows books from the library" } },
    explanation: "A data dictionary details each attribute in terms of name, data type, format/size and description so that there is no confusion about data definitions when building tables.",
  },
  "f4-2.3.7-q04": {
    prompt: "Match the roles of individuals and the categories of database system documentation with their responsibilities or purposes.",
    pairs: { p1: { left: "Database designer", right: "Produces the conceptual model, normalised relational schema and initial design documentation" }, p2: { left: "Database developer", right: "Builds, modifies and tests database objects based on the design documents" }, p3: { left: "Database administrator", right: "Refers to the technical documentation to configure, maintain and preserve data integrity" }, p4: { left: "User documentation (user manual)", right: "A step-by-step guide for end users on how to operate the Switchboard menu, forms and reports" } },
    explanation: "Technical documentation connects database designers, developers and administrators, whereas user documentation guides end users in operating the system.",
  },
  "f4-2.3.7-q05": {
    prompt: "Match each step for automatically generating structure documentation in Microsoft Access with the correct action.",
    pairs: { p1: { left: "Step 1: Open the database tools ribbon", right: "Click the Database Tools tab on the main menu bar" }, p2: { left: "Step 2: Launch the built-in documentation feature", right: "Click the Database Documenter icon" }, p3: { left: "Step 3: Determine the scope of the structure report", right: "Tick the tables, queries, forms, reports and macros that need to be documented and then click OK" }, p4: { left: "Step 4: Quality assurance cross-check", right: "Compare the generated object report with the 3NF relational schema and the original ERD" } },
    explanation: "The Database Documenter feature under the Database Tools tab automatically generates a technical report on the structure of Access objects for reference or printing.",
  },
  "f4-2.3.7-q06": {
    prompt: "Why is documenting the results of database development work very critical for an organisation?",
    options: { a: "It allows a new administrator to understand the system structure when the original developer changes", b: "Because Microsoft Access will not run any Query until the document file has been printed", c: "To replace the function of Enforce Referential Integrity in the Relationships window", d: "So that database tables no longer need any primary key" },
    explanation: "A database is used for a long period; when the original developer changes and the organisation's needs change, the documentation becomes the administrator's main reference for avoiding damage to data integrity.",
  },
  "f4-2.3.7-q07": {
    prompt: "The documentation component that serves as a complete catalogue of all attributes in the database together with their data types, formats and descriptions is known as a...",
    options: { a: "Data dictionary", b: "Data flow diagram" },
    explanation: "A data dictionary is a catalogue of all attributes that is prepared after the analysis of the data flow diagram as the basis for building the conceptual model and relational schema.",
  },
  "f4-2.3.7-q08": {
    prompt: "The built-in feature in Microsoft Access that automatically generates a detailed structure report for tables, `query`, forms, reports and macros is...",
    options: { a: "Database Documenter under the Database Tools tab", b: "Report Wizard under the Create tab", c: "Switchboard Manager under the Home tab", d: "Validation Rule under the Format tab" },
    explanation: "Database Tools -> Database Documenter allows developers to select database objects and generate a structure specification report automatically.",
  },
  "f4-2.3.7-q09": {
    prompt: "Which of the following techniques is used by the development team to identify and document the objectives and requirements of a database at the early stage?",
    options: { a: "Questionnaires, interviews, workshops, observation and study of the organisation's documentation", b: "Generating a Database Documenter report for tables that have already been built in Access", c: "Normalising the relational schema to 3NF before meeting the users", d: "Copying the table structure of another school's system without asking the users" },
    explanation: "Requirement gathering techniques such as questionnaires, interviews, workshops, observation and study of existing documents make sure that the objectives of the database are in line with the actual needs of the organisation. Normalisation and Database Documenter are done later, after the user requirements are known.",
  },
  "f4-2.3.7-q10": {
    prompt: "What is the main purpose of cross-checking the `Database Documenter` output with the original `ERD` diagram and relational schema?",
    options: { a: "To confirm that the tables, keys and relationships in Access match the 3NF design", b: "To make sure that all Short Text attributes have been changed to the AutoNumber type", c: "To confirm that no foreign key relationships exist between the tables", d: "To remove the need to prepare a user guide for the Switchboard system" },
    explanation: "Cross-referencing between the Database Documenter report, the relational schema and the ERD makes sure that the implementation of tables, keys and relationships in Access truly follows the 3NF design.",
  },
  "f4-2.3.7-q11": {
    prompt: "Documentation helps readers understand a database. What is analysed in the documentation?",
    options: { a: "User passwords and e-mail addresses", b: "The software price and its warranty period", c: "Graphics, tables and text specifications", d: "Sound, animation and demonstration videos" },
    explanation: "Documentation helps understanding of a database through the analysis of graphics (for example an ERD), tables (for example a data dictionary) and text specifications.",
  },
  "f4-2.3.7-q12": {
    prompt: "After three years, the database administrator has to change the table structure. She reads the documentation first. What must be looked after when making the change?",
    options: { a: "All the old records are deleted first", b: "The number of tables must stay the same", c: "The original developer's name is not revealed", d: "The integrity of the original data is not disturbed" },
    explanation: "Documentation helps the administrator understand the database structure so that changes are made in the best way and do not disturb the integrity of the original data.",
  },
  "f4-2.3.7-q13": {
    prompt: "A data dictionary lists all the attributes with their explanations. What is a data dictionary used as the basis for preparing?",
    options: { a: "User questionnaires and interviews", b: "The name, version and owner of the database", c: "The concept model and relational schema", d: "The printing paper and background colour of reports" },
    explanation: "Once all attributes are explained in the data dictionary, the developer can prepare the concept model (ERD) and the relational schema from it.",
  },
  "f4-2.3.7-q14": {
    prompt: "These are extracts from the documentation of a club membership system. Match each extract with its section of the documentation.",
    pairs: { p1: { left: "Version 2, owner: Co-curriculum Unit, 5 January 2017", right: "Database name" }, p2: { left: "Member → request to register → membership record", right: "Data flow diagram" }, p3: { left: "`noAhli`, Char (6), 999999, a unique number for each member", right: "Data dictionary" }, p4: { left: "ERD: `Ahli` (member), `menyertai` (joins), `Kelab` (club) and the cardinality", right: "Concept model" }, p5: { right: "Logical design" } },
    explanation: "The name section gives the date, version and owner. The data flow diagram shows the flow of data, the data dictionary explains each attribute, the concept model is an ERD, and the logical design is the relational schema.",
  },
  "f4-2.3.7-q15": {
    prompt: "Match each design in the documentation with what it shows.",
    pairs: { p1: { left: "Query design", right: "Attributes from separate tables and the criteria for choosing data" }, p2: { left: "Form design", right: "A frame for editing, entering or viewing data" }, p3: { left: "Report design", right: "The print layout with a title, graphs and calculated output" }, p4: { left: "Entity and attribute specification", right: "A table that summarises the entities and attributes identified" } },
    explanation: "The query sketch shows attributes and criteria, the form sketch shows the frame for handling data, and the report sketch shows how it will look in print.",
  },
  "f4-2.3.7-q16": {
    prompt: "The data dictionary below has one mistake. What correction must be made?",
    options: { a: "Change the format of `tarikhDaftar` to `dd-mm-yyyy`", b: "Change the format of `noAhli` to `dd-mm-yyyy`", c: "Change the data type of `tarikhDaftar` to `Char (6)`", d: "Change the explanation of `noAhli` to the registration date" },
    explanation: "`tarikhDaftar` (registration date) has the type `DATE`, so its format is a date such as `dd-mm-yyyy`. The format `999999` means six digits, which suits `noAhli` (member number).",
  },
  "f4-2.4-b01": {
    prompt: "A clinic has the relational schema `RAWATAN(idPesakit <KP>, idRawatan <KP>, tarikhRawatan, idDoktor, namaDoktor, bilikDoktor)`. Each `idPesakit` together with `idRawatan` fully determines `tarikhRawatan` and `idDoktor`, whereas `idDoktor` determines `namaDoktor` and `bilikDoktor`. At which normal form level is this `RAWATAN` schema now?",
    options: { a: "2NF, because there is no partial dependency but there is still a transitive dependency", b: "3NF because all attributes are already free of partial and transitive dependencies", c: "1NF only because namaDoktor only depends partially on idPesakit", d: "0NF because this table has a composite primary key" },
    explanation: "No attribute depends on idPesakit only or idRawatan only (so it has reached 2NF), but namaDoktor and bilikDoktor depend on the non-key attribute idDoktor (transitive dependency, not yet 3NF).",
  },
  "f4-2.4-b02": {
    prompt: "Choose ALL the relational schemas that are produced at the `3NF` level for the `Sistem Pengurusan Peserta Kursus Kemahiran` (Skills Course Participant Management System) in Chapter 2.4.",
    explanation: "At the 3NF level, the original table is split into four normalised relations, namely PESERTA, UJIAN, KURSUS and PENGAJAR_KURSUS, which are linked to one another through primary keys and foreign keys.",
  },
  "f4-2.4-b03": {
    prompt: "In the `PESERTA` table (Table 2.4.8 of the textbook), the attribute `nokp` uses a `Validation Rule` expression with the keyword `Like` so that it only accepts the Malaysian identity card number format `6 digit - 2 digit - 4 digit` (for example `850415-02-9234`). Type the character mask pattern inside the following quotation marks:",
    explanation: "In a Microsoft Access Validation Rule with the Like operator, each hash symbol (#) represents exactly one numeric digit (0 to 9), producing the pattern Like \"######-##-####\".",
  },
  "f4-2.4-b04": {
    prompt: "Given the `1NF` schema of a stationery shop: `TRANSAKSI(noOrder <KP>, tarikhOrder, noProduk <KP>, namaProduk, kuantiti, noVendor, namaVendor)`. It is known that `tarikhOrder` only depends on `noOrder`, `namaProduk` and `noVendor` only depend on `noProduk`, whereas `namaVendor` depends on `noVendor`. What is the total number of `3NF` tables produced after normalisation is complete?",
    explanation: "Four 3NF tables are produced: (1) ORDER(noOrder <KP>, tarikhOrder), (2) BUTIRAN_ORDER(noOrder <KP><KA>, noProduk <KP><KA>, kuantiti), (3) PRODUK(noProduk <KP>, namaProduk, noVendor <KA>) and (4) VENDOR(noVendor <KP>, namaVendor).",
  },
  "f4-2.4-b05": {
    prompt: "A student claims that the set of relational schemas for the Skills Course Participant Management System below has reached third normal form (`3NF`). Tap the schema line that still breaks the `3NF` conditions.",
    lines: { "0": "// Relational schema of the skills course system:", "4": "// Foreign key relationships: UJIAN.nokp -> PESERTA.nokp, UJIAN.kodKursus -> KURSUS.kodKursus" },
    explanation: "The KURSUS line still stores pengajar together with alamatPengajar; the transitive dependency (kodKursus -> pengajar -> alamatPengajar) must be separated into the table PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar).",
  },
  "f4-2.4-b06": {
    prompt: "During the `Membina` (Build) phase for the `PESERTA` table in Microsoft Access `Design View`, the developer sets the field property specifications below but fails to save identity card numbers such as `\"850415-02-9234\"`. Tap the specification line that contains the wrong choice of data type.",
    lines: { "0": "Table: PESERTA (Design View Mode)", "3": "Primary Key: Yes (Key icon enabled)" },
    explanation: "Data Type: Number cannot store the hyphen character (-) or a leading zero in an identity card number; nokp must be set to the Short Text (Text) data type with a Field Size of 14.",
  },
  "f4-2.4-b07": {
    prompt: "Match each database `SDLC` phase with the artefacts or work products produced in the `UjianBengkelKemahiran` project.",
    pairs: { p1: { left: "Plan and analyse", right: "Requirements questionnaire, list of data sources and data flow diagram (DFD) for the skills course" }, p2: { left: "Design", right: "Conceptual ERD diagram and four normalised relational schemas at the 3NF level" }, p3: { left: "Build", right: "The complete UjianBengkelKemahiran Access file with tables, forms, a query of participants who passed, reports and a Switchboard" }, p4: { left: "Maintain", right: "Monitoring of system performance, database tuning and modification of the structure according to new requirements" } },
    explanation: "Each SDLC phase produces specific output that becomes the input for the next phase in order to guarantee the quality of the database system.",
  },
  "f4-2.4-b08": {
    prompt: "Classify each of the following normalisation actions according to the correct normal form transition stage.",
    buckets: { ke1nf: "0NF to 1NF", ke2nf: "1NF to 2NF", ke3nf: "2NF to 3NF" },
    cards: { c1: "Splitting a cell that contains two courses for one participant into separate atomic rows", c2: "Identifying the unique combination of attributes (nokp, kodKursus) as the primary key for the flat table", c3: "Separating the attributes nama, telefon and alamat, which only depend on nokp, into the PESERTA table", c4: "Separating the attributes kursus, pengajar and alamatPengajar, which only depend on kodKursus, into the KURSUS table", c5: "Moving alamatPengajar, which depends on the non-key attribute pengajar, to the PENGAJAR_KURSUS table", c6: "Moving namaVendor, which is determined by the non-key attribute noVendor, out of the PRODUK table" },
    explanation: "1NF solves the issues of non-atomic data and the absence of a key, 2NF removes partial dependencies on a composite key, whereas 3NF removes transitive dependencies among non-key attributes.",
  },
  "f4-2.4-b09": {
    prompt: "Arrange the problem-solving flow for developing a stationery shop database system according to the `SDLC` from the initial study until operation.",
    steps: { s1: "Interview the employer and study manual order receipts/invoices to understand the shop's objectives and data flow", s2: "Draw an ERD and normalise the order schema from 0NF, 1NF, 2NF until 3NF tables are reached", s3: "Build the 3NF tables, primary/composite keys, Validation Rules and Relationships in Microsoft Access", s4: "Build transaction input forms, stock/sales search queries, monthly reports and a Switchboard menu, then test the system", s5: "Document the work done and monitor system performance periodically in the maintenance phase" },
    explanation: "Solving real-world problems using a database needs to go through analysis, 3NF design, GUI building and testing, followed by documentation and maintenance.",
  },
  "f4-2.4-b10": {
    prompt: "In the `UJIAN` table, a participant named `Bryan Ng` takes course `4436` on `5-Jun-16` (Fail) and retakes the test for the same course `4436` on `15-Aug-16` (Pass). How should the composite primary key of the `UJIAN` table be designed if the system needs to store both test attempts for the same participant and course?",
    options: { a: "Include tarikhUjian together with nokp and kodKursus as part of the composite key (or use a unique test attempt ID)", b: "Remove all primary keys from the UJIAN table so that all rows can be repeated without limit", c: "Make the keputusan attribute alone the single primary key of the UJIAN table", d: "Merge the PESERTA, KURSUS and UJIAN tables back into an unnormalised 0NF table" },
    explanation: "When the pair (nokp, kodKursus) can be repeated on different dates for repeat attempts, adding tarikhUjian to the composite key (or introducing a unique attempt key) makes sure that each record stays unique.",
  },
  "f4-2.4-b11": {
    prompt: "Choose ALL the tasks that are included under the `Membina` (Build) phase in database system development according to the `SDLC`.",
    options: { a: "Choosing suitable Database Management System (DBMS) software", b: "Translating the normalised relational schemas into physical database tables", c: "Building a graphical interface using query, form, report and Switchboard objects", d: "Entering data and testing the database system sufficiently", e: "Conducting the first questionnaire to identify whether the organisation needs a database" },
    explanation: "According to the textbook (page 292), the Build phase includes choosing the DBMS, building the database based on the relational schemas, building the interface (queries, forms, reports), data entry and testing.",
  },
  "f4-2.4-b12": {
    prompt: "The `1NF` schema below stores tool rentals in a shop. `tarikh` (date) depends on `noSewa` (rental number) only, `namaAlat` (tool name) depends on `kodAlat` (tool code) only, and `hariSewa` (rental days) depends on both. How many tables result in `2NF`?",
    explanation: "Each partial dependency is separated: `SEWA(noSewa<KP>, tarikh)` and `ALAT(kodAlat<KP>, namaAlat)`. The original table keeps `noSewa`, `kodAlat` and `hariSewa`. That makes three tables.",
  },
  "f4-2.4-b13": {
    prompt: "The room code in a hotel has **exactly three digits**, for example 205. Complete the `Validation Rule` below with the right pattern:\n\n`Like \"____\"`",
    explanation: "Each `#` symbol stands for one digit. Three digits need three symbols, that is `Like \"###\"`.",
  },
  "f4-2.4-b14": {
    prompt: "A student lists the work for each development phase. Tap the line that puts work in the **WRONG** phase.",
    lines: { "0": "Planning and analysing: studying user needs.", "1": "Designing: drawing the ERD and normalising.", "2": "Building: monitoring system performance and tuning.", "3": "Maintaining: modifying the system when needed." },
    explanation: "Monitoring performance and tuning belong to the maintenance phase because the system must already be in use. The building phase involves building tables, interfaces, data entry and testing.",
  },
  "f4-2.4-b15": {
    prompt: "The `3NF` schemas below store sports results. Each participant gets one result for each event. Choose ALL the correct statements.",
    options: { a: "`KEPUTUSAN` is linked to `PESERTA` through `noPeserta`", b: "`pingat` depends on the combination of `noPeserta` and `kodAcara`", c: "`namaAcara` must be copied into the table `KEPUTUSAN`", d: "`PESERTA` is not valid because it has no foreign key", e: "The primary key of `KEPUTUSAN` has two attributes" },
    explanation: "`3NF` tables are linked through pairs of primary and foreign keys. It is enough to store `namaAcara` (event name) in `ACARA`, and a table does not have to have a foreign key.",
  },
  "f4-2.4-b16": {
    prompt: "Sort each task into the right development stage.",
    buckets: { konsep: "Conceptual design", logikal: "Logical design", bina: "Building" },
    cards: { c1: "List the entities and their attributes", c2: "Draw the ERD with its cardinality", c3: "Translate the ERD into relational schemas", c4: "Normalise the relational schemas up to `3NF`", c5: "Choose a suitable database management system", c6: "Make forms and test the database" },
    explanation: "Conceptual design uses an ERD. Logical design uses relational schemas that are normalised. In the building phase, the schemas become tables and interfaces in a DBMS.",
  },
  "f4-2.4-b17": {
    prompt: "Match each input need with the right attribute setting in Microsoft Access.",
    pairs: { p1: { left: "An identity card number such as `000101-08-1234`" }, p2: { left: "A four-digit course code such as `4040`" }, p3: { left: "A result that is only pass or fail" }, p4: { left: "A phone number such as `013-7654321`", right: "Input format `000-0000000`" }, p5: { left: "A participant's name must not be left empty", right: "Required: Yes" } },
    explanation: "`Like` with `#` checks a pattern of digits, `or` limits input to certain values, the input format controls how a phone number is typed, and Required makes sure the attribute is filled in.",
  },
  "f4-2.4-b18": {
    prompt: "A shop starts building tables in Access right away. After the system is finished, the owner finds that the stock report he needs cannot be produced because the stock data was never identified. Which phase was skipped?",
    options: { a: "Building tables and interfaces", b: "Planning and analysing", c: "Entering data and testing", d: "Maintaining and tuning" },
    explanation: "In the planning and analysing phase, user needs are studied and the data, forms and reports needed are identified. If this phase is skipped, the system does not meet the users' needs.",
  },
  "f4-2.4.1-q01": {
    prompt: "Arrange the complete normalisation steps from a raw unnormalised table (`0NF`) until a `3NF` database schema is produced.",
    steps: { s1: "Split cells that contain multiple values so that each cell is atomic, then identify the primary key (or composite key)", s2: "Identify the non-key attributes that depend on only part of the composite primary key", s3: "Separate the partially dependent attributes into new tables and keep their primary keys as foreign keys in the original table", s4: "Identify and separate non-key attributes that depend on other non-key attributes into new tables" },
    explanation: "Normalisation is carried out in stages: 1NF makes sure of data atomicity and a primary key, 2NF removes partial functional dependencies, whereas 3NF removes transitive functional dependencies.",
  },
  "f4-2.4.1-q02": {
    prompt: "Based on the case study `Sistem Pengurusan Peserta Kursus Kemahiran` (Skills Course Participant Management System) in the textbook, arrange the steps for converting the `1NF` schema `UJIAN(nama, nokp <KP>, telefon, jantina, alamat, kodKursus <KP>, kursus, pengajar, alamatPengajar, tarikhUjian, keputusan)` to `2NF`.",
    steps: { s1: "Check the attributes in the UJIAN schema that only depend on part of the composite key (nokp only or kodKursus only)", s2: "Separate the participant attributes into the schema PESERTA(nama, nokp <KP>, telefon, jantina, alamat) and make nokp a <KA> in UJIAN", s3: "Separate the course attributes into the schema KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar) and make kodKursus a <KA> in UJIAN", s4: "Keep the attributes that depend fully on both keys in UJIAN(nokp <KP><KA>, kodKursus <KP><KA>, tarikhUjian, keputusan)" },
    explanation: "In the 1NF UJIAN, the participant details only depend on nokp whereas the course details only depend on kodKursus; separating both removes all partial dependencies (2NF). The two separations do not depend on each other, so either PESERTA or KURSUS can be separated first.",
  },
  "f4-2.4.1-q03": {
    prompt: "Arrange the steps for converting the `2NF` schema `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)` to `3NF`.",
    steps: { s1: "Identify the transitive functional dependency, that is, alamatPengajar is determined by the non-key attribute pengajar", s2: "Create a new relation PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar) with pengajar as the primary key", s3: "Remove alamatPengajar from the KURSUS schema and keep pengajar as a foreign key <KA>", s4: "Confirm that the schema KURSUS(kodKursus <KP>, kursus, pengajar <KA>) is now free of transitive dependencies" },
    explanation: "Moving the transitively dependent attribute (alamatPengajar) together with a copy of its determinant (pengajar) to the PENGAJAR_KURSUS table converts the 2NF relation to 3NF. At the design stage, PENGAJAR_KURSUS can be created before or after alamatPengajar is removed from KURSUS.",
  },
  "f4-2.4.1-q04": {
    prompt: "Given a `1NF` order schema for a stationery shop: `PESANAN(noOrder <KP>, tarikh, noProduk <KP>, namaProduk, kuantiti, noVendor, namaVendor)`. Arrange the steps for normalising it to `3NF`.",
    steps: { s1: "Separate the partial dependency on noOrder into ORDER(noOrder <KP>, tarikh)", s2: "Separate the attributes that depend on noProduk into PRODUK(noProduk <KP>, namaProduk, noVendor, namaVendor) so that BUTIRAN_ORDER(noOrder <KP><KA>, noProduk <KP><KA>, kuantiti) remains", s3: "Identify the transitive dependency noProduk -> noVendor -> namaVendor in the PRODUK relation", s4: "Form the relation VENDOR(noVendor <KP>, namaVendor) and update PRODUK(noProduk <KP>, namaProduk, noVendor <KA>)" },
    explanation: "The quantity depends fully on the combination (noOrder, noProduk), the date and product are separated at the 2NF stage, and namaVendor, which depends on noVendor, is separated at the 3NF stage.",
  },
  "f4-2.4.1-q05": {
    prompt: "Arrange the steps for analysing a user scenario and designing a normalised database schema before building the physical tables.",
    steps: { s1: "Collect sample forms, participation lists and manual reports from the user environment", s2: "Identify the entities, key attributes and relationship cardinality, then sketch the ERD conceptual model", s3: "Arrange the attributes into relational schemas and carry out normalisation from 1NF, 2NF up to 3NF", s4: "Check all the resulting tables so that there is no data redundancy and every relationship is formed through primary keys and foreign keys" },
    explanation: "The conceptual design (ERD) and logical design (normalisation to 3NF) must be completed first so that the physical tables that are built are free of data anomalies.",
  },
  "f4-2.4.1-q06": {
    prompt: "What is the main condition that must be met when converting an unnormalised table (`0NF`) to first normal form (`1NF`)?",
    options: { a: "Each cell contains one atomic value and the table has a primary key attribute", b: "All transitive functional dependencies between non-key attributes have been separated into new tables", c: "All tables have been combined into the Switchboard Manager menu", d: "No composite key is allowed to exist in the relational schema" },
    explanation: "According to the textbook, the structural features of 1NF are that each row contains atomic data (only one value for each attribute in a row) and the table has a unique key attribute.",
  },
  "f4-2.4.1-q07": {
    prompt: "In the `1NF` table `UJIAN(nokp <KP>, kodKursus <KP>, nama, telefon, kursus, tarikhUjian, keputusan)`, why is this table NOT YET in `2NF`?",
    options: { a: "Because nama and telefon depend on nokp only, which is part of the composite key", b: "Because one keputusan cell stores two values at the same time, namely 'Gagal, Lulus' (fail, pass)", c: "Because tarikhUjian depends transitively on telefon, which is a non-key attribute", d: "Because a 2NF table does not allow the use of foreign keys between tables" },
    explanation: "A 1NF table with a composite key (nokp, kodKursus) has not reached 2NF as long as there are non-key attributes that depend on only one of the primary key attributes. Here nama and telefon depend on nokp only, whereas kursus depends on kodKursus only.",
  },
  "f4-2.4.1-q08": {
    prompt: "In the `2NF` schema `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)`, the organisation `ICON TRAINING` teaches several different courses, so its address `10, Mid Valley City` is repeated many times. What is the cause of this redundancy?",
    options: { a: "Transitive dependency, that is, alamatPengajar depends on the non-key attribute pengajar", b: "Partial dependency, that is, alamatPengajar depends on part of the composite key kodKursus", c: "The KURSUS table is still in unnormalised form 0NF", d: "The attribute kodKursus does not have a unique value for each course" },
    explanation: "In the KURSUS table, kodKursus is a single primary key (so it is already 2NF), but alamatPengajar is determined by pengajar (non-key), which is a transitive functional dependency that needs to be removed to reach 3NF.",
  },
  "f4-2.4.1-q09": {
    prompt: "Why is a table that is left in `1NF` still not suitable to be implemented directly in a database system?",
    options: { a: "The participant details are still repeated for every test taken, which is data redundancy", b: "The Microsoft Access software cannot store tables that have more than three attributes", c: "A 1NF table does not have any rows or columns to be filled with records", d: "Because a 1NF table has already been split into too many small tables without foreign keys" },
    explanation: "Converting 0NF to 1NF only makes the values atomic but does not reduce the repetition of participant and course details; this data redundancy causes update, insertion and deletion anomalies.",
  },
  "f4-2.4.1-q10": {
    prompt: "After the transitive dependency in `KURSUS(kodKursus <KP>, kursus, pengajar, alamatPengajar)` is removed to reach the `3NF` level, what pair of relational schemas is produced?",
    options: { a: "KURSUS(kodKursus <KP>, kursus, pengajar <KA>) and PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar)", b: "KURSUS(kodKursus <KP>, kursus) and PENGAJAR_KURSUS(pengajar <KP>, alamatPengajar) without any foreign key", c: "KURSUS(kodKursus <KP>, alamatPengajar <KA>) and PENGAJAR_KURSUS(kodKursus <KP>, pengajar)", d: "KURSUS(pengajar <KP>, kodKursus, kursus) and PENGAJAR_KURSUS(alamatPengajar <KP>, pengajar)" },
    explanation: "The transitive determinant, pengajar, becomes the primary key in the new relation PENGAJAR_KURSUS and remains as a foreign key (<KA>) in the original relation KURSUS to connect the two tables.",
  },
  "f4-2.4.1-q11": {
    prompt: "Users view or edit records through a database interface. Which list contains types of database interface only?",
    options: { a: "Entity, attribute, relationship, record", b: "Form, primary key, foreign key, ERD", c: "Data dictionary, report, relational schema", d: "Form, query, view, report" },
    explanation: "Types of database interface include forms, queries, views and reports. Keys, ERDs and relational schemas are parts of the design, not interfaces.",
  },
  "f4-2.4.1-q12": {
    prompt: "During conceptual design, the entity `PEMANDU` (driver) has the attributes `nama`, `noLesen` (licence number), `telefon` and `alamat`. Which attribute should be the key attribute, and why?",
    options: { a: "`nama`, because it is the easiest for all system users to remember", b: "`noLesen`, because it is the unique identity of each driver", c: "`alamat`, because it holds the longest information", d: "`telefon`, because the number can be changed at any time" },
    explanation: "The attribute that is the unique identity of an entity becomes the key attribute. Two drivers may share a name or an address, and a phone number can change.",
  },
  "f4-2.4.1-q13": {
    prompt: "To test the design, sample data is collected and entered into the raw table below. Which form is this table in?",
    options: { a: "`1NF`, because each row stores the data of one participant", b: "`2NF`, because this table has only three attribute columns", c: "`0NF`, because one cell holds more than one piece of data", d: "`3NF`, because no participant's name is repeated in the table" },
    explanation: "A raw table made from sample data is usually unnormalised, that is `0NF`. The column `kodKursus` (course code) for Hana and Kelvin holds more than one piece of data, so this table is not atomic.",
  },
  "f4-2.4.1-q14": {
    prompt: "After normalisation, a developer checks all her `3NF` tables. Which feature should each of the tables have?",
    options: { a: "No repeated rows and full dependency on its own primary key", b: "All the original attributes are kept together in one wide, complete table", c: "No foreign keys, so that each table is not linked to any other table", d: "Ordinary attributes depend on other ordinary attributes in the same table" },
    explanation: "`3NF` tables have no repeated rows of data and depend fully on their own primary keys. The tables are still linked through primary keys and foreign keys.",
  },
  "f4-2.4.1-q15": {
    prompt: "A dental clinic wants to design a database. Arrange the design work from conceptual design to normalised schemas.",
    steps: { s1: "List the entities such as `PESAKIT` (patient) and `RAWATAN` (treatment)", s2: "Decide the attributes of each entity, for example the patient's name and phone", s3: "Choose the unique attribute, for example `noPesakit`, as the key attribute", s4: "Sketch the ERD to analyse the entities, attributes and relationships", s5: "Translate the ERD into relational schemas", s6: "Normalise the relational schemas up to `3NF`" },
    explanation: "Conceptual design starts with entities, attributes and key attributes, and then the ERD is sketched. In logical design, the ERD is translated into relational schemas and normalised.",
  },
  "f4-2.4.1-q16": {
    prompt: "Online banking, airline ticket booking and social sites all use databases. What is the main reason?",
    options: { a: "Records are stored at random so that they are hard for the system's own users to read", b: "Records are stored in order so that they are easy to sort, search and update", c: "Records are removed by themselves each time the information system is closed", d: "Records need no more updating after being entered into the information system" },
    explanation: "An information system manages a lot of data. A database stores records in order so that the data is easy to sort, search and update.",
  },
  "f4-2.4.1-q17": {
    prompt: "The raw table below is converted to `1NF` so that each row holds only one `kodAktiviti` (activity code). How many rows of records are in the `1NF` table?",
    options: { a: "3 rows", b: "5 rows", c: "9 rows", d: "6 rows" },
    explanation: "Aina has 2 activities, Ben has 1 and Chong has 3. Each activity becomes one atomic row, so 2 + 1 + 3 = 6 rows.",
  },
  "f4-2.4.1-q18": {
    prompt: "The table `BARANG` (goods) below is in `2NF`. It is converted to `3NF` by moving `pembekal` (supplier) and `alamat` (address) into the table `PEMBEKAL`. How many times is the address `Jalan Tasik, Ipoh` stored before and after the conversion?",
    options: { a: "3 times before, 1 time after", b: "1 time before, 3 times after", c: "3 times before, 3 times after", d: "4 times before, 2 times after" },
    explanation: "In `2NF`, the address of Maju Jaya is repeated in three rows. In the table `PEMBEKAL`, each supplier has only one record, so the address is stored once.",
  },
  "f4-2.4.2-q01": {
    prompt: "Arrange the four main phases of database system development for an information system as stated in Figure 2.4.1 of the textbook.",
    steps: { s1: "Plan and analyse (investigate user requirements, objectives and data sources, forms and reports)", s2: "Design (produce the ERD conceptual model and the logical design of normalised relational schemas)", s3: "Build (choose a DBMS, build 3NF tables, build the query/form/report interfaces, enter data and test)", s4: "Maintain (monitor system performance, make tuning adjustments and modify the system when necessary)" },
    explanation: "Systematic database system development follows the sequence Plan & Analyse -> Design -> Build -> Maintain so that the system meets user requirements.",
  },
  "f4-2.4.2-q02": {
    prompt: "Arrange the steps for implementing the `UjianBengkelKemahiran` database system with a graphical interface in the `Membina` (Build) phase using Microsoft Access.",
    steps: { s1: "Create the UjianBengkelKemahiran database file and build all the 3NF tables (PESERTA, UJIAN, KURSUS, PENGAJAR_KURSUS) in Design View", s2: "Set the primary keys, Field Properties and Validation Rules, then build the relationships between tables in Relationships", s3: "Produce forms for the related tables and enter data records through the forms", s4: "Prepare a query to filter the list of participants who passed and generate a report based on the result of that query", s5: "Use a Switchboard to combine all forms and reports in one main interface and carry out testing" },
    explanation: "In the Build phase, the 3NF table structures and relationships are created first, followed by building forms and entering data, building queries and reports, and bringing the interface together in a Switchboard.",
  },
  "f4-2.4.2-q03": {
    prompt: "Arrange the steps for setting a composite primary key (`nokp` and `kodKursus`) for the `UJIAN` table in Microsoft Access.",
    steps: { s1: "Open the UJIAN table in Design View mode and make sure that the attributes nokp and kodKursus have been entered", s2: "Press and hold the Ctrl key on the keyboard while clicking the row selectors for both attributes nokp and kodKursus", s3: "Click the Primary Key icon on the Design tab so that the key symbol appears on both attribute rows at the same time", s4: "Click Save to save the composite key structure of the UJIAN table" },
    explanation: "Both attribute rows must be selected at the same time by pressing the Ctrl key before clicking the Primary Key icon so that Access forms one composite primary key.",
  },
  "f4-2.4.2-q04": {
    prompt: "Arrange the activities carried out by a system analyst during the `Merancang dan Menganalisis` (Plan and Analyse) phase for the `Sistem Pengurusan Peserta Kursus Kemahiran` (Skills Course Participant Management System).",
    steps: { s1: "Conduct a questionnaire with users to identify the objectives and uses of the database system", s2: "Collect and study existing data sources (registration forms, list of instructors, list of test results and sample manual reports) and how that data is produced", s3: "Produce a data flow diagram (DFD) to map the flow of participant, course and test information" },
    explanation: "The Plan and Analyse phase starts with a questionnaire on objectives/uses, followed by collecting and studying the source documents, then producing a data flow diagram based on those sources before entering the ERD design phase.",
  },
  "f4-2.4.2-q05": {
    prompt: "Arrange the steps for building the `PESERTA` table with complete field properties (`Field Properties`) in Microsoft Access according to the textbook.",
    steps: { s1: "Click the Create -> Table tab, then click Save to name the table PESERTA", s2: "Change the table mode to Design View and enter the attributes nama, nokp, telefon, jantina and alamat", s3: "Select the nokp attribute row and click the Primary Key icon", s4: "Set the nokp Field Size to 14, Required to Yes and Validation Rule to Like \"######-##-####\"", s5: "Save the PESERTA table after completing the properties for all the other attributes" },
    explanation: "Building each 3NF table involves naming the table, entering attributes in Design View, setting the primary key and configuring the Field Properties to control input integrity. The primary key and the Field Properties of nokp can be set in either order in Design View.",
  },
  "f4-2.4.2-q06": {
    prompt: "In which phase of database system development according to the `SDLC` are the activities of translating the `ERD` into relational schemas and carrying out normalisation up to `3NF` done?",
    options: { a: "Design phase", b: "Plan and analyse phase", c: "Build phase", d: "Maintain phase" },
    explanation: "The Design phase is divided into two parts, namely conceptual design using an ERD and logical design through translation into relational schemas and normalisation.",
  },
  "f4-2.4.2-q07": {
    prompt: "What mistake occurs if a student tries to set a composite key (`nokp` and `kodKursus`) in `Design View` by clicking the `nokp` row and pressing `Primary Key`, then clicking only the `kodKursus` row and pressing `Primary Key` without pressing the `Ctrl` key?",
    options: { a: "The primary key mark moves from nokp to kodKursus only", b: "Microsoft Access automatically deletes the attribute nokp from the table", c: "The data type of both attributes immediately changes to AutoNumber", d: "Both attributes successfully become a composite key without any problem" },
    explanation: "Without selecting both rows at the same time using the Ctrl key, pressing the Primary Key icon on a new row will only move the single key to that row.",
  },
  "f4-2.4.2-q08": {
    prompt: "In building the `UJIAN` table (Table 2.4.9 of the textbook), what is the function of using the `Lookup Wizard` for the foreign key attribute `kodKursus`?",
    options: { a: "To display a list of valid kodKursus values from the parent table KURSUS", b: "To automatically generate a printed report for all participants who failed the course", c: "To change the UJIAN table from 3NF back to 0NF", d: "To replace the function of the Switchboard as the application's main menu" },
    explanation: "The Lookup Wizard makes it easy for users to choose a kodKursus foreign key value that already exists in the KURSUS table through a selection list, which also avoids typing errors.",
  },
  "f4-2.4.2-q09": {
    prompt: "Which of the following activities is carried out during the `Menyelenggara` (Maintain) phase in the database system development life cycle (`SDLC`)?",
    options: { a: "Monitoring system performance, making tuning adjustments and modifying the system when necessary", b: "Conducting the first questionnaire to determine the system name and the initial objectives of the project", c: "Sketching the conceptual ERD for the first time before any tables exist", d: "Choosing the DBMS software that will be used to translate the relational schemas" },
    explanation: "After the system has been built and tested, the Maintain phase makes sure that system performance continues to be monitored, tuned and updated in line with changes in the organisation's needs.",
  },
  "f4-2.4.2-q10": {
    prompt: "Why must the development of a database system with a graphical user interface (`GUI`) be carried out systematically according to the `SDLC` phases?",
    options: { a: "So that the normalised data structure is free of redundancy and the form, query and report interfaces truly solve the users' problems", b: "So that the developer can draw the Switchboard on the very first day without needing to investigate the users' data", c: "Because the DBMS software does not allow the Save button to be pressed without a DFD diagram file attached", d: "To make sure that all of the organisation's data is stored in one large single table" },
    explanation: "The phased SDLC approach makes sure that user requirements are understood first, data is normalised to 3NF without anomalies and the GUI interface is tested carefully before use.",
  },
  "f4-2.4.2-q11": {
    prompt: "The attribute `telefon` uses the input format `000-0000000`. Which number is written in this format?",
    explanation: "Each `0` stands for one digit. This format needs three digits, one hyphen and seven more digits.",
  },
  "f4-2.4.2-q12": {
    prompt: "In the table `PengajarKursus` (course provider), the attribute `pengajar` is the primary key. The organisation `BIJAK LATIHAN` is already in the table. What happens if another record with the name `BIJAK LATIHAN` is entered?",
    options: { a: "It is accepted, because the addresses of the two are different", b: "It is refused, because a primary key value must be unique", c: "It is accepted, because the organisation name has the data type Text", d: "It is refused, because the table can have only one record" },
    explanation: "The provider name must be unique because it is the primary key. Two records with the same primary key value cannot be told apart, so the second record is refused.",
  },
  "f4-2.4.2-q13": {
    prompt: "The attribute `jantina` (gender) uses the `Validation Rule` `\"Lelaki\" or \"Wanita\"`. A clerk types `Perempuan`. What is the result?",
    options: { a: "Accepted, because it means the same as the value `Wanita`", b: "Accepted, because the attribute has the data type Text with size 10", c: "Refused, because `or` needs both values at the same time", d: "Refused, because it is not one of the listed values" },
    explanation: "The rule is `True` only if the input is `Lelaki` (male) or `Wanita` (female). The computer compares text, not meaning, so `Perempuan` (also meaning female) is `False` and is not saved.",
  },
  "f4-2.4.2-q14": {
    prompt: "All the `3NF` tables for a speech contest have been built in Access. Arrange the next steps until the system is ready to use.",
    steps: { s1: "Show the relationships between the participant, judge and result tables", s2: "Show each table as a form", s3: "Enter participant and result data through the forms", s4: "Prepare a query to find participants who qualify for the final", s5: "Prepare a report listing the finalists from that query", s6: "Combine the forms and reports in one switchboard" },
    explanation: "The tables are linked first, then forms are built to enter data. A query needs data, a report needs the query, and the switchboard combines everything at the end.",
  },
  "f4-2.4.2-q15": {
    prompt: "A school bus company wants to develop a database system following the SDLC. Arrange the work below in the order of the phases.",
    steps: { s1: "Study the needs of drivers and parents and the reports required", s2: "Draw the ERD for the entities bus, route and student", s3: "Translate the ERD into relational schemas and normalise them", s4: "Choose a suitable DBMS and build the tables from the schemas", s5: "Enter the bus data and test the database", s6: "Monitor system performance and modify it when routes are added" },
    explanation: "The order is planning and analysing, designing (ERD then schemas), building (tables, data, testing) and finally maintaining the system.",
  },
  "f4-2.4.2-q16": {
    prompt: "Every participant must give an identity card number in the form `850415-02-9234`, and every character including the hyphens must be stored. What are the right properties for the attribute `nokp`?",
    options: { a: "Required: Yes, Size: 12", b: "Required: No, Size: 14", c: "Required: Yes, Size: 14", d: "Required: No, Size: 12" },
    explanation: "`850415-02-9234` has 12 digits and 2 hyphens, so 14 characters. The attribute is required because every participant must give it and it is the primary key.",
  },
  "f4-2.4.2-q17": {
    prompt: "A team is making forms and queries, entering sample data, and testing the database. Which development phase is the team in?",
    options: { a: "Building", b: "Designing", c: "Maintaining", d: "Planning and analysing" },
    explanation: "The building phase covers choosing a DBMS, building tables, building interfaces such as forms and queries, entering data and testing the database.",
  },
  "f4-3.1-b01": {
    prompt: "Identify the basic principle of interactive design that is VIOLATED in each of the application usability issues below.",
    buckets: { konsistensi: "Consistency", pemerhatian: "Perceivability", "maklum-balas": "Feedback" },
    cards: { c1: "The 'Hantar' (Submit) button is in the bottom right corner on the first page but moves to the top left corner on the second page", c2: "The main menu pointer is hidden with a faded colour so that new users fail to notice it", c3: "The user presses the 'Bayar Sekarang' (Pay Now) button but the screen freezes without any processing message", c4: "Changing the language setting to Malay only changes half of the menu labels while the rest stay in English", c5: "The navigation button icons are too abstract, so first-time users hesitate to press them", c6: "The form fails to submit because the password is too short but no error notice is displayed" },
    explanation: "Inconsistent positions/language violate consistency, buttons/icons that are hard to notice violate perceivability, whereas the absence of status or error messages violates the feedback principle.",
  },
  "f4-3.1-b02": {
    prompt: "Sort the following questionnaire item features into practices that should be followed or things that should be avoided by evaluators of interactive products.",
    buckets: { patut: "Features of a Good Questionnaire", elak: "Things to Avoid" },
    cards: { c1: "Providing answer choice spaces that are clear and easy for respondents to mark", c2: "Including positive and negative statements to obtain balanced acceptance data", c3: "Stating a notice that the questions have ended and a thank-you message at the end of the form", c4: "Writing rambling and long-winded question sentences that confuse the respondents", c5: "Drafting biased questions that deliberately show the bad side of the product itself", c6: "Using a level of language that does not suit the background of the target respondents" },
    explanation: "A wise evaluator makes sure that questionnaire items are short, clear, suitable for the respondents, unbiased, balanced between positive and negative values and end with a note of thanks.",
  },
  "f4-3.1-b03": {
    prompt: "Match each reason for the need for human-computer interaction with its direct effect.",
    pairs: { p1: { left: "Gaining demand in the market", right: "Products that are highly usable, safe and enjoyable continue to be bought by users" }, p2: { left: "Increasing productivity", right: "Produces useful output from input faster and optimally" }, p3: { left: "Reducing after-sales costs", right: "The product works perfectly without often needing to be sent in by buyers for repair" }, p4: { left: "Developing human activities and experience", right: "New technology infrastructure opens up opportunities to explore activities in life" } },
    explanation: "Each HCI need contributes directly to market competitiveness, work efficiency, savings in maintenance costs or the broadening of human life experience.",
  },
  "f4-3.1-b04": {
    prompt: "Match the scenarios of the preschool educational game 'Mari Mengeja' (Let's Spell) with the basic principle of interactive design that is applied.",
    pairs: { p1: { left: "The 'Seterusnya' (Next) and 'Ulang Suara' (Repeat Sound) buttons are placed in the same location for each letter A to Z", right: "Consistency" }, p2: { left: "The large, brightly coloured loudspeaker icon is easily recognised by children", right: "Perceivability" }, p3: { left: "Preschool pupils understand how to drag letters into the box after trying only the first question", right: "Learnability" }, p4: { left: "The sound of applause and gold stars appear immediately when the pupil's spelling is correct", right: "Feedback" } },
    explanation: "For preschool users, consistent button placement, clear icons (perceivability), mechanics that are easy to remember (learnability) and immediate sound/visual rewards (feedback) are very critical.",
  },
  "f4-3.1-b05": {
    prompt: "Choose THREE statements that describe the usability goals when the principles of interaction design are followed.",
    options: { a: "Users find it easy to learn how to use the product", b: "The product gives a good and efficient effect when used", c: "Users gain satisfaction and an enjoyable experience", d: "Users must memorise a complex technical manual every time they open the application", e: "The menu position is changed randomly every day so that users always have to guess" },
    explanation: "The usability goals are achieved when users easily learn to use the product, get a good effect from using it and feel satisfied and happy.",
  },
  "f4-3.1-b06": {
    prompt: "Choose FOUR methods stated in the textbook for evaluating an interactive product.",
    options: { a: "Questionnaire", b: "Interview", c: "Observation", d: "Group member discussion and reflection", e: "Compiling source code into machine language", f: "Normalising a database to 3NF" },
    explanation: "Various evaluation methods can be used to evaluate interactive products, such as interviews, observation, questionnaires, group member discussion and reflection.",
  },
  "f4-3.1-b07": {
    prompt: "What is the name of the questionnaire scale introduced in 1944 to obtain data that is clear, firm and consistent, such as a 'Yes' or 'No' choice? (Write the name of the scale in the form '... Scale')",
    accept: ["Guttman Scale", "Guttman"],
    explanation: "The Guttman Scale (1944) uses dichotomous answers such as Yes (✓) and No (✗) to obtain data that is clear, firm and consistent.",
  },
  "f4-3.1-b08": {
    prompt: "Users can guess what will happen in an application's process flow in advance, before using it in practice. State this interactive design principle in Malay.",
    accept: ["Ability to predict", "Predictability"],
    explanation: "The ability to predict (predictability) allows users to anticipate what will be displayed or happen before pressing an interface element.",
  },
  "f4-3.1-b09": {
    prompt: "Examine the draft usability questionnaire form for a flight ticket booking website below. Tap the ONE line that breaks the guidelines for building a good questionnaire.",
    lines: { "0": "Product Title: Flight Ticket Booking Website", "1": "Instructions: Mark (✓) for Yes or (✗) for No.", "2": "1. Is the flight search button easy to recognise on the main page?", "3": "2. Does the position of the navigation menu stay consistent on every page?", "4": "3. Isn't it true that this terrible, slow and confusing website wastes all of your time badly?", "5": "4. Is a confirmation message displayed as soon as the payment is completed?", "6": "End of questions. Thank you." },
    explanation: "The 5th line (question 3) is biased, emotional and directly shows the bad side of the product, whereas questionnaire items must be clear and unbiased.",
  },
  "f4-3.1-b10": {
    prompt: "Why can failing to provide feedback on the payment button in an online shopping application cause serious problems for users?",
    options: { a: "Users may press the pay button repeatedly because they think the instruction has not been received by the system", b: "The background colour of the application will automatically change to dark mode", c: "There is no problem because users still know that the payment succeeded even though the screen does not display any message", d: "The hardware development cost of the user's personal computer will increase immediately" },
    explanation: "Failing to give meaningful feedback (such as the status 'Memproses bayaran...' (Processing payment...)) leads to actions being repeated or errors that should not happen.",
  },
  "f4-3.1-b11": {
    prompt: "Before a user evaluates an interactive product such as Facebook using a questionnaire instrument, what is the first thing that the evaluator needs to know?",
    options: { a: "The purpose and requirements of using the interactive product concerned", b: "The full source code of the programming language on the company's servers", c: "The total annual profit of the application's founder", d: "The electronic circuit specifications of the user's computer motherboard" },
    explanation: "Before evaluating any interactive product, the evaluator needs to understand the main purpose and the users' needs in using the product so that the evaluation criteria are relevant.",
  },
  "f4-3.1-b12": {
    prompt: "Four term cards open the first chest. Match each term with its meaning.",
    pairs: { p1: { left: "Design", right: "The arrangement of text, pictures, buttons and menus in a product" }, p2: { left: "Interaction", right: "What people do while using a product" }, p3: { left: "Interaction design", right: "Lets users communicate with a product" }, p4: { left: "Usability", right: "Easy to learn, works well and gives satisfaction" } },
    explanation: "Design is the look and arrangement, interaction is the user's action. When both are good, the goal of usability is reached.",
  },
  "f4-3.1-b13": {
    prompt: "Choose ALL the correct reasons why human-computer interaction is needed.",
    options: { a: "To increase after-sales cost", b: "To get demand in the market", c: "To reduce development cost", d: "To make computers as great as the human brain", e: "To increase productivity", f: "To expand human activity and experience" },
    explanation: "Good interaction raises demand, productivity and human experience, and saves cost. After-sales cost should be **reduced**, not increased.",
  },
  "f4-3.1-b14": {
    prompt: "You are asked to evaluate an application with a questionnaire. Arrange the work from preparation to result.",
    steps: { s1: "Identify the purpose of using the application", s2: "Build the questions for each criterion", s3: "Write a thank-you note at the end of the form", s4: "Give out the form to respondents", s5: "Analyse the answers received", s6: "Write the concluding statement" },
    explanation: "The product's purpose must be understood before the questions are built, and the form ends with a thank-you note. After respondents answer, the analysis comes first and then the conclusion.",
  },
  "f4-3.1-b15": {
    prompt: "The password is one word: the goal that a product is **easy to learn**, **works well** and **satisfies** users. What is the password?",
    accept: ["usability"],
    explanation: "Usability means users learn easily, get good results and are satisfied. The five design principles help a product reach this goal.",
  },
  "f4-3.1-b16": {
    prompt: "Two-colour lock: sort each feature into Likert Scale or Guttman Scale.",
    buckets: { li: "Likert Scale", gu: "Guttman Scale" },
    cards: { c1: "Sees how far users agree", c2: "Answers are circled on a number scale from 1 to 5", c3: "Dated 1932", c4: "Answers are marked Yes or No", c5: "Data that is clear, firm and consistent", c6: "Dated 1944" },
    explanation: "The Likert Scale measures the level of agreement with several number choices. The Guttman Scale gives only two choices so that the data is clear and firm.",
  },
  "f4-3.1-b17": {
    prompt: "This list shows the position of the \"Menu\" button in a travel application. Tap the line that breaks the principle of **consistency**.",
    lines: { "0": "Home page: Menu button at the top left corner", "1": "Hotel page: Menu button at the top left corner", "2": "Ticket page: Menu button at the bottom right corner", "3": "Payment page: Menu button at the top left corner", "4": "Help page: Menu button at the top left corner" },
    explanation: "The same element must stay in the same position. The Menu button on the Ticket page is moved for no reason, so the user's focus is disturbed.",
  },
  "f4-3.1-b18": {
    prompt: "After pressing \"Hantar\" (Send), an application shows \"Kod 0x7F\". Many users say they do not understand it. What is the best improvement?",
    options: { a: "Remove the message so that nothing is shown to the user", b: "Keep the message but move the \"Hantar\" button to another page", c: "Add more number codes so that the message becomes longer", d: "Show a meaningful message, such as \"Borang gagal dihantar\" (The form was not sent)" },
    explanation: "Feedback must mean something to the user. Without feedback they understand, users may repeat the same action and make mistakes.",
  },
  "f4-3.1.1-q01": {
    prompt: "Categorise each of the following cost-saving situations under the correct reason for the need for human-computer interaction.",
    buckets: { pembangunan: "Reducing Development Costs", "selepas-jualan": "Reducing After-Sales Costs" },
    cards: { c1: "Avoiding the implementation of extra features that users do not like when building software", c2: "Avoiding the production of inefficient product designs before the product is launched", c3: "Making sure that the product works perfectly so that users do not send it back to be repaired", c4: "Reducing demands for maintenance and repair of damage after a device is bought by a customer", c5: "Screening users' actual needs earlier so that no code is wasted on useless functions", c6: "Lowering the load on the customer service centre caused by complaints about product function failures on the market" },
    explanation: "Development costs are saved by avoiding building features that are disliked or inefficient from the start, whereas after-sales costs are reduced when the product works perfectly without needing to be sent back for repair.",
  },
  "f4-3.1.1-q02": {
    prompt: "Place each of the following example situations into the matching category of the need for human-computer interaction.",
    buckets: { pasaran: "Gaining Demand in the Market", produktiviti: "Increasing Productivity", sosial: "Social Computing" },
    cards: { c1: "Users like to buy applications that are safe, useful, long-lasting and enjoyable", c2: "Workers produce output from a set of input faster by using the system optimally", c3: "Websites create a space for communication between people and other people through computers", c4: "Products that have high usability continue to be the main choice of everyday buyers", c5: "An automatic counter system turns order input into useful receipt output within a few seconds", c6: "Friends from all over the world share information and keep in touch through online chat applications" },
    explanation: "High usability attracts market demand, converting input to output quickly and optimally increases productivity, whereas relationships between people through computers are social computing.",
  },
  "f4-3.1.1-q03": {
    prompt: "Compare the features of computer use and user interaction according to the era of computer technology development.",
    buckets: { awal: "Early Era of Computer Development", kini: "Present Era" },
    cards: { c1: "Only trained experts who had attended intensive training were able to operate computers", c2: "Computers were large, expensive and limited to the fields of industry and research", c3: "The majority of users from various levels of society use computers without intensive training", c4: "Devices are small, easily available and widely used in various fields", c5: "Interfaces use everyday life metaphors that are clear, intuitive and natural", c6: "Operating instructions were hard for the public to understand because there was no user-friendly graphical display" },
    explanation: "In the early era, computers were large, expensive and only operated by trained experts; now computers are small and have intuitive interfaces that are easy to use without intensive training.",
  },
  "f4-3.1.1-q04": {
    prompt: "Separate the following statements into valid reasons for the need for human-computer interaction and statements that contradict the concept of HCI.",
    buckets: { sah: "A Need for Human-Computer Interaction", percanggahan: "Not a Need for Human-Computer Interaction" },
    cards: { c1: "Developing activities and adding to human experience through the development of technology infrastructure", c2: "Making computers think and feel completely as well as the human brain", c3: "Creating a social interactive environment for relationships between people through websites", c4: "Requiring all members of the public to attend a programming course before using everyday applications", c5: "Optimising worker, technology and system resources so that output is produced faster", c6: "Removing human involvement in community communication by interacting with machines only" },
    explanation: "HCI is needed to improve productivity, the market, cost savings, human experience and social computing, not to make computers as great as the human brain or to make things difficult for the public.",
  },
  "f4-3.1.1-q05": {
    prompt: "Categorise each of the following descriptions of the basic concepts of Chapter 3 under the term 'Design' or 'Interaction'.",
    buckets: { rekabentuk: "Design", interaksi: "Interaction" },
    cards: { c1: "The layout of text and pictures on the home page of an application", c2: "The position of control buttons and navigation menus in a product", c3: "The human action of pressing buttons and choosing menus while using a product", c4: "A process of dialogue or activity carried out by the user to communicate with a computer", c5: "The choice of folder icons and the combination of background colours on a screen interface", c6: "The user's response of typing messages and uploading photos in a social application" },
    explanation: "According to the textbook, design is the arrangement of text, pictures, buttons and menus in a product, whereas interaction is the human action or dialogue while using the product.",
  },
  "f4-3.1.1-q06": {
    prompt: "What is meant by human-computer interaction?",
    options: { a: "The process, dialogue or activity carried out by humans to interact with a computer", b: "The static arrangement of text, pictures, buttons and menus in software", c: "A hardware network that connects two computer servers without users", d: "The process of converting high-level programming code into machine language" },
    explanation: "Human-computer interaction refers to the process, dialogue or activity carried out by humans to communicate and interact with a computer.",
  },
  "f4-3.1.1-q07": {
    prompt: "Why does the use of a 'folder' icon in a computer interface allow new users to understand its function straight away without intensive training?",
    options: { a: "Its design draws on aspects of everyday life that are clear, intuitive and natural", b: "The computer has been programmed to think the same way as the human brain", c: "The icon can only be accessed by experts in the fields of industry and research", d: "It removes all forms of interaction between the user and the operating system" },
    explanation: "HCI draws on aspects of everyday life (such as keeping paper documents in an office folder) so that interaction is clear, intuitive and natural for all levels of society.",
  },
  "f4-3.1.1-q08": {
    prompt: "A software development team identifies the features that users do not like early on and then drops those inefficient features before writing the full code. Which HCI need is met?",
    options: { a: "Reducing development costs", b: "Reducing after-sales costs", c: "Social computing", d: "Developing the infrastructure of a new area" },
    explanation: "Avoiding the implementation of features that users do not like and inefficient products while building a system will save and reduce development costs.",
  },
  "f4-3.1.1-q09": {
    prompt: "Which of the following is NOT a need for human-computer interaction?",
    options: { a: "Making computers as great as the human brain", b: "Gaining demand in the market", c: "Reducing after-sales costs", d: "Developing activities and adding to human experience" },
    explanation: "The six needs for HCI are gaining market demand, increasing productivity, reducing after-sales costs, reducing development costs, developing human activities and experience, and social computing, not making computers as great as the human brain.",
  },
  "f4-3.1.1-q10": {
    prompt: "How does the need for 'social computing' benefit users through the development of websites?",
    options: { a: "It creates a space for people to communicate with other people through computers", b: "It limits people so that they only interact with machines or computers alone", c: "It replaces all after-sales hardware repair centres with robots", d: "It prevents users from sharing issues or information online" },
    explanation: "In social computing, people do not only interact with computers, but also interact and form social relationships with other people through the use of computers.",
  },
  "f4-3.1.1-q11": {
    prompt: "What does **interaction design** make possible in an application?",
    options: { a: "Users communicate and interact with the application", b: "The computer thinks and decides by itself without any user action", c: "The application works without text, buttons or menus", d: "Only trained experts can operate the application" },
    explanation: "Interaction design connects users with a product. Simple displays and menus let people from all walks of life interact with an application.",
  },
  "f4-3.1.1-q12": {
    prompt: "A clinic application will be used by teenagers in the city and senior citizens in villages. What must the designer take into account?",
    options: { a: "Only the teenagers' views because they are more skilled", b: "The number of lines of code written by the programmer", c: "How users of different ages and settings accept it", d: "The brand of computer used at the clinic" },
    explanation: "A good design is accepted by users of many ages and settings, not just one group.",
  },
  "f4-3.1.1-q13": {
    prompt: "Each situation shows one reason why human-computer interaction is needed. Put each card under the correct reason.",
    buckets: { pro: "Increase productivity", jual: "Reduce after-sales cost", bina: "Reduce development cost" },
    cards: { c1: "A bank counter processes forms faster", c2: "A factory uses its workers and machines in the best way", c3: "Fewer smartwatches are sent back for repair", c4: "The service centre receives fewer faulty products", c5: "Features that users dislike are not built", c6: "The team avoids an inefficient product" },
    explanation: "Productivity means producing output faster with the best use of resources. After-sales cost is about repairing products, while development cost is about the features that are built.",
  },
  "f4-3.1.1-q14": {
    prompt: "Datuk Hamid understands at once that a rubbish bin icon is for deleting files, though nobody taught him. What quality does this interaction have?",
    options: { a: "Static", b: "Intuitive", c: "Random", d: "Biased" },
    explanation: "Interaction that is clear, intuitive and natural is easy to understand without training. The icon copies an everyday object, just like the folder icon.",
  },
  "f4-3.1.1-q15": {
    prompt: "When computers were first developed, in which fields could they be found?",
    options: { a: "Retail business and sport", b: "Primary schools and public libraries", c: "Entertainment and social media", d: "Industry and research" },
    explanation: "Computers at that time were large, expensive and operated only by trained experts. Today computers are small and used in many fields.",
  },
  "f4-3.1.1-q16": {
    prompt: "Look at an ATM. Sort each item into **Design** or **Interaction**.",
    buckets: { rb: "Design", in: "Interaction" },
    cards: { c1: "The arrangement of the menu on the main screen", c2: "The position of the \"Batal\" (Cancel) button on the right", c3: "The placing of a card picture in the middle of the display", c4: "The customer types a PIN", c5: "The customer chooses the amount of money", c6: "The customer presses the \"Selesai\" (Done) button" },
    explanation: "Design is the arrangement of text, pictures, buttons and menus. Interaction is what people do while using the product.",
  },
  "f4-3.1.1-q17": {
    prompt: "Aina in Johor discusses a school project with a friend in Sabah through a website. Which reason for interaction does this show?",
    options: { a: "Reducing after-sales cost", b: "Social computing", c: "Reducing development cost", d: "Getting demand in the market" },
    explanation: "Social computing lets people interact with other people through computers, not just with the machine.",
  },
  "f4-3.1.2-q01": {
    prompt: "Match each basic principle of interactive design with the correct description of its concept.",
    pairs: { p1: { left: "Consistency", right: "All elements stay in the same position, presentation and function on every interface" }, p2: { left: "Perceivability", right: "Interaction pointers or buttons are easy to recognise so that the application is used without hesitation" }, p3: { left: "Learnability", right: "The interface is easy to learn and easy to remember even after being used only once" }, p4: { left: "Predictability", right: "Users can guess what will happen in the process flow before using it" }, p5: { left: "Feedback", right: "The system gives a meaningful picture of the result of an action and prevents errors from being repeated" } },
    explanation: "The five basic principles of interactive design (consistency, perceivability, learnability, predictability and feedback) work together to achieve high usability.",
  },
  "f4-3.1.2-q02": {
    prompt: "Match each of the following situations of using interactive products with the most related interactive design principle.",
    pairs: { p1: { left: "Windows users feel awkward when the Close button on a MacBook is in the top left corner", right: "Consistency" }, p2: { left: "Users take time to find the new interaction buttons after the Facebook interface is updated", right: "Perceivability" }, p3: { left: "Users immediately remember how to operate the WhatsApp application after trying it only once", right: "Learnability" }, p4: { left: "Users can guess that a list of emoji will be displayed when they press the emotion icon in the chat area", right: "Predictability" }, p5: { left: "A 'loading' message display appears to show that the program is carrying out the user's instruction", right: "Feedback" } },
    explanation: "The textbook examples relate the position of the Close button to consistency, recognising new buttons to perceivability, how easy WhatsApp is to remember to learnability, the emotion icon to predictability, and the 'loading' status to feedback.",
  },
  "f4-3.1.2-q03": {
    prompt: "Match each element of a Likert Scale (1932) questionnaire with its meaning or role.",
    pairs: { p1: { left: "Scale 5", right: "Strongly Agree, which is the highest level of agreement" }, p2: { left: "Scale 4", right: "Agree" }, p3: { left: "Purpose of the Likert Scale", right: "Measures the user's level of agreement in graded steps" }, p4: { left: "Mean score for one item", right: "The total score of all respondents divided by the number of respondents" }, p5: { left: "Positive and negative items", right: "Give a balanced picture of product acceptance" } },
    explanation: "The Likert Scale measures the level of agreement in graded steps: scale 5 is Strongly Agree and scale 4 is Agree. The mean score of an item is the total score divided by the number of respondents, and a combination of positive and negative items gives a balanced picture. The textbook (page 322) uses 3 = Disagree, 2 = Strongly Disagree and 1 = Not Sure. Other forms may use a different arrangement, so the meaning of each number must be stated clearly.",
  },
  "f4-3.1.2-q04": {
    prompt: "Match the items in the usability questionnaire form for a social network application (Table 3.1) with the basic principle being evaluated.",
    pairs: { p1: { left: "Do all the navigation buttons change according to the chosen language and stay on the left side?", right: "Consistency" }, p2: { left: "The names and icons used on the navigation buttons are very easy to understand.", right: "Perceivability" }, p3: { left: "I understand this application easily and do not need to be taught many times to use it.", right: "Learnability" }, p4: { left: "When I press any button, I know which page will be displayed after that.", right: "Predictability" }, p5: { left: "The application lists nearby locations when I press the 'nearby places' button.", right: "Feedback" } },
    explanation: "Each item in the questionnaire form is built specifically to measure whether each basic principle of interactive design is followed from the user's perspective.",
  },
  "f4-3.1.2-q05": {
    prompt: "Match the elements for building and analysing an interactive product evaluation questionnaire with their roles.",
    pairs: { p1: { left: "Likert Scale (1932)", right: "Shows how far users agree with the product that was developed" }, p2: { left: "Guttman Scale (1944)", right: "Obtains evaluation data that is clear, firm and consistent, such as a Yes or No choice" }, p3: { left: "The principle most often marked 'YES'", right: "Shows the interactive design aspect that is most agreed with and effective" }, p4: { left: "The principle most often marked 'NO'", right: "Shows the aspect that is less effective and needs suggestions for improvement" } },
    explanation: "The choice of scale determines the form of data obtained, whereas the analysis of how often 'YES' and 'NO' are answered becomes the basis for the summary and improvement of the product.",
  },
  "f4-3.1.2-q06": {
    prompt: "Danial inserts his ATM card, PIN number and the amount of money he wants to withdraw. After several minutes, no money comes out and the ATM screen does not display any message. Which design principle has most clearly not been followed?",
    options: { a: "Feedback", b: "Consistency", c: "Learnability", d: "Perceivability" },
    explanation: "The ATM fails to give meaningful feedback about the transaction status or the cause of the failure (for example an insufficient balance or the machine running out of money), which confuses the user.",
  },
  "f4-3.1.2-q07": {
    prompt: "What is the main purpose of an evaluator choosing the Guttman Scale (1944) when preparing a product usability questionnaire form?",
    options: { a: "To obtain data that is clear, firm and consistent through choices such as Yes or No", b: "To measure five levels of the user's emotions from Not Sure to Strongly Agree", c: "To replace the need to write a summary statement after the questionnaire is finished", d: "To allow respondents to draw free storyboard sketches without any questions" },
    explanation: "The Guttman Scale (1944) uses dichotomous answer choices such as Yes (✓) and No (✗) to obtain data that is clear, firm and consistent.",
  },
  "f4-3.1.2-q08": {
    prompt: "After deciding on the answer scale to be used, how many questions does the textbook recommend for each criterion measured in a questionnaire?",
    options: { a: "At least five questions", b: "Exactly one question only", c: "A maximum of two short questions", d: "At least twenty-five questions" },
    explanation: "The textbook recommends that evaluators build at least five questions for one criterion being measured, covering positive and negative values to get an overall picture of acceptance.",
  },
  "f4-3.1.2-q09": {
    prompt: "Which of the following practices matches the features of building a good usability questionnaire?",
    options: { a: "Providing items that are clear, unbiased and cover positive and negative values", b: "Writing very long-winded question sentences so that the product's weaknesses are obviously shown", c: "Including only positive questions so that the evaluation result reaches 100% agreement", d: "Using unfamiliar technical terms to confuse the target group of respondents" },
    explanation: "A good questionnaire has clear answer spaces, suits the respondents, is unbiased, covers positive and negative values, avoids long-winded sentences and states the end of the questions together with a note of thanks.",
  },
  "f4-3.1.2-q10": {
    prompt: "A system that fails to follow this principle will display an interface in which the positions and functions of elements keep changing, which disturbs the user's focus. What is the principle?",
    options: { a: "Consistency", b: "Predictability", c: "Learnability", d: "Feedback" },
    explanation: "The principle of consistency makes sure that all elements stay uniform in position, presentation and function so that the user's focus is not disturbed.",
  },
  "f4-3.1.2-q11": {
    prompt: "A designer receives feedback from users about an application. What is the feedback used for?",
    options: { a: "Replacing the other four design principles", b: "Deciding which programming language the team uses", c: "Improving the interaction design that has been made", d: "Reducing the number of users of the application" },
    explanation: "Feedback gives a true picture of the interaction design. Designers use it to make improvements.",
  },
  "f4-3.1.2-q12": {
    prompt: "Why must every interactive product that is developed be evaluated?",
    options: { a: "So that users need not know the purpose of the product", b: "So that the product never needs improving again", c: "So that the product can be sold at a high price", d: "So that the product satisfies its users" },
    explanation: "Evaluation shows whether a product meets users' needs. The results are used so that the product can satisfy its users.",
  },
  "f4-3.1.2-q13": {
    prompt: "Which two things must be considered when producing a questionnaire?",
    options: { a: "How to build the questions and form the answer choices", b: "How to sketch a storyboard and choose background colours", c: "How to write code and compile a program", d: "How to work out averages and draw the evaluation pie chart" },
    explanation: "The evaluator must plan the questions and the form of the answer choices, either a Likert Scale or a Guttman Scale. Averages and pie charts come after the answers are collected.",
  },
  "f4-3.1.2-q14": {
    prompt: "Match each feature of a train ticket machine with the design principle it shows.",
    pairs: { p1: { left: "The \"Kembali\" (Back) button is always at the bottom left", right: "Consistency" }, p2: { left: "First-time users spot the \"Beli\" (Buy) button easily", right: "Perceivability" }, p3: { left: "Passengers remember how to buy a ticket after one try", right: "Learnability" }, p4: { left: "Passengers can guess the display after pressing \"Destinasi\" (Destination)", right: "Predictability" }, p5: { left: "The message \"Tiket sedang dicetak\" (Ticket is being printed) is shown", right: "Feedback" } },
    explanation: "A fixed position shows consistency, and an easily spotted button helps perceivability. Remembering after one use is learnability, guessing the display is predictability, and a status message is feedback.",
  },
  "f4-3.1.2-q15": {
    prompt: "Twenty users evaluated an application. Based on the table below, which principle is the **least effective**?",
    options: { a: "Consistency", b: "Learnability", c: "Feedback", d: "Predictability" },
    explanation: "A less effective principle is one marked \"Tidak\" (No) many times. Feedback has 14 \"Tidak\" answers, the most, so it needs improving.",
  },
  "f4-3.1.2-q16": {
    prompt: "The textbook sets a minimum number of questions for each criterion in a questionnaire. What is the **minimum** number of questions to measure 3 criteria?",
    explanation: "Each criterion needs at least five questions. For three criteria the minimum is 3 × 5 = 15 questions.",
  },
  "f4-3.1.2-q17": {
    prompt: "When are the interaction design principles said to be successfully met?",
    options: { a: "When users understand the interface at once and use it easily", b: "When users must be taught again and again to use the interface", c: "When only one of the five principles is used in the system", d: "When the button positions change every time the application opens" },
    explanation: "The five principles work together. Success is seen when users can understand and use the interface easily, efficiently and comfortably.",
  },
  "f4-3.2-b01": {
    prompt: "Company Y wants to develop a graphical interface for an automatic water vending machine that displays the money inserted, the price of the water and the change. Arrange the development steps according to the interaction design process.",
    steps: { s1: "Set the system's objectives and identify the target users' needs for money input, choice of water and display of the change receipt", s2: "Draw a flowchart and produce at least two storyboard sketches of alternative designs", s3: "Develop a user-friendly graphical interface display prototype in a Java environment", s4: "Test the prototype with the target users using an evaluation instrument, analyse the percentages and suggest improvements" },
    explanation: "Following the interaction design process, development starts with setting the objectives/requirements, followed by alternative designs (flowchart & storyboard), building the Java prototype, and evaluation testing with users.",
  },
  "f4-3.2-b02": {
    prompt: "Arrange the steps for producing a display prototype for the 'Cylinder Volume Calculation Program' using Java NetBeans.",
    steps: { s1: "Create a new jForm and insert a Swing Containers Panel titled 'Cylinder Volume Calculation Program' in the centre", s2: "Drag and drop the jLabel, jTextField and jButton components for Radius, Height, Volume and the 'Calculate', 'Reset' and 'Exit' buttons onto the panel", s3: "Select the Volume jTextField and disable the editable property in the Properties window", s4: "Run the jForm and test that the user cannot type in the Volume output field" },
    explanation: "Components can only be placed after the jForm/jPanel container exists, the editable property can only be disabled after the Volume jTextField has been placed, and testing is done after all the settings are complete. The order of jLabel, jTextField and jButton among themselves is free, which is why all three are combined in one step.",
  },
  "f4-3.2-b03": {
    prompt: "Match each Java Swing NetBeans component with its exact role in the 'Two Number Calculation Program' prototype.",
    pairs: { p1: { right: "The main frame container that holds the centred program title and the screen background" }, p2: { right: "Displays static text such as 'Number 1', 'Operation', 'Number 2', 'Answer' and '='" }, p3: { left: "jTextField (editable enabled)", right: "The text field space where the user types in the first number and second number data" }, p4: { left: "jTextField (editable disabled)", right: "The output space that displays the dynamic answer without the user being able to change it" }, p5: { right: "An interactive control button for choosing a mathematical operation, Reset or Exit" } },
    explanation: "Each Swing component has a specific role to separate the layout container, static text, input fields, protected output field and action buttons.",
  },
  "f4-3.2-b04": {
    prompt: "When developing alternative designs, sort the following items into the subcomponents 'Conceptual Design' or 'Physical Design'.",
    buckets: { konsep: "Conceptual Design", fizikal: "Physical Design" },
    cards: { c1: "Producing a conceptual model that explains what the product can do", c2: "Determining the overall picture of the product's features and main service flow", c3: "Setting the title text to use the Calibri font, 16pt, bold and blue", c4: "Choosing a dark grey background colour and light blue control buttons", c5: "Determining the icon design, audio effects, images and menu layout on the interface", c6: "Outlining the idea of the app's role as a basic calculation aid for primary school pupils" },
    explanation: "Conceptual design focuses on the model of functions, the features and a picture of what the product does, while physical design details the colours, fonts, audio, images, menus and icons on the interface.",
  },
  "f4-3.2-b05": {
    prompt: "Choose THREE purposes of producing a display prototype and screen design as stated in the textbook.",
    options: { a: "As a starting point for building an actual display and screen design", b: "As an artefact that is analysed to allow designers to study and solve problems", c: "As an example that allows designers to produce a better display", d: "As an absolute replacement so that target users do not need to be involved in the evaluation at all", e: "To make sure the iteration process is completely eliminated from the first sketch" },
    explanation: "A prototype serves as a starting point for building the actual screen, an artefact for studying and solving problems in the prototype, and a reference example towards a better display.",
  },
  "f4-3.2-b06": {
    prompt: "Choose THREE suggestions for improvement put forward as a result of the quantitative evaluation analysis of the 'Two Number Calculation Program'.",
    options: { a: "Add other mathematical operation buttons such as square and square root according to the user's level", b: "Use more harmonious colours, namely a combination of pastel colours, in the screen display", c: "Build the choice of operations using components such as a drop-down menu, radio button or check box", d: "Re-enable the editable property on the answer box so that students can type their own answers", e: "Put the Exit button back in between the add and subtract buttons without a label" },
    explanation: "The textbook's three suggestions for improvement are adding operations (square/square root), using a harmonious pastel colour combination, and using a drop-down menu, radio button or check box option.",
  },
  "f4-3.2-b07": {
    prompt: "The final evaluation of the prototype was carried out on 5 teachers and 20 students. If 24 respondents marked 'Yes' for the item 'There were no technical problems while using this program', what is the percentage of 'Yes' for this item? (Write the number only, without the % symbol)",
    explanation: "Total number of respondents = 5 + 20 = 25 people. Percentage of 'Yes' = (24 / 25) × 100% = 96%.",
  },
  "f4-3.2-b08": {
    prompt: "A quantitative evaluation report covers 4 screen design criteria with 'Yes' percentages of 80%, 90%, 95% and 95% respectively. Calculate the overall average 'Yes' percentage for the four criteria. (Write the number only, without the % symbol)",
    explanation: "Average 'Yes' percentage = (80 + 90 + 95 + 95) / 4 = 360 / 4 = 90%.",
  },
  "f4-3.2-b09": {
    prompt: "A student prepared a list of Java NetBeans component Properties settings for the 'Two Number Calculation Program' prototype. Tap the ONE line that contains an interface setting mistake.",
    lines: { "0": "jPanel1: border.title = \"Two Number Calculation Program\", justification = Center", "1": "jLabel1: text = \"Number 1\"", "4": "jTextField3 (Answer): text = \"\", editable = true", "5": "jButton5: text = \"Reset\", background = Light Blue" },
    explanation: "On line 5, the editable property of jTextField3 (the Answer box) should be set to false (disabled) so that the answer value cannot be changed by the user.",
  },
  "f4-3.2-b10": {
    prompt: "While building a screen display evaluation instrument for the 'Cylinder Volume Calculation Program', a student included a question about the respondent's favourite printer brand at home. Which step in building the instrument has been broken?",
    options: { a: "Every question must focus on the scope and functions found on the screen display", b: "An evaluation instrument is not allowed to use Yes and No answer choices", c: "User profile details such as age and gender are not allowed at all in the form", d: "The target users can only consist of one respondent" },
    explanation: "The second step in building an evaluation instrument states that every question created must focus only on matters within the scope and functions found on the screen display.",
  },
  "f4-3.2-b11": {
    prompt: "On the screen display of an automated teller machine (ATM), which element is an example of 'dynamic information'?",
    options: { a: "The current account balance that is updated and displayed after money is withdrawn", b: "The bank's official logo that stays fixed in the top corner of the screen at all times", c: "The sticker with the emergency helpline number on the body of the ATM", d: "The fixed label title 'Please Select a Language' on the welcome screen" },
    explanation: "The current account balance changes during the interaction session according to the user's transactions, and that change needs to be displayed back to the user, which makes it dynamic information.",
  },
  "f4-3.2-b12": {
    prompt: "The design lab door asks for five matches. Match each term with its description.",
    pairs: { p1: { left: "Alternative design", right: "Several different ideas for the same needs" }, p2: { left: "Storyboard", right: "Sketches that show the product's work flow" }, p3: { left: "Prototype", right: "An early picture of the product to study and test" }, p4: { left: "Evaluation", right: "Finding out the usability and acceptance of a product" }, p5: { left: "Iteration", right: "Repeating the process because the first design has mistakes" } },
    explanation: "Alternative ideas are sketched in storyboards, then turned into a prototype for evaluation. Iteration happens when the results are used to improve the design.",
  },
  "f4-3.2-b13": {
    prompt: "Your team is planning the \"Program Isi Padu Silinder\" (Cylinder Volume Program). Sort each function into **main function** or **extra function**.",
    buckets: { ut: "Main function", tb: "Extra function" },
    cards: { c1: "Take the radius and height as input", c2: "Work out the volume of the cylinder", c3: "Show the answer", c4: "Reset to clear the input values", c5: "Exit the program" },
    explanation: "The main functions solve the user's problem: input, calculation and showing the answer. Reset and Exit only make the program easier to use, so both are extra functions.",
  },
  "f4-3.2-b14": {
    prompt: "Evaluator's mission: choose ALL the questions that measure **evaluation criteria** of a product.",
    options: { a: "How many mistakes did users make?", b: "Is the product attractive?", c: "How old is the head programmer?", d: "Does the product match the needs?", e: "What brand is the printer in the designer's office?", f: "Where does the team hold its meetings?" },
    explanation: "Evaluation measures a product through the user's experience, such as mistakes, appeal and match with needs. Facts about the development team do not show how usable the product is.",
  },
  "f4-3.2-b15": {
    prompt: "The safe code is a percentage. In the final evaluation, 4 of 5 teachers and 17 of 20 pupils answered \"Ya\" (Yes). What is the **overall percentage** of \"Ya\" answers?",
    explanation: "Combine the two groups first: 4 + 17 = 21 \"Ya\" answers from 5 + 20 = 25 people. Then 21 ÷ 25 × 100 = 84%.",
  },
  "f4-3.2-b16": {
    prompt: "The prototype \"Kira Jarak\" (Calculate Distance) is opened, but one input box already contains strange text. Tap the `Properties` setting line that has not been corrected.",
    lines: { "0": "jLabel1      text = \"Laju\" (Speed)", "1": "jLabel2      text = \"Masa\" (Time)", "4": "jButton1     text = \"Kira\" (Calculate)" },
    explanation: "A text field takes input, so its original name must be cleared in the `text` field. `jTextField2` still shows its own name to users.",
  },
  "f4-3.2-b17": {
    prompt: "Prototype version 1 is ready but still has weaknesses. Arrange one round of **iteration** to produce version 2.",
    steps: { s1: "Users try prototype version 1", s2: "Users comment on its weaknesses", s3: "The designer analyses the comments received", s4: "The designer changes the prototype into version 2", s5: "Users evaluate prototype version 2" },
    explanation: "Comments can only come after users try the prototype. They are analysed and used to improve the prototype, then the new version is evaluated again.",
  },
  "f4-3.2-b18": {
    prompt: "The team has agreed on what the application can do. Today they are choosing the background colour, icons and button sounds. Which part of design are they working on?",
    options: { a: "Conceptual design", b: "Heuristic evaluation", c: "Requirements analysis", d: "Physical design" },
    explanation: "Physical design decides details such as colour, audio, images, menus and icons. Conceptual design explains what the product can do.",
  },
  "f4-3.2.1-q01": {
    prompt: "Arrange the four basic activities in the interaction design process in the correct order of execution.",
    steps: { s1: "Identify the interaction requirements", s2: "Develop alternative designs", s3: "Build an interaction prototype", s4: "Evaluate the interaction design of the product" },
    explanation: "The interaction design process starts with identifying the interaction requirements, followed by developing alternative designs, building an interaction prototype, and evaluating the product design.",
  },
  "f4-3.2.1-q02": {
    prompt: "Arrange the steps for carrying out the case study 'Program Mengira Dua Nombor' (Program for Calculating Two Numbers) in the order of the interaction design process carried out in the textbook.",
    steps: { s1: "Analyse the needs of Year 3 pupils and list the main functions of mathematical operations and the additional functions Reset/Keluar (Exit)", s2: "Prepare at least two storyboard sketches, namely Alternative Design 1 and Alternative Design 2", s3: "Distribute the alternative sketches to 20 users (teachers and pupils) to choose the best design and collect comments", s4: "Improve Alternative Design 2 based on user comments to produce the actual screen prototype", s5: "Build a screen display evaluation instrument and carry out the final evaluation with 5 teachers and 20 pupils" },
    explanation: "The development of 'Program Mengira Dua Nombor' goes through analysing the needs of Year 3 pupils, preparing two alternative sketches, selection & comments by 20 respondents, improving the prototype, and the final evaluation.",
  },
  "f4-3.2.1-q03": {
    prompt: "Arrange the steps for building and using a screen display and design evaluation instrument in the fourth phase of the interaction design process.",
    steps: { s1: "Determine the target users who will be given a trial to evaluate the screen display", s2: "Build questionnaire questions that focus only on the scope and functions available in the screen display", s3: "Determine the type of feedback that users can give, such as Yes/No or a Likert Scale", s4: "Distribute the questionnaire forms to the target users after they have tried the screen display, then collect the answers" },
    explanation: "The target users are determined first because the questions and scale depend on who the respondents are. The questions (only within the scope of the screen functions) and the type of feedback can be determined in either order, because subtopic 3.1.2 also chooses the scale before building the questions. The forms are only distributed after the questions and scale are ready.",
  },
  "f4-3.2.1-q04": {
    prompt: "Arrange the sequence of user interactions in 'Program Mengira Dua Nombor' (Program for Calculating Two Numbers) to complete one calculation and clear the input fields again.",
    steps: { s1: "Enter the first number value in Text Box 1 (Number 1) and the second number in Text Box 2 (Number 2)", s2: "Click one of the control buttons for the desired mathematical operation (+, –, × or ÷)", s3: "View the calculation result displayed automatically in Text Box 3 (Answer)", s4: "Click the additional function button 'Reset' to reset the existing input values to null" },
    explanation: "The storyboard workflow requires the input of two numbers first, followed by clicking an operator to display the answer immediately, and clicking Reset to clear the fields again.",
  },
  "f4-3.2.1-q05": {
    prompt: "Arrange the sequence of activities when identifying interaction requirements (the first phase) for a new application project.",
    steps: { s1: "Identify the target user group and the issue or goal of the product to be built", s2: "Collect feedback on the target users' needs through survey forms, questionnaires or interviews", s3: "Analyse the survey findings to identify the activities that users need most", s4: "Record the main functions and additional functions of the product in a Requirements Analysis Table" },
    explanation: "In the phase of identifying interaction requirements, the designer determines the target and goal first in order to know who needs to be surveyed, then collects the survey, analyses the findings, and finally records the main and additional functions in the Requirements Analysis Table. Studying existing products also helps and can be done at any time in this phase.",
  },
  "f4-3.2.1-q06": {
    prompt: "The phase of developing alternative designs is divided into conceptual design and physical design. What is the main focus of 'physical design'?",
    options: { a: "Detailed particulars of the interface such as colours, audio, images, typeface, menu design and icons", b: "A general conceptual model that explains the abstract purpose of the product without touching on the visual elements of the screen", c: "Calculating the final percentage after the finished product has been fully implemented for the public", d: "Determining the selling price and marketing strategy of hardware in computer shops" },
    explanation: "Conceptual design explains the conceptual model and what the product can do, whereas physical design emphasises the detailed particulars of the interface such as colours, audio, images, menus and icons.",
  },
  "f4-3.2.1-q07": {
    prompt: "One of the three important key phrases in interaction design states that 'iteration cannot be avoided'. Why is this so?",
    options: { a: "The first design is rarely perfect, so it is improved repeatedly according to user feedback", b: "Designers must change the target user group every time a test is carried out so that the data is always different", c: "Computer software does not allow files to be saved if only one version of the design is produced", d: "So that development costs can be multiplied to the maximum level" },
    explanation: "Designers rarely get a perfect solution on the first attempt; therefore, the design process is repeated (iteration) based on feedback from user evaluation.",
  },
  "f4-3.2.1-q08": {
    prompt: "Referring to the Requirements Analysis Table for 'Program Mengira Dua Nombor' (Program for Calculating Two Numbers) (Table 3.3), which of the following pairs are 'additional / special function activities' included in the product?",
    options: { a: "A Reset button to clear the input and a Keluar (Exit) button to exit the system", b: "Entering the input of two numbers, choosing an operator and displaying the result of an addition operation", c: "Connecting the program directly to the Google.com search engine", d: "Automatically printing certificates of appreciation for Year 3 pupils" },
    explanation: "The main functions are inputting two numbers, choosing a mathematical operator and displaying the answer, whereas the additional/special functions are the Reset button and the Keluar (Exit) button.",
  },
  "f4-3.2.1-q09": {
    prompt: "Why do developers often sketch interaction prototypes on paper at the early stage rather than developing them straight away using software?",
    options: { a: "It is faster and can reduce the cost and time needed to identify problems early", b: "Because software prototypes do not allow any use of colours or buttons", c: "So that target users cannot give any comments on the design", d: "Because the Java programming language does not support building graphical interfaces" },
    explanation: "A prototype does not necessarily have to be built using software; paper sketches are faster and save cost and time in detecting design weaknesses at an early stage.",
  },
  "f4-3.2.1-q10": {
    prompt: "What are the three main problems that will arise if screen display design is NOT given attention during system development?",
    options: { a: "User productivity falls, the time needed to learn the system increases and the error rate rises", b: "CPU processing speed increases, storage space is saved and syntax errors are eliminated", c: "Navigation becomes too easy, learning is sped up and input mistakes are reduced", d: "It prevents the use of the Likert Scale, deletes the database and cuts off the Internet connection" },
    explanation: "When screen design is neglected, user productivity falls, the time needed to learn the system gets longer, and the error rate while using the system rises.",
  },
  "f4-3.2.1-q11": {
    prompt: "A designer suggests three different screen ideas for a canteen application. All three meet the same user needs. What is this work called?",
    options: { a: "Alternative designs", b: "Quantitative evaluation", c: "Final product", d: "Dynamic information" },
    explanation: "Alternative designs are several different design ideas that all still meet the needs already identified.",
  },
  "f4-3.2.1-q12": {
    prompt: "Hafiz is short of ideas for alternative designs of his music application. Which source can help him **generate ideas**?",
    options: { a: "Sales percentages of the unfinished application", b: "Syntax errors shown by the compiler", c: "Looking at competing music applications", d: "The deadline set by the client" },
    explanation: "Design ideas can come from competitors' products, earlier versions of a similar system, and the designer's own inspiration and creativity.",
  },
  "f4-3.2.1-q13": {
    prompt: "Mei Ling's team wants to understand the work flow of an application before building it, from the first screen to the answer screen. What should they produce?",
    options: { a: "A pie chart", b: "A Likert Scale", c: "A sales report", d: "A storyboard" },
    explanation: "A storyboard shows screen sketches in order, so the product's work flow is easy to understand. Pie charts and Likert Scales are used during evaluation.",
  },
  "f4-3.2.1-q14": {
    prompt: "What does **interaction prototype** mean?",
    options: { a: "The finished product that has been sold to the public", b: "An early picture of the product so that it can be studied and tested", c: "A list of users who answered the questionnaire", d: "A report on user satisfaction percentages written after the final evaluation" },
    explanation: "An interaction prototype is an early picture of the product to be developed. Users can try it before the real product is released.",
  },
  "f4-3.2.1-q15": {
    prompt: "You have finished a prototype of a library application. When is the right time to get user feedback on the prototype?",
    options: { a: "Before the real product is released to the public", b: "After all users have bought the real product", c: "Before the users' needs are identified", d: "After the real product is no longer used" },
    explanation: "Early feedback lets problems be found and fixed in the prototype. Fixing a product that is already released is harder.",
  },
  "f4-3.2.1-q16": {
    prompt: "What is the process of finding out the **usability** and **acceptance** of a product by users?",
    options: { a: "Iteration", b: "Programming", c: "Evaluation", d: "Advertising" },
    explanation: "Evaluation finds out whether a product is easy to use and accepted by users. Iteration means repeating the process to improve the design.",
  },
  "f4-3.2.1-q17": {
    prompt: "You are evaluating a food ordering application. Which data is most suitable as an **evaluation criterion**?",
    options: { a: "The number of lines of code written by the programmer", b: "The number of mistakes users make while ordering", c: "The number of meetings attended by the team", d: "The number of pencils used for sketching" },
    explanation: "Evaluation measures the user's experience with the product. Example criteria are the number of user mistakes, whether it is attractive, and whether it matches the needs.",
  },
  "f4-3.2.1-q18": {
    prompt: "Interaction design refers to the process of designing ...",
    options: { a: "the electronic circuits inside a computer", b: "advertisements to sell a piece of software", c: "a work schedule for the software developers", d: "the structure or flow of a program" },
    explanation: "Interaction design decides the structure of a program and how it flows when used. The process goes through four activities, from requirements to evaluation.",
  },
  "f4-3.2.1-q19": {
    prompt: "Four teams explain how they work. Which team does **NOT** follow the three keywords of interaction design?",
    options: { a: "Team Q focuses on users' evaluation of the prototype", b: "Team R writes down and agrees on the users' goals", c: "Team P thinks the first design is already perfect", d: "Team S repeats the process to fix design mistakes" },
    explanation: "The three keywords are focusing on users, agreeing on the users' goals, and iteration. Iteration is needed because the first design is sure to have mistakes.",
  },
  "f4-3.2.1-q20": {
    prompt: "The storyboard sketches have been evaluated and improved. Then a **final evaluation** is carried out. What do users evaluate at this stage?",
    options: { a: "The list of problems before any sketch was made", b: "Two paper sketches that have no comments yet", c: "The price of the software the designer used for sketching", d: "The product that has been built with computer software" },
    explanation: "The sketches are evaluated first so that the design can be improved. The final evaluation is done on the product already implemented with computer software.",
  },
  "f4-3.2.1-q21": {
    prompt: "You are developing a book reservation application. Arrange the work from sketches to the final evaluation.",
    steps: { s1: "Sketch two different storyboards", s2: "Give out the sketches so that users choose and comment", s3: "Choose the sketch with the highest percentage", s4: "Improve the chosen sketch based on the comments", s5: "Build the screens with computer software", s6: "Carry out the final evaluation with users" },
    explanation: "Users first choose and comment on the sketches, then the chosen sketch is improved. The final evaluation can only happen after the screens are built with software.",
  },
  "f4-3.2.1-q22": {
    prompt: "A program converts a measurement from feet to metres. Arrange the actions so that the user gets the answer and then clears the screen.",
    steps: { s1: "The user types a value in feet", s2: "The user clicks the \"Tukar\" (Convert) button", s3: "The program works out the value in metres", s4: "The answer is shown in the output box", s5: "The user clicks the \"Reset\" button" },
    explanation: "The main functions of the program are taking input, calculating and showing the answer. Reset is an extra function that clears the existing input.",
  },
  "f4-3.2.2-q01": {
    prompt: "Arrange the five main steps for producing the display prototype of the 'Two Number Calculation Program' using the Java NetBeans software in the order given in the textbook.",
    steps: { s1: "Select jForm, draw a Swing Containers Panel, set the Title 'Two Number Calculation Program' in the centre and colour the background grey", s2: "Drag and drop the jLabel components and change the text to Number 1, Operation, Number 2, Answer and the symbol '='", s3: "Drag and drop the jTextField components, clear the original text and disable the editable property on jTextField3 (the answer box)", s4: "Adjust the size of all the text fields as set out in the storyboard sketch", s5: "Drag and drop the jButton components, change the labels to the operation symbols and Reset/Exit, and colour the button backgrounds blue" },
    explanation: "The build order in NetBeans starts with the jForm/jPanel container, followed by the static labels (jLabel), the text fields (jTextField), adjusting the field sizes, and finally the control buttons (jButton).",
  },
  "f4-3.2.2-q02": {
    prompt: "Arrange the steps for configuring the text field component 'jTextField3' (the answer box) in the Properties window in Java NetBeans.",
    steps: { s1: "Drag and drop the third 'jTextField' Swing Control to the answer box position on the jForm", s2: "Open the Properties window for the selected jTextField3 object", s3: "Delete the default text value 'jTextField3' in the 'text' property field so that the box looks empty", s4: "Untick the 'editable' property so that the user cannot change the answer value" },
    explanation: "For the answer output box (jTextField3), the original text is cleared and the editable property is disabled so that the user cannot type in or alter the calculation result. Both properties are in the same Properties window, so they can be set in either order.",
  },
  "f4-3.2.2-q03": {
    prompt: "Arrange the logic of the event handler when the user presses the add button '+' (jButton1) in the 'Two Number Calculation Program' prototype.",
    steps: { s1: "Read the input string from jTextField1 and convert it to the first number value", s2: "Read the input string from jTextField2 and convert it to the second number value", s3: "Carry out the addition operation on the two numbers", s4: "Display the sum as dynamic information in the jTextField3 text field" },
    explanation: "When the operation button is clicked, the program reads both input jTextField values, processes the sum, and displays the dynamic output in jTextField3. The first and second numbers can be read in either order, as long as both are read before the addition.",
  },
  "f4-3.2.2-q04": {
    prompt: "Arrange the sequence of actions that takes place when the user clicks the 'Reset' control button on the screen prototype.",
    steps: { s1: "The system detects the user's click on the 'Reset' control button component", s2: "Set the contents of jTextField1 (Number 1) and jTextField2 (Number 2) back to empty", s3: "Clear the previous answer value currently displayed in jTextField3", s4: "Return the interface to a state where it is ready to accept a new pair of numbers" },
    explanation: "The function of the Reset button is to clear all existing input and output values so that the user can easily start a new calculation. The input boxes and the answer box can be cleared in either order.",
  },
  "f4-3.2.2-q05": {
    prompt: "Arrange the steps from choosing the Alternative Design 2 sketch to the final evaluation of the 'Two Number Calculation Program' prototype, based on the respondents' comments on the storyboard sketches.",
    steps: { s1: "Choose Alternative Design 2 because it received the highest percentage of votes, which is 70%", s2: "Modify the Alternative 2 sketch according to the respondents' comments: dark grey background, centred title, brightly coloured text box borders, and the 'Reset' and 'Exit' buttons set apart and coloured light blue", s3: "Build the actual screen prototype in Java NetBeans based on the improved sketch", s4: "Carry out the final evaluation of the prototype with teachers and students using the screen display evaluation instrument" },
    explanation: "Alternative 2 is chosen because it received 70%, then its sketch is modified according to the respondents' comments (dark grey background and centred title, brightly coloured text box borders, Reset/Exit buttons set apart and coloured light blue). Only then is the prototype built in NetBeans and evaluated with users.",
  },
  "f4-3.2.2-q06": {
    prompt: "Why must the 'editable' box for the jTextField3 component in the Properties window be disabled when building the 'Two Number Calculation Program' prototype?",
    options: { a: "So that the answer data in the output box cannot be changed manually by the user", b: "So that the background colour of the jForm form changes to grey automatically", c: "So that the jTextField3 component turns into a jButton control button", d: "So that the user can type both input numbers at the same time in the answer box" },
    explanation: "Disabling the editable property on jTextField3 ensures that the answer box only displays the system's calculation result and cannot be altered by the user.",
  },
  "f4-3.2.2-q07": {
    prompt: "There are two types of information display, namely static information and dynamic information. Which is a correct pair of examples on the 'Two Number Calculation Program' screen?",
    options: { a: "Static information: the label text 'Number 1'; Dynamic information: the calculated result value in the 'Answer' box", b: "Static information: the calculated result value that keeps changing; Dynamic information: the fixed title of the program", c: "Both the title label and the calculated result value are static information because they are on the same screen", d: "Dynamic information refers to the text on a questionnaire sheet printed before the test begins" },
    explanation: "Static information does not change during the interaction session (such as the label text 'Number 1'), while dynamic information changes according to user interaction and needs to be displayed again (such as the answer).",
  },
  "f4-3.2.2-q08": {
    prompt: "Why did respondents suggest that the 'Reset' and 'Exit' control buttons be separated from the operation control buttons '+', '–', '×' and '÷'?",
    options: { a: "To avoid the Reset/Exit buttons being pressed by accident when choosing an operator", b: "Because the Java NetBeans software prevents six jButton components from being arranged in one row", c: "So that the 'Reset' and 'Exit' buttons are hidden from Year 3 pupils who are not yet skilled at using them", d: "To force the user to close the program every time one addition operation is finished" },
    explanation: "Separating the system action buttons (Reset/Exit) from the group of mathematical operation buttons improves visual clarity and reduces user mistakes.",
  },
  "f4-3.2.2-q09": {
    prompt: "Why are screen designers advised not to use colour excessively and not to link important meaning to colour alone (such as red meaning hot)?",
    options: { a: "Users who are colour blind find it hard to understand meaning that is conveyed only through colour", b: "A coloured display will cause the Java code to fail to compile in NetBeans", c: "Because colours other than black and white are strictly forbidden in all educational software", d: "The use of colour will turn all static information into dynamic information" },
    explanation: "Relying on colour alone to convey meaning or using colour excessively harms usability, especially for users who have vision problems.",
  },
  "f4-3.2.2-q10": {
    prompt: "Which Swing Control component in Java NetBeans is used to show short text or a small icon together with text without allowing keyboard input?",
    explanation: "The JLabel component is used specifically to show short text, a small image icon, or a combination of an icon and text on an interface form.",
  },
  "f4-3.2.2-q11": {
    prompt: "A prototype is evaluated and improved again and again. Until when does this process go on?",
    options: { a: "Until the prototype is accepted by the target users", b: "Until every colour has been used on the screen", c: "Until the prototype has at least ten buttons", d: "Until the first paper sketch is finished" },
    explanation: "A prototype is an early picture of a product. It is evaluated and improved again and again until the target users can accept it.",
  },
  "f4-3.2.2-q12": {
    prompt: "Farid's group has no computer today, but they need to show a screen prototype to their teacher. What should they do?",
    options: { a: "Wait for software because a prototype must be built with software", b: "Sketch the screen on paper or cardboard", c: "Hand in an evaluation report without any sketch", d: "Send only a list of the target users' names" },
    explanation: "A prototype does not have to be built with software. Paper, cardboard, electronic pictures and simulation videos can also be used.",
  },
  "f4-3.2.2-q13": {
    prompt: "What is **NetBeans** used for when making a prototype?",
    options: { a: "Printing questionnaire forms for respondents", b: "Working out the percentages of respondents' answers automatically", c: "Finding competitors' products on the Internet", d: "Building screen prototypes in the Java language" },
    explanation: "NetBeans is a platform for the Java programming language. Users can drag and drop components to build a screen display.",
  },
  "f4-3.2.2-q14": {
    prompt: "You have started a new project in NetBeans. Arrange the steps to place the label \"Berat\" (Weight) on the form.",
    steps: { s1: "Choose `jForm`", s2: "Draw a `Swing Containers Panel` on the form", s3: "Drag and drop a `jLabel` onto the panel", s4: "Click `jLabel1` and open the `Properties` window", s5: "Type \"Berat\" in the `text` field" },
    explanation: "The form and panel must exist first as a place for the components. After the label is placed, its text is changed in the `Properties` window.",
  },
  "f4-3.2.2-q15": {
    prompt: "A prototype that works out the volume of a pyramid has three text boxes: \"Luas tapak\" (Base area), \"Tinggi\" (Height) and \"Isi padu\" (Volume). Which box should be set so that users **cannot change** its data?",
    options: { a: "Only the \"Tinggi\" box", b: "Only the \"Isi padu\" box", c: "The \"Luas tapak\" and \"Tinggi\" boxes", d: "All three text boxes" },
    explanation: "\"Isi padu\" is the answer worked out by the program, so users should not change it. The other two boxes must accept the user's input.",
  },
  "f4-3.2.2-q16": {
    prompt: "A weather screen shows four pieces of information. Which one is **static**?",
    options: { a: "The title \"Ramalan Cuaca\" (Weather Forecast) at the top of the screen", b: "The current temperature, updated every minute", c: "The digital clock in the right corner of the screen", d: "The current percentage of air humidity" },
    explanation: "The screen title stays the same throughout the session, so it is static. The temperature, clock and humidity change while the screen is in use, so they are dynamic.",
  },
  "f4-3.2.2-q17": {
    prompt: "After an evaluation, many elderly users say the text and buttons on a prototype are too small. What should the designer do?",
    options: { a: "Keep the text and button sizes because the evaluation is already over", b: "Change the programming language used", c: "Adjust the size of the text and buttons to suit the users", d: "Drop the elderly from the list of users" },
    explanation: "The purpose of evaluation is to improve the prototype. The size of text, field boxes and buttons must be adjusted to suit users' needs.",
  },
  "f4-3.2.2-q18": {
    prompt: "Adam wants users to click \"Kira\" (Calculate) to get the answer. He used a `jLabel` with the text \"Kira\", but users see no button to press. How should the prototype be corrected?",
    options: { a: "Replace the `jLabel` with a `jTextField`", b: "Replace the `jLabel` with a `jButton`", c: "Add another `jLabel` next to it", d: "Clear the text on the `jLabel`" },
    explanation: "A `jLabel` only shows short text or an icon. A control button that users press is built with a `jButton`.",
  },
  "f4-3.2.3-q01": {
    prompt: "In the selection of storyboard sketches (Table 3.4), 3 teachers and 11 students out of a total of 20 respondents chose Alternative Design 2. What percentage of respondents chose Alternative Design 2? (Write the number only, without the % symbol)",
    explanation: "Total choosing Alternative 2 = 3 + 11 = 14 people out of 20 respondents. Percentage = (14 / 20) × 100% = 70%.",
  },
  "f4-3.2.3-q02": {
    prompt: "In a quantitative evaluation involving 25 users (Table 3.5), 15 people marked 'Yes' for the item 'The choice of colours and icons is suitable and attractive', while the rest marked 'No'. What percentage of users marked 'No'? (Write the number only, without the % symbol)",
    explanation: "Number marking 'No' = 25 − 15 = 10 people. Percentage of 'No' = (10 / 25) × 100% = 40%.",
  },
  "f4-3.2.3-q03": {
    prompt: "Of the 25 respondents who evaluated the 'Two Number Calculation Program', 23 marked 'Yes' for the item 'The screen design is easy and simple'. Calculate the percentage of 'Yes' for this item. (Write the number only, without the % symbol)",
    explanation: "Percentage of respondents who agreed ('Yes') = (23 / 25) × 100% = 92%.",
  },
  "f4-3.2.3-q04": {
    prompt: "A school cooperative app prototype was evaluated by 40 students. The quantitative evaluation report shows that 85% of respondents marked 'Yes' that the navigation system is user-friendly. How many students marked 'Yes'?",
    explanation: "Number of respondents who marked 'Yes' = (85 / 100) × 40 = 34 students.",
  },
  "f4-3.2.3-q05": {
    prompt: "Based on the pie chart in the quantitative evaluation report for the 'Two Number Calculation Program' (Figure 3.16), the overall average of positive feedback ('Yes') is 95.1%. What is the average percentage of 'No' feedback? (Write the decimal number only, without the % symbol)",
    explanation: "The total percentage is 100%. So the percentage of 'No' = 100% − 95.1% = 4.9%.",
  },
  "f4-3.2.3-q06": {
    prompt: "One Likert Scale questionnaire item was rated by 10 users with the following distribution: 5 people chose a score of 5, 3 people chose a score of 4, and 2 people chose a score of 3. Calculate the mean (average) score for this item.",
    explanation: "Total score = (5 × 5) + (3 × 4) + (2 × 3) = 25 + 12 + 6 = 43. Mean score = 43 / 10 = 4.3.",
  },
  "f4-3.2.3-q07": {
    prompt: "Besides quantitative evaluation, the textbook mentions another type of graphical interface evaluation based on rules that come from 'trial and error', such as Jakob Nielsen's ten rules, namely ________ evaluation.",
    accept: ["heuristic", "heuristic evaluation"],
    explanation: "Heuristic evaluation assesses a graphical interface based on usability rules developed through experience and 'trial and error', such as 'Jacob Nielsen's Ten Heuristics'.",
  },
  "f4-3.2.3-q08": {
    prompt: "What is the most accurate definition of quantitative evaluation of a screen display and design?",
    options: { a: "An evaluation to measure the effectiveness of a product statistically, expressed in the form of numbers or percentages", b: "An unstructured evaluation by one expert using a list of ten heuristics without any numerical data", c: "The process of checking for syntax errors in lines of Java source code before the file is compiled", d: "An early storyboard sketch on paper before meeting the target group" },
    explanation: "Quantitative evaluation measures the effectiveness of a product statistically and is presented in the form of number frequencies, averages or percentages.",
  },
  "f4-3.2.3-q09": {
    prompt: "In Table 3.5 of the textbook, the criterion 'The choice of colours and icons is suitable and attractive' received the lowest 'Yes' percentage, which is 60% (40% 'No'). Which suggestion for improvement best matches this finding?",
    options: { a: "Use a more harmonious colour combination, such as pastel colours, on the screen display", b: "Remove all the mathematical operation control buttons because they failed to work", c: "Correct the spelling on all labels because there are many language mistakes", d: "Change the target group from Year 3 pupils to university students who understand colour better" },
    explanation: "Since all the items on spelling and button function reached 100% while colour suitability was only 60%, the right improvement is to apply a harmonious colour combination such as pastel colours.",
  },
  "f4-3.2.3-q10": {
    prompt: "Although the average positive feedback ('Yes') for the 'Two Number Calculation Program' reached 95.1%, why did the designer still list suggestions for improvement in the evaluation report?",
    options: { a: "So that the program keeps being updated to match changing times and user needs", b: "Because a product is only considered to have passed the evaluation if it reaches exactly 100% on all items", c: "Because quantitative evaluation data is not valid until the pie chart has been drawn by hand", d: "To replace the graphical interface with a text command line" },
    explanation: "Even though the positive acceptance percentage is high, suggestions for improvement such as adding square/square root operations or a drop-down menu option ensure that the software stays relevant as times change.",
  },
  "f4-3.2.3-q11": {
    prompt: "Of the following components, which group of elements is suggested in the textbook as an alternative for building the choice of mathematical operations, besides ordinary buttons?",
    options: { a: "Drop-down menu, radio button and check box", b: "Static JLabel, jPanel frame and console Output window", c: "Database table, primary key and foreign key", d: "Java compiler, global variable and run-time error" },
    explanation: "The textbook suggests that the operation buttons can also be built using selection components such as a 'drop down menu', 'radio button' and 'check box'.",
  },
  "f4-3.2.3-q12": {
    prompt: "What is the main function of showing a pie chart in a quantitative evaluation report on a screen display and design?",
    options: { a: "To compare the overall percentages of 'Yes' and 'No' in a clear graphical way", b: "To replace the need to distribute questionnaire forms to the target respondents", c: "To list each respondent's written comments in detail in order of name", d: "To determine the order of the lines of program code in a Java NetBeans file" },
    explanation: "A pie chart makes it easy for the report's reader to see a quick visual comparison between the average percentage of positive feedback ('Yes', 95.1%) and negative feedback ('No', 4.9%).",
  },
  "f4-3.2.3-q13": {
    prompt: "Where does the data for a quantitative evaluation come from?",
    options: { a: "\"Trial and error\" rules written by experts", b: "The number of source code files in the project", c: "The number of users and their level of satisfaction in a survey", d: "Storyboard sketches that have not been shown to anyone" },
    explanation: "Quantitative evaluation uses the number of users and their level of satisfaction. The data is collected through a survey or interview.",
  },
  "f4-3.2.3-q14": {
    prompt: "40 respondents evaluated an application. 30 of them answered \"Ya\" (Yes) for the item \"Aplikasi ini mudah digunakan\" (This application is easy to use). What **percentage** of respondents answered \"Ya\"?",
    explanation: "Percentage = number of \"Ya\" answers ÷ total respondents × 100. So 30 ÷ 40 × 100 = 75%.",
  },
  "f4-3.2.3-q15": {
    prompt: "A report shows that 12% of 50 respondents answered \"Tidak\" (No) for the display size item. **How many** respondents is that?",
    accept: ["six", "6 people"],
    explanation: "Number = percentage ÷ 100 × total respondents. So 12 ÷ 100 × 50 = 6 people.",
  },
  "f4-3.2.3-q16": {
    prompt: "The percentages of \"Ya\" (Yes) answers for five evaluation items are 100, 96, 92, 88 and 84. What is the **average** percentage?",
    explanation: "Add all the percentages and divide by the number of items. 100 + 96 + 92 + 88 + 84 = 460, and 460 ÷ 5 = 92.",
  },
  "f4-3.2.3-q17": {
    prompt: "Five teachers and 15 pupils chose the design they liked. Design A was chosen by 3 teachers and 14 pupils. What **percentage** of the users chose design A?",
    explanation: "The total number of users is 5 + 15 = 20. Design A was chosen by 3 + 14 = 17 people, so 17 ÷ 20 × 100 = 85%.",
  },
  "f4-3.2.3-q18": {
    prompt: "Puan Siti checks the graphical interface of an application using the \"Jacob Nielsen's ten Heuristics\" rules. She does not work out any percentage. What type of evaluation is this?",
    options: { a: "Heuristic evaluation", b: "Quantitative evaluation", c: "Development cost evaluation", d: "Hardware evaluation" },
    explanation: "Heuristic evaluation uses rules developed through \"trial and error\". Quantitative evaluation measures statistically with numbers or percentages.",
  },
  "f4-3.2.3-q19": {
    prompt: "Which sentence is suitable for a **quantitative** evaluation report?",
    options: { a: "\"Users look happy while using this application at school\"", b: "\"The button breaks one heuristic rule\"", c: "\"One pupil said the background colour is pretty\"", d: "\"19 of 25 users, which is 76%, are satisfied with the navigation\"" },
    explanation: "Quantitative evaluation measures effectiveness statistically, so its findings are numbers or percentages. The other three sentences do not measure effectiveness with figures.",
  },
  "f4-3.2.3-q20": {
    prompt: "The table shows the percentage of \"Ya\" (Yes) answers from 20 users. The overall average is 85%. What is the most suitable decision?",
    options: { a: "Suggest improvements, starting with the navigation system", b: "Stop work because a high average means the product is perfect", c: "Change the spelling first because its percentage is the highest", d: "Remove the navigation item from the report" },
    explanation: "Even when the overall percentage is high, suggestions for improvement are still needed. Navigation has the lowest \"Ya\" percentage, so that part should be fixed first.",
  },
  "f4-3.2.3-q21": {
    prompt: "25 users evaluated two items. Item 1 got 15 \"Ya\" (Yes) answers and item 2 got 25 \"Ya\" answers. What is the **average percentage** of \"Ya\" answers for the two items?",
    explanation: "Change each item to a percentage first: 15 ÷ 25 × 100 = 60% and 25 ÷ 25 × 100 = 100%. The average is (60 + 100) ÷ 2 = 80%.",
  },
};
