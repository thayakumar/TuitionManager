import type { ItemEnglish } from "../../english";

/** Form 1: the teacher's English, keyed by question id. Update it when the Malay changes. */
export const english: Record<string, ItemEnglish> = {
  "f1-1.1-q01": {
    prompt: "Lock 1: Match each action in organising the School Sports Day with the computational thinking technique.",
    pairs: { p1: { left: "Dividing the management into track events, field events, first aid and the march past", right: "Decomposition Technique" }, p2: { left: "Noticing that each 100-metre heat takes about 4 minutes every year", right: "Pattern Recognition Technique" }, p3: { left: "Drawing up the schedule based on the number of runners and lanes while ignoring shoe brands", right: "Abstraction Technique" }, p4: { left: "Building a formula: Number of Heats = Number of Runners ÷ 8 lanes, rounded up", right: "Generalisation Technique" } },
    explanation: "Organising Sports Day combines all four techniques, from the decomposition of tasks to the formula for the heats schedule.",
  },
  "f1-1.1-q02": {
    prompt: "Lock 2: Arrange the steps for calculating a student's change at the school co-operative shop in the proper order.",
    steps: { s1: "List the unit price and quantity of each item bought", s2: "Multiply price × quantity for each item and add them all up", s3: "Make sure the cash handed over is enough for or more than the total price", s4: "Subtract the overall total price from the cash received to get the change" },
    explanation: "The subtotal of each item is calculated first, followed by the overall total, the check that there is enough cash, and the subtraction to get the change.",
  },
  "f1-1.1-q03": {
    prompt: "Lock 3: You need to determine the number of chartered buses and their cost to take 170 Form 1 students to Petrosains. Categorise the following information.",
    buckets: { imp: "Important Aspects (Keep)", unimp: "Unimportant Things (Ignore)" },
    cards: { c1: "The total number of students and accompanying teachers", c2: "The number of seats on one bus (44 seats)", c3: "The rental rate for one bus compared with the trip's budget", c4: "The bus driver's favourite eatery", c5: "The flower pattern on the bus window curtains" },
    explanation: "The total number of passengers, seating capacity and rental cost determine the number of buses and their cost; the curtains and the driver's favourites are not relevant.",
  },
  "f1-1.1-q04": {
    prompt: "Lock 4: There are 170 students + 10 accompanying teachers = 180 passengers. Each bus fits 44 passengers. What is the MINIMUM number of buses that must be hired so that nobody is left behind?",
    explanation: "180 ÷ 44 = 4 with 4 people remaining. Four buses only fit 176 people, so it must be rounded up to 5 buses.",
  },
  "f1-1.1-q05": {
    prompt: "Lock 5: A chain of hexagonal honeycomb cells in a row: 1 hexagon has 6 walls, 2 joined hexagons share 1 wall (11 walls in total), 3 hexagons in a row have 16 walls. Which formula represents n hexagons in a row?",
    explanation: "Starting with 6 walls for n = 1, each additional hexagon shares 1 wall (+5 walls): 5(1)+1=6, 5(2)+1=11, 5(3)+1=16.",
  },
  "f1-1.1-q06": {
    prompt: "Lock 6: Based on the honeycomb formula `Walls = 5n + 1`, what is the total number of walls for 9 hexagons joined in a row?",
    explanation: "5 × 9 + 1 = 45 + 1 = 46 walls.",
  },
  "f1-1.1-q07": {
    prompt: "Lock 7: Aisha finds that her phone battery drops by 12% every hour during a video call: 100%, 88%, 76%, 64%… Which TWO techniques is she using when she writes the formula `Battery = 100 − 12j` (j = number of hours)?",
    options: { a: "Pattern recognition and generalisation", b: "Decomposition and abstraction", c: "Abstraction and generalisation", d: "No computational thinking technique is involved" },
    explanation: "Spotting the fixed decrease of −12% is pattern recognition; translating it into the general formula `100 − 12j` is generalisation.",
  },
  "f1-1.1-q08": {
    prompt: "Lock 8: Which problem has the SAME structure as calculating the number of 44-seat buses for 180 passengers?",
    options: { a: "Calculating the number of egg trays (12 eggs per tray) for 100 eggs", b: "Calculating the school bus fuel cost for a journey of 180 km", c: "Listing the names of 44 bus stops along the route", d: "Calculating the average height of 5 netball players (total ÷ 5)" },
    explanation: "Both problems divide the total number of items by the capacity of a container and round any remainder up (100 ÷ 12 = 8 remainder 4, so 9 trays), just as 180 ÷ 44 is rounded up to 5 buses. An average height is not rounded up, while the fuel cost and the names of the stops only share the surface story (buses).",
  },
  "f1-1.1-q09": {
    prompt: "Lock 9: Check the following number sequence: 3, 7, 15, 31, ? What is the next term?",
    explanation: "Each term is multiplied by 2 and then 1 is added: 31 × 2 + 1 = 63. Equivalently, the difference between terms doubles (+4, +8, +16, +32). 47 results if +16 is repeated, and 62 if you forget to add 1.",
  },
  "f1-1.1-q10": {
    prompt: "Lock 10: Choose ALL the statements that are accurate about problem solving based on computational thinking.",
    options: { a: "A complex problem is broken into small parts that are easy to manage (decomposition)", b: "Steps are arranged in the proper order so that the input is available before the calculation is done", c: "Only the important aspects are kept in the solution model (abstraction)", d: "Decorative things such as paper colour must be included in the calculation formula" },
    explanation: "Decomposing the problem, arranging the steps in the proper order and abstracting the important aspects are the main pillars of computational thinking.",
  },
  "f1-1.1-q11": {
    prompt: "Lock 11: Arrange the steps for preparing a school fire emergency route plan in the order of computational thinking.",
    steps: { s1: "Divide the school area into Block A, Block B, the laboratories and the assembly field", s2: "Identify the pattern of the nearest emergency staircase routes on each floor", s3: "Draw a simple floor plan with route arrows, without drawing the classroom decoration posters", s4: "Set a uniform building evacuation rule for every class on that floor" },
    explanation: "Dividing the blocks (decomposition) → staircase route pattern (pattern recognition) → simple plan (abstraction) → uniform rule (generalisation).",
  },
  "f1-1.1-q12": {
    prompt: "Key 12: Match each use with the correct computational thinking technique.",
    pairs: { p1: { left: "Understanding a work process by looking at its parts one by one", right: "Decomposition" }, p2: { left: "Getting an idea from the similarities between several problems", right: "Pattern recognition" }, p3: { left: "Choosing the factors that really affect the result", right: "Abstraction" }, p4: { left: "Using one general solution for many similar problems", right: "Generalisation" } },
    explanation: "Decomposition looks at small parts, pattern recognition finds similarities, abstraction selects important aspects and generalisation produces a model for similar problems.",
  },
  "f1-1.1-q13": {
    prompt: "Key 13: Sort the skills below by their role in computational thinking.",
    buckets: { need: "Needed to carry it out", other: "Other skills developed alongside" },
    cards: { c1: "Thinking logically", c2: "Learning from mistakes", c3: "Building algorithms", c4: "Creativity", c5: "Working in a team" },
    explanation: "Computational thinking needs the skills of thinking logically and building algorithms. Creativity, learning from mistakes and teamwork are other skills developed alongside them.",
  },
  "f1-1.1-q14": {
    prompt: "Key 14: A site measuring 40 m × 30 m has a court of 300 square metres and a footpath of 100 square metres. The rest of the site is planted with grass at RM10 per square metre. What is the cost of planting the grass, in RM?",
    explanation: "The site area is 40 × 30 = 1200 square metres. The grass area is 1200 − 300 − 100 = 800 square metres, so the cost is 800 × RM10 = RM8000.",
  },
  "f1-1.1-q15": {
    prompt: "Key 15: Several groups of dancers must be seated at special tables. Put the event manager's work in the order of the computational thinking processes.",
    steps: { s1: "Break the task down by looking at the size of each group separately", s2: "Notice that the method for filling buses also fits, because both have a limit", s3: "Leave out the information about costume colours and dance music", s4: "Build a rule: fill the tables with the largest group first, then the second largest" },
    explanation: "The order is to break the problem down, find the shared pattern, leave out what is not important and finally prepare a solution model.",
  },
  "f1-1.1-q16": {
    prompt: "Key 16: The five parts of the staircase in Jadual 1.1 use 5, 10, 15, 20 and 25 bricks. One more part is added with the same pattern. How many bricks does the new part need, and what is the new total?",
    options: { a: "25 and 100", b: "30 and 75", c: "30 and 105", d: "50 and 125" },
    explanation: "Each part goes up by 5 bricks, so the new part needs 30 bricks. The old total is 75, so the new total is 75 + 30 = 105.",
  },
  "f1-1.1.1-q01": {
    prompt: "Match each computational thinking technique with its meaning according to the KSSM ASK textbook.",
    pairs: { p1: { left: "Decomposition Technique", right: "Breaking a complex problem into small parts" }, p2: { left: "Pattern Recognition Technique", right: "Identifying similarities or recurring patterns between problems" }, p3: { left: "Abstraction Technique", right: "Focusing on the important aspects and leaving out the unimportant things" }, p4: { left: "Generalisation Technique", right: "Building a model, rule or formula to solve similar problems" } },
    explanation: "The four basic techniques of computational thinking work together: break the problem down (decomposition), spot similarities (pattern recognition), filter out what matters (abstraction), and build a solution model (generalisation).",
  },
  "f1-1.1.1-q02": {
    prompt: "The prefects' committee is organising a School Canteen Day. Match each of the following actions with the technique used.",
    pairs: { p1: { left: "Dividing the tasks among the committee members for food stalls, coupons, cleanliness and the stage", right: "Decomposition Technique" }, p2: { left: "Noticing that fried food has always sold out before 10:00 a.m. for the past 3 years", right: "Pattern Recognition Technique" }, p3: { left: "Ignoring the colour of the tablecloths when calculating the stall's profit", right: "Abstraction Technique" }, p4: { left: "Writing the profit formula: Profit = Total Coupons − Cost of Raw Materials", right: "Generalisation Technique" } },
    explanation: "Dividing up tasks is decomposition; spotting the yearly sales trend is pattern recognition; ignoring decorations when calculating profit is abstraction; building a general formula is generalisation.",
  },
  "f1-1.1.1-q03": {
    prompt: "Based on the brick staircase construction problem in the textbook (Figure 1.2), match each step with its technique.",
    pairs: { p1: { left: "Counting the number of bricks in each layer of the staircase separately", right: "Decomposition Technique" }, p2: { left: "Observing that each layer of the staircase increases by a fixed number of bricks", right: "Pattern Recognition Technique" }, p3: { left: "Focusing on the number of steps and their width while ignoring the colour of the bricks", right: "Abstraction Technique" }, p4: { left: "Building one formula to calculate the total number of bricks for any n steps", right: "Generalisation Technique" } },
    explanation: "The staircase construction problem in the textbook shows all four computational thinking techniques, from breaking down the layers of the staircase to forming a general formula.",
  },
  "f1-1.1.1-q04": {
    prompt: "Match each action in planning a public transport journey to a tuition class with the correct computational thinking technique.",
    pairs: { p1: { left: "Breaking the journey into walking → LRT → feeder bus", right: "Decomposition Technique" }, p2: { left: "Noticing that the main road is always congested at 5:30 p.m. on every working day", right: "Pattern Recognition Technique" }, p3: { left: "Checking the fare and arrival time while ignoring the advertisement design on the side of the bus", right: "Abstraction Technique" }, p4: { left: "Setting a rule: leave 45 minutes early whenever it is a rainy day", right: "Generalisation Technique" } },
    explanation: "Each stage of planning a daily journey uses the techniques of decomposition, pattern recognition, abstraction and generalisation.",
  },
  "f1-1.1.1-q05": {
    prompt: "Aiman wants to bake 60 cupcakes for a thanksgiving gathering. He ignores the cartoon pattern on the paper cups and focuses only on the size of the oven tray, the baking time and the volume of the batter. What technique is Aiman using?",
    options: { a: "Abstraction Technique", b: "Decomposition Technique", c: "Pattern Recognition Technique", d: "Generalisation Technique" },
    explanation: "Leaving out unimportant things (the cartoon pattern on the paper cups) and focusing only on the important aspects is the abstraction technique.",
  },
  "f1-1.1.1-q06": {
    prompt: "After counting the number of bricks for staircases with 3 levels, 4 levels and 5 levels, Mei Ling writes the formula `Total = n × (n + 1) / 2` so that anyone can immediately calculate the bricks for 20 steps. What technique is used in this final step?",
    options: { a: "Generalisation Technique", b: "Pattern Recognition Technique", c: "Decomposition Technique", d: "Abstraction Technique" },
    explanation: "Spotting the increasing pattern 1 + 2 + 3… is pattern recognition, while building a general formula or model that can be reused is generalisation.",
  },
  "f1-1.1.1-q07": {
    prompt: "A doctor is examining dengue fever patients at a health clinic. Match each action with the computational thinking technique.",
    pairs: { p1: { left: "Examining the symptoms separately: fever temperature, platelet reading, rash and joint pain", right: "Decomposition Technique" }, p2: { left: "Noticing that 6 patients from the same housing estate show similar symptoms", right: "Pattern Recognition Technique" }, p3: { left: "Ignoring the colour of the clothes worn by the patient to the clinic", right: "Abstraction Technique" }, p4: { left: "Preparing a standard checklist for screening suspected dengue cases", right: "Generalisation Technique" } },
    explanation: "Computational thinking is used across many fields, including medicine, through the decomposition of symptoms, pattern recognition of cases, abstraction of information and standard protocols.",
  },
  "f1-1.1.1-q08": {
    prompt: "Why is the decomposition technique carried out FIRST before solving a large problem?",
    options: { a: "Small parts are easier to understand, examine and solve separately", b: "This technique automatically deletes all unimportant variables", c: "This technique directly produces a mathematical formula without needing to check for patterns", d: "A computer cannot run a program that is longer than 10 lines" },
    explanation: "The decomposition technique breaks a complex problem or system into small parts so that it is easier to understand and solve.",
  },
  "f1-1.1.1-q09": {
    prompt: "Teacher Farah divides the production of the school magazine among 4 teams: article writing, photography, page layout and printing. What technique is she using?",
    options: { a: "Decomposition Technique", b: "Abstraction Technique", c: "Generalisation Technique", d: "Pattern Recognition Technique" },
    explanation: "Breaking one large project into four smaller sets of tasks is the decomposition technique.",
  },
  "f1-1.1.1-q10": {
    prompt: "Match each of the following self-guiding questions with the related computational thinking technique.",
    pairs: { p1: { left: "“Can this big task be broken into small parts?”", right: "Decomposition Technique" }, p2: { left: "“What similarities or patterns recur in this situation?”", right: "Pattern Recognition Technique" }, p3: { left: "“Which important aspects need to be kept and which unimportant things can be left out?”", right: "Abstraction Technique" }, p4: { left: "“Can I build one general model or formula for similar problems?”", right: "Generalisation Technique" } },
    explanation: "These four guiding questions help students choose the right computational thinking technique when answering problem-solving questions.",
  },
  "f1-1.1.1-q11": {
    prompt: "What is the meaning of **computational thinking**?",
    options: { a: "The ability of a computer to think by itself without human help", b: "A human thinking process for solving problems with basic computer science concepts", c: "The skill of repairing the inside of a computer so that the machine runs faster", d: "A way of memorising technology terms so that people can think like a computer" },
    explanation: "Computational thinking is done by people, with the help of machines if needed, to solve problems. A computer cannot think for itself.",
  },
  "f1-1.1.1-q12": {
    prompt: "Farhan wants to strengthen the two skills that are **needed** to carry out computational thinking. Which practice suits him best?",
    options: { a: "Typing fast and drawing digital posters", b: "Memorising hardware names and repairing keyboards", c: "Thinking logically and building algorithms", d: "Installing games and editing videos" },
    explanation: "The two skills needed are thinking logically and building algorithms. Other skills such as creativity and teamwork are developed alongside them.",
  },
  "f1-1.1.1-q13": {
    prompt: "In the staircase problem, match each item with its role.",
    pairs: { p1: { left: "The material used to make the bricks", right: "A less important aspect" }, p2: { left: "The staircase is five bricks wide", right: "An important aspect" }, p3: { left: "Each part has a different number of layers", right: "The pattern that sets the parts apart" }, p4: { left: "Total = length × width × height", right: "A model in the form of a formula" } },
    explanation: "Abstraction separates the important aspects from the less important ones. The pattern found is then used to build a model, which is the formula.",
  },
  "f1-1.1.1-q14": {
    prompt: "The formula `panjang × lebar × tinggi` (length × width × height) from the staircase problem is used again to find the volume of a cuboid. What does this action show?",
    options: { a: "Decomposition breaks the cuboid into separate small problems", b: "Abstraction drops the measurements of the cuboid because they are less important aspects", c: "Pattern recognition only finds similarities, with no formula", d: "A model from generalisation can be used for other similar problems" },
    explanation: "Generalisation produces a model that can be reused. The cuboid and the staircase are calculated with the same pattern, so the formula is the same.",
  },
  "f1-1.1.2-q01": {
    prompt: "Arrange these decomposed steps for preparing fried rice in the proper order.",
    steps: { s1: "Prepare the ingredients: cold rice, garlic, an egg and seasoning", s2: "Heat the oil in the wok and sauté the garlic until fragrant", s3: "Crack the egg into the wok and stir until cooked", s4: "Add the cold rice and seasoning, then mix until even", s5: "Turn off the stove and serve the fried rice on a plate" },
    explanation: "The ingredients must be prepared before sautéing. After sautéing, the egg and the rice can be added in either order (both orders are accepted). Finally, the stove is turned off and the fried rice is served.",
  },
  "f1-1.1.2-q02": {
    prompt: "Arrange the steps for buying a train ticket at a KTM Komuter kiosk machine in the proper order.",
    steps: { s1: "Select the destination station and number of passengers on the screen", s2: "Check the total fare displayed", s3: "Make payment using cash or a payment card", s4: "Take the travel token and the change (if any)", s5: "Touch the token at the automatic gate to enter the platform" },
    explanation: "The total fare depends on the destination and the number of passengers; payment must be made before the token is issued and used at the gate.",
  },
  "f1-1.1.2-q03": {
    prompt: "Arrange the steps in the proper order to calculate the total cost of painting a rectangular classroom wall (there is one door that is not painted).",
    steps: { s1: "Measure the length and height of the wall and the width and height of the door", s2: "Calculate the total area of the wall (length × height)", s3: "Calculate the area of the door and subtract it from the area of the wall to get the net area", s4: "Divide the net area by the area covered by one tin of paint (round up to a whole tin)", s5: "Multiply the number of tins of paint needed by the price of one tin of paint" },
    explanation: "Using the decomposition technique, the calculation is broken down in order: measurements → gross area → net area → number of tins of paint → total cost.",
  },
  "f1-1.1.2-q04": {
    prompt: "At the school library counter, the student card and the book must be handed over and scanned first before the return date is stamped. Arrange the steps for borrowing a book in order.",
    steps: { s1: "Look for the book on the shelf or through the catalogue and choose the book you want", s2: "Hand the student resource centre card together with the book to the prefect on duty", s3: "Scan the barcode on the student card and the barcode on the book into the system", s4: "Record or stamp the book's return date", s5: "Take back the book and the resource centre card before leaving" },
    explanation: "The book and the borrower's card must be handed over and scanned first before the return date is recorded.",
  },
  "f1-1.1.2-q05": {
    prompt: "Arrange the four computational thinking processes in the order shown in Figure 1.1 of the textbook.",
    steps: { s1: "The problem is broken into smaller parts (Decomposition)", s2: "Identify the same pattern in the parts of the problem (Pattern Recognition)", s3: "Unimportant things are left out (Abstraction)", s4: "Prepare one problem-solving model (Generalisation)" },
    explanation: "According to Figure 1.1 in the textbook: The problem is broken down → Identify the same pattern → Unimportant things are left out → Prepare one problem-solving model.",
  },
  "f1-1.1.2-q06": {
    prompt: "Raju wants to calculate the floor area of an L-shaped badminton hall. Which way of decomposing it makes the calculation easiest?",
    options: { a: "Breaking the L shape into two rectangles, then adding their areas", b: "Guessing the average width of the floor and multiplying it by the longest wall", c: "Noting the paint colour of the floor and the brand of the mop first", d: "Cutting the floor plan randomly into 1,000 small triangles and measuring each one" },
    explanation: "A good decomposition breaks the combined shape into two simple rectangles that do not overlap, so that the formula length × width can be used directly.",
  },
  "f1-1.1.2-q07": {
    prompt: "Arrange the steps for washing white school shoes in the proper order.",
    steps: { s1: "Remove the shoelaces and knock off dry dirt or sand", s2: "Wet the shoes and brush off the dirt using detergent", s3: "Rinse the shoes with clean water until there is no trace of soap", s4: "Dry the shoes in an airy place until they are dry", s5: "Apply shoe whitener once dry and put the shoelaces back on" },
    explanation: "The shoe whitener and shoelaces are only put on after the shoes have been washed, rinsed and completely dried.",
  },
  "f1-1.1.2-q08": {
    prompt: "Why must the steps after the decomposition technique be arranged 'in the proper order'?",
    options: { a: "Because the next step often depends on the result or preparation from the previous step", b: "Because arranging them alphabetically makes the instructions shorter", c: "The order never has any effect as long as all the small parts are listed", d: "Only computers need a proper order; humans can carry out steps at random" },
    explanation: "Whether in daily tasks or in mathematical calculations, carrying out a step before its required input is ready will produce a wrong result.",
  },
  "f1-1.1.2-q09": {
    prompt: "Arrange the steps for planting a chilli seedling in a pot in the proper order.",
    steps: { s1: "Fill the pot with potting soil mix and make a small hole in the middle", s2: "Carefully place the chilli seedling into the hole", s3: "Cover the roots with soil and press it down gently", s4: "Water sufficiently around the base of the seedling" },
    explanation: "The soil is put into the pot first, followed by placing the seedling, covering the roots and watering.",
  },
  "f1-1.1.2-q10": {
    prompt: "Siti's steps for making hot Milo: (1) Pour hot water into the cup, (2) Drink the Milo, (3) Add 2 spoons of Milo powder, (4) Stir until dissolved. What is Siti's mistake?",
    options: { a: "Step (2) is placed before the Milo powder is added and stirred", b: "Siti forgot to state the colour of the cup used", c: "There is no mistake because all four small steps are already there", d: "Siti did not write an algebraic equation" },
    explanation: "Listing all the small parts is not enough: step (2) is out of order because the drink is consumed before the Milo powder is added and stirred. Step (2) must be placed last.",
  },
  "f1-1.1.2-q11": {
    prompt: "Zara decomposes the activity of brushing teeth before teaching her little brother. How does decomposition help Zara?",
    options: { a: "She can give her brother a clearer explanation", b: "She can put the steps in random order without affecting the result", c: "She can leave out important steps so that the activity is shorter", d: "She no longer needs to understand the process" },
    explanation: "Decomposition makes a work process easier to understand. So explanations to others are clearer and the algorithm prepared is more accurate.",
  },
  "f1-1.1.2-q12": {
    prompt: "A park has a court, a footpath and grass on the rest of the land. Put the steps for working out the total cost of the park in the proper order.",
    steps: { s1: "List the parts of the park whose cost must be worked out", s2: "Work out the area of the whole site, the court and the footpath", s3: "Subtract the court and footpath areas from the site area to get the grass area", s4: "Multiply the area of each part by its cost per square metre", s5: "Add up the cost of all the parts of the park" },
    explanation: "The grass area is known only after the other areas are worked out. The cost of each part must be ready before the total can be found.",
  },
  "f1-1.1.2-q13": {
    prompt: "A school builds 2 badminton courts of the same size. Each court is 90 square metres and costs RM80 per square metre. What is the building cost of both courts?",
    explanation: "Building cost = number built × area × cost per square metre, which is 2 × 90 × RM80 = RM14 400. RM7 200 is the cost of only one court.",
  },
  "f1-1.1.2-q14": {
    prompt: "Puan Lim invests RM20 000. A dividend of 8% is paid on the first RM10 000 and a bonus of 5% is paid on the rest of her investment. Put the steps for working out her total return in order.",
    steps: { s1: "Work out 8% of the first RM10 000 to get the dividend", s2: "Subtract RM10 000 from the total investment to get the rest", s3: "Work out 5% of the rest to get the bonus", s4: "Add the dividend and the bonus" },
    explanation: "The rest must be found before the bonus, and both parts must be ready before they are added: RM800 + RM500 = RM1 300. The dividend can be worked out at any point before the last step.",
  },
  "f1-1.1.3-q01": {
    prompt: "Three of the following number sequences follow the pattern 'multiply by 2 at each step'. Which sequence is DIFFERENT (the odd one out)?",
    explanation: "3, 6, 9, 12, 15 increases by 3 (+3) for each term, while the other three sequences are multiplied by 2 (×2).",
  },
  "f1-1.1.3-q02": {
    prompt: "Look at the pattern of differences between the terms in this sequence: 2, 5, 10, 17, 26, ? What is the next number?",
    explanation: "The differences between the terms are +3, +5, +7, +9 (odd numbers increasing by 2). The next difference is +11, so 26 + 11 = 37.",
  },
  "f1-1.1.3-q03": {
    prompt: "Which shape breaks the pattern in this list: Square (4), Pentagon (5), Hexagon (6), Circle, Octagon (8)?",
    options: { a: "Circle: a curved shape and not a straight-sided polygon", b: "Square: has sides of equal length", c: "Octagon: 8 is an even number", d: "Pentagon: 5 is a prime number" },
    explanation: "All the other shapes are polygons with straight sides and vertices; a circle has no straight sides or vertices.",
  },
  "f1-1.1.3-q04": {
    prompt: "The school bus arrives at the Taman Melawati stop at 6:30 a.m., 6:45 a.m., 7:00 a.m. and 7:15 a.m. If this pattern continues, when will the next bus arrive?",
    options: { a: "7:30 a.m.", b: "7:25 a.m.", c: "7:45 a.m.", d: "8:00 a.m." },
    explanation: "The pattern of the bus arrival times is a fixed interval of 15 minutes, so 7:15 a.m. + 15 minutes = 7:30 a.m.",
  },
  "f1-1.1.3-q05": {
    prompt: "Three of the following activities share the pattern of a recurring scheduled routine. Which activity is DIFFERENT?",
    options: { a: "Changing a bicycle tyre that suddenly goes flat by the roadside", b: "Taking student attendance every morning at 7:40 a.m.", c: "Ringing the recess bell at 10:10 a.m. on every school day", d: "Making a backup copy of the resource centre's computer every Friday at 4:00 p.m." },
    explanation: "Class attendance, the recess bell and the weekly backup happen on a recurring schedule, while a flat tyre is an unexpected event.",
  },
  "f1-1.1.3-q06": {
    prompt: "Matchstick triangles are arranged in a row: 1 triangle uses 3 sticks, 2 joined triangles use 5 sticks, 3 joined triangles use 7 sticks. How many matchsticks are needed for 5 joined triangles?",
    explanation: "The first triangle needs 3 sticks and each new triangle shares one side (+2 sticks): 3, 5, 7, 9, 11. The general formula is 2n + 1; 9 is the number for 4 triangles only, while 2n (10) leaves out the constant + 1.",
  },
  "f1-1.1.3-q07": {
    prompt: "Identify the password that is DIFFERENT based on the pattern of how its characters are formed:",
    options: { a: "D: small first letter and the ending symbol '?'", b: "A: the word 'Kucing' has only 6 letters", c: "C: uses the repeated digits '88' at the end", d: "B: the number '19' is an odd number" },
    explanation: "Passwords A, B and C follow the pattern Capital Letter + word + 2 digits + '!'. Password D starts with a small letter and ends with '?', so it breaks the pattern.",
  },
  "f1-1.1.3-q08": {
    prompt: "Choose TWO statements that explain why pattern recognition helps to solve problems faster.",
    options: { a: "Solution methods from similar past problems can be reused or adapted", b: "Recurring patterns let us predict the next value without calculating from the start", c: "We no longer need to check whether the answer is logical or not", d: "This technique divides one task among different committees" },
    explanation: "Spotting similar elements allows existing strategies to be reused and makes it easier to predict the next value.",
  },
  "f1-1.1.3-q09": {
    prompt: "One number in this list strays from the actual pattern: 1, 4, 9, 16, 24, 36, 49. Which number is wrong?",
    options: { a: "24 (it should be 25)", b: "9 (because the other numbers look even)", c: "1 (because it has only one digit)", d: "49 (it should be 48)" },
    explanation: "The pattern is the perfect square numbers n²: 1², 2², 3², 4², 5², 6², 7² give 1, 4, 9, 16, 25, 36, 49. So 24 does not follow the pattern and should be 25.",
  },
  "f1-1.1.3-q10": {
    prompt: "The canteen's nasi lemak sales over two weeks:\nMonday 80, Tuesday 55, Wednesday 50, Thursday 55, Friday 90 | Monday 82, Tuesday 53, Wednesday 52, Thursday 54, Friday ?\nWhat is the most reasonable estimate for Friday of the second week?",
    options: { a: "About 90 packets", b: "About 54 packets (the same as Thursday)", c: "About 20 packets", d: "It cannot be predicted at all from past data" },
    explanation: "Comparing Week 1 and Week 2 shows a weekly cycle: midweek is about 50–55 packets and Friday peaks at about 90 packets.",
  },
  "f1-1.1.3-q11": {
    prompt: "Three of the following situations share the SAME calculation pattern (Total = Quantity × Rate per Unit). Which situation is DIFFERENT?",
    options: { a: "Guessing a classmate's favourite colour", b: "Electricity charge = units of kWh used × tariff rate", c: "Parking fee = number of hours × RM2 per hour", d: "Photocopying cost = number of pages × RM0.10 per page" },
    explanation: "The electricity charge, parking fee and photocopying cost have the multiplication structure Quantity × Rate per Unit, while guessing a colour has no fixed rate pattern.",
  },
  "f1-1.1.3-q12": {
    prompt: "The pattern of beads on a chain: Red, Blue, Blue, Yellow, Red, Blue, Blue, Yellow… What is the colour of the 15th bead?",
    options: { a: "Blue", b: "Yellow", c: "Red", d: "Green" },
    explanation: "One complete cycle has 4 beads (R, B, B, Y). 15 ÷ 4 = 3 complete cycles with remainder 3, and the 3rd bead in the cycle is Blue.",
  },
  "f1-1.1.3-q13": {
    prompt: "Three of the following words share the palindrome pattern (spelt the same when read from the front or the back). Which word is DIFFERENT?",
    explanation: "KATAK, MALAM and RADAR are spelt the same from the front and the back, while KASUT becomes TUSAK when reversed.",
  },
  "f1-1.1.3-q14": {
    prompt: "Four number cards are arranged in ascending order in five steps (`Langkah`). The brackets `[ ]` show the groups of cards being compared. What is the **similarity** in all the steps?",
    options: { a: "Two groups are formed in every step", b: "All the cards change places in every step", c: "The card with the largest number is put in the first position every time", d: "The smaller number is placed on the left of each group" },
    explanation: "In every step, the smaller number goes to the left of its group. The number of groups is a difference, because some steps form two groups and others form one.",
  },
  "f1-1.1.3-q15": {
    prompt: "Four cards are arranged as `4 1 3 2`. In the first step, two groups are formed, `4 1` and `3 2`. The smaller number goes to the left of each group. What is the arrangement after this step?",
    explanation: "The group `4 1` becomes `1 4` and the group `3 2` becomes `2 3`, so the arrangement is `1 4 2 3`. The cards are not fully sorted yet, so more steps are needed.",
  },
  "f1-1.1.3-q16": {
    prompt: "Choose ALL the sequences that increase by a **constant** difference.",
    explanation: "5, 9, 13, 17 goes up by 4 each time and 7, 14, 21, 28 goes up by 7 each time. In the other sequences, the difference between numbers changes.",
  },
  "f1-1.1.3-q17": {
    prompt: "To draw an equilateral triangle, the pen turns 120° 3 times. To draw a square, the pen turns 90° 4 times. Based on this pattern, how far does the pen turn each time for a regular pentagon that needs 5 turns?",
    explanation: "The similarity is that the turns always add up to 360°: 120° × 3 = 360° and 90° × 4 = 360°. So for the pentagon, 360° ÷ 5 = 72°.",
  },
  "f1-1.1.3-q18": {
    prompt: "Only one of these rows of jersey numbers is NOT in ascending order. Which row is it?",
    explanation: "Ascending order goes from the smallest number to the largest. In 6, 8, 12, 9 the number 9 comes after 12, so the order is not ascending.",
  },
  "f1-1.1.3-q19": {
    prompt: "Choose ALL the situations where pattern recognition can be used.",
    options: { a: "Only after a general formula has been built", b: "Between two different problems that have similarities", c: "Only for problems that use numbers", d: "Between the small parts of one problem" },
    explanation: "Pattern recognition can be done between different problems or between small parts of the same problem. A general formula is built only after the pattern is found.",
  },
  "f1-1.1.3-q20": {
    prompt: "Three of these four tasks can be solved with the same method. Which task is DIFFERENT?",
    options: { a: "Arranging pupils by height", b: "Counting the total money in the class fund", c: "Arranging books by serial number", d: "Arranging cards by the value of their numbers" },
    explanation: "Three tasks are about arranging things in order, so the method is the same. Counting the fund is addition and does not have the same pattern.",
  },
  "f1-1.1.4-q01": {
    prompt: "Your family wants to book a hotel room in Penang for 4 people with a budget of RM300 per night. Sort each piece of information into Important Aspects and Unimportant Things.",
    buckets: { imp: "Important Aspects", unimp: "Unimportant Things" },
    cards: { c1: "Room price for one night", c2: "Number of beds / maximum guest limit", c3: "Distance and safety of the hotel's location", c4: "The typeface on the receptionist's name tag", c5: "The pattern on the sofa cushions in the lobby", c6: "The hotel owner's favourite football club" },
    explanation: "The abstraction technique keeps the aspects of budget, room capacity and location while leaving out trivial things that do not affect the decision.",
  },
  "f1-1.1.4-q02": {
    prompt: "Hafiz wants to buy a laptop for learning ASK and for online classes. Categorise the following factors.",
    buckets: { imp: "Important Aspects", unimp: "Unimportant Things" },
    cards: { c1: "RAM capacity, storage and processor speed", c2: "Price within the family budget and the warranty period", c3: "A working webcam and battery life", c4: "The cartoon picture on the packaging box", c5: "The colour of the computer shop's plastic bag" },
    explanation: "Technical specifications, price, warranty and battery determine its suitability for learning; the picture on the box and the colour of the plastic bag are not important.",
  },
  "f1-1.1.4-q03": {
    prompt: "The LRT/MRT transit route map is a classic example of the abstraction technique. Sort the information that is KEPT versus LEFT OUT on the map.",
    buckets: { keep: "Kept on the Transit Map", drop: "Left Out (Not Important)" },
    cards: { c1: "Station names and the sequence of stops", c2: "Interchange stations between lines", c3: "Every tree and row of shops beside the track", c4: "Every small bend in the roads on the ground", c5: "Colours and numbers to tell the lines apart" },
    explanation: "The transit map leaves out cluttered geographical details so that passengers can clearly see the sequence of stations and the interchange stations.",
  },
  "f1-1.1.4-q04": {
    prompt: "You are building a program to calculate the Body Mass Index: BMI = mass (kg) ÷ height (m)². Categorise the following student data details.",
    buckets: { need: "Needed by the BMI Program", ignore: "Left Out (Not Needed)" },
    cards: { c1: "Body mass in kilograms (kg)", c2: "Student's height in metres (m)", c3: "Favourite drink at the canteen", c4: "Brand of the student's pencil case", c5: "House number" },
    explanation: "Only body mass and height are needed in the BMI formula; other personal data does not affect the calculated value.",
  },
  "f1-1.1.4-q05": {
    prompt: "Teacher Tan needs to choose ONE hall for a Form 1 programming camp (45 students, needs Wi-Fi and power sockets, budget RM900). Which hall is the best decision?",
    options: { a: "Hall P: RM850, fits 50 people, full Wi-Fi and sockets", b: "Hall Q: fast Wi-Fi and luxurious chandeliers for events", c: "Hall R: the cheapest (RM700) with fast Wi-Fi", d: "Hall S: fits 50 people and comes with free decorative balloons" },
    explanation: "Hall Q exceeds the budget, Hall R cannot fit 45 students, and Hall S has no Wi-Fi. Only Hall P meets all the important aspects (capacity, Wi-Fi, power sockets and budget); the colour of the curtains is not important.",
  },
  "f1-1.1.4-q06": {
    prompt: "To determine the fastest route for an ambulance to reach Hospital Kuala Lumpur, sort the following factors.",
    buckets: { imp: "Important Aspects", unimp: "Unimportant Things" },
    cards: { c1: "Current road congestion and road closures", c2: "Route distance and estimated travel time", c3: "The advertisement pictures on billboards beside the highway", c4: "The year the street lamp posts were repainted" },
    explanation: "Travel time, distance and traffic congestion determine how fast the ambulance is; billboards and lamp post paint are not important.",
  },
  "f1-1.1.4-q07": {
    prompt: "What is the effect if a student drops TOO MUCH information when using the abstraction technique?",
    options: { a: "Important aspects are also lost, so the solution fails to work in a real situation", b: "The solution model always becomes more accurate", c: "The technique automatically turns into the decomposition technique", d: "There is no negative effect because less information is always better" },
    explanation: "Correct abstraction only leaves out unimportant things. If the main constraints (such as capacity or food allergies) are also ignored, the decision becomes flawed.",
  },
  "f1-1.1.4-q08": {
    prompt: "Whether choosing a bus route or choosing a food menu, deciding whether a piece of information is an 'important aspect' depends on:",
    options: { a: "The specific goal and conditions of the problem being solved", b: "Simply the longest descriptive sentence", c: "Ignoring all numbers and keeping only the colours", d: "Keeping every piece of information mentioned without any filtering" },
    explanation: "The importance of an aspect depends on the context of the problem: the colour of bricks is not important when counting the number of bricks, but becomes important when arranging a mosaic pattern.",
  },
  "f1-1.1.4-q09": {
    prompt: "Ordering food catering for the School Excellence Awards Ceremony. Categorise each of the following items.",
    buckets: { imp: "Important Aspects", unimp: "Unimportant Things" },
    cards: { c1: "Halal status and information on guests' food allergies", c2: "Number of guests and the cost of a serving per person", c3: "The food delivery time, arriving before the ceremony's break", c4: "The registration number of the catering company's van", c5: "The cook's favourite song" },
    explanation: "Dietary needs, number of guests, cost and punctuality are important aspects; the van's plate number and the cook's favourite song are not relevant.",
  },
  "f1-1.1.4-q10": {
    prompt: "Mei wants to calculate the time taken to fill a water tank with a capacity of 600 litres using a pipe that flows at a rate of 15 litres per minute. Which piece of information is an UNIMPORTANT THING?",
    options: { a: "The water tank is made of dark blue plastic", b: "The full capacity of the tank is 600 litres", c: "The water flow rate of the pipe is 15 litres per minute", d: "Whether the tank starts off empty or half full" },
    explanation: "The tank's capacity, the water flow rate and the starting water level affect the filling time, while the colour of the tank has no effect at all.",
  },
  "f1-1.1.4-q11": {
    prompt: "A postman must avoid the damaged road and choose the shortest route.\nRoute P: 41 km, uses the damaged road\nRoute Q: 48 km, no damaged road\nRoute R: 52 km, no damaged road\nRoute S: 45 km, uses the damaged road\nWhich route is the best choice?",
    options: { a: "Route P", b: "Route Q", c: "Route R", d: "Route S" },
    explanation: "Routes P and S are rejected because they use the damaged road. Of Q and R, which meet the condition, Q is shorter, so Q is the best choice.",
  },
  "f1-1.1.4-q12": {
    prompt: "When sending data online, which route does the computer look for?",
    options: { a: "The route with the shortest name", b: "The route that is furthest from the receiver", c: "A route that is picked at random", d: "The route with the fewest obstacles" },
    explanation: "The important aspect when sending data is the obstacles or constraints on the route. The computer picks the route with the fewest obstacles.",
  },
  "f1-1.1.4-q13": {
    prompt: "You are planning the cheapest cable connection between 10 telecommunication towers. Sort the information below.",
    buckets: { imp: "Important Aspect", unimp: "Unimportant Detail" },
    cards: { c1: "The distance between towers in kilometres", c2: "The colour of the paint on each tower", c3: "All the towers must be connected", c4: "The name of the engineer who first visited the towers", c5: "Whether the connections form a cycle" },
    explanation: "The cable cost depends on distance, on the condition that all towers are connected and on extra links that form a cycle. Paint colour and the engineer's name do not change the cost.",
  },
  "f1-1.1.4-q14": {
    prompt: "In the postman task, road A-D cannot be used because it is damaged. Sort the routes below.",
    buckets: { ok: "Meets the condition", no: "Does not meet the condition" },
    explanation: "Routes that start with A-D are rejected because they break the condition. The other routes still visit village D, but they do not use the road between A and D.",
  },
  "f1-1.1.5-q01": {
    prompt: "Problem 1: Arranging drink cans: row 1 has 2 cans, row 2 has 4 cans, row 3 has 6 cans.\nProblem 2: Arranging hall chairs: row 1 has 2 chairs, row 2 has 4 chairs, row 3 has 6 chairs.\nWhy can the SAME FORMULA solve both of these problems?",
    options: { a: "Both have the same mathematical structure: row k has 2k objects", b: "The drink cans and the chairs have the same weight", c: "Only the cans can use the formula, while the chairs must be counted one by one", d: "Both situations take place in a supermarket" },
    explanation: "When two different problems share similar features in the structure of their pattern, one general model (generalisation) can solve both of them.",
  },
  "f1-1.1.5-q02": {
    prompt: "Square tables are arranged lengthwise in one row: 1 table seats 4 people, 2 tables pushed together seat 6 people, 3 tables pushed together seat 8 people (formula: Chairs = 2n + 2). How many people can sit at 10 tables pushed together?",
    explanation: "Using the general model Chairs = 2n + 2: when n = 10, Chairs = 2(10) + 2 = 22 people (the sides in the middle are joined).",
  },
  "f1-1.1.5-q03": {
    prompt: "Fence posts are installed along a straight path: 1 fence section needs 2 posts, 2 sections need 3 posts, 3 sections need 4 posts. Which formula represents the number of posts for n fence sections?",
    options: { a: "Posts = n + 1", b: "Posts = 2n", c: "Posts = n", d: "Posts = n − 1" },
    explanation: "Test n = 1 → 2, n = 2 → 3, n = 3 → 4: the formula Posts = n + 1 fits every case.",
  },
  "f1-1.1.5-q04": {
    prompt: "You have built a method to find the highest mark in a class list. Which new problem has the MOST SIMILAR STRUCTURE, so that the same method can be reused?",
    options: { a: "Finding the highest daily temperature in Ipoh this month", b: "Arranging exam papers alphabetically by student name", c: "Printing the class mark list on a notice board poster", d: "Decorating the notice board with pictures of outstanding students" },
    explanation: "Finding the highest mark and finding the highest temperature share the same logic: go through a list of values and keep the maximum value.",
  },
  "f1-1.1.5-q05": {
    prompt: "In a model of building a brick staircase, row 1 uses 3 bricks, row 2 uses 6 bricks, and row 3 uses 9 bricks (row k has 3k bricks). How many bricks are in row 7 ONLY?",
    explanation: "Row k has 3k bricks, so row 7 alone uses 3 × 7 = 21 bricks.",
  },
  "f1-1.1.5-q06": {
    prompt: "In computational thinking, what is the final result of the generalisation technique?",
    options: { a: "A general model, rule or formula for problems with the same pattern", b: "A list of unimportant things that need to be deleted", c: "The division of one task among four group members", d: "Memorising a single answer that only suits one number" },
    explanation: "Generalisation produces a problem-solving model (rules, steps or a formula) that can be applied to other problems with the same pattern.",
  },
  "f1-1.1.5-q07": {
    prompt: "Danial claims that the formula `Tiles = 4n` matches the following pattern: n = 1 → 4 tiles, n = 2 → 7 tiles, n = 3 → 10 tiles. Why is Danial's formula wrong?",
    options: { a: "The formula gives 8 for n = 2, not 7", b: "A generalisation formula cannot contain multiplication", c: "The formula is already wrong at n = 1 (it gives 5, not 4)", d: "An arrangement of tiles cannot be represented by a number formula" },
    explanation: "4n gives 4 for n = 1 (correct) but 8 for n = 2 (it should be 7), because Danial only checked the case n = 1. Every generalisation formula must be tested on at least 2 to 3 cases. Since the fixed increase is +3 starting from 4, the correct model is 3n + 1.",
  },
  "f1-1.1.5-q08": {
    prompt: "Using the verified model `Tiles = 3n + 1` (n = 1 → 4, n = 2 → 7, n = 3 → 10), how many tiles are there in Figure 8 (n = 8)?",
    explanation: "Substitute n = 8 into 3n + 1: 3(8) + 1 = 24 + 1 = 25 tiles.",
  },
  "f1-1.1.5-q09": {
    prompt: "Choose TWO problems that share the structure `Total Payment = Fixed Base Charge + (Rate × Number of Units)`.",
    options: { a: "Taxi fare: RM3 starting charge + RM2 for each kilometre travelled", b: "Printing service: RM5 setup charge + RM0.50 for each page of the book", c: "Area of a square field = side length × side length", d: "Dividing 24 sweets equally among 6 students" },
    explanation: "Both the taxi fare and the printing situations combine a fixed base charge with a charge based on the number of units.",
  },
  "f1-1.1.5-q10": {
    prompt: "A food delivery rider charges an RM4 base charge + RM1.50 per km. A plumber charges an RM30 inspection charge + RM20 per hour of work. What is the plumber's total fee for a job that takes 3 hours?",
    explanation: "Following the general model Base Charge + (Rate × Units): RM30 + (RM20 × 3) = RM30 + RM60 = RM90.",
  },
  "f1-1.1.5-q11": {
    prompt: "What is the official term in KSSM ASK for the process of building a general rule, model or formula based on similar patterns?",
    options: { a: "Generalisation", b: "Abstraction", c: "Decomposition", d: "Pattern recognition" },
    explanation: "Generalisation is the building of a solution rule or model for problems that have similar patterns.",
  },
  "f1-1.1.5-q12": {
    prompt: "Cutting a long bamboo pole: 1 cut produces 2 pieces, 2 cuts produce 3 pieces, 3 cuts produce 4 pieces. How many cuts are needed to get 12 pieces (cut one at a time)?",
    explanation: "Pieces = Cuts + 1, so Cuts = Pieces − 1 = 12 − 1 = 11 cuts.",
  },
  "f1-1.1.5-q13": {
    prompt: "What is a basic skill for solving problems and designing algorithms?",
    options: { a: "Memorising the answers to past problems", b: "Typing instructions quickly", c: "Identifying similarities or differences", d: "Choosing problems that have the same story" },
    explanation: "When we can identify similarities or differences, we can choose a suitable solution method and design its algorithm.",
  },
  "f1-1.1.5-q14": {
    prompt: "The similarities and differences in a problem have been found. What can be done next?",
    options: { a: "Break the problem into small parts that are easier", b: "Keep every detail of the problem even if it is not related", c: "Solve every part with a different method", d: "Ignore the problem because its answer is already known" },
    explanation: "When similarities or differences are found, the problem can be broken into small parts that are easier to solve.",
  },
  "f1-1.1.5-q15": {
    prompt: "At a packing company, the 120 cm parcel goes in first, followed by the 110 cm parcel, the 100 cm parcel and so on. A bus supervisor uses the same pattern for four groups of pupils. Which group is placed **first**?",
    options: { a: "The group of 9", b: "The group of 10", c: "The group of 7", d: "The group of 12" },
    explanation: "The pattern is to fill the first space with the largest number, followed by the second largest. So the group of 12 is placed first, then the group of 10.",
  },
  "f1-1.1.5-q16": {
    prompt: "Four parcels with heights of 70 cm, 60 cm, 40 cm and 30 cm are stacked in boxes that are 100 cm high. The tallest parcel goes in first and a new box is opened only when there is no room. How many boxes are used?",
    explanation: "The 70 cm parcel goes in the first box and the 60 cm parcel in the second. The 40 cm parcel fits in the second box (60 + 40 = 100) and the 30 cm parcel fits in the first (70 + 30 = 100), so 2 boxes are enough.",
  },
  "f1-1.1.5-q17": {
    prompt: "Situation 1: Parcels are put into boxes 200 cm high, starting with the tallest parcel, until all the parcels are packed.\nSituation 2: Groups of tourists are placed into buses that hold 40 people, starting with the largest group, until every group has a place.\nChoose ALL the **similarities** between the two situations.",
    options: { a: "Each space has a limit on what it can hold", b: "Both measure height in centimetres", c: "The largest number or size is filled in first", d: "Both are done by the same company", e: "The filling step is repeated until everything is done" },
    explanation: "The similarity is in the method: limited space, the largest goes first and the step is repeated. The type of company and the unit of measurement are different.",
  },
  "f1-1.1.5-q18": {
    prompt: "Box A is 200 cm high and already holds a 120 cm parcel. The next parcel is 110 cm high. This company packs parcels in order from the tallest to the shortest. What should be done?",
    options: { a: "Put it in Box A because that box is not full yet", b: "Put it in a new box because Box A does not have enough room", c: "Keep the parcel until all the small parcels have been put in", d: "Take out the 120 cm parcel so that the 110 cm parcel can go in" },
    explanation: "The room left in Box A is 200 − 120 = 80 cm, which is not enough for 110 cm. So a new box is used.",
  },
  "f1-1.1.5-q19": {
    prompt: "Each part in Jadual 1.2 is 5 bricks long and 2 bricks wide. If this pattern continues, how many bricks are in the part that is 6 bricks high?",
    explanation: "The same model is used: length × width × height = 5 × 2 × 6 = 60. The answer 30 comes from leaving out the width of 2.",
  },
  "f1-1.1.5-q20": {
    prompt: "Which new problem can be solved with the same pattern as putting parcels into boxes?",
    options: { a: "Placing groups of dancers at tables that seat ten people", b: "Adding up the price of the parcels sent in one day", c: "Choosing the most attractive box colour for the packing company", d: "Finding the address of each customer who bought boxes last week" },
    explanation: "A table, like a box, has a limit and must be filled with groups of different sizes. The other problems only share a story about boxes or parcels.",
  },
  "f1-2.1-q01": {
    prompt: "Vault Lock 1: Set the 7-bit switches to the decimal value `90₁₀`.",
    explanation: "90 = 64 + 16 + 8 + 2 → 1011010₂.",
  },
  "f1-2.1-q02": {
    prompt: "Vault Lock 2: Convert `11010101₂` to a decimal number.",
    explanation: "128 + 64 + 0 + 16 + 0 + 4 + 0 + 1 = 213.",
  },
  "f1-2.1-q03": {
    prompt: "Vault Lock 3: Calculate `11011₂ + 10111₂` as a binary number.",
    explanation: "27 + 23 = 50 = 32 + 16 + 2 = 110010₂.",
  },
  "f1-2.1-q04": {
    prompt: "Vault Lock 4: Calculate `100100₂ − 010111₂` as a binary number (you may write it without leading zeros or as 6-bit).",
    explanation: "36 − 23 = 13 = 8 + 4 + 1 = 001101₂ (1101₂).",
  },
  "f1-2.1-q05": {
    prompt: "Vault Lock 5: Tap the line that contains an error in this student's working:",
    lines: { "0": "Convert 18₁₀ to binary: 18 = 16 + 2 = 10010₂", "1": "Convert 7₁₀ to binary: 7 = 4 + 2 + 1 = 00111₂", "2": "Add 10010₂ + 00111₂ = 10101₂", "3": "Target check: 18 + 7 should give 25₁₀" },
    explanation: "10010₂ + 00111₂ = 11001₂ (25), not 10101₂ (21). This student left out the carry 1 from column 2¹ (1+1=10₂) to column 2²!",
  },
  "f1-2.1-q06": {
    prompt: "Vault Lock 6: Translate this 2-letter abbreviation of a territory in Malaysia using `'A'` = `01000001₂` (65):\n`01001011` `01001100`",
    explanation: "01001011₂ = 64+8+2+1 = 75 ('K'); 01001100₂ = 64+8+4 = 76 ('L') → KL!",
  },
  "f1-2.1-q07": {
    prompt: "Vault Lock 7: In ASCII codes, digits are 48 to 57, capital letters are 65 to 90 and small letters are 97 to 122. Sort each 8-bit code below into its character category.",
    buckets: { dig: "Numbers ('0'–'9')", up: "Capital Letters ('A'–'Z')", low: "Small Letters ('a'–'z')" },
    explanation: "Codes 48–57 (00110000₂–00111001₂) are numbers, 65–90 (01000001₂–01011010₂) are capital letters, and 97–122 (01100001₂–01111010₂) are small letters. The prefix 010 or 011 alone is not enough because symbols such as '@' (01000000₂ = 64) also start with 010, so check the range of the code.",
  },
  "f1-2.1-q08": {
    prompt: "Vault Lock 8: Arrange the following values from the SMALLEST to the LARGEST.",
    explanation: "Convert them all to decimal: 1101₂ = 13, 15₁₀ = 15, 10010₂ = 18, 11001₂ = 25.",
  },
  "f1-2.1-q09": {
    prompt: "Vault Lock 9: If `X = 01000011₂` ('C'), which character results from the operation `(X + 00000010₂) + 00100000₂`?",
    options: { a: "'e' (small letter e)", b: "'E' (capital letter E)", c: "'a' (small letter a)" },
    explanation: "'C' + 2 gives 'E' (01000101₂), then adding 00100000₂ (32) changes the capital letter 'E' to the small letter 'e' (01100101₂).",
  },
  "f1-2.1-q10": {
    prompt: "Vault Lock 10: Set the 8-bit switches to the ASCII code for the character `'@'` (`64₁₀`).",
    explanation: "64 = 2⁶ → 01000000₂.",
  },
  "f1-2.1-q11": {
    prompt: "Vault Lock 11: A mystery 5-bit binary number added to `00110₂` gives `10101₂`. What is the mystery number?",
    explanation: "Do the reverse subtraction: 10101₂ (21) − 00110₂ (6) = 01111₂ (15).",
  },
  "f1-2.1-q12": {
    prompt: "Vault Lock 12: Match each term with its meaning.",
    pairs: { p1: { left: "Computer program", right: "A set of instructions" }, p2: { left: "Programmer", right: "A person who writes computer code" }, p3: { left: "Machine code", right: "The translation of instructions into binary numbers" }, p4: { left: "Transistor", right: "A tiny switch activated by electronic signals" } },
    explanation: "A programmer writes a computer program, which is a set of instructions. The instructions are translated into machine code so that the processing unit, built from transistors, can carry them out.",
  },
  "f1-2.1-q13": {
    prompt: "Vault Lock 13: Sort each statement into the correct number system.",
    buckets: { dec: "Decimal system", bin: "Binary system" },
    cards: { c1: "Also known as base 10", c2: "Also known as base 2", c3: "Used by people in daily life", c4: "Used by computers to store data", c5: "Its place values are 1, 10, 100 and 1000", c6: "Its place values are 1, 2, 4 and 8" },
    explanation: "The base is named after how many digits there are to choose from: ten for decimal and two for binary. The place values are multiplied by 10 or by 2 for each column to the left.",
  },
  "f1-2.1-q14": {
    prompt: "Vault Lock 14: Choose ALL the operations that give `1010₂` (10).",
    explanation: "6 + 4 = 10, 15 − 5 = 10 and 16 − 6 = 10. The other two give 12 − 3 = 9 and 9 + 2 = 11.",
  },
  "f1-2.1-q15": {
    prompt: "Vault Lock 15: Set the 8-bit switches to the sum of `1100100₂ + 0110010₂`.",
    explanation: "100 + 50 = 150 = 128 + 16 + 4 + 2, so the switches show `10010110₂`.",
  },
  "f1-2.1-q16": {
    prompt: "Vault Lock 16: The ASCII codes of the characters `0` to `9` start with `0011`, followed by the value of the digit in 4-bit binary. The code `00110111` is subtracted from the code `00111001`: keep `0011` and subtract the four digits on the right. Which character does the resulting code stand for?",
    explanation: "1001 − 0111 = 0010, so the code is `00110010`. This code stands for the character 2 (9 − 7 = 2).",
  },
  "f1-2.1.1-q01": {
    prompt: "Flip the 4 bit switches so that ONLY the bit with place value 8 (2³) is ON (1).",
    explanation: "For a 4-bit binary number, the place values from left to right are 8, 4, 2, 1, so 1000₂ represents the value 8.",
  },
  "f1-2.1.1-q02": {
    prompt: "Flip the 4 bit switches to turn on place values 4 and 1 (4 + 1 = 5).",
    explanation: "Place values 8, 4, 2, 1 → turning on columns 4 and 1 gives 0101₂ = 5.",
  },
  "f1-2.1.1-q03": {
    prompt: "Which digits are used in the binary number system (base 2)?",
    options: { a: "0 and 1 only", b: "0, 1 and 2", c: "1 and 2 only", d: "0 to 9" },
    explanation: "The base 2 system uses only two digits, 0 (no current/off) and 1 (current/on), in line with the electronic switches in a computer.",
  },
  "f1-2.1.1-q04": {
    prompt: "In the binary number `10110₂`, what is the place value of the leftmost digit `1`?",
    explanation: "Counting from the far right: 2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16. The 5th position from the right has place value 16.",
  },
  "f1-2.1.1-q05": {
    prompt: "Set the 5-bit switches to form the decimal number 18 (16 + 2).",
    explanation: "The 5-bit place values are 16, 8, 4, 2, 1 → 10010₂ = 16 + 2 = 18.",
  },
  "f1-2.1.1-q06": {
    prompt: "Which of the following is NOT a valid binary number?",
    explanation: "The digit '2' does not exist in the base 2 system; a binary number can only contain the digits 0 and 1.",
  },
  "f1-2.1.1-q07": {
    prompt: "In `1101₂`, what is the digit value of the `1` in the column with place value `2²`?",
    explanation: "Digit value = digit × place value = 1 × 2² = 1 × 4 = 4.",
  },
  "f1-2.1.1-q08": {
    prompt: "Turn on all the bits in this 4-bit register to form the largest 4-bit value, which is 15.",
    explanation: "8 + 4 + 2 + 1 = 15 → 1111₂.",
  },
  "f1-2.1.1-q09": {
    prompt: "How do place values grow when moving one column to the LEFT in the binary system compared with the decimal system?",
    options: { a: "The binary system multiplies by 2 for each step to the left; the decimal system multiplies by 10", b: "The binary system adds 2 for each step to the left; the decimal system adds 10", c: "The binary system multiplies by 2 when moving to the right", d: "Both systems multiply by 10" },
    explanation: "The decimal system is base 10 (1, 10, 100, 1000…), while the binary system is base 2 (1, 2, 4, 8, 16, 32…).",
  },
  "f1-2.1.1-q10": {
    prompt: "Flip the 6-bit switches to form the value 36 (32 + 4).",
    explanation: "The 6-bit place values are 32, 16, 8, 4, 2, 1 → 100100₂ = 32 + 4 = 36.",
  },
  "f1-2.1.1-q11": {
    prompt: "Compare `10100₂` with `1010₂`. What is the effect of adding one digit `0` at the RIGHT end of a binary number?",
    options: { a: "It multiplies its value by 2", b: "It multiplies its value by 10", c: "Its value stays unchanged", d: "It adds 1 to its value" },
    explanation: "1010₂ = 10 and 10100₂ = 20, so its value doubles. Just as adding a 0 on the right of a base 10 number multiplies it by 10, adding a 0 on the right of a base 2 number shifts every bit to the left and multiplies its value by 2.",
  },
  "f1-2.1.1-q12": {
    prompt: "What is the place value of `2⁵` in the binary number system?",
    explanation: "2⁵ = 2 × 2 × 2 × 2 × 2 = 32 (not 2 × 5 = 10!).",
  },
  "f1-2.1.1-q13": {
    prompt: "Four transistors are On, Off, Off, On, in that order from left to right. Write the 4-bit binary number that represents these states.",
    explanation: "The digit 1 stands for On and the digit 0 stands for Off, so On, Off, Off, On is written `1001`.",
  },
  "f1-2.1.1-q14": {
    prompt: "The circuits in computer processing are made of millions of tiny switches activated by electronic signals. What is this tiny switch called?",
    explanation: "A transistor is a tiny switch activated by electronic signals. Its Off and On states are shown by the digits 0 and 1.",
  },
  "f1-2.1.1-q15": {
    prompt: "A programmer has finished writing the instructions for a computer game. Why must these instructions be translated into machine code?",
    options: { a: "So that the programmer can read the instructions again more easily", b: "So that the processing unit can carry out the instructions", c: "So that the instructions are written with the digits 0 to 9", d: "So that the transistors in the circuit are no longer used" },
    explanation: "Machine code uses binary number code. This is the form in which the processing unit can carry out the instructions a programmer writes.",
  },
  "f1-2.1.1-q16": {
    prompt: "Why is the decimal system also known as base 10?",
    options: { a: "The largest digit in this system is 10", b: "Each of its numbers must have 10 digits", c: "The rightmost place value in this system is 10", d: "There are ten digits to choose from, 0 to 9" },
    explanation: "The name base 10 comes from the number of digits available: 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9. Its largest digit is 9 and its rightmost place value is 1.",
  },
  "f1-2.1.1-q17": {
    prompt: "What is the value of the digit `7` in the decimal number `4725`?",
    explanation: "The digit 7 is in the hundreds place, so its value is 7 × 100 = 700.",
  },
  "f1-2.1.1-q18": {
    prompt: "Four students explain the names of number systems. Whose explanation is correct?",
    options: { a: "Aida: Base 2 uses the digits 1 and 2", b: "Bala: Base 2 uses the digits 0, 1 and 2", c: "Chong: Base 2 has two digits to choose from, 0 and 1", d: "Dina: Base 10 has ten digits, which are 1 to 10" },
    explanation: "The number after the word base tells how many digits there are, and the digits start from 0. Base 2 has 0 and 1; base 10 has 0 to 9.",
  },
  "f1-2.1.2-q01": {
    prompt: "Convert the binary number `1011₂` to a decimal number.",
    explanation: "1011₂ = (1×8) + (0×4) + (1×2) + (1×1) = 8 + 2 + 1 = 11.",
  },
  "f1-2.1.2-q02": {
    prompt: "Convert `11010₂` to a decimal number.",
    explanation: "Place values 16, 8, 4, 2, 1 → 16 + 8 + 0 + 2 + 0 = 26.",
  },
  "f1-2.1.2-q03": {
    prompt: "Convert the 8-bit binary number `00101101₂` to a decimal number.",
    explanation: "The place values of the bits that are 1 are 32 + 8 + 4 + 1 = 45. The rightmost bit is worth 2⁰ = 1, not 0.",
  },
  "f1-2.1.2-q04": {
    prompt: "Farid converts `10010₂` and gets `9` because he calculates `(1×1) + (0×2) + (0×4) + (1×8) + (0×16)`. What is Farid's mistake?",
    options: { a: "He started place value 1 at the LEFTMOST digit", b: "He should have multiplied each digit by a power of 10", c: "He forgot to add the columns containing the digit zero", d: "There is no mistake: the value of 10010₂ really is 9" },
    explanation: "Farid wrote the place values 1, 2, 4, 8, 16 from LEFT to right. Place value 2⁰ = 1 always starts at the RIGHTMOST digit, so for 10010₂ the active place values are 16 + 2 = 18.",
  },
  "f1-2.1.2-q05": {
    prompt: "Convert `100000₂` (the digit 1 followed by five digits 0) to a decimal number.",
    explanation: "Place values from the right: 1, 2, 4, 8, 16, 32 → 100000₂ = 32.",
  },
  "f1-2.1.2-q06": {
    prompt: "Convert `11111111₂` (all eight bits in 1 byte are 1) to a decimal number.",
    explanation: "128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255 (that is, 2⁸ − 1).",
  },
  "f1-2.1.2-q07": {
    prompt: "Without doing the full calculation, how can you tell straight away whether a binary number is ODD or EVEN?",
    options: { a: "Look at the rightmost digit: 1 means odd, 0 means even", b: "Count the number of 1 digits: if the count is odd, the number is odd", c: "Look at the leftmost digit: 1 means odd, 0 means even", d: "All binary numbers are always even" },
    explanation: "All place values other than 2⁰ = 1 are even numbers (2, 4, 8, 16…), so only the rightmost bit (place value 1) determines even or odd!",
  },
  "f1-2.1.2-q08": {
    prompt: "Convert the example binary number `10111010₂` to a decimal number.",
    explanation: "128 + 0 + 32 + 16 + 8 + 0 + 2 + 0 = 186.",
  },
  "f1-2.1.2-q09": {
    prompt: "Convert `01000101₂` to a decimal number.",
    explanation: "64 + 4 + 1 = 69 (which is also the ASCII code for the character 'E'!).",
  },
  "f1-2.1.2-q10": {
    prompt: "Which binary number has the LARGEST value?",
    explanation: "100000₂ = 32, while 011111₂ = 16 + 8 + 4 + 2 + 1 = 31. A single bit at place value 2⁵ exceeds the sum of all five bits to its right!",
  },
  "f1-2.1.2-q11": {
    prompt: "Convert `110011₂` to a decimal number.",
    explanation: "32 + 16 + 0 + 0 + 2 + 1 = 51.",
  },
  "f1-2.1.2-q12": {
    prompt: "What is the value of `00000000₂` as a decimal number?",
    explanation: "When all the bits are 0, the sum of the place values is 0.",
  },
  "f1-2.1.2-q13": {
    prompt: "Aina keeps songs, documents and software on her computer. What do all three kinds of data have in common when the computer processes them?",
    options: { a: "They are all changed into binary numbers", b: "They are all changed into decimal numbers", c: "Only the documents are changed into binary numbers", d: "They all stay in their original form without being changed" },
    explanation: "A computer sees all data as a series of binary numbers. Songs, documents and software must all be in binary format before they are processed.",
  },
  "f1-2.1.2-q14": {
    prompt: "Four bulbs are placed at the place values 8, 4, 2 and 1. Only the bulbs at place values 8 and 2 are lit. Which decimal number does this row of bulbs represent?",
    explanation: "A lit bulb stands for 1, so this row is `1010₂`. Its value is 8 + 2 = 10.",
  },
  "f1-2.1.2-q15": {
    prompt: "The eighth place value from the right of a binary number is `128`. What is the ninth place value from the right?",
    explanation: "Each binary place value is twice the one before it, so 128 × 2 = 256.",
  },
  "f1-2.1.2-q16": {
    prompt: "Which binary number is equal to the decimal number `20`?",
    explanation: "`10100₂` = 16 + 4 = 20. Place values start with 1 on the right, so `00101₂` is worth only 4 + 1 = 5.",
  },
  "f1-2.1.2-q17": {
    prompt: "Convert the 8-bit binary number `10110010₂` to a decimal number.",
    explanation: "The 1s are at place values 128, 32, 16 and 2, so the total is 128 + 32 + 16 + 2 = 178.",
  },
  "f1-2.1.2-q18": {
    prompt: "Siti converted `1101₂` to a decimal number and got `3`. What was Siti's mistake?",
    options: { a: "She wrote the place value 1 on the right", b: "She only added the digits 1 + 1 + 0 + 1", c: "She multiplied each digit by its place value", d: "She used the place values 8, 4, 2 and 1" },
    explanation: "Each digit must first be multiplied by its place value: 8 + 4 + 0 + 1 = 13. Adding only the digits gives 3.",
  },
  "f1-2.1.3-q01": {
    prompt: "Flip the 4-bit switches to represent the decimal number `13₁₀` in binary.",
    explanation: "13 = 8 + 4 + 1 → 1101₂.",
  },
  "f1-2.1.3-q02": {
    prompt: "Flip the 5-bit switches to represent the decimal number `22₁₀` in binary.",
    explanation: "22 = 16 + 4 + 2 → 10110₂.",
  },
  "f1-2.1.3-q03": {
    prompt: "Flip the 6-bit switches to represent the decimal number `46₁₀` in binary.",
    explanation: "46 = 32 + 8 + 4 + 2 → 101110₂.",
  },
  "f1-2.1.3-q04": {
    prompt: "Nurul divides 19 by 2 repeatedly:\n19 ÷ 2 = 9 remainder 1\n9 ÷ 2 = 4 remainder 1\n4 ÷ 2 = 2 remainder 0\n2 ÷ 2 = 1 remainder 0\n1 ÷ 2 = 0 remainder 1\nWhat is the value of 19₁₀ as a binary number?",
    options: { a: "10011₂ (read the remainders from bottom to top)", b: "11001₂ (read the remainders from top to bottom)" },
    explanation: "In the method of dividing by 2 and using the remainders, the first remainder is the rightmost bit (2⁰), so read the remainders from bottom to top: 10011₂ (16+2+1=19).",
  },
  "f1-2.1.3-q05": {
    prompt: "Write `25₁₀` as a 5-bit binary number (use the digits 0 and 1 only).",
    explanation: "25 = 16 + 8 + 1 → 11001₂.",
  },
  "f1-2.1.3-q06": {
    prompt: "Convert `50₁₀` to a 6-bit binary number using the switches.",
    explanation: "50 = 32 + 16 + 2 → 110010₂.",
  },
  "f1-2.1.3-q08": {
    prompt: "When using the method of repeatedly dividing by 2 to convert a decimal number to binary, when should the division be STOPPED?",
    options: { a: "When the quotient becomes 0", b: "As soon as the first remainder of 0 is obtained", c: "After exactly 4 divisions", d: "When the quotient becomes an even number" },
    explanation: "The division continues until the quotient becomes 0, then all the remainders are read from bottom to top.",
  },
  "f1-2.1.3-q09": {
    prompt: "Convert `14₁₀` to a 4-bit binary number.",
    explanation: "14 = 8 + 4 + 2 + 0 → 1110₂.",
  },
  "f1-2.1.3-q10": {
    prompt: "Form the value `74₁₀` on the 7-bit switches.",
    explanation: "74 = 64 + 8 + 2 → 1001010₂.",
  },
  "f1-2.1.3-q11": {
    prompt: "What is the MINIMUM number of bits needed to represent the decimal number `40₁₀` in the binary system?",
    options: { a: "6 bits", b: "5 bits", c: "2 bits", d: "8 bits" },
    explanation: "5 bits can only reach the value 31 (11111₂). To represent 40, we need place value 32 (2⁵), which is the 6th bit from the right: 40 = 101000₂ (32 ≤ 40 < 64). The number of decimal digits (2) does not determine the number of bits, and 8 bits is more than the minimum number.",
  },
  "f1-2.1.3-q12": {
    prompt: "Form the value `30₁₀` on the 5-bit switches.",
    explanation: "30 = 16 + 8 + 4 + 2 → 11110₂.",
  },
  "f1-2.1.3-q13": {
    prompt: "While converting 84 to a binary number, Amir asks: \"Can 64 be taken from 84?\" Which method is Amir using?",
    options: { a: "The divide by 2 and use the remainder method", b: "The borrow from the left column method", c: "The take from the remainder method", d: "The add by columns method" },
    explanation: "The take from the remainder method compares the number with the nearest place value. The other conversion method, divide by 2 and use the remainder, divides the number again and again.",
  },
  "f1-2.1.3-q14": {
    prompt: "Wei converts 45 with the take from the remainder method. He writes 1 in the 32 column, and the current remainder is 45 − 32 = 13. What must be written in the 16 column?",
    options: { a: "0, because 16 cannot be taken from 13", b: "1, because 16 is greater than the remainder 13", c: "1, because 16 can be taken from the original number 45", d: "0, because the remainder 13 is an odd number" },
    explanation: "Each place value is tested against the current remainder, not the original number. 16 is greater than 13, so 0 is written in that column and the 8 column is tested next.",
  },
  "f1-2.1.3-q15": {
    prompt: "Use the take from the remainder method to show `53₁₀` on the 6-bit switches.",
    explanation: "53 − 32 = 21, 21 − 16 = 5, 5 − 4 = 1 and 1 − 1 = 0. The columns 32, 16, 4 and 1 are marked 1, so the answer is `110101₂`.",
  },
  "f1-2.1.3-q16": {
    prompt: "Razif converted `29₁₀` and got `11011₂`. What does checking his answer show?",
    options: { a: "The total is 29, so his answer is correct", b: "The total is 27, so his answer is wrong", c: "The total is 4, so his answer is wrong", d: "The total is 27, so his answer is correct" },
    explanation: "The check adds everything up again: 16 + 8 + 0 + 2 + 1 = 27, not 29. The correct answer is `11101₂` = 16 + 8 + 4 + 1.",
  },
  "f1-2.1.3-q17": {
    prompt: "Nadia divides 26 by 2 again and again. The remainders she gets from the first step to the last step are 0, 1, 0, 1, 1. Write `26₁₀` as a binary number.",
    explanation: "The remainders are read from bottom to top, from the last step to the first: `11010₂`. Check: 16 + 8 + 2 = 26.",
  },
  "f1-2.1.3-q18": {
    prompt: "Convert `137₁₀` to an 8-bit binary number using the switches.",
    explanation: "137 − 128 = 9, 9 − 8 = 1 and 1 − 1 = 0. The columns 128, 8 and 1 are marked 1, so the answer is `10001001₂`.",
  },
  "f1-2.1.3-q19": {
    prompt: "Which binary number has the same value as `36₁₀`?",
    explanation: "36 = 32 + 4, so only the 32 column and the 4 column hold 1: `100100₂`. The other options are worth 38, 40 and 28.",
  },
  "f1-2.1.4-q01": {
    prompt: "In binary addition, what is the result of `1₂ + 1₂`?",
    options: { a: "10₂ (write 0, carry 1)", c: "11₂ (write 1, carry 1)", d: "0₂ (write 0, no carry)" },
    explanation: "1 + 1 = 2 in decimal, which is `10₂` in binary: write 0 in that column and carry 1 to the place value column on the left.",
  },
  "f1-2.1.4-q02": {
    prompt: "When a column involves adding three ones, `1₂ + 1₂ + 1₂` (including the carried 1), what is the result?",
    options: { a: "11₂ (write 1, carry 1)", b: "10₂ (write 0, carry 1)" },
    explanation: "1₂ + 1₂ = 10₂, and following the 5th rule in the textbook (Table 2.5), 10₂ + 1₂ = 11₂ (3₁₀). So write 1 and carry 1 to the column on the left.",
  },
  "f1-2.1.4-q03": {
    prompt: "Calculate `1010₂ + 0101₂`. Give the answer as a binary number.",
    explanation: "There is no carry: 1010₂ (10) + 0101₂ (5) = 1111₂ (15).",
  },
  "f1-2.1.4-q04": {
    prompt: "Calculate `1011₂ + 0110₂` as a binary number.",
    explanation: "Decimal check: 11 + 6 = 17 = 10001₂. The carry moves across columns 2¹, 2² and 2³.",
  },
  "f1-2.1.4-q05": {
    prompt: "Calculate `1111₂ + 0001₂` as a binary number.",
    explanation: "15 + 1 = 16 → the carry 1 moves across all four bits and produces 10000₂.",
  },
  "f1-2.1.4-q06": {
    prompt: "Calculate `1101₂ + 1011₂` as a binary number.",
    explanation: "13 + 11 = 24 = 16 + 8 = 11000₂. Notice that the leftmost column involves 1 + 1 + carry 1 = 11₂!",
  },
  "f1-2.1.4-q07": {
    prompt: "Syafiq adds `110₂ + 110₂` and writes the answer `1000₂`. Check his working: what is Syafiq's mistake?",
    options: { a: "Column 2² is 1 + 1 + carry 1 = 11₂, but he wrote 10₂", b: "He read the order of the bits in reverse", c: "There is no mistake because 6 + 6 equals 8 in the binary system", d: "The operation 0 + 0 should produce a carry of 1" },
    explanation: "110₂ is worth 6, so 6 + 6 = 12 = 1100₂. Column 2² has 1 + 1 + carry 1 = 11₂ (write 1, carry 1), not 10₂, so the correct answer is 1100₂.",
  },
  "f1-2.1.4-q08": {
    prompt: "Add `10110₂ + 01101₂` and give the answer as a binary number.",
    explanation: "22 + 13 = 35 = 32 + 2 + 1 = 100011₂.",
  },
  "f1-2.1.4-q09": {
    prompt: "Add `100111₂ + 001011₂` as a binary number.",
    explanation: "39 + 11 = 50 = 32 + 16 + 2 = 110010₂.",
  },
  "f1-2.1.4-q10": {
    prompt: "What is the most effective way to check your own work after adding two binary numbers?",
    options: { a: "Convert all the numbers to decimal and check the sum", b: "Make sure the number of 1 digits in the answer equals the total number of 1 digits in both numbers in the question", c: "Make sure the answer always has the same number of bits as the question", d: "Make sure all the digits in the answer are 1" },
    explanation: "Convert both original numbers and the binary answer to decimal numbers, then make sure the sum matches. This method detects any carry mistakes quickly and accurately.",
  },
  "f1-2.1.4-q11": {
    prompt: "Add `111₂ + 111₂` as a binary number.",
    explanation: "7 + 7 = 14 = 8 + 4 + 2 = 1110₂.",
  },
  "f1-2.1.4-q12": {
    prompt: "Add `10101₂ + 01011₂` as a binary number.",
    explanation: "21 + 11 = 32 = 100000₂.",
  },
  "f1-2.1.4-q13": {
    prompt: "How is adding binary numbers similar to adding decimal numbers?",
    options: { a: "Both use the digits 0 and 1 only", b: "Both are worked out starting from the leftmost column", c: "Both give the result 1 + 1 = 10", d: "Both are worked out by columns from the right" },
    explanation: "The way of adding is similar: line the numbers up in columns and start from the right. What differs is the digits, which is why 1 + 1 is written `10₂` in binary.",
  },
  "f1-2.1.4-q14": {
    prompt: "Work out `10011₂ + 1110₂` in binary. Line up the digits in columns from the right.",
    explanation: "19 + 14 = 33 = 32 + 1, so the answer is `100001₂`. The shorter number must be lined up to the right before adding.",
  },
  "f1-2.1.4-q15": {
    prompt: "Work out the sum of two 8-bit binary numbers: `01001101₂ + 00111001₂`.",
    explanation: "77 + 57 = 134 = 128 + 4 + 2, so the answer is `10000110₂`. Rule 5 is used when a column has 1 + 1 together with a carried 1.",
  },
  "f1-2.1.4-q16": {
    prompt: "When working out `1011₂ + 0011₂`, which column needs Rule 5, which is `10 + 1 = 11`?",
    options: { a: "The first column from the right", b: "The second column from the right", c: "The third column from the right", d: "The fourth column from the right" },
    explanation: "The first column gives 1 + 1 = 10, so 1 is carried to the second column. There 1 + 1 = 10, then 10 + 1 = 11. The answer is `1110₂` = 14.",
  },
  "f1-2.1.4-q17": {
    prompt: "Mei Ling worked out `101₂ + 11₂` and wrote the answer `112`. What was Mei Ling's mistake?",
    options: { a: "She should have added the columns from left to right", b: "She should have subtracted 11 from 101", c: "She wrote 1 + 1 as 2, not as 10", d: "She should have written the answer with three 1s" },
    explanation: "The digit 2 does not exist in binary numbers. By Rule 4, 1 + 1 = 10, so the correct answer is `1000₂` (5 + 3 = 8).",
  },
  "f1-2.1.4-q18": {
    prompt: "Devi works out `1100₂ + 1010₂` and wants to check it in decimal. What decimal sum should she get?",
    explanation: "`1100₂` = 12 and `1010₂` = 10, so 12 + 10 = 22. The binary answer, `10110₂` = 16 + 4 + 2, is also worth 22.",
  },
  "f1-2.1.5-q01": {
    prompt: "Tap the ONE line of working that contains a mistake in the subtraction `1010₂ − 0011₂` (10 − 3 = 7 = `0111₂`):",
    lines: { "0": "Question: 1010₂ − 0011₂", "1": "Column 2⁰: 0 − 1 borrows from column 2¹ → 10₂ − 1₂ = 1₂ (column 2¹ is left with 0)", "2": "Column 2¹: 0 − 1 borrows from column 2³ → column 2¹ becomes 10₂ and column 2² is left with 1₂", "3": "Result of column 2¹: 10₂ − 1₂ = 1₂; Result of column 2²: 1₂ − 0₂ = 0₂", "4": "Column 2³: what is left after borrowing is 0 − 0 = 0₂" },
    explanation: "In line 4, column 2² calculates `1₂ − 0₂`, which should give `1₂` (not `0₂`!), making the final answer `0111₂` = 7.",
  },
  "f1-2.1.5-q02": {
    prompt: "In binary subtraction, what must be done when you meet `0₂ − 1₂` in a column?",
    options: { a: "Borrow 1 from the column on the left so that 0 becomes 10₂: 10₂ − 1₂ = 1₂", b: "Reverse it to 1 − 0 and write 1 straight away without borrowing", c: "Borrow a decimal 10 from the column on the left so that 10 − 1 = 9", d: "Write 0 in that column and carry 1 to the column on the right" },
    explanation: "Following the 4th rule in the textbook (Table 2.6), each column on the left is worth 2 times the current column, so borrowing 1 turns 0 into 10₂ (value 2): 10₂ − 1₂ = 1₂.",
  },
  "f1-2.1.5-q03": {
    prompt: "Spot the wrong line in the subtraction `1100₂ − 0101₂` (12 − 5 = 7 = `0111₂`):",
    lines: { "0": "Start: 1100₂ − 0101₂", "1": "Borrow across the zero: column 2² (1) lends to column 2¹, then column 2¹ lends to column 2⁰", "2": "After borrowing, the top digits become: [2³:1] [2²:1] [2¹:1] [2⁰:10₂]", "3": "Subtract each column starting from right to left" },
    explanation: "Line 3 forgets to reduce column 2² from 1 to 0 after column 2¹ borrowed from it! The top digits should be [1][0][1][10₂], which gives 0111₂.",
  },
  "f1-2.1.5-q04": {
    prompt: "What is the difference of `1101₂ − 0110₂`?",
    explanation: "13 − 6 = 7 = 0111₂.",
  },
  "f1-2.1.5-q05": {
    prompt: "Tap the wrong line in these short notes on the rules of binary subtraction:",
    lines: { "0": "Rule 1: 0₂ − 0₂ = 0₂", "1": "Rule 2: 1₂ − 0₂ = 1₂", "2": "Rule 3: 1₂ − 1₂ = 0₂", "3": "Rule 4: 10₂ − 1₂ = 0₂ (after borrowing 1 from the column on the left)" },
    explanation: "10₂ equals the value 2 in decimal, so 10₂ − 1₂ = 1₂ (not 0₂!).",
  },
  "f1-2.1.5-q06": {
    prompt: "Calculate `10000₂ − 00001₂`.",
    explanation: "16 − 1 = 15 = 01111₂. The borrow moves across all four zeros and leaves the value 1 in each column in between.",
  },
  "f1-2.1.5-q07": {
    prompt: "Find the column that is miscalculated in `10110₂ − 01011₂` (22 − 11 = 11 = `01011₂`):",
    lines: { "0": "Column 2⁰: 0 − 1 → borrow from 2¹ → 10₂ − 1 = 1₂ (column 2¹ becomes 0)", "1": "Column 2¹: 0 − 1 → borrow from 2² → 10₂ − 1 = 1₂ (column 2² becomes 0)", "2": "Column 2²: 0 − 0 = 1₂", "3": "Columns 2³ & 2⁴: 10₂ − 01₂ = 01₂" },
    explanation: "In column 2², the operation 0 − 0 gives 0₂ (not 1₂), so the actual answer is 01011₂ = 11.",
  },
  "f1-2.1.5-q08": {
    prompt: "What is the result of `11010₂ − 01101₂`?",
    explanation: "26 − 13 = 13 = 01101₂.",
  },
  "f1-2.1.5-q09": {
    prompt: "Tap the line where Hakim makes a mistake when subtracting `1001₂ − 0100₂` (9 − 4 = 5 = `0101₂`):",
    lines: { "0": "Question: 1001₂ − 0100₂", "1": "Column 2⁰: 1 − 0 = 1₂", "2": "Column 2¹: 0 − 0 = 0₂", "3": "Column 2²: 0 − 1, borrow 1 from column 2³ → 10₂ − 1₂ = 1₂", "4": "Column 2³: 1 − 0 = 1₂" },
    explanation: "Column 2³ has lent 1 to column 2², so its top digit is left as 0: `0 − 0 = 0₂`, not `1₂`. Hakim forgot to reduce the column he borrowed from, so he got 1101₂ (13) instead of 0101₂ = 5. The borrowing in the column 2² line (10₂ − 1₂ = 1₂) is correct.",
  },
  "f1-2.1.5-q10": {
    prompt: "Calculate `10101₂ − 00111₂`.",
    explanation: "21 − 7 = 14 = 8 + 4 + 2 = 01110₂.",
  },
  "f1-2.1.5-q11": {
    prompt: "Spot the mistake in the working for `1110₂ − 0101₂` (14 − 5 = 9 = `1001₂`):",
    lines: { "0": "Column 2⁰: borrow 1 from 2¹ → 10₂ − 1₂ = 1₂ (column 2¹ is now left with 0)", "1": "Column 2¹: 0 − 0 = 0₂", "2": "Column 2²: 1 − 1 = 1₂", "3": "Column 2³: 1 − 0 = 1₂" },
    explanation: "In line 3, 1₂ − 1₂ = 0₂ (not 1₂), so the answer is 1001₂ = 9.",
  },
  "f1-2.1.5-q12": {
    prompt: "When borrowing across TWO zero digits in `1000₂ − 0001₂`, what are the digit values in the top row just before subtracting column 2⁰?",
    explanation: "Column 2³ lends to 2² (which becomes 10₂), then 2² lends 1 to 2¹ (2² is left with 1), and 2¹ lends 1 to 2⁰ (2¹ is left with 1, 2⁰ becomes 10₂).",
  },
  "f1-2.1.5-q13": {
    prompt: "Hana worked out `1110₂ − 1001₂` and got `101₂`. Which decimal check proves that her answer is correct?",
    explanation: "`1110₂` = 8 + 4 + 2 = 14, `1001₂` = 8 + 1 = 9 and `101₂` = 4 + 1 = 5. Since 14 − 9 = 5, Hana's answer is correct.",
  },
  "f1-2.1.5-q14": {
    prompt: "When subtracting binary numbers, why is `10₂ − 1₂` not equal to 9?",
    options: { a: "Because `10₂` in binary is worth 2", b: "Because `1₂` in binary is worth 0", c: "Because the borrowed digit does not need to be counted", d: "Because a binary answer must have two digits" },
    explanation: "`10₂` means 1 × 2 + 0 × 1 = 2, not ten. So 2 − 1 = 1, which is Rule 4 in Jadual 2.6.",
  },
  "f1-2.1.5-q15": {
    prompt: "What is the result of `110110₂ − 010011₂`?",
    explanation: "54 − 19 = 35 = 32 + 2 + 1, so the answer is `100011₂`. The rightmost column is 0 − 1, so 1 is borrowed from the column to its left.",
  },
  "f1-2.1.5-q16": {
    prompt: "A student wrote a guide to subtracting two binary numbers. Tap the wrong line.",
    lines: { "0": "Line up both numbers in columns", "1": "Start subtracting from the leftmost column", "2": "If the top digit is 0 and the bottom digit is 1, borrow from the left column", "3": "After borrowing, 10₂ − 1₂ = 1₂", "4": "Check the answer in decimal" },
    explanation: "Subtraction must start from the rightmost column. If you start from the left, you do not yet know which column has to lend.",
  },
  "f1-2.1.5-q17": {
    prompt: "Find and tap the wrong line in the subtraction `10100₂ − 01001₂`. The correct answer is `01011₂` (20 − 9 = 11).",
    lines: { "0": "Column 2⁰: 0 − 1, borrow from column 2² across column 2¹, so 10₂ − 1₂ = 1₂", "1": "Column 2¹: its top digit is still 0, so 0 − 0 = 0₂", "2": "Column 2²: its top digit is now 0, so 0 − 0 = 0₂", "3": "Column 2³: 0 − 1, borrow from column 2⁴, so 10₂ − 1₂ = 1₂", "4": "Column 2⁴: its top digit is now 0, so 0 − 0 = 0₂" },
    explanation: "When the borrow crosses a zero, column 2¹ becomes `10₂` and then lends 1 to column 2⁰, so its top digit is 1. So 1 − 0 = 1 and the answer is `01011₂`.",
  },
  "f1-2.1.5-q18": {
    prompt: "This working for `1100₂ − 0011₂` has one wrong line. Tap that line.",
    lines: { "0": "Column 2⁰: borrow from the left, 10₂ − 1₂ = 1₂", "1": "Column 2¹: after lending it is 1, so 1 − 1 = 0₂", "2": "Column 2²: after lending it is 0, so 0 − 0 = 0₂", "3": "Column 2³: 1 − 0 = 1₂, so the answer is 1001₂", "4": "Check: 12 − 3 = 9, but 1001₂ = 8 + 2 = 10" },
    explanation: "The rightmost column has the place value 1, not 2. So `1001₂` = 8 + 1 = 9, and the check 12 − 3 = 9 proves that the answer is correct.",
  },
  "f1-2.1.6-q01": {
    prompt: "In ASCII code, the character `'A'` is `01000001₂` (65). Add `00000011₂` (3) to get `01000100₂`. Which capital letter is represented by `01000100₂`?",
    explanation: "'A' plus 3 letters of the alphabet: B (1), C (2), D (3). 65 + 3 = 68 = 'D'.",
  },
  "f1-2.1.6-q02": {
    prompt: "The number character `'0'` has the ASCII code `00110000₂` (48). Add `00000101₂` (5) to get the 8-bit binary ASCII code for the character `'5'`.",
    explanation: "The character '5' on the keyboard is NOT 00000101₂. In the ASCII scheme it is represented by 00110000₂ + 00000101₂ = 00110101₂ (53).",
  },
  "f1-2.1.6-q03": {
    prompt: "Compare `'A'` = `01000001₂` (65) and `'a'` = `01100001₂` (97). How do you change ANY capital letter to a small letter in ASCII code?",
    options: { a: "Add 00100000₂ (32) to the ASCII code of the capital letter", b: "Subtract 00100000₂ (32) from the ASCII code of the capital letter", c: "Add 00000001₂ (1) to the ASCII code of the capital letter", d: "Capital letters and small letters use the same ASCII code" },
    explanation: "97 − 65 = 32 = 00100000₂. Adding 00100000₂ (changing bit 2⁵ to 1) changes 'A'–'Z' to 'a'–'z'!",
  },
  "f1-2.1.6-q04": {
    prompt: "Given `'H'` = `01001000₂`, add `00100000₂` to write the 8-bit ASCII code for the small letter `'h'`.",
    explanation: "01001000₂ + 00100000₂ = 01101000₂ (72 + 32 = 104 = 'h').",
  },
  "f1-2.1.6-q05": {
    prompt: "Given `'m'` = `01101101₂`, subtract `00100000₂` to get `01001101₂`. Which character is represented by `01001101₂`? (Type one character only)",
    explanation: "Subtracting 00100000₂ (32) from the small letter 'm' (109) gives 77, which is the capital letter 'M'.",
  },
  "f1-2.1.6-q06": {
    prompt: "What does the abbreviation ASCII stand for, and how many standard characters are there in the basic ASCII scheme learned in Chapter 2?",
    options: { a: "American Standard Code for Information Interchange: 128 characters", b: "Asian System for Computer Code Integration: 100 characters", c: "Automatic Binary Character Index: 16 characters", d: "American Symbol Code for Internet Images: 1024 characters" },
    explanation: "Textbook pages 33–34: ASCII is the abbreviation for American Standard Code for Information Interchange, which covers 128 standard characters.",
  },
  "f1-2.1.6-q07": {
    prompt: "Translate this 3-letter word using the reference `'A'` = `01000001₂` (65):\n`01000001` `01010011` `01001011`",
    explanation: "01000001₂ = 65 ('A'), 01010011₂ = 83 (65+18 = 'S'), 01001011₂ = 75 (65+10 = 'K') → ASK!",
  },
  "f1-2.1.6-q08": {
    prompt: "The character `'2'` has the ASCII code `00110010₂` (50). Add `00000100₂` (4) to get the 8-bit ASCII code for the character `'6'`.",
    explanation: "00110010₂ + 00000100₂ = 00110110₂ (50 + 4 = 54 = '6').",
  },
  "f1-2.1.6-q09": {
    prompt: "Why does pressing the `'7'` key on the keyboard send the code `00110111₂` and not `00000111₂`?",
    options: { a: "The key sends the ASCII code of the character '7', not the value 7", b: "00000111₂ is not a valid 8-bit binary number", c: "The keyboard adds 00110000₂ as an error-checking bit", d: "00110111₂ is actually equal to the decimal value 7" },
    explanation: "Keystrokes are sent as ASCII character codes. Codes 0–31 are reserved for control characters; the printable number characters '0'–'9' are represented by codes 48–57 (00110000₂–00111001₂), so '7' = 00110111₂ = 55.",
  },
  "f1-2.1.6-q10": {
    prompt: "Given `'K'` = `01001011₂`, subtract `00000001₂` to get the 8-bit ASCII code for `'J'`.",
    explanation: "The letter 'J' is 1 position before 'K': 01001011₂ − 00000001₂ = 01001010₂ (74).",
  },
  "f1-2.1.6-q11": {
    prompt: "If `'p'` = `01110000₂` and `'k'` = `01101011₂`, what is the difference `'p' − 'k'` as a binary number (the distance in positions between the two letters)?",
    options: { a: "00000101₂ (a distance of 5 positions)", b: "00100000₂ (a distance of 32 positions)", c: "00001011₂ (a distance of 11 positions)", d: "00000100₂ (a distance of 4 positions)" },
    explanation: "112 − 107 = 5 = 00000101₂ (l, m, n, o, p = 5 steps).",
  },
  "f1-2.1.6-q12": {
    prompt: "The ASCII codes of four characters: `'a' = 01100001`, `'5' = 00110101`, `'A' = 01000001`, `'@' = 01000000`. Arrange the characters by ASCII code value from the SMALLEST to the LARGEST.",
    explanation: "In ASCII table order: the numbers ('0'–'9': 48–57, '5' = 00110101₂ = 53) come before the symbol '@' (01000000₂ = 64) and the capital letters ('A'–'Z': 65–90, 'A' = 01000001₂ = 65), while the small letters ('a'–'z': 97–122, 'a' = 01100001₂ = 97) have the largest values.",
  },
  "f1-2.1.6-q13": {
    prompt: "The ASCII code of the character `1` is `00110001` and of the character `5` is `00110101`. Add them this way: keep `0011` and add the four digits on the right. Write the 8-bit ASCII code that results.",
    explanation: "0001 + 0101 = 0110, and the `0011` in front is kept. The resulting code is `00110110`, which is the character 6 (1 + 5 = 6).",
  },
  "f1-2.1.6-q14": {
    prompt: "Contoh 2.11 adds the ASCII codes `00110010` (character 2) and `00110101` (character 5) to get `00110111` (character 7). Which part is added?",
    options: { a: "Only the four digits on the left", b: "All eight digits of each code", c: "Only the four digits on the right", d: "Only the single rightmost digit" },
    explanation: "All the codes for the characters 0 to 9 start with `0011`. This part is kept and only 0010 + 0101 = 0111 is worked out.",
  },
  "f1-2.1.6-q15": {
    prompt: "Use the method of Contoh 2.12 to subtract the ASCII code `00110100` (character 4) from the ASCII code `00110111` (character 7). Keep `0011` in front and write the 8-bit ASCII code that results.",
    explanation: "Only the four digits on the right are subtracted: 0111 − 0100 = 0011. With `0011` in front, the code is `00110011`, which is the character 3.",
  },
  "f1-2.1.6-q16": {
    prompt: "Put in order the steps that use ASCII codes to show that adding the characters 4 and 5 matches the character 9.",
    steps: { s1: "Find the ASCII codes of the characters 4 and 5 in Jadual 2.7", s2: "Take the four digits on the right of each code: 0100 and 0101", s3: "Add 0100 + 0101 to get 1001", s4: "Put 0011 in front of 1001 to make 00111001", s5: "Look at Jadual 2.7: the code 00111001 stands for the character 9" },
    explanation: "The original codes must be found first, then only the four digits on the right are added. Once `0011` is put back in front, the character can be read from the table.",
  },
  "f1-2.1.6-q17": {
    prompt: "ASCII is enough for the English language. Why do Chinese and Japanese need other codes?",
    options: { a: "ASCII only represents the digits 0 to 9", b: "Each language has its own special characters", c: "ASCII is no longer used by computer systems", d: "The characters of those languages cannot be shown on a computer screen" },
    explanation: "ASCII has only 128 characters, which is enough for English. Other languages have their own special characters, so other codes are used.",
  },
  "f1-2.1.6-q18": {
    prompt: "Adam types the letter B. Put in order what happens from start to finish.",
    steps: { s1: "The character B on the keyboard is pressed", s2: "The ASCII code 01000010 is sent to the processing unit", s3: "The processing unit interprets the code as the character B", s4: "The letter B appears on the computer screen" },
    explanation: "The keyboard sends a code, not a picture of the letter. The processing unit interprets the ASCII code first, and only then does the letter appear on the screen.",
  },
  "f1-2.2-q01": {
    prompt: "Studio Door 1: An uncompressed `24-bit` RGB colour image measures `512 × 256` pixels. What is the size of its pixel data in **kilobytes (KB)**? (`24 bits = 3 bytes`, `1 KB = 1,024 bytes`)",
    explanation: "Total pixels = 512 × 256 = 131,072. Bytes = 131,072 × 3 = 393,216 bytes. Divide by 1,024 → 384 KB.",
  },
  "f1-2.2-q02": {
    prompt: "Studio Door 2: A stereo WAV audio clip (`2 channels`) with a duration of `16 seconds` is recorded at `16,000 Hz` and a bit depth of `16-bit`. What is its size in **kilobytes (KB)**?",
    explanation: "Bytes = (16,000 × 16 × 2 × 16) ÷ 8 = 1,024,000 bytes. Divide by 1,024 → 1,000 KB!",
  },
  "f1-2.2-q03": {
    prompt: "Studio Door 3: Sort all six of the following media file formats into the categories Digital Image Format and Digital Audio Format.",
    buckets: { img: "Digital Image Format", aud: "Digital Audio Format" },
    explanation: "JPEG, TIFF and GIF (as well as BMP) are image formats; WAV, MP3 and MIDI are audio formats.",
  },
  "f1-2.2-q04": {
    prompt: "Studio Door 4: Arrange the following storage sizes from the SMALLEST to the LARGEST.",
    steps: { s1: "8,192 bits" },
    explanation: "8,192 bits = 1,024 bytes = 1 KB < 500 KB < 2,048 KB (2 MB) < 1 GB (1,024 MB).",
  },
  "f1-2.2-q05": {
    prompt: "Studio Door 5: Match each of the following school multimedia project needs with the most suitable file format.",
    pairs: { p1: { left: "A high-resolution school magazine cover with no loss of quality, to be sent to the printing factory" }, p2: { left: "A small animated arrow icon (< 256 colours) on a club website" }, p3: { left: "A small podcast voice recording to be shared by smartphone" }, p4: { left: "Background music of a digital piano note score that can be edited again (a few KB in size)" } },
    explanation: "Choosing the right format balances the needs of compression, colour/voice support and file size.",
  },
  "f1-2.2-q06": {
    prompt: "Studio Door 6: A student has `16 MB` of space left on a pen drive. How many pictures of `512 KB` each can be stored?",
    options: { a: "32 pictures", b: "31 pictures", c: "3 pictures", d: "256 pictures" },
    explanation: "16 MB = 16 × 1,024 = 16,384 KB. 16,384 ÷ 512 = exactly 32 pictures. The answer 31 results if 16 MB is taken as 16,000 KB (16,000 ÷ 512 ≈ 31).",
  },
  "f1-2.2-q07": {
    prompt: "Studio Door 7: An image palette needs at least `100` different colours. What is the MINIMUM bit depth (`n`) needed so that `2ⁿ ≥ 100`?",
    explanation: "2⁶ = 64 (still less than 100), while 2⁷ = 128 ≥ 100, so at least 7 bits per pixel are needed.",
  },
  "f1-2.2-q08": {
    prompt: "Studio Door 8: Tap the line that contains a mistake in this student's audio file size calculation:",
    lines: { "0": "Given: 20,000 Hz, 16-bit, stereo (2 channels), duration 8 seconds", "1": "Step 1: Bit rate = 20,000 × 16 × 2 = 640,000 bps", "2": "Step 2: Total bits = 640,000 × 8 seconds = 5,120,000 bits", "3": "Step 3: Convert bits to bytes = 5,120,000 × 8 = 40,960,000 bytes" },
    explanation: "Converting bits → bytes must be DIVIDED by 8 (5,120,000 ÷ 8 = 640,000 bytes), not multiplied by 8 as in line 4!",
  },
  "f1-2.2-q09": {
    prompt: "Studio Door 9: Which action reduces the size of an audio file WITHOUT cutting the duration of the song?",
    options: { a: "Exporting the uncompressed WAV master file to the MP3 format", b: "Changing the channel from mono (1 channel) to stereo (2 channels)", c: "Increasing the bit depth from 16-bit to 24-bit", d: "Increasing the sample rate from 22.05 kHz to 44.1 kHz" },
    explanation: "MP3 compression makes the file about 10 times smaller while keeping the full duration of the song, while the other three options all make the file size bigger.",
  },
  "f1-2.2-q10": {
    prompt: "Studio Door 10: Convert `3 TB` to `gigabytes (GB)`.",
    explanation: "1 TB = 1,024 GB, so 3 × 1,024 = 3,072 GB.",
  },
  "f1-2.2-q11": {
    prompt: "Studio Door 11: Choose ALL the changes that INCREASE the file size of an uncompressed digital image.",
    options: { a: "Increasing the pixel dimensions (width × height)", b: "Increasing the scanning resolution from 150 dpi to 300 dpi", c: "Increasing the colour depth from 8-bit to 24-bit", d: "Compressing a BMP file to the JPEG format" },
    explanation: "Increasing the number of pixels (larger dimensions or a higher dpi scan) and increasing the bits per pixel make the file size bigger, while JPEG compression makes it smaller.",
  },
  "f1-2.2-q12": {
    prompt: "Studio Door 12: Put in order the process of digitising the sound of a guitar, from start to finish.",
    steps: { s1: "The analogue audio of the guitar produces electrical voltage", s2: "The ADC takes small samples of the voltage at set time intervals", s3: "Each sample is changed into one binary value", s4: "The binary values are stored in the computer" },
    explanation: "Digitising starts with the voltage from the analogue audio. The ADC first takes samples of that voltage, then changes them into binary values that can be stored.",
  },
  "f1-2.2-q13": {
    prompt: "Studio Door 13: The sampling rate goes up when higher quality is needed. Match each use with its sampling rate in Jadual 2.11.",
    pairs: { p1: { left: "Telephone", right: "11,025 Hz" }, p2: { left: "AM radio", right: "22,050 Hz" }, p3: { left: "Audio CD", right: "44,100 Hz" }, p4: { left: "HD DVD audio", right: "96,000 Hz" } },
    explanation: "Telephone speech needs the lowest rate, followed by AM radio and CD audio. HD DVD (high definition) audio uses the highest rate because more samples give a more accurate wave.",
  },
  "f1-2.2-q14": {
    prompt: "Studio Door 14: Choose ALL the media that can be used to store digital images.",
    options: { a: "Scanner", b: "Hard disk", c: "Flash drive", d: "Magnetic tape", e: "Computer monitor" },
    explanation: "Digital images are stored on media such as hard disks, flash drives, CDs, DVDs and magnetic tape. A scanner captures printed pictures, while a monitor only displays images.",
  },
  "f1-2.2-q15": {
    prompt: "Studio Door 15: An uncompressed colour avatar of `128 × 64` pixels uses 3 bytes for each pixel. What is the size of its pixel data in **kilobytes (KB)**?",
    explanation: "128 × 64 = 8,192 pixels and 8,192 × 3 = 24,576 bytes. Divide by 1,024 to get 24 KB.",
  },
  "f1-2.2-q16": {
    prompt: "Studio Door 16: Tap the wrong line in this student's way of working out the size of a greyscale image.",
    lines: { "0": "Given: a photo of 6 inches × 4 inches, resolution 100 dpi", "1": "Picture width = 6 × 100 = 600 pixels", "2": "Picture length = 4 × 100 = 400 pixels", "3": "Total pixels = 600 + 400 = 1,000 pixels", "4": "File size = total pixels × 1 byte" },
    explanation: "Total pixels is width × length, which is 600 × 400 = 240,000 pixels. A greyscale image uses 1 byte for each pixel, so its size is 240,000 bytes.",
  },
  "f1-2.2.1-q01": {
    prompt: "Match each of the following digital image or digital audio attributes with its correct unit of measurement.",
    pairs: { p1: { left: "Image resolution" }, p2: { left: "Image dimensions", right: "Pixels: width × height" }, p3: { left: "Audio sample rate" }, p4: { left: "Colour depth / Audio bit depth", right: "bits" } },
    explanation: "Resolution is measured in dpi, dimensions in the number of pixels (width × height), audio sample rate in Hz, and bit depth in bits.",
  },
  "f1-2.2.1-q02": {
    prompt: "Match each term in Chapter 2.2 with its description according to the textbook.",
    pairs: { p1: { left: "Pixel", right: "A small coloured dot that makes up a digital image display" }, p2: { left: "Colour depth", right: "The number of bits used to store the colour of one pixel" }, p3: { left: "Sample rate", right: "The number of audio signal samples taken in one second" }, p4: { left: "Audio channel", right: "Mono (1 channel) or Stereo (2 channels: Left and Right)" } },
    explanation: "Understanding the physical meaning of each attribute makes it easier for students to master all the file size calculation formulas.",
  },
  "f1-2.2.1-q03": {
    prompt: "What is the maximum number of colours that can be represented if an image has a colour depth of `4 bit`?",
    options: { a: "16 colours (2⁴)", b: "8 colours (2 × 4)", c: "4 colours", d: "256 colours" },
    explanation: "Table 2.10: an n-bit colour depth represents 2ⁿ colours, so 4 bits → 2⁴ = 2 × 2 × 2 × 2 = 16 colours.",
  },
  "f1-2.2.1-q04": {
    prompt: "A greyscale image uses a colour depth of `8-bit`. How many colour tones can be displayed?",
    options: { a: "256 colour tones (2⁸)", b: "16 colour tones (2 × 8)", c: "64 colour tones", d: "8 colour tones" },
    explanation: "2⁸ = 256 tones from black through grey to white.",
  },
  "f1-2.2.1-q05": {
    prompt: "Match each colour depth with the maximum number of colours (`2ⁿ`) it can represent.",
    pairs: { p1: { left: "1-bit (black and white)", right: "2 colours" }, p2: { right: "4 colours" }, p3: { right: "8 colours" }, p4: { left: "24-bit True Colour (RGB)", right: "16,777,216 (~16.7 million) colours" } },
    explanation: "Each additional 1 bit doubles the number of colours: 2¹=2, 2²=4, 2³=8, …, and 24-bit RGB gives 2²⁴ ≈ 16.7 million colours.",
  },
  "f1-2.2.1-q06": {
    prompt: "An audio file has a sample rate of `44.1 kHz` (44,100 Hz). What does `44,100 Hz` mean?",
    options: { a: "44,100 samples of the sound wave are recorded in 1 second", b: "The image has 44,100 pixels for every inch", c: "The duration of the song is 44,100 seconds", d: "The size of the file is 44,100 kilobytes" },
    explanation: "1 Hz means 1 sample per second, so 44,100 Hz (44.1 kHz, CD audio quality) takes 44,100 samples of the audio wave every second.",
  },
  "f1-2.2.1-q07": {
    prompt: "Match each of the following observations with the measurement attribute that explains it.",
    pairs: { p1: { left: "When a photo is enlarged (zoomed in), small coloured squares can be seen", right: "Pixel" }, p2: { left: "A school magazine printed at 300 dpi looks sharper than one printed at 72 dpi", right: "Resolution" }, p3: { left: "Headphones play the guitar sound in the left ear and the drum sound in the right ear", right: "2-channel stereo audio" }, p4: { left: "A 1-bit logo only shows black and white without any grey", right: "Colour depth" } },
    explanation: "Each visual and audio effect is directly related to pixels, dpi resolution, stereo channels or colour depth.",
  },
  "f1-2.2.1-q08": {
    prompt: "A digital banner has the dimensions `800 × 600`. What is the total number of pixels in the banner?",
    options: { a: "480,000 pixels", b: "1,400 pixels", c: "48,000 pixels", d: "800 pixels" },
    explanation: "Total pixels = width × height = 800 × 600 = 480,000 pixels.",
  },
  "f1-2.2.1-q09": {
    prompt: "Which unit of measurement is used ONLY for digital audio and is NOT used for digital still images?",
    options: { a: "Hertz (Hz): sample rate per second", c: "Pixel", d: "Kilobyte (KB): file storage size" },
    explanation: "Hertz measures the number of sound wave samples per second; dpi and pixels are used for images, while KB measures the storage size of both.",
  },
  "f1-2.2.1-q10": {
    prompt: "A 2-bit greyscale uses four codes. The smallest code is white, and the tone gets darker as the value of the code increases. Match each code with its tone.",
    pairs: { p1: { right: "White" }, p2: { right: "Light grey" }, p3: { right: "Dark grey" }, p4: { right: "Black" } },
    explanation: "The codes increase from 00, 01, 10 to 11, so the tone changes from White, Light grey, Dark grey to Black.",
  },
  "f1-2.2.1-q11": {
    prompt: "Match each of these image and audio terms with its meaning.",
    pairs: { p1: { left: "Digital image", right: "A picture captured and stored in the form of 0s and 1s" }, p2: { left: "Digital audio", right: "A sound signal that has been changed into binary numbers" }, p3: { left: "Bit pattern", right: "The arrangement of 0s and 1s that sets the colour of each pixel" }, p4: { left: "Bits per pixel", right: "The number of bits of information stored for each pixel" } },
    explanation: "A computer stores pictures and sounds as patterns of 0s and 1s. For an image, the bit pattern sets the colour of a pixel, and bits per pixel tells how many bits are used for one pixel.",
  },
  "f1-2.2.1-q12": {
    prompt: "The same song is recorded twice: Recording P at `8,000 Hz` and Recording Q at `44,100 Hz`. Why is Recording Q of better quality?",
    options: { a: "It lasts longer than Recording P", b: "It has more pixels per inch", c: "Its number of channels goes up to two", d: "Its digital wave shape is more accurate" },
    explanation: "Recording Q takes 44,100 samples per second. The more samples are taken, the closer the digital wave is to the original sound.",
  },
  "f1-2.2.1-q13": {
    prompt: "A music teacher records the sound of a flute on a computer. Match each recording term with its description.",
    pairs: { p1: { left: "Digitising", right: "The process of changing analogue audio into digital audio" }, p2: { left: "ADC", right: "The device that takes voltage samples and changes them into binary values" }, p3: { left: "Sample", right: "A small electrical voltage value taken at set time intervals" }, p4: { left: "Bit depth", right: "The number of bits that represent the recorded level of each sample" } },
    explanation: "In digitising, the ADC takes voltage samples at set time intervals. Each sample is changed into a binary value, and the bit depth decides how many bits that value has.",
  },
  "f1-2.2.1-q14": {
    prompt: "The Photography Club has a `72 dpi` image that looks clear on screen. The club wants to print it as a poster. What is suitable advice?",
    options: { a: "Use an image with a resolution of 300 dpi for printing", b: "Keep 72 dpi because it is already enough for printing", c: "Change the image unit from dpi to hertz", d: "Reduce the resolution to 24 dpi before printing" },
    explanation: "A resolution of 72 dpi is enough for display on a screen, but printing needs 300 dpi for the image to look sharp and clear.",
  },
  "f1-2.2.2-q01": {
    prompt: "Based on Table 2.14 in the textbook, sort the following image formats by whether their data CAN BE COMPRESSED or is NOT COMPRESSED.",
    buckets: { comp: "Can Be Compressed", uncomp: "Not Compressed (Large File Size)" },
    explanation: "According to Table 2.14: BMP does not compress the image data, so its file size is very large. JPEG compresses photos (quality drops slightly), GIF compresses images of up to 256 colours, and TIFF can be compressed without affecting the quality for printing.",
  },
  "f1-2.2.2-q02": {
    prompt: "Sort each of the following real uses into the MOST SUITABLE image file format based on Table 2.14.",
    cards: { c1: "Uploading Sports Day photographs to a website so that they open quickly", c2: "A simple animated cartoon sticker (< 256 colours)", c3: "Desktop publishing and the high-quality magazine printing industry", c4: "A simple 16-colour flat graphic icon on a website" },
    explanation: "JPEG is suitable for website photos; GIF is suitable for simple drawings/animations of up to 256 colours; TIFF is suitable for high-quality printing.",
  },
  "f1-2.2.2-q03": {
    prompt: "The SAME camera picture is saved as `gambar.bmp` and `gambar.jpg`. Which file is smaller and what is the effect?",
    options: { a: "gambar.jpg is smaller, but its compression reduces the quality slightly", b: "gambar.bmp is smaller because an uncompressed file uses less space", c: "Both files have exactly the same size in bytes because their dimensions are the same", d: "gambar.jpg only supports 2 colours" },
    explanation: "The JPEG format compresses photo data to reduce the file size considerably, but there is a slight loss in the quality of fine details.",
  },
  "f1-2.2.2-q04": {
    prompt: "Sort the following features into the `GIF` or `BMP` format.",
    cards: { c1: "Limited to a maximum of 256 colours only", c2: "Supports simple animation with several frames in one file", c3: "Supports up to 16.7 million colours without any compression", c4: "Produces high image quality but a very large file size" },
    explanation: "GIF limits the colours to 256 and supports animation; BMP stores pixel data without compression, up to 16.7 million colours.",
  },
  "f1-2.2.2-q05": {
    prompt: "Why is the TIFF format preferred over JPEG in the professional printing industry?",
    options: { a: "TIFF can be compressed WITHOUT affecting the image quality", b: "TIFF uses only 256 colours so that the printing machine moves faster", c: "TIFF is an audio file format", d: "JPEG cannot display more than 16 colours" },
    explanation: "Table 2.14 states that the TIFF format supports up to 16 million colours and can be compressed without losing image quality (lossless), which makes it very suitable for printing.",
  },
  "f1-2.2.2-q06": {
    prompt: "Why does a picture of a sunset saved as `.gif` look blotchy in the sky area?",
    options: { a: "The GIF format only supports up to 256 colours", b: "The GIF format is not compressed, so its colours overflow", c: "The GIF format automatically cuts the image width in half", d: "The GIF format only supports 1-bit black and white images" },
    explanation: "The colour transitions in the sky need thousands or millions of colours (a real photo has up to 16.7 million colours). When limited to 256 colours in GIF, obvious colour bands can be seen.",
  },
  "f1-2.2.2-q07": {
    prompt: "Match each of the following full names and features with the correct image file format abbreviation.",
    cards: { c4: "A photo compression format that loses a little quality when compressed" },
    explanation: "Knowing the full name and compression properties of each format helps students answer the Chapter 2 structured questions.",
  },
  "f1-2.2.2-q08": {
    prompt: "If the same photo is saved in BMP, TIFF (compressed) and JPEG formats, arrange them by file size from the LARGEST to the SMALLEST.",
    options: { a: "BMP (largest) → TIFF → JPEG (smallest)", b: "JPEG (largest) → TIFF → BMP (smallest)", d: "All three formats always have the same size" },
    explanation: "BMP, which is not compressed, is the largest, followed by TIFF (compression without loss of quality), and JPEG is the smallest. Note: the textbook answer table (page 146) says TIFF is \"very large\", but this question says the TIFF is compressed.",
  },
  "f1-2.2.2-q09": {
    prompt: "Which image format in Chapter 2.2 can store several picture frames in one file to produce a repeating animation on a website?",
    explanation: "The GIF format supports simple multi-frame animation in one image file.",
  },
  "f1-2.2.2-q10": {
    prompt: "The school website developer wants pages to open quickly on mobile data. Sort the following format choices.",
    buckets: { good: "Suitable & Fast for Websites", poor: "Too Heavy for a Mobile Web Gallery" },
    cards: { c1: "School activity photos in JPEG format", c2: "Uncompressed BMP image files", c3: "Large magazine print scans in TIFF format", c4: "Small button icons in GIF format (< 256 colours)" },
    explanation: "JPEG for photos and GIF for simple icons keep website downloads light, while BMP and TIFF are too heavy.",
  },
  "f1-2.2.2-q11": {
    prompt: "Which application can be used to save one photo as JPG, GIF, BMP, TIFF and PNG?",
    explanation: "IrfanView is software that can change image file formats through Save as. Audacity and AmazingMIDI are used for audio files.",
  },
  "f1-2.2.2-q12": {
    prompt: "JPEG, GIF, BMP and TIFF are the four formats in Jadual 2.14. According to the textbook, which other image file format is now becoming more popular?",
    explanation: "PNG is an image file format that is becoming more popular. WAV, MP3 and MIDI are audio file formats.",
  },
  "f1-2.2.2-q13": {
    prompt: "The GIF format supports up to 256 colours. Sort these images by whether they are suitable to be saved as GIF.",
    buckets: { ok: "Suitable as GIF", no: "Over the GIF colour limit" },
    cards: { c1: "A cartoon drawing with 40 colours", c2: "A beach photo with 2 million colours", c3: "A club logo with 256 colours", c4: "A family portrait with 65,536 colours", c5: "A button icon with 16 colours", c6: "A hibiscus photo with 16 million colours" },
    explanation: "The GIF limit is 256 colours, so simple drawings and icons still fit. Photos with thousands or millions of colours are better saved as JPEG, BMP or TIFF.",
  },
  "f1-2.2.2-q14": {
    prompt: "Sort each feature under the format JPEG, BMP or TIFF based on Jadual 2.14.",
    cards: { c1: "Its compression lowers the image quality", c2: "Its image data cannot be compressed", c3: "Can be compressed without harming quality", c4: "Commonly used by low-quality digital cameras", c5: "Widely used in desktop publishing", c6: "Its files are large because there is no compression" },
    explanation: "Compression is what separates the three formats: JPEG compresses but loses quality, TIFF compresses without harming quality, and BMP cannot be compressed.",
  },
  "f1-2.2.3-q01": {
    prompt: "An uncompressed greyscale image measures `100 × 80` pixels with a colour depth of `8-bit` (`1 byte` per pixel). What is its file size in **bytes**?",
    explanation: "Total pixels = 100 × 80 = 8,000 pixels. At 8 bits = 1 byte per pixel, the file size = 8,000 bytes (64,000 bits).",
  },
  "f1-2.2.3-q02": {
    prompt: "An uncompressed 24-bit RGB colour image (`3 bytes` per pixel) has the dimensions `200 × 100` pixels. What is its file size in **bytes**?",
    explanation: "Total pixels = 200 × 100 = 20,000. Each 24-bit pixel uses 3 bytes → 20,000 × 3 = 60,000 bytes.",
  },
  "f1-2.2.3-q03": {
    prompt: "When the resolution (dpi) and colour depth of an image are INCREASED, what will happen?",
    options: { a: "The image quality becomes sharper and clearer AND the file size increases", b: "The image quality improves AND the file size becomes smaller", c: "The image quality gets worse AND the file size increases", d: "The file size stays the same regardless of the resolution value" },
    explanation: "A higher resolution adds more pixels, while a higher colour depth adds more bits per pixel, which increases both the quality and the file size.",
  },
  "f1-2.2.3-q04": {
    prompt: "Based on Example 2.14 in the textbook: a photo measuring `2 inches × 3 inches` is scanned at a resolution of `100 dpi`. What is the total number of pixels in the photo?",
    explanation: "Width = 2 × 100 = 200 pixels; Height = 3 × 100 = 300 pixels → Total pixels = 200 × 300 = 60,000 pixels. The dpi value must be multiplied by the width AND the height (not 2 × 3 × 100 = 600).",
  },
  "f1-2.2.3-q05": {
    prompt: "If BOTH the width and height of an uncompressed BMP image are doubled (for example from `100 × 100` to `200 × 200`) with the same colour depth, the file size will become:",
    options: { a: "4 times larger", b: "2 times larger", c: "Half the original size", d: "Unchanged" },
    explanation: "100 × 100 = 10,000 pixels compared with 200 × 200 = 40,000 pixels: doubling both dimensions multiplies the total pixels by 2 × 2 = 4 times!",
  },
  "f1-2.2.3-q06": {
    prompt: "A small black and white icon with the dimensions `16 × 16` pixels uses a colour depth of `1-bit`. What is the size of its pixel data in **bytes**?",
    explanation: "16 × 16 = 256 pixels × 1 bit = 256 bits. Convert bits to bytes: 256 ÷ 8 = 32 bytes.",
  },
  "f1-2.2.3-q07": {
    prompt: "Changing an uncompressed image from `8-bit` greyscale to `24-bit` RGB colour (at the same dimensions) will multiply the size of the pixel data by:",
    options: { a: "3 times", b: "16 times", c: "24 times", d: "It drops to one third" },
    explanation: "24 bits ÷ 8 bits = 3 times the number of bits for each pixel (from 1 byte/pixel to 3 bytes/pixel).",
  },
  "f1-2.2.3-q08": {
    prompt: "What is the maximum number of colours (`2ⁿ`) that can be displayed by an image with a `6-bit` colour depth?",
    explanation: "2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64 colours.",
  },
  "f1-2.2.3-q09": {
    prompt: "Why does reducing an image's colour depth from 24-bit to 4-bit lower the display quality of the image?",
    options: { a: "Only 16 colours are left, so smooth tones become rough patches", b: "The width and height of the image shrink by 20 pixels", c: "A 4-bit image cannot be displayed on a computer screen", d: "Reducing the colour depth makes the file size bigger" },
    explanation: "4-bit only represents 2⁴ = 16 colours. The reduction from 16.7 million colours to 16 colours forces neighbouring tones to be merged into flat colours that are less realistic.",
  },
  "f1-2.2.3-q10": {
    prompt: "An image has `1,024` pixels and uses a colour depth of `8-bit` (`1 byte/pixel`). What is the size of its pixel data in **kilobytes (KB)**? (`1 KB = 1,024 bytes`)",
    explanation: "1,024 pixels × 1 byte = 1,024 bytes = 1 KB.",
  },
  "f1-2.2.3-q11": {
    prompt: "Compare Image X (`400 × 300`, 8-bit) with Image Y (`200 × 300`, 16-bit), both uncompressed. How do their pixel data sizes compare?",
    options: { a: "Both are the same size", b: "Image X is larger because it has more pixels", c: "Image Y is larger because 16-bit is more than 8-bit", d: "They cannot be compared without knowing the dpi value" },
    explanation: "X: 120,000 pixels × 1 byte = 120,000 bytes. Y: 60,000 pixels × 2 bytes = 120,000 bytes (both are 960,000 bits). Half the number of pixels combined with twice the bit depth gives the same size!",
  },
  "f1-2.2.3-q12": {
    prompt: "In a 24-bit RGB colour image, how many **bytes** are used to store ONE pixel?",
    explanation: "24 bits ÷ 8 bits per byte = 3 bytes (1 byte Red + 1 byte Green + 1 byte Blue).",
  },
  "f1-2.2.3-q13": {
    prompt: "An image with a resolution of `72 dpi` has 72 × 72 = 5,184 pixels in one square inch. How many pixels are there in one square inch of an image with a resolution of `50 dpi`?",
    explanation: "Each square inch is 50 pixels wide and 50 pixels high, so 50 × 50 = 2,500 pixels.",
  },
  "f1-2.2.3-q14": {
    prompt: "Dimensions can also be used to compare the resolution of images. Which of these images has the LOWEST resolution?",
    options: { a: "1024 × 768 pixels", b: "1920 × 1080 pixels", c: "800 × 600 pixels", d: "640 × 480 pixels" },
    explanation: "The 640 × 480 image has the fewest pixels, 307,200 pixels. The fewer the pixels, the lower the resolution.",
  },
  "f1-2.2.3-q15": {
    prompt: "A photo measuring 5 inches × 4 inches has a resolution of `60 dpi`. How many pixels does it have in total?",
    explanation: "5 × 60 = 300 pixels and 4 × 60 = 240 pixels, so the total is 300 × 240 = 72,000 pixels. Both measurements must be multiplied by the dpi.",
  },
  "f1-2.2.3-q16": {
    prompt: "The dimensions of a BMP image are reduced from `2000 × 1000` pixels to `1000 × 500` pixels. Its colour depth stays at 24 bits. What is the effect?",
    options: { a: "The number of colours goes down, but the file size stays the same", b: "The number of colours and the file size both stay the same", c: "The number of colours stays the same, but the file size goes down", d: "The number of colours stays the same, but the file size goes up" },
    explanation: "The number of colours is set by the colour depth, which has not changed. There are fewer pixels, so fewer bits and bytes are needed.",
  },
  "f1-2.2.3-q17": {
    prompt: "A retro game graphic needs only 16 colours, so each pixel uses 4 bits. If the graphic is `40 × 20` pixels and uncompressed, what is its size in **bytes**?",
    explanation: "Total pixels = 40 × 20 = 800. Each pixel uses 4 bits, so 800 × 4 = 3,200 bits and 3,200 ÷ 8 = 400 bytes.",
  },
  "f1-2.2.3-q18": {
    prompt: "Zul worked out the file size of a **colour** image of `50 × 40` pixels as `2,000` bytes. What was Zul's mistake?",
    options: { a: "He forgot to multiply by 3 bytes for each pixel", b: "He should have added 50 and 40, not multiplied them", c: "He should have used 1 bit for each pixel", d: "He should have multiplied his answer by 1,024 bytes" },
    explanation: "Each colour pixel is made from red, blue and green, which is 3 bytes. The correct size is 2,000 × 3 = 6,000 bytes.",
  },
  "f1-2.2.4-q01": {
    prompt: "Which formula in the textbook is used to calculate the bit rate (in bps) of a digital audio file?",
    options: { a: "Sample rate (Hz) × Bit depth (bits) × Channels", b: "Sample rate (Hz) + Bit depth (bits) + Channels", c: "Width × Height × Colour depth", d: "Sample rate (Hz) ÷ Bit depth (bits)" },
    explanation: "Chapter 2.2.4 (page 53): Bit rate = Sample rate (Hz) × Bit depth (bits) × Channels, measured in bits per second (bps).",
  },
  "f1-2.2.4-q02": {
    prompt: "A mono voice recording (`1 channel`) is recorded at a sample rate of `8,000 Hz` with a bit depth of `8-bit`. What is its bit rate in **bps**?",
    explanation: "Bit rate = 8,000 × 8 × 1 (mono) = 64,000 bps.",
  },
  "f1-2.2.4-q03": {
    prompt: "A stereo sound effect (`2 channels`) uses a sample rate of `10,000 Hz` and a bit depth of `16-bit`. What is its bit rate in **bps**?",
    explanation: "Bit rate = 10,000 × 16 × 2 (stereo) = 320,000 bps.",
  },
  "f1-2.2.4-q04": {
    prompt: "Predict what happens when an audio recording in Audacity is changed from **Mono** to **Stereo** (with the sample rate, bit depth and duration kept the same):",
    options: { a: "The file size doubles", b: "The file size stays the same as the original", c: "The file size shrinks to half", d: "The duration of the song becomes twice as long" },
    explanation: "The number of channels doubles from 1 to 2. Stereo audio records two separate channels (Left and Right), which doubles the bit rate and the uncompressed file size, while the duration stays the same.",
  },
  "f1-2.2.4-q05": {
    prompt: "An audio stream has a bit rate of `80,000 bps` and a duration of `5 seconds`. What is its uncompressed file size in **bytes**? (`1 byte = 8 bits`)",
    explanation: "Total bits = 80,000 × 5 = 400,000 bits. Divide by 8 → 50,000 bytes.",
  },
  "f1-2.2.4-q06": {
    prompt: "Example 2.13 in the textbook: CD-quality stereo audio (`2 channels`) has a sample rate of `44,100 Hz` and a bit depth of `16-bit`. What is its bit rate?",
    explanation: "44,100 × 16 × 2 = 1,411,200 bits per second (≈ 1.41 Mbps).",
  },
  "f1-2.2.4-q07": {
    prompt: "Recording A (`22,050 Hz, 16-bit, stereo`) compared with Recording B (`44,100 Hz, 8-bit, stereo`), both with a duration of 10 seconds in WAV format. How do their file sizes compare?",
    options: { a: "Both recordings are the same size", b: "Recording A is twice as large", c: "Recording B is four times as large", d: "Recording B is smaller because 8-bit is less than 16-bit" },
    explanation: "Recording A: 22,050 × 16 × 2 = 705,600 bps. Recording B: 44,100 × 8 × 2 = 705,600 bps. Half the sample rate and twice the bit depth give the same bit rate, so after multiplying by 10 seconds the file sizes are also the same!",
  },
  "f1-2.2.4-q08": {
    prompt: "Why does increasing the audio bit depth from 8-bit to 16-bit produce better sound quality?",
    options: { a: "Each sample is recorded with 65,536 levels compared with 256 levels", b: "The sample rate also doubles, so more samples are recorded per second", c: "The file size becomes smaller, so the sound plays more smoothly", d: "The number of colour pixels in the sound wave increases" },
    explanation: "16-bit gives 2¹⁶ = 65,536 amplitude levels compared with 2⁸ = 256 levels for 8-bit. More bits per sample allow the sound wave to be recorded with finer precision, closer to the original wave, which reduces noise. The sample rate does not change, while the file size becomes larger.",
  },
  "f1-2.2.4-q09": {
    prompt: "A mono WAV recording (`1 channel`) with a duration of `10 seconds` uses a sample rate of `8,000 Hz` and a bit depth of `16-bit`. What is its file size in **bytes**?",
    explanation: "Total bits = 8,000 × 16 × 1 × 10 = 1,280,000 bits. Divide by 8 bits per byte = 160,000 bytes.",
  },
  "f1-2.2.4-q10": {
    prompt: "If the sample rate is multiplied by 2, the bit depth is multiplied by 2, AND the channel is changed from mono to stereo for a 1-minute WAV clip, the file size becomes:",
    options: { a: "8 times larger (2 × 2 × 2)", b: "6 times larger (2 + 2 + 2)", c: "2 times larger", d: "8 times smaller" },
    explanation: "All three factors are multiplied in the formula: 2 × 2 × 2 = 8 times the original size.",
  },
  "f1-2.2.4-q11": {
    prompt: "What do the letters `L` and `R` mean in the stereo audio wave display (Figure 2.14 in the textbook)?",
    options: { a: "The Left and Right audio channels", b: "Loud and Reduced sound levels", c: "The Lossy (compressed) and Raw formats", d: "Length and Resolution" },
    explanation: "Figure 2.14 in the textbook labels the stereo channels as L: Left and R: Right.",
  },
  "f1-2.2.4-q12": {
    prompt: "How many audio channels are used by a **mono** recording?",
    explanation: "Mono audio uses 1 channel, while stereo audio uses 2 channels.",
  },
  "f1-2.2.4-q13": {
    prompt: "Which unit is commonly used to measure the bit rate of digital audio?",
    options: { a: "dots per inch (dpi)", b: "bits per second (bps)", c: "megabytes (MB)", d: "bits per pixel (ppb)" },
    explanation: "The bit rate counts the number of bits for each second of audio, so its unit is bits per second or bps. The units dpi and ppb are used for images.",
  },
  "f1-2.2.4-q14": {
    prompt: "The bit rate of an audio file is `128,000 bps`. What does this mean?",
    options: { a: "The whole audio lasts 128,000 seconds", b: "The whole audio file is 128,000 bytes", c: "128,000 audio samples are taken every second", d: "Each second of audio playback is represented by 128,000 bits" },
    explanation: "The unit bps means bits per second. Each second of playback of this audio uses 128,000 bits.",
  },
  "f1-2.2.4-q15": {
    prompt: "An interview is recorded in mono at a sampling rate of `22,050 Hz` with a bit depth of `16-bit`. What is its bit rate in **bps**?",
    explanation: "Mono audio has one channel, so 22,050 × 16 × 1 = 352,800 bps.",
  },
  "f1-2.2.4-q16": {
    prompt: "The sound of a bell is recorded in stereo at `5,000 Hz` with a bit depth of `8-bit` (1 byte) for 4 seconds. What is its uncompressed file size in **bytes**?",
    explanation: "File size = 5,000 × 1 byte × 2 channels × 4 seconds = 40,000 bytes.",
  },
  "f1-2.2.4-q17": {
    prompt: "A WAV recording at `44,100 Hz` is saved again at `22,050 Hz`. Its bit depth, channels and duration stay the same. Predict the new file size.",
    options: { a: "It stays the same as the original size", b: "It becomes half the original size", c: "It becomes twice the original size", d: "It becomes a quarter of the original size" },
    explanation: "Only one factor in the formula changes: 22,050 is half of 44,100. So the file size also becomes half.",
  },
  "f1-2.2.4-q18": {
    prompt: "Which recording setting gives the HIGHEST bit rate?",
    explanation: "22,050 × 8 × 2 = 352,800 bps. The others are 8,000 × 16 × 2 = 256,000 bps, 22,050 × 8 × 1 = 176,400 bps and 11,025 × 16 × 1 = 176,400 bps.",
  },
  "f1-2.2.4-q19": {
    prompt: "Lina works out the bit rate of a **stereo** recording of `8,000 Hz`, `16-bit` as 8,000 × 16 = 128,000 bps. What needs to be corrected?",
    options: { a: "Multiply the result by 2 channels", b: "Divide that answer by 8 bits", c: "Add 16 to 8,000 first", d: "Multiply again by the length of the recording" },
    explanation: "Stereo audio uses two channels, so the correct rate is 8,000 × 16 × 2 = 256,000 bps. The duration is used only for the file size.",
  },
  "f1-2.2.4-q20": {
    prompt: "An audio file has a bit rate of `128,000 bps`, a sampling rate of `8,000 Hz` and a bit depth of `8-bit`. How many channels does it have?",
    explanation: "8,000 × 8 = 64,000 bps for one channel. Since 128,000 ÷ 64,000 = 2, this audio is stereo.",
  },
  "f1-2.2.5-q01": {
    prompt: "Three of the following options are digital image file formats. Which one is DIFFERENT (it is an audio file format)?",
    explanation: "WAV (Waveform Audio File Format) is a digital audio file format, while TIFF, BMP and GIF are digital image file formats.",
  },
  "f1-2.2.5-q02": {
    prompt: "Among `WAV`, `MP3` and `MIDI`, why is the `MIDI (.mid)` file size VERY SMALL (only a few kilobytes) and why can it NOT record human singing?",
    options: { a: "MIDI stores musical note instructions, not actual sound waves", b: "MIDI compresses vocals 1,000 times more strongly than MP3", c: "MIDI only records the left channel", d: "MIDI is an uncompressed studio vocal recording format" },
    explanation: "MIDI stores the instruction codes of musical notes (pitch, duration, type of instrument) to be played by a sound card or an electronic musical instrument, not samples of human sound waves.",
  },
  "f1-2.2.5-q03": {
    prompt: "A piano instrumental with a duration of 3 minutes is saved in the `.wav`, `.mp3` and `.mid` formats. Arrange their file sizes from the LARGEST to the SMALLEST.",
    explanation: "The uncompressed WAV is the largest (~10 MB per minute, ~30 MB for 3 minutes), the compressed MP3 is about ~1 MB per minute (~3 MB), while MIDI is the smallest, only a few kilobytes.",
  },
  "f1-2.2.5-q04": {
    prompt: "Three of the following statements about the `MP3` format are TRUE. Which statement is DIFFERENT (FALSE)?",
    options: { a: "MP3 stores audio without any compression, which makes its file size larger than WAV", b: "MP3 removes sound frequencies that human hearing barely detects in order to reduce the file size", c: "MP3 is popular for streaming and portable music players because of its small file size", d: "MP3 can store recordings of human speech and singing" },
    explanation: "WAV is not compressed; MP3 uses a compression technique so that its size is much smaller than WAV.",
  },
  "f1-2.2.5-q05": {
    prompt: "Amir records the school choir singing Negaraku as the studio master recording before it is edited. Which format keeps the highest ORIGINAL AUDIO QUALITY?",
    options: { a: "WAV: uncompressed audio waves with full quality", b: "MIDI: has the smallest file size", c: "Low bit rate MP3: removes some of the sound data", d: "JPEG: a compressed image format" },
    explanation: "MIDI cannot record the human voice, while MP3 performs lossy compression; the WAV format keeps the full quality of the original sound waves.",
  },
  "f1-2.2.5-q06": {
    prompt: "Look at the following `(Not Compressed, Compressed)` pairs. Which pair is DIFFERENT (in the wrong order)?",
    explanation: "The pair (MP3, WAV) puts the compressed format first! BMP and WAV are not compressed, while JPEG, GIF and MP3 are compressed formats.",
  },
  "f1-2.2.5-q07": {
    prompt: "Choose TWO audio file formats that store recordings of actual sound waves (they can play back recordings of the human voice).",
    explanation: "WAV and MP3 both store sound waves, including human vocals, while MIDI only stores instrument note instructions.",
  },
  "f1-2.2.5-q08": {
    prompt: "According to Table 2.15 in the textbook, an MP3 song with a duration of 3 minutes is about `3 MB` in size. Approximately how many of these MP3 songs can fit in `1 GB` of storage?",
    options: { a: "Nearly 300–340 songs", b: "About 3,072 songs", c: "About 42 songs", d: "Only 1 song" },
    explanation: "1 GB = 1,024 MB, so 1,024 MB ÷ 3 MB ≈ 341 songs. Table 2.15 in the textbook states that 1 GB of storage can hold nearly 300 MP3 songs of 3 MB each. Multiplying (1,024 × 3 = 3,072) reverses the direction of the conversion, while dividing by 8 again (≈ 42) mixes up bits and bytes.",
  },
  "f1-2.2.5-q09": {
    prompt: "Three of the following situations are suitable for the `MIDI` format. Which situation is DIFFERENT (it cannot use MIDI)?",
    options: { a: "Recording an oral history interview with the voices of grandfather and grandmother", b: "Connecting an electronic music keyboard to a computer to edit the notes of a song", c: "Storing the background music melody of a computer game in a very small file size", d: "Changing the sound of a composed melody from piano to flute without recording again" },
    explanation: "An interview with human voices needs an audio wave recording such as WAV or MP3; MIDI only generates the notes of electronic musical instruments.",
  },
  "f1-2.2.5-q10": {
    prompt: "Why does converting an `.mp3` file back to the `.wav` format NOT restore the original studio quality that has been lost?",
    options: { a: "The sound data removed during MP3 compression is lost permanently", b: "The original quality of the WAV format is lower than MP3", c: "The Audacity software deletes one stereo channel when exporting WAV", d: "The conversion ACTUALLY restores 100% of the original studio quality" },
    explanation: "MP3 compression is one-way: once some of the sound frequencies are removed, saving it again as WAV cannot recreate the lost data. The conversion only makes the file size bigger without restoring the original details.",
  },
  "f1-2.2.5-q11": {
    prompt: "What free audio editing software can be used to examine audio files such as WAV and MP3?",
    explanation: "Audacity is audio editing software. IrfanView is for images, Notepad is for text and Scratch is for building programs.",
  },
  "f1-2.2.5-q12": {
    prompt: "Three of the following features are true of the `WAV` format. Which feature is DIFFERENT (wrong)?",
    options: { a: "Has the smallest file size of all audio formats", b: "Developed by Microsoft and IBM for personal computers", c: "Stores audio waves without compression", d: "Produces high audio quality that is suitable for professional recording" },
    explanation: "The WAV format produces the LARGEST file size compared with MP3 and MIDI because its data is not compressed.",
  },
  "f1-2.2.5-q13": {
    prompt: "A studio recording file ends with `.wav`. What is the name of this format short for?",
    explanation: "WAV comes from Waveform Audio File Format. MIDI is Musical Instrument Digital Interface, while GIF and TIFF are image formats.",
  },
  "f1-2.2.5-q14": {
    prompt: "What is MP3 short for?",
    explanation: "MP3 is short for MPEG Layer III. The format was developed by the Moving Picture Expert Group (MPEG).",
  },
  "f1-2.2.5-q15": {
    prompt: "Notes from an electronic keyboard are saved as a `.mid` file. Where does the word MIDI come from?",
    explanation: "MIDI comes from Musical Instrument Digital Interface. The name fits because MIDI records and controls the notes of musical instruments.",
  },
  "f1-2.2.5-q16": {
    prompt: "When can the audio quality of MIDI be higher than WAV?",
    options: { a: "When the MIDI file is changed to MP3", b: "When its set of audio instructions is complete and accurate", c: "When a singer's voice is recorded in it", d: "When its file size is bigger than the WAV file" },
    explanation: "MIDI stores instructions, not sound. If the instructions are complete and accurate, the music produced can be of higher quality than a WAV recording.",
  },
  "f1-2.2.5-q17": {
    prompt: "Choose ALL the true statements about converting audio formats.",
    options: { a: "A MIDI file is easy to change to WAV", b: "An MP3 file is easy to change to MIDI with any application", c: "A MIDI file is easy to change to MP3", d: "A WAV file needs a special application to be changed to MIDI", e: "A WAV file cannot be changed to MP3" },
    explanation: "MIDI files are easy to change to WAV, MP3 and other formats. The other direction is hard and needs a special application. WAV can be exported to MP3 with Audacity.",
  },
  "f1-2.2.5-q18": {
    prompt: "Three of these four statements are TRUE. Which statement is FALSE?",
    options: { a: "The track shape of MP3 audio looks the same as a WAV file", b: "The WAV format was developed for personal computers", c: "The data in a WAV file is not compressed", d: "The MP3 format was developed by Microsoft and IBM" },
    explanation: "MP3 was developed by the Moving Picture Expert Group (MPEG). The format developed by Microsoft and IBM is WAV.",
  },
  "f1-2.2.5-q19": {
    prompt: "The same MIDI file is played on two computers, but the music is of better quality on the second one. What is the reason?",
    options: { a: "A MIDI file throws away data that cannot be heard", b: "The second computer changes the file to MP3 first", c: "Its quality depends on the device that plays it", d: "A MIDI file stores a different recording for each computer" },
    explanation: "MIDI stores only instructions. The actual sound is produced by the device, so a better device produces better music.",
  },
  "f1-2.2.5-q20": {
    prompt: "Choose ALL the things that are stored in a MIDI file.",
    options: { a: "A set of instructions to produce music", b: "A recording of a singer's voice", c: "Musical notes", d: "Sound waves in the form of bit patterns", e: "Information about the sound of musical instruments" },
    explanation: "MIDI stores a set of instructions and related data such as musical notes, songs and instrument sounds. The actual sound is not stored as bit patterns of 0s and 1s.",
  },
  "f1-2.2.6-q01": {
    prompt: "Arrange the following six units of computer data measurement from the SMALLEST to the LARGEST.",
    steps: { s2: "byte (B)", s3: "kilobyte (KB)", s4: "megabyte (MB)", s5: "gigabyte (GB)", s6: "terabyte (TB)" },
    explanation: "The smallest unit is the bit → byte (8 bits) → kilobyte (1,024 B) → megabyte (1,024 KB) → gigabyte (1,024 MB) → terabyte (1,024 GB).",
  },
  "f1-2.2.6-q02": {
    prompt: "Arrange the following five file sizes from the SMALLEST to the LARGEST.",
    steps: { s1: "400 bits", s2: "500 bytes" },
    explanation: "400 bits = 50 bytes < 500 bytes < 100 KB < 50 MB < 2 GB (2,048 MB).",
  },
  "f1-2.2.6-q03": {
    prompt: "Look at both the number AND its unit! Arrange the following storage sizes from the SMALLEST to the LARGEST.",
    steps: { s1: "2,048 bytes" },
    explanation: "Convert to equivalent units before comparing the numbers: 2,048 bytes = 2 KB < 512 KB (0.5 MB) < 3 MB < 1,500 MB (~1.46 GB) < 1 TB (1,024 GB).",
  },
  "f1-2.2.6-q04": {
    prompt: "According to Chapter 2.2.6 (Table 2.15 in the textbook), `1 kilobyte (KB)` of computer data equals how many `bytes`?",
    options: { a: "1,024 bytes", b: "1,000 bytes", c: "8 bytes", d: "512 bytes" },
    explanation: "Textbook page 60 states clearly: 1 kilobyte = 1,024 bytes (2¹⁰), not 1,000 bytes.",
  },
  "f1-2.2.6-q05": {
    prompt: "An image file has a size of `5,120 KB`. What is its size in `megabytes (MB)`?",
    explanation: "Converting KB → MB moves to a larger unit, so divide by 1,024: 5,120 ÷ 1,024 = 5 MB.",
  },
  "f1-2.2.6-q06": {
    prompt: "How many **bits** are there in `3 KB`?",
    options: { a: "24,576 bits (3 × 1,024 × 8)", b: "3,072 bits (forgot to multiply by 8)", c: "24,000 bits (used 1,000 instead of 1,024)", d: "384 bits (divided by 8)" },
    explanation: "3 KB × 1,024 = 3,072 bytes; then 3,072 bytes × 8 bits per byte = 24,576 bits.",
  },
  "f1-2.2.6-q07": {
    prompt: "Arrange the conversion steps for changing a total audio size from `bits` to `megabytes (MB)`.",
    steps: { s1: "Start with the total audio size in bits (Bit rate × Time)", s2: "Divide by 8 to convert bits → bytes", s3: "Divide by 1,024 to convert bytes → kilobytes (KB)", s4: "Divide by 1,024 once more to convert kilobytes → megabytes (MB)" },
    explanation: "Converting bits → bytes divides by 8, while each step up after bytes (KB, MB, GB, TB) divides by 1,024.",
  },
  "f1-2.2.6-q08": {
    prompt: "How many `megabytes (MB)` of storage space does a pen drive with a capacity of `2 GB` have?",
    explanation: "Converting GB → MB moves to a smaller unit, so multiply by 1,024: 2 × 1,024 = 2,048 MB.",
  },
  "f1-2.2.6-q09": {
    prompt: "Arrange the following four media files from the SMALLEST to the LARGEST.",
    steps: { s1: "MIDI ringtone 16,384 bits", s2: "Text notes 45 KB", s3: "Short WAV clip 4 MB", s4: "MP3 podcast 40,960 KB" },
    explanation: "Convert first: 16,384 bits ÷ 8 = 2,048 bytes = 2 KB < 45 KB < 4 MB < 40,960 KB ÷ 1,024 = 40 MB. Compare the actual sizes, not the file types.",
  },
  "f1-2.2.6-q10": {
    prompt: "A folder contains four video clips, each with a size of `512 MB`. What is the total size of the folder in `gigabytes (GB)`?",
    explanation: "4 × 512 MB = 2,048 MB, and 2,048 ÷ 1,024 = 2 GB.",
  },
  "f1-2.2.6-q11": {
    prompt: "A message of 100 bytes contains 100 characters. What is the size of a message that contains `2,048` characters?",
    options: { a: "2 kilobytes", b: "2 megabytes", c: "2 bytes", d: "16 kilobytes" },
    explanation: "One character is 1 byte, so 2,048 characters = 2,048 bytes. 2,048 ÷ 1,024 = 2 kilobytes.",
  },
  "f1-2.2.6-q12": {
    prompt: "Each of these settings is used to record one minute of audio without compression. Put the file sizes in order from SMALLEST to LARGEST.",
    steps: { s1: "Human voice: 22,050 Hz, 1 byte, mono", s2: "CD audio: 44,100 Hz, 2 bytes, stereo", s3: "DVD audio: 48,000 Hz, 2 bytes, stereo", s4: "DVD-audio: 48,000 Hz, 3 bytes, stereo", s5: "Blu-ray: 192,000 Hz, 3 bytes, stereo" },
    explanation: "The size depends on the product of the sampling rate, the bit depth and the number of channels. Jadual 2.16 shows the size growing from 1,323,000 bytes to 69,120,000 bytes.",
  },
  "f1-2.2.6-q13": {
    prompt: "Stereo audio is recorded at 48 kHz, 16 bit for 2 minutes. Put in order the steps to work out its file size in megabytes.",
    steps: { s1: "Change the measurements to 48,000 Hz, 2 bytes and 120 seconds", s2: "Multiply 48,000 × 2 × 2 × 120 to get 23,040,000 bytes", s3: "Divide 23,040,000 by 1,024 to get 22,500 kilobytes", s4: "Divide 22,500 by 1,024 to get about 21.97 megabytes" },
    explanation: "The file size formula uses Hz, bytes and seconds, so the units must be changed first. Once you have bytes, divide by 1,024 for each larger unit.",
  },
  "f1-2.2.6-q14": {
    prompt: "According to Jadual 2.15, which storage can hold almost 100 high-quality DVD films?",
    options: { a: "1 kilobyte", b: "1 megabyte", c: "1 gigabyte", d: "1 terabyte" },
    explanation: "One terabyte equals 1,024 gigabytes and can hold almost 100 high-quality DVD films. One gigabyte is only enough for almost 300 MP3 songs.",
  },
  "f1-3.1-q01": {
    prompt: "Glacier Door 1: Match each standard flowchart symbol with its function.",
    pairs: { p1: { left: "Capsule / Oval" }, p2: { left: "Parallelogram" }, p3: { left: "Rectangle", right: "Process / Calculation (SETKAN / formula)" }, p4: { left: "Rhombus (diamond)", right: "Selection / Loop Condition Test" } },
    explanation: "Using the four basic flowchart symbols correctly must be mastered for every ASK question on drawing flowcharts.",
  },
  "f1-3.1-q02": {
    prompt: "Glacier Door 2: Do the desk check carefully! What is the final value of `s` that is displayed?",
    explanation: "i=1 (<3): s=2*2=4. i=2 (<3): s=4*2=8. i=3 (>=3): s=8+3=11. i=4 (>=3): s=11+4=15. The loop ends → 15!",
  },
  "f1-3.1-q03": {
    prompt: "Glacier Door 3: This algorithm should display `5, 4, 3, 2, 1` followed by `\"Mula!\"` (Start!). Tap the line that contains the error:",
    explanation: "`ULANG–SEHINGGA` STOPS as soon as the `SEHINGGA` condition becomes TRUE! After displaying 5, `n` becomes 4 and `4 > 0` is TRUE straight away, so it stops early. It should be `SEHINGGA n = 0`.",
  },
  "f1-3.1-q04": {
    prompt: "Glacier Door 4: Rearrange the algorithm that adds up ONLY the positive numbers from 6 inputs.",
    steps: { s1: "MULA & SETKAN jumlah = 0 (START & SET)", s2: "UNTUK i = 1 HINGGA 6 (FOR i = 1 TO 6)", s3: "  MASUKKAN x (INPUT x)", s4: "  JIKA x > 0, jumlah = jumlah + x, TAMAT JIKA (IF, END IF)", s5: "TAMBAH 1 kepada i (ADD 1 to i)", s6: "PAPARKAN jumlah & TAMAT (DISPLAY total & END)" },
    explanation: "Set `jumlah = 0` before the loop, read `x` in every round, add only when `x > 0`, and display after the loop finishes.",
  },
  "f1-3.1-q05": {
    prompt: "Glacier Door 5: Sort each pseudocode snippet by its type of control structure.",
    buckets: { sel: "Selection Control Structure", rep: "Repetition Control Structure" },
    cards: { c1: "`JIKA suhu > 37.5, PAPARKAN \"Demam\"` (IF, DISPLAY \"Fever\")", c2: "`JIKA skor >= 80 ... JIKA TIDAK ...` (IF ... ELSE ...)", c3: "`UNTUK pembilang = 1 HINGGA 10` (FOR counter = 1 TO 10)", c4: "`SELAGI baki > 0 ... TAMAT SELAGI` (WHILE ... END WHILE)", c5: "`ULANG ... SEHINGGA tamat = Benar` (REPEAT ... UNTIL)" },
    explanation: "`JIKA` and `JIKA TIDAK` are selection control structures; `UNTUK`, `SELAGI` and `ULANG–SEHINGGA` are the three repetition control structures.",
  },
  "f1-3.1-q06": {
    prompt: "Glacier Door 6: When doing a desk check for a grade boundary rule (`>= 80` is A, `< 80` is B), which set of input samples is the MOST EFFECTIVE at detecting a boundary error?",
    options: { a: "79, 80 and 81", b: "95, 98 and 100", c: "10, 20 and 30", d: "85 only" },
    explanation: "79, 80 and 81 are just below, exactly ON and just above the boundary value 80, so they immediately expose a mix-up between the symbols `>` and `>=`. The sets 95, 98, 100 (all in the A range), 10, 20, 30 (all in the B range) and the single value 85 do not test that boundary.",
  },
  "f1-3.1-q07": {
    prompt: "Glacier Door 7: What is the final value of `kira` displayed by this nested loop?",
    explanation: "The outer loop repeats 3 times, and for EACH outer round the inner loop repeats 2 times: 3 × 2 = 6.",
  },
  "f1-3.1-q08": {
    prompt: "Glacier Door 8: Tap the wrong line in this cinema ticket price algorithm (Under 12 years: RM8, Senior citizens >= 60 years: RM8, Adults 12–59 years: RM15):",
    explanation: "No human can be `< 12` AND `>= 60` years old at the same time! Line 3 must use the operator `ATAU` (OR), not `DAN` (AND).",
  },
  "f1-3.1-q09": {
    prompt: "Glacier Door 9: What value of `x` is displayed when the initial value is `x = 12`?",
    explanation: "Notice that these are TWO single `JIKA` blocks in sequence, each with its own `TAMAT JIKA`! The first block changes `12` to `8`, then the second block tests `8 < 10` (True!) and adds 1 to make `9`. The answer 8 results if the second block is treated as `JIKA TIDAK`, 13 if the first block is skipped, and 12 if no block is executed.",
  },
  "f1-3.1-q10": {
    prompt: "Glacier Door 10: Choose ALL the features of pseudocode that are correct according to the Form 1 ASK textbook.",
    options: { a: "Must start with the word MULA and end with the word TAMAT", b: "Written in short, clear sentences following a logical order", c: "Gives a picture of the process without needing the strict variable type declarations of a programming language", d: "Must be drawn using geometric rhombus symbols and arrows", e: "Must be written in the syntax of a real programming language so that the computer can execute it directly", f: "Each step is written inside a rectangular box connected by flow lines" },
    explanation: "Pseudocode is written in short, clear natural language following a logical order, must have MULA and TAMAT, and is not bound by the strict syntax of a real programming language (so it is not executed directly by a computer). Geometric symbols, boxes and flow lines are instead features of a flowchart.",
  },
  "f1-3.1-q11": {
    prompt: "Glacier Door 11: What value of `langkah` is displayed when `n = 16`?",
    explanation: "16 → 8 (1) → 4 (2) → 2 (3) → 1 (4). Now `1 > 1` is FALSE, so `langkah = 4`.",
  },
  "f1-3.1-q12": {
    prompt: "Glacier Gate 12: Choose ALL the important points that must be met when writing an algorithm.",
    options: { a: "Steps are written in a language that people understand", b: "The algorithm may run without any ending", c: "Each step is described clearly", d: "Steps may be arranged in any order", e: "The order of the steps is stated correctly" },
    explanation: "An algorithm is written in human language, its steps are clear and their order is correct. It must also have an ending and produce a meaningful output.",
  },
  "f1-3.1-q13": {
    prompt: "Glacier Gate 13: Match each control structure with its feature.",
    pairs: { p1: { left: "Single selection", right: "Only one set of actions, carried out if the condition is true" }, p2: { left: "Double selection", right: "One of two sets of actions is carried out" }, p3: { left: "Multiple selection", right: "More than two different sets of actions" }, p4: { left: "UNTUK (FOR)", right: "Steps repeat for a count that is fixed" }, p5: { left: "ULANG–SEHINGGA (REPEAT–UNTIL)", right: "Steps run first, then the condition is tested" } },
    explanation: "The three types of selection differ in their number of sets of actions. Repetition structures differ in how the steps repeat and when the condition is tested.",
  },
  "f1-3.1-q14": {
    prompt: "Glacier Gate 14: An algorithm can be represented in many ways. Which two forms do programmers usually use?",
    options: { a: "Recipes and user guides", b: "Posters and timetables", c: "Route maps and invitation cards", d: "Flowcharts and pseudocode" },
    explanation: "Programmers usually represent an algorithm with a flowchart, which uses graphic symbols, and pseudocode, which uses short, compact sentences.",
  },
  "f1-3.1-q15": {
    prompt: "Glacier Gate 15: Sort each feature under the correct review technique.",
    buckets: { desk: "Desk check", step: "Step through" },
    cards: { c1: "Processes sample input data by hand", c2: "Does not use sample data", c3: "Compares the output with the expected output", c4: "Also known as step through", c5: "Also known as desk check" },
    explanation: "A desk check uses sample data, so its output can be compared with the expected output. Step through checks the logic in order without sample data.",
  },
  "f1-3.1-q16": {
    prompt: "Glacier Gate 16: This algorithm finds the larger number and also handles two numbers with the same value. A desk check with `m = 7` and `n = 32` shows `7`. Tap the line that contains the error:",
    explanation: "The condition `m > n` is false and `n > m` is true, so the largest number is n. The line should be `PAPARKAN n` so that the output is 32 as expected.",
  },
  "f1-3.1.1-q01": {
    prompt: "Rearrange the pseudocode lines of a dual-selection control structure that checks eligibility for an adult ticket (`umur >= 18`).",
    steps: { s1: "MULA (START)", s2: "MASUKKAN umur (INPUT age)", s3: "JIKA umur >= 18 (IF)", s4: "  PAPARKAN \"Dewasa\" (DISPLAY \"Adult\")", s5: "JIKA TIDAK (ELSE)", s6: "  PAPARKAN \"Kanak-kanak\" (DISPLAY \"Child\")", s7: "TAMAT JIKA (END IF)", s8: "TAMAT (END)" },
    explanation: "The input `umur` must be read before testing the condition `JIKA umur >= 18`, followed by the true action, `JIKA TIDAK`, the false action, `TAMAT JIKA` and `TAMAT`.",
  },
  "f1-3.1.1-q02": {
    prompt: "Arrange the pseudocode of a multiple-selection control structure that determines a grade, starting from the highest range downwards (as in Figure 3.14 of the textbook).",
    steps: { s1: "MULA & MASUKKAN skor (START & INPUT score)", s2: "JIKA skor >= 80, the Grade is A (IF)", s3: "JIKA skor >= 60, the Grade is B (IF)", s4: "JIKA skor >= 40, the Grade is C (IF)", s5: "JIKA TIDAK, the Grade is Fail (ELSE)", s6: "TAMAT JIKA, PAPARKAN Gred & TAMAT (END IF, DISPLAY Grade & END)" },
    explanation: "When using the operator `>=`, the highest condition (`>= 80`) must be checked first so that a score of 85 is not caught early by the condition `>= 40`!",
  },
  "f1-3.1.1-q03": {
    prompt: "What output is displayed when `markah = 60` is entered into this multiple-selection pseudocode?",
    options: { a: "\"Lulus\" (Pass)", b: "\"Lulus Cemerlang\" (Pass with Distinction)", c: "\"Lulus\" AND \"Gagal\" at the same time", d: "\"Gagal\" (Fail)" },
    explanation: "The condition `60 > 60` is FALSE (because the symbol `>` does not include 60), so the check moves to the second condition `60 >= 40`, which is TRUE and displays \"Lulus\".",
  },
  "f1-3.1.1-q04": {
    prompt: "Arrange the pseudocode of a single-selection control structure: give an RM5 discount ONLY if `jumlah >= 50`, then display the final total.",
    steps: { s1: "MULA (START)", s2: "MASUKKAN jumlah (INPUT total)", s3: "JIKA jumlah >= 50 (IF)", s4: "  SETKAN jumlah = jumlah - 5 (SET)", s5: "TAMAT JIKA (END IF)", s6: "PAPARKAN jumlah (DISPLAY total)", s7: "TAMAT (END)" },
    explanation: "Single selection does not have `JIKA TIDAK`: if `jumlah < 50`, the flow skips straight to below `TAMAT JIKA` and displays the original value of `jumlah`.",
  },
  "f1-3.1.1-q05": {
    prompt: "In a standard flowchart, which geometric symbol represents a **condition test / decision choice** that has the branches `Yes` and `No`?",
    options: { a: "Rhombus (diamond)", b: "Rectangle", c: "Parallelogram", d: "Capsule / oval" },
    explanation: "A rhombus represents a selection condition; a parallelogram represents input/output; a rectangle represents a process; a capsule represents the MULA/TAMAT terminal.",
  },
  "f1-3.1.1-q06": {
    prompt: "Arrange the pseudocode steps to determine whether an integer `nombor` is an even number or an odd number.",
    steps: { s1: "MULA & MASUKKAN nombor (START & INPUT number)", s2: "SETKAN baki = remainder of (nombor ÷ 2) (SET)", s3: "JIKA baki = 0 (IF)", s4: "  PAPARKAN \"Nombor Genap\" (DISPLAY \"Even Number\")", s5: "JIKA TIDAK, PAPARKAN \"Nombor Ganjil\" (ELSE, DISPLAY \"Odd Number\")", s6: "TAMAT JIKA & TAMAT (END IF & END)" },
    explanation: "The remainder of the division by 2 is calculated first before it is tested through the dual-selection structure `JIKA baki = 0`.",
  },
  "f1-3.1.1-q07": {
    prompt: "What output is displayed when `x = 4` and `y = 9`?",
    options: { d: "-5 and 5" },
    explanation: "The condition `4 > 9` is FALSE, so only the `JIKA TIDAK` block is executed: `y - x = 9 - 4 = 5`. The value -5 results if the `JIKA` block (`x - y`) is executed even though its condition is False.",
  },
  "f1-3.1.1-q08": {
    prompt: "Arrange the flow of the flowchart for testing whether a lamp works, following Figure 3.4 in the textbook (page 72).",
    steps: { s1: "[Capsule] MULA → Check whether the plug is plugged into the socket", s2: "[Rhombus] Is the plug plugged into the socket? If No, plug it into the socket", s3: "[Rhombus] Is the socket switch on? If No, turn on the socket switch", s4: "[Rectangle] Turn on the lamp switch", s5: "[Rhombus] Does the lamp light up? If Yes, turn off the lamp switch and go straight to TAMAT", s6: "[Rhombus] Is the bulb burnt out? If Yes, replace it with a new bulb; if No, repair the lamp circuit", s7: "[Capsule] TAMAT" },
    explanation: "The textbook checks in this order: the plug, the socket switch, the lamp switch, then the bulb. Each check uses the rhombus condition symbol.",
  },
  "f1-3.1.1-q09": {
    prompt: "Why must every decision symbol (rhombus) in a selection flowchart have AT LEAST TWO outgoing flow lines?",
    options: { a: "One path for a True condition (`Yes`), one for a False condition (`No`)", b: "So that both paths are executed at the same time", c: "Because a rhombus has four corners, so at least two must be connected", d: "Because one arrow must turn back to the MULA symbol" },
    explanation: "The condition symbol evaluates a logical expression that gives a result of True (`Yes`) or False (`No`).",
  },
  "f1-3.1.1-q10": {
    prompt: "According to Table 3.1 in the textbook, which relational operator means **greater than or equal to**?",
    options: { a: "≥ (or >=)", b: "> (greater than)", c: "≤ (less than or equal to)", d: "= (equal to)" },
    explanation: "Table 3.1 lists the symbol `≥` (written as `>=` in code) for the meaning 'greater than or equal to'.",
  },
  "f1-3.1.1-q11": {
    prompt: "What is the meaning of **algorithm**?",
    options: { a: "A list of tools and materials for solving a problem", b: "A special language understood only by computers and not by people", c: "The final result shown after all the actions are done", d: "A procedure that states the actions and their order for solving a problem" },
    explanation: "An algorithm states the actions to carry out and their order. In programming, a clear order of steps lets the computer produce the wanted output.",
  },
  "f1-3.1.1-q12": {
    prompt: "An algorithm must have steps that are described clearly. Which step is the **clearest**?",
    options: { a: "Choose a number that is less than 50", b: "Choose a suitable small number", c: "Enter a few numbers depending on the situation", d: "Repeat this step until the result looks good enough" },
    explanation: "\"Less than 50\" gives an exact limit. Words such as \"suitable\", \"a few\" and \"good enough\" can be understood differently by different people.",
  },
  "f1-3.1.1-q13": {
    prompt: "In pseudocode, the lines under `JIKA` are written further in from the margin. What is the purpose of this **indent**?",
    options: { a: "It makes the condition always true", b: "It makes the pseudocode easier to read", c: "It reduces the number of steps in the algorithm", d: "It shows that the algorithm ends on that line" },
    explanation: "An indent shows which lines are inside a structure, so the pseudocode is easier to read. It does not change the condition or the number of steps.",
  },
  "f1-3.1.1-q14": {
    prompt: "Put the steps for testing whether a lamp works in order. The power supply is checked first, from the plug to the lamp switch.",
    steps: { s1: "Check the plug; if it is not plugged in, plug it into the socket", s2: "Check the socket switch; if it is off, switch it on", s3: "Switch on the lamp", s4: "If the lamp does not light up, check whether the bulb has blown", s5: "Change the blown bulb, or repair the circuit if the bulb is still good" },
    explanation: "The power supply is checked first, that is the plug and the socket switch, before the lamp is switched on. The bulb and circuit are checked only when the lamp does not light up.",
  },
  "f1-3.1.1-q15": {
    prompt: "Why must the algorithm for a **computer program** state the order of the steps clearly?",
    options: { a: "So that the computer gets the wanted output", b: "So that the program needs no input at all", c: "So that the user does not need to read the output", d: "So that all the steps can run at the same time" },
    explanation: "A computer carries out the steps in the order stated. If the steps or their order are not clear, the wanted output is not obtained.",
  },
  "f1-3.1.1-q16": {
    prompt: "There are three types of **selection** control structure. What are the three types?",
    options: { a: "True selection, false selection and random selection", b: "Single selection, repeated selection and end selection", c: "Single selection, double selection and multiple selection", d: "Input selection, process selection and output selection" },
    explanation: "Single selection has one set of actions, double selection has two, and multiple selection has more than two.",
  },
  "f1-3.1.2-q01": {
    prompt: "Trace the `UNTUK` loop below. What is the final value of `jumlah` that is displayed?",
    explanation: "The iterations add 1 + 2 + 3 + 4 + 5 = 15 (`HINGGA 5` includes the value `bil = 5`).",
  },
  "f1-3.1.2-q02": {
    prompt: "What sequence of numbers is displayed by this `SELAGI` (WHILE) control structure?",
    explanation: "Start with a=10 (>3): a=7, display 7. Next a=7 (>3): a=4, display 4. Next a=4 (>3): a=1, display 1. Now `1 > 3` is FALSE → the loop stops!",
  },
  "f1-3.1.2-q03": {
    prompt: "What output is displayed by the following `ULANG–SEHINGGA` (REPEAT–UNTIL) loop?",
    explanation: "It displays 1²=1 (n→2), 2²=4 (n→3), 3²=9 (n→4), 4²=16 (n→5). Now the condition `n > 4` (5 > 4) becomes TRUE, so `SEHINGGA` stops!",
  },
  "f1-3.1.2-q04": {
    prompt: "What is the main difference between the `SELAGI` (WHILE) and `ULANG–SEHINGGA` (REPEAT–UNTIL) control structures?",
    options: { a: "SELAGI tests the condition at the start of the loop; ULANG–SEHINGGA tests it at the end", b: "SELAGI always runs at least once; ULANG–SEHINGGA can run 0 times", c: "Both test the condition at the start of the loop, only the keywords are different", d: "Only the UNTUK loop tests a condition; SELAGI and ULANG–SEHINGGA do not" },
    explanation: "Textbook pages 80–81: in SELAGI the condition is tested before the action is executed (it can run 0 times and repeats while the condition is TRUE); in ULANG–SEHINGGA the condition is tested after the action is executed (it runs at least once and stops when the condition is TRUE).",
  },
  "f1-3.1.2-q05": {
    prompt: "How many times will the word `\"Merdeka\"` be displayed by this pseudocode?",
    explanation: "The values of `pembilang` are 2, 4, 6, 8. All four satisfy `<= 8`, then it becomes 10 and stops → 4 iterations.",
  },
  "f1-3.1.2-q06": {
    prompt: "How many times is the action inside this `SELAGI` loop executed when the initial value of `x` is `5`?",
    explanation: "`SELAGI` checks the condition `5 > 10` BEFORE entering the loop. Since the condition is FALSE straight away, the loop action is executed 0 times!",
  },
  "f1-3.1.2-q07": {
    prompt: "Now compare with `ULANG–SEHINGGA`: how many times is the value of `x` displayed here?",
    explanation: "`ULANG` executes the action FIRST (it displays 5, x becomes 6), then tests `6 > 3` (TRUE) and stops → 1 time.",
  },
  "f1-3.1.2-q08": {
    prompt: "When the number of repetitions is ALREADY KNOWN exactly in advance (for example displaying a times table 12 times), which repetition control structure is the most suitable?",
    options: { a: "UNTUK (FOR): counter-controlled repetition", b: "`JIKA–JIKA TIDAK` (IF–ELSE): a selection structure with no loop", c: "A single sequence flow with no repetition", d: "SELAGI only, because UNTUK has no counter" },
    explanation: "The `UNTUK` repetition control structure is used when the number of repetitions has been clearly set using a counter.",
  },
  "f1-3.1.2-q09": {
    prompt: "Trace this countdown loop. What is the LAST number displayed?",
    explanation: "It displays 9 (k→6), displays 6 (k→3), displays 3 (k→0). After that `0 >= 3` is FALSE, so the last number displayed is 3.",
  },
  "f1-3.1.2-q10": {
    prompt: "In Chapter 3.1.2 of the textbook, what do the terms **gelung** (loop) and **lelaran** (iteration) mean?",
    options: { a: "Loop: the part of the steps that repeats; iteration: each single round", b: "Loop: the counter variable; iteration: the final value of that counter", c: "Loop: the rhombus symbol; iteration: the arrow that turns back", d: "Loop: the input that repeats; iteration: the final output of the loop" },
    explanation: "Textbook page 78 explains that the part of the flowchart/steps that repeats is called a loop and each repetition is called an iteration.",
  },
  "f1-3.1.2-q11": {
    prompt: "What is the value of `hasil` displayed at the end of this loop's execution?",
    explanation: "Starting with 1 and multiplying by 2 a total of 4 times: 1 → 2 → 4 → 8 → 16.",
  },
  "f1-3.1.2-q12": {
    prompt: "In a flowchart diagram, how can you immediately recognise a **repetition control (loop)** structure compared with an ordinary **selection control** structure?",
    options: { a: "There is a flow line that turns back UP to an earlier step", b: "All the flow lines only go straight down towards TAMAT", c: "A repetition flowchart never uses the rhombus symbol", d: "A repetition flowchart has two MULA symbols and two TAMAT symbols" },
    explanation: "Every repetition flowchart has a loop flow line that returns to the upper part, before or at the condition test symbol.",
  },
  "f1-3.1.2-q13": {
    prompt: "Why is `SETKAN pembilang kepada 1` written before the `UNTUK` loop starts?",
    options: { a: "To end the loop after one iteration", b: "To increase the counter in every iteration", c: "To give the counter its starting value", d: "To show the number 1 before the loop starts" },
    explanation: "The counter is set at the top as its starting value, and its value is then checked in every repeat. The line that increases the counter is `TAMBAH 1 kepada pembilang`.",
  },
  "f1-3.1.2-q14": {
    prompt: "The `SELAGI` control structure is usually used when the number of repeats is not known. Which situation suits `SELAGI` best?",
    options: { a: "Shouting \"Merdeka\" three times", b: "Showing the numbers 1 to 10 in ascending order", c: "Printing certificates for the 35 pupils in a class", d: "Pouring water into a bucket that is not full yet" },
    explanation: "We do not know how many times water must be poured, so the repeats depend on the condition that the bucket is not full. The other situations have a fixed number of repeats, so `UNTUK` suits them better.",
  },
  "f1-3.1.2-q15": {
    prompt: "How many times does this pseudocode shout the word \"Malaysia\"?",
    explanation: "The counter takes the values 3, 4, 5, 6 and 7, which is 5 times. The end value 7 is included, but 1 and 2 are not because the counter starts at 3.",
  },
  "f1-3.1.2-q16": {
    prompt: "What is the **last** number shown by this pseudocode?",
    explanation: "The values of n shown are 5, 8 and 11. After 11 is shown, the condition `n > 10` becomes true, so the loop stops.",
  },
  "f1-3.1.2-q17": {
    prompt: "This `SELAGI` loop shows 1 to 5. If the loop is changed to `ULANG–SEHINGGA` with the same output, what is the condition after the word `SEHINGGA`?",
    explanation: "`SELAGI` repeats while `n <= 5` is true, but `ULANG–SEHINGGA` stops when its condition is true. The conditions must be opposites, so it is `n > 5`. The condition `n = 5` stops too early, before 5 is shown.",
  },
  "f1-3.1.2-q18": {
    prompt: "When is the condition tested in an `UNTUK` loop?",
    options: { a: "After the steps in the loop have been carried out", b: "Before the steps in the loop are carried out", c: "Only once, after the loop has ended", d: "Never, because its number of repeats is already fixed" },
    explanation: "The condition of an `UNTUK` loop is at the top, just like `SELAGI`. So the condition is tested first, and only then are the steps in the loop carried out.",
  },
  "f1-3.1.3-q01": {
    prompt: "This algorithm should calculate the sum `1 + 2 + 3 + 4 + 5 = 15`, but it displays `5`. Tap the line that contains the error:",
    explanation: "Line 4 only adds `1` in each round instead of adding the value of `i` (`jumlah = jumlah + i`).",
  },
  "f1-3.1.3-q02": {
    prompt: "This countdown loop repeats without stopping! Tap the line that causes the error:",
    explanation: "Line 5 adds with `x = x + 1` (11, 12, 13…) instead of subtracting with `x = x - 1`, so the condition `x > 0` is always TRUE and never stops!",
  },
  "f1-3.1.3-q03": {
    prompt: "This algorithm should store the LARGEST value between `a` and `b` in `maks`, but it stores the smaller value! Tap the first line that is wrong:",
    explanation: "When the condition `a > b` is True, the value of `a` is larger, so line 4 should be `SETKAN maks = a` (and line 6 `SETKAN maks = b`).",
  },
  "f1-3.1.3-q04": {
    prompt: "The school's passing mark is **40 and above** (`40` counts as a pass!). Why does a student who gets `markah = 40` wrongly see `\"Gagal\"` (Fail) displayed? Tap the wrong line:",
    explanation: "Line 3 uses `markah > 40` instead of `markah >= 40`, so the boundary value 40 is pushed to the Fail branch.",
  },
  "f1-3.1.3-q05": {
    prompt: "This algorithm reads the prices of 4 items to calculate the overall total, but it only displays the price of the LAST item! Tap the wrong line:",
    explanation: "The instruction `SETKAN jumlah = 0` is placed INSIDE the loop (line 3), so it erases the previous sum in every round! Place it before `UNTUK`.",
  },
  "f1-3.1.3-q06": {
    prompt: "What is the name of the manual technique that uses one sample of input data to check the logic of an algorithm (textbook page 84)?",
    options: { a: "Desk check", b: "Step through", c: "Deleting all the rhombus condition symbols", d: "Changing the word MULA to START without testing any values" },
    explanation: "A desk check processes one sample of input data and compares the output with the expected output (page 84). The step through technique is also a manual technique, but it does not use sample data (page 86).",
  },
  "f1-3.1.3-q07": {
    prompt: "In this multiple-selection structure, a student with a score of `85` receives grade `\"E\"` instead of `\"A\"`! Tap the CONDITION line that catches the score 85 too early:",
    explanation: "Line 3 checks `skor >= 40` FIRST! Since 85 >= 40 is already True, it displays \"E\" straight away and the condition `skor >= 80` is never reached. The narrow range condition `skor >= 80` must be tested at the very top, followed by `skor >= 40`.",
  },
  "f1-3.1.3-q08": {
    prompt: "This algorithm calculates the average of 3 test marks, but it displays `170` when the marks are `60, 80, 90`! Tap the line that contains the logic error:",
    explanation: "Following the order of mathematical operations (BODMAS), only `m3` is divided by 3 (`60 + 80 + 30 = 170`)! Brackets must be placed: `(m1 + m2 + m3) / 3`.",
  },
  "f1-3.1.3-q09": {
    prompt: "Which flowchart drawing mistake causes the flow of the algorithm to stop or hang halfway?",
    options: { a: "The rhombus condition symbol has no outgoing flow line for the `No` branch", b: "Placing MULA at the top and TAMAT at the bottom of the chart", c: "Using a parallelogram for the instruction MASUKKAN umur", d: "Indenting the lines inside a JIKA block" },
    explanation: "If the condition is False but there is no `No` flow line, the execution of the algorithm has nowhere to go next.",
  },
  "f1-3.1.3-q10": {
    prompt: "Task specification: 'Display the numbers 1 to 9'. Why does this pseudocode also display the number `10`? Tap the line that needs to be fixed:",
    explanation: "Loop boundary error: `HINGGA 10` repeats up to and including the value 10. Change line 2 to `UNTUK i = 1 HINGGA 9`.",
  },
  "f1-3.1.3-q11": {
    prompt: "An algorithm runs smoothly from `MULA` to `TAMAT`, but it calculates the Perimeter of a Rectangle using the formula `length × width` instead of `2 × (length + width)`. What type of error is this?",
    options: { a: "Logic error", b: "Computer hardware failure", c: "Syntax error on the multiplication symbol", d: "There is no error" },
    explanation: "Using the area formula in place of the perimeter formula is a classic example of a logic error: the steps can run through to TAMAT, but the wrong formula produces output that does not meet the requirement.",
  },
  "f1-3.1.3-q12": {
    prompt: "Tap the step that uses the WRONG flowchart symbol in this description of an algorithm:",
    lines: { "0": "Step 1: [Capsule] MULA", "1": "Step 2: [Parallelogram] MASUKKAN suhu", "2": "Step 3: [Rectangle] suhu > 37.5? (Yes / No)", "3": "Step 4: [Parallelogram] PAPARKAN status", "4": "Step 5: [Capsule] TAMAT" },
    explanation: "Step 3 is a condition test (`suhu > 37.5?`) that has a Yes/No choice, so it MUST use the `[Rhombus]` symbol, not `[Rectangle]`!",
  },
  "f1-3.1.3-q13": {
    prompt: "An algorithm shows the wrong total price because one of its steps was written wrongly. Which statement is correct?",
    options: { a: "This is not an error because the algorithm still shows an output", b: "This is an error that happened by itself without anyone's mistake", c: "This is a machine fault that has nothing to do with the algorithm", d: "This is a logic error caused by a human mistake" },
    explanation: "An error is a mistake that makes an algorithm not work as expected or give the wrong output. Logic errors are caused by human mistakes while the algorithm is being developed.",
  },
  "f1-3.1.3-q14": {
    prompt: "Hakim's group has just finished an algorithm. Why should they carry out a **review**?",
    options: { a: "To make the pseudocode longer so that it looks more complete", b: "To find errors and improve the algorithm", c: "To change the steps into another language", d: "To rewrite the steps that are already correct" },
    explanation: "A finished algorithm may still have errors. A review, also known as a quality check, helps to find errors and make improvements.",
  },
  "f1-3.1.3-q15": {
    prompt: "Aina checks the logic of an algorithm one step at a time, in order. She does **not** use any sample data. Which technique does Aina use?",
    options: { a: "Step through technique", b: "Desk check technique", c: "Pattern recognition technique", d: "Abstraction technique" },
    explanation: "Step through checks the logic in order without sample data. A desk check needs sample input data to process.",
  },
  "f1-3.1.3-q16": {
    prompt: "Rizal wants to do a desk check on an algorithm that works out the average test mark. What is the correct preparation?",
    options: { a: "Pen, paper and the names of three pupils in his class", b: "A printer and sample marks 45, 60, 75", c: "Pen, paper and sample marks 45, 60, 75", d: "An automatic calculating machine and pupils' favourite colours" },
    explanation: "A desk check is a manual technique, done without a machine and with only pen and paper. Its sample data must be data that the algorithm normally processes, which here is marks.",
  },
  "f1-3.1.3-q17": {
    prompt: "In a desk check, Mei Ling has processed the sample data and obtained the output. What should she do next?",
    options: { a: "Change the sample data until the output becomes zero", b: "Assume the algorithm is correct because there is an output", c: "Write the algorithm again without looking at the output", d: "Compare the output with the expected output" },
    explanation: "If the output obtained is the same as the expected output, the algorithm is correct for that data. If it is different, there is an error to find.",
  },
  "f1-3.1.3-q18": {
    prompt: "When `wang = 20` (money) and `harga = 12` (price), the expected output is `8`, but the output obtained is `-8`. Tap the line that contains the error:",
    explanation: "The line takes the money away from the price, which is 12 − 20 = −8. The correct step is `SETKAN baki = wang - harga`. This is a logic error because the wrong step is carried out.",
  },
  "f1-3.1.4-q01": {
    prompt: "This combined algorithm counts how many EVEN numbers there are among 5 inputs. If the inputs are `4, 7, 12, 9, 10`, what value of `bilGenap` is displayed?",
    explanation: "Among 4, 7, 12, 9, 10, the even numbers (divisible by 2) are 4, 12 and 10 → `bilGenap` = 3.",
  },
  "f1-3.1.4-q02": {
    prompt: "Complete `<RUANG KOSONG>` (the blank) so that this algorithm adds up 5 test marks and displays `LULUS` (pass) if the average is at least 50:",
    explanation: "'At least 50' includes the value 50 itself, and the comparison is made on the value of `purata`: `purata >= 50`.",
  },
  "f1-3.1.4-q03": {
    prompt: "In this algorithm for the average of 5 marks, WHY are the instructions `SETKAN purata = jumlah / 5` and `JIKA purata >= 50` placed **AFTER** the `UNTUK` loop ends and not inside the loop?",
    options: { a: "The average can only be calculated after all 5 marks have been added up", b: "The `JIKA` structure is never allowed inside an `UNTUK` loop", c: "A division operation cannot be written inside a loop", d: "Placing them inside the loop produces exactly the same single output" },
    explanation: "All 5 marks must first be fully collected into `jumlah` so that the true average is calculated and evaluated only once. Calculating `jumlah / 5` inside the loop would divide an incomplete partial total and display 5 separate messages!",
  },
  "f1-3.1.4-q04": {
    prompt: "Trace the following combination of repetition and selection. What value of `hasil` is displayed?",
    explanation: "The condition `k > 3` selects only the values k = 4, 5, 6 (3 is not included!). So `hasil = 4 + 5 + 6 = 15`. The total 21 results if all the values k = 1 to 6 are added without evaluating the condition.",
  },
  "f1-3.1.4-q05": {
    prompt: "Arrange the pseudocode of a loop controlled by a terminating value (it stops when the cashier enters `0`) that counts the number of items with a positive value.",
    steps: { s1: "MULA & SETKAN bil = 0 (START & SET)", s2: "MASUKKAN harga (first item)", s3: "SELAGI harga is not equal to 0 (WHILE)", s4: "  JIKA harga > 0, add 1 to bil, TAMAT JIKA (IF, END IF)", s5: "  MASUKKAN harga (next item)", s6: "TAMAT SELAGI (END WHILE)", s7: "PAPARKAN bil & TAMAT (DISPLAY & END)" },
    explanation: "Read the first `harga` before `SELAGI`, count it if it is positive inside the loop, and read the next `harga` at the end of the loop.",
  },
  "f1-3.1.4-q06": {
    prompt: "An algorithm checks a password with a maximum limit of 3 attempts. If the user enters `\"111\"` followed by `\"abc\"` (the actual password is `\"abc\"`), how many times does this loop repeat?",
    explanation: "Attempt 1 (\"111\"): cubaan=1, berjaya=Palsu. Attempt 2 (\"abc\"): cubaan=2, berjaya=Benar → the condition `berjaya = Palsu` becomes False, so the loop exits after 2 iterations!",
  },
  "f1-3.1.4-q07": {
    prompt: "Complete `<RUANG KOSONG>` (the blank) so that this algorithm finds the MAXIMUM temperature reading over 7 days (assume the temperatures are positive in °C):",
    explanation: "Each time the current day's `suhu` exceeds the value of `maks` (`suhu > maks`), update `maks` with that new value of `suhu`.",
  },
  "f1-3.1.4-q08": {
    prompt: "This algorithm finds the maximum temperature reading. If the 4 temperature readings entered are `29, 33, 31, 30`, what is the final value of `maks` displayed?",
    explanation: "The value of `maks` is updated 0 → 29 → 33, then stays at 33 because the condition `maks < suhu` is False for 31 and 30. The value 30 results if `maks` is changed in every iteration without evaluating the condition.",
  },
  "f1-3.1.4-q09": {
    prompt: "What output does this algorithm produce when it is executed?",
    options: { c: "\"Dua\" (Two) only" },
    explanation: "For n = 1, 3, 4 the `JIKA TIDAK` branch displays the number; for n = 2 ONLY the `JIKA` branch is executed and it displays \"Dua\".",
  },
  "f1-3.1.4-q10": {
    prompt: "What is the closing keyword that pairs with `JIKA` to end a selection control structure block in KSSM ASK pseudocode?",
    explanation: "Every `JIKA` control structure block is closed with the keyword `TAMAT JIKA`, as in textbook pages 74–77.",
  },
  "f1-3.1.4-q11": {
    prompt: "Canteen reward points: over 4 days, a student's spending is `RM6, RM3, RM8, RM5`. Each day with spending of `>= RM5` earns `2` points, otherwise `1` point. What is the total `mata` (points)?",
    explanation: "RM6 (+2), RM3 (+1), RM8 (+2), RM5 (`>= 5` is True → +2): 2 + 1 + 2 + 2 = 7 points.",
  },
  "f1-3.1.4-q12": {
    prompt: "Arrange the pseudocode that reads the marks of 5 students and counts the number of students who pass (`>= 40`) and fail.",
    steps: { s1: "`MULA & SETKAN lulus = 0, gagal = 0` (START & SET)", s2: "`UNTUK i = 1 HINGGA 5` (FOR i = 1 TO 5)", s3: "  `MASUKKAN markah` (INPUT mark)", s4: "  `JIKA markah >= 40, lulus = lulus + 1` (IF)", s5: "  `JIKA TIDAK, gagal = gagal + 1, TAMAT JIKA` (ELSE, END IF)", s6: "`TAMBAH 1 kepada i` (ADD 1 to i)", s7: "`PAPARKAN lulus, gagal & TAMAT` (DISPLAY pass, fail & END)" },
    explanation: "Both counters are set to 0 outside the loop, each mark is classified inside the loop, and the totals are displayed after the loop ends.",
  },
  "f1-3.1.4-q13": {
    prompt: "Put the six steps for producing pseudocode and flowcharts in order, following page 87 of the textbook.",
    steps: { s1: "Identify the problem", s2: "Decide the data that must be used", s3: "Decide the process or tasks that must be carried out", s4: "Decide the wanted output", s5: "Design the algorithm", s6: "Write the pseudocode and draw the flowchart" },
    explanation: "The problem is identified first, then the data, process and output are decided. The algorithm is designed before it is written as pseudocode or drawn as a flowchart.",
  },
  "f1-3.1.4-q14": {
    prompt: "Basically, what flow of steps is found in **all** algorithms?",
    options: { a: "A repeating flow, where all steps repeat without stopping", b: "A sequential flow, one step after another", c: "A random flow, where the steps follow no order", d: "A simultaneous flow, where all steps are done at once" },
    explanation: "All algorithms have steps that are carried out in sequence. Most algorithms also contain selection and repetition control structures.",
  },
  "f1-3.1.4-q15": {
    prompt: "An algorithm shows the price of 1 to 50 books when it is given the price of one book. What is the **input data** of this algorithm?",
    options: { a: "The prices of 1 to 50 books", b: "Multiplying the quantity by the price", c: "The price of one book", d: "The name of the bookshop" },
    explanation: "Input data is the information given to the algorithm, which is the price of one book. The multiplication is the process, and the list of prices is the output.",
  },
  "f1-3.1.4-q16": {
    prompt: "The price of petrol is RM2 per litre. What is the **last** price shown by this pseudocode, in RM?",
    explanation: "The quantity becomes 1, 2, 3, 4, 5 and 6. The price of 6 litres is 6 × 2 = 12. After that the condition `kuantiti = 6` is true, so the loop stops.",
  },
  "f1-3.1.4-q17": {
    prompt: "The ladybird robot has not reached square K. It cannot move forward or to the right. What does the robot do in this iteration?",
    options: { a: "Turn left, then move one square", b: "Turn right, then move one square", c: "Turn right and left, then move one square", d: "Go straight to TAMAT without moving" },
    explanation: "Both `JIKA` conditions are not met, so the `JIKA TIDAK` action runs, which is to turn left. After `TAMAT JIKA`, the robot moves one square forward in its new direction.",
  },
  "f1-3.1.4-q18": {
    prompt: "This pseudocode uses the multi-way selection control structure. The scores entered are `85`, `50` and `30`, in that order. What value of `mata` (points) is shown?",
    explanation: "The score 85 gets 5 points, 50 meets `skor >= 50` and gets 2 points, and 30 gets 1 point. The total is 5 + 2 + 1 = 8. Only one branch runs for each score.",
  },
  "f1-4.1-q01": {
    prompt: "Arcade Room 1: Trace this Scratch script carefully. What number does the sprite say?",
    explanation: "Repeating 3 times doubles `x`: 2 → 4 → 8 → 16. Then `change [x] by (-4)` subtracts 4, making the answer 12. The answer 4 results if the doubling is done only 2 times (8 − 4).",
  },
  "f1-4.1-q02": {
    prompt: "Arcade Room 2: Sort each of the following programming mistakes by its error category.",
    buckets: { syn: "Syntax Error", run: "Run-time Error", log: "Logical Error" },
    cards: { c1: "Misspelling the keyword PRNT instead of PRINT in text code", c2: "The program stops suddenly when dividing the total marks by 0 students", c3: "Using the + operator instead of * when calculating the area of a rectangle", c4: "Using the < symbol instead of > causes the discount to be given to small purchases" },
    explanation: "Spelling/grammar mistakes = syntax errors; failures while running (such as ÷ 0) = run-time errors; mistakes in formulas/conditions = logical errors.",
  },
  "f1-4.1-q03": {
    prompt: "Arcade Room 3: Arrange the five phases of program development in the correct order.",
    steps: { s1: "Problem analysis", s2: "Program design", s3: "Coding", s4: "Testing and debugging", s5: "Documentation" },
    explanation: "Problem analysis → Program design → Coding → Testing and debugging → Documentation.",
  },
  "f1-4.1-q04": {
    prompt: "Arcade Room 4: This script counts how many of the 4 numbers entered are greater than 50, but it ALWAYS displays only `0` or `1`! Tap the line that is wrong:",
    lines: { "3": "  ask [Enter a number:] and wait" },
    explanation: "The block `set [bil] to (0)` is placed inside `repeat (4)`, so it resets the count to 0 on every repetition! Move it above `repeat (4)`.",
  },
  "f1-4.1-q05": {
    prompt: "Arcade Room 5: To draw a **regular hexagon** (6 sides of equal length) in Scratch (`repeat (6)`), how many degrees is the turning angle at each vertex?",
    explanation: "360° ÷ 6 sides = a turn of 60° at each vertex.",
  },
  "f1-4.1-q06": {
    prompt: "Arcade Room 6: Match each Scratch block with the algorithm concept it represents.",
    pairs: { p1: { right: "setting the initial value of a variable" }, p2: { right: "Two-way selection control structure" }, p3: { right: "Counter-controlled repetition control structure (UNTUK, FOR)" }, p4: { right: "Condition-controlled repetition control structure (SEHINGGA, UNTIL)" } },
    explanation: "Every control and data block in Scratch corresponds directly to a pseudocode concept in Chapter 3!",
  },
  "f1-4.1-q07": {
    prompt: "Arcade Room 7: What value does the sprite say if the 3 inputs in order are `12, 4, 9`?",
    explanation: "This script finds the smallest value of 3 numbers. The value of `kecil` is updated 999 → 12 → 4, then 9 is ignored because `9 < 4` is False → it displays the minimum value 4.",
  },
  "f1-4.1-q08": {
    prompt: "Arcade Room 8: Arrange the Scratch script that calculates `jumlah`, the payment for notebooks priced at RM3 each, with RM2 off if `jumlah > 15`.",
    steps: { s1: "when green flag clicked & ask [Number of books:] and wait" },
    explanation: "Read the number of books → multiply by the price of RM3 → test the discount condition `-2` → display the final value of `jumlah`.",
  },
  "f1-4.1-q09": {
    prompt: "Arcade Room 9: What value is produced by the hexagonal comparison block `<(15 / 3) = [5]>`?",
    options: { a: "True (Benar)", b: "False (Palsu)", d: "Syntax error" },
    explanation: "The result of 15 / 3 is 5, so the comparison block `<... = ...>` produces the Boolean logic value `True` (Benar).",
  },
  "f1-4.1-q10": {
    prompt: "Arcade Room 10: Select ALL the work products that are prepared BEFORE the Coding Phase begins.",
    options: { a: "Identification of Input, Process and Output from the Problem Analysis Phase", b: "Pseudocode and Flowchart from the Program Design Phase", c: "Graphical User Interface (GUI) sketch from the Program Design Phase", d: "Debugging report after testing" },
    explanation: "The IPO specification is prepared in Phase 1 (Problem Analysis); the pseudocode, flowchart and GUI are prepared in Phase 2 (Program Design), all of them before Phase 3 (Coding).",
  },
  "f1-4.1-q11": {
    prompt: "Arcade Room 11: What is the final value of `kira` that is displayed?",
    explanation: "The variable `n` takes the values 1, 2, 3, 4, 5. For n = 3, 4, 5 (`n > 2` is True 3 times), `kira` increases by 2 each time: 3 × 2 = 6.",
  },
  "f1-4.1-q12": {
    prompt: "Arcade Room 12: Sort each feature under the correct program design tool.",
    buckets: { ps: "Pseudocode", ca: "Flowchart" },
    cards: { c1: "Written in natural human language", c2: "Has no standard format", c3: "Variables need not be declared", c4: "Made of standard symbols", c5: "Each symbol has its own meaning", c6: "Joined by directed lines" },
    explanation: "Pseudocode is writing in Malay or English with no standard format. A flowchart uses standard symbols and directed lines to show the logic flow.",
  },
  "f1-4.1-q13": {
    prompt: "Arcade Room 13: Match each term about errors with its description.",
    pairs: { p1: { left: "Langkah demi langkah (step by step)", right: "The step through technique for finding errors" }, p2: { left: "Semakan meja (desk check)", right: "Rereading the code through discussion" }, p3: { left: "Pepijat (bug)", right: "A cause of run time errors, called a bug" }, p4: { left: "Nahas sistem (system crash)", right: "An effect of errors, called a crash" } },
    explanation: "The desk check and the step through technique are ways to find errors. A bug is a cause of errors, while a system crash is an effect of errors.",
  },
  "f1-4.1-q14": {
    prompt: "Arcade Room 14: What is the final value of `jumlah` when this `repeat until` loop ends?",
    explanation: "The loop runs for n = 1, 2, 3 and 4, adding 1 + 4 + 9 + 16 = 30. When n becomes 5, the condition 5 > 4 is true and the loop stops.",
  },
  "f1-4.1-q15": {
    prompt: "Arcade Room 15: This script should show the average of 3 marks. For marks 60, 70 and 80, the sprite says `630` instead of `70`! Tap the wrong line:",
    explanation: "The total is 210. The average is 210 divided by 3 = 70, so line 7 must use the operator `/` and not `*`.",
  },
  "f1-4.1-q16": {
    prompt: "Arcade Room 16: Choose ALL the true statements about **code** (kod arahan).",
    options: { a: "Can be kept in memory and used again", b: "Can only be used to calculate numbers", c: "Is written in a language the computer understands", d: "A set of code forms a program", e: "Must be rewritten every time the computer is switched on" },
    explanation: "Code is written in a computer language, can be kept in memory and can be used again. A set of code that completes a task is called a program.",
  },
  "f1-4.1.1-q01": {
    prompt: "Based on Figure 4.1 in the textbook, sort the following variable values into the three categories of data types.",
    buckets: { num: "Numeric Value", txt: "Text", log: "Logical Value (Boolean)" },
    cards: { c3: "\"Selamat Pagi\" (Good Morning)", c4: "True", c5: "False" },
    explanation: "Figure 4.1 classifies the data stored by variables into numeric values, text and logical values (True/False).",
  },
  "f1-4.1.1-q02": {
    prompt: "Table 4.1 in the textbook: Sort the valid computer mathematical operator symbols from the handwritten mathematical symbols.",
    buckets: { comp: "Computer Mathematical Operators (+, -, *, /)", hand: "Handwritten Symbols Only (×, ÷)" },
    cards: { c1: "* (multiplication in code)", c2: "/ (division in code)", c3: "+ (addition in code)", c4: "× (handwritten multiplication symbol)", c5: "÷ (handwritten division symbol)" },
    explanation: "Table 4.1 shows that computer programming uses `*` for multiplication (3*5) and `/` for division (10/2).",
  },
  "f1-4.1.1-q03": {
    prompt: "Application Practice 4.1: If the user types `7` when Scratch asks `Masukkan sisi` (Enter the side), what does the sprite say?",
    options: { b: "luas (area)" },
    explanation: "The `answer` block stores the value 7, `luas` stores 7 * 7 = 49, and `say (luas)` displays the stored value, which is 49.",
  },
  "f1-4.1.1-q04": {
    prompt: "Notice the difference between `set` and `change`! What is the final value said by the sprite?",
    options: { d: "skor (score)" },
    explanation: "The variable `skor` starts at 10, `change by 5` makes it 15, then `set [skor] to (3)` REPLACES that value with 3!",
  },
  "f1-4.1.1-q05": {
    prompt: "Sort each Scratch block by whether it **directly replaces** the variable's value or **adds to/subtracts from** the current value.",
    buckets: { rep: "Directly Replaces the Variable's Value", rel: "Adds to / Subtracts from the Current Value" },
    explanation: "The `set` block gives a completely new value, while `change ... by` changes the value based on the value currently stored.",
  },
  "f1-4.1.1-q06": {
    prompt: "Which Scratch block expression correctly calculates the area of a triangle `½ × tapak × tinggi` (½ × base × height)?",
    explanation: "Multiply `(tapak) * (tinggi)` using the `*` operator, then divide by `2` using the `/` operator.",
  },
  "f1-4.1.1-q07": {
    prompt: "Sort each of the following Scratch 2.0 blocks by its block palette category.",
    buckets: { data: "Data & Sensing (Variables / Input)", op: "Operators (Mathematics & Logic)" },
    cards: { c2: "ask [Masukkan nombor] and wait (Enter a number)" },
    explanation: "The `set`/`change` and `ask/answer` blocks manage data storage and user input, while the green Operators blocks carry out mathematical operations.",
  },
  "f1-4.1.1-q08": {
    prompt: "Why does a program store input in a **variable** instead of having fixed numbers typed in every line of the calculation?",
    options: { a: "So that the same program can process many different input values each time it is run", b: "Because a computer cannot multiply fixed numbers such as 4 * 5", c: "Because variables automatically remove all logic errors", d: "Because a variable can only store the value zero" },
    explanation: "Textbook page 94: a variable represents a memory space that is replaced with the user's actual data when the program is run.",
  },
  "f1-4.1.1-q09": {
    prompt: "What value is displayed when `harga = 20` and `kuantiti = 3`?",
    explanation: "20 * 3 = 60, then `change [jumlah] by (-5)` subtracts 5, making the result 55.",
  },
  "f1-4.1.1-q10": {
    prompt: "The variable `luas` stores the value `49`. Alia types the word `luas` into the text box of the `say ()` block instead of dragging the orange `(luas)` block into it. What happens?",
    options: { a: "The sprite displays the word \"luas\", not the calculated value", b: "Scratch refuses to start the program when the green flag is clicked", c: "The number 49 is still displayed as usual", d: "The variable is deleted straight away" },
    explanation: "Typing \"luas\" in the text box is treated as an ordinary string of words; the round block `(luas)` must be dragged in to read the variable's value.",
  },
  "f1-4.1.1-q11": {
    prompt: "What is a **variable** in programming?",
    options: { a: "A symbol for a mathematical operation", b: "A set of instructions that completes a computer task", c: "Memory storage that keeps data to be processed", d: "A mistake in a program" },
    explanation: "A variable is memory storage. The program keeps data in it so the data can be processed later.",
  },
  "f1-4.1.1-q12": {
    prompt: "Sort each description under the correct term.",
    buckets: { ka: "Code (one instruction)", ac: "Program", pu: "Variable" },
    cards: { c1: "One instruction that tells the computer to do a task", c2: "A set of instructions that together complete a task", c3: "Also called a computer program", c4: "Can hold a number, text or a logical value", c5: "Replaced by the real data when the program runs" },
    explanation: "Code is a single instruction. A set of instructions forms a program, while a variable holds the data that the program uses.",
  },
  "f1-4.1.1-q13": {
    prompt: "Look at the expression `bayaran = harga * kuantiti - 5`. Sort each part of the expression.",
    buckets: { op: "Mathematical operator", pu: "Variable", nb: "Numeric value" },
    cards: { c3: "harga (price)", c4: "kuantiti (quantity)", c5: "bayaran (payment)" },
    explanation: "Mathematical operators are operation symbols, here `*` and `-`. The names `harga`, `kuantiti` and `bayaran` are variables that hold data, while 5 is a numeric value.",
  },
  "f1-4.1.1-q14": {
    prompt: "The variable `sisi` holds the length of one side of a square. Which expression finds the **perimeter** with the correct computer operator?",
    explanation: "The perimeter of a square is 4 times the length of a side. In a computer, multiplication is written with `*`, not `×`.",
  },
  "f1-4.1.1-q15": {
    prompt: "Why is code written in a **computer language**?",
    options: { a: "So that the code is used only once", b: "So that the computer can understand the instruction", c: "So that no data is needed", d: "So that errors will never happen" },
    explanation: "A computer can do a task only if the instruction is in a language it understands. The code can also be kept in memory and used again.",
  },
  "f1-4.1.1-q16": {
    prompt: "A library system keeps a student's data in variables. Sort each piece of data by type.",
    buckets: { num: "Numeric value", txt: "Text", log: "Logical value" },
    cards: { c1: "Number of books borrowed: 4", c2: "Total fine: 1.50", c3: "Class name: \"Cemerlang\"", c4: "Sports house: \"B\"", c5: "Card still active: Benar (true)", c6: "Has late books: Palsu (false)" },
    explanation: "4 and 1.50 are numeric values. A single letter such as \"B\" is text, just like several letters. Benar (true) and Palsu (false) are logical values.",
  },
  "f1-4.1.2-q01": {
    prompt: "What does the Scratch cat display when the user enters the mark `72`?",
    options: { c: "Gred B and Gred C" },
    explanation: "The condition `72 > 79` is False → go into the `else` part, test `72 > 59` (True!) → it only says `Gred B`.",
  },
  "f1-4.1.2-q02": {
    prompt: "Look carefully at the boundary values! What does this program output for `m = 80` compared with `m = 79`?",
    options: { b: "Both display Gred A", c: "Both display Gred B" },
    explanation: "Because Scratch 2.0 has no single `>=` block, the condition `m > 79` is often used to represent `m >= 80` for whole number marks!",
  },
  "f1-4.1.2-q03": {
    prompt: "What is the final value of `bayaran` displayed when `berat = 4`?",
    explanation: "The condition `4 > 5` is False, so the `else` branch is executed: `4 * 4 = 16`.",
  },
  "f1-4.1.2-q04": {
    prompt: "How do you build a **multiple-selection control structure** (3 or more choices of action) in Scratch 2.0?",
    options: { a: "Nest another `if-else` block inside the `else` space", b: "Placing three `forever` blocks side by side, one for each choice", c: "It cannot be done, because Scratch only supports a maximum of 2 choices", d: "Using the block `change [pilihan] by (1)` in place of `if`" },
    explanation: "Nesting another `if ... then ... else` block inside the `else` space of the first block allows any number of multiple-selection conditions to be tested in order (Table 4.2). The `forever` and `change by` blocks do not test conditions.",
  },
  "f1-4.1.2-q05": {
    prompt: "Trace the value of `hargaTiket` when `umur = 12`:",
    explanation: "`12 < 7` is False → go into the first `else` space → `12 < 18` is True → `hargaTiket = 5`.",
  },
  "f1-4.1.2-q06": {
    prompt: "In the Operators category of Scratch 2.0, how do you build the condition `markah >= 50` so that it is accurate for all numbers, including decimal numbers such as 49.5?",
    options: { d: "<(markah) = [50]> only" },
    explanation: "Combining the `>` OR `=` blocks (or using `<not <(markah) < [50]>>`) is accurate for both whole numbers and decimal numbers. `<(markah) > [49]>` wrongly passes 49.5, `and` is never True because a mark cannot be > 50 and = 50 at the same time, while `= 50` alone rejects marks above 50.",
  },
  "f1-4.1.2-q07": {
    prompt: "What does the sprite say when `nombor = -3`?",
    options: { a: "Negatif (Negative)", b: "Sifar (Zero)", c: "Positif (Positive)", d: "Nothing is displayed" },
    explanation: "`-3 > 0` is False, `-3 = 0` is also False → go straight to the last `else` space and display `Negatif`.",
  },
  "f1-4.1.2-q08": {
    prompt: "What is the value of `mata` after this program is run when `jawapan = 10`?",
    explanation: "The variable `mata` starts at 5 and `change [mata] by (3)` adds 3, making the total 8.",
  },
  "f1-4.1.2-q09": {
    prompt: "Choosing a road (the concept in Figure 4.2 of the textbook): Route A takes `35 minutes` (toll RM4), while Route B takes `51 minutes` (no toll). What is the result of this script if `bajet = 2`?",
    options: { a: "Ikut Laluan B (Take Route B)", b: "Ikut Laluan A (Take Route A)", c: "Both routes at the same time", d: "Error" },
    explanation: "The condition `2 < 4` is True, so the sprite suggests `Ikut Laluan B`, which is toll-free.",
  },
  "f1-4.1.2-q10": {
    prompt: "What happens if a programmer places THREE separate `if ... then` blocks (not nested `if-else`) for `m > 79` (Gred A), `m > 59` (Gred B) and `m > 39` (Gred C) when `m = 85`?",
    options: { a: "The final display is Gred C", b: "Scratch stops automatically after the first `if` block that is True", c: "The final display stays as Gred A", d: "Scratch deletes the next two `if` blocks" },
    explanation: "Single `if` blocks placed one after another are tested one by one! For a mark of 85, all three conditions are True, so the last `say [Gred C]` overwrites Gred A and Gred B. Scratch does not stop or delete blocks after the first True condition.",
  },
  "f1-4.1.2-q11": {
    prompt: "What is the final value of `x` when `a = 6` and `b = 6`?",
    explanation: "The condition `6 > 6` is False and `6 < 6` is also False, so the innermost `else` space sets `x = 3`.",
  },
  "f1-4.1.2-q12": {
    prompt: "In Scratch 2.0, which palette category contains the `if () then` and `if () then else` blocks?",
    options: { a: "Control", b: "Motion", c: "Looks", d: "Sound" },
    explanation: "All the blocks for selection control structures (`if`, `if-else`) and repetition (`repeat`, `forever`, `repeat until`) are in the golden yellow Control category.",
  },
  "f1-4.1.2-q13": {
    prompt: "Trace this quiz pseudocode. The correct answer is `42`, but the user types `40`. What happens?",
    options: { a: "The message \"Tahniah!\" is shown", b: "The quiz stops at once", c: "Both messages are shown", d: "The message \"Maaf!\" is shown" },
    explanation: "`40` is not \"X\", so the first JIKA TIDAK (else) part runs. The answer is wrong, so only the message \"Maaf!\" is shown.",
  },
  "f1-4.1.2-q14": {
    prompt: "The flowchart in Rajah 4.4 (page 97) tests conditions one by one: age > 59, age > 30, age > 14, age > 12. How many conditions are tested if the age is `20`?",
    explanation: "20 > 59 and 20 > 30 give No. 20 > 14 gives Yes, so the message is shown and the fourth condition is not tested. That makes 3 conditions.",
  },
  "f1-4.1.2-q15": {
    prompt: "A flowchart tests age in this order: age > 59 (senior citizen), age > 30 (adult), age > 14 (youth) and age > 12 (early teenager). What is the message for age `30`?",
    options: { a: "You are a youth.", b: "You are an adult.", c: "You are a senior citizen.", d: "You are an early teenager." },
    explanation: "30 is not more than 30, so the second condition gives No. The next condition, 30 > 14, gives Yes, so the youth message is shown.",
  },
  "f1-4.1.2-q16": {
    prompt: "This script is built from the supermarket cash voucher table (page 99). What is the value of `baucar` if `belian = 50`?",
    explanation: "50 > 100 is false and 50 > 50 is also false. 50 > 30 is true, so `baucar` is 2, the same as the RM31 to RM50 row in the table.",
  },
  "f1-4.1.2-q17": {
    prompt: "Based on Jadual 4.2 (page 96), what is the name of the type of selection that uses only `IF`?",
    accept: ["single selection", "single"],
    explanation: "`IF` alone is single selection because only one action is given. `IF…ELSE` is two-way selection.",
  },
  "f1-4.1.2-q18": {
    prompt: "A ticket machine sets three different prices: child, adult and senior citizen. Which coding words fit best?",
    options: { a: "`IF` only", b: "`IF` and `ELSE` only", c: "`IF`, `ELSE IF` and `ELSE`", d: "`repeat until` and `forever`" },
    explanation: "Three prices mean multiple selection, so `IF`, `ELSE IF` and `ELSE` are used. `IF…ELSE` is enough for only two actions.",
  },
  "f1-4.1.3-q01": {
    prompt: "Arrange the Scratch blocks to draw a **square** (4 sides of equal length, turning 90° at each corner).",
    explanation: "Put the pen down (`pen down`) first, repeat 4 times (move + turn 90° = 360°), then lift the pen up (`pen up`).",
  },
  "f1-4.1.3-q02": {
    prompt: "Based on Self Practice 4 in the textbook, arrange the Scratch blocks to count the numbers 1 to 12 and display each number for 2 seconds.",
    explanation: "Set the initial value of `pembilang` to 1 before `repeat (12)`, display the value of `pembilang`, then add 1 in every round.",
  },
  "f1-4.1.3-q03": {
    prompt: "To modify the drawing script so that it draws an **equilateral triangle** (3 sides of equal length), what are the values for `repeat (?)` and `turn right (?) degrees`?",
    options: { a: "repeat (3) and turn right (120) degrees", b: "repeat (3) and turn right (60) degrees", c: "repeat (4) and turn right (120) degrees", d: "repeat (3) and turn right (90) degrees" },
    explanation: "A closed regular n-sided polygon turns through exterior angles that total 360°: 360° ÷ 3 = 120°. Turns of 60° (the interior angle of the triangle) only total 180° after 3 times, so the line does not close; 90° is the angle for a square.",
  },
  "f1-4.1.3-q04": {
    prompt: "Arrange the `repeat until` script that keeps asking for the password until the user types `\"ask1\"`.",
    steps: { s4: "  ask [Masukkan kata laluan:] and wait (Enter the password:)", s6: "end repeat → say [Selamat datang!] (Welcome!)" },
    explanation: "The `repeat until` block repeats while `kataLaluan` is NOT `\"ask1\"` and exits straight away to display `Selamat datang!` as soon as it matches.",
  },
  "f1-4.1.3-q05": {
    prompt: "Trace this Scratch `repeat until` script. What is the final number said by the sprite?",
    explanation: "n = 1 (not >8) → 2; n = 2 (not >8) → 4; n = 4 (not >8) → 8; n = 8 (8 > 8 is STILL False!) → 16. Now 16 > 8 is True → it stops and displays 16!",
  },
  "f1-4.1.3-q06": {
    prompt: "Compare the three repetition blocks in Scratch (`repeat (10)`, `repeat until <>`, `forever`). Which statement is TRUE?",
    options: { a: "`repeat (10)`: a fixed number of times; `repeat until <>`: stops when the condition is True; `forever`: without stopping", b: "`repeat until <>` keeps repeating while its condition is True and stops when the condition becomes False", c: "`forever` stops by itself after 100 repetitions, the same as the block `repeat (100)`", d: "Other blocks can be attached BELOW the base of the `forever` block to be executed after the loop" },
    explanation: "`repeat (10)` repeats a fixed number of times, `repeat until <>` stops AS SOON AS the condition becomes True (it does not repeat while it is True), and `forever` repeats without stopping. Notice that the bottom of the `forever` block is flat with no connecting notch, because the flow of endless repetition does not exit to the next block!",
  },
  "f1-4.1.3-q07": {
    prompt: "Arrange the Scratch blocks to calculate the sum `1 + 2 + 3 + 4 + 5` in `jumlah` and display the result.",
    explanation: "Add the current value of `i` to `jumlah` BEFORE increasing the value of `i` so that the operation calculates 1+2+3+4+5 = 15.",
  },
  "f1-4.1.3-q08": {
    prompt: "This program displays `15`. What happens if line 4 and line 5 are swapped, so that `change [i] by (1)` comes BEFORE `change [jumlah] by (i)`?",
    options: { a: "The sum becomes 20", b: "The sum is still 15 because the order of blocks inside a loop does not matter", c: "The sum becomes 5", d: "The loop repeats without stopping because `i` never reaches 5" },
    explanation: "The order of blocks inside a loop is very important! Increasing `i` from 1 to 2 first causes the number 1 to be skipped and the number 6 to be included: 2 + 3 + 4 + 5 + 6 = 20, not 15. `repeat (5)` still stops after 5 times.",
  },
  "f1-4.1.3-q09": {
    prompt: "Arrange the rocket launch countdown script (`5, 4, 3, 2, 1` then `Berlepas!` (Lift off!)).",
    steps: { s5: "end repeat → say [Berlepas!] (Lift off!)" },
    explanation: "Set `masa` to 5, display it for 1 second and decrease it by 1 in each repetition until `masa = 0`, then say `Berlepas!`.",
  },
  "f1-4.1.3-q10": {
    prompt: "To draw a **regular pentagon** (5 sides of equal length) in Scratch, what is the turning angle at each corner?",
    options: { a: "72 degrees", b: "108 degrees", c: "60 degrees", d: "90 degrees" },
    explanation: "Five corner turns complete one full 360° rotation: 360° ÷ 5 = 72°. 108° is the interior angle of a pentagon, not the turning angle of the sprite.",
  },
  "f1-4.1.3-q11": {
    prompt: "In programming, what is called a **loop** (gelung)?",
    options: { a: "An action chosen from two choices", b: "Storage for the user's data", c: "An error while writing code", d: "An action that repeats again and again" },
    explanation: "Loop is another name for repetition. The program does an action again and again until its condition is met.",
  },
  "f1-4.1.3-q12": {
    prompt: "The driver in Gambar foto 4.1 (page 99) drives around the car park again and again. Which **condition** ends this repetition?",
    options: { a: "All the parking spaces are full", b: "An empty parking space is found", c: "The driver has gone around ten times", d: "The car starts to be driven again" },
    explanation: "While there is no empty space, the driver keeps going around. As soon as an empty space is found, the condition is met and the repetition ends.",
  },
  "f1-4.1.3-q13": {
    prompt: "Arrange the Scratch blocks for the driver looking for a parking space (Rajah 4.5, page 100). The script keeps asking until the answer is `ya` (yes), then the driver enters the space.",
    steps: { s2: "set [petakKosong] to [tidak (no)]", s4: "  ask [Drive around. Is there an empty space?] and wait", s6: "end repeat → say [Enter the parking space]" },
    explanation: "`petakKosong` gets a starting value before the loop. Inside the loop, the question is asked first and the answer is stored, then the `repeat until` condition is tested again.",
  },
  "f1-4.1.3-q14": {
    prompt: "Zara wants the sprite to jump exactly 8 times, then stop. Which block fits best?",
    explanation: "`repeat (8)` repeats a set number of times. `forever` never stops, while `if` only makes a choice and does not repeat.",
  },
  "f1-4.1.4-q01": {
    prompt: "Arrange the FIVE phases of program development in the correct order (Chapter 4.1.4 of the textbook, page 102).",
    steps: { s1: "Problem Analysis Phase", s2: "Program Design Phase", s3: "Coding Phase", s4: "Testing and Debugging Phase", s5: "Documentation Phase" },
    explanation: "Textbook page 102: Problem analysis → Program design → Coding → Testing and debugging → Documentation.",
  },
  "f1-4.1.4-q02": {
    prompt: "Irfan is developing a program that calculates the fine for late resource centre books using Scratch. Arrange his actions according to the 5 phases of program development.",
    steps: { s1: "Interviewing the resource centre teacher and identifying the Input (days late), Process (× RM0.20) and Output (total fine)", s2: "Writing the pseudocode, sketching the flowchart and designing the Graphical User Interface (GUI)", s3: "Arranging the Scratch code blocks for the input, selection conditions and fine calculation", s4: "Testing the program with sample data (0 days, 3 days) to detect and correct errors", s5: "Preparing the internal documentation and external documentation (user manual)" },
    explanation: "Each project action matches directly with Problem Analysis → Program Design → Coding → Testing and Debugging → Documentation.",
  },
  "f1-4.1.4-q03": {
    prompt: "In which phase does the programmer start writing the **pseudocode**, sketching the **flowchart** and designing the **Graphical User Interface (GUI)**?",
    options: { a: "Program Design Phase", b: "Problem Analysis Phase", c: "Coding Phase", d: "Testing and Debugging Phase" },
    explanation: "Textbook page 102 lists three things in the Program Design Phase: (a) Pseudocode, (b) Flowchart, and (c) Graphical user interface (GUI).",
  },
  "f1-4.1.4-q04": {
    prompt: "What is the main activity carried out by the programmer in the **Problem Analysis Phase**?",
    options: { a: "Interviewing the client to find out the client's requirements and determining the input, process and output", b: "Converting the pseudocode into a programming language such as Scratch or Java", c: "Correcting run-time errors after the program is finished", d: "Printing the end user manual" },
    explanation: "The problem analysis phase understands the user's needs and sets the input, process and output before design or coding begins.",
  },
  "f1-4.1.4-q05": {
    prompt: "For the Input–Process–Output (IPO) analysis of a BMI calculator, arrange the data flow from start to finish.",
    steps: { s1: "Reading the student's height (m) and body mass (kg)", s2: "Calculating BMI = mass / (height * height) and determining the health category", s3: "Displaying the BMI value and health status on the screen" },
    explanation: "The flow of the system analysis moves in the order Input (reading height and mass) → Process (calculating the BMI and determining the category) → Output (displaying the BMI and health status).",
  },
  "f1-4.1.4-q06": {
    prompt: "Why is it risky to jump straight to the **Coding Phase** without doing Problem Analysis and Program Design?",
    options: { a: "The program may fail to meet the user's needs and be hard to fix", b: "Scratch blocks cannot be joined until the flowchart file has been uploaded", c: "The compiler will reject code written without pseudocode as a syntax error", d: "There is no risk because professional programmers never plan" },
    explanation: "Without analysis and design, the program may fail to meet the user's needs or have a tangled logic flow that is hard to fix later. Planning the IPO, pseudocode and flowchart on paper helps to detect logic weaknesses early, before building the code.",
  },
  "f1-4.1.4-q07": {
    prompt: "Arrange the Scratch script that reads 3 positive numbers from the user and displays the largest number (`maks`).",
    steps: { s3: "  ask [Masukkan nombor positif:] and wait (Enter a positive number:)", s5: "end repeat → say (join [Nombor terbesar: ] (maks)) (Largest number:)" },
    explanation: "It combines repetition (`repeat 3`), input (`ask`) and selection (`if answer > maks`) before displaying the maximum value.",
  },
  "f1-4.1.4-q08": {
    prompt: "Why is the **Documentation Phase** (internal documentation and external documentation) very important even though the program already works?",
    options: { a: "It makes maintenance easier and explains how to use the program", b: "Comments in the code make the program run twice as fast", c: "It completely replaces the need for error testing", d: "The user manual is needed before the code can be saved as a file" },
    explanation: "Textbook page 103: internal documentation makes maintenance easier for other programmers, while external documentation (the user manual) explains how to use the program to the end user. Documentation does not speed up the program and does not replace testing.",
  },
  "f1-4.1.4-q09": {
    prompt: "Arrange the work products obtained across the phases of program development from start to finish.",
    steps: { s1: "A statement of the client's requirements and a list of the Input, Process and Output", s2: "The pseudocode, flowchart and sketch of the Graphical User Interface (GUI)", s3: "The program code in Scratch / a programming language", s4: "An error-free program together with internal and external documentation" },
    explanation: "IPO requirements → Design plan (pseudocode/flowchart/GUI) → Program code → Tested & documented software.",
  },
  "f1-4.1.4-q10": {
    prompt: "What does **Graphical User Interface (GUI)** mean in the Program Design Phase?",
    options: { a: "The screen display seen by the user when using the program", b: "Hidden binary code inside the processor chip that controls the screen", c: "A type of run-time error that displays a warning window", d: "A flowchart sketch that shows the logic flow of the program" },
    explanation: "Textbook page 102 states that the GUI is the display observed by the user when using the program and it must be user-friendly. A flowchart is a logic design tool, not a user interface.",
  },
  "f1-4.1.4-q11": {
    prompt: "Pseudocode has no standard format. Even so, which words **must** it have?",
    options: { a: "MULA (start) and TAMAT (end)", b: "INPUT and OUTPUT", c: "'JIKA' (if) and 'JIKA TIDAK' (else)", d: "PAPARKAN (display) and BACA (read)" },
    explanation: "Every pseudocode starts with MULA and ends with TAMAT. Other words are used only when the problem needs them.",
  },
  "f1-4.1.4-q12": {
    prompt: "Arif is writing pseudocode in Malay. Which of these does he **not need** to write?",
    options: { a: "A picture of the process", b: "The declaration of variables", c: "The word MULA (start)", d: "The word TAMAT (end)" },
    explanation: "Pseudocode does not focus on detail. Variables need not be declared because pseudocode only gives a picture of the process.",
  },
  "f1-4.1.4-q13": {
    prompt: "Arrange the pseudocode for one mathematics quiz question (Contoh 4.1, page 106).",
    steps: { s1: "MULA (start)", s2: "DISPLAY Question 1", s3: "READ the student's answer", s4: "IF the student's answer is correct, DISPLAY the message \"Tahniah!\"", s5: "ELSE, DISPLAY the message \"Maaf!\"", s6: "END IF, CALL Question 2 to start", s7: "TAMAT (end)" },
    explanation: "The question must be displayed before the answer is read, and the answer must be read before it is checked. After the message is shown, the next question is called.",
  },
  "f1-4.1.4-q14": {
    prompt: "The symbols in a flowchart are joined by **directed lines**. What do these lines show?",
    options: { a: "The programming language chosen", b: "The names of the variables", c: "The logic flow of the program", d: "The position of errors" },
    explanation: "Each standard symbol has its own meaning. The directed lines show which step comes after another, which is the logic flow of the program.",
  },
  "f1-4.1.5-q01": {
    prompt: "Textbook pages 102 & 108 list THREE types of errors in a program. Which error happens when the code breaks the grammar or spelling rules of the programming language?",
    options: { a: "Syntax error", b: "Logic error", c: "Run-time error", d: "Hardware error" },
    explanation: "A syntax error is caused by mistakes in keyword spelling, punctuation or the grammar of the programming language.",
  },
  "f1-4.1.5-q02": {
    prompt: "Why are **syntax errors** almost impossible in Scratch 2.0 compared with text-based languages?",
    options: { a: "The shapes of the blocks only allow valid connections", b: "Scratch also automatically prevents all logic errors", c: "Scratch does not use any variables or repetition", d: "Scratch corrects wrong mathematical formulas by itself" },
    explanation: "Scratch code blocks have special connector shapes that can only join according to a valid syntax match. The notch shapes of the blocks prevent syntax errors, so the error that commonly happens in Scratch is the **logic error**.",
  },
  "f1-4.1.5-q03": {
    prompt: "This Scratch script should convert a Celsius temperature to Fahrenheit using the formula `F = (C × 1.8) + 32`, but it displays `377.6` instead of `50` when `C = 10`! Tap the wrong line:",
    lines: { "1": "ask [Masukkan suhu Celsius:] and wait (Enter the Celsius temperature:)" },
    explanation: "Line 4 has the `+` and `*` operators in swapped positions! It should be `(((C) * (1.8)) + (32))`, which gives 18 + 32 = 50 when C = 10.",
  },
  "f1-4.1.5-q04": {
    prompt: "A program starts well and asks for `bilanganMurid`, but it stops/fails while it is running when the user enters `0`, because the program calculates `jumlahMarkah / bilanganMurid`. What type of error is this?",
    options: { a: "Run-time error: division by zero during execution", b: "Syntax error", c: "Storyboard error", d: "There is no error because any number divided by 0 gives 0" },
    explanation: "The program fails while it is running, so this error is a run-time error (textbook page 108). Division by zero is one common example.",
  },
  "f1-4.1.5-q05": {
    prompt: "This Scratch script should draw a square (`4 sides × 90°`), but it only draws an L shape (2 sides only)! Tap the wrong line:",
    explanation: "A square has 4 sides, so line 3 must use `repeat (4)` instead of `repeat (2)`.",
  },
  "f1-4.1.5-q06": {
    prompt: "This script should add up the prices of 3 items entered by the user, but it always displays the price of the 3RD item only! Tap the wrong line:",
    lines: { "3": "  ask [Masukkan harga:] and wait (Enter the price:)" },
    explanation: "Line 5 uses `set [jumlah] to (answer)` (which overwrites the old value!), when it should use `change [jumlah] by (answer)`.",
  },
  "f1-4.1.5-q07": {
    prompt: "The Scratch cat should keep walking to the right until the position `x > 150`, but it does NOT MOVE at all when it starts at `x = 0`! Tap the wrong line:",
    explanation: "At the position `x = 0`, the condition `<(x position) < [150]>` (`0 < 150`) is ALREADY True, so `repeat until` stops immediately! It should be `repeat until <(x position) > [150]>`.",
  },
  "f1-4.1.5-q08": {
    prompt: "What is meant by the process of **debugging**?",
    options: { a: "The process of finding the real cause of an error in a program and correcting it", b: "Adding a background picture so that the game looks more cheerful", c: "Deleting the project's documentation files", d: "Converting decimal numbers to binary numbers" },
    explanation: "Testing detects that errors exist, while debugging finds the position of the wrong line/block and then fixes it.",
  },
  "f1-4.1.5-q09": {
    prompt: "Discount rule: a `10% discount` (`* 0.9`) when `jumlah >= 100`. Why does a customer who buys exactly `RM100` still have to pay the full `RM100` instead of `RM90`? Tap the wrong line:",
    lines: { "0": "ask [Jumlah belian:] and wait (Purchase total:)" },
    explanation: "Line 3 only checks `jumlah > 100`, so it misses the value `100`! Use `<not <(jumlah) < [100]>>` or the combination `> 100 or = 100`.",
  },
  "f1-4.1.5-q10": {
    prompt: "Zul tests the program 'Pass if the mark >= 40' by entering `markah = 90` ONLY and then declares 'No errors!'. Which additional test samples should Zul test?",
    options: { a: "Boundary values and failing values too: for example 39, 40, 41 and 0", b: "None: one passing value already proves that all branches are correct", c: "The values 95 and 100 only", d: "Changing the colour of the sprite's costume only" },
    explanation: "Testing only the value 90 never tests the `else` branch (Fail) or the critical boundary value `40`!",
  },
  "f1-4.1.5-q11": {
    prompt: "This script calculates the perimeter of a rectangle `2 × (panjang + lebar)` (panjang = length, lebar = width), but it displays `16` instead of `22` when `panjang = 5, lebar = 6`! Tap the line that contains the logic error:",
    explanation: "Line 3 only multiplies `panjang` by 2 (`10 + 6 = 16`). It should be `((2) * ((panjang) + (lebar)))` = `2 * 11 = 22`.",
  },
  "f1-4.1.5-q12": {
    prompt: "A Scratch program runs smoothly without stopping, but the cat turns LEFT when the question requires it to turn RIGHT at every junction. What type of error is this?",
    options: { a: "Logical error", b: "Syntax error", c: "Run-time error", d: "Internet network error" },
    explanation: "A valid program that runs smoothly but produces an action/output different from what the user wants has a logical error (textbook page 108).",
  },
  "f1-4.1.5-q13": {
    prompt: "What can happen when a program has an **error**?",
    options: { a: "The program runs faster", b: "The computer rewrites the wrong algorithm", c: "External documentation is prepared automatically", d: "The program stops suddenly" },
    explanation: "An error stops the program from working correctly. The program may stop suddenly or give the wrong output.",
  },
  "f1-4.1.5-q14": {
    prompt: "Mei swapped the Yes and No branches by mistake while drawing a flowchart. The code has not been written yet. Which statement is correct?",
    options: { a: "Errors can happen before the code is written", b: "Errors only happen while code is being written", c: "The output is still right even if the flowchart is wrong", d: "The computer will fix the flowchart" },
    explanation: "Errors can happen at the algorithm stage, while writing pseudocode or drawing a flowchart, and also while writing code.",
  },
  "f1-4.1.5-q15": {
    prompt: "Which of the following can cause a **run time error**?",
    options: { a: "A wrong code format while coding", b: "A storyboard without colour", c: "Not enough memory", d: "A manual that is not printed yet" },
    explanation: "A run time error happens while the program is running. Its causes include malware, a program flaw, a bug and not enough memory.",
  },
  "f1-4.1.5-q16": {
    prompt: "Faris's group sits together and discusses while rereading every line of code to look for errors. What is this method called?",
    options: { a: "External documentation", b: "Desk check", c: "Problem analysis", d: "Client interview" },
    explanation: "In a desk check, the written code is reread through discussion to find errors.",
  },
  "f1-4.1.5-q17": {
    prompt: "The error in the code has been found and fixed. According to Rajah 4.6 (page 108), what is the next step?",
    options: { a: "Hand it to the client", b: "Delete the flowchart", c: "Rewrite all the code", d: "Run the program again to test it" },
    explanation: "The program must be run again to make sure the error is gone. If there is still an error, the steps for finding and fixing it are repeated.",
  },
  "f1-4.1.5-q18": {
    prompt: "Supermarket voucher: a purchase of RM31 to RM50 gets RM2, RM51 to RM100 gets RM5 and more than RM100 gets RM8. A customer who spends RM80 gets only RM2! Tap the wrong line:",
    explanation: "RM80 is more than RM50, so line 3 runs and gives 2. The correct value is 5. The program still runs but the output is wrong, so this is a logic error.",
  },
  "f1-4.2-q01": {
    prompt: "Web Studio Lock 1: Match each HTML tag with the website element it produces.",
    pairs: { p1: { right: "Text link or image link" }, p2: { right: "Image display with alternative text" }, p4: { left: "<textarea> inside <form>", right: "Visitor feedback comment box" } },
    explanation: "These four tag patterns form the main foundation of building an interactive website in Chapter 4.2.",
  },
  "f1-4.2-q02": {
    prompt: "Web Studio Lock 2: Tap the ONE line that contains a spelling error in this club website code:",
    lines: { "1": "<head><title>Photography Club</title></head>", "3": "  <h1>Welcome to the Photography Club</h1>", "4": "  <!-- Image link to the gallery -->", "5": "  <a href=\"galeri.html\"><img scr=\"kamera.jpg\" alt=\"Camera\"></a>" },
    explanation: "Line 6 misspells the `src` attribute as `scr` inside `<img scr=\"kamera.jpg\">`!",
  },
  "f1-4.2-q03": {
    prompt: "Web Studio Lock 3: Arrange the registration form and visitor comment box inside `<form>` in valid HTML order.",
    steps: { s2: "  Form: <select name=\"ting\"><option value=\"1\">Form 1</option></select><br>", s3: "  Suggestion:<br><textarea name=\"komen\" rows=\"4\" cols=\"30\"></textarea><br>" },
    explanation: "The `<form>` tag wraps the `<select>` pull-down menu, the `<textarea>` comment box and the `<input type=\"submit\">` button. The Form selection line and the Suggestion line can be swapped because both are valid inside `<form>`.",
  },
  "f1-4.2-q04": {
    prompt: "Web Studio Lock 4: Sort the following code snippets by whether they are DISPLAYED in the page body area (`<body>`) or NOT DISPLAYED in the page body.",
    buckets: { vis: "Displayed in the Web Page Body", hid: "Not Displayed in the Web Page Body" },
    cards: { c3: "<!-- Check the image size again -->", c4: "<title>SMK Seri Mutiara</title> (only on the web browser tab)", c1: "<h1>School Sports Day</h1>" },
    explanation: "`<h1>` and `<textarea>` are displayed on the page; `<!-- ... -->` is completely hidden, while `<title>` appears only on the web browser tab.",
  },
  "f1-4.2-q05": {
    prompt: "Web Studio Lock 5: In `<frameset ______=\"30%,70%\">`, which attribute divides the window into a LEFT frame (30%) and a RIGHT frame (70%)?",
    explanation: "The `cols` attribute produces left-right vertical columns, while `rows` produces top-bottom horizontal rows.",
  },
  "f1-4.2-q06": {
    prompt: "Web Studio Lock 6: What happens when a visitor clicks the image produced by the code `<a href=\"peta.html\"><img src=\"ikon_peta.png\" alt=\"Peta\"></a>`?",
    options: { a: "The web browser opens the page `peta.html`", b: "Nothing happens, because images cannot be clicked", c: "It only downloads the file `ikon_peta.png`", d: "It submits the comment box form" },
    explanation: "Placing `<img ...>` inside `<a href=\"peta.html\">...</a>` makes the image a link to `peta.html` when clicked.",
  },
  "f1-4.2-q07": {
    prompt: "Web Studio Lock 7: Why has the entire list of menu links disappeared from this page? Tap the line that is wrong:",
    lines: { "1": "  <h1>Chess Club Website</h1>", "2": "  <!-- Navigation menu", "3": "  <nav><ul><li><a href=\"utama.html\">Home</a></li></ul></nav>", "4": "  <p>Practice every Friday.</p>" },
    explanation: "Line 3 opens a comment `<!--` without closing it with `-->`, so it hides `<nav>` and `<p>`!",
  },
  "f1-4.2-q08": {
    prompt: "Web Studio Lock 8: Arrange the workflow for building a website, from initial planning to testing.",
    steps: { s1: "Decide the title and page structure & sketch a storyboard", s2: "Type the code for the HTML structure, media & interactive elements in Notepad", s3: "Save the file with the .html extension in the project folder together with the image files", s4: "Open it in a web browser, test all links/forms and fix any errors" },
    explanation: "Sketch a storyboard → type the HTML code → save as `.html` in the project folder → test & fix errors in a web browser.",
  },
  "f1-4.2-q09": {
    prompt: "Web Studio Lock 9: Which Paragraph Heading tag produces the LARGEST text size and which produces the SMALLEST?",
    options: { a: "`<h1>` largest; `<h6>` smallest", b: "`<h6>` largest; `<h1>` smallest", c: "`<p>` largest; `<h1>` smallest", d: "All six heading tags have the same size" },
    explanation: "The size of Paragraph Headings decreases step by step from `<h1>` (largest) to `<h6>` (smallest).",
  },
  "f1-4.2-q10": {
    prompt: "Web Studio Lock 10: Select ALL the arrangements of paired HTML tags that have correct start tags and end tags without overlapping.",
    options: { b: "<select><option value=\"1\">One</option></select>", d: "<head><title>Title</head></title>" },
    explanation: "`<nav><ul><li>...`, `<select><option>...` and `<form><textarea>...` close the inner tag first before closing the outer tag. `<head><title>Tajuk</head></title>`, however, overlaps because `</head>` is closed before `</title>`.",
  },
  "f1-4.2-q11": {
    prompt: "Web Studio Lock 11: Write the 3 closing characters that end an HTML comment tag started with `<!--`.",
    explanation: "A comment tag in HTML source code begins with `<!--` and is closed with `-->`.",
  },
  "f1-4.2-q12": {
    prompt: "Web Studio Key 12: Match each term with its meaning.",
    pairs: { p1: { right: "A web banner that can be used as the title of a page" }, p2: { right: "A border area that divides the display" }, p3: { right: "Quick links to certain parts" }, p4: { left: "Papan cerita (storyboard)", right: "A series of sketches of the content of each screen" }, p5: { left: "Hak cipta imej (image copyright)", right: "Ownership that is usually held by the photographer" } },
    explanation: "Banner, frame and menu are parts of a web page. A storyboard is a sketch made before the page is built, and copyright protects the owner of an image.",
  },
  "f1-4.2-q13": {
    prompt: "Web Studio Key 13: Sort each feature under its image format.",
    buckets: { gif: "GIF", jpg: "JPEG", png: "PNG" },
    cards: { c1: "Limited to 256 colours", c2: "Can give an animation effect", c3: "Uses 16.7 million colours", c4: "File compression lowers the image quality", c5: "Short for Portable Network Graphics", c6: "Compressed but the image quality stays the same" },
    explanation: "GIF can be animated but has only 256 colours. JPEG is rich in colour but loses quality. PNG is compressed without losing quality, but it cannot be animated.",
  },
  "f1-4.2-q14": {
    prompt: "Web Studio Key 14: Choose ALL the true statements about a **banner**.",
    options: { a: "Is usually rectangular", b: "Can be static, animated or a link", c: "Must be typed inside the `<title>` tag", d: "Can be at the top, bottom or side of the page", e: "Is used to receive visitors' comments" },
    explanation: "A banner is usually rectangular, sits at the top, bottom or side of the page, and can be static, animated or a link. Its code is typed inside `<body>`.",
  },
  "f1-4.2-q15": {
    prompt: "Web Studio Key 15: What percentage of the width does each frame take when `<frameset cols=\"*,*,*,*\">` is used?",
    explanation: "Four `*` symbols mean four vertical frames of equal width. 100% divided by 4 is 25% for each frame.",
  },
  "f1-4.2-q16": {
    prompt: "Web Studio Key 16: Arrange the steps for sketching a storyboard as described on page 114.",
    steps: { s1: "Collect all the text, images, audio and graphics needed", s2: "Rearrange the information by topic from general to specific", s3: "Decide the main title, small titles and content of each page", s4: "Plan the information structure, the links and the menu structure", s5: "Decide the colour scheme and the type, size and colour of the text", s6: "Sketch the link flow for all the pages" },
    explanation: "Information is collected and arranged first, then the titles and structure are decided. The look of the page is chosen after that, and the link flow is sketched last.",
  },
  "f1-4.2.1-q01": {
    prompt: "In Chapter 4.2.1 of the textbook, what is meant by a **storyboard** for building a website?",
    options: { a: "A series of sketches of the layout and sequence of screen content before coding", b: "A `.html` file already typed in Notepad and then opened in a web browser to be tested", c: "A conversion table from binary numbers to ASCII characters for every letter on the website", d: "A recording of an audio wave edited using Audacity" },
    explanation: "Textbook glossary (page 152): a storyboard is a series of sketches that illustrates the sequence of content for the screens of a website before coding begins.",
  },
  "f1-4.2.1-q02": {
    prompt: "Select ALL the elements that are usually planned and shown in a website storyboard sketch (Example 4.2 in the textbook).",
    options: { a: "Position of the banner, headings, text areas and images", b: "Navigation menu and arrows showing the flow of links between pages", c: "Planning of the background colour, font types and interactive areas", d: "Binary machine code of the computer processor" },
    explanation: "A storyboard plans the content layout (banner/text/images), the links between pages, and the colour theme and typeface.",
  },
  "f1-4.2.1-q03": {
    prompt: "The Robotics Club wants to build a 5-page website. Why do the group members need to sketch a storyboard FIRST before typing the HTML code in Notepad?",
    options: { a: "So that the page structure and the flow of menu links are agreed early, before the code is written", b: "The web browser refuses to open the group's `.html` files if a scan of the paper sketch is not included", c: "The storyboard automatically compresses all the website's JPEG images before they are uploaded", d: "There is no advantage, because typing the tags straight away without planning is faster" },
    explanation: "When the page structure, the flow of menu links and the content requirements are agreed early, the code does not have to be rewritten again and again. Fixing the flow of links on a paper sketch takes only a few seconds, compared with rearranging many finished HTML files.",
  },
  "f1-4.2.1-q04": {
    prompt: "What is the specific name for the MAIN starting page of a website, which is the starting point for links to the other pages?",
    accept: ["homepage", "home page", "main page"],
    explanation: "The parent page at the top level of the storyboard structure is known as the homepage (laman utama).",
  },
  "f1-4.2.1-q05": {
    prompt: "When sketching the position of an image in a storyboard on paper, what is the most practical way to represent it?",
    options: { a: "Draw a labelled box such as `[Foto Makmal Komputer]` according to the position and size of the image", b: "Paint a detailed oil portrait for 3 hours before planning the other pages", c: "Copy 50,000 lines of binary numbers for every image pixel onto the sketch paper", d: "Ignore the positions of all images until the website is published" },
    explanation: "A storyboard sketch uses simple labelled boxes to show the position and approximate size of images, so that the page layout is clear and quick to plan.",
  },
  "f1-4.2.1-q06": {
    prompt: "In a storyboard sketch, Page 3 (`Galeri.html`) has an arrow coming IN from the Homepage, but NO menu or link going back OUT. What problem has been detected early through this storyboard?",
    options: { a: "A dead-end page with no link out to other pages", b: "A syntax error in the `<h1>` tag", c: "The image resolution is too high", d: "No problem, because a link back is not needed" },
    explanation: "Visitors who arrive at a dead-end page are trapped with no link back. The navigation flow arrows in a storyboard make it easy to detect pages where a menu or a link back has been forgotten.",
  },
  "f1-4.2.1-q07": {
    prompt: "Which computational thinking technique from Chapter 1 is applied when you break a large website into the pages `Laman Utama`, `Sejarah`, `Aktiviti` and `Hubungi Kami`?",
    options: { a: "Decomposition", b: "Binary number subtraction", c: "Audio sampling", d: "Run-time error" },
    explanation: "Breaking a whole website into several subpages by topic is an application of the decomposition technique!",
  },
  "f1-4.2.1-q08": {
    prompt: "Which flow structure is most suitable for the storyboard of a school website whose Homepage links directly to 4 sections (`Sukan`, `Kelab`, `Rumah Sukan`, `Takwim`)?",
    options: { a: "Hierarchical (tree) structure: the Homepage branches directly to the four sections", b: "Linear structure: visitors must click page 1 → 2 → 3 → 4 in order without a menu", c: "Four separate pages without any links between them", d: "One long paragraph of text without a heading" },
    explanation: "Information websites usually use a hierarchical tree structure so that users are free to choose any section directly from the Homepage.",
  },
  "f1-4.2.1-q09": {
    prompt: "In relation to the 5 phases of program development (Chapter 4.1.4), which phase does the activity of sketching a storyboard belong to?",
    options: { a: "Program Design Phase, before the HTML tags are typed", b: "Documentation Phase, after the website has been published", c: "Testing and Debugging Phase, when an error occurs", d: "Coding Phase, while the HTML tags are being typed in Notepad" },
    explanation: "Sketching a storyboard is a visual design step in the Program Design Phase, that is, before the HTML Coding Phase begins.",
  },
  "f1-4.2.1-q10": {
    prompt: "Select TWO features that make a website layout more **user-friendly** when planning the storyboard.",
    options: { a: "A uniform and consistent position for the navigation menu on every page", b: "A clear visual hierarchy (banner & main heading at the top, organised content and easy-to-read text colours)", c: "Moving the menu to a different corner at random on every page", d: "Using pale yellow text on a white background" },
    explanation: "A consistent menu, together with a clear arrangement of headings and clear colour contrast, makes it easy for visitors to find information.",
  },
  "f1-4.2.1-q11": {
    prompt: "What does the abbreviation **HTML** stand for (Glossary & Mind Practice 4.2 in the textbook)?",
    explanation: "Textbook glossary (page 151): HTML is the abbreviation for HyperText Markup Language, the computer language used to build websites.",
  },
  "f1-4.2.1-q12": {
    prompt: "When saving an HTML code file in Notepad (Step 6, page 118), what file name extension must be typed so that it opens as a website?",
    explanation: "Saving the file with the `.html` extension (for example `utama.html`) allows the web browser to read it and display it as a website.",
  },
  "f1-4.2.1-q13": {
    prompt: "What is the role of the **World Wide Web Consortium (W3C)**?",
    options: { a: "Reading HTML files", b: "Supervising and monitoring the WWW", c: "Selling the Notepad software", d: "Drawing storyboards" },
    explanation: "W3C is the organisation that supervises and monitors the World Wide Web. HTML is also under its supervision.",
  },
  "f1-4.2.1-q14": {
    prompt: "One information structure for websites is shaped like **bicycle spokes**. Visitors have to return to the main page before going to the next page. What is this structure called?",
    accept: ["wheel structure", "wheel"],
    explanation: "The wheel structure has the main page in the centre, like the hub of a bicycle wheel. Every other page is reached only through the main page.",
  },
  "f1-4.2.1-q15": {
    prompt: "A digital storybook site lets readers move only forward or back, one page at a time. Which structure is used?",
    options: { a: "Linear structure", b: "Hierarchy structure", c: "Branch structure", d: "Wheel structure" },
    explanation: "A linear structure gives only two navigation choices, forward or back.",
  },
  "f1-4.2.1-q16": {
    prompt: "What is a feature of the **branching structure** for the information on a website?",
    options: { a: "Visitors can only move forward or back", b: "Visitors must return to the main page before going to another page", c: "The main page is linked to other pages through a menu system", d: "Each page stands alone with no links" },
    explanation: "The branch structure is dynamic. The main page is linked to other pages through a menu system, so visitors can navigate easily.",
  },
  "f1-4.2.1-q17": {
    prompt: "Before the storyboard is sketched, information is arranged **from general to specific**. Which order of topics is correct?",
    options: { a: "Cats, Mammals, Animals", b: "Animals, Mammals, Cats", c: "Mammals, Animals, Cats", d: "Animals, Cats, Mammals" },
    explanation: "Animals is the most general topic. Mammals are part of the animals, and cats are one example of mammals, so cats is the most specific.",
  },
  "f1-4.2.1-q18": {
    prompt: "Choose ALL the true statements about **HTML**.",
    options: { a: "Needs special programming software", b: "Is used to build web pages", c: "Was developed by Tim Berners-Lee", d: "Can be read only by the Notepad software", e: "Its files can be read by a web browser" },
    explanation: "HTML is used to build web pages and was developed by Tim Berners-Lee. The code can be typed in Notepad, and the file is read by a web browser.",
  },
  "f1-4.2.1-q19": {
    prompt: "Both the wheel structure and the hierarchy structure start with a main page. What is the advantage of the **hierarchy structure** for visitors?",
    options: { a: "They can visit the site without using any links", b: "They only need to read one long page with no links", c: "They can go to the next page without returning to the main page", d: "They have to return to the main page after every page" },
    explanation: "In a hierarchy structure, visitors can choose to go straight to the next page. In a wheel structure, they have to return to the main page first.",
  },
  "f1-4.2.1-q20": {
    prompt: "You are collecting information from the Internet for your storyboard. What must you make sure of first?",
    options: { a: "The site has many pictures", b: "The information is written briefly", c: "Classmates like the site", d: "The information is valid and proven true" },
    explanation: "Not every website has accurate information. Some contain slander and fraud, so the information must be checked first.",
  },
  "f1-4.2.2-q01": {
    prompt: "Match each pair of basic HTML tags (textbook pages 116–118) with its role.",
    pairs: { p1: { right: "Marks the start and end of the entire HTML document" }, p2: { right: "The head section of the document, containing document information and <title>" }, p3: { right: "Displays the document title on the web browser tab" }, p4: { right: "Contains all the main content displayed on the web page" } },
    explanation: "Every basic HTML skeleton places `<head><title>...</title></head>` followed by `<body>...</body>` inside `<html>...</html>`.",
  },
  "f1-4.2.2-q02": {
    prompt: "Match each item in the HTML building workflow (pages 116–118) with its description.",
    pairs: { p1: { right: "Formats the text inside it as one paragraph" }, p2: { right: "End tag (closing tag), marked with a forward slash /" }, p3: { right: "A simple text editor for typing HTML code" }, p4: { left: "Web browser", right: "Software that reads HTML tags and displays the website" } },
    explanation: "HTML code is typed in Notepad, saved as `.html`, and displayed through a web browser.",
  },
  "f1-4.2.2-q03": {
    prompt: "Where will the text `Buah-buahan Tempatan` appear when this HTML file is opened using a web browser?",
    options: { a: "On the tab at the top of the web browser", b: "As a large paragraph in the middle of the white page", c: "It does not appear anywhere at all", d: "At the very bottom, after the Durian sentence" },
    explanation: "Step 3 (page 117): text between `<title>` and `</title>` is displayed on the web browser tab, while content inside `<body>` is displayed in the page area.",
  },
  "f1-4.2.2-q04": {
    prompt: "What is the mistake in the line of code `<p>Selamat datang ke laman kami<p>`?",
    options: { a: "The end tag is missing the forward slash `/`; it should be closed with `</p>`", b: "The `<p>` tag must be placed inside `<title>`", c: "Spaces are not allowed inside `<p>`", d: "There is no mistake, because the start tag and end tag are written the same way" },
    explanation: "Paired HTML elements begin with the start tag `<p>` and must end with the end tag `</p>`, which contains `/`.",
  },
  "f1-4.2.2-q05": {
    prompt: "Match each piece of content on the School Chess Club website with the appropriate HTML tag.",
    pairs: { p1: { left: "Name on the web browser tab: 'Kelab Catur SMK Seri' (SMK Seri Chess Club)", right: "<title> ... </title> (inside <head>)" }, p2: { left: "Welcome paragraph about the club meeting times", right: "<p> ... </p> (inside <body>)" }, p3: { left: "Parent tag that encloses the whole of <head> and <body>" } },
    explanation: "`<html>` encloses the whole document; `<head>` holds `<title>`; and `<body>` holds the `<p>` paragraphs.",
  },
  "f1-4.2.2-q06": {
    prompt: "In the correct arrangement of the basic HTML skeleton, which tag is written IMMEDIATELY AFTER the closing tag `</head>`?",
    explanation: "Step 4 (page 117): the pair of tags `<body>` and `</body>` is placed immediately below the closing tag `</head>`.",
  },
  "f1-4.2.2-q07": {
    prompt: "Match each start tag with its correct end tag.",
    explanation: "Every paired element is closed using the form `</nama_tag>`.",
  },
  "f1-4.2.2-q08": {
    prompt: "Are tags in angle brackets such as `<body>` and `<p>` also visible as ordinary text on the website's screen display?",
    options: { a: "No, the web browser displays only the content between the tags", b: "Yes, every `<p>` and `</p>` tag is also printed next to the paragraph sentences", c: "Only the `<html>` tag is printed at the top of the page screen", d: "Yes, but only when the file is saved without any errors" },
    explanation: "The web browser interprets tags as formatting instructions. HTML tags give structure and display instructions to the web browser without displaying the tag symbols themselves.",
  },
  "f1-4.2.2-q09": {
    prompt: "Look at the arrangement of the tags `<head><title>Laman Saya</head></title>`. Why does this arrangement not follow the rules of HTML?",
    options: { a: "The tags overlap: `</title>` must be closed before `</head>`", b: "Text inside `<title>` cannot contain spaces, such as 'Laman Saya'", c: "The closing tag `</head>` should be written as `<head/>` in HTML", d: "There is no mistake" },
    explanation: "Because `<title>` is opened inside `<head>`, `</title>` must be closed first. Nested HTML tags work like brackets in mathematics: the tag opened last must be closed first (`<head><title>...</title></head>`).",
  },
  "f1-4.2.2-q10": {
    prompt: "Match the display effect in the web browser with the line of HTML code that produces it.",
    pairs: { p1: { left: "Starts a new, separate paragraph block below the previous text", right: "<p>Training is held every Wednesday.</p>" }, p2: { left: "Makes a single line break (moves down to a new line)" }, p3: { left: "Names the web browser tab 'Kelab Sains' (Science Club)", right: "<title>Science Club</title>" } },
    explanation: "`<p>` builds a paragraph, `<br>` moves the text down to a new line, and `<title>` names the web browser tab.",
  },
  "f1-4.2.2-q11": {
    prompt: "Aina types `<BODY>` while Badrul types `<body>`. What is the difference in effect?",
    options: { a: "None, because tags are not case sensitive", b: "`<BODY>` shows larger text", c: "`<BODY>` is wrong because tags must be in small letters", d: "`<body>` shows text on the tab only" },
    explanation: "HTML tags can be written in capital or small letters. `<BODY>` has the same effect as `<body>`.",
  },
  "f1-4.2.2-q12": {
    prompt: "Which of the following is written in the correct form of an HTML tag?",
    explanation: "HTML tags are written inside `< >`. Round, square or curly brackets are not recognised as tags.",
  },
  "f1-4.2.2-q13": {
    prompt: "Match each code or symbol with its description.",
    pairs: { p1: { right: "The form of an opening tag" }, p2: { right: "The form of a closing tag" }, p3: { right: "The file name extension of an HTML file" }, p4: { right: "Has the same effect as <body>" } },
    explanation: "Tags come in pairs: an opening tag in `< >` and a closing tag with a slash. Capital or small letters do not change the effect of a tag.",
  },
  "f1-4.2.2-q14": {
    prompt: "Which text is shown as a **paragraph** in the main part of this page?",
    options: { a: "Collect plastic bottles on Friday.", b: "Recycling Club", c: "Recycling Club Collect plastic bottles on Friday.", d: "No text is shown on this page" },
    explanation: "Only the text between `<p>` and `</p>` is shown as a paragraph. The text in `<title>` appears on the browser tab.",
  },
  "f1-4.2.3-q01": {
    prompt: "Which Paragraph Heading tag displays the **LARGEST** text size for the main heading of a website?",
    explanation: "Figure 4.13 (page 119): `<h1>` displays the largest heading size while `<h6>` displays the smallest heading size.",
  },
  "f1-4.2.3-q02": {
    prompt: "Which Paragraph Heading tag displays the **SMALLEST** text size among the six HTML heading levels?",
    explanation: "Paragraph Headings range in size from the largest, `<h1>`, to the smallest, `<h6>`.",
  },
  "f1-4.2.3-q03": {
    prompt: "Arrange the following Paragraph Headings tags from the LARGEST to the SMALLEST displayed text size.",
    steps: { s1: "<h1>Main Heading</h1>", s2: "<h2>Chapter Subheading</h2>", s3: "<h4>Small Section</h4>", s4: "<h6>Small Footnote</h6>" },
    explanation: "The larger the number in the heading tag, from 1 → 6, the smaller the size of the heading text displayed.",
  },
  "f1-4.2.3-q04": {
    prompt: "Complete the end tag for this main heading: `<h1>SMK Taman Melawati` ______",
    explanation: "Every `<h1>` start tag must be closed with `</h1>`. If the `/` is left out, all the text below it also becomes a large heading!",
  },
  "f1-4.2.3-q05": {
    prompt: "Based on Chapter 4.2.3 (page 119), what is the main function of using Paragraph Headings (`<h1>`–`<h6>`) besides enlarging the text size?",
    options: { a: "Separating the document into sections with main headings and subheadings", b: "Automatically turning heading text into clickable links to other pages", c: "Displaying text on the web browser tab in place of `<title>`", d: "Compressing image files inside `<body>`" },
    explanation: "Textbook glossary (page 152): Paragraph headings separate a document into six sections of different text sizes, from the largest to the smallest, so that the content is organised and easy to read.",
  },
  "f1-4.2.3-q06": {
    prompt: "How many levels of Paragraph Headings are provided in standard HTML (`<h1>` to `<h6>`)?",
    explanation: "HTML provides exactly 6 levels of Paragraph Headings: `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>` and `<h6>`.",
  },
  "f1-4.2.3-q07": {
    prompt: "A student writes `<h1>Sejarah Sekolah` and forgets to close `</h1>` before `<p>Sekolah dibuka pada tahun 1985.</p>`. What is the effect on the web browser display?",
    options: { a: "The following paragraph text also appears large and bold", b: "The web browser displays an error message and refuses to open the file", c: "The heading 'Sejarah Sekolah' moves to the web browser tab in place of `<title>`", d: "No change, because the web browser closes `<h1>` by itself at the end of the line" },
    explanation: "An unclosed `<h1>` tag causes the main heading style to be inherited by the text below it.",
  },
  "f1-4.2.3-q08": {
    prompt: "In which part of an HTML document should the element `<h1>Selamat Datang</h1>` be placed?",
    options: { a: "Inside `<body> ... </body>`", b: "Inside `<title> ... </title>`", c: "Above the `<html>` tag", d: "After the `</html>` tag" },
    explanation: "All content headings that are to be displayed on the page screen are placed inside `<body> ... </body>`.",
  },
  "f1-4.2.3-q09": {
    prompt: "A page has the Page Title 'Kantin Sekolah' (School Canteen), the Section 'Menu Sarapan' (Breakfast Menu) and the Sub-item 'Nasi Lemak'. Which matching of tags best follows the heading hierarchy?",
    options: { c: "`<h7>Kantin Sekolah</h7>` (using the `<h7>` tag)", d: "Using `<title>` for all three inside `<body>`" },
    explanation: "The main heading uses `<h1>`, main sections `<h2>`, and sub-sections `<h3>` (the `<h7>` tag does not exist in HTML!).",
  },
  "f1-4.2.3-q10": {
    prompt: "If `<h1>` is used as the main heading of a page, which heading tag is suitable for the main section subheading immediately below it?",
    explanation: "Textbook page 119: Heading 1 (`<h1>`) is used for the main heading, followed by Heading 2 (`<h2>`) for section subheadings.",
  },
  "f1-4.2.3-q11": {
    prompt: "Does HTML have a Paragraph Heading tag `<h7>` or `<h8>`?",
    options: { a: "No, only `<h1>` to `<h6>` exist", b: "Yes, heading tags exist up to `<h10>` for very small headings", c: "Yes, `<h8>` is used to display 8-bit coded text", d: "Only `<h1>` and `<h2>` exist" },
    explanation: "HTML defines only six heading levels, `<h1>` to `<h6>`.",
  },
  "f1-4.2.3-q12": {
    prompt: "Arrange the code for a simple website complete with a tab title, main heading, subheading and paragraph.",
    steps: { s1: "<html><head><title>ASK Club</title></head>", s3: "  <h1>Fundamentals of Computer Science Club</h1>", s4: "  <h2>Weekly Activities</h2>", s5: "  <p>A programming workshop is held every Tuesday.</p>" },
    explanation: "The `<head>` section is placed at the top, followed by `<body>`, which contains `<h1>` → `<h2>` → `<p>`, and it is closed with `</body></html>`.",
  },
  "f1-4.2.3-q13": {
    prompt: "Arrange the code of this article: one main title, then two topics. The description of each topic goes under its own topic title.",
    steps: { s1: "<h1>Sports in Malaysia</h1>", s3: "<p>Badminton is played on a court.</p>", s4: "<h2>Hockey</h2>", s5: "<p>Hockey is played on a field.</p>" },
    explanation: "`<h1>` is used for the main title and `<h2>` for each topic. The two topics may swap places as long as each description stays under the right title.",
  },
  "f1-4.2.3-q14": {
    prompt: "A student types `<h2>Cara Menanam<h2>`. What needs to be corrected?",
    options: { a: "Change the first `<h2>` to `</h2>`", b: "Change the second `<h2>` to `</h2>`", c: "Change both `<h2>` to `<title>`", d: "Nothing, because the two tags are already the same" },
    explanation: "Tags come in pairs. The closing tag must have a slash, which is `</h2>`.",
  },
  "f1-4.2.3-q15": {
    prompt: "Which title is shown in the **largest** text size?",
    options: { a: "Library", b: "Laboratory", c: "Prayer room", d: "Canteen" },
    explanation: "The smaller the heading number, the larger the text. Among `<h4>`, `<h2>`, `<h6>` and `<h3>`, the size of `<h2>` is the largest.",
  },
  "f1-4.2.3-q16": {
    prompt: "Why do paragraph headings **make a web page easier to read**?",
    options: { a: "All the text is shown in one equal size", b: "The text is broken into small parts under titles", c: "Long paragraphs are hidden by the web browser", d: "Every sentence is moved to the browser tab" },
    explanation: "Paragraph headings break the text into small parts under their own titles, so readers can find information easily.",
  },
  "f1-4.2.3-q17": {
    prompt: "A recipe page has the main title `<h1>Kuih Malaysia</h1>` and the topic `<h2>Kuih Lapis</h2>`. What is the right opening tag for the small title **Bahan** (ingredients) under the Kuih Lapis topic?",
    explanation: "Headings are used in order: Heading 1 for the main title, Heading 2 for a topic, then Heading 3 for a small title under it.",
  },
  "f1-4.2.3-q18": {
    prompt: "Your friend's web page is one long block of text. She wants readers to see the **structure** of the page clearly. What is the best suggestion?",
    options: { a: "Put all the sentences in one `<p>` tag only", b: "Move all the text into the `<title>` tag", c: "Add titles with paragraph headings", d: "Type all the text in capital letters" },
    explanation: "Paragraph headings show the structure of a page clearly: the main title, the topics and the smaller parts under them.",
  },
  "f1-4.2.4-q01": {
    prompt: "Arrange the following HTML tags to produce a navigation menu using `<nav>`, `<ul>` and `<li>` (Table 4.4 in the textbook, page 126).",
    steps: { s3: "    <li><a href=\"utama.html\">Homepage</a></li>", s4: "    <li><a href=\"aktiviti.html\">Activities</a></li>" },
    explanation: "`<nav>` encloses the block of navigation links, `<ul>` defines an unordered list, and each `<li>` represents one list item. The two `<li>` lines can be swapped because the question does not fix the order of the menu items.",
  },
  "f1-4.2.4-q02": {
    prompt: "Arrange the HTML `<frameset>` code (page 124) that divides the web browser screen into TWO horizontal rows (top part banner 25%, bottom part content 75%).",
    steps: { s1: "<html><head><title>Framed Page</title></head>" },
    explanation: "`<frameset rows=\"25%,75%\">` divides the display horizontally into a top frame (25%) and a bottom frame (75%).",
  },
  "f1-4.2.4-q03": {
    prompt: "Look at the line `<frameset cols=\"*,*,*\">` from page 124 of the textbook. What is the function of this code?",
    options: { a: "Divides the screen into THREE vertical columns of equal width, side by side", b: "Divides the screen into THREE horizontal rows of equal height", c: "Creates three bulleted list points inside one paragraph", d: "Displays three asterisk symbols on the web browser tab" },
    explanation: "The `cols` attribute creates vertical columns side by side, while the three `*` symbols give an equal width to all three frames!",
  },
  "f1-4.2.4-q04": {
    prompt: "Based on Table 4.4 (page 126), what are the functions of the tags `<ul>...</ul>` and `<li>...</li>`?",
    options: { a: "`<ul>` is an unordered (bulleted) list; `<li>` is each list item", b: "`<ul>` underlines text, while `<li>` inserts an image link", c: "`<ul>` builds a frame, while `<li>` builds a banner", d: "`<li>` is placed outside the `<ul>` tag" },
    explanation: "Table 4.4: `<nav>` = navigation links, `<ul>` = unordered (bulleted) list, and `<li>` = each item in that list.",
  },
  "f1-4.2.4-q05": {
    prompt: "Arrange the code of the file `banner.html` based on Figure 4.16 in the textbook (page 122, with the correct spelling of the `src` attribute).",
    explanation: "Figure 4.16 places `<img src=\"logoKPM.jpg\">` inside `<banner>...</banner>` under `<body>...</body>`.",
  },
  "f1-4.2.4-q06": {
    prompt: "According to Table 4.3 in the textbook (page 126), which type of HTML menu stays static on the screen and does NOT move even when the scroll bar is moved up or down?",
    options: { a: "Floating menu", b: "Static link list menu", c: "Drop-down menu", d: "Multi-level menu" },
    explanation: "Table 4.3 describes the `Menu terapung (floating menu)` as a static frame on the page that stays visible even when the user scrolls with the scroll bar.",
  },
  "f1-4.2.4-q07": {
    prompt: "What is the main advantage of dividing a website display using **frames** (Self Practice 4 Answers, page 150)?",
    options: { a: "The menu or banner stays displayed while another frame changes its content", b: "Frames automatically convert all WAV audio files on the website to MP3 format", c: "Frames remove the need to write the `<html>`, `<head>` and `<body>` tags in every file", d: "Frames prevent users from clicking any link" },
    explanation: "Using frames allows the menu panel and banner to stay static while the content page is changed.",
  },
  "f1-4.2.4-q08": {
    prompt: "Arrange the nested `<frameset>` code: a top row (20%) for `banner.html`, and a bottom row (80%) divided into a left menu column (30%) and a right content column (70%).",
    steps: { s6: "  </frameset> <!-- end of columns -->", s7: "</frameset> <!-- end of rows -->" },
    explanation: "Figure 4.17 combines horizontal and vertical frames by placing `<frameset cols=...>` inside `<frameset rows=...>`.",
  },
  "f1-4.2.4-q09": {
    prompt: "If a web developer wants to build a menu column on the left (width 25%) and a content area on the right (width 75%), which `<frameset>` tag is correct?",
    explanation: "A side-by-side division, left and right, uses vertical columns (`cols=\"25%,75%\"`), while `rows` divides top and bottom.",
  },
  "f1-4.2.4-q10": {
    prompt: "In Table 4.3 of the textbook, which type of menu at first displays only a bar and opens a box with a list of options only when clicked?",
    options: { a: "Drop-down menu", b: "Floating menu", c: "Static link list menu", d: "Clickable image banner" },
    explanation: "Table 4.3 explains that a drop-down menu displays a list of options downwards when its bar is clicked.",
  },
  "f1-4.2.4-q11": {
    prompt: "What is a **banner** on a web page usually used for?",
    options: { a: "Advertising a product", b: "Receiving visitors' comments", c: "Finding errors in HTML code", d: "Storing image files" },
    explanation: "A banner is a web banner that is usually used for advertising. It can also be used as the title of a page.",
  },
  "f1-4.2.4-q12": {
    prompt: "Why is a **menu** built into a website?",
    options: { a: "To divide the display into several frames", b: "To show text when an image cannot be opened", c: "To send visitors' opinions to the administrator", d: "To give quick links to certain parts" },
    explanation: "A menu is a set of quick links to certain parts. With a menu, users can easily navigate between pages in the same site.",
  },
  "f1-4.2.4-q13": {
    prompt: "Which menu is a **horizontal or vertical strip** like the menu bar in an application?",
    explanation: "The static links menu is a strip that lists hypertext links to other places.",
  },
  "f1-4.2.4-q14": {
    prompt: "On a sports shop site, the choice **Kasut** (shoes) expands to **Futsal** and **Larian** (running), and each of them can expand again. Which type of menu is this?",
    options: { a: "Floating menu", b: "Static links menu", c: "Multilevel menu", d: "Drop-down menu" },
    explanation: "In a multilevel menu, each choice can expand to other choices, which makes several levels.",
  },
  "f1-4.2.4-q15": {
    prompt: "Arrange the code for three vertical frames of equal width: `menu.html` on the left, `berita.html` in the middle and `iklan.html` on the right.",
    explanation: "`cols` divides the page into vertical frames and the three `*` symbols make them equally wide. The `<frame>` tags are written in the order of the frames from left to right.",
  },
  "f1-4.2.4-q16": {
    prompt: "How does a **frame** help visitors to a web page?",
    options: { a: "All images are changed to GIF format", b: "Syntax errors fix themselves", c: "Visitors' comments are sent to W3C", d: "Navigation within the display becomes easier" },
    explanation: "A frame divides the display into specific parts such as the main menu, links and news. Visitors can move between these parts more easily.",
  },
  "f1-4.2.4-q17": {
    prompt: "A visitor to the school website wants to move easily from the **Berita** (News) page to the **Galeri** (Gallery) page and the **Hubungi Kami** (Contact Us) page. Which element is built for this purpose?",
    options: { a: "Banner", b: "Menu", c: "Comment space", d: "Image" },
    explanation: "A menu is built to make it easy for users to move between the web pages of the same site. A banner is usually used for advertising.",
  },
  "f1-4.2.5-q01": {
    prompt: "What are the clickable words displayed on the website, and where is the user taken when this link is clicked?",
    options: { a: "The text 'Portal Rasmi KPM', which opens http://www.moe.gov.my when clicked", b: "The text 'http://www.moe.gov.my', displayed as ordinary text without any click function", c: "The KPM logo image downloaded from http://www.moe.gov.my", d: "Both the URL address and the `<a>` tag brackets on the screen" },
    explanation: "In `<a href=\"URL\">Teks Paparan</a>`, the `href` attribute sets the destination address while the text between `<a>` and `</a>` is the link seen by the user.",
  },
  "f1-4.2.5-q02": {
    prompt: "Predict the display result of this HTML code snippet on a website (textbook page 129):",
    options: { a: "The image `logoKPM2.png` becomes a link that opens `http://moe.gov.my`", b: "Displays the word `logoKPM2.png` without any image", c: "Only opens the image `logoKPM2.png` and ignores `http://moe.gov.my`", d: "Produces an error because the `<img>` tag cannot be placed inside `<a>`" },
    explanation: "Placing `<img src=...>` between `<a href=...>` and `</a>` makes the image an image link!",
  },
  "f1-4.2.5-q03": {
    prompt: "What is the name of the attribute inside the link tag `<a ______=\"jadual.html\">Jadual</a>` that sets the URL address or destination file?",
    explanation: "The link tag `<a>` always uses the `href` (Hypertext Reference) attribute for the link destination, while `<img>` uses `src`.",
  },
  "f1-4.2.5-q04": {
    prompt: "Mei writes the code `<a src=\"galeri.html\">Lihat Galeri</a>`. Predict what happens when a visitor opens the page:",
    options: { a: "'Lihat Galeri' appears as ordinary text that cannot be clicked", b: "The link still works because `src` and `href` can be used interchangeably in the `<a>` tag", c: "The file `galeri.html` is displayed as an image", d: "The web browser closes suddenly" },
    explanation: "The `<a>` tag needs `href`, not `src`. Without the `href` attribute, the `<a>` element loses its link destination reference, so 'Lihat Galeri' fails to link to `galeri.html`.",
  },
  "f1-4.2.5-q05": {
    prompt: "What happens if a student leaves out the text or image between `<a>` and `</a>`, as in `<a href=\"sukan.html\"></a>`?",
    options: { a: "No clickable text or image is visible", b: "The web browser automatically displays the words 'Klik Sini' (Click Here)", c: "The web browser displays the word `sukan.html` in bold", d: "The page moves on by itself without needing a click" },
    explanation: "An empty `<a href=\"...\"></a>` tag has no visible object on the screen to click.",
  },
  "f1-4.2.5-q06": {
    prompt: "What is the visual cue in a web browser when the mouse pointer is placed over a valid text link or image link?",
    options: { a: "The cursor changes into a pointing hand icon", b: "The cursor changes into an hourglass until the linked page has finished loading", c: "The link text changes to bold capital letters", d: "No difference compared with ordinary paragraph text" },
    explanation: "The web browser changes the cursor shape to a hand icon and underlines the link text (usually blue) to show that the element can be clicked.",
  },
  "f1-4.2.5-q07": {
    prompt: "The files `utama.html` and `hubungi.html` are both saved in the SAME folder. Which code builds a correct text link from `utama.html` to `hubungi.html`?",
    options: { a: "<a href=\"hubungi.html\">Contact Us</a>", b: "<img href=\"hubungi.html\">Contact Us</img>", c: "<link src=\"hubungi.html\">Contact Us</link>", d: "<p href=\"hubungi.html\">Contact Us</p>" },
    explanation: "HTML files in the same folder can be linked directly using the file name inside `<a href=\"hubungi.html\">...</a>`.",
  },
  "f1-4.2.5-q08": {
    prompt: "Predict the display effect if the closing tag `</a>` is LEFT OUT as follows: `<p><a href=\"jadual.html\">Jadual Kelas</p><p>Selamat belajar semua.</p>`",
    options: { a: "The sentence 'Selamat belajar semua.' also becomes a link to `jadual.html`", b: "Only 'Jadual Kelas' can be clicked because the web browser closes `</a>` at the end of the paragraph", c: "Both paragraphs disappear from the screen because `<a>` is not closed", d: "The sentence turns into an image" },
    explanation: "Because the closing tag `</a>` is left out, the link stays open and pulls the paragraph below it into the link as well!",
  },
  "f1-4.2.5-q09": {
    prompt: "Write the closing tag needed at the end of this image link: `<a href=\"https://delima.edu.my\"><img src=\"ikon.png\">` ______",
    explanation: "The `<img>` tag is a single tag (there is no `</img>`), while the link tag `<a ...>` MUST be closed with `</a>`.",
  },
  "f1-4.2.5-q10": {
    prompt: "In a website with frames that has a left frame `name=\"menu\"` and a right frame `name=\"isi\"`, which attribute in `<a href=\"aktiviti.html\" ...>` opens the page inside the `isi` frame?",
    explanation: "The attribute `target=\"isi\"` instructs the web browser to display the target page inside the frame named `isi`.",
  },
  "f1-4.2.5-q11": {
    prompt: "Why must a link to an external website on the internet include the protocol prefix `http://` or `https://`, as in `href=\"https://www.moe.gov.my\"`?",
    options: { a: "Without a protocol, the browser looks for a local file named `www.moe.gov.my`", b: "The `http://` prefix enlarges the link text so that it is easy to see", c: "Links to local `.html` files must also begin with `http://`", d: "It is only code decoration" },
    explanation: "Without the protocol prefix, the web browser looks for a file named `www.moe.gov.my` in a folder on your own computer. The prefix `http://` or `https://` tells the web browser to access a web server address on the internet and not a local file.",
  },
  "f1-4.2.5-q12": {
    prompt: "Look at the code `<ul><li><a href=\"sukan.html\">Rumah Sukan</a></li></ul>`. How is this code displayed?",
    options: { a: "A bulleted list item 'Rumah Sukan' that links to `sukan.html`", b: "A numbered list item that displays the file name `sukan.html` as ordinary text", c: "A pull-down menu box with the option 'Rumah Sukan'", d: "Nothing is displayed because it is inside `<ul>`" },
    explanation: "The combination `<ul><li>` produces a bulleted list, while `<a href=\"sukan.html\">Rumah Sukan</a>` makes the item text clickable.",
  },
  "f1-4.2.5-q13": {
    prompt: "What is the purpose of a **text link**, as different from an image link?",
    options: { a: "To make the content of the destination page easier to understand", b: "To give a visual picture of the destination page", c: "To stop visitors from opening the destination page", d: "To reduce the file size of the destination page" },
    explanation: "The words on a text link tell visitors what the destination page contains. An image link is used to give a picture of that page.",
  },
  "f1-4.2.5-q14": {
    prompt: "The Adventure Club wants visitors to get a **picture** of the Gunung Kinabalu page before opening it. What is the best thing to put there?",
    options: { a: "A paragraph with no links", b: "A comment tag in the code", c: "An image link to that page", d: "An internal link to the top of the page" },
    explanation: "An image link is used to give a picture of the content of the destination page. Visitors see the picture first, then click it.",
  },
  "f1-4.2.5-q15": {
    prompt: "Complete: A link from one part to another part of the **same** web page is called an ______ link.",
    accept: ["internal", "internal link"],
    explanation: "An internal link stays in the same web page. For example, a link at the top of a page that takes readers to the bottom of that page.",
  },
  "f1-4.2.5-q16": {
    prompt: "Which text can be clicked as a link on this page?",
    options: { a: "Archery Club", b: "Practice is on Wednesday.", c: "All three texts", d: "Member List" },
    explanation: "Only the text between `<a>` and `</a>` becomes a link. The text in `<h1>` and `<p>` is shown as an ordinary title and paragraph.",
  },
  "f1-4.2.5-q17": {
    prompt: "How many links, text or image, does this code make?",
    explanation: "Each pair of `<a>` and `</a>` makes one link. There are two text links and one image link. The image `sekolah.jpg` is not a link because it is not inside `<a>`.",
  },
  "f1-4.2.5-q18": {
    prompt: "Which HTML opening tag is used to build text links and image links?",
    explanation: "The tags `<a>` and `</a>` are used for both kinds of link. What is between them, text or an image, becomes the link.",
  },
  "f1-4.2.5-q19": {
    prompt: "Where can text links and image links take the user?",
    options: { a: "To pages in the same site or in another site", b: "To pages in the same site only", c: "To other sites only", d: "To the source code file in Notepad only" },
    explanation: "Links are navigation tools. They can be used within the same page, between pages in the same site, or to a different site.",
  },
  "f1-4.2.5-q20": {
    prompt: "The History Society page has only paragraphs of text. Which feature would make it more **interactive and dynamic**?",
    options: { a: "More paragraphs of text", b: "Text links and image links", c: "Comment tags in the source code", d: "A shorter file name" },
    explanation: "Text and image links let visitors move around and choose, so the page becomes interactive. Ordinary paragraphs can only be read.",
  },
  "f1-4.2.6-q01": {
    prompt: "Complete the attribute that specifies the source of the image file to be displayed: `<img ______=\"bungaraya.jpg\" alt=\"Bunga Raya\">`",
    explanation: "The `src` (Image Source) attribute is used to set the image file (`<img src=\"bungaraya.jpg\">`). Avoid the common misspelling `scr`!",
  },
  "f1-4.2.6-q02": {
    prompt: "Which attribute in `<img src=\"sek.jpg\" ______=\"Bangunan Sekolah\">` displays descriptive text if the image fails to load?",
    explanation: "The `alt` (alternative text) attribute displays a text description when the image file is missing or cannot be opened by the web browser.",
  },
  "f1-4.2.6-q03": {
    prompt: "Based on page 131 & the Answers on page 148 of the textbook, which line of HTML displays `nama_imej.gif` with a width of `300px` and a height of `230px`, together with alternative text?",
    explanation: "Textbook page 131 uses the syntax `<img src=\"...\" alt=\"...\" style=\"width: 300px; height: 230px;\">` (or the `width` and `height` attributes).",
  },
  "f1-4.2.6-q04": {
    prompt: "The file `sekolah.html` is saved in `C:\\HTML Saya`, while `peta.png` is in `D:\\Grafik\\peta.png` (not copied to the `HTML Saya` folder). Why does the code `<img src=\"peta.png\" alt=\"Peta\">` fail to display the image?",
    options: { a: "A file name alone is looked for only in the same folder as `sekolah.html`", b: "HTML supports only images in `.jpg` and `.gif` format, not `.png`", c: "The `alt` attribute prevents the image from opening when its text is written as 'Peta'", d: "The `<img>` tag must have a closing tag `</img>` after the `alt` attribute" },
    explanation: "Textbook page 124 explains that `src=\"peta.png\"` works only when the image is in the same folder; if the folder is different, the full file path must be written or `peta.png` must be copied to the `HTML Saya` folder.",
  },
  "f1-4.2.6-q05": {
    prompt: "The file `peta.png` cannot be found, so the image for `<img src=\"peta.png\" alt=\"Peta Lokasi Sekolah\">` fails to load. What WILL be seen in the web browser?",
    options: { a: "A broken image icon with the alternative text 'Peta Lokasi Sekolah'", b: "A completely blank white screen, with the other content gone too", c: "The word `src` printed in bold", d: "The web browser automatically downloads some other map" },
    explanation: "When the `src` file cannot be found, the web browser displays the text in the `alt` attribute so that the user still knows the content of the image that should be there.",
  },
  "f1-4.2.6-q06": {
    prompt: "Does the `<img>` tag need a closing tag `</img>` in HTML code?",
    options: { a: "No, `<img>` is a single tag without a closing tag", b: "Yes, without `</img>` the image will not be displayed on the page", c: "Yes, and `</img>` must be placed inside the `<head>` section", d: "Only animated `.gif` images need `</img>`" },
    explanation: "The `<img>` tag (like `<br>`) contains no text between a start and end tag, so there is no closing tag `</img>`. This single tag is complete with its attributes alone.",
  },
  "f1-4.2.6-q07": {
    prompt: "In the code `<img src=\"kucing.jpg\" width=\"250\" ______=\"180\">`, which attribute sets the vertical height of the displayed image?",
    explanation: "The `width` attribute sets the horizontal width while `height` sets the vertical height, in pixels.",
  },
  "f1-4.2.6-q08": {
    prompt: "The original size of a photo is `400 × 200` (landscape 2:1). If you write `width=\"200\" height=\"400\"`, what is the effect on the image display?",
    options: { a: "The image looks distorted: narrow and stretched upwards", b: "The image rotates 90 degrees into a 200 × 400 portrait without distortion", c: "The web browser ignores both attributes", d: "The original photo file in storage is also resized to 200 × 400" },
    explanation: "Changing the width to height ratio in the `<img>` tag makes the displayed image stretched/distorted (the aspect ratio changes) without changing the original file in storage.",
  },
  "f1-4.2.6-q09": {
    prompt: "You save the file `bendera.gif` in the same folder as `merdeka.html`, but type `<img src=\"bendera.jpg\">`. Why is the flag image not displayed?",
    options: { a: "The `.jpg` extension in `src` does not match the actual `.gif` file", b: "Animated GIF files cannot be displayed using the `<img>` tag", c: "The `<img>` tag must be placed inside `<title>`", d: "The image file name must be written in capital letters, that is `BENDERA.JPG`" },
    explanation: "Both the spelling of the file name AND the file format extension (`.gif` versus `.jpg`) in `src` must exactly match the actual file!",
  },
  "f1-4.2.6-q10": {
    prompt: "Arrange this HTML document that displays a main heading followed by a picture of a Hibiscus.",
    steps: { s1: "<html><head><title>National Flower</title></head>", s3: "  <h1>Hibiscus</h1>" },
    explanation: "The `<img>` tag is placed inside `<body>` immediately below the heading `<h1>Bunga Raya</h1>` (Hibiscus).",
  },
  "f1-4.2.6-q11": {
    prompt: "What is the name of the HTML tag (without the angle brackets) used to insert an image into a website?",
    explanation: "HTML uses the short tag `<img>` (not `<image>` or `<pic>`).",
  },
  "f1-4.2.6-q12": {
    prompt: "When displaying an image taken directly from an external website on the internet (page 124), what must be written inside `src=\"...\"`?",
    options: { a: "The full URL address of the image, beginning with `http://` or `https://`", b: "The word `internet` followed by the image file name, for example `internet/peta.png`", c: "The folder path on your own computer, for example `D:\\Grafik\\peta.png`", d: "The image file size in kilobytes" },
    explanation: "Textbook page 124: an image from an external website needs the complete URL address `http://...` or `https://...` in the `src` attribute.",
  },
  "f1-4.2.6-q13": {
    prompt: "Sani has several images to show one after another so that they seem to move. Which image format is suitable?",
    explanation: "Several GIF images can be stored together and shown one after another to give an animation effect. PNG cannot animate.",
  },
  "f1-4.2.6-q14": {
    prompt: "What is a weakness of the **JPEG** format?",
    options: { a: "Image quality drops because the file is compressed", b: "Its images are limited to 256 colours only", c: "Its images can be shown only as plain text", d: "Its images always move like a repeating animation" },
    explanation: "JPEG files are compressed, and this lowers the image quality. Also, not every computer system can use JPEG. The 256 colour limit is a weakness of GIF.",
  },
  "f1-4.2.6-q15": {
    prompt: "The school logo must be saved as a compressed file, but its **quality must stay the same**. The logo does not move. Which format is best?",
    explanation: "PNG is a compressed image file whose quality stays the same. JPEG lowers the image quality, while GIF is limited to 256 colours.",
  },
  "f1-4.2.6-q16": {
    prompt: "What is the largest number of colours that an image in **GIF** format can use?",
    explanation: "The GIF format is limited to 256 colours. JPEG can use 16.7 million colours.",
  },
  "f1-4.2.6-q17": {
    prompt: "Kamal downloads a photographer's photo from the Internet and uses it in his web page without permission. The photo is protected by copyright. Which conclusion is correct?",
    options: { a: "Kamal becomes the owner of the photo", b: "Kamal has broken copyright", c: "Kamal has made a syntax error", d: "Kamal has done nothing wrong because the photo is on the Internet" },
    explanation: "Copyright is the ownership of an image and usually belongs to the photographer. Using the image without permission breaks copyright, which is a crime.",
  },
  "f1-4.2.6-q18": {
    prompt: "GIF is a **cross-platform** format, so it suits the World Wide Web. What does cross-platform mean?",
    options: { a: "The image can be seen on only one kind of computer system", b: "The image can be placed in any part of a web page", c: "The image can be used without thinking about copyright", d: "The image can be seen on almost every computer system" },
    explanation: "A cross-platform format can be opened on almost every computer system. Visitors to a web page use many different systems, so this matters.",
  },
  "f1-4.2.6-q19": {
    prompt: "Which group lists the **three image formats** commonly used in web pages?",
    options: { a: "HTML, GIF and JPEG", b: "PNG, ASCII and GIF", c: "JPEG, WAV and PNG", d: "GIF, JPEG and PNG" },
    explanation: "GIF, JPEG and PNG are the three common image formats. HTML is the language for building web pages, ASCII is a character code and WAV is an audio format.",
  },
  "f1-4.2.6-q20": {
    prompt: "The PNG format is similar to the GIF format. Which ability does **GIF** have that **PNG** does not?",
    options: { a: "Display in a web page", b: "File size compression", c: "Animation effect", d: "Use of more than 256 colours" },
    explanation: "PNG has no animation ability. GIF images can be shown one after another so that they seem to move. Both formats can be used in web pages.",
  },
  "f1-4.2.7-q01": {
    prompt: "Arrange the following HTML tags to produce a pull-down menu of Rumah Sukan (sports house) options (Chapter 4.2.7, page 133).",
    steps: { s2: "  <option value=\"merah\">Red House</option>", s3: "  <option value=\"biru\">Blue House</option>", s4: "  <option value=\"hijau\">Green House</option>" },
    explanation: "The `<select>...</select>` tag produces the menu box, while each `<option>...</option>` inside it lists one item to choose. The three `<option>` lines can be arranged in any order because the question does not fix the order of the options.",
  },
  "f1-4.2.7-q02": {
    prompt: "Which pair of HTML tags works together to build a pull-down menu (textbook Answers, page 149)?",
    options: { a: "`<select>` (as the outer parent tag) and `<option>` (each option inside it)", b: "`<option>` (as the outer parent tag) and `<select>` (inside it)", c: "`<ul>` and `<li>`", d: "`<frameset>` and `<frame>`" },
    explanation: "Answers on page 149: `<select></select>` builds the pull-down menu and `<option></option>` is placed inside `<select>` for each option.",
  },
  "f1-4.2.7-q03": {
    prompt: "Arrange the website code for choosing a favourite subject, based on Mind Practice 4.2 (page 149).",
    steps: { s1: "<html><head><title>Favourite Subject</title></head>", s2: "<body><p>Choose your favourite subject:</p>", s4: "    <option value=\"ASK\">Fundamentals of Computer Science</option>", s5: "    <option value=\"Sains\">Science</option>" },
    explanation: "Instruction paragraph → `<select>` → list of `<option>` → `</select>` inside `<body>`. The two `<option>` lines can be swapped.",
  },
  "f1-4.2.7-q04": {
    prompt: "When this pull-down menu is first opened in a web browser (without the `selected` attribute), which option is displayed in the box?",
    options: { a: "Tingkatan 1 (Form 1)", b: "1 (the `value` attribute of the first option)", c: "All three options open at the same time like a bulleted list", d: "Tingkatan 3 (Form 3)" },
    explanation: "By default, the `<select>` box displays the text of the FIRST `<option>` element ('Tingkatan 1') before it is clicked.",
  },
  "f1-4.2.7-q05": {
    prompt: "In the line `<option value=\"kl\">Kuala Lumpur</option>`, what is the difference between `\"kl\"` and `Kuala Lumpur`?",
    options: { a: "`Kuala Lumpur` is displayed in the menu; `\"kl\"` is the value that is sent", b: "`\"kl\"` is displayed in the menu; `Kuala Lumpur` is the value that is sent", c: "The `value` attribute changes the text colour of the Kuala Lumpur option", d: "Both are printed side by side in the menu" },
    explanation: "The text between `<option>` and `</option>` is seen by the user, while `value=\"...\"` is the data value for form processing.",
  },
  "f1-4.2.7-q06": {
    prompt: "Arrange a canteen food pre-order form that has a pull-down menu and a Hantar (Submit) button.",
    steps: { s2: "  Choose a menu item: <select name=\"makanan\">" },
    explanation: "Placing `<select>` and `<input type=\"submit\">` inside `<form>...</form>` allows users to submit their choice. The two `<option>` lines can be swapped.",
  },
  "f1-4.2.7-q07": {
    prompt: "Why is a **pull-down menu (`<select>`)** more suitable than 16 separate buttons when asking users to choose the state or Federal Territory where they were born?",
    options: { a: "It saves screen space and limits the choices to a list of valid states", b: "Users can type a long essay about the state inside `<select>`", c: "It speeds up the download of the flag image of each state on the page", d: "HTML does not allow more than 3 buttons on one page" },
    explanation: "All 13 states and three Federal Territories are kept in one box, so screen space is saved. A pull-down menu keeps the form neat and limits the choices to a valid list without spelling mistakes.",
  },
  "f1-4.2.7-q08": {
    prompt: "A student writes the code `<option><select>Sains</select></option>`. What is the effect?",
    options: { a: "The pull-down menu fails to work because the parent-child order is reversed", b: "It works as usual because the order of the `<select>` and `<option>` tags can be swapped", c: "The text 'Sains' turns into a clickable text link", d: "The screen is divided into two frames, one for each tag" },
    explanation: "The parent-child order is fixed: `<select>` must be the outer parent tag and enclose one or more `<option>` elements inside it.",
  },
  "f1-4.2.7-q09": {
    prompt: "Arrange a pull-down menu that displays the instruction `-- Sila Pilih Kelab --` (Please Choose a Club) as the first item.",
    steps: { s2: "  <option value=\"\">-- Please Choose a Club --</option>", s3: "  <option value=\"robotik\">Robotics Club</option>", s4: "  <option value=\"catur\">Chess Club</option>" },
    explanation: "Placing `-- Sila Pilih Kelab --` as the first `<option>` gives users clear guidance before they make a choice. The Robotics Club and Chess Club options can be swapped.",
  },
  "f1-4.2.7-q10": {
    prompt: "What extra attribute is needed in `<option value=\"biru\" ______>Rumah Biru</option>` so that 'Rumah Biru' is selected by default as soon as the page opens?",
    explanation: "Adding the `selected` attribute to an `<option>` makes that option appear first by default.",
  },
  "f1-4.2.7-q11": {
    prompt: "What is another name for a **pull-down menu**?",
    explanation: "A pull-down menu is also known as a drop-down menu, a drop-down list and a drop-down box.",
  },
  "f1-4.2.7-q12": {
    prompt: "When does the list of items in a pull-down menu **appear**?",
    options: { a: "When the user closes the web browser", b: "When the user clicks its button", c: "When the administrator reads visitors' comments", d: "When the code is saved in Notepad" },
    explanation: "The list of items is hidden at first. It appears when the user clicks the button or text choice, so the display is not crowded.",
  },
  "f1-4.2.7-q13": {
    prompt: "Arrange the code for a page with TWO pull-down menus: the state menu first, then the Federal Territory menu. Each instruction sentence sits above its own menu.",
    steps: { s2: "  <p>Choose a State</p>", s4: "  <p>Choose a Federal Territory</p>" },
    explanation: "Each pull-down menu needs its own pair of `<select>` tags, and its choices are written with `<option>`. The instruction is written before the menu so that it appears above it.",
  },
  "f1-4.2.7-q14": {
    prompt: "A pull-down menu must list 13 states and 3 Federal Territories. How many pairs of `<option>` tags are needed?",
    explanation: "Each choice needs one `<option>` tag. 13 + 3 = 16 choices, and all of them sit inside one `<select>` tag.",
  },
  "f1-4.2.7-q15": {
    prompt: "A student wants to build a pull-down menu but picked the wrong tag. What needs to be corrected?",
    options: { a: "Change the `<select>` tag to a `<textarea>` tag", b: "Change the `<li>` tags to `<option>` tags", c: "Move the `<select>` tag into the `<title>` tag", d: "Remove the closing tag `</select>`" },
    explanation: "`<li>` is an item of a `<ul>` list. Inside `<select>`, each choice must be written with the `<option>` tag.",
  },
  "f1-4.2.7-q16": {
    prompt: "Arrange the steps for making a web page that has a pull-down menu.",
    steps: { s1: "Type the basic HTML code in a new Notepad document", s2: "Put the <select></select> tags inside the <body></body> tags", s3: "Type the first <option> tag inside the <select></select> tags", s4: "Repeat the <option> tag for the other choices", s5: "Save the document as an HTML file", s6: "Open the file in a web browser to check the display" },
    explanation: "The basic HTML frame is prepared first, then `<select>` and `<option>` are added. The file must be saved before it is opened in a web browser.",
  },
  "f1-4.2.8-q01": {
    prompt: "In Chapter 4.2.8 (page 135), what is the purpose of providing a **comment box** on a website?",
    options: { a: "To allow visitors to send feedback or opinions", b: "To hide the programmer's secret notes so that visitors do not see them", c: "To divide the web browser window into three columns", d: "To compress audio files" },
    explanation: "Textbook glossary (page 152): A comment box is a space in the form of a text box on a website that allows users to give feedback or opinions.",
  },
  "f1-4.2.8-q02": {
    prompt: "Predict what a visitor sees on the website when this textbook code (page 136) is displayed:",
    options: { a: "The label 'Komen:', a multi-line text box and a 'Hantar' button", b: "Nothing is visible because `<form>` is completely hidden", c: "A pull-down menu with one option, 'Hantar'", d: "Only the word 'post' on the web browser tab" },
    explanation: "The `<textarea>` tag displays a multi-line text box while `<input type=\"submit\" value=\"Hantar\">` displays a 'Hantar' button.",
  },
  "f1-4.2.8-q03": {
    prompt: "Which HTML tag inside `<form>` produces a large text box to receive multi-line feedback (`<______ name=\"komen\"></______>`)?",
    explanation: "Textbook answer on page 149: `<textarea></textarea>` allows users to enter long, multi-line comment text.",
  },
  "f1-4.2.8-q04": {
    prompt: "According to page 135 of the textbook, which TWO attributes determine the width (columns) and height (rows) of a `<textarea>` box?",
    options: { a: "cols and rows", b: "href and src", c: "alt and title", d: "width and height" },
    explanation: "Textbook page 135 states that the size of a `<textarea>` box can be set using the `cols` and `rows` attributes, for example `<textarea rows=\"5\" cols=\"40\">`.",
  },
  "f1-4.2.8-q05": {
    prompt: "What changes on the screen if the attribute `value=\"Hantar\"` is changed to `value=\"Kirim Maklum Balas\"` in `<input type=\"submit\" value=\"Hantar\">`?",
    options: { a: "The label on the button changes to 'Kirim Maklum Balas'", b: "The title on the web browser tab changes to 'Kirim Maklum Balas'", c: "No change to the button; only the data value that is sent changes", d: "The `<textarea>` box disappears completely" },
    explanation: "In an `<input type=\"submit\">` element, the `value` attribute sets the text label displayed on the button.",
  },
  "f1-4.2.8-q06": {
    prompt: "What is the effect if there is text between `<textarea>` and `</textarea>`, such as `<textarea>Tulis komen anda di sini</textarea>`?",
    options: { a: "The sentence is already filled in inside the comment box when the page opens", b: "The text is hidden like a comment `<!-- -->`", c: "It becomes the label on the submit button", d: "It causes a syntax error because `<textarea>` must be empty" },
    explanation: "Any text between `<textarea>` and `</textarea>` becomes the initial text content inside the comment box.",
  },
  "f1-4.2.8-q07": {
    prompt: "Predict what happens if a student forgets to write the closing tag `</textarea>` in `<form><textarea name=\"komen\"><input type=\"submit\" value=\"Hantar\"></form>`:",
    options: { a: "The button code appears as text inside the textarea box; the Hantar button does not appear", b: "The textarea box and the Hantar button still appear neatly because the browser closes `</textarea>` by itself", c: "The form turns into an image because the tag is incomplete", d: "The web browser refuses to open the page" },
    explanation: "Because `<textarea>` reads all content as text until it meets `</textarea>`, the missing closing tag swallows the button code below it!",
  },
  "f1-4.2.8-q08": {
    prompt: "Complete the code `<input type=\"______\" value=\"Hantar\">` so that it produces a submit button for the `<form>`.",
    explanation: "`type=\"submit\"` creates a button for submitting form data.",
  },
  "f1-4.2.8-q09": {
    prompt: "Distinguish carefully! What is the difference between `<form><textarea>...</textarea></form>` (Chapter 4.2.8) and `<!-- ... -->` (Chapter 4.2.9)?",
    options: { a: "`<textarea>` is visible to visitors; `<!-- ... -->` is hidden in the source code", b: "Both are hidden from the view of website visitors", c: "Both produce a clickable Hantar button", d: "`<!-- ... -->` is visible on the screen, while `<textarea>` is hidden in the source code" },
    explanation: "Do not be confused by the term 'comment': a `Ruang komen` (comment box, `<textarea>`) is a feedback box for visitors on the page; a `tag komen` (comment tag, `<!-- -->`) is a developer's note inside the HTML code!",
  },
  "f1-4.2.8-q10": {
    prompt: "Which wrapper tag surrounds `<textarea>` and `<input type=\"submit\">` so that the user's feedback can be submitted together (Answers, page 149)?",
    explanation: "The `<form>...</form>` tag groups the user input elements (`<select>`, `<textarea>`, `<input>`) for submission.",
  },
  "f1-4.2.8-q11": {
    prompt: "Compare `<input type=\"reset\" value=\"Padam\">` with `<input type=\"submit\" value=\"Hantar\">` in a comment form. What is the function of `type=\"submit\"`?",
    options: { a: "To send the form data that has been filled in", b: "To clear all the form input fields again", c: "To enlarge the `<textarea>` box", d: "To change the font size to `<h1>`" },
    explanation: "`submit` sends the user's feedback, while `reset` returns the form inputs to their original state.",
  },
  "f1-4.2.8-q12": {
    prompt: "In which main part of an HTML document must the `<form>...</form>` element be placed so that visitors can see and fill in the comment box?",
    options: { a: "Inside `<body> ... </body>`", b: "Inside `<title> ... </title>`", c: "Inside `<!-- ... -->`", d: "Outside the `</html>` tag" },
    explanation: "All interactive elements that are to be displayed to users must be inside `<body>...</body>`.",
  },
  "f1-4.2.8-q13": {
    prompt: "A visitor presses the Hantar (send) button in the comment space. Who is the comment sent to?",
    options: { a: "The developer of the web browser", b: "The copyright owner of the page's images", c: "The World Wide Web Consortium", d: "The website administrator" },
    explanation: "Comments are sent to the website administrator, the person who manages the site.",
  },
  "f1-4.2.8-q14": {
    prompt: "A visitor wants to write a very long comment in a `<textarea>`. Which statement is true?",
    options: { a: "Only 256 characters can be typed", b: "Only one line of text can be typed", c: "The number of characters is unlimited", d: "A long comment must be written in `<title>`" },
    explanation: "A textarea can hold an unlimited number of characters, so it suits long opinions with many lines.",
  },
  "f1-4.2.8-q15": {
    prompt: "How many **text boxes** for writing long opinions does this code make?",
    explanation: "Each pair of `<textarea>` and `</textarea>` makes one text box, here Cadangan (suggestions) and Aduan (complaints). The `<input type='submit'>` tag makes the Hantar (send) button.",
  },
  "f1-4.2.8-q16": {
    prompt: "Complete the tag name for the Hantar (send) button: `<______ type='submit' value='Hantar'>`",
    explanation: "The `<input>` tag with `type='submit'` lets the user send what was typed in the comment space.",
  },
  "f1-4.2.8-q17": {
    prompt: "Compare these two comment boxes. Which box is larger?",
    options: { a: "Box B, because its `cols` and `rows` values are larger", b: "Box A, because its `cols` and `rows` values are smaller", c: "The same size, because both use `<textarea>`", d: "The same size, because `name` sets the size" },
    explanation: "The attributes `cols` and `rows` set the size of the textarea. Larger values make a wider and taller box.",
  },
  "f1-4.2.8-q18": {
    prompt: "The Cooking Club wants visitors to write their own recipes in many lines. Which tag fits best?",
    explanation: "`<textarea>` is used for long text with many lines. `<select>` only lets the user choose from items that are already given.",
  },
  "f1-4.2.8-q19": {
    prompt: "In what form do visitors give their opinions in a comment space?",
    options: { a: "Animation", b: "Text" },
    explanation: "Visitors give their opinions as text in the comment space. That is why a `<textarea>` text box is used.",
  },
  "f1-4.2.8-q20": {
    prompt: "What is the mistake in this comment space code?",
    options: { a: "The last tag should be `</form>`", b: "The first tag should be `</form>`", c: "None, because `<form>` is written twice", d: "`<textarea>` should be outside `<form>`" },
    explanation: "The `<form>` tag comes in a pair. Its closing tag must have a slash, which is `</form>`.",
  },
  "f1-4.2.9-q01": {
    prompt: "The image `logoKPM.jpg` fails to display on the website! Tap the line that contains a misspelt HTML attribute:",
    lines: { "1": "<head><title>School Website</title></head>" },
    explanation: "Line 4 misspells the `src` attribute as `scr`! The correct code is `<img src=\"logoKPM.jpg\" alt=\"Logo KPM\">`.",
  },
  "f1-4.2.9-q02": {
    prompt: "A web developer wants to write a hidden note inside the HTML code (Figure 4.25, page 138), but the text `// masukkan gambar bunga` (insert flower image) appears on the page screen! Tap the line that is wrong:",
    lines: { "1": "  <h1>Flower Gallery</h1>", "2": "  // insert hibiscus image below", "3": "  <img src=\"bungaraya.jpg\" alt=\"Hibiscus\">" },
    explanation: "Comments in HTML source code use `<!-- masukkan gambar bunga raya di bawah -->` (not `//`!).",
  },
  "f1-4.2.9-q03": {
    prompt: "The entire `<body>` page area becomes BLANK: all the code has been swallowed into the web browser tab title! Tap the line that causes the error:",
    lines: { "2": "  <title>Computer Club<title>", "5": "  <h1>Welcome</h1>" },
    explanation: "Line 3 writes `<title>` again without the forward slash of the closing tag `</title>`! As a result, the `<title>` tag is never closed.",
  },
  "f1-4.2.9-q04": {
    prompt: "Based on Chapter 4.2.9 (page 138, Figure 4.25), what is the correct HTML comment syntax so that a programmer's note is NOT displayed in the web browser?",
    options: { a: "<!-- hibiscus image -->", b: "// hibiscus image", c: "<comment>hibiscus image</comment>", d: "/* hibiscus image */" },
    explanation: "Figure 4.25 shows a comment written as `<!-- gambar bunga raya -->`, which is hidden from the web browser display.",
  },
  "f1-4.2.9-q05": {
    prompt: "All the paragraphs below the main heading are accidentally displayed in the large, bold `<h1>` heading size! Tap the line that contains the error:",
    lines: { "1": "  <h1>Important Announcement<h1>", "2": "  <p>The PTA meeting is held on Saturday.</p>", "3": "  <p>All parents are invited to attend.</p>" },
    explanation: "Line 2 is missing the `/` symbol in the closing tag (`</h1>`), so the Heading 1 style stays active in the paragraphs below it!",
  },
  "f1-4.2.9-q06": {
    prompt: "All the content below line 2 has disappeared from the website display! Tap the HTML comment line that has the problem:",
    lines: { "1": "  <!-- Menu links section starts here", "2": "  <nav><ul><li><a href=\"utama.html\">Home</a></li></ul></nav>", "3": "  <p>Welcome to our website.</p>" },
    explanation: "Line 2 opens a comment `<!--` without closing it with `-->`, so all the code below it is hidden!",
  },
  "f1-4.2.9-q07": {
    prompt: "The text 'Portal KPM' cannot be clicked! Tap the line that uses the wrong attribute:",
    lines: { "1": "  <h2>Official Links</h2>" },
    explanation: "The link tag `<a>` must use the attribute `href=\"...\"`, not `src=\"...\"`!",
  },
  "f1-4.2.9-q08": {
    prompt: "Figure 4.24 (page 137) shows the process of fixing HTML errors as a continuous cycle of 4 steps. Which sequence describes the cycle?",
    options: { a: "Compare the display → check the source code → fix the tags → save & reload", b: "Fix the tags → compare the display → save the file → check the source code", c: "Delete all the code and type it again without checking it", d: "Avoid opening the file in a web browser" },
    explanation: "HTML error detection is done repeatedly: compare the web browser display with the target layout, check the source code in Notepad, fix the wrong spelling or tags, save, then reload the web browser.",
  },
  "f1-4.2.9-q09": {
    prompt: "This pull-down menu code breaks the rules of HTML because the order of its closing tags overlaps. Tap the line that contains the error:",
    lines: { "2": "    <option value=\"1\">Form 1</option>", "3": "    <option value=\"2\">Form 2</select></option>" },
    explanation: "Line 4 closes `</select>` before the second `</option>` is closed, so the closing tags overlap. The inner tag must be closed first: `<option value=\"2\">Tingkatan 2</option></select>`.",
  },
  "f1-4.2.9-q10": {
    prompt: "In Notepad, you have corrected the code `<img src=\"logo.jpg\">`, then clicked the reload (Refresh) button in the web browser, but the old display has STILL not changed! What basic step was forgotten?",
    options: { a: "Saving the file in Notepad (`Ctrl+S`)", b: "Restarting the Windows computer so that the web browser reads the new file", c: "Reinstalling the web browser software", d: "Converting `logo.jpg` to BMP format" },
    explanation: "The web browser reads the file saved in storage; edits not yet saved in Notepad will not be visible until you choose Save (`File > Save` or `Ctrl+S`) before reloading the web browser.",
  },
  "f1-4.2.9-q11": {
    prompt: "Tap the line that puts a tag in the wrong place in the structure of this HTML document (page 138, 'using tags in the wrong place'):",
    lines: { "3": "  <title>Science Club</title>", "5": "<body><p>Welcome.</p></body>" },
    explanation: "A content image (`<img>`) must be placed inside `<body>...</body>`, not inside `<head>...</head>`!",
  },
  "f1-4.2.9-q12": {
    prompt: "How does the comment tag `<!-- ... -->` help a programmer find the part of the HTML code that causes a layout error?",
    options: { a: "Turn the suspected code into a temporary comment, then see whether the error disappears", b: "The `<!-- ... -->` tag automatically corrects misspelt tags inside it when saved", c: "It prints the error line number in red on the page", d: "It converts HTML code into Scratch blocks" },
    explanation: "Temporarily turning part of the code into a comment allows the developer to isolate the cause of an error without deleting the original code (page 138).",
  },
  "f1-4.2.9-q13": {
    prompt: "Rina opens her web page, but the display is not what she wanted. What does this mean?",
    options: { a: "The page can be uploaded", b: "The file is an image file", c: "The web browser cannot read HTML", d: "The program has an error" },
    explanation: "Output that is not what was wanted shows that the program has an error. The code must be checked and fixed.",
  },
  "f1-4.2.9-q14": {
    prompt: "The title on the tab of this bookshop page is not shown correctly. Tap the line with a tag **spelling mistake**:",
    explanation: "Line 3 spells the closing tag as `</titel>`. The correct spelling is `</title>`. A spelling mistake is a syntax error.",
  },
  "f1-4.2.9-q15": {
    prompt: "One tag bracket symbol is missing from the code of this canteen page. Tap the wrong line:",
    explanation: "Line 4 has `<p` without the symbol `>`. Wrong punctuation is a syntax error. The correct code is `<p>Nasi lemak dijual setiap hari.</p>`.",
  },
  "f1-4.2.9-q16": {
    prompt: "The choice Biru (blue) does not appear correctly in this pull-down menu. Tap the wrong line:",
    explanation: "Line 4 spells the tag as `<optoin>`. A web browser cannot carry out a misspelt tag. The correct tag is `<option>`.",
  },
  "f1-4.2.9-q17": {
    prompt: "According to page 138, what is the effect of a **syntax error** in an HTML program?",
    options: { a: "The web browser sends a comment to the administrator", b: "The web browser cannot carry out the code", c: "The Notepad software fixes the code by itself", d: "The code turns into a comment tag" },
    explanation: "A syntax error is a mistake in how the code is written. A web browser cannot carry out code that is written wrongly.",
  },
  "f1-4.2.9-q18": {
    prompt: "All the tags in this code are spelt correctly, but one tag is in the **wrong place**. Tap that line:",
    explanation: "The `<title>` tag must be between `<head>` and `</head>`, not inside `<body>`. A tag in the wrong place is a common kind of error in HTML.",
  },
  "f1-4.2.10-q01": {
    prompt: "Sort the following website elements into the category **Interactive Features** (allowing user response, page 139) or **Static Display Only**.",
    buckets: { inter: "Interactive Features", stat: "Static Content Only" },
    cards: { c1: "Visitor comment form (<textarea> + Hantar (Submit) button)", c2: "Pull-down menu selection box (<select><option>)", c3: "Clickable navigation links and audio/video play controls", c4: "An ordinary history text paragraph (<p>) without links", c5: "An ordinary text heading (<h1>) without a click function" },
    explanation: "Textbook page 139: an interactive website allows users to interact through comment boxes, pull-down menus, navigation links and media.",
  },
  "f1-4.2.10-q02": {
    prompt: "Based on Chapter 4.2.10 (page 139), sort the following descriptions into the concept of **Domain Name** or **Homepage (Laman Utama)**.",
    buckets: { dom: "Domain Name", home: "Homepage (Laman Utama)" },
    cards: { c1: "An easy-to-remember name that identifies one or more IP addresses (for example moe.gov.my)", c2: "Used in a URL to identify a website on the internet", c3: "The main web page of a website", c4: "Has navigation links to other pages within the same website" },
    explanation: "Textbook page 139 explains the role of a domain name (representing an IP address in a URL) and of a homepage (the main page of a website).",
  },
  "f1-4.2.10-q03": {
    prompt: "What is the relationship between a **website (tapak sesawang)** and a **homepage** according to page 139 of the textbook?",
    options: { a: "A website is a collection of WWW files; the homepage is its main page", b: "A homepage is an IP address while a website is web browser software", c: "A website is allowed to contain only 1 HTML file", d: "Homepage means the Notepad software window" },
    explanation: "Textbook page 139: A website is a collection of WWW files that contains one main web page known as the homepage.",
  },
  "f1-4.2.10-q04": {
    prompt: "Why do people type a **domain name** (such as `www.moe.gov.my`) in a URL instead of directly typing the string of numbers of the **Internet Protocol (IP) address**?",
    options: { a: "A domain name is easier to remember than the string of numbers in an IP address", b: "Computers on the internet cannot read IP addresses written in numbers", c: "A domain name works to compress the images on a page", d: "IP addresses work only without an internet connection" },
    explanation: "Domain names are used in URLs to make it easier for users to remember website addresses, compared with memorising the numbers of IP addresses.",
  },
  "f1-4.2.10-q05": {
    prompt: "You are building an interactive website for the PTA (PIBG) Entrepreneurship Day. Sort each feature by the group of HTML tags that implements it.",
    buckets: { nav: "Navigation (<nav> / <a href>)", input: "User Input (<select> / <textarea>)" },
    cards: { c1: "A menu bar linked to the Stalls, Map and Schedule pages", c2: "A clickable poster image that opens the registration page", c3: "A pull-down menu to choose a stall category (Food / Games)", c4: "A comment box for parents to write suggestions" },
    explanation: "The combination of navigation links (`<nav>`, `<a>`) and form controls (`<select>`, `<textarea>`) completes an interactive website.",
  },
  "f1-4.2.10-q06": {
    prompt: "Based on Figure 4.26 (page 140), what is the orderly sequence of steps for building an interactive website?",
    options: { a: "Choose a title → sketch a storyboard → write interactive HTML code → test & fix errors", b: "Publish broken code → sketch the storyboard last → do not test in a web browser", c: "Write only `</html>` without choosing a title", d: "Record a MIDI file before deciding the purpose of the website" },
    explanation: "Thinking Activity 4.11 & Figure 4.26 follow this order: decide the title → sketch a storyboard → build interactive HTML code → test and fix errors.",
  },
  "f1-4.2.10-q07": {
    prompt: "Sort these website-building practices into **Good Web Design** and **Poor Web Design**.",
    buckets: { good: "Good Web Design", bad: "Poor Web Design" },
    cards: { c1: "A clear banner, organised headings (<h1>/<h2>) and a working menu on every page", c2: "JPEG/GIF images of optimum size with alt alternative text", c3: "Broken links and uncompressed 50 MB BMP images on every page", c4: "A comment box without a Hantar (Submit) button" },
    explanation: "Quality web development combines media size optimisation (Chapter 2) with a neat and tested HTML code structure (Chapter 4).",
  },
  "f1-4.2.10-q08": {
    prompt: "In Chapter 4.2.10 (page 139), what does the abbreviation **IP** stand for in the term 'IP address'?",
    explanation: "Textbook page 139 states that IP is the abbreviation for Internet Protocol.",
  },
  "f1-4.2.10-q09": {
    prompt: "A school club saves all 4 HTML files (`index.html`, `ahli.html`, `galeri.html`, `komen.html`) together with all the image files in one dedicated folder, `HTML Saya`. Why is keeping everything in one project folder important?",
    options: { a: "So that `href` links and `src` images that give only a file name keep working", b: "Notepad does not allow `.html` files to be saved on the Desktop or in other folders", c: "HTML tags work only if the project folder name is set to `HTML Saya`", d: "The project folder automatically converts all BMP files to GIF" },
    explanation: "Saving the HTML pages together with the image assets in a project folder keeps relative links such as `href=\"galeri.html\"` and `src=\"logo.jpg\"` valid when they are tested, moved or uploaded.",
  },
  "f1-4.2.10-q10": {
    prompt: "Which combination of HTML features from Chapter 4.2 turns a static club information page into an **interactive** club portal?",
    options: { a: "A `<nav>` navigation menu, a `<select>` pull-down menu and a `<textarea>` comment box", b: "Six consecutive lines of `<h6>` tags with `<p>` paragraphs, without links or forms", c: "Ten lines of hidden comments `<!-- -->` inside an empty `<body>`", d: "Changing only the text inside `<title>`" },
    explanation: "Mind Map 4 (page 142) covers the elements Banner, Frame, Menu, Text & image links, Images, Pull-down menu and Comment box.",
  },
  "f1-4.2.10-q11": {
    prompt: "What is a **domain**?",
    options: { a: "A collection of WWW files that has one main web page in it", b: "Application software used for typing HTML code", c: "A group of computers and devices managed as one unit", d: "A space for visitors to write their opinions" },
    explanation: "A domain is a group of computers and devices in a network with the same rules and procedures. A collection of WWW files is a website.",
  },
  "f1-4.2.10-q12": {
    prompt: "Sort each description under the correct term.",
    buckets: { dm: "Domain", ts: "Website", in: "Interactive web page" },
    cards: { c1: "A group of devices with the same rules and procedures", c2: "Defined by an IP address", c3: "A collection of WWW files", c4: "Its main page is known as the homepage", c5: "Visitors can send comments", c6: "Visitors can hear audio and watch video" },
    explanation: "A domain is about a computer network, a website is a collection of WWW files, and an interactive page lets visitors interact with its content.",
  },
  "f1-4.2.10-q13": {
    prompt: "How many IP addresses can one **domain name** identify?",
    options: { a: "One or more", b: "Only one", c: "Exactly two addresses", d: "None, because a domain name is only decoration" },
    explanation: "A domain name is used to identify one or more IP addresses. The name is also used in the URL.",
  },
  "f1-4.2.10-q14": {
    prompt: "In Aktiviti Berfikir 4.11 (page 141), users report their **experience**, while the report to the web programmer helps to **fix** the code. Sort the information below.",
    buckets: { pg: "User experience report", pw: "Report to the web programmer" },
    cards: { c1: "The content of the page", c2: "Whether the page is user friendly", c3: "Interesting extra features", c4: "Errors that were found", c5: "Improvements to the code" },
    explanation: "Users judge the content, the features and whether the page is user friendly. The web programmer needs the list of errors and suggestions to improve the code.",
  },
  "f1-4.2.10-q15": {
    prompt: "Your class web page has been tested and a website has been registered. What is the next step?",
    options: { a: "Sketch the first storyboard", b: "Delete all the links on the page", c: "Change all the tags to comment tags first", d: "Upload the page to that site" },
    explanation: "The tested page is uploaded to the registered website. Only then can other people visit it.",
  },
  "f1-4.2.10-q16": {
    prompt: "Which of these four pages is the most **interactive**?",
    options: { a: "A history page with ten long paragraphs of text", b: "A recipe page with a video and a comment space", c: "A poster page with one large image and no links", d: "A notice page with titles in six sizes" },
    explanation: "An interactive page lets visitors respond, for example by watching a video and sending a comment. Plain text, images and titles can only be looked at.",
  },
};
