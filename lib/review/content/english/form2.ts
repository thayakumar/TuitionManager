import type { ItemEnglish } from "../../english";

/** Form 2: the teacher's English, keyed by question id. Update it when the Malay changes. */
export const english: Record<string, ItemEnglish> = {
  "f2-1.1-q01": {
    prompt: "Lock 1: Convert the decimal number `300₁₀` to an octal number. (Write the digits only)",
    explanation: "300 ÷ 8 = 37 remainder 4; 37 ÷ 8 = 4 remainder 5; 4 ÷ 8 = 0 remainder 4 → 454₈.",
  },
  "f2-1.1-q02": {
    prompt: "Lock 2: Convert the octal number `127₈` to a decimal number.",
    explanation: "(1 × 64) + (2 × 8) + (7 × 1) = 64 + 16 + 7 = 87₁₀.",
  },
  "f2-1.1-q03": {
    prompt: "Lock 3: Convert the binary number `101111001₂` to an octal number. (Write the digits only, without the subscript)",
    explanation: "`101 111 001` → 5, 7, 1 = 571₈.",
  },
  "f2-1.1-q04": {
    prompt: "Lock 4: Convert the octal number `506₈` to a full 9-bit binary number. (Write the digits only, without the subscript)",
    explanation: "5₈ = 101₂, 0₈ = 000₂, 6₈ = 110₂ → 101000110₂.",
  },
  "f2-1.1-q05": {
    prompt: "Lock 5: Match each expression with its equivalent value. (The ASCII code of the character 'A' is 65₁₀.)",
    pairs: { p1: { left: "100₈ in decimal base" }, p2: { left: "64₁₀ + 1₁₀ in ASCII code", right: "Character 'A' (101₈)" }, p3: { left: "111010₂ in octal base" }, p4: { left: "The octal number after 77₈" } },
    explanation: "100₈ = 64₁₀; 65₁₀ is 'A' = 101₈; 111 010₂ = 72₈; and after 77₈ comes 100₈.",
  },
  "f2-1.1-q06": {
    prompt: "Lock 6: Arrange the following four values from the SMALLEST to the LARGEST.",
    explanation: "Convert everything to decimal first: 11100₂ = 28₁₀, 45₈ = 37₁₀, 50₁₀ = 50₁₀, and 100₈ = 64₁₀.",
  },
  "f2-1.1-q07": {
    prompt: "Lock 7: Select TWO statements that are TRUE about the conversion `3610₈ = 1111010000₂` in Practice 1.1(d).",
    options: { a: "`3610₈` is actually equal to `011 110 001 000₂` = `11110001000₂` (11 digits without the left zero)", b: "The equation `3610₈ = 1111010000₂` is WRONG because the digit `1₈` has been written as `10₂` instead of `001₂`", c: "The equation `3610₈ = 1111010000₂` is completely correct", d: "`3610₈` is not valid in the octal system" },
    explanation: "3₈=011, 6₈=110, 1₈=001, 0₈=000 → `011110001000₂` = `11110001000₂`. Writing `1₈` as `10₂` is a common mistake!",
  },
  "f2-1.1-q08": {
    prompt: "Lock 8: Decode the string of octal ASCII codes `111₈ 114₈ 115₈ 125₈` (hint: `'I' = 73₁₀ = 111₈`).",
    explanation: "111₈ = 73₁₀ ('I'), 114₈ = 76₁₀ ('L'), 115₈ = 77₁₀ ('M'), 125₈ = 85₁₀ ('U') → ILMU.",
  },
  "f2-1.1-q09": {
    prompt: "Lock 9: A drive stores an ASCII text message 12 characters long (including spaces). What is the difference in the number of digits between the binary representation (8 bits per character) and the octal representation (3 digits per character)?",
    options: { a: "60 digits shorter", b: "48 digits shorter", c: "No difference in the number of digits", d: "12 digits shorter" },
    explanation: "Binary: 12 × 8 = 96 digits. Octal: 12 × 3 = 36 digits. Difference = 96 − 36 = 60 digits shorter!",
  },
  "f2-1.1-q10": {
    prompt: "Lock 10: If `x₈ = 10011010₂`, what is the value of `x` in octal base?",
    explanation: "Group 3 bits from the right: `010 011 010` → 2, 3, 2 = 232₈.",
  },
  "f2-1.1-q11": {
    prompt: "Lock 11: Turn on the 6-bit switches to represent the octal number `53₈` in binary form!",
    explanation: "53₈ = (5 × 8) + 3 = 43₁₀, or 5₈ = `101` and 3₈ = `011` → `101011₂`.",
  },
  "f2-1.1-q12": {
    prompt: "Key 12: Choose ALL the TRUE statements about bits and bytes.",
    options: { a: "One byte is a combination of 8 bits", b: "One bit can represent 256 characters", c: "A bit is the smallest unit of data", d: "One byte has only the states “on” and “off”", e: "One byte has 256 combinations" },
    explanation: "A bit is the smallest unit and has only two states. Eight bits make one byte, which has 2⁸ = 256 combinations.",
  },
  "f2-1.1-q13": {
    prompt: "Key 13: Sort each description into the correct type of language.",
    buckets: { mc: "Machine language", pl: "Programming language" },
    cards: { c1: "Also called machine code", c2: "Made up of only the digits 0 and 1", c3: "Understood directly by a computer", c4: "Scratch and Java are examples", c5: "Must be translated before a computer understands it" },
    explanation: "A computer understands only machine language, a sequence of 0s and 1s. Programs in Scratch or Java must first be translated into machine language.",
  },
  "f2-1.1-q14": {
    prompt: "Key 14: Put the steps for converting the character “Y” to octal in order.",
    steps: { s1: "Get the decimal ASCII code of “Y”, which is 89", s2: "Work out 89 ÷ 8 = 11 and note remainder 1", s3: "Work out 11 ÷ 8 = 1 and note remainder 3", s4: "Work out 1 ÷ 8 = 0 and note remainder 1", s5: "Read all the remainders from bottom to top: 131₈" },
    explanation: "The decimal ASCII code is divided by 8 repeatedly until the quotient is 0. The remainders are then read from bottom to top.",
  },
  "f2-1.1-q15": {
    prompt: "Key 15: This working converts `205₁₀` to octal. Tap the FIRST line that is wrong.",
    explanation: "The remainders must be read from bottom to top: 3, 1, 5. The correct answer is 315₈ because 192 + 8 + 5 = 205.",
  },
  "f2-1.1-q16": {
    prompt: "Key 16: Convert `110101₂` to octal, then convert that answer to decimal. Type the decimal number.",
    explanation: "The groups 110 and 101 give 65₈. Then (6 × 8) + (5 × 1) = 53₁₀.",
  },
  "f2-1.1-q17": {
    prompt: "Key 17: The character “F” has the ASCII code `106₈`. Turn on the 8-bit switches to show the binary signal for that character.",
    explanation: "1, 0 and 6 become 001, 000 and 110. After leaving out one leading zero, the 8-bit signal is 01000110.",
  },
  "f2-1.1-q18": {
    prompt: "Key 18: Match each term with its use in number conversion.",
    pairs: { p1: { left: "Subscript 8", right: "Shows that the number is octal" }, p2: { right: "Completes the group of three digits on the far left" }, p3: { left: "Remainder", right: "Read from bottom to top after dividing by 8" }, p4: { left: "Place value", right: "Multiplied by a digit to get the digit value" } },
    explanation: "Each term has its own role: the subscript shows the number system, remainders build the octal answer, and place values are used to get the decimal number.",
  },
  "f2-1.1.1-q01": {
    prompt: "Sort each of the following characteristics into the correct number system according to Table 1.3 in the textbook.",
    buckets: { oct: "Octal Number System", dec: "Decimal Number System" },
    cards: { c1: "Known as the Base 8 System or the octal number system", c2: "Has eight digit choices, from 0 to 7", c3: "The place values are 1, 8, 64, 512 and so on", c4: "Known as the Base 10 System or the decimal number system", c5: "Has ten digit choices, from 0 to 9", c6: "Marked with the subscript 10 at the end of the number, such as 1025₁₀" },
    explanation: "The octal system (Base 8) uses the digits 0–7 with place values that are powers of 8 (8⁰, 8¹, 8², 8³…), while the decimal system (Base 10) uses the digits 0–9 with place values that are powers of 10.",
  },
  "f2-1.1.1-q02": {
    prompt: "Decide whether each of the following number representations is VALID or NOT VALID as an octal number (Base 8).",
    buckets: { valid: "Valid in Base 8", invalid: "Not Valid in Base 8" },
    explanation: "Any number that contains the digit 8 or 9 is not valid in the Base 8 System because the octal digit choices run only from 0 to 7.",
  },
  "f2-1.1.1-q03": {
    prompt: "Classify the following place values by the matching number system.",
    buckets: { oct: "Octal Place Value (8ⁿ)", dec: "Decimal Place Value (10ⁿ)" },
    explanation: "Octal place values increase in powers of 8 (1, 8, 64, 512, 4096), while decimal place values increase in powers of 10 (1, 10, 100, 1000).",
  },
  "f2-1.1.1-q04": {
    prompt: "For the octal number `3075₈`, place each statement about digit values into the CORRECT or INCORRECT basket.",
    buckets: { true: "Correct Statement", false: "Incorrect Statement" },
    cards: { c1: "The value of digit 5 is 5 × 8⁰ = 5", c2: "The value of digit 7 is 7 × 8¹ = 56", c3: "The value of digit 3 is 3 × 8³ = 1536", c4: "The value of digit 7 is 7 × 10 = 70", c5: "The value of digit 3 is 3 × 1000 = 3000" },
    explanation: "In `3075₈`, the place values from right to left are 8⁰ (1), 8¹ (8), 8² (64) and 8³ (512). So the value of digit 3 is 3 × 512 = 1536, not 3000.",
  },
  "f2-1.1.1-q05": {
    prompt: "Sort the following uses and properties into the correct number system.",
    buckets: { oct: "Octal System", dec: "Decimal System" },
    cards: { c1: "Shortens the representation of long binary numbers in computing", c2: "After the digit 7, the next number is 10₈", c3: "After the number 17₈, the next number is 20₈", c4: "Widely used in banking and everyday money calculations", c5: "After the digit 7, the next two numbers are 8₁₀ and 9₁₀" },
    explanation: "When counting in the octal system, 7₈ is followed directly by 10₈, and 17₈ is followed directly by 20₈, because there is no digit 8 or 9.",
  },
  "f2-1.1.1-q06": {
    prompt: "When we count upwards in the octal number system, which number comes immediately after `7₈`?",
    explanation: "The octal system has only the digits 0 to 7. After 7₈, the ones place returns to 0 and the eights place increases by 1, giving 10₈.",
  },
  "f2-1.1.1-q07": {
    prompt: "What are the next three octal numbers after `16₈`?",
    explanation: "After 16₈ comes 17₈. Since 7 is the largest digit in Base 8, the number after 17₈ is 20₈, followed by 21₈.",
  },
  "f2-1.1.1-q08": {
    prompt: "What is the fifth place value from the right (that is, `8⁴`) in the octal number system?",
    explanation: "The first five place values of octal numbers from the right are 8⁰ = 1, 8¹ = 8, 8² = 64, 8³ = 512 and 8⁴ = 4096 (Table 1.4 in the textbook).",
  },
  "f2-1.1.1-q09": {
    prompt: "What is the value of the digit `2` in the octal number `2001₈`?",
    explanation: "The digit 2 is at the place value 8³ = 512. So its digit value is 2 × 512 = 1024 (Table 1.2 in the textbook).",
  },
  "f2-1.1.1-q10": {
    prompt: "Why was the octal number system introduced in computing even though computers process data in the binary system?",
    options: { a: "To shorten 32-bit or 64-bit binary number strings that are hard to read", b: "Because the electronic circuits of a computer have eight different voltage levels", c: "To replace the use of the decimal system in everyday banking", d: "Because octal numbers do not need ASCII encoding" },
    explanation: "32-bit or 64-bit binary data is very long and hard for humans to read; the octal system shortens every 3 bits to 1 octal digit.",
  },
  "f2-1.1.1-q11": {
    prompt: "The octal number system is used in computing because of one advantage. What is it?",
    options: { a: "Computers understand it directly without any conversion", b: "It is easy to change to binary and back", c: "It has more digits than decimal", d: "It can be written without any place values" },
    explanation: "Octal and binary convert to each other easily. So long binary numbers can be written in a shorter and neater form.",
  },
  "f2-1.1.1-q12": {
    prompt: "Look at the subscript at the end of each number. Sort the numbers by number system.",
    buckets: { oct: "Octal number", dec: "Decimal number" },
    explanation: "Subscript 8 marks an octal number and subscript 10 marks a decimal number. Without a subscript, `57` could be read as two different values.",
  },
  "f2-1.1.1-q13": {
    prompt: "Farid wants to show that `345` is an octal number. Which way of writing it is correct?",
    explanation: "An octal number is marked with subscript 8 at its end: 345₈. A raised mark such as 345⁸ means a power instead.",
  },
  "f2-1.1.1-q14": {
    prompt: "What is the value of the digit `6` in each number? Sort by its value.",
    buckets: { v6: "The digit value is 6", v48: "The digit value is 48", v384: "The digit value is 384" },
    explanation: "A digit's value depends on its position. In an octal number, 6 × 1 = 6, 6 × 8 = 48 and 6 × 64 = 384.",
  },
  "f2-1.1.1-q15": {
    prompt: "What does a 32-bit operating system mean?",
    options: { a: "The computer handles 32 bits of data at the same time", b: "The computer opens 32 programs at the same time", c: "The computer counts only in Base 32", d: "The computer has 32 keyboards" },
    explanation: "A 32-bit operating system lets the computer handle 32 bits of data at one time. Data of 32 bits is long in binary, so octal helps to shorten it.",
  },
  "f2-1.1.1-q16": {
    prompt: "The Yuki people count using the spaces between the fingers of both hands. Why does this give octal counting?",
    options: { a: "Each hand has eight fingers", b: "They count all ten fingers", c: "There are eight spaces between the fingers", d: "They write only the digits 1 to 8" },
    explanation: "Each hand has four spaces between the fingers, so two hands have eight. Counting with eight spaces gives a Base 8 system.",
  },
  "f2-1.1.1-q17": {
    prompt: "Match each octal number with the octal number that comes after it.",
    explanation: "The largest octal digit is 7. After 7, the digit goes back to 0 and 1 is carried to the place on the left.",
  },
  "f2-1.1.2-i-q01": {
    prompt: "Convert the decimal number `58₁₀` to an octal number using the method of dividing by 8 and using the remainders. (Write the digits only, without the subscript)",
    explanation: "58 ÷ 8 = 7 remainder 2; 7 ÷ 8 = 0 remainder 7. Reading the remainders from bottom to top gives 72₈.",
  },
  "f2-1.1.2-i-q02": {
    prompt: "Convert the decimal number `83₁₀` to an octal number. (Write the digits only)",
    explanation: "83 ÷ 8 = 10 remainder 3; 10 ÷ 8 = 1 remainder 2; 1 ÷ 8 = 0 remainder 1. The remainders read from bottom to top are 123₈.",
  },
  "f2-1.1.2-i-q03": {
    prompt: "Convert the decimal number `128₁₀` to an octal number. (Write the digits only)",
    explanation: "128 ÷ 8 = 16 remainder 0; 16 ÷ 8 = 2 remainder 0; 2 ÷ 8 = 0 remainder 2. The remainders from bottom to top are 200₈ (check: 2 × 64 = 128).",
  },
  "f2-1.1.2-i-q04": {
    prompt: "Convert the decimal number `250₁₀` to an octal number. (Write the digits only)",
    explanation: "250 ÷ 8 = 31 remainder 2; 31 ÷ 8 = 3 remainder 7; 3 ÷ 8 = 0 remainder 3. Read from bottom to top = 372₈.",
  },
  "f2-1.1.2-i-q05": {
    prompt: "Convert the decimal number `379₁₀` to an octal number (Activity 1.3 in the textbook). (Write the digits only)",
    explanation: "379 ÷ 8 = 47 remainder 3; 47 ÷ 8 = 5 remainder 7; 5 ÷ 8 = 0 remainder 5. Read from bottom to top = 573₈.",
  },
  "f2-1.1.2-i-q06": {
    prompt: "Convert the decimal number `543₁₀` to an octal number (Practice 1.1 in the textbook). (Write the digits only)",
    explanation: "543 ÷ 8 = 67 remainder 7; 67 ÷ 8 = 8 remainder 3; 8 ÷ 8 = 1 remainder 0; 1 ÷ 8 = 0 remainder 1. The remainders from bottom to top are 1037₈.",
  },
  "f2-1.1.2-i-q07": {
    prompt: "Convert the decimal number `614₁₀` to an octal number. (Write the digits only)",
    explanation: "614 ÷ 8 = 76 remainder 6; 76 ÷ 8 = 9 remainder 4; 9 ÷ 8 = 1 remainder 1; 1 ÷ 8 = 0 remainder 1. The remainders from bottom to top = 1146₈.",
  },
  "f2-1.1.2-i-q08": {
    prompt: "Convert the decimal number `1008₁₀` to an octal number (Activity 1.3 in the textbook). (Write the digits only)",
    explanation: "1008 ÷ 8 = 126 remainder 0; 126 ÷ 8 = 15 remainder 6; 15 ÷ 8 = 1 remainder 7; 1 ÷ 8 = 0 remainder 1. The remainders from bottom to top = 1760₈.",
  },
  "f2-1.1.2-i-q09": {
    prompt: "In the method of dividing by 8 and using the remainders, when does the repeated division stop?",
    options: { a: "When the quotient becomes 0", b: "As soon as the first remainder of 0 is obtained", c: "After exactly three divisions only", d: "When the remainder becomes greater than 8" },
    explanation: "Division by 8 continues until the quotient becomes 0 (it cannot be divided further), then all the remainders are read from bottom to top.",
  },
  "f2-1.1.2-i-q10": {
    prompt: "Hakim converts `2266₁₀` to an octal number as in Example 1.1 (baki = remainder):\n`2266 ÷ 8 = 283 baki 2`\n`283 ÷ 8 = 35 baki 3`\n`35 ÷ 8 = 4 baki 3`\n`4 ÷ 8 = 0 baki 4`\nHe writes the final answer as `2334₈`. What is Hakim's mistake?",
    options: { a: "He read the remainders from top to bottom; the answer is `4332₈`", b: "He should have divided by 10 instead of 8 at every step", c: "He should have stopped at the line `35 ÷ 8 = 4 baki 3`", d: "There is no mistake; `2334₈` is the correct answer" },
    explanation: "The remainders must be read from bottom to top. The first remainder (2) is the rightmost place value 8⁰, while the last remainder (4) is the leftmost place value 8³. So the correct answer is 4332₈.",
  },
  "f2-1.1.2-i-q11": {
    prompt: "Of the following remainder values, which is NOT POSSIBLE when a positive whole number is divided by 8?",
    explanation: "When dividing by 8, the remainder is always in the range 0 to 7 only. If the remainder appears to be 8 or more, the quotient is not yet complete.",
  },
  "f2-1.1.2-i-q12": {
    prompt: "What is the octal representation of `95₁₀`?",
    explanation: "95 ÷ 8 = 11 remainder 7; 11 ÷ 8 = 1 remainder 3; 1 ÷ 8 = 0 remainder 1. Read from bottom to top, this gives 137₈.",
  },
  "f2-1.1.2-i-q13": {
    prompt: "Which number system do all computers and electronic devices use to store data?",
    options: { a: "Octal", b: "Decimal", c: "Hexadecimal", d: "Binary" },
    explanation: "Computers store data in binary. Octal is only used to show long binary numbers more briefly.",
  },
  "f2-1.1.2-i-q14": {
    prompt: "The decimal number `6` is written straight away as `6₈` with no division step. Why?",
    options: { a: "6 is a small even number", b: "6 is not larger than 7", c: "6 does not exist in Base 8", d: "6 must be divided by 10 first" },
    explanation: "Division by 8 starts when the number is larger than 7. The digits 0 to 7 are already octal digits.",
  },
  "f2-1.1.2-i-q15": {
    prompt: "Aina gets `144₈` for `100₁₀`. Which calculation correctly checks her answer?",
    explanation: "To check, multiply each octal digit by its place value and add: 64 + 32 + 4 = 100. This matches the original number, so Aina is right.",
  },
  "f2-1.1.2-i-q16": {
    prompt: "Hafiz converts `90₁₀` and gets `123₈`. He checks: (1 × 64) + (2 × 8) + (3 × 1) = 83. What is the correct conclusion?",
    options: { a: "The answer is wrong because 83 is not 90", b: "The answer is right because 83 < 90", c: "The check is wrong because 64 is not a place value", d: "The check is wrong because digits must be divided" },
    explanation: "The result of the check must equal the original number. The correct answer is 132₈ because 64 + 24 + 2 = 90.",
  },
  "f2-1.1.2-i-q17": {
    prompt: "Convert the decimal number `77₁₀` to octal. (Write the digits only)",
    explanation: "77 ÷ 8 = 9 remainder 5; 9 ÷ 8 = 1 remainder 1; 1 ÷ 8 = 0 remainder 1. Read from bottom to top, the remainders give 115₈.",
  },
  "f2-1.1.2-i-q18": {
    prompt: "A book has `200₁₀` pages. Write that number in octal. (Write the digits only)",
    explanation: "200 ÷ 8 = 25 remainder 0; 25 ÷ 8 = 3 remainder 1; 3 ÷ 8 = 0 remainder 3. The first remainder 0 is still written, so the answer is 310₈.",
  },
  "f2-1.1.2-i-q19": {
    prompt: "The school hall has `350₁₀` chairs. Convert `350₁₀` to octal. (Write the digits only)",
    explanation: "350 ÷ 8 = 43 remainder 6; 43 ÷ 8 = 5 remainder 3; 5 ÷ 8 = 0 remainder 5. From bottom to top: 536₈.",
  },
  "f2-1.1.2-i-q20": {
    prompt: "Complete the working for `147₁₀`:\n`147 ÷ 8 = 18 remainder X`\n`18 ÷ 8 = 2 remainder Y`\n`2 ÷ 8 = 0 remainder 2`\nWhat are X and Y?",
    explanation: "18 × 8 = 144, so X is 147 − 144 = 3. 2 × 8 = 16, so Y is 18 − 16 = 2. The full answer is 223₈.",
  },
  "f2-1.1.2-i-q21": {
    prompt: "A student converts 100₁₀ to octal. Tap the wrong step.",
    lines: { "0": "100 ÷ 8 = 12, remainder 4", "1": "12 ÷ 8 = 1, remainder 3", "2": "1 ÷ 8 = 0, remainder 1", "3": "The remainders are read from bottom to top" },
    explanation: "1 × 8 = 8 and 12 − 8 = 4, so the remainder is 4. The correct answer is 144₈.",
  },
  "f2-1.1.2-ii-q01": {
    prompt: "Convert the octal number `74₈` to a decimal number. (Write the number value only)",
    explanation: "(7 × 8¹) + (4 × 8⁰) = 56 + 4 = 60₁₀.",
  },
  "f2-1.1.2-ii-q02": {
    prompt: "Convert the octal number `314₈` to a decimal number (Practice 1.1 in the textbook).",
    explanation: "(3 × 64) + (1 × 8) + (4 × 1) = 192 + 8 + 4 = 204₁₀.",
  },
  "f2-1.1.2-ii-q03": {
    prompt: "Convert the octal number `701₈` to a decimal number (Practice 1.1 in the textbook).",
    explanation: "(7 × 64) + (0 × 8) + (1 × 1) = 448 + 0 + 1 = 449₁₀.",
  },
  "f2-1.1.2-ii-q04": {
    prompt: "Convert the octal number `1206₈` to a decimal number (Practice 1.1 in the textbook).",
    explanation: "(1 × 512) + (2 × 64) + (0 × 8) + (6 × 1) = 512 + 128 + 0 + 6 = 646₁₀.",
  },
  "f2-1.1.2-ii-q05": {
    prompt: "Convert the octal number `2046₈` to a decimal number (Practice 1.1 in the textbook).",
    explanation: "(2 × 512) + (0 × 64) + (4 × 8) + (6 × 1) = 1024 + 0 + 32 + 6 = 1062₁₀.",
  },
  "f2-1.1.2-ii-q06": {
    prompt: "Convert the octal number `326₈` to a decimal number.",
    explanation: "(3 × 64) + (2 × 8) + (6 × 1) = 192 + 16 + 6 = 214₁₀.",
  },
  "f2-1.1.2-ii-q07": {
    prompt: "Convert the octal number `105₈` to a decimal number.",
    explanation: "(1 × 64) + (0 × 8) + (5 × 1) = 64 + 0 + 5 = 69₁₀.",
  },
  "f2-1.1.2-ii-q08": {
    prompt: "Convert the octal number `1000₈` to a decimal number.",
    explanation: "The digit 1 is in the fourth position from the right, which is the place value 8³ = 512. So 1000₈ = 512₁₀.",
  },
  "f2-1.1.2-ii-q09": {
    prompt: "Which expression shows the correct calculation step for converting `457₈` to a decimal number?",
    explanation: "For the 3-digit octal number `457₈`, the place values from left to right are 8² (64), 8¹ (8) and 8⁰ (1).",
  },
  "f2-1.1.2-ii-q10": {
    prompt: "Of the following numbers, which has the LARGEST decimal value?",
    explanation: "102₈ = 64 + 2 = 66₁₀; 77₈ = 56 + 7 = 63₁₀; 64₁₀ = 64; 100₈ = 64₁₀. So 102₈ (66₁₀) is the largest.",
  },
  "f2-1.1.2-ii-q11": {
    prompt: "What is the decimal value of `504₈`?",
    explanation: "(5 × 64) + (0 × 8) + (4 × 1) = 320 + 0 + 4 = 324₁₀.",
  },
  "f2-1.1.2-ii-q12": {
    prompt: "Siti calculates `230₈` as `(2 × 64) + (3 × 8) = 152₁₀`. Is Siti's calculation correct?",
    options: { a: "Correct, because 0 × 8⁰ gives 0, so the total stays 128 + 24 = 152₁₀", b: "Wrong, because the zero digit at the end must be multiplied by 1 to give 1", c: "Wrong, because the place value of the digit 2 is 512", d: "Wrong, because 230₈ is equal to 23₁₀" },
    explanation: "8⁰ = 1, but the digit at that place value is 0, so 0 × 1 = 0. The total (2 × 64) + (3 × 8) + 0 = 152₁₀ is correct.",
  },
  "f2-1.1.2-ii-q13": {
    prompt: "Convert the octal number `63₈` to decimal.",
    explanation: "(6 × 8) + (3 × 1) = 48 + 3 = 51₁₀.",
  },
  "f2-1.1.2-ii-q14": {
    prompt: "A game shows the score `217₈`. What is the score in decimal?",
    explanation: "(2 × 64) + (1 × 8) + (7 × 1) = 128 + 8 + 7 = 143₁₀.",
  },
  "f2-1.1.2-ii-q15": {
    prompt: "Convert the octal number `3001₈` to decimal. Be careful with the zeros.",
    explanation: "The digit 3 is in the 512 place. (3 × 512) + 0 + 0 + (1 × 1) = 1536 + 1 = 1537₁₀.",
  },
  "f2-1.1.2-ii-q16": {
    prompt: "A place value table has the columns 64, 8 and 1. In which column is the digit `2` of `52₈` written?",
    options: { a: "Column 8", b: "Column 64", c: "Column 1", d: "Columns 64 and 8" },
    explanation: "The table is filled starting from the rightmost digit. The rightmost digit of 52₈ is 2, so it goes in column 1.",
  },
  "f2-1.1.2-ii-q17": {
    prompt: "Lim works out `26₈` as (2 × 10) + (6 × 1) = 26₁₀. What is Lim's mistake?",
    options: { a: "He forgot to read the remainders from bottom to top", b: "He used Base 10 place values", c: "The digit 6 is not valid in Base 8", d: "The digit 2 should be multiplied by 64" },
    explanation: "In Base 8, the digit 2 is in the 8 place. The correct answer is (2 × 8) + (6 × 1) = 22₁₀.",
  },
  "f2-1.1.2-ii-q18": {
    prompt: "One digit is missing: `3□₈` equals `29₁₀`. What is the digit in the box?",
    explanation: "The digit 3 is worth 3 × 8 = 24. What is still needed is 29 − 24 = 5, so the number is 35₈.",
  },
  "f2-1.1.2-ii-q19": {
    prompt: "Each octal digit has been multiplied by its place value. What is the last step to get the decimal number?",
    options: { a: "Join the products side by side", b: "Divide everything by 8", c: "Add all the products", d: "Read the products from bottom to top" },
    explanation: "The decimal number is the sum of all the products. For example, for 326₈: 192 + 16 + 6 = 214₁₀.",
  },
  "f2-1.1.2-ii-q20": {
    prompt: "The number on a locker is `1010₈`. What is its value in decimal?",
    explanation: "Subscript 8 shows that this is not a binary number. (1 × 512) + (1 × 8) = 520₁₀.",
  },
  "f2-1.1.2-ii-q21": {
    prompt: "A student converts 235₈ to decimal. Tap the wrong step.",
    lines: { "3": "Add up the three values" },
    explanation: "Octal place values from the right are 1, 8 and 64. So 2 × 64 = 128, and 128 + 24 + 5 = 157.",
  },
  "f2-1.1.2-iii-q01": {
    prompt: "Convert the octal number `132₈` to a binary number (without leading zeros at the far left, write the digits 0 and 1 only).",
    explanation: "1₈ = 001₂, 3₈ = 011₂, 2₈ = 010₂. Joined together, they become 001011010₂ or 1011010₂.",
  },
  "f2-1.1.2-iii-q02": {
    prompt: "Convert the octal number `356₈` to a binary number (Practice 1.1 in the textbook). Write the digits 0 and 1 only.",
    explanation: "3₈ = 011₂, 5₈ = 101₂, 6₈ = 110₂ → 011 101 110₂ = 11101110₂.",
  },
  "f2-1.1.2-iii-q03": {
    prompt: "Convert the octal number `705₈` to a full 9-bit binary number. (Write the digits only, without the subscript)",
    explanation: "7₈ = 111₂, 0₈ = 000₂ (all three zeros must be kept!), 5₈ = 101₂ → 111000101₂.",
  },
  "f2-1.1.2-iii-q04": {
    prompt: "Convert the octal number `4702₈` to a binary number (Practice 1.1 in the textbook). (Write the digits only, without the subscript)",
    explanation: "4₈ = 100₂, 7₈ = 111₂, 0₈ = 000₂, 2₈ = 010₂ → 100111000010₂.",
  },
  "f2-1.1.2-iii-q05": {
    prompt: "What is the equivalent 3-bit binary representation of the octal digit `6₈`? (Write the digits only, without the subscript)",
    explanation: "6 = 4 + 2 + 0 → 110₂.",
  },
  "f2-1.1.2-iii-q06": {
    prompt: "Convert the octal number `247₈` to a binary number. (Write the digits only, without the subscript)",
    explanation: "2₈ = 010₂, 4₈ = 100₂, 7₈ = 111₂ → 010100111₂ or 10100111₂.",
  },
  "f2-1.1.2-iii-q07": {
    prompt: "Arrange the steps for converting the octal number `524₈` to a binary number in the correct order.",
    steps: { s1: "Separate each digit in the octal number: 5, 2 and 4", s2: "Convert each octal digit to a group of 3 binary bits: 101, 010 and 100", s3: "Join all the groups of 3 bits in their original order to get 101010100₂" },
    explanation: "Each octal digit corresponds exactly to one group of three binary digits (place values 4, 2, 1).",
  },
  "f2-1.1.2-iii-q08": {
    prompt: "Arrange the following 3-bit binary representations from the SMALLEST to the LARGEST octal value.",
    explanation: "001₂ = 1₈, 011₂ = 3₈, 101₂ = 5₈ and 111₂ = 7₈.",
  },
  "f2-1.1.2-iii-q09": {
    prompt: "Amir converts `172₈` to `1101010₂` as in the checking question in Practice 1.1(b). Why is Amir's answer WRONG?",
    options: { a: "The digit 7₈ should be `111₂`, but Amir wrote it as `101₂` (value 5)", b: "Because every octal digit must be represented by 4 binary bits", c: "The digit 2₈ should be converted to `100₂`, not `010₂`", d: "Amir's answer is correct because `172₈` and `1101010₂` have the same value" },
    explanation: "1₈ → 001₂, 7₈ → 111₂, 2₈ → 010₂. When combined: 001 111 010₂ = 1111010₂ (7 digits). Amir's answer, however, is 1101010₂ = 1 101 010 = 152₈, so the digit 7 was converted to 101₂ (value 5).",
  },
  "f2-1.1.2-iii-q10": {
    prompt: "Why must each single digit in the octal system be converted to exactly THREE binary bits (including zeros at the front of the middle/right groups)?",
    options: { a: "Because 8 = 2³, so each digit 0 to 7 needs three bits (4, 2, 1)", b: "Because one byte consists of 3 bits, not 8 bits", c: "Because computers cannot read groups of 4 bits", d: "Zeros in the middle can be removed without changing the value of the number" },
    explanation: "Since 2³ = 8, each octal digit (0–7) represents three bit positions. Removing leading zeros in the middle/right groups will shift the place values of all the bits to their left!",
  },
  "f2-1.1.2-iii-q11": {
    prompt: "Of the following conversions, which is CORRECT?",
    explanation: "6₈ = 110₂, 0₈ = 000₂, 3₈ = 011₂ → 110000011₂.",
  },
  "f2-1.1.2-iii-q12": {
    prompt: "The digit 1 is written as `001` so that it has three binary digits. What is the term for the zeros added in front?",
    options: { b: "Place value", c: "Subscript", d: "Product" },
    explanation: "A leading zero is a zero added at the front of a binary number for calculation or conversion. The value of the number does not change.",
  },
  "f2-1.1.2-iii-q13": {
    prompt: "Converting `25₈` gives `010` and `101`. Why can the final answer be written as `10101₂`?",
    options: { a: "All zeros can be removed from the number", b: "A leading zero is not important when reading", c: "A binary number must have five digits", d: "The digit 2 needs only two binary digits" },
    explanation: "The zero at the very front does not change the value, so 010101₂ is read as 10101₂. Zeros in other places must be kept.",
  },
  "f2-1.1.2-iii-q14": {
    prompt: "A lift shows the floor number `17₈`. How is that floor number written in binary?",
    explanation: "1 becomes 001 and 7 becomes 111. Joined together, 001111₂ is read as 1111₂.",
  },
  "f2-1.1.2-iii-q15": {
    prompt: "Priya writes `540₈` as `101100` because she ignores the digit 0 at the end. Type the correct binary number.",
    explanation: "5 becomes 101, 4 becomes 100 and 0 becomes 000. The digit 0 is still written as three zeros, so the answer is 101100000₂.",
  },
  "f2-1.1.2-iii-q16": {
    prompt: "The serial number of a device is `2031₈`. Write it in binary. (Write only the digits 0 and 1)",
    explanation: "2, 0, 3 and 1 become 010, 000, 011 and 001. Joined together, the answer is 10000011001₂.",
  },
  "f2-1.1.2-iii-q17": {
    prompt: "Put the steps for converting `36₈` to binary in order.",
    steps: { s1: "Separate the number into the digits 3 and 6", s2: "Convert the digits to 011 and 110", s3: "Join the two groups to make 011110", s4: "Leave out the leading zero and write 11110₂" },
    explanation: "The digits are separated first, converted one by one, then joined. The leading zero is left out only in the final answer.",
  },
  "f2-1.1.2-iii-q18": {
    prompt: "Which octal number has the most digit `1`s when it is converted to binary?",
    explanation: "33₈ becomes 011 011, which has four 1s. 70₈ and 61₈ have three 1s, and 24₈ has two.",
  },
  "f2-1.1.2-iv-q01": {
    prompt: "Convert the binary number `1111001011₂` to an octal number (Example 1.4 in the textbook). Write the digits only.",
    explanation: "Group 3 bits from the right: `001 111 001 011` → 1, 7, 1, 3 = 1713₈.",
  },
  "f2-1.1.2-iv-q02": {
    prompt: "Convert the binary number `01000011₂` to an octal number (Activity 1.6a in the textbook). (Write the digits only, without the subscript)",
    explanation: "Group 3 bits from the right: `001 000 011` → 1, 0, 3 = 103₈.",
  },
  "f2-1.1.2-iv-q03": {
    prompt: "Convert the binary number `110111000₂` to an octal number (Activity 1.6b in the textbook). (Write the digits only, without the subscript)",
    explanation: "Group 3 bits from the right: `110 111 000` → 6, 7, 0 = 670₈.",
  },
  "f2-1.1.2-iv-q04": {
    prompt: "Convert the binary number `1011101010₂` to an octal number (Activity 1.6c in the textbook). (Write the digits only, without the subscript)",
    explanation: "Group 3 bits from the right: `001 011 101 010` → 1, 3, 5, 2 = 1352₈.",
  },
  "f2-1.1.2-iv-q05": {
    prompt: "Convert the binary number `111000001100₂` to an octal number (Activity 1.6d in the textbook). (Write the digits only, without the subscript)",
    explanation: "Group 3 bits from the right: `111 000 001 100` → 7, 0, 1, 4 = 7014₈.",
  },
  "f2-1.1.2-iv-q06": {
    prompt: "Convert the binary number `101110₂` to an octal number. (Write the digits only, without the subscript)",
    explanation: "`101` = 4 + 0 + 1 = 5; `110` = 4 + 2 + 0 = 6 → 56₈.",
  },
  "f2-1.1.2-iv-q07": {
    prompt: "Convert the binary number `1101011₂` to an octal number. (Write the digits only, without the subscript)",
    explanation: "Add two zeros on the left: `001 101 011` → 1, 5, 3 = 153₈.",
  },
  "f2-1.1.2-iv-q08": {
    prompt: "How many leading zeros need to be added at the far left of the binary number `1011011₂` (7 digits) so that every group contains a full 3 bits?",
    explanation: "7 digits divided into groups of 3 bits from the right give 1 + 3 + 3 bits. So 2 zeros need to be added at the far left, giving `001 011 011`.",
  },
  "f2-1.1.2-iv-q09": {
    prompt: "When converting a binary number to an octal number using the calculation method, what is the sequence of place values multiplied in each group of three digits?",
    options: { a: "2², 2¹, 2⁰ (that is 4, 2, 1)", b: "2³, 2², 2¹, 2⁰ (that is 8, 4, 2, 1)", c: "8², 8¹, 8⁰ (that is 64, 8, 1)", d: "10², 10¹, 10⁰ (that is 100, 10, 1)" },
    explanation: "In each group of three binary bits, each bit is multiplied by the binary place value [2², 2¹, 2⁰], that is [4, 2, 1], and the results are added.",
  },
  "f2-1.1.2-iv-q10": {
    prompt: "Danial wants to convert `11011₂` to an octal number. He divides it from the left into `110` and `110` (adding a zero at the right end) and gets `66₈`. Why is Danial's method wrong?",
    options: { a: "Groups must start from the right; zeros are added on the left (`33₈`)", b: "He should have divided it into groups of 4 bits (`0001 1011`)", c: "`110₂` is equal to 7, not 6, so the answer is `77₈`", d: "The answer `66₈` is correct because a zero can be added at either end" },
    explanation: "Adding a zero on the right doubles the value of a binary number! Grouping must start from the right, and zeros are added on the left: `011 011₂` = `33₈` (27₁₀).",
  },
  "f2-1.1.2-iv-q11": {
    prompt: "What is the result of converting `10011101₂` to an octal number?",
    explanation: "From the right: `010 011 101` → 2, 3, 5 = 235₈.",
  },
  "f2-1.1.2-iv-q12": {
    prompt: "What is the main advantage of the three-digit grouping method compared with converting a binary number to decimal first before converting to octal?",
    options: { a: "It is faster and avoids mistakes in large decimal calculations", b: "It can produce the digits 8 and 9 accurately without any division", c: "It does not need any knowledge of the binary place values 4, 2 and 1", d: "It applies only to binary numbers of fewer than 8 bits" },
    explanation: "Each group of 3 bits is converted independently to one octal digit (0–7), making it much faster and free from long division errors, especially for long strings of bits.",
  },
  "f2-1.1.2-iv-q13": {
    prompt: "What are the two methods for converting binary to octal?",
    options: { a: "Grouping four digits, and dividing by 8", b: "Grouping three digits, and calculation", c: "Dividing by 8, and multiplying by 10", d: "Dividing by 2, and looking up ASCII codes" },
    explanation: "In both methods the binary digits are split into groups of three. The first method converts each group directly; the second multiplies and adds.",
  },
  "f2-1.1.2-iv-q14": {
    prompt: "Hana splits a binary number into groups of three digits. She multiplies the digits in each group by 4, 2 and 1, then adds. Which method is Hana using?",
    options: { a: "The divide by 8 method", b: "The checking method", c: "The method of looking up Appendix A", d: "The calculation method" },
    explanation: "The calculation method multiplies each digit by the place values 2², 2¹ and 2⁰, then adds the products in each group.",
  },
  "f2-1.1.2-iv-q15": {
    prompt: "How much memory is used to store the binary number `101101`?",
    explanation: "Each binary digit uses 1 bit. The number 101101 has six digits, so 6 bits are used.",
  },
  "f2-1.1.2-iv-q16": {
    prompt: "Six lights in a row show the pattern `100011₂` (1 = on, 0 = off). What is the octal number for that pattern?",
    explanation: "The groups of three are 100 and 011. 100 equals 4 and 011 equals 3, so the answer is 43₈.",
  },
  "f2-1.1.2-iv-q17": {
    prompt: "Nadia wants to make groups of three digits, but `11001₂` has only five digits. Type the correct octal answer.",
    explanation: "Start from the right and add one zero on the left: 011 001. The answer is 31₈.",
  },
  "f2-1.1.2-iv-q18": {
    prompt: "A digit 1 followed by six zeros makes `1000000₂`. What is its octal form?",
    explanation: "Seven digits need two more zeros on the left: 001 000 000. Each group 000 still becomes the digit 0, so the answer is 100₈.",
  },
  "f2-1.1.2-iv-q19": {
    prompt: "In the calculation method, what is the sum for the three-digit group `110`?",
    explanation: "(1 × 4) + (1 × 2) + (0 × 1) = 6. The place values are 4, 2, 1 from left to right in each group.",
  },
  "f2-1.1.2-iv-q20": {
    prompt: "Which binary number becomes an octal number with exactly THREE digits?",
    explanation: "Seven digits make three groups: 001 010 101, which is 125₈. Five and six digits make two groups, and ten digits make four.",
  },
  "f2-1.1.2-iv-q21": {
    prompt: "A student converts 1011110₂ to octal. Tap the wrong step.",
    lines: { "0": "Group three bits from the right and add zeros on the left: 001, 011, 110" },
    explanation: "011₂ = 0 + 2 + 1 = 3, not 6. The correct answer is 136₈.",
  },
  "f2-1.1.3-q01": {
    prompt: "Given that the ASCII code for the character `'A'` is `65₁₀`. Convert the ASCII code of `'A'` to an octal number. (Write the digits only)",
    explanation: "65 ÷ 8 = 8 remainder 1; 8 ÷ 8 = 1 remainder 0; 1 ÷ 8 = 0 remainder 1. Read from bottom to top = 101₈.",
  },
  "f2-1.1.3-q02": {
    prompt: "Given that the ASCII code for the character `'B'` is `66₁₀` (Example 1.6 in the textbook). What is its octal representation? (Write the digits only, without the subscript)",
    explanation: "66 ÷ 8 = 8 remainder 2; 8 ÷ 8 = 1 remainder 0; 1 ÷ 8 = 0 remainder 1 → 102₈.",
  },
  "f2-1.1.3-q03": {
    prompt: "The ASCII code for the character `'G'` is `71₁₀` (Example 1.7 in the textbook). Convert it to an octal number. (Write the digits only, without the subscript)",
    explanation: "71 ÷ 8 = 8 remainder 7; 8 ÷ 8 = 1 remainder 0; 1 ÷ 8 = 0 remainder 1 → 107₈.",
  },
  "f2-1.1.3-q04": {
    prompt: "The ASCII code for the lowercase letter `'a'` is `97₁₀`. Convert `97₁₀` to an octal number. (Write the digits only, without the subscript)",
    explanation: "97 ÷ 8 = 12 remainder 1; 12 ÷ 8 = 1 remainder 4; 1 ÷ 8 = 0 remainder 1 → 141₈.",
  },
  "f2-1.1.3-q05": {
    prompt: "The ASCII code for the digit character `'0'` is `48₁₀`. What is the octal value for the character `'0'`? (Write the digits only, without the subscript)",
    explanation: "The character `'0'` on the keyboard has the ASCII code 48₁₀. 48 ÷ 8 = 6 remainder 0; 6 ÷ 8 = 0 remainder 6 → 60₈.",
  },
  "f2-1.1.3-q06": {
    prompt: "In Activity 1.7 in the textbook, the ASCII code for `'T'` is `84₁₀`. Convert `84₁₀` to an octal number. (Write the digits only, without the subscript)",
    explanation: "84 ÷ 8 = 10 remainder 4; 10 ÷ 8 = 1 remainder 2; 1 ÷ 8 = 0 remainder 1 → 124₈.",
  },
  "f2-1.1.3-q07": {
    prompt: "Given that the character `'H'` is represented by the binary ASCII code `01001000₂`. Convert it to an octal number. (Write the digits only, without the subscript)",
    explanation: "Group 3 bits from the right: `001 001 000` → 1, 1, 0 = 110₈ (equivalent to 72₁₀).",
  },
  "f2-1.1.3-q21": {
    prompt: "Match each character with its ASCII code in octal. The decimal ASCII code is given in brackets.",
    explanation: "Divide the decimal code by 8 and read the remainders from bottom to top. For example 77 ÷ 8 = 9 remainder 5, 9 ÷ 8 = 1 remainder 1, 1 ÷ 8 = 0 remainder 1, so 115₈.",
  },
  "f2-1.1.3-q09": {
    prompt: "If the octal ASCII code for the character `'E'` is `105₈`, what is the octal ASCII code for the character `'H'`, which is 3 positions after `'E'`?",
    explanation: "Counting in octal: E = 105₈, F = 106₈, G = 107₈, and after 107₈ comes H = 110₈ (not 108₈!).",
  },
  "f2-1.1.3-q10": {
    prompt: "What are the two methods stated in the textbook for converting a decimal ASCII code to an octal number?",
    options: { a: "Divide by 8 and use the remainders, or refer to the ASCII code table (Appendix A)", b: "The method of dividing by 16 and the method of multiplying each digit by powers of 10", c: "The four-bit grouping method and compiler translation", d: "The two's complement method and a Boolean truth table for each character" },
    explanation: "The textbook explains two methods: calculating by dividing by 8 and using the remainders (Example 1.6), or referring directly to the ASCII code table in Appendix A (Example 1.7).",
  },
  "f2-1.1.3-q11": {
    prompt: "The space character (`' '`) on the keyboard has the ASCII code `32₁₀`. What is its octal code?",
    explanation: "A space is a valid character with the code 32₁₀. 32 ÷ 8 = 4 remainder 0; 4 ÷ 8 = 0 remainder 4 → 40₈.",
  },
  "f2-1.1.3-q12": {
    prompt: "Given `'K'` = `75₁₀`. What is the octal representation of `'K'`?",
    explanation: "75 ÷ 8 = 9 remainder 3; 9 ÷ 8 = 1 remainder 1; 1 ÷ 8 = 0 remainder 1 → 113₈.",
  },
  "f2-1.1.3-q13": {
    prompt: "A computer processes only the digits 1 and 0. What is each single digit called? (One word)",
    explanation: "Each digit 1 or 0 is called a bit. Eight bits together make one byte.",
  },
  "f2-1.1.3-q14": {
    prompt: "Which of these is the SMALLEST unit of data in a computer?",
    options: { a: "Byte", c: "Character", d: "Word" },
    explanation: "A bit is the smallest unit of data. One byte is made of 8 bits, and one character is represented by a combination of bits.",
  },
  "f2-1.1.3-q15": {
    prompt: "A short message is stored in 3 bytes. How many bits are used in total?",
    explanation: "One byte is a combination of 8 bits, so 3 × 8 = 24 bits.",
  },
  "f2-1.1.3-q16": {
    prompt: "Each character is represented by its own combination of 0 and 1 in 1 byte. What is this set of combinations called?",
    options: { a: "Programming language", b: "Program", c: "Encoding scheme", d: "Operating system" },
    explanation: "The set of 0 and 1 combinations that represent characters is called an encoding scheme. ASCII is one example.",
  },
  "f2-1.1.3-q17": {
    prompt: "What does the abbreviation ASCII stand for?",
    explanation: "ASCII is a Standard Code for Information Interchange. The code represents text in computers.",
  },
  "f2-1.1.3-q18": {
    prompt: "The main ASCII code of “B” is 66. In which form are main ASCII codes like this written?",
    options: { a: "Decimal numbers", b: "Octal numbers", c: "Binary numbers", d: "Hexadecimal numbers" },
    explanation: "The main ASCII codes are decimal numbers, so 66 means 66₁₀. That is why the divide by 8 method is used to get the octal number.",
  },
  "f2-1.1.3-q19": {
    prompt: "What can just ONE bit represent?",
    options: { a: "One whole character", b: "As many as 256 different characters", c: "The state “on” or “off”", d: "All the digits from 0 to 9" },
    explanation: "One bit has only two states: 1 (“on”) or 0 (“off”). A combination of 8 bits is needed to represent many characters.",
  },
  "f2-1.1.3-q20": {
    prompt: "The ASCII code of the character `'c'` is `99₁₀`. What is its octal number? (Write the digits only)",
    explanation: "99 ÷ 8 = 12 remainder 3; 12 ÷ 8 = 1 remainder 4; 1 ÷ 8 = 0 remainder 1. From bottom to top: 143₈.",
  },
  "f2-1.1.4-q01": {
    prompt: "Based on Figure 1.2 in the textbook (the transfer of the character `'D'` when the keyboard is pressed), match each stage with its role.",
    pairs: { p1: { left: "Stage 1 (Keyboard input)", right: "The user presses the keys Shift + D to produce the capital character 'D'" }, p2: { left: "Stage 2 (Bus system to CPU)", right: "The electronic signal 01000100₂ (binary ASCII code of 'D') is sent to the CPU" }, p3: { left: "Stage 3 (RAM)", right: "The electronic signal of the binary ASCII code is sent to memory storage to be stored" }, p4: { left: "Stage 4 (Monitor output)", right: "The ASCII code is converted back into the character 'D' on the document screen" } },
    explanation: "Computers process characters as electronic signals of binary numbers (machine language) through the bus system between the keyboard, CPU, RAM and monitor.",
  },
  "f2-1.1.4-q02": {
    prompt: "The ASCII code of the character `A` is 65₁₀ and the code of each capital letter after it goes up by 1 (B = 66₁₀, C = 67₁₀ and so on). Match each octal ASCII code with its character.",
    pairs: { p1: { right: "Character 'T'" }, p2: { right: "Character 'O'" }, p3: { right: "Character 'L'" }, p4: { right: "Character 'N'" }, p5: { right: "Character 'G'" } },
    explanation: "Count from A = 65: G = 71, L = 76, N = 78, O = 79 and T = 84. In octal numbers the word TOLONG is written as `124₈ 117₈ 114₈ 117₈ 116₈ 107₈`.",
  },
  "f2-1.1.4-q03": {
    prompt: "Match each encoding and computing language term with its description according to the textbook.",
    pairs: { p1: { left: "Machine Language", right: "The basic language of computers, consisting only of sequences of the digits 0 and 1" }, p2: { left: "ASCII Code", right: "An 8-bit standard encoding scheme that represents keyboard characters" }, p3: { right: "An encoding scheme of up to 65 536 characters for Arabic, Chinese, Tamil and Japanese" }, p4: { left: "Octal Number System", right: "Shortens every 8 bits of binary ASCII code to 3 easy-to-read octal digits" } },
    explanation: "Machine language uses 0 and 1; ASCII represents standard Western/Malay characters, while Unicode supports the characters of many world languages.",
  },
  "f2-1.1.4-q04": {
    prompt: "ASCII codes in octal: `A = 101₈`, `B = 102₈`, `D = 104₈`, `I = 111₈`, `K = 113₈`, `O = 117₈`, `S = 123₈`, `T = 124₈`. Decode each sequence below into the correct 3-letter word.",
    explanation: "101₈='A', 102₈='B', 104₈='D', 111₈='I', 113₈='K', 117₈='O', 123₈='S', 124₈='T'.",
  },
  "f2-1.1.4-q05": {
    prompt: "Match the components in Figure 1.2 with their functions during the transfer of character data.",
    pairs: { p1: { left: "Bus System (Data/Address/Control Bus)", right: "Channel for sending the electronic signals of ASCII codes between components" }, p2: { left: "Central Processing Unit (CPU)", right: "Processes the electronic signals of machine language binary numbers" }, p3: { left: "RAM (Memory Storage)", right: "Temporarily stores the binary ASCII codes of characters while a document is being edited" }, p4: { left: "Programming Language (Python, Scratch, C++)", right: "Must first be translated into machine language before the CPU can understand it" } },
    explanation: "The CPU does not understand high-level languages directly; all instructions and characters are transferred through the bus system in binary form.",
  },
  "f2-1.1.4-q06": {
    prompt: "In Example 1.8 in the textbook, the word `'TOLONG'` (6 characters) needs 48 digits in binary ASCII code (`6 × 8 bit`). What is the total number of digits needed when it is represented in octal numbers?",
    options: { a: "18 digits", b: "12 digits", c: "24 digits", d: "6 digits" },
    explanation: "Each 8-bit ASCII character is represented by 3 octal digits (for example T = 124₈). So 6 characters × 3 digits = only 18 digits.",
  },
  "f2-1.1.4-q07": {
    prompt: "Does a computer process Python or Java program code directly without any translation?",
    options: { a: "No; the code must first be translated into machine language (binary numbers 0 and 1)", b: "Yes; modern CPUs read English and Malay text directly", c: "No; the code is processed directly in decimal base by RAM", d: "Yes, as long as the file is saved with the `.py` extension" },
    explanation: "Computers understand only machine language (sequences of bits 0 and 1). All programming languages must first be translated into machine language.",
  },
  "f2-1.1.4-q08": {
    prompt: "Decode the following octal ASCII code message: `123₈ 101₈ 131₈ 101₈` (given `'A' = 65₁₀ = 101₈`, `'S' = 83₁₀`, `'Y' = 89₁₀`).",
    explanation: "83₁₀ = 123₈ ('S'), 65₁₀ = 101₈ ('A'), 89₁₀ = 131₈ ('Y'), 65₁₀ = 101₈ ('A') → SAYA.",
  },
  "f2-1.1.4-q09": {
    prompt: "Which encoding scheme allows word processing software to display characters of Arabic, Chinese, Tamil and Japanese, up to 65 536 characters?",
    options: { b: "7-bit ASCII only", c: "Base 8 System only", d: "Morse Code" },
    explanation: "Page 15 of the textbook states that Unicode covers 65 536 characters to support languages such as Arabic, Chinese, Tamil and Japanese.",
  },
  "f2-1.1.4-q10": {
    prompt: "Why do the ASCII codes for `'a'` (`141₈`) and `'A'` (`101₈`) have different octal values?",
    options: { a: "Because uppercase and lowercase letters are given different ASCII codes (`65₁₀` and `97₁₀`)", b: "Because uppercase letters use Unicode while lowercase letters use ASCII", c: "Because lowercase letters have a size of 16 bits in ASCII, not 8 bits", d: "There is no difference; both are represented by `101₈` in the ASCII table" },
    explanation: "Pressing `Shift + A` generates its own character code so that the computer can distinguish uppercase from lowercase letters. In the ASCII standard, each uppercase and lowercase letter is given a unique number (a difference of 32₁₀ or 40₈ between matching uppercase and lowercase letters).",
  },
  "f2-1.1.4-q11": {
    prompt: "What is another name for machine language?",
    options: { a: "ASCII code", b: "Machine code", d: "Bus system" },
    explanation: "Machine language is also called machine code. It is a sequence of 0s and 1s that a computer understands.",
  },
  "f2-1.1.4-q12": {
    prompt: "A shop sells computer keyboards in Malaysia. Which code is the standard for most of them?",
    options: { a: "Machine code", b: "RGB colour code", c: "Java program code", d: "ASCII code" },
    explanation: "Most computer keyboards in Malaysia follow the ASCII standard. So the same key produces the same code.",
  },
  "f2-1.1.4-q13": {
    prompt: "Match each term with its meaning.",
    pairs: { p1: { right: "Data that is entered into a computer" }, p2: { right: "Data that is displayed by a computer" }, p3: { left: "Machine code", right: "A sequence of 0s and 1s that a computer understands" }, p4: { left: "Program", right: "Can be written in Java or Python" } },
    explanation: "Input goes into the computer and output is displayed. A program must be translated into machine code before the computer understands it.",
  },
  "f2-1.1.4-q14": {
    prompt: "Each character is written with three octal digits in ASCII code. Match each word with its number of octal digits.",
    explanation: "Count the characters and multiply by 3. For example, TOLONG has 6 characters, so 6 × 3 = 18 digits.",
  },
  "f2-1.1.4-q15": {
    prompt: "The character “D” is typed on the keyboard. Where is its electronic signal sent BEFORE it reaches memory storage?",
    options: { a: "The monitor screen", b: "The word processing software", c: "The central processing unit", d: "Another keyboard" },
    explanation: "The signal goes to the central processing unit through the bus system first, then to memory storage. Only after processing is the character shown on the monitor.",
  },
  "f2-1.1.4-q16": {
    prompt: "The character “T” can be written in several forms. Match each form with its description.",
    pairs: { p1: { right: "ASCII code in decimal" }, p2: { right: "ASCII code in binary" }, p3: { right: "ASCII code in octal" }, p4: { right: "The character shown on the monitor" } },
    explanation: "One character has a code of the same value in three number systems: 84₁₀, 01010100₂ and 124₈. The binary form is the one a computer processes.",
  },
  "f2-1.1.4-q17": {
    prompt: "The ASCII code of `'E'` is 69₁₀. What is the code in **octal**? Write the digits only.",
    explanation: "69 ÷ 8 = 8 remainder 5, 8 ÷ 8 = 1 remainder 0, 1 ÷ 8 = 0 remainder 1. Read from bottom to top: 105₈.",
  },
  "f2-1.2-q01": {
    prompt: "Lock 1: Convert the octal number `372₈` directly to a hexadecimal number (through binary)! (Write the answer without the subscript)",
    explanation: "372₈ → `011 111 010₂` → group 4 bits from the right: `1111 1010₂` → F, A = FA₁₆ (both are equal to 250₁₀!).",
  },
  "f2-1.2-q02": {
    prompt: "Lock 2: Convert the hexadecimal number `B6₁₆` directly to an octal number! (Write the answer without the subscript)",
    explanation: "B6₁₆ → `1011 0110₂` → group 3 bits from the right: `010 110 110₂` → 2, 6, 6 = 266₈.",
  },
  "f2-1.2-q03": {
    prompt: "Lock 3: What is the sum of `20₈ + 1A₁₆` in decimal?",
    explanation: "20₈ = 16₁₀ and 1A₁₆ = 16 + 10 = 26₁₀. Total = 16 + 26 = 42₁₀.",
  },
  "f2-1.2-q04": {
    prompt: "Lock 4: The ASCII code for `'M'` is `77₁₀`. State the ASCII code of `'M'` in hexadecimal. (Write the answer without the subscript)",
    explanation: "77 ÷ 16 = 4 remainder 13 (D) → 4D₁₆.",
  },
  "f2-1.2-q05": {
    prompt: "Lock 5: Sort each of the following methods or characteristics into the Octal System (Base 8) or the Hexadecimal System (Base 16).",
    buckets: { oct: "Base 8 (Octal)", hex: "Base 16 (Hexadecimal)" },
    cards: { c1: "Groups 3 binary digits from the right [4, 2, 1]", c2: "One 8-bit ASCII character is represented by 3 digits (e.g. 'A' = 101₈)", c3: "Groups 4 binary digits from the right [8, 4, 2, 1]", c4: "One 8-bit ASCII character is represented by 2 digits (e.g. 'A' = 41₁₆)", c5: "Uses the symbols 0–9 and A–F", c6: "The third place value from the right is 64" },
    explanation: "Base 8 groups 3 bits (place values that are powers of 8: 1, 8, 64), while Base 16 groups 4 bits (place values that are powers of 16: 1, 16, 256) with the symbols 0–9 and A–F.",
  },
  "f2-1.2-q06": {
    prompt: "Lock 6: Arrange the following four numbers from the SMALLEST to the LARGEST value.",
    explanation: "11110₂ = 30₁₀, 20₁₆ = 32₁₀, 50₈ = 40₁₀, and 2F₁₆ = 32 + 15 = 47₁₀.",
  },
  "f2-1.2-q07": {
    prompt: "Lock 7: Select TWO representations that are equivalent to the decimal number `68₁₀` (the ASCII code of the character `'D'`).",
    explanation: "68₁₀ = 01000100₂ = 104₈ (in octal) and 44₁₆ (in hexadecimal).",
  },
  "f2-1.2-q08": {
    prompt: "Lock 8: The background colour of a website is set to `#0080FF`. Which statement describes this colour most accurately?",
    options: { a: "No red (0), half green (128₁₀) and maximum blue (255₁₀)", b: "No red (0), green = 80₁₀, and blue = 100₁₀", c: "Maximum red (255₁₀), half green (128₁₀) and no blue (0)", d: "The code is not valid because the letter F is not a number digit" },
    explanation: "00₁₆ = 0 (Red), 80₁₆ = 8 × 16 = 128₁₀ (Green), FF₁₆ = 255₁₀ (Blue), producing a bright sky blue hue.",
  },
  "f2-1.2-q09": {
    prompt: "Lock 9: ASCII codes in hexadecimal: `A = 41₁₆`, `I = 49₁₆`, `K = 4B₁₆`, `O = 4F₁₆`, `R = 52₁₆`, `T = 54₁₆`. Decode the message `4B₁₆ 49₁₆ 54₁₆ 41₁₆`.",
    explanation: "4B₁₆ = 75 ('K'), 49₁₆ = 73 ('I'), 54₁₆ = 84 ('T'), 41₁₆ = 65 ('A') → KITA.",
  },
  "f2-1.2-q10": {
    prompt: "Lock 10: A 32-bit memory address in a computer is written in binary form with a length of 32 digits. How many digits are needed if the same address is displayed in hexadecimal?",
    options: { a: "8 hexadecimal digits", b: "16 hexadecimal digits", c: "4 hexadecimal digits", d: "11 hexadecimal digits" },
    explanation: "Every 4 bits are represented by 1 hexadecimal digit, so 32 bits ÷ 4 = exactly 8 hexadecimal digits.",
  },
  "f2-1.2-q11": {
    prompt: "Lock 11: Turn on the 8-bit switches to represent the hexadecimal number `D4₁₆` in machine language!",
    explanation: "D₁₆ (13) = `1101₂` and 4₁₆ = `0100₂` → `11010100₂` (= 212₁₀).",
  },
  "f2-1.2-q12": {
    prompt: "Key 12: A binary number is converted to Base 8 and to Base 16. Choose ALL the things that are the SAME in both conversions.",
    options: { a: "Each group has three digits", b: "Groups are formed starting from the right", c: "Zeros are added on the far left if needed", d: "The letters A to F can appear in the answer", e: "The digits for each group are joined" },
    explanation: "Both conversions group digits from the right, add zeros on the left and join the results. What differs is the group size, three or four digits, and the letters A to F.",
  },
  "f2-1.2-q13": {
    prompt: "Key 13: Sort each number by its value in decimal.",
    explanation: "2 × 8 = 16 and 1 × 16 = 16. 1 × 64 = 64 and 4 × 16 = 64. 192 + 56 + 7 = 255 and 240 + 15 = 255.",
  },
  "f2-1.2-q14": {
    prompt: "Key 14: Put the steps for converting `57₈` to hexadecimal by way of binary in order.",
    steps: { s1: "Convert the digits 5 and 7 to 101 and 111", s2: "Join them to make 101111", s3: "Add two zeros on the left to make 00101111", s4: "Split 00101111 into 0010 and 1111", s5: "Replace the groups with 2 and F: 2F₁₆" },
    explanation: "Binary is the bridge between Base 8 and Base 16. Check: 57₈ = 47₁₀ and 2F₁₆ = 47₁₀.",
  },
  "f2-1.2-q15": {
    prompt: "Key 15: This ASCII code table for the word BAKTI has ONE wrong line. Tap that line.",
    explanation: "01010100 splits into 0101 and 0100, which are 5 and 4. The correct code for “T” is 54₁₆, not 45₁₆.",
  },
  "f2-1.2-q16": {
    prompt: "Key 16: The colour code of a button is `#5A0000`. What is its red value in decimal?",
    explanation: "The first two digits are red, which is 5A₁₆. (5 × 16) + (10 × 1) = 90₁₀.",
  },
  "f2-1.2-q17": {
    prompt: "Key 17: The character “I” has the ASCII code `49₁₆`. Turn on the 8-bit switches to show its binary code.",
    explanation: "4 becomes 0100 and 9 becomes 1001. The binary code is 01001001, which is 73₁₀.",
  },
  "f2-1.2-q18": {
    prompt: "Key 18: Match each conversion with its method.",
    pairs: { p1: { left: "Decimal to octal", right: "Divide by 8 and read the remainders" }, p2: { left: "Decimal to hexadecimal", right: "Divide by 16 and read the remainders" }, p3: { left: "Binary to octal", right: "Group three digits from the right" }, p4: { left: "Binary to hexadecimal", right: "Group four digits from the right" }, p5: { left: "Hexadecimal to decimal", right: "Multiply the digits by 1, 16, 256 and add" } },
    explanation: "Conversion from decimal uses division and remainders. Conversion from binary uses groups of digits, and conversion to decimal uses place values.",
  },
  "f2-1.2.1-q01": {
    prompt: "Three of the following statements about the Hexadecimal Number System are TRUE. Choose the ONE statement that is the ODD ONE OUT (not true).",
    options: { a: "It uses the letters A to G to represent the values 10 to 16", b: "It is also known as the Base 16 System or the hexadecimal number system", c: "It is marked with the subscript 16 at the end of the number, such as 401₁₆", d: "Its place values are 1, 16, 256, 4096 and so on" },
    explanation: "The hexadecimal system has 16 symbols: the digits 0–9 and six letters A–F (representing 10–15). The letter G does not exist in Base 16.",
  },
  "f2-1.2.1-q02": {
    prompt: "Of the following matches between hexadecimal letters and decimal values, which one DOES NOT MATCH (odd one out)?",
    explanation: "In the hexadecimal system: A=10, B=11, C=12, D=13, E=14 and F=15. So the match E = 15 is wrong.",
  },
  "f2-1.2.1-q03": {
    prompt: "Three of the following numbers are VALID representations in the hexadecimal system. Choose the ONE that is NOT VALID.",
    explanation: "`3G8₁₆` is not valid because the character `G` is outside the range of valid symbols (0–9 and A–F).",
  },
  "f2-1.2.1-q04": {
    prompt: "When we count upwards in the hexadecimal number system, which number comes after `9₁₆` and which number comes after `F₁₆`?",
    options: { a: "After 9₁₆ comes A₁₆, and after F₁₆ comes 10₁₆", b: "After 9₁₆ comes 10₁₆, and after F₁₆ comes G₁₆", c: "After 9₁₆ comes A₁₆, and after F₁₆ comes 16₁₆", d: "After 9₁₆ comes B₁₆, and after F₁₆ comes 20₁₆" },
    explanation: "The hexadecimal counting sequence is 0..9, A, B, C, D, E, F, then the ones place returns to 0, giving 10₁₆ (= 16₁₀).",
  },
  "f2-1.2.1-q05": {
    prompt: "Based on Table 1.7 in the textbook for the number `401₁₆`, what is the value of the digit `4`?",
    explanation: "The digit 4 is at the place value 16² = 256. So 4 × 256 = 1024, and the total value of `401₁₆` is 1024 + 0 + 1 = 1025₁₀.",
  },
  "f2-1.2.1-q06": {
    prompt: "What is the hexadecimal number immediately after `1F₁₆`?",
    explanation: "Since `F` is the largest symbol (15), adding 1 to `1F₁₆` makes the ones place `0` and increases the sixteens place by 1, giving `20₁₆`.",
  },
  "f2-1.2.1-q07": {
    prompt: "Select TWO place values that exist in the Hexadecimal Number System.",
    options: { a: "256 (that is 16²)", b: "4096 (that is 16³)", c: "64 (as a power of 16)", d: "100 (as a power of 16)", e: "512 (as a power of 16)" },
    explanation: "The hexadecimal place values are 16⁰ = 1, 16¹ = 16, 16² = 256 and 16³ = 4096. The values 64 and 512 are powers of 8 (octal).",
  },
  "f2-1.2.1-q08": {
    prompt: "Select TWO reasons why the letters `A` to `F` are used in the hexadecimal number system.",
    options: { a: "To represent the values 10 to 15 using a single symbol in one place value", b: "To avoid confusion if a value such as 12 were written as the two digits `1` and `2`, which would mean `1×16 + 2`", c: "Because computers cannot display the numerals 0 to 9", d: "To represent the values 11 to 16 in calculations" },
    explanation: "Each hexadecimal place value position must be represented by a single character; if 12 were written as `12₁₆`, its value would change to 18₁₀!",
  },
  "f2-1.2.1-q09": {
    prompt: "Select THREE CORRECT value equations between the hexadecimal system and the decimal system.",
    explanation: "A=10, B=11, C=12, D=13, E=14, F=15, while 10₁₆ = (1 × 16) + 0 = 16₁₀.",
  },
  "f2-1.2.1-q10": {
    prompt: "Select TWO main uses of the hexadecimal number system in computing that are stated in the textbook.",
    options: { a: "Representing colour codes of the RGB model (the `#RRGGBB` format) on websites and in image editing software", b: "Displaying the contents of computer memory location addresses and shortening binary code very compactly", c: "Calculating the annual interest of savings accounts at a bank counter", d: "Replacing analogue sound waves without digitisation" },
    explanation: "The textbook explains the use of hexadecimal for `#RRGGBB` colour codes and for representing memory location addresses in assembly language.",
  },
  "f2-1.2.1-q11": {
    prompt: "Select TWO CORRECT ascending counting sequences of hexadecimal numbers.",
    explanation: "In Base 16, after 9 comes A..F, and after F comes 10₁₆, 11₁₆..",
  },
  "f2-1.2.1-q12": {
    prompt: "Compare `25₁₀` and `25₁₆`. Select TWO statements that are TRUE.",
    options: { a: "The value of `25₁₆` is equal to `(2 × 16) + 5 = 37₁₀`", b: "`25₁₆` has a greater quantity value than `25₁₀`", c: "Both represent the same quantity, twenty-five", d: "`25₁₆` is not valid because it does not contain the letters A–F" },
    explanation: "Hexadecimal numbers can consist of only the digits 0–9, such as `25₁₆`, but the place value of the digit 2 is 16¹ (32 + 5 = 37₁₀ > 25₁₀).",
  },
  "f2-1.2.1-q13": {
    prompt: "Three of these are uses of the hexadecimal number system. Choose the ODD one out.",
    options: { a: "Counting money at the bank every day", b: "Helping computers store data efficiently", c: "Representing colours on digital devices", d: "Developing the basics of microprocessor systems" },
    explanation: "Money is counted with the decimal number system. Hexadecimal is used for efficient data storage, digital colours and the development of microprocessor systems.",
  },
  "f2-1.2.1-q14": {
    prompt: "For the basic development of which system is hexadecimal used?",
    options: { a: "Everyday banking systems", b: "Microprocessor systems", c: "Library systems", d: "School timetable systems" },
    explanation: "Hexadecimal is used for the basic development of microprocessor systems. Error messages about memory locations are also shown in hexadecimal.",
  },
  "f2-1.2.1-q15": {
    prompt: "Choose ALL the reasons why hexadecimal is used in computing.",
    options: { a: "Computers understand it directly without binary", b: "It is easy to change to binary and back", c: "It uses only ten digits", d: "It lets data be stored efficiently", e: "Its place values are the same as decimal" },
    explanation: "Hexadecimal is chosen because it converts easily to and from binary and lets data be stored efficiently. The computer still processes binary numbers.",
  },
  "f2-1.2.1-q16": {
    prompt: "Red, green and blue each have 256 variants. Which calculation gives the total number of RGB colours?",
    explanation: "Each variant of red can be combined with each variant of green and blue. So 256 × 256 × 256 is more than 16 million colours.",
  },
  "f2-1.2.1-q17": {
    prompt: "Which English term means the same as sistem nombor perenambelasan?",
    explanation: "Hexadecimal means sixteen, the Base 16 system. In Malay it is also called heksadesimal.",
  },
  "f2-1.2.1-q18": {
    prompt: "Choose ALL the numbers that are valid in Base 16.",
    explanation: "The valid digits are 0 to 9 and A to F. A number without letters such as 990₁₆ is also valid, but G and H do not exist in Base 16.",
  },
  "f2-1.2.1-q19": {
    prompt: "What is the value of the digit `B` in the number `B3₁₆`?",
    explanation: "B stands for 11 and is in the 16 place. So its value is 11 × 16 = 176.",
  },
  "f2-1.2.1-q20": {
    prompt: "Three of these numbers have the same value. Choose the ODD one out.",
    explanation: "20₁₆ = 2 × 16 = 32₁₀ and 40₈ = 4 × 8 = 32₁₀. But 32₁₆ = (3 × 16) + 2 = 50₁₀.",
  },
  "f2-1.2.1-q21": {
    prompt: "Arrange these hexadecimal numbers from the **smallest** to the **largest**.",
    explanation: "B₁₆ = 11, F₁₆ = 15, 10₁₆ = 16 and 1A₁₆ = 26. After F₁₆, the next number is 10₁₆.",
  },
  "f2-1.2.2-i-q01": {
    prompt: "Convert the decimal number `45₁₀` to a hexadecimal number. (Write the answer without the subscript, for example: `2F`)",
    explanation: "45 ÷ 16 = 2 remainder 13 (D); 2 ÷ 16 = 0 remainder 2. Read the remainders from bottom to top = 2D₁₆.",
  },
  "f2-1.2.2-i-q02": {
    prompt: "Convert the decimal number `175₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "175 ÷ 16 = 10 remainder 15 (F); 10 ÷ 16 = 0 remainder 10 (A). Read from bottom to top = AF₁₆.",
  },
  "f2-1.2.2-i-q03": {
    prompt: "Convert the decimal number `255₁₀` (the maximum value of one RGB colour channel) to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "255 ÷ 16 = 15 remainder 15 (F); 15 ÷ 16 = 0 remainder 15 (F) → FF₁₆.",
  },
  "f2-1.2.2-i-q04": {
    prompt: "Convert the decimal number `256₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "256 ÷ 16 = 16 remainder 0; 16 ÷ 16 = 1 remainder 0; 1 ÷ 16 = 0 remainder 1 → 100₁₆ (because 1 × 16² = 256).",
  },
  "f2-1.2.2-i-q05": {
    prompt: "Convert the decimal number `492₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "492 ÷ 16 = 30 remainder 12 (C); 30 ÷ 16 = 1 remainder 14 (E); 1 ÷ 16 = 0 remainder 1 → 1EC₁₆.",
  },
  "f2-1.2.2-i-q06": {
    prompt: "Convert the decimal number `934₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "934 ÷ 16 = 58 remainder 6; 58 ÷ 16 = 3 remainder 10 (A); 3 ÷ 16 = 0 remainder 3 → 3A6₁₆.",
  },
  "f2-1.2.2-i-q07": {
    prompt: "Convert the decimal number `60₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "60 ÷ 16 = 3 remainder 12 (C); 3 ÷ 16 = 0 remainder 3 → 3C₁₆.",
  },
  "f2-1.2.2-i-q08": {
    prompt: "Convert the decimal number `3003₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "3003 ÷ 16 = 187 remainder 11 (B); 187 ÷ 16 = 11 remainder 11 (B); 11 ÷ 16 = 0 remainder 11 (B) → BBB₁₆.",
  },
  "f2-1.2.2-i-q09": {
    prompt: "When converting `188₁₀` to a hexadecimal number, Mei obtains (baki = remainder):\n`188 ÷ 16 = 11 baki 12`\n`11 ÷ 16 = 0 baki 11`\nWhat is the correct final answer?",
    explanation: "Remainder 11 = B and remainder 12 = C. Reading the remainders from bottom to top gives BC₁₆.",
  },
  "f2-1.2.2-i-q10": {
    prompt: "What is the main similarity between the method of converting decimal numbers to octal and the method of converting decimal numbers to hexadecimal?",
    options: { a: "Both divide repeatedly by the target base and read the remainders from bottom to top", b: "Both change the remainders 8 and 9 into the letters A and B before they are read", c: "Both read the quotients, not the remainders, from top to bottom", d: "Both multiply each digit by 16 according to its place value" },
    explanation: "The structure of the algorithm is the same (divide repeatedly by the target base, 8 or 16, until the quotient becomes 0, then read the remainders from bottom to top); the difference is in the divisor (8 vs 16) and the representation of remainders 10–15 as A–F.",
  },
  "f2-1.2.2-i-q11": {
    prompt: "What is the result of converting `1000₁₀` to a hexadecimal number?",
    explanation: "1000 ÷ 16 = 62 remainder 8; 62 ÷ 16 = 3 remainder 14 (E); 3 ÷ 16 = 0 remainder 3 → 3E8₁₆.",
  },
  "f2-1.2.2-i-q12": {
    prompt: "If a division by 16 gives a remainder of `14`, which symbol must be written?",
    explanation: "10=A, 11=B, 12=C, 13=D, 14=E, 15=F.",
  },
  "f2-1.2.2-i-q13": {
    prompt: "Sofea gets `9B₁₆` for `155₁₀`. Which calculation correctly checks her answer?",
    explanation: "Multiply each digit by its Base 16 place value and add: 144 + 11 = 155. This matches the original number.",
  },
  "f2-1.2.2-i-q14": {
    prompt: "A bus carries `30₁₀` passengers. What is the number of passengers in Base 16?",
    explanation: "30 ÷ 16 = 1 remainder 14 (E); 1 ÷ 16 = 0 remainder 1. From bottom to top: 1E₁₆.",
  },
  "f2-1.2.2-i-q15": {
    prompt: "The library has `222₁₀` magazines. Write that number in hexadecimal. (Write the answer without the subscript)",
    explanation: "222 ÷ 16 = 13 remainder 14 (E); 13 ÷ 16 = 0 remainder 13 (D). From bottom to top: DE₁₆.",
  },
  "f2-1.2.2-i-q16": {
    prompt: "The running track on the field is `450₁₀` metres long. Divide by 16, note each remainder, and type the hexadecimal answer.",
    explanation: "450 ÷ 16 = 28 remainder 2; 28 ÷ 16 = 1 remainder 12 (C); 1 ÷ 16 = 0 remainder 1. From bottom to top: 1C2₁₆.",
  },
  "f2-1.2.2-i-q17": {
    prompt: "Challenge: convert `2748₁₀` to hexadecimal. The answer is made up of three letters. (Write the answer without the subscript)",
    explanation: "2748 ÷ 16 = 171 remainder 12 (C); 171 ÷ 16 = 10 remainder 11 (B); 10 ÷ 16 = 0 remainder 10 (A). From bottom to top: ABC₁₆.",
  },
  "f2-1.2.2-i-q18": {
    prompt: "Look at the working for `700₁₀`:\n`700 ÷ 16 = 43 remainder 12`\n`43 ÷ 16 = 2 remainder 11`\n`2 ÷ 16 = 0 remainder 2`\nWhat is the hexadecimal number?",
    explanation: "From bottom to top the remainders are 2, 11 (B) and 12 (C). So the answer is 2BC₁₆.",
  },
  "f2-1.2.2-i-q19": {
    prompt: "The number `100₁₀` is converted to Base 8 and also to Base 16. What is DIFFERENT in the working?",
    options: { a: "The direction in which the remainders are read at the end", b: "The number used to divide", c: "The decimal number in the first step", d: "The need to note the remainder of each division" },
    explanation: "Both methods note the remainders and read them from bottom to top. What differs is the divisor, 8 or 16.",
  },
  "f2-1.2.2-i-q20": {
    prompt: "Kumar works out `26 ÷ 16 = 1 remainder 10` and `1 ÷ 16 = 0 remainder 1`, then writes `110₁₆`. What must be corrected?",
    options: { a: "Remainder 10 must be written as B", b: "The remainders must be read from top to bottom", c: "Remainder 10 must be written as A", d: "26 must be divided by 8 first" },
    explanation: "In Base 16, the value 10 is written with one digit, A. The correct answer is 1A₁₆.",
  },
  "f2-1.2.2-i-q21": {
    prompt: "Match each decimal number with the hexadecimal number of the same value.",
    explanation: "100 ÷ 16 = 6 remainder 4, so 64₁₆. 31 ÷ 16 = 1 remainder 15, and 15 is written as F, so 1F₁₆.",
  },
  "f2-1.2.2-ii-q01": {
    prompt: "Convert the hexadecimal number `2A₁₆` to a decimal number.",
    explanation: "(2 × 16¹) + (10 × 16⁰) = 32 + 10 = 42₁₀.",
  },
  "f2-1.2.2-ii-q02": {
    prompt: "Convert the hexadecimal number `B4₁₆` to a decimal number.",
    explanation: "B = 11. So (11 × 16) + (4 × 1) = 176 + 4 = 180₁₀.",
  },
  "f2-1.2.2-ii-q03": {
    prompt: "Convert the hexadecimal number `1F₁₆` to a decimal number.",
    explanation: "(1 × 16) + 15 = 31₁₀.",
  },
  "f2-1.2.2-ii-q04": {
    prompt: "Convert the hexadecimal number `10C₁₆` to a decimal number.",
    explanation: "(1 × 256) + (0 × 16) + (12 × 1) = 256 + 0 + 12 = 268₁₀.",
  },
  "f2-1.2.2-ii-q05": {
    prompt: "Convert the hexadecimal number `3E0₁₆` to a decimal number.",
    explanation: "(3 × 256) + (14 × 16) + (0 × 1) = 768 + 224 + 0 = 992₁₀.",
  },
  "f2-1.2.2-ii-q06": {
    prompt: "Convert the hexadecimal number `A5₁₆` to a decimal number.",
    explanation: "(10 × 16) + 5 = 160 + 5 = 165₁₀.",
  },
  "f2-1.2.2-ii-q07": {
    prompt: "In the colour code `#FF4200` (page 30 of the textbook), the green component is `42₁₆`. What is the intensity of the green colour in decimal?",
    explanation: "42₁₆ = (4 × 16) + (2 × 1) = 64 + 2 = 66₁₀.",
  },
  "f2-1.2.2-ii-q08": {
    prompt: "Convert the hexadecimal number `2D9₁₆` to a decimal number.",
    explanation: "(2 × 256) + (13 × 16) + (9 × 1) = 512 + 208 + 9 = 729₁₀.",
  },
  "f2-1.2.2-ii-q09": {
    prompt: "Which expression represents the correct calculation for converting `5C8₁₆` to a decimal number?",
    explanation: "The place values are 16² = 256, 16¹ = 16 and 16⁰ = 1, while the letter C represents 12.",
  },
  "f2-1.2.2-ii-q10": {
    prompt: "What is the decimal value of `1000₁₆`?",
    explanation: "The digit 1 is at the fourth place value from the right, which is 16³ = 4096₁₀.",
  },
  "f2-1.2.2-ii-q11": {
    prompt: "Of the following values, which is equal to `200₁₀`?",
    explanation: "C8₁₆ = (12 × 16) + 8 = 192 + 8 = 200₁₀.",
  },
  "f2-1.2.2-ii-q12": {
    prompt: "Rizal writes `F0₁₆ = 15₁₀` because the second digit is zero. Why is Rizal's answer wrong?",
    options: { a: "`F` is at the place value 16¹, so its value is 15 × 16 = 240₁₀", b: "`F` represents 16, not 15, so the answer is 16₁₀", c: "The zero on the right must be added as 10, so the answer is 25₁₀", d: "Rizal's answer is correct because zero does not add any value" },
    explanation: "The zero at the right end holds the 16⁰ place, putting F in the 16¹ place: (15 × 16) + 0 = 240₁₀.",
  },
  "f2-1.2.2-ii-q13": {
    prompt: "Wei gets `4D₁₆ = 77₁₀`. To check, he works out `77 ÷ 16`. What remainder does he get, and what is its hexadecimal digit?",
    options: { a: "Remainder 13, written D", b: "Remainder 13, written C", c: "Remainder 14, written E", d: "Remainder 4, written 4" },
    explanation: "77 ÷ 16 = 4 remainder 13, and 13 is written as D. The quotient 4 then gives the digit 4, so the check gives 4D₁₆.",
  },
  "f2-1.2.2-ii-q14": {
    prompt: "Convert the hexadecimal number `37₁₆` to decimal.",
    explanation: "(3 × 16) + (7 × 1) = 48 + 7 = 55₁₀.",
  },
  "f2-1.2.2-ii-q15": {
    prompt: "Convert the hexadecimal number `E9₁₆` to decimal.",
    explanation: "E stands for 14. (14 × 16) + (9 × 1) = 224 + 9 = 233₁₀.",
  },
  "f2-1.2.2-ii-q16": {
    prompt: "A computer error message shows the memory location `1B0₁₆`. What is that number in decimal?",
    explanation: "(1 × 256) + (11 × 16) + (0 × 1) = 256 + 176 = 432₁₀.",
  },
  "f2-1.2.2-ii-q17": {
    prompt: "Convert the hexadecimal number `2001₁₆` to decimal.",
    explanation: "The digit 2 is in the 4096 place. (2 × 4096) + (1 × 1) = 8193₁₀.",
  },
  "f2-1.2.2-ii-q18": {
    prompt: "When converting `5D₁₆` to decimal, which number replaces the letter `D`?",
    explanation: "A stands for 10, so D stands for 13. The working is (5 × 16) + (13 × 1) = 93₁₀.",
  },
  "f2-1.2.2-ii-q19": {
    prompt: "Nurul works out `A2₁₆` as (10 × 8) + (2 × 1) and her answer is wrong. What is the correct answer?",
    explanation: "The second place value in Base 16 is 16, not 8. So (10 × 16) + (2 × 1) = 162₁₀.",
  },
  "f2-1.2.2-ii-q20": {
    prompt: "Which hexadecimal number has a value LESS than `512₁₀`?",
    explanation: "200₁₆ = 2 × 256 = 512₁₀. 1FF₁₆ is the number just before 200₁₆, which is 511₁₀.",
  },
  "f2-1.2.2-ii-q21": {
    prompt: "A student converts 3B₁₆ to decimal. Tap the wrong step.",
    lines: { "0": "3 is in the 16s place and B is in the 1s place", "3": "Add the two values" },
    explanation: "A = 10 and B = 11. So 48 + 11 = 59.",
  },
  "f2-1.2.2-iii-q01": {
    prompt: "What is the 4-bit binary representation of the hexadecimal digit `A₁₆`? (Write the answer without the subscript)",
    explanation: "A₁₆ = 10₁₀ = 8 + 0 + 2 + 0 → 1010₂.",
  },
  "f2-1.2.2-iii-q02": {
    prompt: "Convert the hexadecimal number `9F₁₆` to an 8-bit binary number. (Write the answer without the subscript)",
    explanation: "9₁₆ = 1001₂ and F₁₆ (15) = 1111₂ → 10011111₂.",
  },
  "f2-1.2.2-iii-q03": {
    prompt: "Convert the hexadecimal number `C3₁₆` to a full 8-bit binary number. (Write the answer without the subscript)",
    explanation: "C₁₆ (12) = 1100₂ and 3₁₆ = 0011₂ (the two zeros in front of 11 must be kept!) → 11000011₂.",
  },
  "f2-1.2.2-iii-q04": {
    prompt: "Convert the hexadecimal number `70E₁₆` to a binary number (without leading zeros at the far left). (Write the answer without the subscript)",
    explanation: "7₁₆ = 0111₂, 0₁₆ = 0000₂ (a full four zeros!), E₁₆ (14) = 1110₂ → 011100001110₂ or 11100001110₂.",
  },
  "f2-1.2.2-iii-q05": {
    prompt: "Convert the hexadecimal number `4B₁₆` (the ASCII code of the character `'K'`) to an 8-bit binary number. (Write the answer without the subscript)",
    explanation: "4₁₆ = 0100₂ and B₁₆ (11 = 8+2+1) = 1011₂ → 01001011₂.",
  },
  "f2-1.2.2-iii-q06": {
    prompt: "Convert the hexadecimal number `D5₁₆` to an 8-bit binary number. (Write the answer without the subscript)",
    explanation: "D₁₆ (13 = 8+4+1) = 1101₂ and 5₁₆ (4+1) = 0101₂ → 11010101₂.",
  },
  "f2-1.2.2-iii-q07": {
    prompt: "Arrange the steps for converting `2E9₁₆` to a binary number in the correct order.",
    steps: { s1: "Separate each hexadecimal symbol into 2, E (14) and 9", s2: "Convert each symbol to a group of 4 binary digits: 0010, 1110 and 1001", s3: "Join all the groups of 4 bits to get 001011101001₂ (or 1011101001₂)" },
    explanation: "Each hexadecimal digit represents exactly 4 binary bits according to the place values [8, 4, 2, 1].",
  },
  "f2-1.2.2-iii-q08": {
    prompt: "Arrange the following 4-bit groups in the order of the hexadecimal letters `A₁₆`, `B₁₆`, `D₁₆`, `F₁₆`.",
    explanation: "A=10 (1010₂), B=11 (1011₂), D=13 (1101₂), F=15 (1111₂).",
  },
  "f2-1.2.2-iii-q09": {
    prompt: "Farah converts `82₁₆` to `100010₂` because `8 = 1000₂` and `2 = 10₂`. What is Farah's mistake?",
    options: { a: "The digit `2₁₆` must be written as a full 4 bits (`0010₂`); the answer is `10000010₂`", b: "The digit `8₁₆` should be written as only 3 bits because each binary group is 3 bits", c: "`82₁₆` must be converted to decimal first before it is converted to binary", d: "The answer `100010₂` is correct because leading zeros can be removed" },
    explanation: "`100010₂` is worth only 34₁₀! In hexadecimal, each digit must be mapped to a full 4 bits: 8₁₆ = `1000₂` and 2₁₆ = `0010₂` → `10000010₂` (130₁₀).",
  },
  "f2-1.2.2-iii-q10": {
    prompt: "Why is one byte (8 bits) very easy to represent with the hexadecimal number system?",
    options: { a: "Because 8 bits divide exactly into two groups of 4 bits (2 hexadecimal digits)", b: "Because 1 byte is equal to 16 bits, which is one hexadecimal digit", c: "Because every 3 bits form 1 hexadecimal digit", d: "Because the letters A–F do not use any bits in memory" },
    explanation: "2⁴ = 16, so 4 bits = 1 hexadecimal digit, and 8 bits (1 byte) = exactly 2 hexadecimal digits (`00₁₆` to `FF₁₆`) without any bits left over!",
  },
  "f2-1.2.2-iii-q11": {
    prompt: "Of the following pairs, which is CORRECT?",
    explanation: "5₁₆ = 0101₂ and C₁₆ (12 = 8+4) = 1100₂ → 01011100₂.",
  },
  "f2-1.2.2-iii-q12": {
    prompt: "There is another way to convert hexadecimal to binary. Into which form is the number changed FIRST?",
    options: { a: "An octal number", b: "An ASCII code", c: "An RGB colour code", d: "A decimal number" },
    explanation: "A hexadecimal number can be changed to decimal first, then to binary. The answer is the same as with the four-digit method.",
  },
  "f2-1.2.2-iii-q13": {
    prompt: "Put the steps for converting `1C₁₆` to binary BY WAY OF decimal in order.",
    steps: { s1: "Replace the letter C with the value 12", s2: "Multiply 1 by 16 and 12 by 1", s3: "Add 16 and 12 to get 28₁₀", s4: "Convert 28₁₀ to 11100₂" },
    explanation: "The letter's value and the place values are used to get the decimal number first. Only then is 28₁₀ changed to 11100₂.",
  },
  "f2-1.2.2-iii-q14": {
    prompt: "The code on a box is `6B₁₆`. Change each digit to four binary digits, then type the full binary number.",
    explanation: "6 becomes 0110 and B (11) becomes 1011. Joined together, 01101011₂ is read as 1101011₂.",
  },
  "f2-1.2.2-iii-q15": {
    prompt: "Zul writes `304₁₆` as `110100` because he skips the digit 0 in the middle. What is the correct binary number?",
    explanation: "3, 0 and 4 become 0011, 0000 and 0100. The zeros in the middle must be kept, so the answer is 1100000100₂.",
  },
  "f2-1.2.2-iii-q16": {
    prompt: "The two digits `FE₁₆` fill exactly 1 byte. Type all 8 bits from left to right.",
    explanation: "F (15) becomes 1111 and E (14) becomes 1110. The answer is 11111110₂.",
  },
  "f2-1.2.2-iii-q17": {
    prompt: "`5A₁₆` becomes `0101 1010`. Which digit can be left out of the final answer?",
    options: { a: "Only the rightmost zero", b: "All the zeros", c: "Only the leftmost zero", d: "The first digit 1 from the left" },
    explanation: "Only the leading zero on the far left does not change the value. So 5A₁₆ is written as 1011010₂.",
  },
  "f2-1.2.2-iii-q18": {
    prompt: "The number `A7F2₁₆` is converted to binary. How many binary digits does it have?",
    explanation: "Each hexadecimal digit becomes four binary digits, so 4 × 4 = 16 digits. The first digit A is 1010, so there is no leading zero.",
  },
  "f2-1.2.2-iv-q01": {
    prompt: "Convert the binary number `111110011010₂` to a hexadecimal number (Example 1.12 in the textbook). (Write the answer without the subscript)",
    explanation: "Group 4 bits from the right: `1111 1001 1010` → 15 (F), 9, 10 (A) = F9A₁₆.",
  },
  "f2-1.2.2-iv-q02": {
    prompt: "Convert the binary number `101000000111₂` to a hexadecimal number (Activity 1.15 in the textbook). (Write the answer without the subscript)",
    explanation: "Group 4 bits from the right: `1010 0000 0111` → A, 0, 7 = A07₁₆.",
  },
  "f2-1.2.2-iv-q03": {
    prompt: "Convert the binary number `11010110₂` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "`1101` = 8+4+1 = 13 (D); `0110` = 4+2 = 6 → D6₁₆.",
  },
  "f2-1.2.2-iv-q04": {
    prompt: "Convert the binary number `111011₂` (6 bits) to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "Add two zeros on the left to make up 4 bits: `0011 1011` → 3, 11 (B) = 3B₁₆.",
  },
  "f2-1.2.2-iv-q05": {
    prompt: "Convert the binary number `10111110₂` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "`1011` = 11 (B); `1110` = 14 (E) → BE₁₆.",
  },
  "f2-1.2.2-iv-q06": {
    prompt: "Convert the binary number `1001110011₂` (10 bits) to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "From the right (4 bits per group): `0010 0111 0011` → 2, 7, 3 = 273₁₆.",
  },
  "f2-1.2.2-iv-q07": {
    prompt: "Convert the binary number `110010101111₂` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "`1100` = C (12), `1010` = A (10), `1111` = F (15) → CAF₁₆.",
  },
  "f2-1.2.2-iv-q08": {
    prompt: "How many leading zeros need to be added at the far left of the binary number `10110₂` (5 bits) to form full groups of four digits?",
    explanation: "5 bits divided into groups of 4 bits from the right give 1 bit on the left + 4 bits on the right (`1 0110`). So 3 zeros need to be added, giving `0001 0110` (`16₁₆`).",
  },
  "f2-1.2.2-iv-q09": {
    prompt: "In the calculation method for converting a binary number to a hexadecimal number (Example 1.13 in the textbook), what is the sequence of place values in each group of 4 bits?",
    options: { a: "2³, 2², 2¹, 2⁰ (that is 8, 4, 2, 1)", b: "2², 2¹, 2⁰ (that is 4, 2, 1)", d: "1, 2, 4, 8 from left to right" },
    explanation: "Each group of 4 bits is multiplied by the sequence of place values [2³, 2², 2¹, 2⁰] = [8, 4, 2, 1] from left to right within the group.",
  },
  "f2-1.2.2-iv-q10": {
    prompt: "Based on the KBAT (higher-order thinking) question in Activity 1.16 in the textbook: if binary to Base 8 conversion groups 3 bits (`2³=8`) and to Base 16 groups 4 bits (`2⁴=16`), how many bits per group are needed for direct conversion to the Base 4 System and the Base 32 System?",
    options: { a: "2 bits for the Base 4 System (because 2² = 4) and 5 bits for the Base 32 System (because 2⁵ = 32)", b: "4 bits for the Base 4 System and 32 bits for the Base 32 System", c: "The bit grouping method cannot be used for Base 4 or Base 32", d: "1 bit for the Base 4 System and 8 bits for the Base 32 System" },
    explanation: "Any number system with base 2ⁿ can be converted directly from binary by grouping n bits from the right: Base 4 = 2² (2 bits), Base 8 = 2³ (3 bits), Base 16 = 2⁴ (4 bits), Base 32 = 2⁵ (5 bits).",
  },
  "f2-1.2.2-iv-q11": {
    prompt: "What is the result of converting `01001011₂` to a hexadecimal number?",
    explanation: "`0100` = 4 and `1011` = 8 + 2 + 1 = 11 (B) → 4B₁₆.",
  },
  "f2-1.2.2-iv-q12": {
    prompt: "Which hexadecimal number is equal to the 16-bit binary number `1111000010100101₂`?",
    explanation: "`1111` (F), `0000` (0), `1010` (A), `0101` (5) → F0A5₁₆.",
  },
  "f2-1.2.2-iv-q13": {
    prompt: "Binary can be converted to hexadecimal by grouping four digits. What is the OTHER method that is taught?",
    options: { a: "The method of grouping three digits", b: "The calculation method", c: "The divide by 16 method", d: "The ASCII code method" },
    explanation: "The two methods are grouping four digits, and calculation. In the calculation method, the digits in each group are multiplied by 8, 4, 2 and 1.",
  },
  "f2-1.2.2-iv-q14": {
    prompt: "In the method of grouping four digits, what is done AFTER the binary digits are split into groups?",
    options: { a: "Divide each group by 16 and note its remainder", b: "Add all the groups into one number", c: "Remove every group that starts with zero", d: "Replace each group with a hexadecimal digit" },
    explanation: "Each group of four digits is replaced with its equal hexadecimal digit, for example 1111 becomes F. The digits are then joined.",
  },
  "f2-1.2.2-iv-q15": {
    prompt: "Convert the seven-digit binary number `1101010₂` to hexadecimal. (Write the answer without the subscript)",
    explanation: "Start from the right and add one zero on the left: 0110 1010. 0110 is 6 and 1010 is A, so the answer is 6A₁₆.",
  },
  "f2-1.2.2-iv-q16": {
    prompt: "The binary number `100000000₂` has eight zeros. Convert it to hexadecimal. (Write the answer without the subscript)",
    explanation: "The groups are 0001 0000 0000. Each group 0000 becomes the digit 0, so the answer is 100₁₆.",
  },
  "f2-1.2.2-iv-q17": {
    prompt: "One byte of data is `11101101₂`. Which two hexadecimal digits represent that byte?",
    explanation: "1110 is 14 (E) and 1101 is 13 (D). The answer is ED₁₆.",
  },
  "f2-1.2.2-iv-q18": {
    prompt: "A device sends the data `1000101111₂`. Write that data in hexadecimal. (Write the answer without the subscript)",
    explanation: "Ten digits need two more zeros on the left: 0010 0010 1111. The answer is 22F₁₆.",
  },
  "f2-1.2.2-iv-q19": {
    prompt: "In the calculation method, the group `1011` is multiplied by 8, 4, 2 and 1, then added. Which hexadecimal digit is the result?",
    explanation: "8 + 0 + 2 + 1 = 11, and 11 is written as B in Base 16.",
  },
  "f2-1.2.2-iv-q20": {
    prompt: "Devi converts `110111₂` to hexadecimal and gets `67₁₆`. What is Devi's mistake?",
    options: { a: "She started grouping from the right-hand side", b: "She added zeros on the far left", c: "She forgot to write remainder 10 as the letter A", d: "She grouped three digits, not four" },
    explanation: "110 and 111 give 67₈, which is octal, not hexadecimal. With groups of four, 0011 0111 gives 37₁₆.",
  },
  "f2-1.2.2-iv-q21": {
    prompt: "Match each binary number with the hexadecimal number of the same value.",
    explanation: "Each group of four bits becomes one hexadecimal digit. For example 1100 = 12 = C and 1001 = 9, so C9₁₆.",
  },
  "f2-1.2.3-q01": {
    prompt: "In Example 1.14 in the textbook, the ASCII code for the character `'a'` is `97₁₀`. Convert it to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "97 ÷ 16 = 6 remainder 1; 6 ÷ 16 = 0 remainder 6 → 61₁₆.",
  },
  "f2-1.2.3-q02": {
    prompt: "The ASCII code for the character `'A'` is `65₁₀`. What is the hexadecimal ASCII code for `'A'`? (Write the answer without the subscript)",
    explanation: "65 ÷ 16 = 4 remainder 1; 4 ÷ 16 = 0 remainder 4 → 41₁₆.",
  },
  "f2-1.2.3-q03": {
    prompt: "In Activity 1.18 in the textbook, the ASCII code for the symbol `'@'` is `64₁₀`. Convert `64₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "64 ÷ 16 = 4 remainder 0; 4 ÷ 16 = 0 remainder 4 → 40₁₆.",
  },
  "f2-1.2.3-q04": {
    prompt: "In Activity 1.18 in the textbook, the ASCII code for the symbol `'='` is `61₁₀`. Convert `61₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "61 ÷ 16 = 3 remainder 13 (D); 3 ÷ 16 = 0 remainder 3 → 3D₁₆.",
  },
  "f2-1.2.3-q05": {
    prompt: "The ASCII code for the character `'J'` is `74₁₀` (Activity 1.17 in the textbook). Convert `74₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "74 ÷ 16 = 4 remainder 10 (A); 4 ÷ 16 = 0 remainder 4 → 4A₁₆.",
  },
  "f2-1.2.3-q06": {
    prompt: "The ASCII code for the character `'N'` is `78₁₀`. Convert `78₁₀` to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "78 ÷ 16 = 4 remainder 14 (E); 4 ÷ 16 = 0 remainder 4 → 4E₁₆.",
  },
  "f2-1.2.3-q07": {
    prompt: "The ASCII code for the character `'P'` is `80₁₀` (Activity 1.18 in the textbook). Convert it to a hexadecimal number. (Write the answer without the subscript)",
    explanation: "80 ÷ 16 = 5 remainder 0; 5 ÷ 16 = 0 remainder 5 → 50₁₆.",
  },
  "f2-1.2.3-q08": {
    prompt: "ASCII codes in decimal: `A = 65`, `I = 73`, `J = 74`, `N = 78`, `R = 82`. A message is written in hexadecimal: `41₁₆ 49₁₆ 52₁₆`. What is the word? (Capital letters)",
    explanation: "41₁₆ = 4 × 16 + 1 = 65 = 'A', 49₁₆ = 4 × 16 + 9 = 73 = 'I' and 52₁₆ = 5 × 16 + 2 = 82 = 'R'. The word is AIR (water).",
  },
  "f2-1.2.3-q09": {
    prompt: "Given that the ASCII code for `'I'` is `49₁₆` (`73₁₀`). What is the hexadecimal ASCII code for `'K'`, which is 2 letters after `'I'`?",
    explanation: "Counting in Base 16: `'I'` = 49₁₆, `'J'` = 4A₁₆, `'K'` = 4B₁₆ (not 51₁₆!).",
  },
  "f2-1.2.3-q10": {
    prompt: "What is the hexadecimal ASCII code for the digit character `'5'` (given `'0'` = `48₁₀` = `30₁₆`)?",
    explanation: "The characters `'0'` to `'9'` have the ASCII codes 48₁₀ to 57₁₀, which correspond neatly to `30₁₆` to `39₁₆`! So `'5'` = `35₁₆`.",
  },
  "f2-1.2.3-q11": {
    prompt: "The ASCII code for the character `'Y'` is `89₁₀` (Activity 1.18b in the textbook). What is its hexadecimal representation?",
    explanation: "89 ÷ 16 = 5 remainder 9; 5 ÷ 16 = 0 remainder 5 → 59₁₆.",
  },
  "f2-1.2.3-q21": {
    prompt: "The ASCII code of `'M'` is 77₁₀. A student converts it to hexadecimal. Tap the wrong step.",
    lines: { "0": "77 ÷ 16 = 4, remainder 13", "1": "Remainder 13 is written as C", "2": "4 ÷ 16 = 0, remainder 4", "3": "The remainders are read from bottom to top" },
    explanation: "In hexadecimal, 10 = A, 11 = B, 12 = C and 13 = D. So the correct code for `'M'` is 4D₁₆.",
  },
  "f2-1.2.3-q13": {
    prompt: "The ASCII code of “a” is 97. Why can 97 not be written straight away as `97₁₆`?",
    options: { a: "97 is a decimal number", b: "97 is a binary number", c: "The digit 9 is not valid in Base 16", d: "Small letters have no hexadecimal code" },
    explanation: "The main ASCII code is decimal, so 97₁₀ must be converted first. The answer is 61₁₆, not 97₁₆.",
  },
  "f2-1.2.3-q14": {
    prompt: "The first method of converting ASCII code to hexadecimal is dividing by 16. What is the second method?",
    options: { a: "Multiplying the code by the place value 16", b: "Grouping three binary digits", c: "Looking up the ASCII code table", d: "Changing to Unicode" },
    explanation: "The second method is to look at Appendix A, the ASCII code table. Find the character and read the hexadecimal number in the same row.",
  },
  "f2-1.2.3-q15": {
    prompt: "This table shows the decimal code, the hexadecimal code and the character. Which character is represented by `43₁₆`?",
    explanation: "Find 43 in the second column (hexadecimal), then read the character in that row. 43₁₆ = 67₁₀, which is “C”.",
  },
  "f2-1.2.3-q16": {
    prompt: "The last capital letter, `'Z'`, has the ASCII code `90₁₀`. What are the two hexadecimal digits for that letter?",
    explanation: "90 ÷ 16 = 5 remainder 10 (A); 5 ÷ 16 = 0 remainder 5. From bottom to top: 5A₁₆.",
  },
  "f2-1.2.3-q17": {
    prompt: "The small letter `'m'` has the ASCII code `109₁₀`. What is its hexadecimal number? (Write the answer without the subscript)",
    explanation: "109 ÷ 16 = 6 remainder 13 (D); 6 ÷ 16 = 0 remainder 6. From bottom to top: 6D₁₆.",
  },
  "f2-1.2.3-q18": {
    prompt: "The question mark `'?'` has the ASCII code `63₁₀`. Convert it to hexadecimal. (Write the answer without the subscript)",
    explanation: "63 ÷ 16 = 3 remainder 15 (F); 3 ÷ 16 = 0 remainder 3. From bottom to top: 3F₁₆.",
  },
  "f2-1.2.3-q19": {
    prompt: "Given that `'A'` = `41₁₆` and `'T'` = `54₁₆`, which word is represented by `44₁₆ 41₁₆ 54₁₆ 41₁₆`? (Capital letters)",
    explanation: "44₁₆ is three letters after A, which is D. So the codes read D, A, T, A.",
  },
  "f2-1.2.3-q20": {
    prompt: "The ASCII code of `'k'` is `107₁₀`. Azlan gets remainder 11, then remainder 6, and writes `B6₁₆`. What is correct?",
    options: { a: "B6₁₆ is right because remainder 11 was noted first", b: "The order of the remainders is wrong; the answer is 6B₁₆", c: "The letter for the remainder is wrong; the answer is 6A₁₆", d: "Remainder 11 is not changed; the answer is 611₁₆" },
    explanation: "The remainders are read from bottom to top: 6 first, then 11 (B). Check: (6 × 16) + 11 = 107.",
  },
  "f2-1.2.4-q01": {
    prompt: "Based on Example 1.16 in the textbook (the word `BAKTI`), match each character with its hexadecimal ASCII code.",
    pairs: { p1: { left: "Character 'B' (01000010₂)" }, p2: { left: "Character 'A' (01000001₂)" }, p3: { left: "Character 'K' (01001011₂)" }, p4: { left: "Character 'T' (01010100₂)" }, p5: { left: "Character 'I' (01001001₂)" } },
    explanation: "The word `BAKTI` is represented by 40 binary digits, but needs only 10 hexadecimal digits: `42₁₆ 41₁₆ 4B₁₆ 54₁₆ 49₁₆`.",
  },
  "f2-1.2.4-q02": {
    prompt: "Based on the Guess the Colour Activity (page 30 of the textbook), match each hexadecimal colour code `#RRGGBB` with its colour.",
    pairs: { p1: { right: "Maximum pure red (RR=255, GG=0, BB=0)" }, p2: { right: "Maximum pure green (RR=0, GG=255, BB=0)" }, p3: { right: "Maximum pure blue (RR=0, GG=0, BB=255)" }, p4: { right: "Black (no red, green or blue light intensity)" }, p5: { right: "White (maximum intensity of all three RGB colours)" } },
    explanation: "In the `#RRGGBB` format, the first two digits are Red (RR), the middle two are Green (GG) and the last two are Blue (BB), each ranging from `00₁₆` (0) to `FF₁₆` (255).",
  },
  "f2-1.2.4-q03": {
    prompt: "Compare the digit length of the representations of a 5-character word such as `BAKTI` across number systems.",
    pairs: { p1: { left: "Binary ASCII Code (Machine Language)", right: "40 digits (8 bits × 5 characters)" }, p2: { left: "Octal ASCII Code", right: "15 digits (3 octal digits × 5 characters)" }, p3: { left: "Hexadecimal ASCII Code", right: "10 digits (2 hexadecimal digits × 5 characters)" }, p4: { left: "Actual Storage Size in Memory", right: "5 bytes (1 byte per character)" } },
    explanation: "The hexadecimal representation is the most compact for humans to read (2 digits per byte), compared with 3 digits in octal and 8 bits in binary.",
  },
  "f2-1.2.4-q04": {
    prompt: "Match the computing facts in Subtopic 1.2.4 of the textbook with their descriptions.",
    pairs: { p1: { left: "Assembly Language", right: "Usually displays the contents of memory locations in hexadecimal numbers" }, p2: { left: "High-Level Language (Python, BASIC)", right: "Usually displays numbers in decimal form, which is easy for humans to understand" }, p3: { left: "Space Character (' ')", right: "Represented by the ASCII code 00100000₂ or 20₁₆ (must not be ignored!)" }, p4: { left: "The # symbol in #FF4200", right: "Indicates that the colour code is written in hexadecimal number format" } },
    explanation: "The tip on page 32 of the textbook emphasises that a space is a character and is represented by a binary number (`00100000₂` = `20₁₆`).",
  },
  "f2-1.2.4-q05": {
    prompt: "ASCII codes in hexadecimal: `0 = 30₁₆`, `2 = 32₁₆`, `A = 41₁₆`, `H = 48₁₆`, `I = 49₁₆`, `K = 4B₁₆`, `M = 4D₁₆`, `P = 50₁₆`, `S = 53₁₆`. Decode each string below into the correct text.",
    explanation: "41='A', 53='S', 4B='K' → ASK; 4B='K', 50='P', 4D='M' → KPM; 48='H', 49='I' → HI; 32='2', 30='0' → 20.",
  },
  "f2-1.2.4-q07": {
    prompt: "Based on the Challenge Yourself question (page 32 of the textbook) that compares Example 1.8 (octal) and Example 1.16 (hexadecimal), which representation is more efficient for humans to read for 1 byte of data?",
    options: { a: "Hexadecimal, because 1 byte is represented by exactly 2 digits compared with 3 octal digits", b: "Octal, because it uses more digits for each character", c: "Binary, because strings of 0 and 1 are the shortest for humans to read", d: "Octal, because hexadecimal cannot represent lowercase letters" },
    explanation: "8 bits divide exactly into two groups of 4 bits (2 hexadecimal digits), making it shorter and aligned with byte boundaries, compared with 3 octal digits.",
  },
  "f2-1.2.4-q08": {
    prompt: "In the RGB colour model `#FF4200`, what are the decimal values of the Red (`RR`), Green (`GG`) and Blue (`BB`) components?",
    options: { a: "Red = 255, Green = 66, Blue = 0", b: "Red = 255, Green = 42, Blue = 0", c: "Red = 15, Green = 42, Blue = 0", d: "Red = 0, Green = 66, Blue = 255" },
    explanation: "FF₁₆ = (15×16)+15 = 255; 42₁₆ = (4×16)+2 = 66; 00₁₆ = 0.",
  },
  "f2-1.2.4-q09": {
    prompt: "What is the total number of intensity variants for EACH single colour channel (Red, Green or Blue) when it is represented by two hexadecimal digits (`00₁₆` to `FF₁₆`)?",
    options: { a: "256 colour variants", b: "255 colour variants", c: "16 colour variants", d: "100 colour variants" },
    explanation: "The range 0 to 255 covers 256 different values (including 0), that is 16 × 16 = 256 variants for each colour channel.",
  },
  "f2-1.2.4-q10": {
    prompt: "Decode the machine language sequence `01000010₂ 01010101₂ 01001011₂ 01010101₂` through hexadecimal conversion (hint: `41₁₆ = 'A'`).",
    explanation: "01000010₂ = 42₁₆ ('B'), 01010101₂ = 55₁₆ (85₁₀ = 'U'), 01001011₂ = 4B₁₆ ('K'), 01010101₂ = 55₁₆ ('U') → BUKU.",
  },
  "f2-1.2.4-q11": {
    prompt: "Why do people not write programs directly in machine language?",
    options: { a: "Machine language is not understood by computers", b: "Machine language is only for colours", c: "The process is complicated and inefficient", d: "Computers cannot store the values 1 and 0" },
    explanation: "Machine language consists only of 1 and 0, so it is very complicated for people to write. That is why a language that can be translated is needed.",
  },
  "f2-1.2.4-q12": {
    prompt: "Match each item with its description.",
    pairs: { p1: { left: "Character code", right: "The string of numbers produced when a keyboard button is pressed" }, p2: { left: "The ASCII standard", right: "Lets parts from different makers work correctly" }, p3: { left: "Microprocessor", right: "A processor held in one or more chips" }, p4: { left: "Blank space", right: "One character although it cannot be seen on the screen" } },
    explanation: "Every button produces a character code, including the space. The code follows the ASCII standard so that different parts can work together.",
  },
  "f2-1.2.4-q13": {
    prompt: "Match each language or code with its feature.",
    pairs: { p1: { left: "Machine language", right: "Consists only of the values 1 and 0" }, p2: { left: "ASCII encoding", right: "A translation language between people and computers" }, p3: { left: "Assembly language", right: "Usually shows hexadecimal numbers" }, p4: { right: "Always shows decimal numbers" } },
    explanation: "A computer understands only machine language. ASCII encoding translates between characters that people understand and the values 1 and 0.",
  },
  "f2-1.2.4-q14": {
    prompt: "A keyboard made by Company P works correctly on a computer made by Company Q. What makes this possible?",
    options: { a: "Both follow the ASCII standard", b: "Both are the same colour", c: "Both process decimal numbers", d: "Both were built by the same maker" },
    explanation: "The ASCII standard lets parts from different makers work correctly because every character has the same code.",
  },
  "f2-1.2.4-q15": {
    prompt: "Siti presses the “K” button on the keyboard and a string of numbers is produced. What is that number called?",
    options: { a: "Character code", b: "Colour code", c: "Place value", d: "Subscript" },
    explanation: "The number that represents a symbol or character is called a character code. ASCII is one encoding system that gives this code.",
  },
  "f2-1.2.4-q16": {
    prompt: "A computer lab uses **different types** of data processing equipment. All of it follows the ASCII standard. What is the effect?",
    options: { a: "The equipment no longer needs software", b: "Each device uses a different character code", c: "The devices can communicate with each other", d: "The data in the devices cannot be copied" },
    explanation: "The ASCII standard lets different types of equipment work and communicate with each other, because they all use the same character codes.",
  },
  "f2-1.2.4-q17": {
    prompt: "A computer processes only binary numbers, but we type letters and symbols. A coding system such as **ASCII** makes it possible for ...",
    options: { a: "people to interact with a computer", b: "a computer to store letters without binary numbers", c: "a keyboard to work without a computer", d: "people to write every instruction in machine language" },
    explanation: "ASCII gives each character a number code. With this code, a computer can process the letters people type, so people can interact with the computer.",
  },
  "f2-1.2.4-q18": {
    prompt: "The ASCII code of `'K'` is 75₁₀. What is the code in **hexadecimal**? Write it without the subscript.",
    explanation: "75 ÷ 16 = 4 remainder 11, and 11 is written as B. So the code is 4B₁₆.",
  },
  "f2-2.1-q19": {
    prompt: "Lock 1: Trace this pseudocode. What is the final value of `hasil`?",
    explanation: "When `p` is 2, the multiplication is skipped. So 1 × 1 × 3 × 4 = 12.",
  },
  "f2-2.1-q02": {
    prompt: "Key 2: How many times is the word `'Ulang'` printed by the following pseudocode?\n`Setkan a = 3`\n`while a <= 15`\n`    Paparkan 'Ulang'`\n`    a = a + 4`",
    explanation: "The values of `a` when printing are 3, 7, 11 and 15 (4 times). After that `a = 19` and the loop stops.",
  },
  "f2-2.1-q20": {
    prompt: "Lock 3: This algorithm should display the LARGEST of 4 numbers, but it displays the smallest. Tap the wrong line.",
    explanation: "`maks` should be replaced when the new number is LARGER, so the condition is `nombor > maks`.",
  },
  "f2-2.1-q04": {
    prompt: "Key 4: VIP members who buy more than RM100 are supposed to get a 25% discount, other VIP members get 10%, and non-members get no discount. However, a VIP member who buys RM150 gets only 10%. Tap the wrong line!",
    explanation: "The nested condition is reversed. With `jumlah_belian < 100`, a VIP member who buys RM150 falls into the inner `Jika tidak` and gets only 10%, while a VIP member who buys less than RM100 gets 25% instead. This line should be `Jika jumlah_belian > 100`.",
  },
  "f2-2.1-q21": {
    prompt: "Lock 5: Sort each situation by its type of error.",
    buckets: { b1: "Syntax error", b2: "Run-time error", b3: "Logic error" },
    cards: { c1: "An error message appears because a keyword is spelled wrongly", c2: "The program stops halfway because there is not enough memory", c3: "The program stops after malware changed the computer's settings", c4: "The area of a rectangle is calculated with the perimeter formula", c5: "The loop repeats 4 times, but it should repeat 5 times" },
    explanation: "A program the computer cannot understand has a syntax error. A program that stops has a run-time error. A program that runs but gives wrong output has a logic error.",
  },
  "f2-2.1-q06": {
    prompt: "Key 6: Arrange the flowchart steps of the `for` repetition control structure according to Figure 2.13 of the textbook.",
    steps: { s1: "START → Set the counter to 0", s2: "Test the decision condition: Is the counter < 10?", s3: "If Yes: Carry out the repeated statement", s4: "Add 1 to the counter and return to the condition test", s5: "When the counter reaches 10, the condition becomes False: leave the loop and go to END" },
    explanation: "The `for` flowchart framework: set the initial value → test the condition → if Yes carry out the statement → add 1 to the counter → turn back to the condition test. These steps repeat until the counter reaches 10; the condition becomes False and the flow goes to END.",
  },
  "f2-2.1-q22": {
    prompt: "Lock 7: Choose TWO true statements about the `while` loop.",
    options: { a: "If the condition is false from the start, the steps in the loop are not carried out", b: "The condition is tested before the steps in the loop are carried out", c: "The steps in the loop must be carried out at least once", d: "The condition is tested only once, at the start of the loop" },
    explanation: "The `while` loop tests the condition before every round. So if the condition is false from the start, there are no rounds at all.",
  },
  "f2-2.1-q08": {
    prompt: "Key 8: Given `x = 0`. In Example 2.1 of the textbook (`Jika x < 0: tanda = '-'`; `Jika tidak: Jika x == 0: tanda = '0'`; `Jika tidak: tanda = '+'`), what is the value of `tanda`?",
    options: { d: "No value" },
    explanation: "`0 < 0` is Not True → go into the `Jika tidak` branch → test `0 == 0` (True) → `tanda = 0`.",
  },
  "f2-2.1-q23": {
    prompt: "Lock 9: Match each value of `markah` with the output of this pseudocode.",
    explanation: "80 meets `>= 80`. 79 fails the first condition but meets `>= 50`. 49 fails both conditions.",
  },
  "f2-2.1-q24": {
    prompt: "Lock 10: Trace this pseudocode. What value of `s` is displayed?",
    explanation: "The loop repeats 3 times and 2 is added in each round: 2, 4, 6.",
  },
  "f2-2.1-q11": {
    prompt: "Key 11: Trace the pseudocode:\n`Setkan nilai = 64`\n`Setkan langkah = 0`\n`while nilai > 1`\n`    nilai = nilai / 2`\n`    langkah = langkah + 1`\n`Paparkan langkah`\nWhat is the final output?",
    explanation: "64 → 32 (1) → 16 (2) → 8 (3) → 4 (4) → 2 (5) → 1 (6). When `nilai = 1`, the condition `nilai > 1` becomes False and `langkah = 6` is displayed.",
  },
  "f2-2.1-q12": {
    prompt: "Lock 12: Choose ALL the true statements about the desk check technique and the step through technique.",
    options: { a: "A set of sample input data is used", b: "Errors are repaired automatically by the computer", c: "The logic of each step is checked by hand", d: "Paper and pencil are enough", e: "A logic error message is displayed on the screen" },
    explanation: "Both are manual techniques: the programmer uses sample input data, checks the output and needs only paper and pencil. The techniques help to find errors, but the programmer has to repair them.",
  },
  "f2-2.1-q13": {
    prompt: "Lock 13: Arrange how Murni finds and repairs the error in her pseudocode and flowchart (Examples 2.5 and 2.6 in the textbook).",
    steps: { s1: "Test the original pseudocode by entering a number", s2: "Find that the output differs from the output wanted", s3: "Do a desk check to find the cause of that difference", s4: "Correct the loop condition in the pseudocode", s5: "Compare the repaired pseudocode with the flowchart, then repair the flowchart" },
    explanation: "The error is found first by comparing outputs and doing a desk check. Only after the pseudocode is repaired is it compared with the flowchart, so that the same error is repaired there too.",
  },
  "f2-2.1-q14": {
    prompt: "Lock 14: Match each task in building an algorithm with its description.",
    pairs: { p1: { left: "Investigation", right: "Identifying the processes involved in the problem" }, p2: { left: "Drafting the algorithm", right: "Writing a first arrangement of steps and looking over it again" }, p3: { left: "Refining the steps", right: "Tidying the draft into clear and exact steps" }, p4: { left: "Desk check", right: "Checking logic with only pen and paper" } },
    explanation: "An algorithm is built through investigation, a draft, then refining the steps. Desk check is a manual technique for checking the logic of that algorithm.",
  },
  "f2-2.1-q15": {
    prompt: "Lock 15: Sort each task into the most suitable repetition control structure.",
    buckets: { f: "for loop", w: "while loop" },
    cards: { c1: "Print the word 'Merdeka' five times", c2: "Ask for a password until the password is correct", c3: "Display the 7 times table from 1 to 12", c4: "Add the prices of items until the cashier types 0", c5: "Read the marks of 30 students in a class", c6: "Continue the game as long as the player still has lives" },
    explanation: "Use `for` when the number of repeats is fixed, and `while` when the number of repeats is not known and depends on a condition.",
  },
  "f2-2.1-q16": {
    prompt: "Lock 16: Trace this combined pseudocode:\n`Setkan x = 20`\n`while x > 6`\n`    Jika x > 12`\n`        x = x - 5`\n`    Jika tidak`\n`        x = x - 3`\n`Paparkan x`\nWhat value of `x` is displayed?",
    explanation: "The value of `x` changes from 20 to 15, 10, 7 and finally 4. At 7, the condition `x > 6` is still true, so 3 is subtracted once more before the loop stops.",
  },
  "f2-2.1-q17": {
    prompt: "Lock 17: This algorithm should display the sign of any integer `x`. Negative values and zero give the correct output, but `x = 9` displays `-`. Tap the wrong line!",
    explanation: "For `x = 9`, both conditions are false, so the algorithm reaches the inner `Jika tidak`. The line under it should be `tanda = +`. The first `tanda = -` line is correct because it is for negative values.",
  },
  "f2-2.1-q18": {
    prompt: "Lock 18: The output wanted is 4, 8, 12, 16, but this pseudocode also displays 20. Which change repairs the error?\n`Setkan n = 4`\n`while n <= 20`\n`    Paparkan n`\n`    n = n + 4`",
    options: { a: "Change the condition to `while n <= 16`", b: "Change the condition to `while n < 16`", c: "Change the starting value to `Setkan n = 8`", d: "Change the increase to `n = n + 5`" },
    explanation: "The loop must stop after 16 is displayed, so the condition is `n <= 16`. With `n < 16`, the number 16 itself is not displayed.",
  },
  "f2-2.1.1-i-q01": {
    prompt: "Rearrange the lines of pseudocode for the algorithm for buying Sarawak layer cake (Figure 2.3 in the textbook) using a nested selection control structure.",
    steps: { s1: "Start, look for a cake shop and enter the cake shop", s2: "If there is Sarawak layer cake", s3: "    Check the cake pattern: If it is attractive, buy the Sarawak layer cake", s4: "    Else (the pattern is not attractive), leave the cake shop", s5: "Else (there is no Sarawak layer cake), leave the cake shop", s6: "End" },
    explanation: "The second condition (`Corak menarik?`, attractive pattern?) is embedded in the `Ya` (Yes) branch of the first condition (`Ada kek lapis Sarawak?`, is there Sarawak layer cake?).",
  },
  "f2-2.1.1-i-q02": {
    prompt: "Arrange the lines of pseudocode from Example 2.1 in the textbook for determining whether the integer `x` is negative (`-`), zero (`0`) or positive (`+`).",
    steps: { s1: "Start & Declare the variables x and tanda", s2: "Read x", s3: "If (x < 0), set tanda = -", s4: "Else: If (x == 0), set tanda = 0", s5: "    Else, set tanda = +", s6: "End" },
    explanation: "When `x < 0` is not true, the algorithm enters the second selection control structure (`x == 0?`) to distinguish zero from positive numbers.",
  },
  "f2-2.1.1-i-q03": {
    prompt: "Arrange the pseudocode for a school biometric attendance system that also supports OKU (disabled) students without a right thumb (sample solution for Activity 2.2 in the textbook).",
    steps: { s1: "Start & identify the student's status at the scanner", s2: "If the student has a right thumb", s3: "    Scan the right thumbprint: If it is valid in the database, record 'Hadir' (Present)", s4: "    Else, display 'Imbas semula atau rujuk guru bertugas' (Scan again or see the teacher on duty)", s5: "Else (OKU student without a right thumb), verify the student's special ID code & record 'Hadir' (Present)", s6: "End" },
    explanation: "The first condition determines the verification method (thumb scan vs special OKU ID code), and the embedded condition verifies the match in the database.",
  },
  "f2-2.1.1-i-q04": {
    prompt: "Arrange the pseudocode for library book loan eligibility using nested selection.",
    steps: { s1: "Start & Read status_kad and bilangan_buku_lewat", s2: "If status_kad == 'Aktif'", s3: "    If bilangan_buku_lewat == 0, display 'Pinjaman diluluskan' (Loan approved)", s4: "    Else, display 'Sila pulangkan buku lewat dahulu' (Please return the overdue books first)", s5: "Else, display 'Kad perpustakaan tidak aktif' (Library card is not active)", s6: "End" },
    explanation: "The check for overdue books is carried out only after confirming that the student's library card is active.",
  },
  "f2-2.1.1-i-q05": {
    prompt: "Arrange the pseudocode steps for selecting a theme park ticket discount (citizens and age below 12 years).",
    steps: { s1: "Start & Read status_warganegara and umur", s2: "If status_warganegara == 'Ya'", s3: "    If umur < 12, set harga = RM15", s4: "    Else, set harga = RM30", s5: "Else, set harga = RM50", s6: "Display harga & End" },
    explanation: "The second selection control structure (`umur < 12`) is fully embedded inside the condition `status_warganegara == 'Ya'`.",
  },
  "f2-2.1.1-i-q06": {
    prompt: "What is meant by a nested selection control structure according to the Form 2 ASK textbook?",
    options: { a: "A selection control structure embedded inside another selection control structure", b: "A set of instructions that repeats endlessly until the music ends", c: "Instructions carried out in a straight sequence without any condition", d: "Two separate conditions that are tested one after another and do not depend on each other" },
    explanation: "In nested selection, the second selection control structure is embedded inside the first selection control structure.",
  },
  "f2-2.1.1-i-q07": {
    prompt: "Study the following pseudocode:\n`Jika markah >= 50`\n`    Jika markah >= 80`\n`        Paparkan 'Cemerlang'`\n`    Jika tidak`\n`        Paparkan 'Lulus'`\n`Jika tidak`\n`    Paparkan 'Gagal'`\nWhat is the output when `markah = 68`?",
    options: { a: "Lulus (Pass)", b: "Cemerlang (Excellent)", c: "Gagal (Fail)", d: "No output" },
    explanation: "`68 >= 50` is True (enter the inner block). Then `68 >= 80` is Not True, so the inner `Jika tidak` (Else) branch prints `'Lulus'`.",
  },
  "f2-2.1.1-i-q08": {
    prompt: "Based on the pseudocode for finding Sarawak layer cake (Figure 2.3), what happens if the shop has NO Sarawak layer cake?",
    options: { a: "The second condition (`Corak menarik?`) is not tested; the user leaves the shop straight away", b: "The user still checks the pattern of the Sarawak layer cake first before leaving", c: "The program stops with a run-time error because the first condition is False", d: "The user automatically buys another cake without checking its pattern" },
    explanation: "In nested selection, the first control structure must be satisfied (`Ya`) before the embedded second control structure is carried out.",
  },
  "f2-2.1.1-i-q09": {
    prompt: "In the flowchart of a nested selection control structure (Figure 2.4 in the textbook), which symbol is used to represent both condition tests?",
    options: { a: "Two decision symbols in the shape of a rhombus", b: "Two process symbols in the shape of a rectangle", c: "Two Start/End terminal capsule symbols", d: "Two input/output symbols in the shape of a parallelogram" },
    explanation: "Each condition test in a flowchart is drawn using a decision symbol (rhombus or diamond) with two exit paths, `Ya` (Yes) and `Tidak` (No).",
  },
  "f2-2.1.1-i-q10": {
    prompt: "Study the pseudocode:\n`Jika cuaca == 'Cerah'`\n`    Jika padang_kering == 'Ya'`\n`        Paparkan 'Latihan bola sepak dijalankan'`\n`    Jika tidak`\n`        Paparkan 'Latihan kecergasan di dewan'`\n`Jika tidak`\n`    Paparkan 'Latihan ditangguhkan'`\nWhat is the output if `cuaca = 'Hujan'` and `padang_kering = 'Ya'`?",
    options: { a: "Latihan ditangguhkan (Training is postponed)", b: "Latihan bola sepak dijalankan (Football training goes ahead)", c: "Latihan kecergasan di dewan (Fitness training in the hall)", d: "Latihan bola sepak dijalankan and Latihan ditangguhkan (Football training goes ahead and Training is postponed)" },
    explanation: "Because the first condition (`cuaca == 'Cerah'`) is False, the entire inner block is skipped, going straight to the outer `Jika tidak` (Else), that is `'Latihan ditangguhkan'`.",
  },
  "f2-2.1.1-i-q11": {
    prompt: "In a nested selection, the first control structure has caused the embedded second one to start. Which option describes the order in which they end?",
    options: { a: "The first structure ends first, then the second starts again", b: "Both structures must end at the same time", c: "The second structure ends first, then the first", d: "The second structure is ignored and only the first ends" },
    explanation: "The second structure is embedded inside the first. So the second runs to its end first, and only then does the first continue to its end.",
  },
  "f2-2.1.1-i-q12": {
    prompt: "According to the textbook (page 41), when does a nested selection control structure happen?",
    options: { a: "When one control structure is followed immediately by another", b: "When the same condition is tested again and again until it is met", c: "When all instructions run in sequence without testing a condition", d: "When two different algorithms run separately" },
    explanation: "Nested selection happens when one control structure is followed immediately by another control structure. A condition tested again and again is a feature of repetition instead.",
  },
  "f2-2.1.1-i-q13": {
    prompt: "A flowchart works out the sign (`tanda`) of the number `x`. It tests `x < 0` first, then `x == 0`. The value `x = 7` is read. Arrange the path followed from MULA to TAMAT.",
    steps: { s1: "MULA (start) and declare the variables x and tanda", s2: "Read x", s3: "Test x < 0, then follow the No path", s4: "Test x == 0, then follow the No path", s5: "Set tanda = +", s6: "TAMAT (end)" },
    explanation: "7 is not less than 0, so the No path leads to the second decision. 7 is also not equal to 0, so the second No path leads to `tanda = +`.",
  },
  "f2-2.1.1-i-q14": {
    prompt: "Arrange the pseudocode for testing the electronic payment card (Figure 2.6 in the textbook). Make sure every `Jika` is closed with `Tamat jika` in the right place.",
    steps: { s1: "Start and read the card", s2: "If the card is valid, check the card's minimum value", s3: "    If the minimum value is enough, display 'Jalankan urus niaga' (Carry out the transaction)", s4: "    Otherwise, display 'Tambah nilai' (Add value)", s5: "    End if (closes the minimum value test)", s6: "Otherwise, display 'Kad ditolak' (Card rejected)", s7: "End if (closes the valid card test), then End" },
    explanation: "The minimum value test is embedded in the valid card branch, so the `Tamat jika` for the minimum value test must be written first. If `Tamat jika` is put in the wrong place, the script will have an error.",
  },
  "f2-2.1.1-i-q15": {
    prompt: "The canteen's POS system (page 44 of the textbook) checks two conditions: the card's validity period and a minimum value of RM5.00. Which card can be used for a transaction?",
    options: { a: "Card still valid, value RM4.50", b: "Card still valid, value RM12.00", c: "Card expired, value RM50.00", d: "Card expired, value RM3.00" },
    explanation: "Verification succeeds only when both conditions are met. The card that is still valid and holds RM12.00 meets both; each of the other cards fails at least one condition.",
  },
  "f2-2.1.1-i-q16": {
    prompt: "This pseudocode finds the commission (%) from the sales table on page 44 of the textbook:\n`Jika jualan < 400`\n`    komisen = 7.0`\n`Jika tidak`\n`    Jika jualan < 750`\n`        komisen = 10.0`\n`    Jika tidak`\n`        Jika jualan < 1000`\n`            komisen = 12.5`\n`        Jika tidak`\n`            komisen = 16.0`\n`Paparkan komisen`\nWhat is the output when `jualan = 750`?",
    explanation: "`750 < 400` and `750 < 750` are both false, so the algorithm goes into the third test. `750 < 1000` is true, so the commission is 12.5%.",
  },
  "f2-2.1.1-i-q17": {
    prompt: "This pseudocode decides the price of a swimming pool ticket. Sort each visitor by ticket price.",
    cards: { c1: "Age 8, not a member", c2: "Age 11, a member", c3: "Age 12, a member", c4: "Age 40, a member", c5: "Age 30, not a member" },
    explanation: "Age is checked first. Membership is checked only if the age is 12 and above, so all children under 12 pay RM5.",
  },
  "f2-2.1.1-ii-q01": {
    prompt: "Based on Figure 2.12 in the textbook, the counter is set to `0` and the `for` loop repeats while `pembilang < 10`, increasing by `1` each time. How many times are the statements inside the loop carried out?",
    explanation: "The counter values are 0, 1, 2, 3, 4, 5, 6, 7, 8 and 9, which is exactly 10 iterations before `pembilang < 10` becomes False at the value 10.",
  },
  "f2-2.1.1-ii-q02": {
    prompt: "Trace the following pseudocode:\n`Setkan jumlah = 0`\n`Setkan i = 1`\n`while i <= 4`\n`    jumlah = jumlah + i`\n`    i = i + 1`\n`Paparkan jumlah`\nWhat is the final value displayed?",
    explanation: "Iterations: i=1 (jumlah=1), i=2 (jumlah=3), i=3 (jumlah=6), i=4 (jumlah=10). When i=5, the condition `i <= 4` is false and the loop stops.",
  },
  "f2-2.1.1-ii-q03": {
    prompt: "Trace the following pseudocode:\n`Setkan k = 20`\n`while k <= 35`\n`    Paparkan k`\n`    k = k + 5`\nHow many numbers are displayed?",
    explanation: "The numbers displayed are 20, 25, 30 and 35 (4 numbers). After 35 is displayed, k becomes 40 and the loop stops.",
  },
  "f2-2.1.1-ii-q04": {
    prompt: "In the example of a `while` loop that adds up the inputs until the user enters `0` (page 59 of the textbook), the user enters the sequence: `12`, `8`, `5`, `0`. What is the value of `jumlah` that is displayed?",
    explanation: "12 + 8 + 5 = 25. When the user enters 0, the condition `nombor bukan 0` (number is not 0) becomes untrue and the repetition stops.",
  },
  "f2-2.1.1-ii-q21": {
    prompt: "Arrange this pseudocode so that the output is 3, 6, 9.",
    steps: { s1: "Start", s2: "Set i = 3", s4: "    Display i", s5: "    Calculate i = i + 3", s6: "End" },
    explanation: "The value of `i` is displayed first, then 3 is added. The loop stops when `i` becomes 12. If `i` is increased before it is displayed, the output becomes 6, 9, 12.",
  },
  "f2-2.1.1-ii-q06": {
    prompt: "Trace the following pseudocode:\n`Setkan baki = 18`\n`Setkan kira = 0`\n`while baki >= 5`\n`    baki = baki - 5`\n`    kira = kira + 1`\n`Paparkan baki`\nWhat is the value of `baki` displayed at the end of the algorithm?",
    explanation: "18 → 13 → 8 → 3. When `baki = 3`, the condition `baki >= 5` becomes untrue, so `3` is displayed.",
  },
  "f2-2.1.1-ii-q07": {
    prompt: "If `Setkan m = 10` is followed by `while m > 10: Paparkan m; m = m - 1`, how many times is the statement `Paparkan m` carried out?",
    explanation: "The `while` structure is a pre-test loop. Because `10 > 10` is already False at the start, the loop body is not carried out at all (0 times).",
  },
  "f2-2.1.1-ii-q08": {
    prompt: "In the terminology of repetition algorithms according to the textbook (page 47), what is meant by `gelung (loop)` and `lelaran (iteration)`?",
    options: { a: "A loop is a set of steps that repeats; an iteration is each round of that loop", b: "A loop is an endless error, while an iteration is a flowchart decision symbol", c: "A loop is only for `while`, while an iteration is only for `for`", d: "Both terms mean the declaration of a constant" },
    explanation: "The textbook defines a set of repeating steps as a loop (`loop`) and each round of repetition carried out as an iteration (`iteration`).",
  },
  "f2-2.1.1-ii-q09": {
    prompt: "When is the `while` repetition control structure more suitable to use than the `for` repetition control structure?",
    options: { a: "When the number of iterations is not known and depends on a condition", b: "When the number of repetitions has been fixed at exactly 10 from the start of the program", c: "When the program has no boolean condition to test", d: "When we want to avoid using decision symbols in a flowchart" },
    explanation: "A `for` loop is controlled by a counter with a certain number of times, while a `while` loop is controlled by a condition when the number of repetitions is not known in advance (for example, repeating until the user types 0).",
  },
  "f2-2.1.1-ii-q10": {
    prompt: "What are the THREE important components in the general framework of the `for` repetition control structure (Figure 2.11 in the textbook)?",
    options: { a: "Initial value of the counter, test of the counter condition and update of the counter", b: "Declare a constant, print an error message and end the program", c: "Initial value of the counter and test of the counter condition only, without updating the counter", d: "Two Start terminal symbols, one process symbol and two End symbols" },
    explanation: "The `for` framework declares the initial value of the counter, tests the counter condition and updates the counter on every repetition. Without the initial value, the condition test or the counter update, a `for` loop cannot control the number of iterations correctly.",
  },
  "f2-2.1.1-ii-q11": {
    prompt: "What will happen in the following pseudocode?\n`Setkan kira = 1`\n`while kira <= 5`\n`    Paparkan 'Selamat Pagi'`\n`Tamat`",
    options: { a: "An infinite loop, because the value of `kira` stays at 1", b: "The message `'Selamat Pagi'` is displayed exactly 5 times", c: "The message `'Selamat Pagi'` is displayed only once", d: "A syntax error occurs at the word `Paparkan`" },
    explanation: "There is no instruction `kira = kira + 1` inside the loop body, so `kira` stays at 1 and the condition `kira <= 5` is always true (an infinite loop).",
  },
  "f2-2.1.1-ii-q12": {
    prompt: "This algorithm controls the traffic lights at a junction. What condition causes the repeated light cycle to finally end?",
    options: { a: "When the check finds a faulty light", b: "As soon as the red light has been on for 40 seconds in the first round", c: "After all three colours have been on once", d: "When the green light is on for less than 30 seconds" },
    explanation: "Step 5 checks for a faulty light after every cycle. As long as no light is faulty, the algorithm repeats from step 2. The repetition ends only when there is a faulty light.",
  },
  "f2-2.1.1-ii-q13": {
    prompt: "Farid pushes his little brother's swing again and again until his brother says \"enough\". Why does this situation show a repetition control structure?",
    options: { a: "One condition chooses one of two actions", b: "One condition test is embedded inside another condition test", c: "All the steps are done only once, in order", d: "One step is repeated until a condition is met" },
    explanation: "A repetition control structure is a set of steps that keeps repeating until a condition is met. Here, the step of pushing the swing repeats until his brother says \"enough\".",
  },
  "f2-2.1.1-ii-q14": {
    prompt: "Hana wants her program to print the same sentence 50 times. What is the advantage of using a repetition control structure?",
    options: { a: "All logic errors are repaired automatically", b: "The similar code segment is written only once", c: "The program repeats without testing a condition", d: "The program no longer needs variables" },
    explanation: "With a loop, a set of steps can repeat without writing similar code segments many times. Hana only needs to write the print instruction once inside the loop.",
  },
  "f2-2.1.1-ii-q15": {
    prompt: "One code segment is written inside a loop that repeats 20 times. The programmer wants to improve that code. How many code segments must be changed? Type the number only.",
    explanation: "The repeated code is written only once, inside the loop. So the improvement is made in one code segment only, even though that code runs 20 times.",
  },
  "f2-2.1.1-ii-q16": {
    prompt: "What are the two repetition control structures that are often used in programming?",
    options: { a: "Pseudocode and flowchart", b: "Single selection and two-way selection", c: "Loop and iteration", d: "The `for` loop and the `while` loop" },
    explanation: "The textbook names two repetition control structures that are often used: the `for` loop and the `while` loop. Loop and iteration are words for parts of a repetition, not types of structure.",
  },
  "f2-2.1.1-ii-q17": {
    prompt: "This pseudocode adds all the numbers from 1 to `nom`, like Example 2.3 in the textbook. Which line completes the blank?\n`Setkan kira = 1`\n`Setkan jum = 0`\n`________`\n`    jum = jum + kira`\n`    kira = kira + 1`\n`Paparkan jum`",
    explanation: "The loop must repeat while `kira <= nom` so that the last number, `nom` itself, is added too. With `kira < nom`, the loop stops one number too early.",
  },
  "f2-2.1.1-ii-q18": {
    prompt: "This algorithm uses a `while` loop. What happens right after the user enters the input again in step 4?",
    options: { a: "The loop ends without testing the condition again", b: "The condition in step 2 is tested again", c: "The statement is repeated without testing the condition", d: "The counter is reduced until it becomes zero" },
    explanation: "After step 4, the flow goes back to step 2 and the condition is tested with the new input. If the condition is still true, the statement is repeated. If not, the loop ends.",
  },
  "f2-2.1.1-ii-q19": {
    prompt: "In Example 2.3 in the textbook, `kira` starts at 1 and goes up by 1 at each repeat of `for kira <= nom`. If the user enters 7, what is the value of `kira` when the repetition stops?",
    explanation: "When `kira = 7`, the condition `7 <= 7` is still true, so the loop runs once more and `kira` becomes 8. The condition `8 <= 7` is false, so the repetition stops.",
  },
  "f2-2.1.1-ii-q20": {
    prompt: "The algorithm in Figure 2.15 in the textbook prints each name typed as long as the name is not a blank space. The user types Ali, Siti, Kumar, Mei and then a blank space. How many names are printed?",
    explanation: "Each name is tested before it is printed. Four names meet the condition, but the blank space does not, so the loop stops without printing anything else.",
  },
  "f2-2.1.2-q01": {
    prompt: "This program is supposed to display the multiples of 5 in ascending order from `20` to `50` (`20, 25, 30, 35, 40, 45, 50`), but its display stops at `45`. Tap the ONE line that contains the error!",
    explanation: "When `k` becomes 50, the condition `k < 50` is False, so the loop ends before `50` is displayed. The repetition condition should be `while k <= 50` (Example 2.5 in the textbook: a logic error caused by an incorrect repetition condition).",
  },
  "f2-2.1.2-q02": {
    prompt: "This pseudocode is supposed to calculate the sum of the numbers `1` to `5`. Tap the line that contains the logic error!",
    explanation: "Line 6 subtracts 1 (`bil = bil - 1`), making the value of `bil` 0, -1, -2… so the condition `bil <= 5` is always true (an infinite loop). It should be `bil = bil + 1`.",
  },
  "f2-2.1.2-q03": {
    prompt: "This nested selection pseudocode is supposed to give the grade `'Cemerlang'` for marks `>= 80`, `'Lulus'` for `50..79`, and `'Gagal'` for `< 50`. Tap the wrong line!",
    explanation: "The condition `Jika markah > 80` causes a student who scores exactly `80` to get `'Lulus'` instead of `'Cemerlang'`. It must be written as `Jika markah >= 80`.",
  },
  "f2-2.1.2-q20": {
    prompt: "Sort each situation by its type of error.",
    buckets: { b1: "Syntax error", b2: "Run-time error", b3: "Logic error" },
    cards: { c1: "A keyword of the programming language is spelled wrongly", c2: "The program stops because the computer does not have enough memory", c3: "The program stops because a virus changed the computer's settings", c4: "The condition `>` is written as `<`, so the output is wrong", c5: "Two steps are in the wrong order, so the total displayed is wrong" },
    explanation: "A syntax error breaks the rules of the language, a run-time error stops the program while it runs, and a logic error gives unexpected output.",
  },
  "f2-2.1.2-q05": {
    prompt: "This pseudocode is supposed to print the countdown `5, 4, 3, 2, 1`. Tap the line with the wrong condition!",
    explanation: "At the start `n = 5`, so the condition `n < 1` is immediately False and no numbers are printed at all! The condition should be `while n >= 1`.",
  },
  "f2-2.1.2-q06": {
    prompt: "This pseudocode is supposed to calculate the product `1 × 2 × 3 × 4` (= 24). Tap the initial value line that makes the answer always `0`!",
    explanation: "Starting with `hasil_darab = 0` means that `0 * i` always gives `0`! For a running product, the initial value must be set to `1`.",
  },
  "f2-2.1.2-q21": {
    prompt: "This pseudocode should display the final total only ONCE, but it displays the total in every round. Tap the line that is in the wrong position.",
    explanation: "`Paparkan jumlah` is inside the loop, so it is repeated 5 times. Move it outside the loop, just before `Tamat`.",
  },
  "f2-2.1.2-q08": {
    prompt: "According to page 60 of the textbook, what type of error causes a program to give unexpected output WITHOUT displaying any error message?",
    options: { a: "Logic error", b: "Syntax error", c: "Run-time error", d: "Memory hardware error" },
    explanation: "A logic error comes from a mistake in the order of actions or a wrong condition in the algorithm, and it is the hardest to detect because no error message is displayed.",
  },
  "f2-2.1.2-q19": {
    prompt: "Choose TWO manual techniques used to check the logic in pseudocode and flowcharts.",
    options: { a: "Step through", b: "Renaming all the variables", c: "Copying the pseudocode into a new file", d: "Adding more symbols to the flowchart", e: "Desk check" },
    explanation: "Desk check and step through use sample data to check the logic of each step. Copying, adding symbols or renaming does not check the logic.",
  },
  "f2-2.1.2-q22": {
    prompt: "During a test run, a program stops suddenly because the computer does not have enough memory. Complete the type of error: **____ error**",
    accept: ["run-time"],
    explanation: "A run-time error makes a program stop while it is running. Its causes include not enough memory, viruses and malware.",
  },
  "f2-2.1.2-q11": {
    prompt: "In a repetition flowchart, the flow line for the `Ya` branch after updating the counter is drawn straight to the `TAMAT` symbol instead of turning back to the condition decision symbol. The effect is:",
    options: { a: "The loop is carried out only once and does not repeat (logic error)", b: "The loop repeats without stopping because the condition is not tested again", c: "A syntax error occurs at the MULA (Start) symbol because the flow line is wrong", d: "The flowchart still repeats 10 times correctly" },
    explanation: "Flowing straight to TAMAT (End) makes the loop behave like a single selection structure: the steps inside are carried out at most once. The repetition flow line must turn back up to a point before the condition test symbol so that the condition is evaluated again for the next iteration.",
  },
  "f2-2.1.2-q12": {
    prompt: "Which is the correct definition of an error?",
    options: { a: "A mistake in the process of developing a program", b: "A message displayed every time a program ends", c: "A set of steps that repeats while the condition is true", d: "Sample data entered to check the output" },
    explanation: "An error is a mistake or fault made in the process of developing a program. An error message is only what is displayed for some errors; a logic error, for example, shows no message.",
  },
  "f2-2.1.2-q13": {
    prompt: "In which phase of program development are errors usually identified?",
    options: { a: "Problem analysis phase", b: "Design phase", c: "Testing phase", d: "Documentation phase" },
    explanation: "Errors are usually identified in the testing phase, because this is when the output obtained is compared with the output expected.",
  },
  "f2-2.1.2-q14": {
    prompt: "Siva's program stops suddenly because the settings on his computer have been changed. Which of these could be the cause?",
    options: { a: "A misspelt keyword", b: "A wrong loop condition", c: "A wrong order of steps", d: "A computer virus infection" },
    explanation: "Computer viruses and malware can change the settings on a computer and so cause a runtime error. A spelling mistake leads to a syntax error, while a wrong condition or order leads to a logic error.",
  },
  "f2-2.1.2-q15": {
    prompt: "Aina is in a hurry and writes `>` where it should be `<`. Her output is wrong, but no error message is displayed. What is the main factor behind this type of error?",
    options: { a: "Not enough computer memory", b: "The programmer's carelessness", c: "A computer virus attack", d: "The presence of malware" },
    explanation: "A wrong output with no error message is a sign of a logic error. The textbook states that carelessness is the main factor in logic errors, while memory, viruses and malware are linked to runtime errors.",
  },
  "f2-2.1.2-q16": {
    prompt: "In Example 2.6 in the textbook, Murni has corrected the loop condition in her pseudocode. How does she make sure the pseudocode now gives the output she wants?",
    options: { a: "She waits for a logic error message to be displayed", b: "She adds memory to her computer", c: "She throws away the flowchart she has drawn", d: "She does the desk check once more" },
    explanation: "After a repair, the pseudocode has to be checked again. Murni does the desk check once more and finds that the output stops at 45, as wanted.",
  },
  "f2-2.1.2-q17": {
    prompt: "This pseudocode should add the numbers entered until the user types `0`. When the user types `8` first, the loop does not run at all and a total of `0` is displayed. Tap the line that contains the error!",
    explanation: "With the number 8, the condition `nombor == 0` is false, so the loop is skipped straight away. The condition should be `while nombor != 0`, which repeats as long as the number is not equal to 0.",
  },
  "f2-2.1.2-q18": {
    prompt: "This pseudocode should add the numbers from 1 to `nom`. When `4` is entered, the output wanted is `10`, but the output obtained is `16`. Tap the line that contains the logic error!",
    explanation: "That line adds `nom`, which is 4, at every repeat, so 4 + 4 + 4 + 4 = 16. It should be `jum = jum + kira` so that 1 + 2 + 3 + 4 = 10.",
  },
  "f2-2.1.3-q01": {
    prompt: "Arrange the algorithm for Nadira's chapati-making machine according to the textbook (Figures 2.19 and 2.20), which combines sequence, selection and repetition.",
    steps: { s1: "Start. Prepare the ingredients, put them into the machine and switch on the machine", s2: "Check the ingredients: if there are any, start kneading; if not, display the message 'Sila masukkan bahan' (Please add ingredients)", s3: "Repeat kneading the ingredients until the dough is well mixed", s4: "While there is still dough, keep making chapati", s5: "Dough finished: display the number of chapati produced", s6: "Check the number of chapati: if there are enough, switch off the machine; if not, prepare the ingredients again", s7: "End" },
    explanation: "Preparing the ingredients is a sequence, `While there is still dough` is a repetition, while checking the ingredients and checking the number of chapati are selections (pages 66 and 67).",
  },
  "f2-2.1.3-q18": {
    prompt: "This quiz has 5 questions. The final score is always 0 or 1 even when every answer is correct. Tap the line that is in the wrong position.",
    explanation: "`Setkan skor = 0` is inside the loop, so the score is reset at every question. Put it before the loop starts.",
  },
  "f2-2.1.3-q03": {
    prompt: "Arrange the pseudocode for an ATM machine that allows a maximum of 3 PIN number attempts.",
    steps: { s1: "Start & set cubaan = 1, berjaya = False", s2: "while cubaan <= 3 and berjaya == False:", s3: "    Read pin_pengguna", s4: "    If pin_pengguna == pin_sah, set berjaya = True", s5: "    If not, display 'PIN salah' (Wrong PIN) and set cubaan = cubaan + 1", s6: "If berjaya == True, display the transaction menu; If not, retain the card & End" },
    explanation: "This algorithm combines a `while` loop that has a multiple condition with selection structures inside and after the loop.",
  },
  "f2-2.1.3-q19": {
    prompt: "Arrange the pseudocode that counts how many of 6 numbers entered are even.",
    steps: { s1: "Set genap = 0, i = 1", s3: "    Read nombor", s4: "    If the remainder of nombor ÷ 2 is 0, calculate genap = genap + 1", s5: "    Calculate i = i + 1", s6: "Display genap" },
    explanation: "The starting values are set once before the loop. Inside the loop, the number must be read before it is checked. The result is displayed after the loop ends. The line `i = i + 1` can be anywhere inside the loop.",
  },
  "f2-2.1.3-q05": {
    prompt: "Arrange the steps for producing pseudocode and a flowchart for a complex problem, according to Subtopic 2.1.3 of the textbook.",
    steps: { s1: "Investigation: determine the input needed, the processes involved and the output produced", s2: "Draft the algorithm and review it", s3: "Refine the steps of the algorithm", s4: "Write the pseudocode and draw the flowchart from the refined algorithm" },
    explanation: "Textbook (pages 65 to 67): Step 1 Investigation, Step 2 Draft the algorithm and review it, Step 3 Refine the steps of the algorithm. Only after that is the pseudocode written and the flowchart drawn.",
  },
  "f2-2.1.3-q20": {
    prompt: "Trace this pseudocode. What value of `jumlah` is displayed?",
    explanation: "Only 3, 4 and 5 meet the condition `i > 2`, so 3 + 4 + 5 = 12.",
  },
  "f2-2.1.3-q21": {
    prompt: "Five marks go through this pseudocode one by one. Choose ALL the marks that increase the value of `cemerlang`.",
    explanation: "`cemerlang` increases only when both conditions are true. The mark 80 counts because `>=` means greater than or equal to. The marks 79 and 60 only increase `lulus`.",
  },
  "f2-2.1.3-q17": {
    prompt: "A mathematics game is being built. Sort each task by the control structure it needs.",
    buckets: { b1: "Sequence", b2: "Selection", b3: "Repetition" },
    cards: { c1: "Set the score to 0, then display the game title", c2: "Read the player's name, then display it", c3: "If the answer is correct, add 1 mark", c4: "Display \"Pass\" or \"Fail\" depending on the score", c5: "Give a new question while there is time left", c6: "Count down from 60 to 0" },
    explanation: "Steps done one after another are a sequence, steps that depend on a condition are selection, and steps done many times are repetition. Real problems usually combine all three.",
  },
  "f2-2.1.3-q09": {
    prompt: "In the algorithm for the 60-second mathematics game (Activity 2.4 in the textbook), which combination of control structures is the most accurate?",
    options: { a: "A `while masa_baki > 0` loop with the selection `Jika jawapan == betul` inside it", b: "Only the selection structure `Jika masa == 60` without any repetition loop", c: "A `for 1 hingga 60` loop that adds 1 mark every second without checking the student's answer", d: "A straight sequence structure that displays only one question without repetition" },
    explanation: "The number of questions answered within 60 seconds differs according to the student's speed (`while masa_baki > 0`), while each answer is checked with a selection structure (`Jika jawapan == betul, tambah 1 markah`) inside the loop.",
  },
  "f2-2.1.3-q22": {
    prompt: "Trace this pseudocode. What value of `n` is displayed?",
    explanation: "The value of `n` changes from 10 to 7, then 4. The condition `4 > 4` is false, so the loop stops and 4 is displayed.",
  },
  "f2-2.1.3-q11": {
    prompt: "The Computer Club wants to build a complex charity sale program. The teacher advisor says, \"Start with a plan for the solution first.\" What does the teacher mean?",
    options: { a: "Build an algorithm", b: "Write a code segment", c: "Collect error messages", d: "Prepare sample data" },
    explanation: "Every solution to a problem starts with a plan, and that plan is the algorithm. Code, sample data and error messages only come after the algorithm exists.",
  },
  "f2-2.1.3-q12": {
    prompt: "A user puts money into a vending machine and chooses a drink. The machine checks the amount, works out the change, then gives out the drink and the change. In the investigation step, what is the **input** of this machine?",
    options: { a: "The drink and the user's change", b: "Checking the amount of money", c: "The money and the choice of drink", d: "Working out the change" },
    explanation: "Input is what is needed and put in before the machine works: the money and the choice of drink. Checking and calculating are processes, while the drink and the change are the output.",
  },
  "f2-2.1.3-q13": {
    prompt: "A library program reads the date a book is returned, works out the number of days late, then displays the total fine. What is the **output** wanted?",
    options: { a: "The date the book is returned", b: "Working out the days late", c: "The name of the borrowed book", d: "The total fine" },
    explanation: "Output is the result wanted at the end of the algorithm: the total fine displayed. The date is the input and working out the days late is the process.",
  },
  "f2-2.1.3-q14": {
    prompt: "Arrange the pseudocode for a school donation fund that collects donations until the total reaches at least RM100. Donation values that are not valid are not added.",
    steps: { s1: "Start and set jumlah = 0", s3: "    Read derma", s4: "    If derma > 0, calculate jumlah = jumlah + derma", s5: "    Otherwise, display 'Derma tidak sah' (Donation not valid)", s6: "Display 'Sasaran dicapai' (Target reached) and End" },
    explanation: "A `while` loop is used because the number of donors is not known. The selection inside the loop makes sure only valid donations are added, and the closing message is displayed after the loop stops.",
  },
  "f2-2.1.3-q15": {
    prompt: "In the algorithm for making capati (page 66 of the textbook), the dough is finished but there are not enough capati yet. What must happen next?",
    options: { a: "The machine is switched off and the algorithm ends at once", b: "New ingredients are put in and the process is repeated", c: "The machine keeps making capati without any dough", d: "The number of capati is displayed until there are enough" },
    explanation: "Checking the number of capati is a selection that controls the big repetition. If there are not enough, new ingredients are prepared and put in, and the whole process is repeated.",
  },
  "f2-2.1.3-q16": {
    prompt: "Study this combined pseudocode:\n`Setkan kira = 1`\n`Setkan mata = 0`\n`for kira <= 6`\n`    Jika kira < 3`\n`        mata = mata + 2`\n`    Jika tidak`\n`        mata = mata + 5`\n`    kira = kira + 1`\n`Paparkan mata`\nWhat output is displayed?",
    explanation: "For `kira` 1 and 2, the points go up by 2 each time (4 points). For `kira` 3, 4, 5 and 6, the points go up by 5 each time (20 points). The total is 24.",
  },
  "f2-3.1-b19": {
    prompt: "Door 1: Sort each Python expression by the data type of its result.",
    explanation: "`//` and `**` with whole numbers give an `int`. Comparisons and `not` give a `bool`. `\"7\" + \"5\"` joins text into `\"75\"`, so the result is a `str`.",
  },
  "f2-3.1-b02": {
    prompt: "Door 2: Arrange the lines of Python code to calculate the surface area of a circle using the constant `pi = 3.142` and a radius input by the user, rounded to 2 decimal places.",
    explanation: "Set the constant `pi` and read `jejari` as a `float` (these two lines can be swapped), calculate `luas = pi * (jejari ** 2)`, then display the rounded result `round(luas, 2)`.",
  },
  "f2-3.1-b03": {
    prompt: "Door 3: Click the line that causes a **run-time error** as soon as the program is executed.",
    explanation: "`float(\"Masukkan harga: RM \")` tries to convert the prompt text to a decimal number and triggers a `ValueError` before the user has a chance to type anything. The correct arrangement is `float(input(\"Masukkan harga: RM \"))`.",
  },
  "f2-3.1-b04": {
    prompt: "Door 4: Click the line that contains a **syntax error** in a variable identifier.",
    explanation: "Line 2 writes `yuran seorang` with a space in the variable name, which breaks the syntax rules for Python identifiers.",
  },
  "f2-3.1-b05": {
    prompt: "Door 5: How many characters are there in the string value `\"ASK T2\"`?",
    explanation: "\"ASK\" (3 characters) + space (1 character) + \"T2\" (2 characters) = 6 characters.",
  },
  "f2-3.1-b06": {
    prompt: "Door 6: Given `m = 29` and `n = 6`. What is the value of `(m // n) + (m % n)`?",
    explanation: "`29 // 6 = 4` (whole number quotient) and `29 % 6 = 5` (remainder). So `4 + 5 = 9`.",
  },
  "f2-3.1-b07": {
    prompt: "Door 7: Given `skor = 85` and `hadir_penuh = False`. What is the output of:\n\n`print(skor >= 80 and not hadir_penuh)`",
    explanation: "`skor >= 80` is `True`, and `not hadir_penuh` (`not False`) is also `True`. So `True and True` produces `True`.",
  },
  "f2-3.1-b08": {
    prompt: "Door 8: What is the output of `print(2 ** 5 - 10)`?",
    explanation: "`2 ** 5` is calculated first, giving `32`, then `32 - 10 = 22`.",
  },
  "f2-3.1-b09": {
    prompt: "Door 9: Which of the following identifiers is VALID for use in Python? The underscore `_` is allowed, as in `jum_buku` in the textbook code.",
    explanation: "`markah_ujian_1` starts with a letter and contains only letters, digits and underscores `_`.",
  },
  "f2-3.1-b10": {
    prompt: "Door 10: What type of error is it if a programmer writes the formula `luas_segi_tiga = tapak * tinggi` (forgetting to divide by 2)?",
    options: { a: "Syntax error", b: "Run-time error", c: "Logic error", d: "Hardware error" },
    explanation: "The syntax is valid and there is no interruption at run time, but the wrong mathematical formula makes the area output inaccurate, which is a logic error.",
  },
  "f2-3.1-b11": {
    prompt: "Door 11: If the user enters `\"7\"` for `x = input(\"Nilai: \")`, what is the result of `print(x * 3)` in Python?",
    options: { d: "Run-time error" },
    explanation: "Since `x` is the string `\"7\"` (without `int()`), the string multiplication `\"7\" * 3` repeats the character three times to become `\"777\"`.",
  },
  "f2-3.1-b12": {
    prompt: "Gate 12: Match each term with its meaning.",
    pairs: { p1: { left: "Boolean expression", right: "A comparison used as a conditional statement" }, p2: { left: "Index number", right: "The number inside `[ ]` for a string" }, p3: { left: "Identifier", right: "The label given to a variable" }, p4: { left: "Interface medium (perantaraan)", right: "The medium of communication between people and computers" }, p5: { left: "Error", right: "A mistake made while developing a program" } },
    explanation: "A boolean expression gives True or False, so it is suitable as the condition of a control structure. The other four terms describe strings, variables, IMK and mistakes in code.",
  },
  "f2-3.1-b13": {
    prompt: "Gate 13: The discount is 15%, but the payment displayed is negative. Click the line with the **logic error** where a whole number is used in place of a decimal number.",
    explanation: "15% must be written as a decimal number, `kadar = 0.15`. With the value 15, the discount becomes 15 times the price.",
  },
  "f2-3.1-b14": {
    prompt: "Gate 14: Given `x = 8` and `y = 5`. Choose ALL the expressions with the value `True`.",
    explanation: "8 % 5 gives the remainder 3, while 8 // 5 gives 1. `and` needs both conditions to be true, but `or` needs only one.",
  },
  "f2-3.1-b15": {
    prompt: "Gate 15: What is the output of this code segment?\n\n```python\nkata = \"PYTHON\"\nbil = len(kata)\nprint(bil * 2)\n```",
    explanation: "`len(kata)` gives 6 because `PYTHON` has six characters. The last line multiplies it by 2, so 12 is displayed.",
  },
  "f2-3.1-b16": {
    prompt: "Gate 16: Sort each mistake by the type of error it causes.",
    buckets: { sintaks: "Syntax error", larian: "Runtime error", logik: "Logic error" },
    cards: { c1: "A colon is left out", c2: "The word `while` is spelt `whlie`", c3: "Accessing a file that does not exist", c4: "Dividing a number by zero", c5: "Using `+` when `-` is needed", c6: "Calling a different variable that already exists" },
    explanation: "A syntax error breaks the rules of the language, a runtime error stops the program suddenly, and a logic error gives wrong output with no error message.",
  },
  "f2-3.1-b17": {
    prompt: "Gate 17: Amira types a new code segment in IDLE Python and it contains one syntax error. Arrange her actions from starting to type until the output is tested.",
    steps: { s1: "Type the code segment in a new document", s2: "Save the file with the Save As menu", s3: "Click Run Module and read the syntax error message shown", s4: "Check the code line by line to find the error", s5: "Fix the error and run the code again", s6: "Enter sample data and check the output" },
    explanation: "The error message appears only after the code is run, and the error must be fixed before the output can be tested. Sample data is used last, to find logic errors.",
  },
  "f2-3.1-b18": {
    prompt: "Gate 18: This code has a logic error. Do a desk check with the sample data given. What value does the code **actually display**?\n\n```python\njum_pensel = 5\njum_pen = 4\njum_pemadam = 2\njum_pembaris = 6\njum_kos = jum_pensel + jum_pen + jum_pemadam * jum_pembaris\nprint(jum_kos)\n```",
    explanation: "Multiplication is done first: 2 * 6 = 12, then 5 + 4 + 12 = 21. The true total cost is 17, so the desk check shows that `*` should be `+`.",
  },
  "f2-3.1.1-q01": {
    prompt: "Separate each of the following data values according to its main data type in programming.",
    explanation: "An integer is a whole number without a decimal point (-25, 0), a double/float has a decimal point (3.142, -1.5), a string is enclosed in quotation marks, and a boolean has only the values True or False.",
  },
  "f2-3.1.1-q02": {
    prompt: "Classify the following examples of data use into the three main classes of data types according to Figure 3.2 of the textbook.",
    buckets: { nombor: "Numbers (Integer / Double)", teks: "Text (Char / String)", logik: "Logical Values (Boolean)" },
    cards: { c1: "Number of students in the class: 32", c2: "Price of a plate of nasi lemak: 3.50", c3: "Single examination grade: 'A'", c4: "School name: \"SMK Seri Indah\"", c5: "Test pass status: True", c6: "State of the traffic light being on: False" },
    explanation: "Data types are classified into three main branches: Numbers (integer & double), Text (char & string), and Logical Values (boolean True/False).",
  },
  "f2-3.1.1-q03": {
    prompt: "Separate the following Python built-in functions according to the purpose of their data conversion or processing.",
    buckets: { bulat: "Whole Number", perpuluhan: "Decimal Number", rentetan: "Character String (String)" },
    explanation: "int() converts a value to an integer, float() and round(..., 2) process decimal numbers, while str() and join() produce a character string (string).",
  },
  "f2-3.1.1-q17": {
    prompt: "Sort each of the following characters (`char`) into Letter, Digit or Symbol.",
    buckets: { b1: "Letter", b2: "Digit", b3: "Symbol" },
    explanation: "The `char` data type stores one character only. The character can be a letter, a digit or a symbol.",
  },
  "f2-3.1.1-q05": {
    prompt: "Separate the following Python declaration statements according to the data type of the value held by the variable.",
    explanation: "berat = float(45) produces 45.0 (float), while \"43000\" is enclosed in quotation marks, so its data type is string (str) even though its characters are all digits.",
  },
  "f2-3.1.1-q06": {
    prompt: "How many characters are there in the string value `\"SAYA BIJAK\"` in Python?",
    options: { a: "9 characters", b: "10 characters", c: "2 characters", d: "12 characters" },
    explanation: "\"SAYA\" (4) + space (1) + \"BIJAK\" (5) = 10 characters. A space inside a string is also counted as one character.",
  },
  "f2-3.1.1-q07": {
    prompt: "What output is displayed by the following Python code segment?\n\n```python\nberat = float(45)\nprint(berat)\n```",
    explanation: "The function float(45) converts the whole number 45 to the decimal value 45.0.",
  },
  "f2-3.1.1-q08": {
    prompt: "In the Python programming language, how are the two logical values of the boolean data type written correctly?",
    options: { a: "true and false", b: "TRUE and FALSE", c: "True and False", d: "Benar and Palsu" },
    explanation: "Python is case-sensitive: boolean values must be written with a capital first letter, that is True (1) and False (0).",
  },
  "f2-3.1.1-q09": {
    prompt: "What is the output of the Python statement `print(\"*\".join(\"KOD\"))`?",
    explanation: "The join() function inserts the character '*' between each character in the string 'KOD', producing K*O*D.",
  },
  "f2-3.1.1-q10": {
    prompt: "Which data type is most suitable for storing the measurement of a circle's radius in metres, such as `1.75`, in an accurate mathematical calculation?",
    options: { d: "Char (character)" },
    explanation: "Double or float represents numbers that have a fractional part/decimal point so that mathematical calculations are more accurate.",
  },
  "f2-3.1.1-q11": {
    prompt: "According to the textbook, double and float represent numbers with a decimal point. Sort each feature under the right data type.",
    cards: { c1: "64 bits of memory are set aside", c2: "32 bits of memory are set aside", c3: "Not supported by Python", c4: "Used by Python for decimal numbers", c5: "Its bits are split into 1, 11 and 52", c6: "Its bits are split into 1, 8 and 23" },
    explanation: "The difference between double and float is the memory they use: double takes 64 bits (1 + 11 + 52) and float takes 32 bits (1 + 8 + 23). Python does not support double, so it uses float for numbers with a decimal point.",
  },
  "f2-3.1.1-q12": {
    prompt: "Which programming language does **not** have the char data type and represents all characters with string?",
    explanation: "C, C++, C# and Java recognise the char data type. Python has no char, so even a single character is stored as a string.",
  },
  "f2-3.1.1-q13": {
    prompt: "What is the output of this Python code segment?\n\n```python\nkata = \"KOMPUTER\"\nprint(kata[4])\n```",
    explanation: "The number inside `[ ]` is the index number. Index 4 refers to the fifth character, not the fourth, so the result is `U`.",
  },
  "f2-3.1.1-q14": {
    prompt: "The boolean logic values are often called `0` and `1`. Given `x = 13`, sort each boolean expression by its logic value.",
    buckets: { satu: "Value 1", sifar: "Value 0" },
    explanation: "Value 1 stands for True and value 0 stands for False. Replace `x` with 13, then decide whether each comparison is true or false.",
  },
  "f2-3.1.1-q15": {
    prompt: "Aiman has `nama = \"Siti Aminah\"`. Which statement displays the **number of characters** in `nama`?",
    explanation: "The `len()` function counts the characters in a string. If `len(nama)` is placed inside quotation marks, that text itself is displayed.",
  },
  "f2-3.1.1-q16": {
    prompt: "Why is a data type set when a variable is declared?",
    options: { a: "So the value of the variable can never be changed again", b: "So the program can run without any logic error", c: "So the program can identify what the variable is used for", d: "So the user can see the value of the variable on the screen" },
    explanation: "The data type tells the program what a variable is used for and lets it be stored in memory effectively.",
  },
  "f2-3.1.1-q18": {
    prompt: "Match each Python expression with its result.",
    explanation: "`len()` counts characters, `int()` changes text into a whole number, `[0]` takes the first character, and `str()` changes a number into text.",
  },
  "f2-3.1.2-q01": {
    prompt: "Choose ALL the variable identifier names that are VALID according to the naming rules in Python. The underscore `_` is allowed, as in `jum_buku` in the textbook code.",
    explanation: "A variable name can contain letters, digits and underscores (_), but it must NOT start with a number (2murid) and must NOT have a space (nama penuh).",
  },
  "f2-3.1.2-q02": {
    prompt: "Choose ALL the values that should be declared as CONSTANTS (fixed values) in a program.",
    options: { a: "The value of Pi (3.142) in calculating the area of a circle", b: "The test marks entered by each student", c: "The number of days in a week (7)", d: "The total price of customers' purchases, which keeps changing" },
    explanation: "A constant stores a fixed value that does not change throughout the execution of the program, such as Pi = 3.142 and the number of days in a week = 7.",
  },
  "f2-3.1.2-q03": {
    prompt: "Choose ALL the identifier names that are NOT VALID (will trigger a syntax error) in Python. The underscore `_` is allowed, as in `jum_buku` in the textbook code.",
    explanation: "'kos tetap' contains a space while '1st_skor' starts with a number digit; both break the rules for identifiers.",
  },
  "f2-3.1.2-q04": {
    prompt: "Choose ALL the statements that are TRUE about variables in computer programming.",
    options: { a: "It is a computer memory storage space labelled with an identifier", b: "Its value can change or be updated during the execution of the program", c: "Its value stays fixed and is not allowed to change while the program runs", d: "It is declared in Python using the equals sign (=)" },
    explanation: "A variable is memory storage labelled with an identifier that is assigned with the '=' sign, and its value can be manipulated/changed by the program.",
  },
  "f2-3.1.2-q05": {
    prompt: "Choose ALL the values that are suitable to be made VARIABLES in a school canteen payment counter application.",
    options: { a: "The name of the food chosen by the student", b: "The quantity of plates bought", c: "The mathematical value Pi = 3.142", d: "The total payment that has to be settled" },
    explanation: "The food name, the quantity and the total payment differ for each user transaction, so all three are variables.",
  },
  "f2-3.1.2-q06": {
    prompt: "Choose ALL the best practices when naming variable identifiers.",
    options: { a: "Using a name that describes the value held (for example `luas_bulatan`)", b: "Using an underscore `_` to replace the space between words", c: "Starting every identifier with a digit so that it is easy to arrange", d: "Placing special symbols such as `@` or `$` in the middle of the identifier" },
    explanation: "An identifier name should be meaningful and use an underscore (_) to separate words without spaces or other special symbols. The rules on page 91 of the textbook mention only letters and digits, but the textbook's own code uses underscores, for example `jum_buku` (page 110).",
  },
  "f2-3.1.2-q07": {
    prompt: "In the Python statement `nama = str(\"Daniel\")`, what is the role of the word `nama`?",
    options: { a: "The data type of the value Daniel", b: "The identifier of the variable", c: "The constant value that is stored", d: "The string conversion function" },
    explanation: "Referring to Figure 3.9 in the textbook, 'nama' is the identifier of the variable, 'str' is the data type, and 'Daniel' is the value stored.",
  },
  "f2-3.1.2-q08": {
    prompt: "What is the main difference between a variable and a constant in a code segment?",
    options: { a: "A constant is not stored in the computer's memory while a variable is stored", b: "The value of a variable can be changed during the execution of the program, while the value of a constant stays fixed", c: "A constant can only store text, while a variable only stores numbers", d: "A variable does not need an identifier in the code segment" },
    explanation: "Both are stored in the computer's memory, but the value of a variable can change while the value of a constant stays the same throughout the execution of the program.",
  },
  "f2-3.1.2-q09": {
    prompt: "What is the final output of the following Python code segment?\n\n```python\nmarkah = 65\nmarkah = 82\nprint(markah)\n```",
    explanation: "When the variable `markah` is assigned the new value 82, the original value 65 is replaced by 82 in memory storage.",
  },
  "f2-3.1.2-q10": {
    prompt: "Why does the statement `jumlah kos = 25.50` produce a syntax error in Python?",
    options: { a: "The value 25.50 is not an integer", b: "The identifier name `jumlah kos` contains a space", c: "The `=` sign is not allowed in Python", d: "Lowercase letters are not allowed in an identifier" },
    explanation: "A variable name cannot contain a space; it should be written like `jumlah_kos = 25.50`.",
  },
  "f2-3.1.2-q11": {
    prompt: "Which symbol is used to assign (set) a value to a variable in Python?",
    explanation: "The single equals sign (=) is the assignment operator for setting a value to a variable identifier.",
  },
  "f2-3.1.2-q12": {
    prompt: "In the code segment that calculates the area of a circle, `pi = 3.142` followed by `luas = pi * jejari * jejari`, which identifier acts as a constant?",
    options: { d: "There is no constant" },
    explanation: "The value of pi (3.142) is a mathematical constant that stays fixed for any radius measurement entered.",
  },
  "f2-3.1.2-q13": {
    prompt: "A ticket sales program uses the number of tickets in many calculations. Why should this number be stored in the variable `bil_tiket`?",
    options: { a: "The data does not need to be stored in computer memory", b: "The data will appear on the screen automatically", c: "The data does not need any identifier", d: "The program needs to use the data many times" },
    explanation: "A variable stands for data that must be used many times. The program only has to refer to the identifier `bil_tiket` each time it needs the number.",
  },
  "f2-3.1.2-q14": {
    prompt: "When a variable is declared, computer memory is reserved based on what?",
    options: { a: "The length of its identifier", b: "The data type of the variable", c: "The number of lines in the code", d: "The size of the user's computer screen" },
    explanation: "Memory is reserved based on the data type given. For example, a double needs 64 bits but a float needs 32 bits.",
  },
  "f2-3.1.2-q15": {
    prompt: "What sets aside the place and fixes the size of memory for a variable?",
    options: { a: "User", b: "Monitor", c: "Interpreter", d: "Keyboard" },
    explanation: "The interpreter sets aside the place and fixes the size of the memory when a variable is declared. The user does not have to do it.",
  },
  "f2-3.1.2-q16": {
    prompt: "Based on Jadual 3.4, choose ALL the features of a **constant**.",
    options: { a: "No standard value", b: "Has a standard value", c: "Its value can change", d: "The programmer does not need to remember its label and value", e: "Its value is fixed and does not change" },
    explanation: "A constant has a fixed, standard value, so the programmer does not need to remember its label and value. The other two features belong to a variable.",
  },
  "f2-3.1.2-q17": {
    prompt: "The variable `mata` has been given the value `10`. Choose ALL the Python statements that **change** the value stored in `mata`.",
    explanation: "Only the `=` sign gives a new value to a variable. `print()` only displays a value, and `==` only compares values.",
  },
  "f2-3.1.2-q18": {
    prompt: "Most constant values for calculations are kept in the support library of a programming language. When can these values be used?",
    options: { a: "After the support library is activated", b: "After the program has finished running", c: "After the user types in the value", d: "After all the variables are deleted" },
    explanation: "Constant values such as pi are ready in the support library. The library must be activated first before its values are used.",
  },
  "f2-3.1.2-q19": {
    prompt: "A library program sets `nama_sekolah = \"SMK Bukit Jaya\"`, which always stays the same. `nama_murid` changes with each borrower. Which statement is correct?",
    options: { a: "`nama_sekolah` is a constant, `nama_murid` is a variable", b: "`nama_sekolah` is a variable, `nama_murid` is a constant", c: "Both are constants because their data type is string", d: "Both are variables because their data type is string" },
    explanation: "A string can be a variable or a constant. What decides it is whether its value changes, not its data type.",
  },
  "f2-3.1.2-q20": {
    prompt: "Variable names should normally be easy to understand. Why are names that are **hard to recognise** sometimes used?",
    options: { a: "So that the code runs faster", b: "So that the value of the variable becomes fixed", c: "So that hackers find the code hard to read", d: "So that syntax errors will not happen" },
    explanation: "Names that are hard to recognise make it difficult for hackers to read the code segment. They do not change the value or the speed of the program.",
  },
  "f2-3.1.2-q21": {
    prompt: "This code gives an error because one variable name is not valid. Tap the line that declares that name.",
    explanation: "A variable name cannot start with a digit. Names such as `jejari` or `jejari2` are valid.",
  },
  "f2-3.1.3-i-q01": {
    prompt: "Complete the name of the Python function for receiving keyboard data from the user:\n\n`nama = ____(\"Masukkan nama anda: \")`",
    explanation: "The `input` function is used in Python to read user input through the keyboard. The brackets are already in the code, so type only the name of the function.",
  },
  "f2-3.1.3-i-q02": {
    prompt: "Complete the name of the Python function for displaying information on the computer screen:\n\n`____(\"Selamat datang,\", nama)`",
    explanation: "The print() function is the standard output function in Python 3 for displaying text or variable values on the screen.",
  },
  "f2-3.1.3-i-q03": {
    prompt: "Complete the data type conversion function so that the age entered is stored as a whole number (integer):\n\n`umur = ____(input(\"Masukkan umur anda: \"))`",
    explanation: "By default input() returns the string data type. The int() function converts the string of digits to an integer.",
  },
  "f2-3.1.3-i-q04": {
    prompt: "Complete the data type conversion function so that the height measurement in metres (for example `1.62`) is stored as a decimal number:\n\n`tinggi = ____(input(\"Masukkan tinggi (m): \"))`",
    explanation: "In Python, the general syntax float() is used to convert string input to a decimal number.",
  },
  "f2-3.1.3-i-q05": {
    prompt: "The user types `5` followed by `3` for the following code:\n\n```python\na = input(\"Nombor 1: \")\nb = input(\"Nombor 2: \")\nprint(a + b)\n```\nWhat output appears on the screen?",
    explanation: "Without the int() function, the variables a and b are strings ('5' and '3'). The '+' operator joins the two strings into '53' and not 8!",
  },
  "f2-3.1.3-i-q06": {
    prompt: "What output is displayed by the following code segment?\n\n```python\nskor = 95\nprint(\"skor\")\n```",
    accept: ["skor (score)"],
    explanation: "Placing double quotation marks on `\"skor\"` makes Python print the literal word `skor`, not the value of the variable, `95`. Printing a variable does not need quotation marks.",
  },
  "f2-3.1.3-i-q07": {
    prompt: "In the context of Human-Computer Interaction (HCI), what is the main role of the `input()` and `print()` functions?",
    options: { a: "To be the medium of communication between the user and the computer", b: "To physically increase the processing speed of the computer's memory chip", c: "To remove all logic errors in the program automatically", d: "To convert all variables to constants" },
    explanation: "Referring to Figure 3.10 in the textbook, the input and output functions are an interactive method in HCI so that the messages sent and received are understood by both humans and computers.",
  },
  "f2-3.1.3-i-q08": {
    prompt: "Which line of Python code is CORRECT for reading a food price with a decimal point from the user?",
    explanation: "The input() function must be carried out first on the inside to get the user's text, and then wrapped with float(...) on the outside.",
  },
  "f2-3.1.3-i-q09": {
    prompt: "Which `print()` statement displays the text `Umur saya: 14 tahun` if `umur = 14`?",
    explanation: "In the print() function, each argument is separated by a comma (,) and the variable name `umur` is written without quotation marks.",
  },
  "f2-3.1.3-i-q10": {
    prompt: "Arrange the following lines of Python code so that they ask the user to enter a name and year of birth, calculate the age in the year 2026, and display the result.",
    explanation: "`nama` must be read first because the prompt for the year of birth uses the variable `nama`. Next `tahun_lahir` is read and converted to int, the age is calculated, and finally the output is displayed using print().",
  },
  "f2-3.1.3-i-q11": {
    prompt: "Arrange the following lines of Python code to receive the length and width of a rectangle in centimetres (decimal) and display its area.",
    explanation: "Both inputs, length and width (in any order), need to be received and converted to float before the area multiplication and the output printing are done.",
  },
  "f2-3.1.3-i-q12": {
    prompt: "Human Computer Interaction (IMK) involves computer factors and human factors. Which of these is a **computer factor**?",
    options: { a: "Cognitive psychology", b: "Operating system", c: "Communication theory", d: "Human feelings" },
    explanation: "Computer factors include computer graphics techniques, the operating system, programming languages and the development environment. The other three options are about people.",
  },
  "f2-3.1.3-i-q13": {
    prompt: "Before building an application, Puan Laila studies whether users feel satisfied when using a computer. Which aspect of IMK is she studying?",
    options: { a: "Computer factor", b: "Programming language", c: "Output function", d: "Human factor" },
    explanation: "Satisfaction in using a computer is a human feeling. It therefore belongs to the human factors.",
  },
  "f2-3.1.3-i-q14": {
    prompt: "In IMK, the interface, colour and user-friendly graphic design are examples of what?",
    options: { a: "Interpreter", b: "Sensory perception", c: "Constant", d: "Interface medium (perantaraan)" },
    explanation: "The interface medium (perantaraan) helps communication between people and computers to happen correctly and accurately.",
  },
  "f2-3.1.3-i-q19": {
    prompt: "Which Python line displays `Nama: ` to the user and stores the typed text in the variable `nama`?",
    explanation: "`input()` displays the message in the brackets and receives the typed text. The `=` sign stores that text in `nama`. `print()` only displays output.",
  },
  "f2-3.1.3-i-q16": {
    prompt: "Type the full output of this code segment:\n\n```python\nwang = 50\nbelanja = 38\nbaki = wang - belanja\nprint(\"Baki:\", baki)\n```",
    explanation: "The text inside quotation marks is displayed as written. `baki` has no quotation marks, so its value, 12, is displayed.",
  },
  "f2-3.1.3-i-q17": {
    prompt: "Arrange the lines of Python code so that the program asks for a distance in kilometres, converts it to metres, rounds the answer and displays it.",
    explanation: "The data is received with `input()` first, then converted and rounded. `print()` comes last because the result must be calculated before it is displayed.",
  },
  "f2-3.1.3-i-q18": {
    prompt: "Besides the keyboard, through what can a user enter information into a program?",
    options: { a: "Printer", b: "Touch screen", c: "Speaker", d: "Projector" },
    explanation: "Input can come from the keyboard, mouse clicks, a touch screen, movement or the Internet. The other three options are output devices.",
  },
  "f2-3.1.3-ii-q01": {
    prompt: "Given `a = 5` and `b = 10` (Table 3.7 in the textbook). What is the output of `print(a == b)`?",
    explanation: "5 is not equal to 10, so the comparison expression `a == b` returns the boolean value `False`.",
  },
  "f2-3.1.3-ii-q02": {
    prompt: "Given `a = 5` and `b = 10`. What is the output of `print(a != b)`?",
    explanation: "The `!=` operator checks whether the values of two operands are NOT equal. Since 5 != 10, the result is `True`.",
  },
  "f2-3.1.3-ii-q03": {
    prompt: "Given `markah = 80`. What is the output of `print(markah >= 80)`?",
    explanation: "The `>=` operator means greater than OR equal to. Since 80 is equal to 80, the result is `True`.",
  },
  "f2-3.1.3-ii-q04": {
    prompt: "Given `umur = 14`. What is the output of `print(umur < 14)`?",
    explanation: "14 is not less than 14 (it is equal to 14), so `14 < 14` returns `False`.",
  },
  "f2-3.1.3-ii-q05": {
    prompt: "Given `x = 12` and `y = 3 * 4`. What is the output of `print(x <= y)`?",
    explanation: "The value of y is 12. The expression `12 <= 12` is true (`True`) because 12 is equal to 12.",
  },
  "f2-3.1.3-ii-q06": {
    prompt: "Complete the comparison operator to check whether the variable `baki` is equal to zero:\n\n`baki ____ 0`",
    explanation: "The `==` operator is used to compare whether two values are equal, while `=` is value assignment.",
  },
  "f2-3.1.3-ii-q07": {
    prompt: "Given `suhu = -2` and `takat_beku = 0`. What is the output of `print(suhu > takat_beku)`?",
    explanation: "The negative number -2 is smaller than 0, so `-2 > 0` returns `False`.",
  },
  "f2-3.1.3-ii-q08": {
    prompt: "What is another name for comparison operators in programming according to the Form 2 ASK textbook?",
    options: { a: "Relational operators", b: "Assignment operators", c: "Exponent operators", d: "String functions" },
    explanation: "Comparison operators are also known as relational operators because they compare the relationship between the left and right values.",
  },
  "f2-3.1.3-ii-q09": {
    prompt: "What is the data type of the result returned by every expression that uses a comparison operator?",
    explanation: "The result of a comparison relationship is always a boolean logical value, that is True or False.",
  },
  "f2-3.1.3-ii-q10": {
    prompt: "Which comparison expression produces the value `True` when `p = 15` and `q = 15`?",
    explanation: "When both operands have the value 15, only `p == q` (as well as `>=` and `<=`) has the value `True`.",
  },
  "f2-3.1.3-ii-q11": {
    prompt: "A student writes `if markah = 100:` to check for full marks. Why is this line wrong?",
    options: { a: "The student wrote the assignment operator `=`, not `==`", b: "The number 100 must be placed inside quotation marks", c: "Python does not support three-digit numbers in a condition", d: "A colon is not allowed after the condition" },
    explanation: "`=` is the assignment operator. To check for equality in a conditional statement, the comparison operator `==` must be used: `if markah == 100:`.",
  },
  "f2-3.1.3-ii-q12": {
    prompt: "For the discount eligibility condition for children aged **12 years and below**, which expression is the most accurate?",
    explanation: "The phrase '12 years and below' includes the age of 12 itself, so the operator `<=` (less than or equal to) is used.",
  },
  "f2-3.1.3-ii-q13": {
    prompt: "There are six comparison operators. Four of them are `==`, `!=`, `>` and `<`. What are the other **two**?",
    options: { a: "`and` and `or`", b: "`+` and `-`", c: "`>=` and `<=`", d: "`=` and `%`" },
    explanation: "The six comparison operators are `==`, `!=`, `>`, `<`, `>=` and `<=`. The `=` sign gives a value, while `and` and `or` are logic operators.",
  },
  "f2-3.1.3-ii-q21": {
    prompt: "Given `a = 7` and `b = 4`. Sort each Python expression by its value.",
    explanation: "`!=` means not equal to. `7 != 4` is `True`, but `7 != 7` is `False`. The operators `<=` and `>=` are also true when both values are equal.",
  },
  "f2-3.1.3-ii-q15": {
    prompt: "A water pump is switched on when the water level is **less than** 20 cm. Complete the comparison operator:\n\n`paras ____ 20`",
    explanation: "The `<` operator gives true only when the left operand is less than the right operand. `<=` would also be true when the level is exactly 20 cm.",
  },
  "f2-3.1.3-ii-q16": {
    prompt: "Given `tinggi = 150`. What is the output of `print(150 > tinggi)`?",
    explanation: "The `>` operator is true only when the left operand is larger. Here both operands are 150, so the result is `False`.",
  },
  "f2-3.1.3-ii-q17": {
    prompt: "Given `p = 9` and `q = 4`. Which expression gives the value `False`?",
    explanation: "9 is neither less than nor equal to 4, so `p <= q` is `False`. The other three expressions are true when the values are put in.",
  },
  "f2-3.1.3-ii-q18": {
    prompt: "A theme park visitor must be **at least** 120 cm tall to ride the Ferris wheel. Which condition is right?",
    explanation: "At least 120 means 120 or more, so `>=` is used. `>` would turn away a visitor who is exactly 120 cm tall.",
  },
  "f2-3.1.3-ii-q19": {
    prompt: "What is the output of this code segment?\n\n```python\nbaki = 30 - 12\nprint(baki == 18)\n```",
    explanation: "`baki` stores 30 - 12 = 18. Both operands are 18, so `==` gives `True`.",
  },
  "f2-3.1.3-ii-q20": {
    prompt: "Farid wants to check for marks **less than** 60, but he writes `60 < markah`. What happens?",
    options: { a: "The expression is true for marks below 60", b: "The expression sets the mark to 60", c: "The expression is true only when the mark is 60", d: "The expression is true for marks above 60" },
    explanation: "The operator compares the left operand with the right operand. `60 < markah` means 60 is less than the mark, so the mark is above 60.",
  },
  "f2-3.1.3-iii-q01": {
    prompt: "Based on Table 3.8 in the textbook, given `a = True` and `b = False`. What is the output of `print(a and b)`?",
    explanation: "The `and` (AND) operator becomes `True` only if BOTH operands are `True`. Since `b` is `False`, the result is `False`.",
  },
  "f2-3.1.3-iii-q02": {
    prompt: "Given `a = True` and `b = False`. What is the output of `print(a or b)`?",
    explanation: "The `or` (OR) operator becomes `True` if EITHER ONE or both operands are `True`.",
  },
  "f2-3.1.3-iii-q03": {
    prompt: "Given `a = True` and `b = False`. What is the output of `print(not (a and b))`?",
    explanation: "The value in the brackets `(a and b)` is `False`. The `not` operator inverts `False` to `True`.",
  },
  "f2-3.1.3-iii-q04": {
    prompt: "Given `x = 8` and `y = 3`. What is the output of `print(x > 5 and y > 5)`?",
    explanation: "`x > 5` is `True`, but `y > 5` (3 > 5) is `False`. So `True and False` produces `False`.",
  },
  "f2-3.1.3-iii-q05": {
    prompt: "Given `x = 8` and `y = 3`. What is the output of `print(x > 5 or y > 5)`?",
    explanation: "`x > 5` is `True` and `y > 5` is `False`. For the `or` operator, `True or False` produces `True`.",
  },
  "f2-3.1.3-iii-q06": {
    prompt: "Given `markah = 75`. What is the output of `print(markah >= 70 and markah < 80)`?",
    explanation: "`75 >= 70` is `True` and `75 < 80` is also `True`. Both conditions are met, so the result is `True`.",
  },
  "f2-3.1.3-iii-q07": {
    prompt: "Given `hujan = False`. What is the output of `print(not hujan)`?",
    explanation: "The `not` operator inverts the logical state of the operand from `False` to `True`.",
  },
  "f2-3.1.3-iii-q08": {
    prompt: "When does the expression `syarat1 and syarat2` return the value `True`?",
    options: { a: "When both `syarat1` and `syarat2` have the value `True`", b: "When only one of the conditions has the value `True`", c: "When both conditions have the value `False`", d: "When `syarat1` has the value `False`" },
    explanation: "The logical operator AND (`and`) requires both operands to be true to produce the state `True`.",
  },
  "f2-3.1.3-iii-q09": {
    prompt: "When does the expression `syarat1 or syarat2` return the value `False`?",
    options: { a: "When `syarat1` is True and `syarat2` is False", b: "When both `syarat1` and `syarat2` have the value `True`", c: "Only when both `syarat1` and `syarat2` have the value `False`", d: "When `syarat2` has the value `True`" },
    explanation: "The logical operator OR (`or`) has the value `True` as long as at least one operand is `True`; it is `False` only when both are `False`.",
  },
  "f2-3.1.3-iii-q10": {
    prompt: "A student is eligible to enter a competition if they are **14 years old AND have their parents' permission (`izin == True`)**. Which Python expression is accurate?",
    explanation: "Both conditions must be met at the same time, so the `==` comparison operators are combined using the logical operator `and`.",
  },
  "f2-3.1.3-iii-q11": {
    prompt: "Discount tickets are given on Saturday OR Sunday. If `hari = \"Ahad\"`, what is the value of `hari == \"Sabtu\" or hari == \"Ahad\"`?",
    options: { d: "Run-time error" },
    explanation: "`hari == \"Sabtu\"` is `False`, while `hari == \"Ahad\"` is `True`. The result of `False or True` is `True`.",
  },
  "f2-3.1.3-iii-q12": {
    prompt: "What is the output of `print((10 > 7) and not (4 == 9))`?",
    explanation: "`10 > 7` is `True`. `4 == 9` is `False`, so `not (4 == 9)` is `True`. Finally, `True and True` produces `True`.",
  },
  "f2-3.1.3-iii-q13": {
    prompt: "Which group lists the **three logic operators**?",
    explanation: "The three logic operators are AND, OR and NOT. `if`, `elif` and `else` are selection statements.",
  },
  "f2-3.1.3-iii-q14": {
    prompt: "An emergency light turns on when `elektrik` is `False`. Which operator reverses the value of `elektrik` so that the condition becomes `True`?",
    explanation: "`not` reverses the logic state of the operand. If `elektrik` is `False`, then `not elektrik` is `True`.",
  },
  "f2-3.1.3-iii-q15": {
    prompt: "Given `umur = 13` and `ahli = True`. What is the output of `print(umur < 12 or ahli)`?",
    explanation: "`umur < 12` is `False`, but `ahli` is `True`. The `or` operator gives `True` if one of the operands is true.",
  },
  "f2-3.1.3-iii-q16": {
    prompt: "Kumar plays football on days off when it is not raining. What is the output of this code segment?\n\n```python\ncuti = True\nhujan = True\nmain_bola = cuti and not hujan\nprint(main_bola)\n```",
    explanation: "`not hujan` reverses `True` to `False`. Then `True and False` gives `False` because `and` needs both operands to be true.",
  },
  "f2-3.1.3-iii-q17": {
    prompt: "An alarm rings if the door is open **or** the window is open. Complete the Python logic operator:\n\n`if pintu == True ____ tingkap == True:`",
    explanation: "The alarm needs only one condition to be true, so `or` is used. With `and`, both the door and the window would have to be open.",
  },
  "f2-3.1.3-iii-q18": {
    prompt: "An incubator is safe when the temperature is **between 35 and 38** degrees Celsius, including both values. Which expression is right?",
    explanation: "The temperature must meet both limits at the same time, so `and` is used. With `or`, every temperature would count as safe.",
  },
  "f2-3.1.3-iii-q19": {
    prompt: "Given `a = False` and `b = False`. Which expression gives the value `True`?",
    explanation: "`a or b` is `False` because both operands are false. `not` then reverses it to `True`.",
  },
  "f2-3.1.3-iii-q20": {
    prompt: "What is the output of this code segment?\n\n```python\nkad = \"emas\"\nmata = 60\nprint(mata >= 50 and not (kad == \"biasa\"))\n```",
    explanation: "`mata >= 50` is `True`. `kad == \"biasa\"` is `False`, and `not` turns it into `True`. Both operands of `and` are true.",
  },
  "f2-3.1.3-iii-q21": {
    prompt: "Given `x = 10`. Sort each Python expression by its value.",
    explanation: "`and` needs both conditions to be true, `or` needs at least one to be true, and `not` reverses the value.",
  },
  "f2-3.1.4-q01": {
    prompt: "Based on Example 3.18 in the textbook (calculating the average height), click the line that has a **syntax error** because of a missing comma `,`.",
    explanation: "On line 4, the comma (`,`) has been left out between `\"Purata Ketinggian:\"` and `round(purata, 2)`, causing a syntax error.",
  },
  "f2-3.1.4-q02": {
    prompt: "Click the line that **fails to run** because its output function name comes from another programming language, not Python.",
    explanation: "`printf` is the name of an output function in the C language, not Python. According to the textbook's classification, a function name or keyword that is misspelt or borrowed from another language is a syntax error. The valid Python output function is `print(...)`.",
  },
  "f2-3.1.4-q03": {
    prompt: "Click the line that triggers a **run-time error** (`ZeroDivisionError`) when it is executed.",
    explanation: "Line 3 divides `jumlah_guli` by `bil_bekas`, which has the value `0`. Division by zero causes a run-time error.",
  },
  "f2-3.1.4-q04": {
    prompt: "Based on Example 3.19 (camping costs), click the line that triggers a **run-time error** (`TypeError`) because it adds a `float` to a `str`.",
    explanation: "`kos_berubah` is still of type `str` because `input()` has not been converted with `float()`. Adding a `float` and a `str` on line 3 triggers a run-time error.",
  },
  "f2-3.1.4-q05": {
    prompt: "Click the line that triggers a **run-time error** (`NameError`) because a variable name is misspelt (not yet defined).",
    explanation: "The variable that was defined is `luas_bilik` (with an underscore), but line 4 calls `luasbilik`, which does not exist yet.",
  },
  "f2-3.1.4-q06": {
    prompt: "This code segment is meant to calculate the **average** of three test marks, but its answer is wrong because of mathematical operator precedence (**logic error**). Click the line with the problem.",
    explanation: "Without the brackets `(m1 + m2 + m3) / 3`, Python divides `m3 / 3` first (80 + 70 + 30 = 180). This is a logic error.",
  },
  "f2-3.1.4-q07": {
    prompt: "Click the line that has a **syntax error** because the opening and closing quotation marks do not match.",
    explanation: "The first line is opened with a double quotation mark `\"` but closed with a single quotation mark `'`, causing a syntax error (`EOL while scanning string literal`).",
  },
  "f2-3.1.4-q08": {
    prompt: "Which of the following situations is an example of a **run-time error** according to the textbook?",
    options: { a: "Leaving out the closing bracket on the `print()` function", b: "Dividing a total by a variable that has the value zero", c: "Using an addition formula when the question asks for a subtraction operation", d: "Leaving out the colon `:` after an `if` condition" },
    explanation: "Division by zero, operations between incompatible data types and variables that are not yet defined stop the execution suddenly (run-time errors). Leaving out a closing bracket or a colon is a syntax error, while a wrong formula is a logic error.",
  },
  "f2-3.1.4-q19": {
    prompt: "Match each type of error with what happens.",
    pairs: { p1: { left: "Syntax error", right: "The code cannot run because the writing rules of the language are broken" }, p2: { left: "Run-time error", right: "The code starts running, then stops suddenly" }, p3: { left: "Logic error", right: "The code runs to the end but the output is wrong" } },
    explanation: "Logic errors are the hardest to find because there is no error message. We need to compare the output with the expected answer.",
  },
  "f2-3.1.4-q10": {
    prompt: "Two quality checking techniques that can be used to detect errors in a code segment are:",
    options: { a: "The desk check technique and the step through technique", b: "The file compression technique and the data encryption technique", c: "The base 8 conversion technique and the base 16 conversion technique", d: "The string joining technique and the number rounding technique" },
    explanation: "The desk check technique uses sample data on paper and the step through technique checks the code line by line.",
  },
  "f2-3.1.4-q11": {
    prompt: "How can the run-time error in the line `umur = input(\"Umur: \") + 5` be fixed so that it adds 5 years to the user's age?",
    explanation: "Wrapping `input(\"Umur: \")` with `int(...)` converts the input string to an integer so that the addition `+ 5` can be carried out correctly.",
  },
  "f2-3.1.4-q12": {
    prompt: "Click the line that has a **syntax error** because its syntax word is misspelt.",
    explanation: "The correct syntax word is `else`, not `esle`. A misspelt syntax word causes a syntax error.",
  },
  "f2-3.1.4-q13": {
    prompt: "Click the line that has a **syntax error** because the syntax is in the wrong place.",
    explanation: "The `print` syntax must come first, as in `print(nama)`. Writing `nama print` puts the syntax in the wrong place.",
  },
  "f2-3.1.4-q14": {
    prompt: "The file `markah.txt` has never been created. Click the line that causes a **runtime error** by accessing a file that does not exist.",
    explanation: "The `open()` function tries to access `markah.txt`, but the file does not exist. The code stops suddenly at this line.",
  },
  "f2-3.1.4-q15": {
    prompt: "The value of pi in the `math` library is written `math.pi`. Hana wrongly writes `math.pie`, a value that does not exist in the library. What type of error is this?",
    options: { a: "Syntax error", b: "Logic error", c: "Whole number error", d: "Runtime error" },
    explanation: "Accessing a library value that does not exist causes a runtime error. The program stops suddenly and an error message is displayed.",
  },
  "f2-3.1.4-q16": {
    prompt: "This program calculates the cost of 4 books and 5 pens. The cost of the pens should be RM15 but RM60 is displayed. Click the line with the **logic error**.",
    explanation: "That line calls the wrong variable, `harga_buku`. The cost of the pens must be calculated with `harga_pen * 5`.",
  },
  "f2-3.1.4-q17": {
    prompt: "The code `jumlah = 25 + 3` should calculate the price of 3 shirts at RM25 each. The output is `28` and there is no error message. What is the cause?",
    options: { a: "A syntax word is misspelt", b: "The wrong operator is used", c: "Division by zero", d: "A variable has not been defined" },
    explanation: "The price of three shirts needs the multiplication operator, `25 * 3`. The code still runs with no error message, so this is a logic error.",
  },
  "f2-3.1.4-q18": {
    prompt: "Devi reads her code segment one line at a time, from the first line to the last, to look for errors. Which technique is she using?",
    options: { a: "Infinite loop technique", b: "Index number check technique", c: "Step through technique", d: "Automatic declaration technique" },
    explanation: "The step through technique checks the code one line at a time so that the code is free of errors.",
  },
  "f2-3.1.5-q01": {
    prompt: "Based on Table 3.9 in the textbook, what is the output of `print(11 % 2)`?",
    explanation: "The modulus operator (`%`) returns the REMAINDER of a division: 11 divided by 2 is 5 with a remainder of `1`.",
  },
  "f2-3.1.5-q02": {
    prompt: "What is the output of `print(11 // 2)` in Python?",
    explanation: "The floor division operator (`//`) returns the whole number quotient without the decimal part: `11 // 2` produces `5`.",
  },
  "f2-3.1.5-q03": {
    prompt: "What is the output of `print(3 ** 4)` in Python?",
    explanation: "The exponent operator (`**`) raises the left operand to the power of the right operand: 3 to the power of 4 = 3 × 3 × 3 × 3 = `81`.",
  },
  "f2-3.1.5-q04": {
    prompt: "The radius of a circle is `j = 10` and the constant `pi = 3.142`. What is the output of:\n\n```python\nluas = pi * (j ** 2)\nprint(round(luas, 1))\n```",
    explanation: "`j ** 2` is 10² = 100. So `3.142 * 100 = 314.2`.",
  },
  "f2-3.1.5-q05": {
    prompt: "A cashier wants to calculate the number of full RM10 notes from the total `wang = 47`:\n\n```python\nkeping_10 = wang // 10\nbaki_rm = wang % 10\nprint(keping_10, baki_rm)\n```\nWhat two numbers are displayed (separate them with one space)?",
    explanation: "`47 // 10` gives `4` full RM10 notes, while `47 % 10` gives a remainder of `7` ringgit.",
  },
  "f2-3.1.5-q06": {
    prompt: "What value is displayed by the following code segment?\n\n```python\nharga_asal = 80\ndiskaun = 0.25\nbayar = harga_asal - (harga_asal * diskaun)\nprint(int(bayar))\n```",
    explanation: "The discount deducted is `80 * 0.25 = 20.0`. The total to pay is `80 - 20.0 = 60.0`, and `int(bayar)` displays `60`.",
  },
  "f2-3.1.5-q07": {
    prompt: "What is the output of `print(20 % 5 == 0)`?",
    explanation: "`20 % 5` produces the remainder `0`. Then the comparison `0 == 0` produces the boolean value `True`.",
  },
  "f2-3.1.5-q08": {
    prompt: "Which Python expression is most suitable for checking whether a whole number `n` is an **even number**?",
    explanation: "An even number divided by 2 has no remainder (the remainder is equal to 0), so `n % 2 == 0` is used.",
  },
  "f2-3.1.5-q09": {
    prompt: "What does `round(purata, 2)` do in a Python code segment?",
    options: { a: "Multiplies the value of `purata` by 2", b: "Rounds the value of `purata` to two decimal places", c: "Divides the value of `purata` into two equal parts", d: "Converts the value of `purata` to a text string" },
    explanation: "The function `round(nilai, n)` rounds a decimal number (float) to `n` decimal places.",
  },
  "f2-3.1.5-q10": {
    prompt: "For a **car racing game** (an example application in Table 3.10 of the textbook), which matching of data types is the most accurate?",
    options: { a: "Winner's position: Integer, Timing: Float/Double, Player's name: String", b: "Winner's position: Boolean, Timing: Char, Player's name: Integer", c: "Winner's position: Float, Timing: Boolean, Player's name: Float", d: "Winner's position: Char, Timing: Integer, Player's name: Boolean" },
    explanation: "A finishing position (1, 2, 3) is a whole number (integer), a recorded time in seconds (e.g. 54.32s) is a float/double, and a player's name is a text string (string).",
  },
  "f2-3.1.5-q11": {
    prompt: "The formula for Body Mass Index (BMI) is weight ÷ height². Which line of Python code writes this formula correctly?",
    explanation: "The square is written using the exponent operator `** 2`, and division uses `/`.",
  },
  "f2-3.1.5-q12": {
    prompt: "What is the result of the expression `17 // 5 + 17 % 5`?",
    explanation: "`17 // 5` is `3` and `17 % 5` is `2`. The sum `3 + 2` is `5`.",
  },
  "f2-3.1.5-q13": {
    prompt: "The problem statement is understood. What should be done **before** writing the code segment so that the flow of the solution is clear?",
    options: { a: "Draw the flow chart", b: "Test the code segment", c: "Fix the syntax errors", d: "Display a sample output" },
    explanation: "The flow chart is drawn first so that the solution is clear. The code segment is then written based on that flow chart.",
  },
  "f2-3.1.5-q14": {
    prompt: "In Jadual 3.10, the fashion simulation application stores the size of a body or shirt. Which data type is used?",
    options: { a: "Double or float", b: "Integer or char", c: "Boolean or char", d: "String or integer" },
    explanation: "A body measurement can have a decimal point, such as 35.5 inches. Double or float is therefore suitable.",
  },
  "f2-3.1.5-q15": {
    prompt: "What is the exact output of this code segment?\n\n```python\nnom1 = float(2.5)\nnom2 = float(1.5)\nprint(nom1 + nom2)\n```",
    explanation: "The sum of two float values is a float. Python therefore displays `4.0`, not `4`.",
  },
  "f2-3.1.5-q16": {
    prompt: "What is the output of this code segment that calculates the volume of a cube?\n\n```python\nsisi = 5\nisi_padu = sisi ** 3\nprint(isi_padu)\n```",
    explanation: "`sisi ** 3` means 5 to the power of 3, which is 5 × 5 × 5 = 125.",
  },
  "f2-3.1.5-q17": {
    prompt: "There are 45 students divided into groups of 6. What is the output of `print(45 // 6)`, the number of full groups?",
    explanation: "`//` gives the result of a division without the remainder. 45 divided by 6 is 7 with a remainder of 3, so 7 full groups are formed.",
  },
  "f2-3.1.5-q18": {
    prompt: "What is the output of `print(4 + 3 * 5)`?",
    explanation: "Multiplication is done before addition. 3 * 5 = 15, then 4 + 15 = 19.",
  },
  "f2-3.1.5-q19": {
    prompt: "Arif buys 3 packets of nasi lemak at RM2.50 each and pays with RM10. Which line of code calculates his change correctly?",
    explanation: "Multiplication is done first: 3 * 2.50 = 7.50. Then 10 - 7.50 = 2.50, which is Arif's change.",
  },
  "f2-3.1.5-q20": {
    prompt: "A clothing size application uses the following code. What is its output?\n\n```python\npinggang = 28\nprint(\"Lingkar pinggang\", pinggang < 26)\n```",
    explanation: "The expression `pinggang < 26` is evaluated first. 28 is not less than 26, so the boolean value `False` is displayed after the text.",
  },
  "f2-3.1.5-q21": {
    prompt: "Match each Python expression with its result.",
    explanation: "17 ÷ 5 = 3 remainder 2. `//` gives the whole quotient and `%` gives the remainder. `**` is a power, and `/` always gives a decimal number.",
  },
  "f2-3.2-b01": {
    prompt: "Door 1: Arrange the Python code of the Charity Sale Program (Example 3.28, which has been fixed) to determine the commission rate based on `jum_jualan`.",
    explanation: "The highest condition, `> 800`, is checked first, followed by `elif jum_jualan > 500:`, then `else: komisen = 0`, before `jum_komisen` is calculated.",
  },
  "f2-3.2-b02": {
    prompt: "Door 2: Arrange the combined program to add up only the odd numbers from `1` to `9`.",
    explanation: "`range(1, 10)` tests 1 to 9; `if n % 2 != 0:` selects the odd numbers to be added to `hasil_tambah`, then it is printed after the loop ends.",
  },
  "f2-3.2-b03": {
    prompt: "Door 3: Click the line that contains a **run-time error** (`NameError`) because of a variable spelling mistake, as in Example 3.28 in the textbook.",
    explanation: "The variable is declared as `jum_jualan`, but line 4 writes `jumjualan` without the underscore and so triggers a `NameError`.",
  },
  "f2-3.2-b04": {
    prompt: "Door 4: Click the line that causes `print(\"Tamat kiraan\")` to be printed repeatedly in every iteration instead of only once at the end of the program (**indentation logic error**).",
    explanation: "The line `print(\"Tamat kiraan\")` is indented inside the `for` block, causing it to repeat 3 times. It needs to be placed without indentation at the start of the line.",
  },
  "f2-3.2-b05": {
    prompt: "Door 5: What is the final value of `jumlah` for the following code?\n\n```python\njumlah = 0\nfor i in range(2, 9, 2):\n    jumlah = jumlah + i\nprint(jumlah)\n```",
    explanation: "`range(2, 9, 2)` generates `2, 4, 6, 8` (`9` is not included). Their sum is `2 + 4 + 6 + 8 = 20`.",
  },
  "f2-3.2-b06": {
    prompt: "Door 6: What is the output of this nested selection when `a = 12` and `b = 12`?\n\n```python\nif a < b:\n    print(\"Kecil\")\nelse:\n    if a > b:\n        print(\"Besar\")\n    else:\n        print(\"Sama\")\n```",
    accept: ["Sama (Equal)"],
    explanation: "`12 < 12` is `False` and `12 > 12` is also `False`, so the flow reaches the inner `else:` and prints `Sama`.",
  },
  "f2-3.2-b07": {
    prompt: "Door 7: How many times does this `while` loop repeat before stopping?\n\n```python\nn = 16\nwhile n > 1:\n    n = n // 2\n```",
    explanation: "Trace of the value of `n`: `16 → 8` (1), `8 → 4` (2), `4 → 2` (3), `2 → 1` (4). When `n = 1`, the condition `1 > 1` is false and so it stops after `4` iterations.",
  },
  "f2-3.2-b08": {
    prompt: "Door 8: In Example 3.28, which has been fixed, if `jum_jualan = 900` (`komisen = 0.08`) is divided equally among `6` team members, how much is the individual commission (RM) for each member?",
    explanation: "`jum_komisen = 900 * 0.08 = 72`. Divided among 6 members (`72 / 6`), each member receives RM `12`.",
  },
  "f2-3.2-b09": {
    prompt: "Door 9: Which list of numbers is generated by `range(10, 0, -3)`?",
    explanation: "Starting at `10` with a step of `-3`: `10, 7, 4, 1`. The next step, `-2`, is not included because it has passed the stop limit `0`.",
  },
  "f2-3.2-b10": {
    prompt: "Door 10: Which control structure is most suitable for asking a user to enter an ATM PIN number until the correct PIN is entered?",
    options: { a: "A combination of a `while` loop and an `if-else` selection structure", b: "The sequence control structure only", c: "A single `if-else` selection structure without any loop", d: "A `for` loop with `range(3)` without a selection structure" },
    explanation: "The number of attempts by the user is not known in advance, so a `while` loop is combined with an `if-else` check on the PIN entered.",
  },
  "f2-3.2-b11": {
    prompt: "Door 11: What is the output of this combined code?\n\n```python\nteks = \"\"\nfor i in range(1, 5):\n    if i % 2 == 0:\n        teks = teks + \"G\"\n    else:\n        teks = teks + \"J\"\nprint(teks)\n```",
    explanation: "`i` takes the values `1` (odd → J), `2` (even → G), `3` (odd → J), and `4` (even → G), producing `JGJG`.",
  },
  "f2-3.2-b12": {
    prompt: "Gate 12: Match each control structure with the way it runs.",
    pairs: { p1: { left: "Sequence", right: "Line by line in one flow from top to bottom" }, p2: { left: "Selection", right: "Checks a condition to decide which branch runs" }, p3: { left: "Nested selection", right: "One selection structure sits inside another selection structure" }, p4: { left: "Repetition", right: "Certain steps are run again and again" } },
    explanation: "These four structures control the flow of a program in different ways. A complex program usually combines several control structures.",
  },
  "f2-3.2-b13": {
    prompt: "Gate 13: Sort each situation by the most suitable loop, based on whether the number of iterations is known.",
    buckets: { for: "`for` loop", while: "`while` loop" },
    cards: { c1: "Displaying `Tahniah` five times", c2: "Asking for an id until the correct id is entered", c3: "Reading the marks of 25 students", c4: "Guessing a number until the answer is right", c5: "Printing the 7 times table from 1 to 12", c6: "Subtracting RM5 while the balance is still enough" },
    explanation: "A `for` loop is controlled by a known number of iterations. A `while` loop is controlled by a condition, so its number of iterations is not known at the start.",
  },
  "f2-3.2-b14": {
    prompt: "Gate 14: Study this code segment. Choose ALL the statements that are **true**.\n\n```python\nfor n in [4, 9, 12]:\n    if n > 5:\n        print(n)\nprint(\"Tamat\")\n```",
    options: { a: "The loop runs three iterations", b: "The number `4` is displayed", c: "The numbers `9` and `12` are displayed", d: "`Tamat` is displayed three times", e: "The selection structure is inside the loop" },
    explanation: "There are three values in the data, so there are three iterations, but `if` lets only values above 5 be displayed. `print(\"Tamat\")` is outside the loop, so it runs only once.",
  },
  "f2-3.2-b15": {
    prompt: "Gate 15: A student passes with a mark of **40 or more**. This program should display 2, but 1 is displayed. Click the line with the **logic error**.",
    explanation: "`markah > 40` does not count the student who scored exactly 40. The correct condition is `markah >= 40`.",
  },
  "f2-3.2-b16": {
    prompt: "Gate 16: Trace this nested selection inside a loop. What is its output?\n\n```python\nmata = 0\nfor skor in [3, 8, 5]:\n    if skor > 4:\n        if skor > 7:\n            mata = mata + 2\n        else:\n            mata = mata + 1\nprint(mata)\n```",
    explanation: "The score 3 does not pass the first condition, so it earns no points. The score 8 gives 2 points and the score 5 gives 1 point, so the total is 3.",
  },
  "f2-3.2-b17": {
    prompt: "Gate 17: Arrange the code that checks whether **each** number entered is even or odd. The program stops when the user enters `0`.",
    explanation: "The first input is needed before the `while` condition is checked. The current number is checked first, then the next number is asked for at the end of the loop body.",
  },
  "f2-3.2-b18": {
    prompt: "Gate 18: A program reads the marks of 30 students and displays `Lulus` or `Gagal` for each one. Which combination of control structures is most suitable?",
    options: { a: "An `if-else` statement only, without any loop", b: "A `for` loop with `if-else` inside it", c: "A `for` loop only, without a selection statement", d: "A sequence control structure only, from top to bottom" },
    explanation: "The number of students is known, so `for` is suitable. Each mark has two possible decisions, so `if-else` is placed inside the loop.",
  },
  "f2-3.2.1-i-q01": {
    prompt: "Arrange the following lines of Python code according to the sequence control structure to calculate the surface area of a circle (Area = π × j²), as in the activity on page 127 of the textbook.",
    explanation: "In sequence: set the constant `pi` and receive the radius input `j` (these two lines can be swapped), calculate `luas`, and finally print the rounded result.",
  },
  "f2-3.2.1-i-q02": {
    prompt: "Arrange the lines of Python code to convert a temperature in degrees Celsius to Fahrenheit using the formula F = (C × 1.8) + 32.",
    explanation: "Each line is executed in order in one linear flow: input `celsius` → calculate `fahrenheit` → round → print.",
  },
  "f2-3.2.1-i-q03": {
    prompt: "Arrange the lines of Python code to calculate the total and average marks for two monthly tests.",
    explanation: "Both marks need to be read first (in any order), followed by the calculation of `jumlah`, the calculation of `purata`, and the output display.",
  },
  "f2-3.2.1-i-q04": {
    prompt: "Arrange the lines of Python code to calculate a customer's change after buying several pens priced at RM2.50 each.",
    explanation: "The unit price, quantity and cash must be obtained (in any order) before the change formula is calculated and printed.",
  },
  "f2-3.2.1-i-q05": {
    prompt: "Arrange the lines of Python code to convert a length of time in minutes to full hours and remaining minutes.",
    explanation: "The input `jumlah_minit` is received first, then `// 60` gets the full hours and `% 60` gets the remaining minutes (these two calculations can be swapped) before printing.",
  },
  "f2-3.2.1-i-q06": {
    prompt: "How does the sequence control structure execute code statements in a program?",
    options: { a: "It executes instructions line by line from top to bottom", b: "It jumps randomly between lines according to the size of the number", c: "It repeats the last line without stopping until the keyboard is pressed", d: "It executes the last line first, before the first line" },
    explanation: "Referring to page 122 of the textbook, the sequence control structure executes instructions line by line following one linear flow from top to bottom.",
  },
  "f2-3.2.1-i-q07": {
    prompt: "What happens if the line `luas = panjang * lebar` is placed BEFORE the input lines for `panjang` and `lebar`?",
    options: { a: "A run-time error (`NameError`) because `panjang` is not yet defined", b: "Python skips that line and calculates `luas` after the input is read", c: "The value of `luas` is set to 0 by default and so the output becomes 0", d: "There is no effect because Python rearranges the lines automatically" },
    explanation: "Since Python reads code from top to bottom, referring to a variable that has not been declared on a line above triggers a `NameError`.",
  },
  "f2-3.2.1-i-q08": {
    prompt: "What is the final output of the following sequence program?\n\n```python\nx = 10\ny = x + 5\nx = 20\nprint(y)\n```",
    explanation: "When line 2 is executed, the value of `x` is 10, so `y = 15`. The change `x = 20` on line 3 does not change the value of `y` that has already been calculated.",
  },
  "f2-3.2.1-i-q09": {
    prompt: "Which of the following problems can be solved completely using **only the sequence control structure**, without a selection or repetition structure?",
    options: { a: "Determining grade A, B, C or Fail based on examination marks", b: "Calculating the volume of a cylinder when the radius and height are entered by the user", c: "Asking for a password again and again until the correct password is entered", d: "Choosing a different discount rate according to the category of member or non-member" },
    explanation: "A direct calculation using a fixed mathematical formula (input → process → output) does not need any branching condition or repetition loop.",
  },
  "f2-3.2.1-i-q10": {
    prompt: "What is the output of the following sequence code segment?\n\n```python\na = 6\nb = 4\na = a + b\nb = a - b\nprint(a, b)\n```",
    explanation: "Line 3 makes `a = 6 + 4 = 10`. Line 4 uses the latest value `a = 10`, so `b = 10 - 4 = 6`. The output is `10 6`.",
  },
  "f2-3.2.1-i-q11": {
    prompt: "Contoh 3.24 solves the triangle area problem in five steps. Arrange the steps in the correct order.",
    steps: { s1: "Write the problem statement", s2: "Write the algorithm", s3: "Draw the flow chart", s4: "Do the coding", s5: "Look at the sample output" },
    explanation: "The problem must be understood before the algorithm is written. The flow chart is drawn from the algorithm, the code is written from the flow chart, and there is output only after the code is run.",
  },
  "f2-3.2.1-i-q12": {
    prompt: "Subtopic 3.2 introduces four types of control structure. Three of them are sequence, selection and repetition. What is the other one?",
    options: { a: "Constant control structure", b: "Comparison control structure", c: "Input control structure", d: "Nested control structure" },
    explanation: "The four control structures are sequence, selection, nested and repetition. Constants, comparison and input are not control structures.",
  },
  "f2-3.2.1-i-q13": {
    prompt: "What is the **aim** of using code structure (struktur kod arahan) when developing a program?",
    options: { a: "To translate the source code into machine language so that the computer can understand it", b: "To store user input so that data is not lost after the program ends", c: "To draw a flowchart automatically from the pseudocode", d: "To give an explanation, improve quality and save development time" },
    explanation: "Code structure gives an explanation, improves quality and saves the time needed to develop a program. Translating source code is the job of a language translator.",
  },
  "f2-3.2.1-i-q14": {
    prompt: "Code structure (struktur kod arahan) is a programming paradigm that also acts as a model. What is this model used for?",
    options: { a: "To explain the program that will be developed", b: "To store the data entered by the user", c: "To display the program output on the computer screen", d: "To change decimal numbers into integers" },
    explanation: "The model helps to explain how the program will be built before the code is written. Storing data is the job of a variable, not of a model.",
  },
  "f2-3.2.1-i-q15": {
    prompt: "Jessica is writing the problem statement for a triangle area program. She notes \"length of base and height in centimetres\". What is she identifying?",
    options: { a: "Output", b: "Input", c: "Process", d: "Flow chart" },
    explanation: "The length of the base and the height are data that the user must enter, so both are input. The output is the calculated area of the triangle.",
  },
  "f2-3.2.1-i-q16": {
    prompt: "Arrange the lines of Python code to calculate the area of a triangle. The user enters the **length of the base first**, then the height. The area is rounded before it is displayed.",
    explanation: "A sequence runs from top to bottom. The base and height must be received before the area is calculated, and the area must be calculated before it is rounded and displayed.",
  },
  "f2-3.2.1-i-q17": {
    prompt: "This code should display the area 24, but it stops with an error. Tap the line that is in the wrong **position**.",
    explanation: "Sequence code runs from top to bottom. At line 2, `lebar` has no value yet. Calculate `luas` after `lebar = 3`.",
  },
  "f2-3.2.1-ii-q01": {
    prompt: "What is the output when `markah = 72`?\n\n```python\nif markah >= 80:\n    print(\"Cemerlang\")\nelif markah >= 60:\n    print(\"Kepujian\")\nelse:\n    print(\"Lulus\")\n```",
    accept: ["Kepujian (Credit)"],
    explanation: "`72 >= 80` is `False`. The next branch, `72 >= 60`, is `True`, so `Kepujian` is printed and the `else` branch is skipped.",
  },
  "f2-3.2.1-ii-q02": {
    prompt: "Complete the Python keyword for the second branch of the multiple selection control structure:\n\n```python\nif skor >= 85:\n    gred = 'A'\n____ skor >= 70:\n    gred = 'B'\nelse:\n    gred = 'C'\n```",
    explanation: "In Python, the official short form of 'else if' for the multiple selection control structure is `elif`.",
  },
  "f2-3.2.1-ii-q03": {
    prompt: "What is the output of the following single selection code segment when `suhu = 35`?\n\n```python\nif suhu > 37:\n    print(\"Demam\")\nprint(\"Selesai\")\n```",
    accept: ["Selesai (Finished)"],
    explanation: "The condition `35 > 37` is `False`, so the indented line `print(\"Demam\")` is skipped. The line `print(\"Selesai\")` is outside the `if` block (not indented), so it is still executed.",
  },
  "f2-3.2.1-ii-q04": {
    prompt: "Based on the RM2 drinks vending machine (Example 3.17, page 100 of the textbook), what is the value of `mesej` if `wang = 5`?\n\n```python\nif wang == 1:\n    mesej = \"Tidak cukup\"\nelif wang == 2:\n    mesej = \"Terima kasih\"\nelif wang == 5:\n    mesej = \"Ada baki\"\nprint(mesej)\n```",
    accept: ["Ada baki (There is change)"],
    explanation: "When `wang = 5`, the third condition `elif wang == 5:` is `True` and so `Ada baki` is printed.",
  },
  "f2-3.2.1-ii-q05": {
    prompt: "What value is printed when `nombor = 18`?\n\n```python\nif nombor % 2 == 0:\n    print(\"Genap\")\nelse:\n    print(\"Ganjil\")\n```",
    accept: ["Genap (Even)"],
    explanation: "`18 % 2` produces the remainder `0`. Since `0 == 0` is `True`, the `if` branch prints `Genap`.",
  },
  "f2-3.2.1-ii-q06": {
    prompt: "Which punctuation symbol MUST be typed at the end of the lines `if syarat`, `elif syarat` and `else` in Python?",
    accept: [":", "colon"],
    explanation: "Every header of a control block statement (`if`, `elif`, `else`, `for`, `while`) in Python must end with a colon (`:`).",
  },
  "f2-3.2.1-ii-q07": {
    prompt: "Referring to Activity 3.8 in the textbook, which category is printed when `umur = 16`?\n\n```python\nif umur > 30:\n    print(\"Dewasa\")\nelif umur > 14:\n    print(\"Belia\")\nelif umur > 12:\n    print(\"Remaja\")\nelse:\n    print(\"Kanak-kanak\")\n```",
    accept: ["Belia (Youth)"],
    explanation: "`16 > 30` is `False`, then `16 > 14` is `True`. Python prints `Belia` and immediately leaves the `if-elif-else` structure.",
  },
  "f2-3.2.1-ii-q08": {
    prompt: "Referring to Figure 3.12 in the textbook, what is the correct matching between the types of selection control structure and the Python statements?",
    options: { a: "Single: `if`, Two-way: `if-else`, Multiple: `if-elif-else`", b: "Single: `if-else`, Two-way: `elif`, Multiple: `while`", c: "Single: `for`, Two-way: `if`, Multiple: `if-else`", d: "Single: `else`, Two-way: `elif-else`, Multiple: `switch`" },
    explanation: "An `if` statement has one branch (single), `if-else` has two branches (two-way), and `if-elif-else` has more than two branches (multiple selection).",
  },
  "f2-3.2.1-ii-q09": {
    prompt: "Why does the line `else markah < 40:` produce a syntax error in Python?",
    options: { a: "An `else` statement cannot take a condition expression", b: "The `<` sign is not allowed in a selection structure", c: "The word `else` must be written in capital letters `ELSE`", d: "The number `40` must be enclosed in quotation marks" },
    explanation: "The `else:` statement catches all the remaining cases when all the `if` and `elif` conditions above it are `False`, so no condition is written after `else`.",
  },
  "f2-3.2.1-ii-q10": {
    prompt: "How does Python identify the statements that belong inside an `if` or `else` block?",
    options: { a: "Through uniform indentation at the start of the line", b: "Through curly brackets `{ }` as in the C language", c: "Through the keyword `TAMAT JIKA` (END IF) on the last line", d: "Through a semicolon `;` at the end of the line" },
    explanation: "Python uses a block structure based on indentation (usually 4 spaces) to determine the statements inside a control branch.",
  },
  "f2-3.2.1-ii-q11": {
    prompt: "What is the value of `yuran` after this code is executed with `ahli = False`?\n\n```python\nyuran = 50\nif ahli == True:\n    yuran = yuran - 15\n```",
    explanation: "Since `ahli == True` is `False`, the discount deduction is not carried out and `yuran` stays at `50`.",
  },
  "f2-3.2.1-ii-q12": {
    prompt: "In an `if-elif-else` structure, if the first `if` condition and the second `elif` condition are BOTH `True`, which branch is executed?",
    options: { a: "Only the first `if` branch is executed", b: "Both the `if` and `elif` branches are executed at the same time", c: "Only the `else` branch is executed", d: "Only the second `elif` branch is executed" },
    explanation: "In an `if-elif-else` chain, as soon as one `True` branch is found and executed, all the `elif`/`else` branches below it are skipped.",
  },
  "f2-3.2.1-ii-q13": {
    prompt: "This code segment displays the suggested daily calories for males, as in Contoh 3.25. What is its output?\n\n```python\numur = 17\nif umur >= 60:\n    kalori = 2010\nelif umur >= 30:\n    kalori = 2460\nelif umur >= 19:\n    kalori = 2440\nelif umur >= 16:\n    kalori = 2840\nelif umur >= 13:\n    kalori = 2690\nprint(kalori)\n```",
    explanation: "17 is not 60, 30 or 19 and above, but `17 >= 16` is true. That branch runs and the condition `umur >= 13` is not checked any more.",
  },
  "f2-3.2.1-ii-q14": {
    prompt: "A co-op discount card gives a discount based on reward points. What is the output of this code segment?\n\n```python\nmata = 75\nif mata >= 100:\n    diskaun = 20\nelif mata >= 50:\n    diskaun = 15\nelse:\n    diskaun = 10\nprint(diskaun)\n```",
    explanation: "`75 >= 100` is false, so the `elif` condition is checked. `75 >= 50` is true, so `diskaun` is given the value 15 and the `else` part is skipped.",
  },
  "f2-3.2.1-ii-q15": {
    prompt: "A program displays `Lulus` if the mark is 40 or more, and displays `Gagal` otherwise. Which type of selection control structure is needed?",
    options: { a: "Single selection (`if`)", b: "Multiple selection (`if-elif-else`)", c: "Two-way selection (`if-else`)", d: "Loop (`while`)" },
    explanation: "There is one condition with only two decisions, pass or fail. Two branches mean two-way selection.",
  },
  "f2-3.2.1-ii-q16": {
    prompt: "Why does an interactive program, such as a food ordering menu, need the selection control structure?",
    options: { a: "To repeat the menu without stopping", b: "To act according to the user's choice", c: "To run all the lines of code at once", d: "To set the same answer for everyone" },
    explanation: "The selection control structure checks a condition first. The program then takes different actions depending on the user's choice.",
  },
  "f2-3.2.1-ii-q17": {
    prompt: "The conditions in this code are in the wrong order. What is displayed?\n\n```python\numur = 35\nif umur > 12:\n    print(\"Remaja\")\nelif umur > 14:\n    print(\"Belia\")\nelif umur > 30:\n    print(\"Dewasa\")\n```",
    options: { d: "Remaja, Belia and Dewasa" },
    explanation: "`35 > 12` is already true, so the first branch runs and the other conditions are not checked. The condition with the largest value, `umur > 30`, should be checked first.",
  },
  "f2-3.2.1-ii-q18": {
    prompt: "Complete the Python keyword for the branch that runs when the `if` condition is **not true**:\n\n```python\nif nombor < 0:\n    print(\"Negatif\")\n____:\n    print(\"Bukan negatif\")\n```",
    explanation: "`else` is the second branch of two-way selection. The code under it runs when the `if` condition is not met.",
  },
  "f2-3.2.1-ii-q19": {
    prompt: "There are two separate `if` statements. What is the output of this code segment?\n\n```python\nskor = 90\nif skor > 50:\n    skor = skor - 20\nif skor > 75:\n    skor = 0\nprint(skor)\n```",
    explanation: "The first `if` is true, so `skor` becomes 90 - 20 = 70. The second `if` checks that new value: `70 > 75` is false, so 70 is displayed.",
  },
  "f2-3.2.1-ii-q20": {
    prompt: "Free bus tickets are given to passengers who are **under 7 years old** or **60 years old and above**. Which condition is right?",
    explanation: "Under 7 is written `umur < 7`, and 60 and above is written `umur >= 60`. `or` is used because a person needs to meet only one of the conditions.",
  },
  "f2-3.2.1-ii-q21": {
    prompt: "Arrange the Python code so that a mark of 80 and above displays `Cemerlang` (Excellent), 50 to 79 displays `Lulus` (Pass), and any other mark displays `Gagal` (Fail).",
    explanation: "The highest condition is tested first with `if`, followed by `elif`. `else` comes last for all other marks.",
  },
  "f2-3.2.1-iii-q01": {
    prompt: "Referring to Figure 3.13 in the textbook (comparing the numbers `a` and `b`), arrange the lines of Python code for that nested selection control structure.",
    explanation: "If `a < b` is false, the flow goes into the outer `else:` block, which contains the nested `if a > b:` (4-space indent) and its print statement (8-space indent).",
  },
  "f2-3.2.1-iii-q02": {
    prompt: "Arrange the nested selection code to check eligibility to apply for a motorcycle licence: the applicant must be at least 16 years old, and must then pass the computer test.",
    explanation: "The second check, `lulus_ujian == \"Ya\"`, is nested inside the true branch of `umur >= 16`, while the outermost `else:` handles the case of an age below 16 years.",
  },
  "f2-3.2.1-iii-q03": {
    prompt: "Arrange the nested selection code to determine the ticket payment for a theme park: visitors who are citizens get a price of RM15 (adult) or RM8 (child < 12 years old), while non-citizens pay RM30.",
    explanation: "The condition `umur < 12` is checked only for citizens, then the ticket price is printed at the end of the flow.",
  },
  "f2-3.2.1-iii-q04": {
    prompt: "Arrange the nested selection code to check a user login: check the user ID first, then check the password.",
    explanation: "The password is checked only if `id_pengguna == \"admin\"` is `True`.",
  },
  "f2-3.2.1-iii-q05": {
    prompt: "Arrange the nested selection code to determine whether an integer `n` is zero, positive even, or positive odd (assume `n >= 0`).",
    explanation: "The special case `n == 0` is filtered by the outer condition; for the remaining positive values, `n % 2 == 0` is nested inside the `else:`.",
  },
  "f2-3.2.1-iii-q06": {
    prompt: "What is the meaning of a **nested selection control structure** according to page 136 of the textbook?",
    options: { a: "A selection control structure that is inside another selection control structure", b: "Two sequence control structures written side by side without a condition", c: "A `while` loop that has no stopping condition", d: "The use of more than one `print()` function on the same line" },
    explanation: "Nested selection means that one `if` / `if-else` block is embedded (nested) inside the `if` or `else` branch of an outer selection structure.",
  },
  "f2-3.2.1-iii-q07": {
    prompt: "What is the output of the following code when `markah = 85` and `hadir = 75`?\n\n```python\nif markah >= 80:\n    if hadir >= 90:\n        print(\"Anugerah Pengetua\")\n    else:\n        print(\"Cemerlang Akademik\")\nelse:\n    print(\"Cuba Lagi\")\n```",
    options: { a: "Anugerah Pengetua (Principal's Award)", b: "Cemerlang Akademik (Academic Excellence)", c: "Cuba Lagi (Try Again)", d: "No output" },
    explanation: "The outer condition `85 >= 80` is `True`. The inner condition `75 >= 90` is `False`, so the inner `else` branch prints `Cemerlang Akademik`.",
  },
  "f2-3.2.1-iii-q08": {
    prompt: "What is the output of the following code when `markah = 68` and `hadir = 98`?\n\n```python\nif markah >= 80:\n    if hadir >= 90:\n        print(\"Anugerah Pengetua\")\n    else:\n        print(\"Cemerlang Akademik\")\nelse:\n    print(\"Cuba Lagi\")\n```",
    options: { a: "Anugerah Pengetua (Principal's Award)", b: "Cemerlang Akademik (Academic Excellence)", c: "Cuba Lagi (Try Again)", d: "Indentation error" },
    explanation: "The outer condition `68 >= 80` is `False`, so the whole inner block is skipped straight to the outer `else:`, which prints `Cuba Lagi`.",
  },
  "f2-3.2.1-iii-q17": {
    prompt: "The numbers on the left are line numbers. Which line is carried out only when BOTH `if` conditions are true? Type the line number.",
    explanation: "Line 4 is indented under the second `if`, and the second `if` is inside the first. So both conditions must be true. Line 2 needs only the first condition.",
  },
  "f2-3.2.1-iii-q10": {
    prompt: "The combination of the nested conditions `if a > 0:` followed by `if b > 0:` inside it is equivalent to which single expression?",
    explanation: "The statement inside the second `if` is reached only if `a > 0` is true AND `b > 0` is also true, which is equivalent to `a > 0 and b > 0`.",
  },
  "f2-3.2.1-iii-q11": {
    prompt: "In a nested selection control structure, what can a branch of the **second** conditional statement contain?",
    options: { a: "The first conditional statement only", b: "Only one output function", c: "No other statement at all", d: "The next conditional statement" },
    explanation: "Each branch can hold a new condition. This is why a nested structure can have more than two layers.",
  },
  "f2-3.2.1-iii-q12": {
    prompt: "What is the output of this three-layer nested selection structure?\n\n```python\nnom = -4\nif nom != 0:\n    if nom > 0:\n        if nom % 2 == 0:\n            print(\"Positif genap\")\n        else:\n            print(\"Positif ganjil\")\n    else:\n        print(\"Negatif\")\nelse:\n    print(\"Sifar\")\n```",
    explanation: "-4 is not zero, so the second layer is checked. `-4 > 0` is false, so the `else` branch aligned with `if nom > 0` displays `Negatif`. The even number condition is not checked.",
  },
  "f2-3.2.1-iii-q13": {
    prompt: "Why is the **nested** selection control structure given that name?",
    options: { a: "Its code always repeats without stopping", b: "Every condition must have the value true", c: "Its statements do not need indentation", d: "Its layout is one structure inside another structure" },
    explanation: "One selection structure sits inside another selection structure. The framework looks like layers nested inside each other.",
  },
  "f2-3.2.1-iii-q14": {
    prompt: "Arrange the nested selection code for a discount card. Check that the card is **valid** first. If it is valid, 100 or more reward points get a 20% discount, and the rest get 10%. If the card is not valid, display a message.",
    explanation: "The outer condition checks the card, and the inner condition checks the reward points. The inner `else` lines up with `if mata >= 100`, while the outer `else` lines up with `if kad_sah`.",
  },
  "f2-3.2.1-iii-q15": {
    prompt: "The price of a drink at a vending machine is RM2. Arrange the code so that too little money is checked **first**. Inside the `else` branch, check whether the money is exactly RM2 or there is change.",
    explanation: "The first condition separates money that is not enough. The second condition is inside the `else` branch, so its lines are indented further.",
  },
  "f2-3.2.1-iii-q16": {
    prompt: "What does this code segment display?\n\n```python\nsuhu = 25\nhujan = True\nif suhu > 30:\n    if hujan == True:\n        print(\"Bawa payung\")\n    else:\n        print(\"Pakai topi\")\n```",
    options: { a: "Nothing is displayed", d: "`Bawa payung` and `Pakai topi`" },
    explanation: "`25 > 30` is false, so the whole inner selection is not run. The `else` belongs to the inner `if`, not to the outer `if`.",
  },
  "f2-3.2.1-iv-q01": {
    prompt: "Referring to Challenge Yourself on page 146 of the textbook: what is the LAST number generated by the function `range(10)`?",
    explanation: "`range(10)` generates a sequence of 10 integers starting from `0` up to `9` (the stop parameter value `10` is not included).",
  },
  "f2-3.2.1-iv-q02": {
    prompt: "Referring to Challenge Yourself on page 146: what are the FIRST number and the LAST number generated by `range(5, 16)`? (Separate them with one space, for example: `1 9`)",
    explanation: "`range(5, 16)` starts at `5` and stops one step before `16`, that is at `15`.",
  },
  "f2-3.2.1-iv-q03": {
    prompt: "How many numbers are generated by `range(0, 30, 5)` (that is, `0, 5, 10, ...`)?",
    explanation: "The numbers generated are `0, 5, 10, 15, 20, 25` (`30` is not included), which is `6` numbers.",
  },
  "f2-3.2.1-iv-q04": {
    prompt: "What is the LAST number printed by the descending loop `for i in range(5, -1, -1): print(i)`?",
    explanation: "`range(5, -1, -1)` counts down `5, 4, 3, 2, 1, 0` and stops before the stop value `-1`.",
  },
  "f2-3.2.1-iv-q05": {
    prompt: "What is the final output of the following `for` code segment?\n\n```python\njumlah = 0\nfor n in [2, 4, 6, 8]:\n    jumlah = jumlah + n\nprint(jumlah)\n```",
    explanation: "The `for` loop adds up every element in the list: `2 + 4 + 6 + 8 = 20`.",
  },
  "f2-3.2.1-iv-q06": {
    prompt: "How many times is the word `Tahniah` printed by the following `while` loop?\n\n```python\nkira = 1\nwhile kira <= 5:\n    print(\"Tahniah\")\n    kira = kira + 1\n```",
    explanation: "`kira` takes the values `1, 2, 3, 4, 5` (5 iterations). When `kira` becomes `6`, the condition `6 <= 5` becomes `False` and the loop stops.",
  },
  "f2-3.2.1-iv-q07": {
    prompt: "What is the final value of `x` printed after this `while` loop ends?\n\n```python\nx = 3\nwhile x < 20:\n    x = x * 2\nprint(x)\n```",
    explanation: "Trace of the value of `x`: `3 → 6 → 12 → 24`. When `x = 24`, the condition `24 < 20` becomes `False` and `24` is printed.",
  },
  "f2-3.2.1-iv-q08": {
    prompt: "Referring to Figure 3.14 in the textbook, what is the main difference between a `for` loop and a `while` loop?",
    options: { a: "A `for` loop is for a fixed number of iterations, while a `while` loop is controlled by a condition", b: "A `for` loop can only print text, while a `while` loop only calculates numbers", c: "A `while` loop does not use a colon `:` at the end of the condition", d: "A `for` loop always produces an infinite loop" },
    explanation: "The `for` structure is suitable when the number of rounds (iterations) is fixed, while `while` repeats based on a boolean condition until the condition becomes false.",
  },
  "f2-3.2.1-iv-q09": {
    prompt: "In programming, what is the term for **each single round of repetition** that is carried out inside a loop?",
    options: { a: "Iteration", b: "Identifier", c: "Constant", d: "Bug" },
    explanation: "The part of the code that repeats is called a loop, while each round of repetition carried out is called an iteration.",
  },
  "f2-3.2.1-iv-q10": {
    prompt: "To generate the multiplication table from `1 × n` to `12 × n` (Activity 3.10 in the textbook), which `for` loop header is the most accurate?",
    explanation: "`range(1, 13)` generates exactly the integers `1` to `12` because the stop parameter value `13` is not included.",
  },
  "f2-3.2.1-iv-q11": {
    prompt: "What is the keyboard shortcut in IDLE Python to forcibly stop an **infinite loop** (Computer Practical 3.3)?",
    explanation: "Pressing `Ctrl + C` triggers a `KeyboardInterrupt` to stop the execution of an infinite loop in IDLE Python.",
  },
  "f2-3.2.1-iv-q12": {
    prompt: "How many times is the body of the `while` loop executed for the following code?\n\n```python\nbil = 10\nwhile bil < 5:\n    print(bil)\n    bil = bil + 1\n```",
    options: { a: "0 times", b: "1 time", c: "5 times", d: "Infinite" },
    explanation: "A `while` loop is a pre-test loop: the condition `10 < 5` is tested at the start and is immediately `False`, so the loop body is never entered.",
  },
  "f2-3.2.1-iv-q13": {
    prompt: "What is the term for the part of the code that contains the condition and the steps to **repeat**?",
    accept: ["loop"],
    explanation: "The part of the code that repeats is called a loop (gelung). One round of the loop is called an iteration (lelaran).",
  },
  "f2-3.2.1-iv-q14": {
    prompt: "In the loop heading `for i in range(2, 9):`, what is the term for the numbers `2` and `9`?",
    options: { a: "Identifiers", b: "Bugs", c: "Parameters", d: "Iterations" },
    explanation: "The numbers used in the `range()` function are called parameters. An iteration is one round of the loop, not a number inside the brackets.",
  },
  "f2-3.2.1-iv-q15": {
    prompt: "Which number **cannot** be used as a parameter of the `range()` function?",
    explanation: "The parameters of `range()` must be integers, either positive or negative. 2.5 has a decimal point, so it is not an integer.",
  },
  "f2-3.2.1-iv-q16": {
    prompt: "In the code `for murid in [\"Ali\", \"Siti\"]:`, why does `murid` not need to be declared first?",
    options: { a: "`murid` is a constant whose value does not change", b: "`murid` is formed as soon as `for` is typed", c: "`murid` does not store any data value", d: "`murid` is already stored in the support library" },
    explanation: "`murid` is a loop variable. It is formed automatically and takes the first value in the data.",
  },
  "f2-3.2.1-iv-q17": {
    prompt: "Daniel replaces 50 lines of `print(\"Selamat pagi\")` with one `for` loop. The output stays the same. What is the advantage of this change?",
    options: { a: "The code no longer needs to be tested", b: "The output is doubled", c: "The code becomes shorter", d: "The code no longer needs indentation" },
    explanation: "The repetition control structure lets the same steps run many times without writing them many times. The code does not become long and take up space.",
  },
  "f2-3.2.1-iv-q18": {
    prompt: "A message is displayed 30 times using a loop. The teacher asks for the message to be changed. Why is this easier than with code that has no loop?",
    options: { a: "Only one `print()` line needs to be changed", b: "The message changes by itself on each repeat", c: "All 30 `print()` lines are changed one by one", d: "The loop does not allow the message to be changed" },
    explanation: "In a loop the message is written only once, even though it is displayed many times. Code that uses a loop is easier to improve.",
  },
  "f2-3.2.1-iv-q19": {
    prompt: "`print()` is outside the loop. What is the output of this code segment?\n\n```python\nfor x in [3, 5, 7]:\n    hasil = x * 2\nprint(hasil)\n```",
    explanation: "Each iteration gives `hasil` a new value: 6, 10, then 14. `print()` runs once after the loop ends, so the value from the last iteration is displayed.",
  },
  "f2-3.2.1-iv-q20": {
    prompt: "Kavitha spends RM15 every week while she has enough money. What is the output of this code segment?\n\n```python\nduit = 50\nminggu = 0\nwhile duit >= 15:\n    duit = duit - 15\n    minggu = minggu + 1\nprint(minggu)\n```",
    explanation: "`duit` changes from 50 to 35, 20 and 5. When `duit` is 5, the condition `duit >= 15` is false and the loop stops after 3 iterations.",
  },
  "f2-3.2.1-iv-q21": {
    prompt: "Match each `range()` with the numbers it produces.",
    explanation: "`range(start, stop, step)` stops before the `stop` value. If no start value is given, it starts from 0.",
  },
  "f2-3.2.2-q01": {
    prompt: "Referring to Example 3.28 in the textbook (Charity Sale Program), click the line that triggers the **run-time error** `ValueError: could not convert string to float`.",
    explanation: "On the first line, `float(...)` is placed inside `input(...)` and tries to convert the prompt string to a decimal number. It must be written as `float(input(...))`, like line 2.",
  },
  "f2-3.2.2-q02": {
    prompt: "Referring to Example 3.28 (8% commission for sales > RM800, 5% commission for sales > RM500), a sale of RM900 wrongly gets 5% (**logic error**). Click the condition line that is checked too early and so causes this error.",
    explanation: "The condition `jum_jualan > 500` on line 2 is checked first and `900 > 500` is `True`, so the condition `> 800` is never reached. The correction is to check `jum_jualan > 800` first, followed by `elif jum_jualan > 500:`.",
  },
  "f2-3.2.2-q03": {
    prompt: "Click the line that has a **syntax error** because of a missing colon (`:`).",
    explanation: "The `else` statement on line 4 does not have a colon (`else:`), causing a syntax error.",
  },
  "f2-3.2.2-q04": {
    prompt: "Click the line that causes an **infinite loop** because the counter is updated outside the `while` loop block (wrong indentation).",
    explanation: "Line 4 is not indented into the `while` block, so `pembilang` stays at `1` forever and produces an infinite loop.",
  },
  "f2-3.2.2-q05": {
    prompt: "Click the line that has a **syntax error** because the closing bracket `)` of the function `int(input(...))` was forgotten.",
    explanation: "The first line opens two brackets, `int(input(`, but closes only one bracket `)`. A second closing bracket must be added.",
  },
  "f2-3.2.2-q06": {
    prompt: "This program is meant to print the integers `1` to `5` including `5`, but it stops at `4` (**logic error**). Click the line that needs to be fixed.",
    explanation: "`range(1, 5)` generates only `1, 2, 3, 4`. To include `5`, it needs to be written as `range(1, 6)`.",
  },
  "f2-3.2.2-q07": {
    prompt: "Click the line that has a **syntax error** because the indentation of the `else:` statement is not aligned with the `if`.",
    explanation: "Referring to the TIP on page 150 of the textbook, wrong indentation of the `else:` statement (not aligned in the same column as the `if`) produces an `IndentationError`.",
  },
  "f2-3.2.2-q08": {
    prompt: "Referring to page 150 of the textbook, what is the term for an error in a program and for the process of finding and removing it?",
    options: { a: "Bug; the process of fixing it is debugging", b: "Iteration; the process of fixing it is generalisation", c: "Constant; the process of fixing it is assignment", d: "Identifier; the process of fixing it is compilation" },
    explanation: "A mistake in program code is called a bug (pepijat), while the process of finding and removing it is called debugging (penyahpepijat), also written penyahpepijatan.",
  },
  "f2-3.2.2-q09": {
    prompt: "In Example 3.28 (a leader together with 5 friends runs a charity sale), why does the formula `ind_komisen = jum_komisen / 5` produce a **logic error**?",
    options: { a: "The team has 6 people including the leader, so it needs to be divided by 6", b: "The `/` symbol cannot be used for decimal numbers in Python", c: "Division by 5 triggers a `ZeroDivisionError` at run time", d: "A variable cannot contain an underscore `_`" },
    explanation: "Leader (1 person) + 5 friends = 6 team members. Dividing by 5 produces the wrong individual commission (logic error).",
  },
  "f2-3.2.2-q10": {
    prompt: "The `while` loop below repeats without end. What change turns it into a finite loop?",
    options: { a: "Adding an update of the control variable inside the loop body", b: "Changing the `print()` function inside the loop to `input()` so that the loop waits", c: "Deleting the colon `:` at the end of the `while` line", d: "Changing the loop condition to `while True:` so that the loop is always tested" },
    explanation: "A `while` loop needs an update of the condition/counter inside the loop body so that the `while` condition finally becomes `False` and the loop stops.",
  },
  "f2-3.2.2-q11": {
    prompt: "Why must program testing be done every time a line of code is written, changed or deleted?",
    options: { a: "To make sure the change does not introduce a new bug", b: "So that the size of the `.py` file becomes bigger in the folder", c: "Because Python deletes code automatically if it is not tested", d: "To convert the Python code to machine language manually" },
    explanation: "Every code modification risks introducing a new syntax, run-time or logic error, so continuous testing makes sure the program is still free of bugs and behaves as expected.",
  },
  "f2-3.2.2-q12": {
    prompt: "Raju says testing a program is not important once the code is written. Which statement shows that he is wrong?",
    options: { a: "Testing is part of software development", b: "Testing is the user's job after the software is bought", c: "Testing is only needed for code written by students", d: "Testing replaces the step of writing program code" },
    explanation: "Testing a program is a step that cannot be avoided in software development. Testing makes sure that the program behaves as expected.",
  },
  "f2-3.2.2-q13": {
    prompt: "In Contoh 3.28, sample data is followed through the flow chart with the desk check technique. What tools does this technique need?",
    options: { a: "Printer and scanner", b: "Camera and microphone", c: "Paper and pencil", d: "Robot and sensor" },
    explanation: "A desk check is done by hand. The sample data values are written on paper step by step and the result is compared with the output wanted.",
  },
  "f2-3.2.2-q14": {
    prompt: "When code is run in IDLE Python, an error message appears with a **red mark** on one line. What does this mean?",
    options: { a: "That line has only a logic error", b: "That line has a syntax error", c: "That line has passed the testing process", d: "That line is documentation of the program" },
    explanation: "The red mark shows the line of code with a syntax problem, such as `else` without a colon. A logic error does not display any message.",
  },
  "f2-3.2.2-q15": {
    prompt: "This program should count down from `5` to `1`, but the loop **does not stop**. Click the line that needs to be fixed.",
    explanation: "`kira` keeps increasing, so the condition `kira > 0` is always true. The line should be `kira = kira - 1` so that the loop becomes finite.",
  },
  "f2-3.2.2-q16": {
    prompt: "The total price should be RM20, but this program displays RM10 (**logic error**). Click the line that is in the wrong place.",
    explanation: "`jumlah = 0` is inside the loop, so the total goes back to 0 in every iteration. The line must be placed before the `for` loop.",
  },
  "f2-3.2.2-q17": {
    prompt: "Click the line that has a **syntax error** because the wrong symbol is used to compare two values.",
    explanation: "The `=` sign gives a value to a variable. To compare two values, use `==`, as in `if bayar == yuran:`.",
  },
  "f2-3.2.2-q18": {
    prompt: "This program calculates the average mark of **five** students, but the answer is too large (**logic error**). Click the line that needs to be fixed.",
    explanation: "There are five marks, so the total must be divided by 5. Dividing by the wrong number gives wrong output with no error message.",
  },
  "f2-3.2.2-q19": {
    prompt: "Sort each piece of Python code by its type of error.",
    buckets: { b1: "Syntax error", b2: "Run-time error", b3: "Logic error" },
    cards: { c2: "`if x > 5` written without `:`", c5: "Average of two numbers: `a + b / 2`", c6: "Area of a rectangle: `panjang + lebar`" },
    explanation: "A syntax error breaks the language rules. A run-time error stops the program while it runs. A logic error gives a wrong answer without an error message.",
  },
  "f2-3.2.3-q01": {
    prompt: "Referring to Example 3.29 in the textbook (Yoke Lian's number guessing game), complete the boolean value to stop the loop `while teka == True:` as soon as the user guesses the secret number correctly:\n\n```python\nif rahsia == nombor:\n    teka = ____\n```",
    explanation: "Setting `teka = False` makes the condition `while teka == True:` false at the next check and so ends the game.",
  },
  "f2-3.2.3-q02": {
    prompt: "In Example 3.29, after a correct guess, the program displays `\"Syabas!\"` 5 times using `for i in range(____):`. What integer needs to be filled in?",
    explanation: "`range(5)` generates `0, 1, 2, 3, 4`, which is exactly 5 iterations to print `Syabas!` five times.",
  },
  "f2-3.2.3-q03": {
    prompt: "Trace the final output of `bil_genap` for the following combination of a `for` loop and an `if` selection:\n\n```python\nbil_genap = 0\nfor n in range(1, 8):\n    if n % 2 == 0:\n        bil_genap = bil_genap + 1\nprint(bil_genap)\n```",
    explanation: "`range(1, 8)` tests `1, 2, 3, 4, 5, 6, 7`. The even numbers in it are `2, 4, 6`, which is `3` numbers.",
  },
  "f2-3.2.3-q04": {
    prompt: "Trace the value of `jumlah` printed by the following combined code:\n\n```python\njumlah = 0\nfor x in [10, -5, 20, -3, 15]:\n    if x > 0:\n        jumlah = jumlah + x\nprint(jumlah)\n```",
    explanation: "The condition `if x > 0:` selects only the positive numbers `10, 20, 15`. Their sum is `10 + 20 + 15 = 45`.",
  },
  "f2-3.2.3-q05": {
    prompt: "In a 5-question mathematics quiz program (page 165 of the textbook), each correct answer adds 20 marks:\n\n```python\nskor = 0\nfor s in range(1, 6):\n    jawapan = int(input(\"Berapakah \" + str(s) + \" x 2? \"))\n    if jawapan == s * 2:\n        skor = skor + 20\nprint(skor)\n```\n\nWhat value of `skor` is printed if the student answers **4 questions correctly** and **1 wrongly**?",
    explanation: "The `for` loop asks 5 questions (`s` = 1 to 5). The branch `if jawapan == s * 2:` adds 20 marks each time the answer is correct, which is 4 times (`4 × 20 = 80`).",
  },
  "f2-3.2.3-q06": {
    prompt: "What output is printed by the following code segment?\n\n```python\nkira_a = 0\nfor huruf in \"MALAYSIA\":\n    if huruf == \"A\":\n        kira_a = kira_a + 1\nprint(kira_a)\n```",
    explanation: "The `for` loop checks every character in `\"MALAYSIA\"` and counts the character `\"A\"`, which appears `3` times.",
  },
  "f2-3.2.3-q07": {
    prompt: "Referring to Figure 3.16 in the textbook, what is the main purpose of combining various control structures in a program?",
    options: { a: "To produce a program that is dynamic and can perform various functions", b: "To avoid the use of any variables in the computer's memory", c: "To limit the program so that it has only one stereotyped function", d: "To replace the need to test the program" },
    explanation: "Combining sequence, selection, nested selection and repetition makes real-world applications more dynamic, interesting and multi-functional.",
  },
  "f2-3.2.3-q08": {
    prompt: "A number guessing game program sets a secret number, asks for guesses again and again until one is correct, gives a hint whether the guess is too big or too small, then prints \"Syabas!\" (Well done!) 5 times. Which control structures are used together?",
    options: { a: "Sequence, a `while` loop, `if-elif` selection and a `for` loop", b: "The sequence control structure alone without any condition", c: "Sequence and one single `if` statement without any loop", d: "Sequence and a `for` loop only, without a selection structure" },
    explanation: "This program combines sequential declarations, a `while` loop to keep guessing until correct, a selection structure to give a bigger/smaller hint, and a `for` loop to print 'Syabas!' 5 times.",
  },
  "f2-3.2.3-q09": {
    prompt: "In a number guessing game, the player gets 3 chances. Why is the `while` loop condition combined with a check on the number of chances?",
    options: { a: "So that the game ends when the guess is correct or the chances run out", b: "So that the player keeps guessing without limit until the guess is correct", c: "So that the loop stops after the first guess even if the guess is wrong", d: "So that the `input()` function does not need to be called inside the loop" },
    explanation: "Combining the condition for attempts with `if-else` inside a `while` allows the game to end either when the guess is correct or when the player's number of attempts runs out, so the flow of the game is fair and finite.",
  },
  "f2-3.2.3-q10": {
    prompt: "Arrange the lines of Python code for a simple game of guessing the secret number `49` until the user enters the correct guess.",
    steps: { s4: "    nombor = int(input(\"Masukkan tekaan: \"))", s5: "    if nombor == rahsia:" },
    explanation: "The constant `rahsia` and the flag `teka = True` are set outside the loop (in any order); inside the `while`, the input is read and checked using `if-else`. When the guess is correct, the congratulations message is printed and `teka = False` is updated (these two lines can be swapped) so that the loop stops.",
  },
  "f2-3.2.3-q11": {
    prompt: "Arrange the lines of Python code to read the marks of 5 students using a `for` loop and count how many of them passed (`>= 40`).",
    explanation: "`bil_lulus` is set to zero before the loop, `for i in range(1, 6):` repeats 5 times with the check `if markah >= 40:` inside it, and the final total is printed outside the loop.",
  },
  "f2-3.2.3-q12": {
    prompt: "An application has only one limited function and is seen as stereotyped. What effect is likely?",
    options: { a: "Users have to write its program code", b: "The computer cannot run its code", c: "The application becomes more dynamic", d: "Users are not interested in using it" },
    explanation: "A program with limited functions is less interesting. Combining different control structures gives a program that has many functions and is fun to use.",
  },
  "f2-3.2.3-q13": {
    prompt: "Your group writes documentation in the Python code so that other members can understand it easily. Type the **symbol** used for this documentation.",
    accept: ["#", "hash"],
    explanation: "The `#` tag is used for documentation. Group members can read the explanation and understand the program more easily.",
  },
  "f2-3.2.3-q14": {
    prompt: "In the number guessing game of Contoh 3.29, why is `rahsia` a constant while `nombor` is a variable?",
    options: { a: "The secret number is larger than the guess", b: "The guess is fixed, but the secret number changes", c: "Both of them change in every iteration", d: "The secret number is fixed, but the guess changes" },
    explanation: "The value of `rahsia` stays the same throughout the game. `nombor` receives a new guess from the user in every iteration.",
  },
  "f2-3.2.3-q15": {
    prompt: "Mei Ling saves RM3 on odd days and RM8 on even days until her savings are RM20 or more. What is the output of this code segment?\n\n```python\nwang = 0\nhari = 0\nwhile wang < 20:\n    hari = hari + 1\n    if hari % 2 == 0:\n        wang = wang + 8\n    else:\n        wang = wang + 3\nprint(hari)\n```",
    explanation: "`wang` becomes 3, 11, 14, then 22. After day 4 the condition `wang < 20` is false and the loop stops, so `hari` is 4.",
  },
  "f2-3.2.3-q16": {
    prompt: "Trace this code segment that combines a loop and a selection. What is its output?\n\n```python\ns = 0\nfor n in [12, 45, 30, 38]:\n    if n > s:\n        s = n\nprint(s)\n```",
    explanation: "`s` changes only when `n` is larger than `s`: 0 becomes 12, then 45. The values 30 and 38 are not more than 45, so 45 is displayed.",
  },
  "f2-3.2.3-q17": {
    prompt: "Arrange the login code based on Contoh 3.27. The user enters the id **once**, and is asked to try again while the id is not `123`. After a successful login, `Selamat datang` is displayed three times.",
    explanation: "`while` checks an id that has already been entered, so the first input must come before it. The `for` loop is reached only after the correct id is received.",
  },
  "f2-3.2.3-q18": {
    prompt: "This code checks one guess in the number guessing game. What is its output?\n\n```python\nrahsia = 49\nnombor = 60\nif rahsia == nombor:\n    print(\"Syabas\")\nif rahsia < nombor:\n    print(\"Terlalu besar\")\nif rahsia > nombor:\n    print(\"Terlalu kecil\")\n```",
    options: { d: "Syabas and Terlalu besar" },
    explanation: "`rahsia < nombor` means 49 < 60, which is true. The guess 60 is larger than the secret number, so `Terlalu besar` is displayed.",
  },
};
