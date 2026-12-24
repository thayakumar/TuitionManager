import type { ItemEnglish } from "../../english";

/** Form 5: the teacher's English, keyed by question id. Update it when the Malay changes. */
export const english: Record<string, ItemEnglish> = {
  "f5-1.1-b01": {
    prompt: "Key 1: Encrypt the plaintext password `KUNCI` using the Caesar Cipher with a shift value of `n = 3`. Type the resulting ciphertext.",
    explanation: "A shift of +3 for each letter: K→N, U→X, N→Q, C→F, I→L gives the ciphertext NXQFL.",
  },
  "f5-1.1-b02": {
    prompt: "Key 2: Decrypt the location clue `VWRU VXNDQ` from the treasure hunt activity using the Caesar Cipher with a shift value of `n = 3`.",
    accept: ["STOR SUKAN (sports store)"],
    explanation: "Moving each letter back by a shift of 3: VWRU → STOR and VXNDQ → SUKAN, which forms the location STOR SUKAN (sports store).",
  },
  "f5-1.1-b03": {
    prompt: "Key 3: Sort the following cyber law characteristics by the correct country based on Table 1.1.2.",
    buckets: { as: "United States" },
    cards: { c1: "Computer Crimes Act 1986 under the Department of Justice", c2: "Does not prevent legal online gambling and there is freedom of speech", c3: "Blocks social media such as Facebook through The Great Firewall of China", c4: "Cybersecurity Law enforced by the Public Security Bureau (PSB)", c5: "No restrictions on social media (item 7 of the MSC BoG) but obscenity and gambling are prohibited", c6: "Regulated by SKMM and CyberSecurity Malaysia under the Computer Crimes Act 1997" },
    explanation: "United States: Computer Crimes Act 1986 under the Department of Justice, and legal online gambling is not prevented and there is freedom of speech. China: social media such as Facebook is blocked through The Great Firewall of China, and the Cybersecurity Law is enforced by the Public Security Bureau (PSB). Malaysia: no restrictions on social media (item 7 of the MSC BoG) but obscenity and gambling are prohibited, and it is regulated by SKMM and CyberSecurity Malaysia under the Computer Crimes Act 1997. Note: Table 1.1.2 in the textbook links China's law to the year 1997, but China's Cybersecurity Law was actually passed in 2016 and came into force in 2017.",
  },
  "f5-1.1-b04": {
    prompt: "Key 4: Match each security or career scenario with the correct concept from Chapter 1.1.",
    pairs: { p1: { left: "Encryption and decryption using a pair of different keys", right: "Asymmetric encryption" }, p2: { left: "A fake e-mail pretends to be a bank to trick victims into handing over their passwords", right: "Phishing attack" }, p3: { left: "A password is combined with an additional security key number or biometrics", right: "Double verification" }, p4: { left: "Integrates business management, data analysis and database administration", right: "The field of information support and services" } },
    explanation: "Encryption and decryption using a pair of different keys refers to asymmetric encryption; A fake e-mail pretends to be a bank to trick victims into handing over their passwords refers to a Phishing attack; A password is combined with an additional security key number or biometrics refers to double verification.",
  },
  "f5-1.1-b05": {
    prompt: "Key 5: Choose ALL the social and economic implications for the country that result from hacking and software piracy activities.",
    options: { a: "Threatens the country's creative and software industries", b: "Loss of foreign investors' confidence in funding R&D in our country", c: "Unemployment arises when software and e-business companies stop operating", d: "The country loses income from tax collection", e: "Production of original local software products increases rapidly" },
    explanation: "Hacking and piracy threaten the creative industry, reduce the production of original products, remove investor confidence, create unemployment and harm the country's economy/taxes.",
  },
  "f5-1.1-b06": {
    prompt: "Key 6: A student wrote account security steps in the checklist below, but ONE line contains a practice that is WRONG and dangerous. Tap the problem line.",
    lines: { "0": "1. Enable double verification on e-mail and banking accounts.", "1": "2. Use a password based on your own date of birth, 6 digits long, so that you do not forget it.", "2": "3. Use an encrypted email service such as SafeGmail when sending sensitive documents.", "3": "4. Avoid logging in to financial accounts while using an open public Wi-Fi network." },
    explanation: "Line 2 is wrong because a password must not use personal information such as a date of birth and must be 8 to 12 characters long with a combination of letters, numbers and symbols.",
  },
  "f5-1.1-b07": {
    prompt: "Key 7: Classify each of the following actions as Ethical Behaviour or Unethical Behaviour according to the Computer Ethics Institute guidelines.",
    buckets: { beretika: "Ethical Behaviour", "tidak-beretika": "Unethical Behaviour" },
    cards: { c1: "Considering the social effects on children before publishing a game application", c2: "Being considerate towards new computer users and polite online", c3: "Reading the personal e-mails of employees or friends without their knowledge", c4: "Spreading altered information to damage someone's good name", c5: "Using genuine software according to the number of hardware licences bought" },
    explanation: "Ask whether the action respects other people. Thinking about the effect on users and paying for licences are ethical. Reading someone's e-mail without permission invades privacy, and changing information to harm a name is defamation.",
  },
  "f5-1.1-b08": {
    prompt: "Key 8: Match the four main functions of cryptography with their correct English terms.",
    pairs: { p1: { left: "Maintaining the privacy of information" }, p2: { left: "Guaranteeing that the sender's identity is genuine" }, p3: { left: "Ensuring that data is not altered illegally" }, p4: { left: "Preventing denial or fraud in transactions" } },
    explanation: "Maintaining the privacy of information refers to confidentiality; Guaranteeing that the sender's identity is genuine refers to authentication; Ensuring that data is not altered illegally refers to integrity.",
  },
  "f5-1.1-b09": {
    prompt: "Key 9: Choose ALL the situations that are categorised as cybercrime from the national security perspective.",
    options: { a: "A cyberattack on an airport's air traffic control system", b: "A cyberterrorist intrusion into the national power generation system", c: "A hacktivism attack on the official portal of the defence and military system", d: "Copying a copyrighted MP3 song onto a personal pen drive", e: "Receiving a get-rich-quick scheme e-mail in your personal inbox" },
    explanation: "Attacks on the country's critical infrastructure (air traffic, power generation, military, telecommunications, government systems) and hacktivism fall under the national security perspective.",
  },
  "f5-1.1-b10": {
    prompt: "Key 10: In the symmetric encryption communication process, what is the sequence of changes in the form of the message from the sender to the receiver?",
    options: { a: "Plaintext → encrypted with key K into ciphertext → sent through a medium → decrypted with the same key K into plaintext", b: "Ciphertext → encrypted into plaintext → sent through a medium → decrypted into ciphertext", c: "Plaintext → encrypted with key A → sent through a medium → decrypted with a different key B", d: "Plaintext → sent directly without any change → encrypted by the receiver into ciphertext" },
    explanation: "Figure 1.1.4 shows that in symmetric encryption, the sender's plaintext is encrypted into ciphertext and decrypted back into plaintext by the receiver using the same key.",
  },
  "f5-1.1-b11": {
    prompt: "Key 11: Amir is assigned to develop a desktop software application using Java, C# and C++. Under which main field of computing is Amir's career classified?",
    options: { a: "Network systems and network security", b: "Programming and software development", c: "Information support and services", d: "Web and digital communication" },
    explanation: "According to Table 1.1.3, mastery of Java, C#, C++, .Net, SharePoint and Python for designing and developing system software falls under the field of Programming and software development.",
  },
  "f5-1.1-b12": {
    prompt: "Lock 12: The name of a cyber crime was encrypted as `RJKUJKPI` with the Caesar Cipher, `n = 2`. Decrypt the name.",
    explanation: "Move each letter 2 places to the left: R→P, J→H, K→I, U→S, P→N, I→G. The answer is `PHISHING`, stealing information through e-mails that trick people.",
  },
  "f5-1.1-b13": {
    prompt: "Lock 13: Choose ALL the true statements about cyber law.",
    options: { a: "The authorities set it to punish people who commit offences online", b: "The definition of cyber crime is the same in every country", c: "Its punishments depend on the policy of the country's government", d: "A country can deal with cyber crime without help from other countries", e: "Online gambling is a crime in Islamic countries" },
    explanation: "Each country defines and punishes cyber crime by its own policy. But cyber crime crosses borders, so countries need to work together.",
  },
  "f5-1.1-b14": {
    prompt: "Lock 14: According to the textbook (p. 3), arrange the development of network technology from the earliest to the newest.",
    steps: { s1: "Computers work on their own (stand alone)", s2: "Computers in a local area are linked (LAN)", s3: "Computers over a wide area are linked (WAN)", s4: "The Internet is created" },
    explanation: "Networks grew from small to large: single computers, a local area, a wide area, and finally the Internet.",
  },
  "f5-1.1-b15": {
    prompt: "Lock 15: Match each act with the ethics guideline it breaks.",
    pairs: { p1: { left: "Stealing a victim's account data to get money", right: "Do not use a computer to steal" }, p2: { left: "Changing facts about a neighbour and spreading them", right: "Do not act as a false witness" }, p3: { left: "Spreading a virus so that other people's files are damaged", right: "Do not intend to harm others" }, p4: { left: "Selling a violent game for small children", right: "Consider the social effect of the programs you build" } },
    explanation: "Find the main intention or effect of each act: taking property, ruining a name, damaging files, or having a bad influence on society.",
  },
  "f5-1.1-b16": {
    prompt: "Lock 16: Wei Jie's notes on cryptography have ONE wrong line. Tap that line.",
    lines: { "0": "Cryptography deals with data security problems.", "1": "Plaintext is data before it is encrypted.", "2": "Encryption changes plaintext into ciphertext.", "3": "Symmetric encryption uses a pair of different keys.", "4": "Decryption changes ciphertext into plaintext." },
    explanation: "Symmetric means that the same key is used to encrypt and decrypt. A pair of different keys belongs to asymmetric encryption.",
  },
  "f5-1.1-b17": {
    prompt: "Lock 17: A complaint centre gets six reports. Sort each report by the point of view of cyber crime.",
    buckets: { b1: "Private users and institutions", b2: "National security" },
    cards: { c1: "A pupil's social media account is hacked", c2: "A fake website copies an online shop", c3: "A teenager is bullied in a chat group", c4: "Cyber terrorists knock out the telecommunications network of the whole country", c5: "A military system is broken into from abroad", c6: "Activists hack a government system in protest (hacktivism)" },
    explanation: "Ask who the target is. If it is a person or a company, it is from the view of users and institutions. If critical infrastructure or government systems are attacked, it threatens national security.",
  },
  "f5-1.1-b18": {
    prompt: "Lock 18: A worker enters the company's pay system without authority and changes the amount of his pay. Which Malaysian act fits best?",
    options: { a: "Copyright Act", b: "Telemedicine Act", c: "Digital Signature Act", d: "Computer Crimes Act" },
    explanation: "Unauthorised access to a computer, or changing its programs or data, is an offence under the Computer Crimes Act.",
  },
  "f5-1.1.1-q01": {
    prompt: "Sort each of the following technological developments into the correct category of positive computing innovation.",
    buckets: { rangkaian: "Network Technology", storan: "Storage Technology", os: "Operating System" },
    cards: { c1: "The shift from stand-alone computers to LAN, WAN and the Internet", c2: "The change from IPv4 addresses to IPv6 to support IoT devices", c3: "The evolution from IBM's 5 MB hard disk (1956) to the existence of cloud storage", c4: "Storing data using optical discs and pen drives", c5: "The Android, iOS and BlackBerry platforms on mobile devices", c6: "The network operating system (NOS) installed on a server computer" },
    explanation: "Look at what changed. Networking is how computers connect and are addressed, storage is where data is kept, and an operating system is the software that controls a device.",
  },
  "f5-1.1.1-q02": {
    prompt: "Classify the following examples of cyber threats according to the two perspectives on cybercrime outlined in the textbook.",
    buckets: { pengguna: "Private User & Institution Perspective", negara: "National Security Perspective" },
    cards: { c1: "Theft of banking information through fake e-mails (phishing)", c2: "Cyberterrorist attacks on air traffic control systems", c3: "Cyberbullying, get-rich-quick schemes and online gambling", c4: "Cyber sabotage of power generation systems and military systems", c5: "Copying copyrighted software illegally (piracy)", c6: "Hacktivism (a combination of hacking and activism) against government systems" },
    explanation: "Ask who the target is. If the victim is a person or an institution, the threat falls under the user's perspective. If the target is a government system or a key national facility, it affects national security.",
  },
  "f5-1.1.1-q03": {
    prompt: "Decide whether each of the following situations is a positive effect of innovation (online systems) or a negative effect of innovation (cybercrime).",
    buckets: { positif: "Positive Effect (Online Systems)", negatif: "Negative Effect (Cybercrime)" },
    cards: { c1: "Paying bills and transferring money through an e-banking system", c2: "21st-century virtual learning through an e-learning portal", c3: "Silent installation of malware through a public Wi-Fi connection", c4: "A Distributed Denial-of-Service (DDoS) attack to cripple a server", c5: "Buying and selling goods across borders through an e-commerce system", c6: "Sending virus-infected e-mail attachments that delete the data on the recipient's computer" },
    explanation: "Online systems make daily tasks such as paying, learning and trading easier. Cybercrime uses the same technology to steal from, damage or shut down other people's systems.",
  },
  "f5-1.1.1-q04": {
    prompt: "Sort the following attack characteristics into Phishing or Malware (malicious software) threats.",
    buckets: { phishing: "Phishing Attack", malware: "Malware / Virus Attack" },
    cards: { c1: "Pretending to be a well-known organisation such as a bank through e-mail", c2: "Tricking users into handing over their own credit card numbers and passwords", c3: "A special program that infects a computer system without the owner knowing", c4: "Reducing memory space and deleting files after an attachment is opened", c5: "Sending copies of itself automatically to the victim's e-mail list" },
    explanation: "Phishing tricks people: the victims hand over the information themselves. Malware is a program that attacks the computer and acts by itself once it is in the system.",
  },
  "f5-1.1.1-q05": {
    prompt: "Compare the characteristics of early physical storage with today's cloud storage innovation.",
    buckets: { fizikal: "Traditional Physical Storage", awan: "Cloud Storage" },
    cards: { c1: "IBM's first hard disk in 1956, which had a capacity of only 5 MB", c2: "Floppy disks that must be carried physically", c3: "Data is stored on Internet servers and can be accessed anywhere", c4: "The same file can be accessed at any time through various devices with Internet coverage" },
    explanation: "Physical storage has to be with the user and its capacity is limited. Cloud storage keeps data on Internet servers, so it can be reached from any device connected to the Internet.",
  },
  "f5-1.1.1-q06": {
    prompt: "What change in network address protocol is needed to support the growing number of electronic devices in the development of the Internet of Things (IoT)?",
    options: { a: "IPv4 replaces IPv6", b: "IPv6 replaces IPv4", c: "LAN replaces WAN", d: "Stand-alone computers replace server networks" },
    explanation: "The development of IoT requires a far larger number of IP numbers for electronic devices, so IPv6 was introduced to replace IPv4.",
  },
  "f5-1.1.1-q07": {
    prompt: "Why are cybercrime cases difficult to prove in terms of the offender's identity, method, purpose and location of the incident?",
    options: { a: "Because all cybercrime only involves the physical theft of computer hardware", b: "Because cybercrime can be committed remotely through the Internet without the criminal being physically present", c: "Because no cyber laws have ever been drafted in any country", d: "Because modern operating system software does not record any network activity" },
    explanation: "The borderless world allows cybercriminals to attack remotely through the Internet without needing to be physically at the scene.",
  },
  "f5-1.1.1-q08": {
    prompt: "A hacker altered the control system of a city's main traffic lights, causing severe congestion and road accidents. According to the textbook's classification, which category does this case fall into?",
    options: { a: "Cybercrime from the national security perspective", b: "Commercial software piracy activity", c: "A phishing attack through e-mail impersonation to steal personal information", d: "Not a cybercrime because it does not involve the theft of bank money" },
    explanation: "An attack on critical infrastructure and traffic/industrial control systems threatens public safety and the peace of the country, so it is categorised under the national security perspective.",
  },
  "f5-1.1.1-q09": {
    prompt: "What does the term malware mean in the field of computing security?",
    options: { a: "An impersonation e-mail from a banking institution to trick users into revealing account numbers and passwords", b: "Cloud storage server hardware that is damaged so that user data cannot be accessed", c: "Malicious software that infects a computer system without the owner realising it", d: "A combination of hacking activity and political activism" },
    explanation: "Malware comes from the words malicious software, which infects a computer system without the owner realising it in order to damage or steal data.",
  },
  "f5-1.1.1-q10": {
    prompt: "A combination of innovations in three main technology fields has stimulated the existence of online systems such as e-banking, e-commerce and e-learning. What are the three fields?",
    options: { a: "Network technology, storage technology and operating systems", b: "Cryptography, piracy and digital forensics", c: "Machine language, assembly language and logic gates", d: "Input devices, output devices and power supply" },
    explanation: "Figure 1.1.2 stresses that innovations in network technology, storage technology and operating systems contribute directly to the existence of online systems.",
  },
  "f5-1.1.1-q11": {
    prompt: "What does **cyber crime** mean?",
    options: { a: "Hard disk failure that makes data in a computer system get lost by accident", b: "Misusing computing technology and the Internet to carry out criminal activity", c: "Using the Internet to look for, share and spread information quickly and easily", d: "Creating a new operating system to control a network of server computers" },
    explanation: "The key word is misuse. The same technology can be helpful, but it becomes a tool of crime when it is used to damage, steal or change data.",
  },
  "f5-1.1.1-q12": {
    prompt: "The Internet has created a borderless world. What is a **negative** effect of this?",
    options: { a: "Pupils can learn in a 21st century classroom with the help of technology", b: "Computers go back to working on their own without any network", c: "Traders can do business with customers in other countries", d: "Criminals can exploit many kinds of activity in cyberspace" },
    explanation: "When borders no longer block contact, the chances open to everyone are open to criminals too. Learning and trading are positive effects.",
  },
  "f5-1.1.1-q13": {
    prompt: "Devi's computer has a good processor, memory and hard disk, but it cannot work because no software controls the operation of the whole system. What must be installed?",
    options: { a: "An e-learning system", b: "Cloud storage", c: "An operating system", d: "Social media" },
    explanation: "A computer works because it has an operating system, the software that controls the operation of the whole system. E-learning, cloud storage and social media are used only once the computer can run.",
  },
  "f5-1.1.1-q14": {
    prompt: "A group of activists hacks a government portal and puts their protest message on it. What is the term for this act?",
    options: { c: "Piracy" },
    explanation: "Hacktivism joins hacking and activism: the hacking is done to support a cause. Phishing tricks victims into giving away information.",
  },
  "f5-1.1.1-q15": {
    prompt: "Sort each situation into the correct example of cyber crime.",
    buckets: { b1: "Fraud", b2: "Threats", b3: "Copyright breach" },
    cards: { c1: "A buyer pays for a phone on a fake website and it never arrives", c2: "A victim is asked to pay a fee to receive a prize that does not exist", c3: "Someone forces a victim to pay money or else her photos will be spread", c4: "A message says the company's data will be wiped if money is not sent", c5: "A new film is uploaded for the public to watch without the owner's permission", c6: "Copies of software are shared illegally on the Internet" },
    explanation: "Fraud tricks victims into handing over money willingly, threats frighten victims into paying, while copyright breach copies or shares other people's work without permission.",
  },
  "f5-1.1.1-q16": {
    prompt: "Sort these statements into the ordinary phone of the past or the smartphone.",
    buckets: { b1: "Ordinary phone of the past", b2: "Smartphone" },
    cards: { c1: "Used only to make calls and send text", c2: "Does not have the features of a computer", c3: "Has an operating system such as Android or iOS", c4: "Combines the features of a computer and a phone", c5: "Can have social media apps installed on it" },
    explanation: "Progress in operating systems turned the phone into more than a calling tool. A smartphone is a computer and an ordinary phone in one.",
  },
  "f5-1.1.1-q17": {
    prompt: "A company does research to make better storage. Which of these projects is **not** research in storage technology?",
    options: { a: "Changing the material of the disk so that it lasts longer", b: "Adding more IP numbers for electronic devices", c: "Making the device smaller without reducing its capacity", d: "Raising the speed of saving and reading data" },
    explanation: "Storage research looks at capacity, disk material, device size and speed. The number of IP addresses belongs to network technology.",
  },
  "f5-1.1.2-q01": {
    prompt: "Three of the following options are among the seven important components of ethics in computing. Choose the one option that is NOT one of these components.",
    options: { a: "Honesty", b: "Commercial profit", c: "Professionalism", d: "Compliance with the law" },
    explanation: "The seven important components of ethics in computing are Honesty, Respect, Confidence, Professionalism, Responsibility, Communication and Compliance with the law.",
  },
  "f5-1.1.2-q02": {
    prompt: "Three of the following situations are UNETHICAL activities in computing, while one situation is ethical. Identify the ethical situation.",
    options: { a: "Asking the owner of a laptop for permission before using their computer to print an assignment", b: "Copying the code of someone else's website, slightly changing the colours and publishing it as your own work", c: "An employer secretly reading employees' personal e-mails without their knowledge", d: "Making copies of copyrighted software to give to classmates for free" },
    explanation: "Asking for the owner's permission before using their computer resources follows guideline 7 of the Computer Ethics Institute (do not use another user's computer resources without permission).",
  },
  "f5-1.1.2-q03": {
    prompt: "Which organisation proposed the 10 ethical guidelines as a standard reference for governing the conduct of all computer users?",
    options: { a: "Computer Ethics Institute", d: "Malaysian Communications and Multimedia Commission (SKMM)" },
    explanation: "The ten ethical guidelines for computer users in Table 1.1.1 were proposed by the Computer Ethics Institute.",
  },
  "f5-1.1.2-q04": {
    prompt: "Three of the following actions break the guideline 'Do not use a computer to bear false witness'. Choose the one action that breaks a DIFFERENT ethical guideline.",
    options: { a: "Spreading false news on social media to damage someone's dignity", b: "Falsely changing someone's profile information so that it harms their good name", c: "Making defamatory statements about a co-worker through an online forum", d: "Using a computer in another user's lab without first asking the owner's permission" },
    explanation: "Using someone else's computer without permission breaks guideline 7 (using computer resources without permission), not guideline 5 (bearing false witness).",
  },
  "f5-1.1.2-q05": {
    prompt: "A software developer produces a video game for children without filtering out extreme violence that has a negative effect on their emotions. Which ethical guideline has been ignored?",
    options: { a: "Consider the social effects of the programs and systems that are developed", b: "Do not use another user's computer resources without permission", c: "Do not intrude into other users' computer files", d: "Do not use other people's intellectual property as your own" },
    explanation: "Guideline 9 of the Computer Ethics Institute requires software developers to consider the social effects that the programs or systems they develop have on society, especially on children.",
  },
  "f5-1.1.2-q06": {
    prompt: "Three of the statements below are in line with guideline 10 (use computers with consideration and respect for other users), EXCEPT one. Which is the odd one out?",
    options: { a: "Being polite and avoiding abusive language when communicating on the Internet", b: "Being considerate and patient in helping new computer users who are still learning to use applications", c: "Respecting other online users' time, resources and personal space", d: "Sending bulk promotional e-mails (spam) to thousands of unknown users" },
    explanation: "Sending spam advertisements without permission to strangers disturbs other users' personal space, time and resources.",
  },
  "f5-1.1.2-q07": {
    prompt: "Which of the following situations is a breach of the guideline 'Do not intrude into other users' computer files'?",
    options: { a: "Reading personal messages and spying on document folders in a friend's computer without their permission", b: "Installing open source software on your own personal computer", c: "Sharing an official school donation campaign poster in the class group with the administrator's permission", d: "Buying a genuine licence for graphics editing software for a club's use" },
    explanation: "Spying on files or reading other people's personal messages without permission is an invasion of privacy that is forbidden under guideline 3 of the Computer Ethics Institute.",
  },
  "f5-1.1.2-q08": {
    prompt: "Company X bought 5 valid licences for a piece of design software but installed it on 20 office computers. Choose the most accurate assessment.",
    options: { a: "Ethical because the company has paid for at least 5 original licences", b: "Unethical and in breach of the copyright terms because the number of devices exceeds the number of licences allowed", c: "Ethical as long as the computers are in the same office building", d: "Only considered wrong if the company resells the software to the public" },
    explanation: "Copying or installing licensed software beyond the set limit on the number of devices breaks copyright and ethical guideline 6 (copying software without permission).",
  },
  "f5-1.1.2-q09": {
    prompt: "Three of the following agencies or entities have a role in handling cybersecurity issues and multimedia regulation in Malaysia. Choose the one that is NOT a relevant agency.",
    options: { a: "Malaysian Communications and Multimedia Commission (SKMM)" },
    explanation: "SKMM, CyberSecurity Malaysia and the Cyber999 complaints centre operate in Malaysia, while the Department of Homeland Security is a security agency in the United States.",
  },
  "f5-1.1.2-q10": {
    prompt: "Choose ALL the components that are among the seven important components of ethics in computing.",
    options: { a: "Respect", b: "Confidence", c: "Responsibility", d: "Communication", e: "Market monopoly", f: "Absolute secrecy without laws" },
    explanation: "Respect, Confidence, Responsibility and Communication, together with Honesty, Professionalism and Compliance with the law, complete the seven important components of ethics in computing. Market monopoly and absolute secrecy without laws are not components of ethics.",
  },
  "f5-1.1.2-q11": {
    prompt: "Based on the textbook's reinforcement exercise and the Computer Ethics Institute guidelines, choose ALL the actions that are categorised as UNETHICAL.",
    options: { a: "Creating virus software and spreading it to manipulate other users' files", b: "Downloading illegal software onto a school computer so that it disrupts how the computer works", c: "Commercialising software that is someone else's intellectual property without the creator's permission", d: "Developing educational software for children that instils good values", e: "Asking a friend's permission before borrowing their laptop" },
    explanation: "Creating a virus (guideline 1), downloading illegal software onto another party's computer (guideline 2) and commercialising other people's intellectual property without permission (guideline 8) are unethical activities. Developing educational software that instils good values and asking permission before borrowing a friend's computer are ethical actions.",
  },
  "f5-1.1.2-q12": {
    prompt: "Choose ALL the ethical and cautious steps that users should practise to avoid becoming victims of phishing e-mails.",
    options: { a: "Checking that the sender's e-mail address is genuine and not clicking suspicious links", b: "Not revealing credit card numbers, login names or passwords through an e-mail reply", c: "Reporting scam e-mails to the bank or a complaints channel such as Cyber999", d: "Replying to the e-mail with your real password to test whether the website is genuine", e: "Forwarding the phishing e-mail to other friends so that they also fill in their details" },
    explanation: "Banking institutions do not ask for passwords through e-mail; users need to check the sender, keep login credentials secret and report phishing attempts. Replying with your real password or forwarding the e-mail to friends only helps the scammer.",
  },
  "f5-1.1.2-q13": {
    prompt: "What is meant by **ethics in computing**?",
    options: { a: "A guiding standard that controls how computer users behave so that they are more moral", b: "Rules of the authorities for punishing people who commit offences online", c: "A method of changing plaintext into secret code so that user data cannot be read", d: "Protection for creative works given to their creator for a certain time" },
    explanation: "Ethics guides behaviour so that it is moral. Rules that bring punishment are cyber laws, and protection of works is copyright.",
  },
  "f5-1.1.2-q14": {
    prompt: "Kamal takes customers' credit card data through the shop's computer, then uses it to get money. Which ethics guideline best describes this offence?",
    options: { a: "Do not use a computer to bear false witness", b: "Do not claim other people's intellectual property as your own", c: "Do not use a computer to steal", d: "Consider the social effect of the programs you build" },
    explanation: "Taking personal data to gain money is stealing with a computer. False witness is about spreading untrue news.",
  },
  "f5-1.1.2-q15": {
    prompt: "Choose ALL the acts that break the guideline 'Do not disturb other people's privacy or computer work'.",
    options: { a: "Downloading illegal software to a friend's computer until it does not work properly", b: "Using a computer to disturb another person's private affairs", c: "Closing a program that a friend is using so that his work is lost", d: "Installing genuine software on your own computer", e: "Asking for permission before using your sister's computer" },
    explanation: "This guideline protects two things: a person's private affairs and the work done on the computer. A computer that stops working properly also disturbs its owner's work.",
  },
  "f5-1.1.2-q16": {
    prompt: "A pupil creates a virus and sends it to classmates so that their files are damaged. Which ethics guideline is broken?",
    options: { a: "Do not use or copy other people's software without the owner's permission", b: "Do not use other users' computer resources without permission", c: "Do not claim other people's intellectual property as your own", d: "Do not use a computer with the intention of harming others" },
    explanation: "The intention to damage other users' data or files makes this act harmful to others, the first thing the ethics guidelines forbid.",
  },
  "f5-1.1.2-q17": {
    prompt: "Lina changes the name on a computer game made by Farid, then sells it as her own creation. Which ethics guideline fits this case best?",
    options: { a: "Do not claim other people's intellectual property as your own", b: "Do not disturb other people's privacy or computer work", c: "Do not intrude into other users' computer files", d: "Do not use a computer to bear false witness" },
    explanation: "The game is Farid's intellectual property. Lina's offence is claiming another person's work as her own and selling it without permission.",
  },
  "f5-1.1.2-q18": {
    prompt: "Why was the Malaysian Communications and Multimedia Commission (SKMM) set up in 1998?",
    options: { a: "To propose 10 ethics guidelines to the world's computer users", b: "To create e-mail encryption software for Internet users", c: "To sell legal software licences to schools and companies", d: "To regulate the industry using the powers given by its acts" },
    explanation: "SKMM is a regulator. Its powers come from acts. The ethics guidelines were proposed by the Computer Ethics Institute.",
  },
  "f5-1.1.2-q19": {
    prompt: "Mei Ling's list of the seven components of computing ethics already has Respect, Confidence, Responsibility and Communication. Choose ALL the components still missing.",
    options: { a: "Honesty", b: "Speed", c: "Professional", d: "Profit", e: "Obeying the law", f: "Competition" },
    explanation: "The seven are Honesty, Respect, Confidence, Professional, Responsibility, Communication and Obeying the law. Speed, profit and competition are not ethical values.",
  },
  "f5-1.1.2-q20": {
    prompt: "Choose ALL the actions that follow guideline 10, which is to show consideration and respect to other users.",
    options: { a: "Patiently helping your grandfather, who is just learning to send e-mail", b: "Using rude language after losing an online game", c: "Replying politely to a comment by someone who disagrees with you", d: "Entering other people's private chat group without being invited", e: "Not sending big files again and again, so that other people's time and resources are not wasted" },
    explanation: "This guideline asks us to be polite, to respect other people's personal space, time and resources, and to be considerate to new users.",
  },
  "f5-1.1.3-q01": {
    prompt: "Match each network data security measure with its correct description.",
    pairs: { p1: { left: "Encrypted email", right: "Encrypts the content of sensitive information sent through electronic mail" }, p2: { left: "Double verification", right: "Combines a password with a second layer such as a security key number" }, p3: { left: "Password", right: "The main verification layer, using a combination of letters, symbols and numbers (8–12 characters)" }, p4: { left: "Biometric verification", right: "Uses a user's unique physical features, such as a fingerprint or iris scan" } },
    explanation: "Each measure protects a different part. Encryption protects the content of a message, while a password, double verification and biometrics make sure only the right user gets in. Biometrics relies on a feature of the body, not on something remembered.",
  },
  "f5-1.1.3-q02": {
    prompt: "Match the following examples of applications or elements with the correct category of security measure.",
    pairs: { p1: { left: "SafeGmail, Hushmail and RMail", right: "Services for sending encrypted email" }, p2: { right: "An example of a strong password that is 8 characters long" }, p3: { left: "Date of birth and identity card number", right: "Personal information that must be avoided when creating a password" }, p4: { left: "Password + additional security key code", right: "Components that complete the two-layer verification method" } },
    explanation: "`W#uy4266` is strong because it mixes capital letters, small letters, a symbol and numbers. A birth date and an identity card number are easy to guess, so avoid them. The extra key code is the second layer if the password leaks.",
  },
  "f5-1.1.3-q03": {
    prompt: "Match the following security weaknesses with the threat risk that can easily occur.",
    pairs: { p1: { left: "Relying on only one password layer", right: "The account can be broken into straight away once a hacker successfully guesses the password" }, p2: { left: "Carrying out banking transactions over open public Wi-Fi", right: "Network communication data is easily intercepted by a hacker's special device" }, p3: { left: "Sending confidential documents through ordinary e-mail without encryption", right: "The message content can be read directly as the original text if it is intercepted" }, p4: { left: "Using your own name as a password", right: "The probability of an intruder guessing the password becomes very high" } },
    explanation: "Relying on only one password layer refers to the account being broken into straight away once a hacker successfully guesses the password; Carrying out banking transactions over open public Wi-Fi refers to network communication data being easily intercepted by a hacker's special device; Sending confidential documents through ordinary e-mail without encryption refers to the message content being readable directly as the original text if it is intercepted.",
  },
  "f5-1.1.3-q04": {
    prompt: "Match the following user situations with the most suitable data security measure to practise.",
    pairs: { p1: { left: "A lawyer needs to send a client's private agreement document by e-mail", right: "Use an e-mail encryption service such as iSafeguard or safe-mail.net" }, p2: { left: "A user wants their e-banking account to stay safe even if the password is leaked", right: "Enable double verification with a security key code" }, p3: { left: "A new student registers for an online learning portal account", right: "Create a password of 8 to 12 characters that combines letters, numbers and symbols" }, p4: { left: "A company wants to verify access to the server room without a physical card", right: "Install a fingerprint biometric scanner or facial recognition" } },
    explanation: "A lawyer needs to send a client's private agreement document by e-mail refers to using an e-mail encryption service such as iSafeguard or safe-mail.net; A user wants their e-banking account to stay safe even if the password is leaked refers to enabling double verification with a security key code; A new student registers for an online learning portal account refers to creating a password of 8 to 12 characters that combines letters, numbers and symbols.",
  },
  "f5-1.1.3-q05": {
    prompt: "Match the following security services or terms with their role in a computer network.",
    pairs: { p1: { left: "infoencrypt and iSafeguard", right: "Website solutions for sending encrypted e-mail" }, p2: { left: "A second security key number", right: "An additional barrier after the first password layer has been passed" }, p3: { left: "A length of 8 to 12 mixed characters", right: "Lowers the probability of a hacker guessing the password combination" }, p4: { left: "Online financial transactions", right: "High-value network activity that needs protection from interception" } },
    explanation: "A long, mixed password is harder to guess, and the second key number still stops a hacker who already knows the password. An encrypted e-mail cannot be read even if it is intercepted.",
  },
  "f5-1.1.3-q06": {
    prompt: "Based on the Form 5 Computer Science textbook, what are the features of a good password for preventing an account from being broken into?",
    options: { a: "It uses your own identity card number so that it is easy to remember", b: "It consists of a combination of letters, symbols and numbers, between 8 and 12 characters", c: "It uses your date of birth with a length of exactly 4 numeric characters only", d: "It uses the user's full name in lowercase letters without any symbols" },
    explanation: "A good password is built from a combination of letters, symbols and numbers with a length of between 8 and 12 characters (for example W#uy4266) and does not use personal information.",
  },
  "f5-1.1.3-q07": {
    prompt: "How does the double verification method protect a user's account if a hacker manages to steal the password?",
    options: { a: "The hacker has to type the stolen password twice in a row without any mistakes", b: "The system will change the user's e-mail to plaintext automatically", c: "The hacker still has to get past the second layer, such as a security key number or biometric verification", d: "A password is no longer needed at all once double verification is enabled" },
    explanation: "In Figure 1.1.3, account access requires a Password + Another Security Key Number (or biometrics). Without the second layer, the intruder still fails to enter the account.",
  },
  "f5-1.1.3-q08": {
    prompt: "Of the following password choices, which one BEST meets the password security guidelines for a student named Aiman who was born in 2009?",
    explanation: "K@t79mP#42 has 10 characters (within the range of 8–12 characters), combines uppercase letters, lowercase letters, numbers and symbols, and is free of Aiman's personal information.",
  },
  "f5-1.1.3-q09": {
    prompt: "Why does theft of personal information happen easily when users browse the Internet and log in to bank accounts using open Wi-Fi in public places?",
    options: { a: "Data traffic on unencrypted public Wi-Fi is easily intercepted by cybercriminals on the same network", b: "Public Wi-Fi is slower, so the bank's website does not have time to encrypt the data before the login session ends", c: "Banks block all connections from public Wi-Fi, so users are forced to use unsafe fake websites", d: "Public Wi-Fi services prevent the use of uppercase letters in passwords" },
    explanation: "On public Wi-Fi without encryption, a hacker on the same network can intercept data or send malware. Avoid banking on this kind of network.",
  },
  "f5-1.1.3-q10": {
    prompt: "Which of the following are examples of services that allow users to send encrypted email?",
    options: { a: "SafeGmail, Hushmail and RMail", b: "DEV C++, Turbo C and javac", c: "Adobe Photoshop and SharePoint", d: "DRAM and ROM" },
    explanation: "The textbook lists SafeGmail, RMail, infoencrypt, Hushmail, iSafeguard and safe-mail.net as solutions for sending encrypted e-mail.",
  },
  "f5-1.1.3-q11": {
    prompt: "Why must data security in computer networks be given attention?",
    options: { a: "Its weakness stops the computer from switching on without the right password", b: "A safe network no longer needs any password or user verification", c: "Its weakness makes it easy for criminals to intercept the network and steal information", d: "A safe network makes every e-mail travel faster" },
    explanation: "E-mails and money transactions travel through the network. If the network is weak, criminals can intercept the data on the way and steal personal information.",
  },
  "f5-1.1.3-q12": {
    prompt: "Four accounts have different verification layers. Which account is the **hardest** to break into?",
    options: { a: "Siti's account: only a long password that is changed every month", b: "Tan's account: password, security key number and biometrics", c: "Raj's account: the same password typed twice at log in", d: "Aida's account: password and security key number" },
    explanation: "Count the different layers, not how many times you type. Tan's account has three layers, so an intruder must get past three different barriers.",
  },
  "f5-1.1.3-q13": {
    prompt: "Salmah chooses the password `salmah7`. What are the **two** weaknesses of this password?",
    options: { a: "It contains a number and has more than 12 characters", b: "It contains her own name and has fewer than 8 characters", c: "It contains her own name and has more than 12 characters", d: "It contains a number and has no capital letters" },
    explanation: "`salmah7` has only 7 characters and is built from the user's name, so it is easy to guess. A good password has 8 to 12 characters and mixes letters, symbols and numbers.",
  },
  "f5-1.1.3-q14": {
    prompt: "Rizal was born on 17 May 2009. Match each password he thinks of with the correct judgement.",
    pairs: { p1: { right: "Good: letters, symbols and numbers, 8 characters" }, p2: { right: "Weak: built from a date of birth" }, p3: { right: "Weak: too short" }, p4: { right: "Weak: letters only, no symbols or numbers" } },
    explanation: "Check three things: a mix of letters, symbols and numbers; a length of 8 to 12 characters; and no personal information. A password that fails even one of these is weak.",
  },
  "f5-1.1.3-q15": {
    prompt: "Account X uses only a password. Account Y uses a password and a security key number. Match each case with its result.",
    pairs: { p1: { left: "A hacker knows the password of Account X", right: "The hacker gets straight in because there is only one layer" }, p2: { left: "A hacker knows only the password of Account Y", right: "The hacker is stopped at the second layer" }, p3: { left: "A hacker does not know the password of Account Y", right: "The hacker is stopped at the first layer" }, p4: { left: "The owner enters both details of Account Y correctly", right: "The owner gets in after passing two layers" } },
    explanation: "The password is the first layer and the security key number is the second. Double verification still protects the account even after the first layer is hacked.",
  },
  "f5-1.1.3-q16": {
    prompt: "Which of these e-mails **most needs** to be encrypted before it is sent?",
    options: { a: "An invitation to the school Open Day to all parents", b: "A link to the latest sports news to a team mate", c: "A public bus timetable to the members of a tour group", d: "A copy of an identity card and an account number to a lawyer" },
    explanation: "E-mail encryption is normally used for sensitive or personal information. Invitations, news and bus timetables are meant to be public.",
  },
  "f5-1.1.4-q01": {
    prompt: "Encrypt the plaintext `SIBER` using the Caesar Cipher with a shift value of `n = 3`. Type the resulting ciphertext.",
    explanation: "Shift 3 letters to the right: S→V, I→L, B→E, E→H, R→U. So the ciphertext is VLEHU.",
  },
  "f5-1.1.4-q02": {
    prompt: "Decrypt the ciphertext `NDQWLQ` from the textbook's treasure hunt activity, given the shift value `n = 3`.",
    accept: ["KANTIN (canteen)"],
    explanation: "To decrypt with n = 3, move each letter back 3 positions: N→K, D→A, Q→N, W→T, L→I, Q→N, which gives KANTIN (canteen).",
  },
  "f5-1.1.4-q03": {
    prompt: "Decrypt the ciphertext `NRSHUDVL` using the Caesar Cipher with a shift value of `n = 3`.",
    accept: ["KOPERASI (cooperative)"],
    explanation: "Moving each letter back by a shift of 3: N→K, R→O, S→P, H→E, U→R, D→A, V→S, L→I forms the word KOPERASI (cooperative).",
  },
  "f5-1.1.4-q04": {
    prompt: "Encrypt the plaintext `ZAMAN` using the Caesar Cipher formula `E_3(x) = (x + 3) mod 26` with a shift value of `n = 3`.",
    explanation: "When Z is shifted 3 to the right using mod 26, it wraps back around to A, B, C (Z→C). Next, A→D, M→P, A→D, N→Q gives CDPDQ.",
  },
  "f5-1.1.4-q05": {
    prompt: "Encrypt the plaintext `KUIZ` using the Caesar Cipher with a shift value of `n = 5`.",
    explanation: "Shift each letter 5 positions to the right: K→P, U→Z, I→N, and Z wraps around through A, B, C, D to E. The result is PZNE.",
  },
  "f5-1.1.4-q06": {
    prompt: "Given the ciphertext `EAER`, which was encrypted using the Caesar Cipher with a shift value of `n = 4`, decrypt the ciphertext to plaintext.",
    accept: ["AWAN (cloud)"],
    explanation: "Move each letter back 4 positions: E→A, A goes back 4 letters and wraps around to Z, Y, X, W (A→W), E→A, R→N. So the plaintext is AWAN (cloud).",
  },
  "f5-1.1.4-q07": {
    prompt: "The plaintext `ETIKA` was encrypted using the Caesar Cipher into the ciphertext `JYNPF`. What shift value `n` was used?",
    explanation: "From the letter E to J there are 5 shift steps to the right (F, G, H, I, J), and the same for A to F (B, C, D, E, F). So the shift value n is 5.",
  },
  "f5-1.1.4-q08": {
    prompt: "What is the main difference between symmetric encryption and asymmetric encryption?",
    options: { a: "Symmetric encryption uses the same key for encryption and decryption, while asymmetric encryption uses a pair of different keys", b: "Symmetric encryption uses two different keys, while asymmetric encryption uses one same key", c: "Symmetric encryption does not produce ciphertext, while asymmetric encryption produces ciphertext", d: "Symmetric encryption can only encrypt numbers, while asymmetric encryption only encrypts letters" },
    explanation: "Symmetric encryption uses keys of the same type for both the encryption and decryption processes, while asymmetric encryption uses a pair of different keys.",
  },
  "f5-1.1.4-q09": {
    prompt: "In the field of cryptography, what is the term for the original data that has not gone through the encryption process and the term for data that has been changed into a secret code?",
    options: { a: "Before encryption: ciphertext; After encryption: plaintext", b: "Before encryption: plaintext; After encryption: ciphertext", c: "Before encryption: bytecode; After encryption: machine code", d: "Before encryption: public key; After encryption: private key" },
    explanation: "The original data before encryption is called plaintext, while the result of the secret encoding, which cannot be understood, is called ciphertext.",
  },
  "f5-1.1.4-q10": {
    prompt: "In the Caesar Cipher formula `E_n(x) = (x + n) mod 26`, what is the purpose of the `mod 26` operation?",
    options: { a: "To limit the length of the plaintext message to a maximum of 26 words only", b: "To make sure that a shift that goes past the letter Z wraps back around to the letter A", c: "To multiply the number of letters in the message by 26 asymmetric key pairs", d: "To convert each alphabet character to a 26-bit binary number" },
    explanation: "The value 26 refers to the total number of letters from A to Z. The mod 26 operation allows letters that are shifted past Z to wrap back around to the beginning of the alphabet, starting with A.",
  },
  "f5-1.1.4-q11": {
    prompt: "Which of the following are the four main functions of cryptography today?",
    options: { a: "Maintaining privacy, guaranteeing authenticity, ensuring integrity and preventing denial (nonrepudiation)", b: "Compressing data, backing up files, restoring the system and speeding up the network connection", c: "Increasing the clock speed, reducing storage size, eliminating viruses and filtering social media", d: "Maintaining privacy, guaranteeing availability, speeding up access and backing up data automatically" },
    explanation: "The four main functions of cryptography are maintaining privacy (confidentiality), guaranteeing authenticity (authentication), ensuring integrity, and preventing denial or fraud (nonrepudiation).",
  },
  "f5-1.1.4-q12": {
    prompt: "Why is the Caesar Cipher method not suitable for use on its own to protect critical modern banking transactions?",
    options: { a: "Because Caesar Cipher ciphertext is impossible for the original recipient to decrypt again", b: "Because its structure is too simple, with only 25 possible alphabet shifts, so it is very easy to break", c: "Because this method requires a supercomputer processor to carry out addition", d: "Because the Caesar Cipher can only encrypt vowels" },
    explanation: "Although the Caesar Cipher is easy to carry out for understanding the basic concept of substitution encryption, its very simple structure is easy to break compared with modern algorithms.",
  },
  "f5-1.1.4-q13": {
    prompt: "Which branch of Computer Science deals with data security so that data is not intercepted by a third party?",
    options: { a: "Cryptography", c: "Programming", d: "Computing ethics" },
    explanation: "Cryptography protects data with processes such as encryption, for example during bank transactions and website log in.",
  },
  "f5-1.1.4-q14": {
    prompt: "Which statement about the origin of the Caesar Cipher is **correct**?",
    options: { a: "Created by John Von Neuman and also known as cipher shift", b: "Created by Julius Caesar and also known as asymmetric encryption", c: "Created by Julius Caesar and also known as cipher shift", d: "Created by John Von Neuman and also known as asymmetric encryption" },
    explanation: "The method takes its name from its creator, Julius Caesar. The name cipher shift describes how it works, by shifting letters.",
  },
  "f5-1.1.4-q15": {
    prompt: "Why is the Caesar Cipher called a **substitution** cipher?",
    options: { a: "The key used is replaced by a new key after every letter", b: "The letters of the word change places but stay the same letters", c: "Each plaintext letter is replaced by the binary digits 0 and 1", d: "Each plaintext letter is replaced by another letter of the alphabet" },
    explanation: "Substitution means that the original letter is swapped for the matching letter after the shift. For example, with a shift of 3, every A becomes D.",
  },
  "f5-1.1.4-q16": {
    prompt: "Encrypt the plaintext `LOGIK` using the Caesar Cipher with the shift `n = 4`. Write the ciphertext.",
    explanation: "Each letter moves 4 places to the right: L→P, O→S, G→K, I→M, K→O. The ciphertext is `PSKMO`.",
  },
  "f5-1.1.4-q17": {
    prompt: "Encrypt the plaintext `WAYAR` using the Caesar Cipher with `n = 6`. Remember that letters after Z wrap round to A.",
    explanation: "W goes past Z: X, Y, Z, A, B, C, so W→C. Y→E wraps too. A→G and R→X. The ciphertext is `CGEGX`.",
  },
  "f5-1.1.4-q18": {
    prompt: "The ciphertext `IFKYFW` was made with the Caesar Cipher, `n = 5`. Decrypt it.",
    explanation: "To decrypt, move each letter 5 places to the left: I→D, F→A, K→F, Y→T, W→R. The plaintext is `DAFTAR`.",
  },
  "f5-1.1.4-q19": {
    prompt: "Hafiz encrypts `BUKU` with `n = 2` and gets `ZSIS`. What is Hafiz's mistake?",
    options: { a: "He shifted only once; the correct answer is `CVLV`", b: "He subtracted the shift; the correct answer is `DWMW`", c: "He did not wrap Z round to A; the correct answer is `ASIS`", d: "He made no mistake; `ZSIS` is the correct answer" },
    explanation: "Encryption moves to the right (add n): B→D, U→W, K→M, U→W. Hafiz moved to the left, which is how you decrypt.",
  },
  "f5-1.1.4-q20": {
    prompt: "Ali encrypts a message with Key P. Siva can decrypt it only with a different key, Key Q. What type of encryption is this?",
    options: { a: "Symmetric, because each person uses one key", b: "Symmetric, because the original message comes back", c: "Asymmetric, because it uses a pair of keys", d: "Asymmetric, because the message cannot be opened" },
    explanation: "Compare the key that encrypts with the key that decrypts. If they are the same, it is symmetric. If they differ (a pair), it is asymmetric.",
  },
  "f5-1.1.5-q01": {
    prompt: "Sort the following statements into characteristics of Piracy or Hacking activities.",
    buckets: { "cetak-rompak": "Piracy (Copyright Infringement)", penggodaman: "Hacking" },
    cards: { c1: "Copying and distributing computer software or digital videos without the copyright holder's permission", c2: "Republishing other people's books or recorded works to make illegal profits", c3: "Intercepting network communication to obtain users' important data for exploitation", c4: "Breaking into the database of a company's e-business system to steal customers' personal information", c5: "The offence of infringing the exclusive rights of a work under the Copyright Act 1987 (1997 amendment)", c6: "The offence of unauthorised access to alter computer data under the Computer Crimes Act" },
    explanation: "Piracy is copying someone else's work without permission, so the Copyright Act applies. Hacking is breaking into a system or data without authority, so the Computer Crimes Act applies.",
  },
  "f5-1.1.5-q02": {
    prompt: "Match each of the following descriptions of effects to the corresponding category of implications of hacking and piracy.",
    buckets: { pelabur: "Loss of Investor Confidence", pengangguran: "Unemployment in the Industry", ekonomi: "Harm to the Country's Economic Stability" },
    cards: { c1: "Large foreign capital companies refuse to fund R&D costs because the returns are not convincing", c2: "Foreign investors feel that the country does not provide enough protection for intellectual property", c3: "An e-business company closes after customers withdraw because their personal data is not safe, and its employees lose their jobs", c4: "A software company is forced to stop operating because of losses, so its employees lose their jobs", c5: "The government loses a source of income from taxes collected on legal products", c6: "The public switches to buying counterfeit/pirated goods instead of taxed products" },
    explanation: "Loss of Investor Confidence: large foreign capital companies refuse to fund R&D costs because the returns are not convincing, and foreign investors find that intellectual property is not adequately protected. Unemployment in the Industry: e-business companies abandoned by customers and software companies that make losses are forced to stop operating, so employees lose their jobs. Harm to the Country's Economic Stability: the government loses tax revenue from legal products when the public switches to buying counterfeit or pirated goods.",
  },
  "f5-1.1.5-q03": {
    prompt: "Classify the following as either effects that directly harm Producers & the Creative Industry or Steps to Combat Piracy.",
    buckets: { "kesan-industri": "Implications for the Creative Industry & Original Products", langkah: "Actions to Protect Intellectual Property" },
    cards: { c1: "Music recording, film and book publishing companies suffer heavy losses", c2: "The production of original products keeps falling because of a flood of low-quality copies", c3: "Using original or validly licensed presentation software in schools and offices", c4: "Joint enforcement by KPDNKK and SKMM against distributors of illegal copies" },
    explanation: "Tell effects from actions. Company losses and fewer original products are effects of piracy, while using licensed software and enforcement are efforts to reduce it.",
  },
  "f5-1.1.5-q04": {
    prompt: "Decide which main party bears each of the following negative effects of hacking and piracy.",
    buckets: { pengguna: "Effect on Users / Customers", pencipta: "Effect on Creators / Software Companies", negara: "Effect on the Country" },
    cards: { c1: "Personal data and financial information are exploited after a network is intercepted by a hacker", c2: "Receiving pirated goods or software that are low in quality and carry a malware risk", c3: "Loss of royalties and of capital for research and development (R&D) of new products", c4: "Being forced to close online business operations when customers lose trust", c5: "A drop in the country's tax revenue and a reduction in foreign investment coming in" },
    explanation: "Think about who loses first. Users lose data or get poor goods, creators lose sales and customers, and the country loses tax and investment.",
  },
  "f5-1.1.5-q05": {
    prompt: "Sort the following software usage practices into Legal Use or Piracy Activities.",
    buckets: { sah: "Legal Software Use", rompak: "Piracy Activities" },
    cards: { c1: "Buying an official subscription to presentation software according to the number of computers used", c2: "Using official online applications such as Google Slides with a valid account", c3: "Downloading paid software whose licence key has been bypassed (cracked software)", c4: "Selling optical discs containing a collection of commercial films and software without the copyright owner's permission" },
    explanation: "Legal use means there is permission, through a licence that was bought or an official account. Cracked software and copies sold without permission still break copyright, even if the software works.",
  },
  "f5-1.1.5-q06": {
    prompt: "What is the definition of piracy (copyright infringement) according to the Form 5 Computer Science textbook?",
    options: { a: "The act of intercepting public Wi-Fi network communication using a special antenna to steal users' data and passwords", b: "Copying, publishing or using printed or digital material without the copyright holder's permission", c: "The process of changing plaintext to ciphertext using a symmetric key", d: "Using open source software for free according to the public licence set by its creator" },
    explanation: "Piracy is the copying, publishing or use of printed material or digital recordings (videos, software) without the permission of the copyright holder of that intellectual property.",
  },
  "f5-1.1.5-q07": {
    prompt: "Why do widespread piracy and hacking activities cause foreign investors to lose confidence in investing in a country?",
    options: { a: "Because high R&D costs do not guarantee returns when intellectual property and data are not protected", b: "Because countries with piracy activities do not have any Internet network", c: "Because foreign investors are required to write all software in binary machine language before they are allowed to do business", d: "Because piracy sharply increases the government's tax collection" },
    explanation: "Producing quality products requires high R&D investment. Investors refuse to invest if the protection of intellectual property and data security is in doubt, as this harms returns.",
  },
  "f5-1.1.5-q08": {
    prompt: "How can a hacker's intrusion into an e-business company's data security system contribute to a rise in the unemployment rate?",
    options: { a: "The hacker automatically replaces all the company's employees with industrial robots", b: "Customers withdraw, the company makes heavy losses and is forced to close its operations, and employees are laid off", c: "The government bans all forms of online business forever after a single hacking incident", d: "Employees resign voluntarily because the price of hard disks has gone up" },
    explanation: "When personal data security is not managed properly, customers lose trust and withdraw. A company that makes losses is forced to close its operations, which increases unemployment.",
  },
  "f5-1.1.5-q09": {
    prompt: "How does the public's purchase of pirated goods and software directly harm the country's economic stability?",
    options: { a: "The country suffers losses in tax collection, which is one of its sources of income", b: "The speed of computer processors throughout the country will drop", c: "The country's electricity usage doubles for every piece of pirated software", d: "All local banks are no longer allowed to use asymmetric encryption" },
    explanation: "Trade in pirated goods takes place outside legal channels without tax being paid, causing the country to lose tax revenue that is important for the economy.",
  },
  "f5-1.1.5-q10": {
    prompt: "Which of the following is NOT an implication of hacking and piracy activities as shown in Figure 1.1.6?",
    options: { a: "Threatens the country's creative and software industries", b: "Production of original products falls", c: "Increases foreign research and development (R&D) investment", d: "Unemployment arises in the creative and software industries" },
    explanation: "The five implications in Figure 1.1.6 are threatening the creative/software industries, a fall in the production of original products, loss of investor confidence, unemployment and harm to the country's economic stability.",
  },
  "f5-1.1.5-q11": {
    prompt: "Sort each piece of news into the correct effect of piracy.",
    buckets: { b1: "Threatens the creative industry", b2: "Fewer original products", b3: "The national economy suffers" },
    cards: { c1: "Film and music producers lose money because their work is copied", c2: "Book publishers earn nothing from their original works", c3: "Low quality fakes hurt sales, so the factory makes fewer genuine goods", c4: "A company stops making its genuine software because cheap copies rule the market", c5: "Tax collection falls because people buy pirated goods", c6: "The country loses one of its sources of income" },
    explanation: "Ask who or what is affected: the owners of the works (creative industry), the making of genuine goods (original products), or national income through tax (economy).",
  },
  "f5-1.1.5-q12": {
    prompt: "Hackers steal the customer data of an e-commerce company. What is the correct chain of effects that ends in unemployment?",
    options: { a: "Trust is lost → customers leave → the company loses money → operations stop", b: "Operations stop → the company loses money → customers leave → trust is lost", c: "Customers leave → operations stop → trust is lost → the company loses money", d: "The company loses money → trust is lost → operations stop → customers leave" },
    explanation: "Customers leave because they no longer trust that their data is safe. Without customers the company loses money, closes down and its workers lose their jobs.",
  },
  "f5-1.1.5-q13": {
    prompt: "The definition of piracy has two conditions: no permission from the copyright holder and the aim of making a profit. Sort each situation.",
    buckets: { b1: "Piracy", b2: "Not piracy" },
    cards: { c1: "Selling copies of a concert video without the owner's permission", c2: "Republishing another person's novel for sale without permission", c3: "Charging money to install illegal copies of software", c4: "Reprinting a book after its publisher has given permission", c5: "Selling songs you wrote and recorded yourself", c6: "Paying a technician to move legally bought software to a new computer as its licence allows" },
    explanation: "Check permission first. Works copied without the copyright holder's permission to make a profit are piracy; your own works or works used with permission are not.",
  },
  "f5-1.1.5-q14": {
    prompt: "Why are low quality pirated goods a problem for makers of original goods?",
    options: { a: "Original makers are forced to buy up all the pirated goods on the market", b: "The quality of the original goods rises until they become too cheap", c: "Original makers must change their goods into ciphertext", d: "The original goods are affected too, so fewer are made" },
    explanation: "Fakes compete with genuine goods in the same market. When genuine goods suffer, fewer of them are produced.",
  },
  "f5-1.1.5-q15": {
    prompt: "Piracy and hacking are offences under Malaysian law. Which two acts deal with these two offences?",
    options: { a: "The Telemedicine Act and the Digital Signature Act", b: "The Copyright Act and the Computer Crimes Act", c: "The Electronic Commerce Act and the Copyright Act", d: "The Computer Crimes Act and the Electronic Government Activities Act" },
    explanation: "Piracy breaks copyright, so the Copyright Act applies. Hacking is misuse of computers, so the Computer Crimes Act applies.",
  },
  "f5-1.1.5-q16": {
    prompt: "Country M fails to stop piracy and hacking. A large company wants to fund research and development (R&D) there. What is the most sensible decision for the company?",
    options: { a: "Do not invest, because the cost is high but the return is doubtful", b: "Invest, because piracy will advertise its product to many people for free", c: "Do not invest, because R&D is not needed to make quality products", d: "Invest, because stolen intellectual property can be claimed back through tax" },
    explanation: "R&D needs a lot of money. If the results are easy to copy or steal, investors are not sure of getting their money back, so they stay away.",
  },
  "f5-1.1.6-q01": {
    prompt: "Match each cyber law act in Malaysia with the year it was drafted or amended according to Figure 1.1.7.",
    pairs: { p1: { left: "Computer Crimes Act & Digital Signature Act" }, p2: { left: "Communications and Multimedia Act" }, p3: { left: "Optical Discs Act" }, p4: { left: "Electronic Commerce Act" }, p5: { left: "Personal Data Protection Act" } },
    explanation: "Computer Crimes Act & Digital Signature Act refers to 1997; Communications and Multimedia Act refers to 1998; Optical Discs Act refers to 2000.",
  },
  "f5-1.1.6-q02": {
    prompt: "Match each of the following countries with its establishment of cyber law or its regulatory agency based on Table 1.1.2.",
    pairs: { p1: { left: "United States", right: "Computer Crimes Act 1986, Department of Justice" }, p2: { right: "Cybersecurity Law enforced by the Public Security Bureau (PSB)" }, p3: { left: "Saudi Arabia" }, p4: { right: "Computer Crimes Act 1997 (SKMM & CyberSecurity Malaysia)" } },
    explanation: "United States: Computer Crimes Act 1986 under the Department of Justice. China: Cybersecurity Law enforced by the Public Security Bureau (PSB). Saudi Arabia: Anti-Cyber Crime Law by Royal Decree No. M/17 (2007). Malaysia: Computer Crimes Act 1997, regulated by SKMM and CyberSecurity Malaysia. Note: Table 1.1.2 in the textbook links China's law to the year 1997, but China's Cybersecurity Law was actually passed in 2016 and came into force in 2017.",
  },
  "f5-1.1.6-q03": {
    prompt: "Match the following countries or initiatives with their control policy on the use of the Internet and social media.",
    pairs: { p1: { right: "Blocks access to social media such as Facebook through The Great Firewall of China" }, p2: { right: "No restrictions on social media, but no absolute freedom of speech" }, p3: { left: "United States", right: "No restrictions on social media and allows legal online gambling" }, p4: { left: "Item 7 of the MSC Malaysia Bill of Guarantees (BoG)", right: "Guarantees no censorship of the Internet" } },
    explanation: "The level of control differs by country: China blocks certain social media, while Malaysia and the United States do not. Although Malaysia guarantees no Internet censorship, users must still obey the law on what they write.",
  },
  "f5-1.1.6-q04": {
    prompt: "Match the following agencies or legal provisions in Malaysia with their specific role.",
    pairs: { p1: { left: "Section 9 of the Computer Crimes Act 1997", right: "Applies even if the crime is committed from outside Malaysia, as long as the computer/data is in Malaysia" }, p2: { left: "Cyber999 (under CyberSecurity Malaysia)", right: "Handles complaints about identity theft, fraud and online harassment" }, p3: { left: "Copyright Act (1997 amendment)", right: "Expands creators' exclusive rights in line with the WIPO Copyright Treaty 1996" }, p4: { left: "Royal Malaysia Police (PDRM)", right: "Carries out joint enforcement through its digital forensics division" } },
    explanation: "An Act sets out the offence, and an agency acts on it. Cyber999 takes complaints from the public, and PDRM (the police) investigates and enforces the law. Section 9 matters because cybercrime can be committed from another country.",
  },
  "f5-1.1.6-q05": {
    prompt: "Match the following cyber offence cases in Malaysia with the most relevant cyber act.",
    pairs: { p1: { left: "Illegally accessing a bank's server system and altering account data", right: "Computer Crimes Act 1997" }, p2: { left: "Installing licensed software on more computers than the licence terms allow", right: "Copyright Act 1987 (1997 amendment)" }, p3: { left: "Selling the personal data of a telecommunications company's customers without their consent", right: "Personal Data Protection Act 2010" }, p4: { left: "Manufacturing and distributing pirated DVDs commercially", right: "Optical Discs Act 2000" } },
    explanation: "Illegally accessing a bank's server system and altering account data refers to the Computer Crimes Act 1997; Installing licensed software on more computers than the licence terms allow refers to the Copyright Act 1987 (1997 amendment); Selling the personal data of a telecommunications company's customers without their consent refers to the Personal Data Protection Act 2010.",
  },
  "f5-1.1.6-q06": {
    prompt: "What is stated by Item Seven of the Bill of Guarantees (BoG) under the MSC Malaysia initiative?",
    options: { a: "It blocks all foreign social media sites, like The Great Firewall approach", b: "There is no Internet censorship, but Internet use is still regulated under the country's laws", c: "It gives users absolute freedom to spread slander, obscenity and online gambling", d: "It requires all Malaysians to register a digital signature before browsing the web" },
    explanation: "Item 7 of the MSC Malaysia BoG guarantees no Internet censorship, but the government, through SKMM and CyberSecurity Malaysia, still regulates misconduct for the safety of users and the country.",
  },
  "f5-1.1.6-q07": {
    prompt: "Based on Table 1.1.2, what is the clear similarity between cyber law in Malaysia and that in China and Saudi Arabia that sets them apart from the United States?",
    options: { a: "Malaysia, China and Saudi Arabia all block access to Facebook completely", b: "Obscenity and online gambling are prohibited, and there is no absolute freedom of speech", c: "All three countries enforce the Computer Crimes Act 1986 under the Department of Justice", d: "Malaysia, China and Saudi Arabia allow all forms of adult pornography and Internet gambling" },
    explanation: "Unlike Malaysia, which does not block social media (China and Saudi Arabia block it), the three countries share a policy of no absolute freedom of speech and prohibit obscenity and gambling.",
  },
  "f5-1.1.6-q08": {
    prompt: "A hacker located overseas breaks into the computer server of a company located in Kuala Lumpur. What is the position of this case under Section 9 of the Computer Crimes Act 1997?",
    options: { a: "The hacker cannot be charged because they were outside Malaysia's physical borders when the crime was committed", b: "The Act still applies because the computer that was broken into is in Malaysia, even though the offender is overseas", c: "The case can only be tried under the Telemedicine Act 1997", d: "SKMM will shut down the Internet network throughout Malaysia for a month" },
    explanation: "Section 9 of the Computer Crimes Act 1997 applies to crimes committed from outside Malaysia as long as the computer/data is in Malaysia; prosecution of overseas offenders is helped by international extradition cooperation.",
  },
  "f5-1.1.6-q09": {
    prompt: "In 2007, which cyber law act was introduced in Malaysia according to the timeline in Figure 1.1.7?",
    options: { a: "Telemedicine Act", b: "Electronic Government Activities Act", c: "Optical Discs Act", d: "Communications and Multimedia Act" },
    explanation: "The timeline in Figure 1.1.7 shows that the Electronic Government Activities Act was drafted in 2007 (between the Electronic Commerce Act 2006 and the Personal Data Protection Act 2010).",
  },
  "f5-1.1.6-q10": {
    prompt: "Why is international cooperation, such as between the United States and the European Union or between agencies of different countries, very important in dealing with cybercrime?",
    options: { a: "Because computer crime crosses borders and no country is able to curb it on its own", b: "Because all countries in the world must have political constitutions and criminal laws that are one hundred percent the same", c: "Because computer software can only be compiled if it gets the approval of five countries", d: "Because binary machine language differs from continent to continent" },
    explanation: "The cross-border nature of the Internet means that no organisation or country is able to defend itself alone without sharing information and common laws.",
  },
  "f5-1.1.6-q11": {
    prompt: "What does **cyber law** mean?",
    options: { a: "A guide by the Computer Ethics Institute for more moral users", b: "An agreement of software companies to set the same licence price in all countries", c: "Rules of a country's authorities for punishing those who commit offences online", d: "A method of encrypting data so that users' online information cannot be read" },
    explanation: "Cyber law is set by the authorities and those who break it can be punished. Ethics guidelines only guide behaviour.",
  },
  "f5-1.1.6-q12": {
    prompt: "The same cyber crime is punished differently in Country P and Country Q. What is the reason?",
    options: { a: "Punishment depends on the brand of computer used by the criminal", b: "Punishment is decided by the company that provides the Internet service", c: "Punishment is decided by the number of social media users in the country", d: "Punishment depends on the policy of each country's government" },
    explanation: "Each country makes and enforces its own laws. So the punishment and the way it is enforced follow the policy of that country's government.",
  },
  "f5-1.1.6-q13": {
    prompt: "In Islamic countries, online gambling and pornography are crimes, but in most other countries they are not. What can we conclude?",
    options: { a: "The definition of cyber crime differs from one country to another", b: "All countries use one and the same definition of cyber crime", c: "Only Islamic countries have cyber crime laws", d: "Cyber crime does not exist in countries that allow gambling" },
    explanation: "Something treated as a crime in one country may be legal in another. That is why the definition of cyber crime must be looked at country by country.",
  },
  "f5-1.1.6-q14": {
    prompt: "Match each term with its meaning.",
    pairs: { p1: { left: "Cyber law", right: "Rules of the authorities for punishing online offenders" }, p2: { left: "Copyright", right: "Protection of creative works for a set period of time" }, p3: { left: "Seventh item of the Bill of Guarantees", right: "Guarantee that the Internet is not censored" }, p4: { right: "Agency that handles complaints of identity theft and online fraud" } },
    explanation: "Look at what each one does: law punishes, copyright protects works, the Bill of Guarantees gives a promise, and Cyber999 takes complaints.",
  },
  "f5-1.1.6-q15": {
    prompt: "Match each party with what it does to deal with cyber crime.",
    pairs: { p1: { left: "The United States", right: "Runs awareness campaigns and complaint websites with private agencies" }, p2: { left: "The European Union", right: "Sets out joint laws for its member countries" }, p3: { left: "The Royal Malaysia Police (PDRM)", right: "Helps with enforcement through its digital forensics division" }, p4: { right: "Started publishing a book of true Cyber999 cases with Karangkraf" } },
    explanation: "No one can deal with cyber crime alone. Each party works with others in its own way: campaigns, joint laws, enforcement and public education.",
  },
  "f5-1.1.6-q16": {
    prompt: "A hacker who lives in Country R attacks a computer in Malaysia. Malaysia wants him extradited. What is needed?",
    options: { a: "Permission from the owner of the attacked computer", b: "Cooperation at the international level", c: "Censorship of the Internet across Malaysia", d: "An amendment to the Copyright Act in Malaysia" },
    explanation: "The hacker is under the jurisdiction of Country R. He can be handed over to Malaysia only if the countries cooperate.",
  },
  "f5-1.1.6-q17": {
    prompt: "Why can Malaysia refer to the experience of Australia, the United States and the United Kingdom when making cyber laws?",
    options: { a: "Developing countries are not allowed to make cyber laws of their own", b: "The laws of the three countries apply automatically to all Malaysians", c: "Those advanced countries have more experience in prosecuting complex cyber crime cases", d: "Cyber crime happens only in advanced countries and not yet in Malaysia" },
    explanation: "Cyber crime cases are getting more complex. By studying the laws of more advanced countries, a developing country can improve the way it prosecutes.",
  },
  "f5-1.1.7-q01": {
    prompt: "Match each of the four main fields of computing with its example careers according to Table 1.1.3.",
    pairs: { p1: { left: "Network systems and network security", right: "Information security analyst" }, p2: { left: "Information support and services", right: "Database administrator and big data analyst" }, p3: { left: "Programming and software development", right: "Computer systems engineer, software developer and computer programmer" }, p4: { left: "Web and digital communication", right: "Website developer, digital media specialist and multimedia graphic designer" } },
    explanation: "Network systems and network security refers to information security analyst; Information support and services refers to database administrator and big data analyst; Programming and software development refers to computer systems engineer, software developer and computer programmer.",
  },
  "f5-1.1.7-q02": {
    prompt: "Match each main field of computing with the set of technical skills required.",
    pairs: { p1: { left: "Network systems and network security", right: "Expertise in encryption, firewall administration and network protocols" }, p2: { left: "Information support and services", right: "Business application software that involves database management" }, p3: { left: "Programming and software development", right: "The languages Java, C#, C++, .Net, SharePoint and Python" }, p4: { left: "Web and digital communication", right: "JavaScript, HTML, AJAX, PHP and multimedia software such as Adobe Photoshop" } },
    explanation: "Network systems and network security refers to expertise in encryption, firewall administration and network protocols; Information support and services refers to business application software that involves database management; Programming and software development refers to the languages Java, C#, C++, .Net, SharePoint and Python.",
  },
  "f5-1.1.7-q03": {
    prompt: "Match the three latest elements of the computing industry and the related organisation with their descriptions.",
    pairs: { p1: { left: "The Mobile Element", right: "Producing mobile apps and mobile content for devices other than computers" }, p2: { left: "The Data Security Element", right: "Driven by cloud computing and virtualization, which require firewall and certificate experts" }, p3: { left: "The Big Data & Business Intelligence Element", right: "Interprets and analyses large quantities of raw data into strategic information" }, p4: { right: "Malaysian Computer and Multimedia Industry Association (The National ICT Association of Malaysia)" } },
    explanation: "The three elements come from three needs: apps for mobile devices, protection for data in the cloud, and the ability to make sense of very large data. PIKOM is not an element but the association that represents the industry.",
  },
  "f5-1.1.7-q04": {
    prompt: "Match the following descriptions of daily tasks with the most accurate computing career position.",
    pairs: { p1: { left: "Carries out risk assessments and security audits and develops policies for dealing with data breaches", right: "Information security analyst" }, p2: { left: "Maintains business information systems and suggests hardware to achieve the company's objectives", right: "Computer systems administrator / computer support analyst" }, p3: { left: "Plans, designs, writes code for and updates system software", right: "Software developer / computer programmer" }, p4: { left: "Produces interactive media, web-based applications and digital graphics", right: "Multimedia software developer / website developer" } },
    explanation: "Carries out risk assessments and security audits and develops policies for dealing with data breaches refers to information security analyst; Maintains business information systems and suggests hardware to achieve the company's objectives refers to computer systems administrator / computer support analyst; Plans, designs, writes code for and updates system software refers to software developer / computer programmer.",
  },
  "f5-1.1.7-q05": {
    prompt: "Match the following portals or agencies with the computing career reference field in Table 1.1.4.",
    pairs: { p1: { right: "The field of data security" }, p2: { right: "The creative multimedia field" }, p3: { left: "Digital Forensics Department", right: "Investigation of digital evidence related to computer crime" }, p4: { right: "Surveys of the IT industry and IT jobs in Malaysia" } },
    explanation: "MOSTI (CyberSecurity Malaysia) & SKMM refers to the field of data security; MDeC (Multimedia Development Corporation) refers to the creative multimedia field; Digital Forensics Department refers to the investigation of digital evidence related to computer crime.",
  },
  "f5-1.1.7-q06": {
    prompt: "Computing is divided into four main career fields in Figure 1.1.8. Which of the following is NOT one of these four main fields?",
    options: { a: "Network systems and network security", b: "Information support and services", c: "Programming and software development", d: "Heavy mechanical semiconductor manufacturing" },
    explanation: "The four main fields in computing are (1) Network systems and network security, (2) Information support and services, (3) Programming and software development, and (4) Web and digital communication.",
  },
  "f5-1.1.7-q07": {
    prompt: "Why has the demand for careers as data security analysts, network security administrators and system security administrators increased sharply?",
    options: { a: "Because cloud computing and virtualization demand expertise in encryption, authentication, firewalls and anti-malware", b: "Because companies no longer use databases or Internet networks", c: "Because all high-level programming languages have been abolished", d: "Because users now only use stand-alone computers, so every computer has to be controlled by its own administrator" },
    explanation: "The industry's shift to cloud computing and virtualization increases the need to protect data security infrastructure against cyber threats.",
  },
  "f5-1.1.7-q08": {
    prompt: "Farah is skilled in HTML, JavaScript, AJAX and PHP and in using Adobe Photoshop to build interactive portals. Which main field of computing is most suitable for Farah's career?",
    options: { a: "Network systems and network security", b: "Information support and services", c: "Web and digital communication", d: "Military crime forensics" },
    explanation: "JavaScript, HTML, AJAX and PHP skills and multimedia software such as Adobe Photoshop are core skills for the field of Web and digital communication.",
  },
  "f5-1.1.7-q09": {
    prompt: "What is the main role of experts in the latest elements of Big Data and business intelligence & analytics?",
    options: { a: "Installing and maintaining local area network (LAN) cables in a school computer lab", b: "Analysing and interpreting large raw data into useful information for making decisions", c: "Writing binary machine code to replace the physical keyboard", d: "Copying commercial analytics software without a licence to reduce the operating costs of companies that store big data" },
    explanation: "Big data and business analytics experts have the role of turning large quantities of raw data into meaningful information and reports to support an organisation's decisions.",
  },
  "f5-1.1.7-q10": {
    prompt: "The three latest elements identified as the main components of industry infrastructure and as driving the development of new computing careers are:",
    options: { a: "Mobile, data security, and big data and business intelligence & analytics", b: "Floppy disks, stand-alone desktop computers and low-speed dial-up networks", c: "Multi-core processors, cache memory and high-capacity hard disks", d: "Phishing, malware and software piracy" },
    explanation: "The textbook outlines three latest elements driving new computing careers: (1) Mobile, (2) Data security, and (3) Big data and business intelligence & analytics.",
  },
  "f5-1.1.7-q11": {
    prompt: "Computing careers are linked to what kind of work on system components such as software and hardware?",
    options: { a: "Advertising, selling, delivery and packing", b: "Design, creation, management and maintenance", c: "Issuing licences, collecting tax and enforcing laws", d: "Copying, republishing and distributing works" },
    explanation: "Computing careers cover the whole life of a system: it is designed, created, managed and maintained.",
  },
  "f5-1.1.7-q12": {
    prompt: "Four former pupils describe their jobs. Match each person with the correct main field of computing.",
    pairs: { p1: { left: "Hana: 'I manage databases and give technical support to companies.'", right: "Information support and services" }, p2: { left: "Jason: 'I do security audits and look after the firewall.'", right: "Network systems and network security" }, p3: { left: "Kavitha: 'I am a systems engineer who updates computer software.'", right: "Programming and software development" }, p4: { left: "Amir: 'I design graphics and interactive media for websites.'", right: "Web and digital communication" } },
    explanation: "Look for the key words in their work: databases and support, audits and firewall, software engineer, and graphics and interactive media.",
  },
  "f5-1.1.7-q13": {
    prompt: "Match each company's need with the related new element of computing.",
    pairs: { p1: { left: "Building a food ordering app for tablets and phones", right: "Mobile" }, p2: { left: "Hiring experts in certificate management and anti-malware", right: "Data security" }, p3: { left: "Turning millions of raw sales records into a report for managers", right: "Big data, business intelligence and analytics" } },
    explanation: "Mobile means apps for devices other than computers, data security protects information, and big data turns large raw data into useful information.",
  },
  "f5-1.1.7-q14": {
    prompt: "A supermarket wants to hire a big data manager. Which candidate is the most suitable?",
    options: { a: "Farhan, who knows how to get, analyse and report data", b: "Chong, who is good at laying network cables and maintaining servers", c: "Priya, who is good at editing pictures with Adobe Photoshop", d: "Zaid, who knows how to develop game apps for smartphones" },
    explanation: "Raw data is useful only after it is interpreted. So a data manager must know how to get the data, analyse it and report it.",
  },
  "f5-1.1.7-q15": {
    prompt: "Which of these projects belongs to the **mobile** element?",
    options: { a: "A security audit of a bank's server", b: "A yearly sales report made from raw data", c: "A staff database on a desktop computer", d: "An exercise app for a smart watch" },
    explanation: "The mobile element is about apps and content for devices other than computers. A smart watch is such a device.",
  },
  "f5-1.1.7-q16": {
    prompt: "A company needs someone to maintain its business information system and suggest suitable software and hardware. Which field should it look in?",
    options: { a: "Web and digital communication", b: "Programming and software development", c: "Information support and services", d: "Network systems and network security" },
    explanation: "The information support and services field helps a business use computer systems, including giving advice on software and hardware.",
  },
  "f5-1.2-b01": {
    prompt: "Key 1: A processor has a system clock speed of `2.4 GHz`. What is the frequency of this clock speed in the unit `MHz`? (Enter the number only.)",
    explanation: "1 GHz = 1,000 MHz. So 2.4 GHz × 1,000 = 2,400 MHz.",
  },
  "f5-1.2-b02": {
    prompt: "Key 2: In a concurrent processor that uses the pipelining technique, each instruction goes through 3 phases (`IF`, `ID`, `EX`) with a time of `1 milisaat` (one millisecond) for each phase. What is the total time (in milliseconds) needed to complete **4 instructions** in a row?",
    accept: ["6", "6ms", "6 milliseconds"],
    explanation: "With the pipelining technique: Instruction 1 ends at ms 3, Instruction 2 at ms 4, Instruction 3 at ms 5, and Instruction 4 at ms 6 (compared with 12 ms linearly).",
  },
  "f5-1.2-b03": {
    prompt: "Key 3: Match each component in the Von Neumann architecture with its correct function.",
    pairs: { p1: { right: "Points to the address of the next instruction to be fetched" }, p2: { right: "Stores the current instruction to be decoded by the Control Unit" }, p3: { right: "Stores the input data and output results for ALU operations" }, p4: { left: "Address Bus", right: "Carries the address of the location of data in RAM or the address of an I/O device" } },
    explanation: "Follow one instruction: the PC gives its address, the address bus carries that address to memory, the IR holds the instruction that arrives, and the ACC keeps the result of the ALU.",
  },
  "f5-1.2-b04": {
    prompt: "Key 4: Match the following programming languages with the correct translation method.",
    pairs: { p1: { left: "Assembly Language", right: "Translated into machine code using an Assembler" }, p2: { left: "C and COBOL Languages", right: "The whole source code is converted all at once using a Compiler" }, p3: { left: "Python and PHP Languages", right: "The source code is converted line by line using an Interpreter" }, p4: { left: "Java Language", right: "Compiled by javac into bytecode and interpreted line by line in the JVM" } },
    explanation: "A compiler translates all the code at once, while an interpreter translates one line at a time. Java uses both: the code is first compiled to bytecode, then the JVM interprets it. That is why a Java program can run on many kinds of computer.",
  },
  "f5-1.2-b05": {
    prompt: "Key 5: Sort the following components and characteristics into Memory Unit, Central Processing Unit (CPU) or Input/Output Devices.",
    buckets: { cpu: "Central Processing Unit (CPU)", ingatan: "Main Memory Unit", io: "Input & Output Devices" },
    cards: { c1: "Control Unit, ALU and Registers (MAR, MDR, ACC)", c2: "Level 1 cache memory, 8 KB to 64 KB in size, on the chip", c3: "RAM, which is volatile when the electricity supply is cut off", c4: "ROM (Read Only Memory), which stores an instruction set permanently", c5: "Scanner, keyboard, printer and speaker" },
    explanation: "The CPU processes, main memory stores, and input or output devices deal with the user. Be careful with cache: although it is a kind of memory, L1 sits on the CPU chip.",
  },
  "f5-1.2-b06": {
    prompt: "Key 6: Arrange the steps of register communication in the CPU while the Fetch and Decode phases take place.",
    steps: { s1: "The PC register holds the address of the main memory location for the instruction to be fetched.", s2: "The address from the PC is copied into the MAR register and the PC value increases for the next instruction.", s3: "The instruction from the main memory location pointed to by the MAR is read into the MDR register.", s4: "The instruction content in the MDR is sent to the IR register.", s5: "The Control Unit decodes the instruction in the IR to determine the operation that the ALU needs to carry out." },
    explanation: "During the Fetch and Decode phases, the address moves PC → MAR → RAM location, while the instruction moves RAM → MDR → IR to be decoded by the Control Unit.",
  },
  "f5-1.2-b07": {
    prompt: "Key 7: Arrange the assembly language instructions to calculate the value of `Z = (K * L) - M` and store the result in memory location `Z`.",
    steps: { s1: "LOAD K      ; Fetch the value of K from main memory into the ACC register", s2: "MUL L       ; Multiply the value of K in the ACC by the value of L", s3: "SUB M       ; Subtract the value of M from the product in the ACC", s4: "STORE Z     ; Store the final result from the ACC in memory location Z" },
    explanation: "The value of K is loaded into the ACC first, multiplied by L (K * L), M is subtracted ((K * L) - M), and finally the result is stored in Z using STORE Z.",
  },
  "f5-1.2-b08": {
    prompt: "Key 8: A programmer wrote the assembly language code below to calculate the equation `HASIL = X * Y + Z`, but ONE line uses the WRONG instruction symbol. Tap the line that contains the error.",
    lines: { "0": "LOAD X       ; Fetch the value of X from memory into the ACC", "1": "DIV Y        ; Multiply the value of X in the ACC by Y", "2": "ADD Z        ; Add the value of Z to the result in the ACC", "3": "STORE HASIL  ; Store the final answer in memory location HASIL" },
    explanation: "Line 2 uses DIV Y (a division operation), whereas for the multiplication operation X * Y the correct assembly language symbol is MUL Y or MPY Y.",
  },
  "f5-1.2-b09": {
    prompt: "Key 9: Choose ALL the statements that are TRUE about concurrent processors compared with linear processors.",
    options: { a: "Concurrent processors use the pipelining technique, which allows instruction phases to overlap", b: "Concurrent processors can carry out various tasks at one time (multitasking)", c: "Concurrent processors are more effective at executing long and complex instruction sets", d: "Concurrent processors take 9 milliseconds for 3 instructions while linear processors take only 5 milliseconds", e: "Concurrent processors only start the second instruction after the EX phase of the first instruction is fully completed" },
    explanation: "Concurrent processors (non-linear/parallel) make use of the overlapping pipelining technique (3 instructions = 5 ms), support multitasking and are effective for complex instructions.",
  },
  "f5-1.2-b10": {
    prompt: "Key 10: Of the following pairs of CPU components, which is especially important for handling the communication of addresses and the movement of data in and out between memory (main memory) and the processing unit?",
    options: { a: "MAR register and MDR register", b: "Clock system and speaker", c: "javac compiler and Python interpreter", d: "Keyboard and printer" },
    explanation: "The Did You Know section in Subtopic 1.2.2 stresses that the MAR register (holds the address of the memory location) and the MDR register (holds the flow of memory data/instructions) connect memory communication with the processing unit.",
  },
  "f5-1.2-b11": {
    prompt: "Key 11: Why do a small number of system programmers still write programs in assembly language even though high-level languages are much easier to learn?",
    options: { a: "To control special hardware directly and carry out certain tasks very quickly", b: "Because assembly language does not require any knowledge of the processor architecture", c: "Because assembly language code can be run directly without going through an Assembler", d: "Because assembly language has higher portability than Java and Python" },
    explanation: "Assembly language is still used for special purposes such as controlling special hardware directly and carrying out high-performance tasks very quickly.",
  },
  "f5-1.2-b12": {
    prompt: "Lock 12: One instruction takes one machine cycle. How many **million** instructions can a `1.5 GHz` processor carry out in one second?",
    explanation: "1.5 GHz = 1,500 MHz, which is 1,500 million cycles per second. One cycle for each instruction gives 1,500 million instructions.",
  },
  "f5-1.2-b13": {
    prompt: "Lock 13: Match each term with its description.",
    pairs: { p1: { left: "Processor", right: "The part that is the brain of the computer system" }, p2: { left: "Instruction set", right: "Instructions in binary code that build all software" }, p3: { left: "Bus system", right: "The link between the CPU, memory and input and output devices" }, p4: { left: "Low-level language", right: "Computer instructions in the form of short symbols" } },
    explanation: "A low-level language is how people write instructions close to the machine. The other terms describe the hardware and the instructions it runs.",
  },
  "f5-1.2-b14": {
    prompt: "Lock 14: Choose ALL the true statements about main memory.",
    options: { a: "Each memory cell has an address and a content", b: "The contents of RAM stay even when the computer is off", c: "Data and instructions in use are held in RAM", d: "Addition and subtraction are done inside RAM", e: "The instruction set in ROM stays for ever" },
    explanation: "Memory holds data and instructions at certain addresses, but it does not calculate. Calculating is the ALU's job. RAM is volatile, while ROM is permanent.",
  },
  "f5-1.2-b15": {
    prompt: "Lock 15: The addresses of the first three memory cells are `1000 0000`, `1000 0001` and `1000 0010`. Set the bits for the address of the **fourth** cell.",
    explanation: "Memory addresses are binary numbers that go up one by one. After `1000 0010` comes `1000 0011`.",
  },
  "f5-1.2-b16": {
    prompt: "Lock 16: A class poster about the CPU has ONE wrong line. Tap that line.",
    lines: { "0": "Registers hold data for a while before it goes to the ALU.", "1": "The clock makes pulses at a steady rate.", "2": "The ALU decodes instructions and makes control signals.", "3": "The control unit receives pulses from the clock system." },
    explanation: "Decoding instructions and making signals is the control unit's job. The ALU does arithmetic and logic operations.",
  },
  "f5-1.2-b17": {
    prompt: "Lock 17: The processor carries out an instruction to multiply 6 by 7. Sort each event by the process of the machine cycle.",
    buckets: { b1: "Fetch (IF)", b2: "Decode (ID)", b3: "Execute (EX)" },
    cards: { c1: "The instruction is brought from main memory to a register", c2: "The values 6 and 7 are read from RAM", c3: "The control unit finds that the ALU must multiply", c4: "The instruction is translated to find its type of operation", c5: "The ALU produces the value 42" },
    explanation: "Fetch brings data and instructions to the registers, decode finds which operation is needed, and execute does the actual calculation.",
  },
  "f5-1.2-b18": {
    prompt: "Lock 18: Memory holds `P = 9`, `Q = 4` and `R = 6`. What value is stored in `H`?",
    explanation: "ACC: 9, then 9 × 4 = 36, then 36 - 6 = 30. `STORE H` saves 30.",
  },
  "f5-1.2-b19": {
    prompt: "Lock 19: Three files are written in assembly language, C++ and Ruby, in that order. Which translators are needed, in the same order?",
    options: { a: "Compiler, interpreter, assembler", b: "Assembler, compiler, interpreter", c: "Interpreter, assembler, compiler", d: "Assembler, interpreter, compiler" },
    explanation: "Assembly language always needs an assembler. C++ is compiled as a whole, while Ruby is interpreted line by line.",
  },
  "f5-1.2.1-q01": {
    prompt: "Arrange the processing of data and instructions in the machine cycle (FDE), from entering the input until the result is displayed on an output device.",
    steps: { s1: "Data and instructions from the input device are copied into main memory (RAM).", s2: "Fetch: The Control Unit signals the processor to fetch data and instructions from main memory into registers.", s3: "Decode: The Control Unit decodes or translates the instruction to determine the type of operation the ALU will carry out.", s4: "Execute: The processor carries out arithmetic and logic operations on the data in the ALU as stated by the instruction.", s5: "The final result of processing is sent from the register to main memory to be shown through an output device." },
    explanation: "The machine cycle always follows the order Fetch from RAM to registers, Decode by the Control Unit, and Execute by the ALU before the final result is returned to RAM for output.",
  },
  "f5-1.2.1-q02": {
    prompt: "Rearrange the summary of the five steps of the Fetch-Decode-Execute cycle that involves the processor checking the Program Counter.",
    steps: { s1: "The processor checks the program counter to see which instruction is to be executed.", s2: "The program counter gives the value of the memory address that stores the next instruction.", s3: "The processor fetches the instruction value from the memory location indicated.", s4: "The fetched instruction is decoded and executed by the processor.", s5: "The processor goes back to the program counter to find the next instruction and repeats the cycle until the program ends." },
    explanation: "The processor refers to the program counter to get the memory address, fetches the instruction from memory, decodes and executes it, and repeats until all instructions are finished.",
  },
  "f5-1.2.1-q03": {
    prompt: "Based on the analogy of the ciphertext card group activity in the textbook, arrange the group members' work steps so that they match the Fetch-Decode-Execute cycle.",
    steps: { s1: "The first member holds ten ciphertext cards that represent the list of instructions in main memory.", s2: "The second member takes the first card from the first member (represents the Fetch phase).", s3: "The second member decrypts the ciphertext on the card to understand the task (represents the Decode phase).", s4: "The third member carries out the task based on the decrypted instruction (represents the Execute phase).", s5: "The steps of taking a card, decrypting it and carrying out the task are repeated for the next cards until all the cards are finished." },
    explanation: "Taking a card represents Fetch, decrypting the meaning of the card represents Decode, and doing the task represents Execute.",
  },
  "f5-1.2.1-q04": {
    prompt: "Arrange the movement of data and signals between the computer's components when a user performs the calculation `15 + 20`.",
    steps: { s1: "The input device (keyboard) converts the key presses for the numbers 15, 20 and the addition operation into binary form to be stored in RAM.", s2: "The Control Unit directs that the add instruction and the data values be fetched from RAM and stored temporarily in the CPU Registers.", s3: "The Control Unit decodes the binary instruction and identifies that an addition operation needs to be carried out.", s4: "The ALU receives the values from the Registers and carries out the addition 15 + 20, producing 35.", s5: "The value 35 is stored temporarily in a Register before being sent to RAM and displayed on the monitor screen." },
    explanation: "The input goes into RAM first, then it is fetched into the Registers, decoded by the Control Unit, calculated by the ALU, and finally sent to RAM to be displayed by the output device.",
  },
  "f5-1.2.1-q05": {
    prompt: "Arrange the roles of the main components of computer architecture according to the flow of information processing from beginning to end.",
    steps: { s1: "The Input Device receives external data from the user and converts it into a form the computer understands.", s2: "The Memory Unit (RAM) holds the data and instruction set temporarily before they are processed.", s3: "The Central Processing Unit (CPU) runs the Fetch-Decode-Execute cycle using the Control Unit, Registers and ALU.", s4: "The Output Device displays the processed result in a form that humans can understand." },
    explanation: "The three main components of computer architecture (Input/Output Devices, Memory Unit and CPU) work together following the flow Input → Main Memory → CPU → Output.",
  },
  "f5-1.2.1-q06": {
    prompt: "What is another name for the Fetch-Decode-Execute Cycle (FDE)?",
    options: { a: "Machine cycle or instruction cycle", b: "Clock cycle, which is measured in hertz", c: "Pipelining cycle for overlapping instructions", d: "System development life cycle (SDLC)" },
    explanation: "The processing of data and instructions in the CPU follows the machine cycle (fetch-decode-execute / FDE), which is also known as the instruction cycle.",
  },
  "f5-1.2.1-q07": {
    prompt: "Which component in the CPU is responsible for decoding or translating instructions to determine the type of operation the ALU will carry out?",
    options: { a: "Arithmetic and Logic Unit (ALU)", b: "Control Unit", c: "Read Only Memory (ROM)", d: "Output Device" },
    explanation: "In the Decode phase, the Control Unit translates the fetched instruction to determine the operation that the ALU needs to carry out.",
  },
  "f5-1.2.1-q08": {
    prompt: "Why is RAM (Random Access Memory) type main memory not used to store data permanently?",
    options: { a: "Because RAM is volatile, meaning its contents will be lost when the electrical power supply is cut off", b: "Because data in RAM cannot be read by the processor at all", c: "Because the contents of RAM last forever and cannot be erased, like ROM", d: "Because RAM is a type of external output device like a printer" },
    explanation: "RAM is volatile and only holds data and instructions temporarily while the computer is operating, unlike ROM, which is permanent even if the electricity supply is cut off.",
  },
  "f5-1.2.1-q09": {
    prompt: "In the Fetch-Decode-Execute cycle, what will happen if the Control Unit fails to carry out the decode process?",
    options: { a: "The ALU can still carry out the calculation accurately even though the type of operation is not known from the instruction", b: "The execute phase cannot continue because the operation that needs to be carried out on the data is not known", c: "The output device immediately prints the final answer automatically from the keyboard", d: "The instruction is moved straight to ROM so that it lasts forever" },
    explanation: "Without the decode process by the Control Unit, the binary instruction cannot be translated into operation signals for the ALU, so the execute phase cannot continue.",
  },
  "f5-1.2.1-q10": {
    prompt: "Where are data and instructions that have just been fetched from main memory stored temporarily while waiting to be processed by the ALU, and where are processing results stored temporarily before being sent back to main memory?",
    options: { a: "Register", b: "Scanner and mouse", c: "Speaker", d: "Arithmetic and Logic Unit (ALU)" },
    explanation: "Registers in the CPU store data and instructions temporarily after they are fetched from RAM and before they go to the ALU, and hold temporary results from the ALU before they are sent to RAM.",
  },
  "f5-1.2.1-q11": {
    prompt: "Which part is the 'brain' of the computer system, and what is its other name?",
    options: { a: "Memory unit, also known as the processor", b: "Central Processing Unit (CPU), also known as the processor", c: "Central Processing Unit (CPU), also known as main memory", d: "Memory unit, also known as the bus system" },
    explanation: "The CPU carries out instructions and processes data, the way a brain does the thinking. The memory unit only holds data and instructions.",
  },
  "f5-1.2.1-q12": {
    prompt: "The table below shows four memory cells. What is the **content** of the cell at address `1000 0010`?",
    explanation: "The address tells where the cell is, while the content is the value kept there. Find the row with address `1000 0010`, then read the value beside it, `0110 1001`.",
  },
  "f5-1.2.1-q13": {
    prompt: "Games, web browsers and word processors look very different. What do **all** these kinds of software have in common inside the computer?",
    options: { a: "They are all built from instruction sets coded in binary", b: "They are all kept for good in the registers of the processor", c: "They are all run by the output device without going through the processor", d: "They are all rewritten in natural language before processing" },
    explanation: "Whatever it looks like, software is a collection of instructions. They are coded in binary so that the processor can run the fetch-decode-execute cycle on them.",
  },
  "f5-1.2.1-q14": {
    prompt: "A computer works out a price after discount. Arrange the **places** the data passes through, from memory until the user sees the result.",
    steps: { s1: "Main memory holds the price and the discount", s2: "The registers receive the fetched price and discount", s3: "The ALU takes the discount away from the price", s4: "The registers hold the answer for a while", s5: "Main memory receives the final result", s6: "The screen shows the new price" },
    explanation: "The registers are used twice: before the ALU to hold the fetched data, and after the ALU to hold the result before it goes to main memory.",
  },
  "f5-1.2.1-q15": {
    prompt: "A program has instructions at addresses `20` and `21`. Arrange what happens in the processor, starting with the first instruction.",
    steps: { s1: "The program counter gives address `20`", s2: "The instruction at address `20` is fetched from memory", s3: "That instruction is decoded", s4: "That instruction is executed", s5: "After the first instruction is done, the program counter is checked again and gives address `21`" },
    explanation: "Each instruction goes through one full cycle: fetch, decode, execute. Then the processor returns to the program counter to find the next instruction.",
  },
  "f5-1.2.1-q16": {
    prompt: "The power is cut while Ain is typing an essay that has not been saved. What happens to the contents of her computer's RAM and ROM?",
    options: { a: "The contents of RAM are lost, the instruction set in ROM stays", b: "The contents of RAM stay, the instruction set in ROM is lost", c: "Both the contents of RAM and the instruction set in ROM are lost", d: "Both the contents of RAM and the instruction set in ROM stay" },
    explanation: "RAM is volatile, so the unsaved essay is lost when the power goes. The instruction set in ROM stays for ever.",
  },
  "f5-1.2.2-q01": {
    prompt: "Match each special register in the processor (CPU) with its function in the machine cycle.",
    pairs: { p1: { left: "PC (Program Counter)", right: "Holds the address of the next instruction to be fetched from main memory" }, p2: { left: "MAR (Memory Address Register)", right: "Holds the address of the location of information in main memory, copied from the PC" }, p3: { left: "MDR (Memory Data Register)", right: "Holds data and instructions that are read from memory or are about to be written to memory" }, p4: { left: "IR (Instruction Register)", right: "Contains the current instruction that will be decoded by the Control Unit" }, p5: { left: "ACC (Accumulator)", right: "Stores the data that is the input and output during ALU operations" } },
    explanation: "PC (Program Counter) refers to holding the address of the next instruction to be fetched from main memory; MAR (Memory Address Register) refers to holding the address of the location of information in main memory, copied from the PC; MDR (Memory Data Register) refers to holding data and instructions that are read from memory or are about to be written to memory.",
  },
  "f5-1.2.2-q02": {
    prompt: "Match each type of bus in the Von Neumann architecture with its role.",
    pairs: { p1: { left: "Data Bus", right: "Moves data between the processor, main memory and input/output devices" }, p2: { left: "Address Bus", right: "Carries the address of the location of data/instructions in main memory and the addresses of I/O devices" }, p3: { left: "Control Bus", right: "Carries control signals to control the overall operation of the computer system" }, p4: { left: "Internal Bus", right: "Connects the internal components of the processor so that they can exchange information" } },
    explanation: "The name of a bus shows what it carries: data, addresses or control signals. The address bus gives the location, then the data bus carries the content. The internal bus is found only inside the processor.",
  },
  "f5-1.2.2-q03": {
    prompt: "Match the following main CPU components and clock system with the descriptions of their tasks.",
    pairs: { p1: { left: "Arithmetic and Logic Unit (ALU)", right: "Performs addition, subtraction, multiplication and division operations and the logic AND, OR, NOT, XOR" }, p2: { left: "Control Unit", right: "Contains the instruction decoder and timing logic and generates control signals" }, p3: { left: "Clock System", right: "A chip that generates electronic pulses at a fixed rate (hertz) to synchronise operations" }, p4: { left: "Register", right: "High-speed temporary memory in the CPU for holding data and instructions" } },
    explanation: "The ALU calculates and compares, the Control Unit directs the other parts, and registers hold the data in use. The clock system keeps everything moving to the same beat.",
  },
  "f5-1.2.2-q04": {
    prompt: "Match the following processor clock speed values with the corresponding number of machine cycles per second.",
    pairs: { p1: { right: "1 pulse or machine cycle per second" }, p2: { right: "1,000,000 (1 million) machine cycles per second" }, p3: { right: "160,000,000 (160 million) machine cycles per second" }, p4: { right: "1,300,000,000 (1.3 billion) machine cycles per second" } },
    explanation: "Hertz (Hz) is the number of cycles per second. Mega means million and giga means billion, so 160 MHz = 160 × 1,000,000 and 1.3 GHz = 1.3 × 1,000,000,000.",
  },
  "f5-1.2.2-q05": {
    prompt: "Match the flow of information between the CPU registers when memory communication takes place.",
    pairs: { p1: { left: "The instruction address from the PC", right: "Copied into the MAR register before the PC value increases by one" }, p2: { left: "The instruction content in the MDR", right: "Sent to the IR register to be decoded by the Control Unit" }, p3: { left: "The data content in the MDR", right: "Sent to the ACC register to be processed by the ALU" }, p4: { left: "Signal pulses from the Clock System", right: "Become the main input to the Control Unit to coordinate timing" } },
    explanation: "The instruction address from the PC refers to being copied into the MAR register before the PC value increases by one; The instruction content in the MDR refers to being sent to the IR register to be decoded by the Control Unit; The data content in the MDR refers to being sent to the ACC register to be processed by the ALU.",
  },
  "f5-1.2.2-q06": {
    prompt: "What is the basic idea introduced by John Von Neumann in 1945 that became the basis of modern computer architecture?",
    options: { a: "Programs and data are stored together in memory and moved from the memory unit to the processor through a bus system", b: "Programs can only be written permanently on optical discs without using main memory", c: "The processor operates without any registers or clock system", d: "All arithmetic calculations are done in input devices such as the keyboard" },
    explanation: "The Von Neumann architecture concept (1945) stores computer programs and data in the memory unit and moves them between memory, the CPU and I/O using a bus system.",
  },
  "f5-1.2.2-q07": {
    prompt: "When content is read from main memory into the MDR (Memory Data Register), where is the content sent next?",
    options: { a: "Instructions are sent to the IR (Instruction Register), while data is sent to the ACC (Accumulator)", b: "Instruction content is sent to the PC (program counter), while data content is sent to the MAR", c: "Both instructions and data are sent directly to the clock system", d: "Instructions are sent to the printer, while data is deleted immediately" },
    explanation: "According to the textbook, the MDR holds data and instructions read from memory: instruction content is sent to the IR to be decoded by the Control Unit, while data content is sent to the ACC for ALU operations.",
  },
  "f5-1.2.2-q08": {
    prompt: "An Intel Core Duo processor operates at a clock speed of `2.0 GHz`. How many machine cycles per second can the processor carry out?",
    options: { a: "2,000 cycles per second", b: "2,000,000 cycles per second", c: "2,000,000,000 cycles per second", d: "200,000,000 cycles per second" },
    explanation: "1 GHz is equal to 1,000 MHz or 1,000,000,000 (1 billion) cycles per second. So 2.0 GHz = 2,000,000,000 cycles per second.",
  },
  "f5-1.2.2-q09": {
    prompt: "Which external bus has the function of carrying the address of the location that holds data and instructions in main memory and the addresses of input/output devices?",
    options: { a: "Data bus", b: "Address bus", c: "Control bus", d: "Clock system" },
    explanation: "The address bus carries the addresses of main memory locations or input/output devices, while the data bus moves the actual data.",
  },
  "f5-1.2.2-q10": {
    prompt: "Of the following operations, which group of operations is carried out entirely by the Arithmetic and Logic Unit (ALU)?",
    options: { a: "Addition, subtraction, multiplication and division operations and the logic operations AND, OR, NOT and XOR", b: "Generating electronic hertz pulses and controlling the timing of the control bus", c: "Storing the operating system permanently without an electricity supply", d: "Decoding the current instruction in the IR register to generate control signals" },
    explanation: "The ALU is responsible for performing arithmetic operations (addition, subtraction, division, multiplication, negative values) and logic operations (AND, OR, NOT, XOR).",
  },
  "f5-1.2.2-q11": {
    prompt: "The bus system in the Von Neuman architecture has two parts. What are they?",
    options: { a: "Data bus and address bus", b: "Input bus and output bus", c: "Internal bus and external bus", d: "Linear bus and parallel bus" },
    explanation: "The split is by place: the internal bus is inside the processor, the external bus joins the processor to parts outside it. The data, address and control buses are types of external bus.",
  },
  "f5-1.2.2-q12": {
    prompt: "A processor needs to communicate with RAM and the keyboard. Which part of the bus system joins them?",
    options: { a: "The internal bus, because RAM and the keyboard are internal parts of the processor", b: "The external bus, because RAM and the keyboard are outside the processor", c: "The internal bus, because only the internal bus can carry data", d: "The external bus, because the ALU and registers are outside the processor" },
    explanation: "The external bus joins the processor to memory and to input and output devices. The ALU, registers and control unit are inside the processor and are joined by the internal bus.",
  },
  "f5-1.2.2-q13": {
    prompt: "The processor wants to read the value `25` stored in main memory. Match each need with the part of the bus system involved.",
    pairs: { p1: { left: "Telling where the value is stored", right: "Address bus" }, p2: { left: "Sending the signal that makes memory work", right: "Control bus" }, p3: { left: "Moving the value `25` to the processor", right: "Data bus" }, p4: { left: "The name for these three buses together", right: "External bus" } },
    explanation: "The address shows the place, control signals control the work, and data is the value being moved. All three are types of external bus.",
  },
  "f5-1.2.2-q14": {
    prompt: "One instruction needs one machine cycle. How many instructions can a `250 MHz` processor carry out in **one second**?",
    options: { a: "250 thousand instructions", b: "Only 250 instructions", c: "250 billion instructions", d: "250 million instructions" },
    explanation: "250 MHz means 250,000,000 cycles per second. If one instruction takes one cycle, the processor carries out 250 million instructions in one second.",
  },
  "f5-1.2.2-q15": {
    prompt: "Four computers differ only in the clock speed of the processor. Which computer is the **fastest**?",
    options: { a: "The computer with a 2.1 GHz clock", b: "The computer with a 1,900 MHz clock", c: "The computer with a 950 MHz clock", d: "The computer with a 1.8 GHz clock" },
    explanation: "Change to the same unit first: 2.1 GHz = 2,100 MHz and 1.8 GHz = 1,800 MHz. The highest hertz value means the fastest computer.",
  },
  "f5-1.2.2-q16": {
    prompt: "Imagine that one CPU register is broken. Match each problem with the broken register.",
    pairs: { p1: { left: "The processor does not know the address of the next instruction" }, p2: { left: "The ALU's sum cannot be kept" }, p3: { left: "There is no current instruction for the control unit to decode" }, p4: { left: "The data read from memory cannot be held" } },
    explanation: "PC points to the address of the next instruction, ACC holds the ALU's input and output, IR holds the current instruction, and MDR holds data or instructions read from memory.",
  },
  "f5-1.2.3-q01": {
    prompt: "Sort the following characteristics into the categories Linear Processing or Concurrent Processing.",
    buckets: { linear: "Linear Processing", semasa: "Concurrent Processing" },
    cards: { c1: "Also known as serial processing, which processes instructions sequentially", c2: "Also known as non-linear processing or parallel processing", c3: "Can only do one task at a time and is suitable only for simple instructions", c4: "Uses the pipelining technique, which allows instruction phases to overlap", c5: "Can be configured to carry out various tasks at the same time (multitasking)", c6: "Less effective and slower when processing long and complex instructions" },
    explanation: "Linear processing finishes one instruction before starting the next. Concurrent processing overlaps the phases of several instructions, so parts of the CPU are idle less often and the work is finished sooner.",
  },
  "f5-1.2.3-q02": {
    prompt: "Based on Figure 1.2.7 and Figure 1.2.8 (3 instructions with the IF, ID, EX phases taking 1 millisecond each), sort the following timing facts.",
    buckets: { "rajah-linear": "Linear Execution (Figure 1.2.7)", "rajah-paip": "Pipelining Technique Execution (Figure 1.2.8)" },
    cards: { c1: "The total time to complete three instructions is 9 milliseconds", c2: "The total time to complete three instructions is only 5 milliseconds", c3: "The IF phase of Instruction 2 only starts at millisecond 4, after the EX of Instruction 1 ends", c4: "At millisecond 2, the ID phase of Instruction 1 and the IF phase of Instruction 2 happen at the same time", c5: "At millisecond 3, three different phases (EX of Instruction 1, ID of Instruction 2, IF of Instruction 3) overlap at the same time" },
    explanation: "In linear processing, 3 instructions × 3 phases = 9 milliseconds. With pipelining, the first instruction takes 3 milliseconds and each one after it adds only 1 millisecond, so 3 + 2 = 5 milliseconds.",
  },
  "f5-1.2.3-q03": {
    prompt: "Sort the following characteristics of cache memory by level based on the Did You Know section.",
    buckets: { tahap1: "Level 1 Cache Memory (L1 Cache)", tahap23: "Level 2 & Level 3 Cache Memory (L2 & L3 Cache)" },
    cards: { c1: "Is part of the CPU chip itself at the most basic level", c2: "Its capacity is very limited, between 8 KB and 64 KB", c3: "Has a larger capacity than Level 1 cache memory", c4: "The more of these levels are provided, the faster computer instructions can be executed" },
    explanation: "The cache closest to the CPU core is the fastest but the smallest, and that is L1. L2 and L3 are larger and hold data that does not fit in L1, so the CPU waits for RAM less often.",
  },
  "f5-1.2.3-q04": {
    prompt: "Based on the laundry shop analogy in Activity 3 (washing, drying and folding 6 sacks of clothes), sort the following working methods.",
    buckets: { "kaedah-linear": "Linear (Serial) Working Method", "kaedah-paip": "Pipelining Working Method" },
    cards: { c1: "Waiting for Sack 1 to be completely washed, dried and folded before starting to wash Sack 2", c2: "As soon as Sack 1 goes into the dryer, the washing machine immediately washes Sack 2 at the same time", c3: "The washing machine and dryer are often left empty waiting for the folding process to finish", c4: "Saves overall operation time because washing, drying and folding overlap" },
    explanation: "Ask whether a machine waits or keeps working. In the linear method, the washing machine is idle until one bag is completely done. In pipelining, each machine takes the next bag as soon as it is free.",
  },
  "f5-1.2.3-q05": {
    prompt: "Match each machine cycle phase abbreviation in the processing diagram with its meaning.",
    buckets: { if: "IF Phase", id: "ID Phase", ex: "EX Phase" },
    cards: { c1: "Instruction Fetch", c2: "The first phase of each instruction in the pipelining table", c3: "Instruction Decode", c4: "The middle phase for translating the instruction's operation", c5: "Execute the instruction", c6: "The third phase, which completes the instruction's operation" },
    explanation: "The order is always IF, ID, EX. An instruction must first be fetched from memory, then its meaning is worked out, and only then can it be executed.",
  },
  "f5-1.2.3-q06": {
    prompt: "How does the pipelining technique in a concurrent processor speed up the execution of instructions compared with a linear processor?",
    options: { a: "By removing the Fetch (IF) and Decode (ID) phases from the machine cycle", b: "By dividing processing into several phases so that the phases of different instructions are carried out in an overlapping way", c: "By processing only one instruction at a time until it finishes before starting the next instruction in the queue", d: "By moving all the ALU's calculation work to the user's keyboard" },
    explanation: "The pipelining technique allows the processing phases of several instructions to be carried out in an overlapping way and at the same time, which shortens the total processing time.",
  },
  "f5-1.2.3-q07": {
    prompt: "Based on Figure 1.2.8 (execution of 3 instructions using the pipelining technique with each IF, ID, EX phase taking 1 millisecond), what happens at millisecond 3?",
    options: { a: "Only the EX phase of the first Instruction is carried out on its own", b: "Instruction 1 is in the EX phase, Instruction 2 is in the ID phase and Instruction 3 is in the IF phase at the same time", c: "All three instructions have been fully completed at the end of millisecond 2", d: "The second Instruction has just started the EX phase while the first Instruction is still in the IF phase" },
    explanation: "At millisecond 3 in the pipelining table: Instruction 1 runs EX (ms 3), Instruction 2 runs ID (ms 3), and Instruction 3 starts IF (ms 3) in an overlapping way.",
  },
  "f5-1.2.3-q08": {
    prompt: "If each phase (IF, ID, EX) takes `1 milisaat` (one millisecond), how much time is saved by using a concurrent processor (pipelining) compared with a linear processor to complete **3 instructions**?",
    options: { a: "Saves 4 milliseconds (5 milliseconds compared with 9 milliseconds)", b: "No time saved (both take 9 milliseconds)", c: "Saves 6 milliseconds (3 milliseconds compared with 9 milliseconds)", d: "Saves 1 millisecond (8 milliseconds compared with 9 milliseconds)" },
    explanation: "A linear processor needs 9 milliseconds for 3 instructions, while the pipelining technique only needs 5 milliseconds, saving 4 milliseconds.",
  },
  "f5-1.2.3-q09": {
    prompt: "What is the main function of the cache memory found in the CPU?",
    options: { a: "A small temporary storage place in the CPU for instructions and data that the CPU will use again", b: "The main memory (RAM) on the motherboard that stores all programs and data while the computer is switched on", c: "A chip device that generates electronic pulses in hertz", d: "A translator that converts assembly language to machine code" },
    explanation: "Cache memory is a small, high-speed memory in the CPU that temporarily stores instructions and data that are frequently reused by the CPU.",
  },
  "f5-1.2.3-q10": {
    prompt: "In which types of computer or processor is the pipelining technique used today?",
    options: { a: "Used in present-day processors such as Intel Core, in microcomputers and supercomputers", b: "Only used in mechanical calculators from the 1940s", c: "Only used on the 5 MB hard disk from 1956", d: "No longer used because this technique is slower than a linear processor that processes one instruction" },
    explanation: "The textbook states that the pipelining technique is widely used in current processors such as Intel Core, in both microcomputers and supercomputers.",
  },
  "f5-1.2.3-q11": {
    prompt: "Choose the type of processor that suits each case.",
    buckets: { b1: "Linear processor", b2: "Current processor" },
    cards: { c1: "Simple instructions are run one after another", c2: "Only one task is done at a time", c3: "Playing music while downloading a file and printing", c4: "Long and complex instructions must be finished quickly", c5: "Several instructions run at once with pipelining" },
    explanation: "A linear processor finishes one task before it starts another. A current processor can do many tasks at one time (multitasking).",
  },
  "f5-1.2.3-q12": {
    prompt: "Five instructions are processed with pipelining. Each phase takes 1 millisecond and a new instruction starts at every millisecond. Decide the state of each instruction in **millisecond 5**.",
    buckets: { b1: "Already finished", b2: "EX phase (execute)", b3: "ID phase (decode)", b4: "IF phase (fetch)" },
    cards: { c1: "Instruction 1", c2: "Instruction 2", c3: "Instruction 3", c4: "Instruction 4", c5: "Instruction 5" },
    explanation: "Instruction k starts IF in millisecond k, ID in the next one and EX after that. In millisecond 5, Instructions 3, 4 and 5 are being processed at the same time in different phases.",
  },
  "f5-1.2.3-q13": {
    prompt: "Each of the phases IF, ID and EX takes 1 millisecond. How long does it take to finish **5 instructions** in linear processing and with pipelining?",
    options: { a: "Linear 15 milliseconds, pipelining 5 milliseconds", b: "Linear 7 milliseconds, pipelining 15 milliseconds", c: "Linear 8 milliseconds, pipelining 7 milliseconds", d: "Linear 15 milliseconds, pipelining 7 milliseconds" },
    explanation: "In linear processing, 5 instructions × 3 phases = 15 milliseconds. With pipelining, the first instruction takes 3 milliseconds and each one after it finishes 1 millisecond later: 3 + 4 = 7 milliseconds.",
  },
  "f5-1.2.3-q14": {
    prompt: "The CPU needs to use the same instruction again and again. Where is the instruction kept for a while so that the CPU can easily reuse it?",
    options: { a: "Hard disk", b: "Cache memory", c: "Address bus", d: "Output device" },
    explanation: "Cache is a small memory inside the CPU. Instructions and data that will be used again are kept there, so the CPU does not have to look far for them.",
  },
  "f5-1.2.3-q15": {
    prompt: "Which pair of names is **correct**?",
    options: { a: "Linear = parallel; current = serial", b: "Linear = non-linear; current = serial", c: "Linear = serial; current = parallel", d: "Linear = overlapping; current = sequential" },
    explanation: "Serial means one after another, which fits linear processing. Parallel means at the same time, which fits current processing.",
  },
  "f5-1.2.3-q16": {
    prompt: "Decide whether each statement about pipelining is right or wrong.",
    buckets: { b1: "Right", b2: "Wrong" },
    cards: { c1: "Phases of different instructions can overlap", c2: "Processing is divided into several phases", c3: "It is used in Intel Core processors", c4: "The second instruction must wait until the first is completely done", c5: "Each instruction skips the decode phase to save time" },
    explanation: "Pipelining saves time because phases run at the same time, not because a phase is dropped. Every instruction still goes through fetch, decode and execute.",
  },
  "f5-1.2.4-q01": {
    prompt: "Classify the following programming languages by the categories High-Level Language or Low-Level Language based on Figure 1.2.10.",
    buckets: { objek: "High Level: Object-Based & Visual", struktur: "High Level: Structured Language", rendah: "Low-Level Language" },
    cards: { c1: "Java and Visual Basic", c2: "Python and PHP", c3: "C and PASCAL", c4: "COBOL and FORTRAN", c5: "Assembly language", c6: "Machine Language (a sequence of the binary digits 0 and 1)" },
    explanation: "Low-level languages are close to the hardware: machine language and assembly language. The rest are high level. Structured languages organise a program in procedures, while object-based languages organise it in objects.",
  },
  "f5-1.2.4-q02": {
    prompt: "Based on Table 1.2.5, sort each of the following high-level programming languages by the type of translator it uses.",
    buckets: { kompil: "Compiler Only", tafsir: "Interpreter Only", kedua: "Compiler AND Interpreter" },
    cards: { c1: "C and C++", c3: "Python and Ruby", c4: "Perl and PHP", c6: "Visual Basic and C#" },
    explanation: "Compiler Only covers C and C++ and COBOL; while Interpreter Only covers Python and Ruby and Perl and PHP; while Compiler AND Interpreter covers Java and Visual Basic and C#.",
  },
  "f5-1.2.4-q03": {
    prompt: "Sort the following operating characteristics into the translators Assembler, Compiler or Interpreter.",
    buckets: { assembler: "Assembler", compiler: "Compiler", interpreter: "Interpreter" },
    cards: { c1: "Translates assembly language instruction symbols such as LOAD, ADD and STORE into machine language", c2: "Converts the whole source code of a high-level program into machine code all at once before it is executed", c3: "Converts high-level source code line by line (one line at a time)", c4: "More interactive when testing lines of instructions compared with full compilation", c5: "Examples of its software include DEV C++, Microsoft Visual C and Turbo C" },
    explanation: "An assembler is only for assembly language. For high-level languages, a compiler translates all the code before the program runs, while an interpreter translates and runs one line at a time, so an error shows straight away.",
  },
  "f5-1.2.4-q04": {
    prompt: "Classify the following assembly language instruction symbols (Table 1.2.4) by their category of operation.",
    buckets: { aritmetik: "Arithmetic Operations", logik: "Boolean Logic Functions", ingatan: "Memory Access & Storage" },
    cards: { c1: "ADD and SUB (Add and Subtract)", c2: "MUL / MPY and DIV (Multiply and Divide)", c3: "OR, NOT and AND", c4: "LOAD (Fetches data from memory)", c5: "STORE (Stores the result in memory)" },
    explanation: "ADD, SUB, MUL and DIV calculate with numbers. AND, OR and NOT give a true or false result. LOAD and STORE calculate nothing; they only move data between memory and a register.",
  },
  "f5-1.2.4-q05": {
    prompt: "Compare the characteristics of High-Level Programming Languages with Low-Level Programming Languages.",
    buckets: { tinggi: "High-Level Programming Language", rendah: "Low-Level Programming Language" },
    cards: { c1: "Statements are almost the same as human natural language and easy to learn", c2: "Has good portability and supports software reuse", c3: "Programmers do not need to understand the hardware architecture and the CPU's binary code set", c4: "Programmers must have a deep understanding of the processor architecture and hardware functions", c5: "The form of its machine code statements depends on the particular type of computer" },
    explanation: "High-level languages are designed for people, so they are easy to read and can be used on many computers. Low-level languages are designed around the processor, so the programmer must know the hardware and the code is tied to one type of computer.",
  },
  "f5-1.2.4-q06": {
    prompt: "Why must a program written in a high-level programming language or assembly language go through translator software?",
    options: { a: "Because computers only understand instructions in the form of machine language (a sequence of the binary digits 0 and 1)", b: "Because a translator is needed to encrypt the source code using the Caesar Cipher", c: "Because RAM main memory can only store text in the Malay language", d: "Because programmers are not allowed to use a keyboard without a compiler" },
    explanation: "Humans write programs in a language that is easy to understand, while a computer's processor only understands binary machine code (0 and 1). The translator connects the two.",
  },
  "f5-1.2.4-q07": {
    prompt: "How is the Java programming language translated so that it can be executed by the processor?",
    options: { a: "It is translated directly by an Assembler into assembly language without a compiler", b: "javac compiles the source code into bytecode, then the Java interpreter interprets it line by line into machine code", c: "It is only interpreted line by line by the Java interpreter without ever producing any bytecode in the JVM", d: "It does not need a translator because Java source code is already written in the binary digits 0 and 1 that the CPU understands" },
    explanation: "Figure 1.2.11 explains that Java uses both a compiler and an interpreter: javac compiles the program into bytecode in the JVM, then the Java interpreter converts the bytecode line by line into machine code.",
  },
  "f5-1.2.4-q08": {
    prompt: "In assembly language, what do the instruction symbols `LOAD` and `STORE` mean?",
    options: { a: "LOAD fetches data from memory, while STORE stores the result in memory", b: "LOAD stores the result in memory, while STORE fetches data from memory", c: "LOAD adds two numbers, while STORE multiplies two numbers", d: "LOAD compiles the program, while STORE interprets the bytecode" },
    explanation: "Table 1.2.4 states that LOAD means fetching data from memory (for example into the ACC register), while STORE means storing the processing result back in memory.",
  },
  "f5-1.2.4-q09": {
    prompt: "Look at the assembly language instruction set from Example 3 of the textbook below. What mathematical expression is carried out by this program?",
    explanation: "LOAD nombor1 loads nombor1 into the ACC, MUL nombor2 multiplies the contents of the ACC by nombor2, and STORE jumlah stores the product in the memory location jumlah.",
  },
  "f5-1.2.4-q10": {
    prompt: "Which of the following is NOT an advantage of using a high-level programming language?",
    options: { a: "Better portability of programs between computers", b: "Has many data types and memory management facilities", c: "Better support in terms of software maintenance and reuse", d: "Can be executed directly by the ALU without needing a compiler or interpreter" },
    explanation: "A high-level language still needs a translator (compiler or interpreter) to convert source code into machine code before it can be processed by the CPU.",
  },
  "f5-1.2.4-q11": {
    prompt: "What does **low-level programming language** mean?",
    options: { a: "Statements that are close to human natural language and easy to learn", b: "Software that changes source code into machine code line by line", c: "Object-based languages such as JAVA, Visual Basic and Python", d: "Statements for building computer instructions in the form of short symbols" },
    explanation: "Low-level means close to the machine. For example, assembly language uses short symbols such as ADD and LOAD. Languages close to human speech are high-level.",
  },
  "f5-1.2.4-q12": {
    prompt: "Sort each line of code into its kind of programming language.",
    buckets: { b1: "High-level language", b2: "Assembly language", b3: "Machine language" },
    explanation: "Look at the form of the statement: a sentence or formula that is easy to read is high-level, short symbols such as LOAD and MUL are assembly, and only the digits 0 and 1 is machine language.",
  },
  "f5-1.2.4-q13": {
    prompt: "Java is translated in two stages. Put each statement in the correct stage.",
    buckets: { b1: "Compiled", b2: "Interpreted" },
    cards: { c1: "Done by javac", c2: "Produces bytecode", c3: "Starts with Java source code", c4: "Reads bytecode line by line", c5: "Produces machine code for the processor" },
    explanation: "The javac compiler changes source code into bytecode. Then the interpreter reads the bytecode line by line and changes it into machine code.",
  },
  "f5-1.2.4-q14": {
    prompt: "Given `harga = 50`, `diskaun = 8` and `kuantiti = 3`. What is the value of `jumlah` after this assembly program runs?",
    explanation: "ACC starts with 50, becomes 50 - 8 = 42, then 42 × 3 = 126. `STORE jumlah` saves 126 to memory.",
  },
  "f5-1.2.4-q15": {
    prompt: "Which programmer **needs** to understand the processor architecture and the functions of the hardware?",
    options: { a: "Suresh, who builds a school website using PHP and JavaScript", b: "Li Na, who writes a simple puzzle game in Python at home", c: "Nadia, who writes a program for special hardware in assembly language", d: "Danial, who works out staff pay with a COBOL program" },
    explanation: "Assembly language works closely with the processor, so its programmer must understand the hardware. High-level languages take care of that for the programmer.",
  },
  "f5-1.2.4-q16": {
    prompt: "A program has 10 lines. Its translator changes line 1 into machine code, runs it, and only then changes line 2. What type of translator is it?",
    options: { a: "Compiler", b: "Interpreter", d: "Encryption" },
    explanation: "An interpreter translates one line at a time. A compiler changes all 10 lines first, before the program runs.",
  },
  "f5-1.2.5-q01": {
    prompt: "Arrange the complete flow of executing a C program, from entering the source code until the output is displayed on the computer screen.",
    steps: { s1: "Data and instructions in a programming language are entered as input into the computer system.", s2: "A compiler or interpreter translates the data and instructions into machine language form.", s3: "The machine code and data are sent to be stored temporarily in main memory (RAM).", s4: "The Control Unit signals for data and instructions to be fetched through the data bus into the CPU registers to go through the Fetch-Decode-Execute cycle.", s5: "The processing result is sent back to main memory through the data bus to be displayed on an output device (computer screen)." },
    explanation: "The execution flow of a C program: Input source code → Compiled/interpreted into machine code → Stored temporarily in RAM → Goes through the FDE cycle in the CPU (Control Unit, Registers, ALU) → Back to RAM → Displayed on the output.",
  },
  "f5-1.2.5-q02": {
    prompt: "Arrange the assembly language instruction lines (Example 5 in the textbook) to solve the linear equation `Y = M * X + C`.",
    steps: { s1: "MOVE Y, M   ; Move the value of M into register Y", s2: "MUL Y, X    ; Multiply the value of M in register Y by the value of X", s3: "ADD Y, C    ; Add the value of C to the product M * X in register Y", s4: "STORE Y     ; Store the final result Y in main memory" },
    explanation: "Following the order of mathematical operations, the multiplication M * X is done first after loading M into Y, followed by adding C, and finally the result is stored in memory with STORE Y.",
  },
  "f5-1.2.5-q03": {
    prompt: "Arrange the following assembly language instructions so that they correctly calculate the equation `F = A - (B / C)` using the temporary storage location `T`.",
    steps: { s1: "LOAD B      ; Fetch the value of B from memory into the ACC register", s2: "DIV C       ; Divide the contents of the ACC by the value of C to get B / C", s3: "STORE T     ; Store the division result temporarily in memory location T", s4: "LOAD A      ; Fetch the value of A from memory into the ACC register", s5: "SUB T       ; Subtract the value of T from the value of A in the ACC register", s6: "STORE F     ; Store the final result F in main memory" },
    explanation: "The division operation B / C must be completed and stored in T first, before the value of A is loaded into the ACC to subtract T (A - T) and stored in F.",
  },
  "f5-1.2.5-q04": {
    prompt: "Arrange the following assembly language instructions to solve the equation `Y = A / (B + C)` using the temporary memory location `S`.",
    steps: { s1: "LOAD B      ; Fetch the value of B from memory into the ACC register", s2: "ADD C       ; Add the value of C to the ACC to get the result of the brackets (B + C)", s3: "STORE S     ; Store the sum (B + C) temporarily in memory location S", s4: "LOAD A      ; Fetch the value of the numerator A from memory into the ACC register", s5: "DIV S       ; Divide the value of A in the ACC by the value of the denominator S", s6: "STORE Y     ; Store the final result Y in main memory" },
    explanation: "The expression in the brackets (B + C) must be calculated and stored in the temporary location S first so that A can be loaded into the ACC and divided by S.",
  },
  "f5-1.2.5-q05": {
    prompt: "Arrange the two-stage translation and execution process for a Java program until it produces output.",
    steps: { s1: "The programmer writes the program's source code in the high-level language Java.", s2: "The javac compiler converts the Java source code into bytecode in the JVM's memory.", s3: "The Java interpreter reads the bytecode line by line and converts it into binary machine code.", s4: "The processor executes the machine code through the Fetch-Decode-Execute cycle and displays the result on an output device." },
    explanation: "A Java program is first compiled by javac into bytecode, then the bytecode is interpreted line by line by the JVM into machine code to be executed by the CPU.",
  },
  "f5-1.2.5-q06": {
    prompt: "Study the C program below. What output will be displayed on the computer screen after this program is compiled and executed by the processor?",
    explanation: "The variable m has the value 10 and c has the value 3. The operation y = m * c is carried out by the ALU as 10 × 3 = 30, then displayed on the screen.",
  },
  "f5-1.2.5-q07": {
    prompt: "When a C program is executed using software such as DEV C++, Microsoft Visual C or Turbo C, where is the machine language code sent as soon as it has been compiled?",
    options: { a: "Sent straight to the monitor without going through memory or the processor", b: "Sent to main memory (RAM) to be stored temporarily while waiting to be processed by the CPU", c: "Sent to the keyboard to be decrypted using the Caesar Cipher", d: "Stored permanently in ROM, replacing the computer's BIOS" },
    explanation: "The compiler converts the high-level language into machine language, then sends it to main memory (RAM) to be stored temporarily before it is fetched by the CPU.",
  },
  "f5-1.2.5-q08": {
    prompt: "Through which bus are data and instructions fetched from main memory sent to the memory registers in the processor, and the final processing results sent back to main memory?",
    options: { a: "Data bus", b: "Address bus", c: "Control bus", d: "Clock system" },
    explanation: "In the summary of Subtopic 1.2.5, data and instructions move from main memory to the processor's registers and the processing results are sent back to main memory through the data bus.",
  },
  "f5-1.2.5-q09": {
    prompt: "Trace the value in the `ACC` register after all four lines of assembly language below have been executed if memory contains `P = 20`, `Q = 4` and `R = 6`.",
    explanation: "LOAD P loads 20 into the ACC; DIV Q divides 20 ÷ 4 = 5 in the ACC; ADD R adds 5 + 6 = 11 in the ACC; STORE H stores the value 11 in memory H.",
  },
  "f5-1.2.5-q10": {
    prompt: "In Example 4 of the textbook, the last machine code instruction for the program that adds two numbers is written as `1111 00000000 (halt)`. What is the role of the `halt` instruction for the processor?",
    options: { a: "It marks that the program has ended, so the Fetch-Decode-Execute cycle for that program stops", b: "It tells the processor to go back to the first instruction and repeat the program from the beginning", c: "It stores the sum in main memory before it is displayed on the screen", d: "It pauses the processor temporarily until the user presses any key to continue the program" },
    explanation: "The processor repeats the FDE cycle instruction by instruction until it meets the program terminator (halt), which marks that all the instructions in the program have been executed. The halt instruction does not repeat the program from the beginning, does not store the result in memory (that is the job of STORE) and does not wait for a key to be pressed.",
  },
  "f5-1.2.5-q11": {
    prompt: "Arrange the assembly instructions to work out `P = (A + B) * C`. All the calculation is done in the ACC register.",
    explanation: "The brackets are worked out first. `LOAD A` and `ADD B` give A + B in ACC, `MUL C` multiplies it, and `STORE P` saves the result to memory.",
  },
  "f5-1.2.5-q12": {
    prompt: "Arrange the assembly instructions to work out `W = A - C * D`. `T` is a temporary memory location.",
    explanation: "Multiplication comes before subtraction, so C × D is worked out first and kept in `T`. Then A is loaded into ACC and `T` is subtracted from it.",
  },
  "f5-1.2.5-q13": {
    prompt: "What is the output of this C program after it is compiled and run?",
    explanation: "Multiplication comes before addition: `m * c` = 8 × 4 = 32, then 32 + 5 = 37. `printf` shows the value of y, not the letter y.",
  },
  "f5-1.2.5-q14": {
    prompt: "The machine code of a program is already in main memory. Which part gives the signal to fetch the data and instructions?",
    options: { a: "Control unit", b: "Compiler", c: "Output device", d: "ROM memory" },
    explanation: "The compiler's job is done once the machine code is in memory. Next, the control unit in the CPU gives the signal to fetch it.",
  },
  "f5-1.2.5-q15": {
    prompt: "The processor has finished calculating and the result is still in a register. The screen is still empty. What must happen **next**?",
    options: { a: "The source code is compiled into machine language again", b: "The same instruction is decoded again by the control unit", c: "The data is typed in again on the keyboard", d: "The result is sent to main memory on the data bus" },
    explanation: "The result does not go straight from the register to the screen. It goes to main memory on the data bus first, then it is shown on the output device.",
  },
  "f5-1.2.5-q16": {
    prompt: "A pupil writes a C program to work out an area. Arrange the stages of running it from start to finish.",
    steps: { s1: "The C code is typed on the keyboard", s2: "The compiler changes the C code into machine language", s3: "The machine language waits in RAM", s4: "The data bus carries the instructions to the processor's registers", s5: "The instructions are decoded and executed", s6: "The value of the area appears on the screen" },
    explanation: "Follow the journey: input, translate, keep in memory, carry to the processor, process, and finally output.",
  },
  "f5-1.3-b01": {
    prompt: "Classify each of the following logic gates into the Basic Logic Gates or Combination Logic Gates group according to the Form 5 Computer Science DSKP.",
    buckets: { asas: "Basic Logic Gates", komb: "Combination Logic Gates" },
    cards: { c1: "AND gate (`F = A · B`) and OR gate (`F = A + B`)", c2: "NOT gate (`F = A'`, one-input inverter)", c3: "NAND gate (`F = (A · B)'`) and NOR gate (`F = (A + B)'`)", c4: "XOR gate and XNOR gate" },
    explanation: "The basic logic gates consist of NOT, AND and OR, while the combination logic gates consist of NAND, NOR, XOR and XNOR.",
  },
  "f5-1.3-b02": {
    prompt: "Match each two-input logic gate with the unique output property of its truth table.",
    pairs: { p1: { left: "AND gate", right: "Gives output 1 only when both inputs are 1" }, p2: { left: "NOR gate", right: "Gives output 1 only when both inputs are 0" }, p3: { left: "XOR gate", right: "Gives output 0 when both inputs have the same value" }, p4: { left: "XNOR gate", right: "Gives output 1 when both inputs have the same value" } },
    explanation: "These four defining features make it easy to quickly recognise any 2-input truth table in the SPM examination.",
  },
  "f5-1.3-b03": {
    prompt: "Trace the following combined logic circuit: `P = (A + B)'`, `Q = A ⊕ B` (XOR gate), and `F = P + Q`. State the 4-bit sequence of output `F` for `(0,0), (0,1), (1,0), (1,1)` separated by commas.",
    explanation: "`P` has the values `1,0,0,0` and `Q` has the values `0,1,1,0`. When they are combined through an OR gate (`P + Q`), the output `F` is `1,1,1,0`. The answers `0,1,1,0` or `1,0,0,0` only take one branch (`Q` or `P`), while `0,1,1,1` forgets the inversion of the NOR gate and `1,0,0,1` swaps XOR with XNOR.",
  },
  "f5-1.3-b04": {
    prompt: "A laboratory security circuit has **5 separate input sensors** (`A, B, C, D, E`). What is the total number of rows of possible input combinations in the circuit's full truth table?",
    explanation: "According to the formula `2ⁿ`, for `5` input variables, the total number of possible input combinations is `2⁵ = 32` rows.",
  },
  "f5-1.3-b05": {
    prompt: "A student translates and traces the automatic fan system `F = (S · P') + M` for the inputs `S = 1, P = 1, M = 0`. Click the line of the student's working that contains a **Boolean logic error**.",
    lines: { "0": "// Given the expression F = (S . P') + M with S = 1, P = 1, M = 0", "1": "Step 1: Invert P = 1 through a NOT gate to become P' = 1", "2": "Step 2: Multiply S by P' through an AND gate to get the intermediate result", "3": "Step 3: Add the intermediate result to M through an OR gate to get F" },
    explanation: "In Step 1 (line 2), when `P = 1` passes through a NOT gate, its value must be inverted to become `P' = 0` (not stay as `1`). Steps 2 and 3 are correct: `S · P'` uses an AND gate and `+ M` uses an OR gate, so `F = (1 · 0) + 0 = 0`.",
  },
  "f5-1.3-b06": {
    prompt: "Check the translation of the logic statement into a Boolean expression below and click the line that has a **translation mistake**.",
    lines: { "0": "Statement: F = 1 if (A = 0 AND B = 1) OR (A = 1 AND B = 1)", "1": "Branch 1: The condition (A = 0 AND B = 1) is written as A . B'", "2": "Branch 2: The condition (A = 1 AND B = 1) is written as A . B", "3": "OR combination: The expressions are connected with the plus symbol '+'" },
    explanation: "On line 2, the condition `(A = 0 DAN B = 1)` (A = 0 AND B = 1) needs a bar on `A` (because `A = 0`) and no bar on `B` (because `B = 1`), which is `A' . B` and not `A . B'`.",
  },
  "f5-1.3-b07": {
    prompt: "Arrange the four problem-solving steps for building the alarm system circuit in Example 6 of the textbook (pp. 51–52) in the correct order.",
    steps: { s1: "Write a logic statement/expression to represent the given problem situation", s2: "Convert and rewrite the logic statement in the form of a Boolean expression", s3: "Draw a complete logic gate circuit diagram to represent the Boolean expression", s4: "Build a truth table to confirm the circuit's output against all input combinations" },
    explanation: "Example 6 sets out 4 standard steps: logic statement → Boolean expression → logic gate circuit diagram → truth table.",
  },
  "f5-1.3-b08": {
    prompt: "Choose **all** the statements that are **true** about integrated circuits (ICs) and logic gate algebra.",
    options: { a: "The expression `(A + B)'` is equivalent to `A' · B'` (a NOR gate is equivalent to inverted inputs into an AND gate).", b: "A GSI (Giga-scale integration) integrated circuit holds more than 1,000,000 logic gates per chip.", c: "A NOT gate can receive three input lines at the same time.", d: "The gold foil inside an IC serves to connect the silicon die to the pins of the integrated circuit." },
    explanation: "A NOT gate has only one input; the equivalence `(A + B)' = A' · B'`, the GSI capacity of `> 1,000,000` gates, and the function of the gold foil in an IC are all true according to the textbook.",
  },
  "f5-1.3-b09": {
    prompt: "What is the value of output `X` for the 3-input circuit `X = (A · B)' · (B + C)'` when `A = 1`, `B = 0` and `C = 0`?",
    options: { d: "Undefined" },
    explanation: "Substitute `A = 1, B = 0, C = 0`: `(1 · 0)' = 0' = 1` and `(0 + 0)' = 0' = 1`. So `X = 1 · 1 = 1`.",
  },
  "f5-1.3-b10": {
    prompt: "A hospital's automatic door opens (`F = 1`) if the front sensor detects a patient (`H = 1`) **OR** the back sensor detects a patient (`B = 1`), **BUT** the door must stay closed (`F = 0`) when the emergency lock switch is activated (`K = 1`). Which Boolean expression meets this requirement?",
    explanation: "Either sensor detecting a patient is `(H + B)`, and the condition that the emergency lock is not active (`K = 0`) is `K'`; both must be met at the same time through an AND gate: `(H + B) · K'`.",
  },
  "f5-1.3-b11": {
    prompt: "Which international standards body created the logic gate symbols used in digital logic circuits?",
    explanation: "The Institute of Electrical and Electronics Engineers (IEEE) and the American National Standards Institute (ANSI) are the standards bodies that created the symbols for digital logic gates (pp. 40–41).",
  },
  "f5-1.3-b12": {
    prompt: "Lock 12: Circuit: `P = A'` (NOT gate), then `F = P + B` (OR gate). Set the four output bits of `F` from left to right for `(A,B)` = (0,0), (0,1), (1,0), (1,1).",
    explanation: "P = 1,1,0,0. F is 1 if P = 1 or B = 1, so only row (1,0) gives 0: `1101`.",
  },
  "f5-1.3-b13": {
    prompt: "Lock 13: The mark `'` means bar. Match each combined gate with the Boolean expression of its output.",
    pairs: { p1: { left: "NAND" }, p2: { left: "NOR" }, p3: { left: "XOR" }, p4: { left: "XNOR" } },
    explanation: "The dot is AND, `+` is OR and `⊕` is exclusive OR. NAND, NOR and XNOR have a bar over the whole expression.",
  },
  "f5-1.3-b14": {
    prompt: "Lock 14: A circuit with three inputs has the expression `F = A.B' + C`. Choose ALL the input combinations that give `F = 1`.",
    explanation: "F = 1 if C = 1, or if A = 1 and B = 0. The combinations (0,1,0) and (1,1,0) meet neither condition.",
  },
  "f5-1.3-b15": {
    prompt: "Lock 15: A lift moves (`F = 1`) according to `F = A.(B + C')`. Sort each input combination.",
    buckets: { b1: "The lift moves (F = 1)", b2: "The lift stops (F = 0)" },
    explanation: "A must be 1. Besides that, B must be 1 or C must be 0. The combination A = 1, B = 0, C = 1 fails because B + C' = 0 + 0 = 0.",
  },
  "f5-1.3-b16": {
    prompt: "Lock 16: Hani works out the output of the circuit `P = A'`, `F = (P . B)'`. ONE row of the table is wrong. Tap that row.",
    explanation: "For A = 0 and B = 1: P = 1, so P . B = 1. The NAND gate inverts it, so F should be 0.",
  },
  "f5-1.3-b17": {
    prompt: "Lock 17: The store has run out of XNOR gates. Which types of gate can be joined to build an XNOR gate?",
    options: { a: "AND and OR", b: "AND only", c: "OR only", d: "AND, NOT and NOR" },
    explanation: "XNOR gives 1 when both inputs are the same. The textbook builds it from AND, NOT and NOR gates. Without a gate that inverts, the output for the inputs (0,0) cannot be 1.",
  },
  "f5-1.3-b18": {
    prompt: "Lock 18: Make the truth tables, then choose ALL the expressions whose output is the **same** as `A + B`.",
    explanation: "The output of an OR gate is 0,1,1,1. Only expressions that are 0 at (0,0) and 1 in the other three rows match. `(A.B)'` gives 1,1,1,0 and `(A + B)'` gives 1,0,0,0.",
  },
  "f5-1.3.1-q01": {
    prompt: "Match each part of the physical structure of an integrated circuit (Figure 1.3.1 of the textbook, p. 39) with its function.",
    pairs: { p1: { left: "Silicon chip (die)", right: "Holds a complete logic gate circuit that has been shrunk thousands of times" }, p2: { left: "Gold foil", right: "Connects the microchip die to the pins of the integrated circuit" }, p3: { left: "Plastic or metal casing", right: "Protects the internal chip die from damage" }, p4: { left: "Integrated circuit pins", right: "External connection terminals; the more there are, the more functions the IC has" } },
    explanation: "The structure of an integrated circuit consists of a silicon die in the middle, connected by gold foil to the outer pins and protected by a plastic or metal casing.",
  },
  "f5-1.3.1-q02": {
    prompt: "Match the types of integrated circuit evolution in Table 1.3.1 (p. 40) with the number of logic gates per chip.",
    pairs: { p1: { left: "SSI (Small-scale integration)", right: "Fewer than 12 logic gates per chip" }, p2: { left: "MSI (Medium-scale integration)", right: "12 to 99 logic gates per chip" }, p3: { left: "LSI (Large-scale integration)", right: "100 to 9,999 logic gates per chip" }, p4: { left: "VLSI (Very large-scale integration)", right: "10,000 to 99,999 logic gates per chip" } },
    explanation: "Table 1.3.1 classifies IC scales by gate density per chip: SSI (<12), MSI (12–99), LSI (100–9,999), VLSI (10,000–99,999), ULSI (100,000–999,999) and GSI (>1,000,000).",
  },
  "f5-1.3.1-q03": {
    prompt: "Match the integrated circuit scale generations with examples of their main uses according to Table 1.3.1 of the textbook.",
    pairs: { p1: { right: "Adder/Counter and Multiplexer circuits" }, p2: { right: "Computer memory and 8-bit microprocessors" }, p3: { right: "Microprocessors for graphics processing" }, p4: { left: "GSI (2000–present)", right: "Modern processors with more than 1,000,000 gates, such as the Pentium IV" } },
    explanation: "MSI is used for basic circuits such as adders, counters and multiplexers; LSI for memory and 8-bit microprocessors; ULSI for graphics processors; GSI for modern processors such as the Pentium IV. Higher and higher gate density allows chip functions to become more and more complex.",
  },
  "f5-1.3.1-q04": {
    prompt: "Match the basic terms of digital electronic systems in Chapter 1.3 with their correct descriptions.",
    pairs: { p1: { left: "Binary value 0", right: "Represents a state of no current or low current (OFF)" }, p2: { left: "Binary value 1", right: "Represents a state of current present or high current (ON)" }, p3: { right: "International standards bodies that created the symbols for digital logic gates" }, p4: { left: "Logic gate", right: "The basic building block of an integrated circuit that processes binary input into binary output" } },
    explanation: "Logic gates process the binary signals 0 (low current) and 1 (high current) according to the IEEE/ANSI symbol standard.",
  },
  "f5-1.3.1-q05": {
    prompt: "Match the comparisons between integrated circuits (ICs) and their components according to pages 39–40 of the textbook.",
    pairs: { p1: { left: "The four electronic components in an IC", right: "Transistors, resistors, diodes and capacitors" }, p2: { left: "Voltage advantage of ICs over discrete circuits", right: "Can work at low voltage and control limited power" }, p3: { left: "Physical & cost advantages of ICs", right: "Very small in size and cheap to produce" }, p4: { right: "Used to build 16-bit and 32-bit microprocessors" } },
    explanation: "Integrated circuits combine transistors, resistors, diodes and capacitors on a piece of silicon that is small, cheap and energy-saving compared with discrete circuits.",
  },
  "f5-1.3.1-q06": {
    prompt: "Which of the following is the combination of **four electronic components** that form the logic gate function in an integrated circuit (IC)?",
    options: { a: "Transistors, resistors, diodes and capacitors", b: "Transformers, relays, fuses and batteries", c: "Hard disk, address bus, registers and clock", d: "Direct current motor, mechanical switch, bulb and copper wire" },
    explanation: "Figure 1.3.2 of the textbook (p. 40) states that the four electronic components in an integrated circuit are transistors, resistors, diodes and capacitors.",
  },
  "f5-1.3.1-q07": {
    prompt: "Why are integrated circuits (ICs) more widely used in modern smartphones and computers than discrete circuits?",
    options: { a: "Because ICs are small, cheap and work at low voltage.", b: "Because ICs need very high-voltage electric current to operate.", c: "Because ICs contain only one single logic gate for each computer device.", d: "Because ICs process decimal signals 0 to 9 without using binary numbers." },
    explanation: "The Did You Know section (p. 40) lists four main advantages of ICs over discrete circuits: low voltage, limited power control, small size and low cost.",
  },
  "f5-1.3.1-q08": {
    prompt: "A graphics processor chip developed in 1995 contains about `450,000` logic gates. Based on Table 1.3.1, which category does this chip belong to?",
    options: { a: "ULSI (Ultra large-scale integration: 100,000 – 999,999 gates)", b: "MSI (Medium-scale integration: 12 – 99 gates)", c: "LSI (Large-scale integration: 100 – 9,999 gates)", d: "VLSI (Very large-scale integration: 10,000 – 99,999 gates)" },
    explanation: "`450,000` logic gates is within the range of `100,000 – 999,999` gates per chip, which is ULSI (1991–1999), used for graphics processing.",
  },
  "f5-1.3.1-q09": {
    prompt: "In a digital electronic system based on binary logic, what do the input value `0` and the input value `1` mean at a logic gate?",
    options: { a: "`0` represents no current (low current) while `1` represents current present (high current)", b: "`0` represents high current while `1` represents no current", c: "`0` represents alternating current while `1` represents a short circuit", d: "Both `0` and `1` represent the absence of voltage in the silicon chip" },
    explanation: "Binary logic uses two voltage states: `0` for no current/low current and `1` for current present/high current.",
  },
  "f5-1.3.1-q10": {
    prompt: "What is the relationship between the number of pins on an integrated circuit (IC) and its capability?",
    options: { a: "The more pins there are, the more functions the chip can carry out", b: "The more pins an integrated circuit has, the fewer logic gates it can hold", c: "The number of pins only serves as decoration on the plastic casing, with no connection to the silicon die", d: "All integrated circuits must have exactly two pins only" },
    explanation: "The pins are connected to the silicon die through gold foil; according to the textbook (p. 39), the more pins an IC has, the more functions it has.",
  },
  "f5-1.3.1-q11": {
    prompt: "Match each type of integrated circuit with the period in which it developed.",
    pairs: { p1: { left: "SSI (small scale)", right: "1961 to 1966" }, p2: { left: "LSI (large scale)", right: "1972 to 1980" }, p3: { left: "ULSI (ultra large scale)", right: "1991 to 1999" }, p4: { left: "GSI (giga scale)", right: "2000 until now" } },
    explanation: "The scale of integration grew over time. The newer the period, the more logic gates fit on one chip.",
  },
  "f5-1.3.1-q12": {
    prompt: "Besides the integrated circuit (IC), there is another kind of circuit that is often compared with it. What is it called?",
    options: { a: "Parallel circuit", b: "Binary circuit", c: "Silicon circuit", d: "Discrete circuit" },
    explanation: "Integrated and discrete circuits each have their own strengths. The strengths of the integrated circuit include being small, cheap and able to work at low voltage.",
  },
  "f5-1.3.1-q13": {
    prompt: "Mobile phones, computers and televisions do different jobs. What is found inside **all three** devices?",
    options: { a: "The javac compiler", b: "A floppy disk", c: "Integrated circuits", d: "A biometric scanner" },
    explanation: "Integrated circuits are used very widely. Almost all electronic equipment needs logic gates packed inside chips.",
  },
  "f5-1.3.1-q14": {
    prompt: "A technician checks some damaged chips. Match each problem with the damaged part.",
    pairs: { p1: { left: "The logic gates on the silicon piece are cracked", right: "The die (chip)" }, p2: { left: "The chip is no longer joined to the pins", right: "Gold sheet" }, p3: { left: "The chip is exposed because its cover is broken", right: "Housing" }, p4: { left: "A leg at the side of the chip breaks and some functions are lost" } },
    explanation: "The chip holds the logic gates, the gold sheet joins it to the pins, the housing protects it, and the pins decide how many functions can be used.",
  },
  "f5-1.3.1-q15": {
    prompt: "Which list shows chip types from the **fewest** to the **most** logic gates?",
    explanation: "The scale rises from medium (MSI), large (LSI), very large (VLSI) to ultra large (ULSI). SSI is the smallest and GSI is the largest.",
  },
  "f5-1.3.1-q16": {
    prompt: "The four inputs of a circuit receive: high current, no current, low current, high current. What are the binary values of these inputs, in order?",
    explanation: "High current, or current present, is 1. No current and low current are both 0. So the order is 1, 0, 0, 1.",
  },
  "f5-1.3.2-q01": {
    prompt: "Match each basic IEEE/ANSI logic gate name (Table 1.3.2, p. 41) with the shape features of its symbol.",
    pairs: { p1: { left: "AND gate", right: "A straight vertical input side on the left and a curved, D-shaped nose on the right" }, p2: { left: "OR gate", right: "An input side curved inwards on the left and a sharply tapered nose on the right" }, p3: { left: "NOT gate", right: "A triangle shape pointing to the right with a small inverting circle at the output end" }, p4: { left: "Number of inputs of a NOT gate", right: "Has one single input line and only one output line" } },
    explanation: "The three basic logic gates are AND (D shape), OR (curved back, sharp tip) and NOT (triangle with a small circle and only one input).",
  },
  "f5-1.3.2-q02": {
    prompt: "Match each combination logic gate in Table 1.3.3 (p. 41) with the gate construction that produces it.",
    pairs: { p1: { left: "NAND gate", right: "AND gate followed by a NOT gate" }, p2: { left: "NOR gate", right: "OR gate followed by a NOT gate" }, p3: { left: "XOR gate (Exclusive OR)", right: "AND, NOT and OR gates that form A.B' + A'.B" }, p4: { left: "XNOR gate (Exclusive NOR)", right: "AND, NOT and NOR gates, equivalent to A.B + A'.B'" } },
    explanation: "NAND is AND with its output inverted, and NOR is OR with its output inverted. XOR is built from AND, NOT and OR gates as `A.B' + A'.B` (output 1 when the inputs are different). XNOR is built from AND, NOT and NOR gates. Its output is XOR inverted, namely `A.B + A'.B'` (output 1 when the inputs are the same).",
  },
  "f5-1.3.2-q03": {
    prompt: "Match each combination gate with the visual feature of its IEEE/ANSI symbol that sets it apart.",
    pairs: { p1: { left: "NAND gate symbol", right: "A D-shaped symbol (AND) with an added small circle on the output nose" }, p2: { left: "NOR gate symbol", right: "A tapered symbol (OR) with an added small circle on the output nose" }, p3: { left: "XOR gate symbol", right: "An OR symbol with one additional parallel curved line on the input side" }, p4: { left: "XNOR gate symbol", right: "An XOR symbol (additional curved line at the input) together with a small circle on the output" } },
    explanation: "A small circle at the output end indicates inversion (NOT), while a double curved line on the input side indicates an exclusive gate (XOR/XNOR).",
  },
  "f5-1.3.2-q04": {
    prompt: "Match the official KSSM classification and names for the following logic gates.",
    pairs: { p1: { left: "Basic Logic Gates Group", right: "Consists of three gates: NOT, AND and OR" }, p2: { left: "Combination Logic Gates Group", right: "Consists of four gates: NAND, NOR, XOR and XNOR" }, p3: { left: "Full name of XOR", right: "Exclusive OR" }, p4: { left: "Full name of XNOR", right: "Exclusive NOR" } },
    explanation: "KSSM classifies 7 logic gates into 3 basic logic gates (NOT, AND, OR) and 4 combination logic gates (NAND, NOR, XOR, XNOR).",
  },
  "f5-1.3.2-q05": {
    prompt: "Based on Table 1.3.3 (p. 41) and Reinforcement Exercise 1.3 Question 3 (p. 54), match the series of basic gates on the left with one equivalent combination gate symbol on the right.",
    pairs: { p1: { left: "The output of an AND gate connected directly to the input of a NOT gate", right: "Equivalent to one NAND gate symbol" }, p2: { left: "The output of an OR gate connected directly to the input of a NOT gate", right: "Equivalent to one NOR gate symbol" }, p3: { left: "The output of an XOR gate connected directly to the input of a NOT gate", right: "Equivalent to one XNOR gate symbol" }, p4: { left: "Two NOT gates connected in series on one input line A", right: "The final output returns to the original value of A" } },
    explanation: "Connecting a NOT gate to the output of AND, OR or XOR inverts the output to become NAND, NOR and XNOR; two inverters in series, on the other hand, cancel the inversion (`(A')' = A`).",
  },
  "f5-1.3.2-q06": {
    prompt: "Which of the following lists **all the basic logic gates** according to the Form 5 Computer Science DSKP?",
    options: { a: "NOT, AND and OR", b: "AND, OR and XOR", c: "NAND, NOR and NOT", d: "NAND, XOR and XNOR" },
    explanation: "Learning Standard 1.3.2(i) states that the three basic logic gates are `TAK` (NOT), `DAN` (AND) and `ATAU` (OR).",
  },
  "f5-1.3.2-q07": {
    prompt: "Which logic gate is the only gate that can accept only **one single input**?",
    options: { a: "NOT gate", b: "AND gate", c: "NOR gate", d: "XOR gate" },
    explanation: "According to the Did You Know section (p. 42), the number of inputs for all logic gates is two or more, except the NOT gate (inverter), which has only one input.",
  },
  "f5-1.3.2-q08": {
    prompt: "What is the function of the **small circle** symbol at the tip of the output nose on the symbols for the `TAK` (NOT), `TAK DAN` (NAND), `TAK ATAU` (NOR) and `XTAKATAU` (XNOR) gates?",
    options: { a: "It indicates an operation that inverts the logic value (changes 0 to 1 and 1 to 0)", b: "It indicates that the gate has four input lines", c: "It indicates that the gate performs the Boolean addition operation A + B", d: "It indicates a wire connection to ground" },
    explanation: "The small circle (inversion bubble) on the nose of an IEEE/ANSI symbol shows that the gate's output is inverted by the action of a NOT gate.",
  },
  "f5-1.3.2-q09": {
    prompt: "A student draws the `ATAU` (OR) gate symbol, then adds one parallel curved line on the input side without any small circle on the output. Which logic gate has been drawn?",
    options: { a: "XOR gate (Exclusive OR)", b: "NOR gate (OR followed by NOT)", c: "XNOR gate (Exclusive NOR)", d: "NAND gate (AND followed by NOT)" },
    explanation: "An additional curved line at the input of the OR symbol without a small circle at the output end is the standard symbol for the `XATAU` (XOR) gate. XNOR has the same line together with a small circle, NOR is the OR symbol with a small circle and no additional line, and NAND is D-shaped with a small circle.",
  },
  "f5-1.3.2-q10": {
    prompt: "In Reinforcement Exercise 1.3 Question 3 (p. 54), an input signal `A = 1` passes through the first NOT gate to produce output `(a)`, then passes through the second NOT gate to produce output `(b)`. What are the values of `(a)` and `(b)`?",
    options: { a: "`(a) = 0` and `(b) = 1`", b: "`(a) = 1` and `(b) = 0`", c: "`(a) = 0` and `(b) = 0`", d: "`(a) = 1` and `(b) = 1`" },
    explanation: "The first NOT gate inverts `A = 1` to become `(a) = 0`, while the second NOT gate inverts `0` again to become `(b) = 1` (back to `A`).",
  },
  "f5-1.3.2-q11": {
    prompt: "An XOR gate can be built from AND, NOT and OR gates. Which gate replaces that OR gate to build an **XNOR** gate?",
    options: { a: "AND gate", b: "NOR gate", c: "NAND gate", d: "XOR gate" },
    explanation: "XNOR is the inverse of XOR. When the last OR gate is replaced by NOR, every output is inverted.",
  },
  "f5-1.3.2-q12": {
    prompt: "According to Table 1.3.3 in the textbook, match each set of parts with the combined gate it builds.",
    pairs: { p1: { left: "AND + NOT", right: "NAND" }, p2: { left: "OR + NOT", right: "NOR" }, p3: { left: "AND + NOT + OR", right: "XOR" }, p4: { left: "AND + NOT + NOR", right: "XNOR" } },
    explanation: "NAND and NOR are basic gates that are inverted. XOR and XNOR need three kinds of gate, and only the last one differs.",
  },
  "f5-1.3.2-q13": {
    prompt: "Siti draws the symbol of a NAND gate, then erases the small circle at its output. Which gate symbol is left?",
    options: { a: "NOT gate", b: "OR gate", c: "AND gate", d: "NOR gate" },
    explanation: "The small circle means invert. Without it, the D shaped symbol is an ordinary AND gate.",
  },
  "f5-1.3.2-q14": {
    prompt: "The symbols of NOR and XNOR both have a small circle at the output. What feature sets the XNOR symbol apart?",
    options: { a: "An extra curved line at the input side", b: "A triangle shape with only one input", c: "A straight input side like the letter D", d: "Two small circles on each input line" },
    explanation: "The extra curved line is the sign of 'exclusive'. XOR and XNOR have it, while OR and NOR do not.",
  },
  "f5-1.3.2-q15": {
    prompt: "In which list are **all** the gates combined logic gates?",
    options: { a: "AND, NOR, XNOR", b: "NOT, NAND, NOR", c: "OR, XOR, NAND", d: "XOR, NAND, XNOR" },
    explanation: "There are only three basic gates: NOT, AND and OR. A list with any one of them is not made up only of combined gates.",
  },
  "f5-1.3.2-q16": {
    prompt: "Match each change to a gate symbol with the symbol it makes.",
    pairs: { p1: { left: "AND, add a small circle at the output", right: "NAND" }, p2: { left: "OR, add a small circle at the output", right: "NOR" }, p3: { left: "OR, add a curved line at the input side", right: "XOR" }, p4: { left: "XOR, add a small circle at the output", right: "XNOR" } },
    explanation: "There are only two additions: the small circle inverts the output, and the curved line makes an OR gate exclusive.",
  },
  "f5-1.3.3-q01": {
    prompt: "Based on Table 1.3.4 of the textbook (p. 42), how many rows of possible input value combinations are there in the truth table for a circuit that has **3 input variables** (`A`, `B` and `C`)?",
    explanation: "The formula for the possible input combinations is `2ⁿ`. For `n = 3` input variables, `2³ = 8` rows of input combinations (`000` to `111`).",
  },
  "f5-1.3.3-q02": {
    prompt: "How many possible input combinations are there in the truth table for a logic circuit that has **4 input variables** (`A`, `B`, `C` and `D`), as in Example 4 of the textbook?",
    explanation: "For `4` input variables, there are `2⁴ = 16` rows of possible binary input combinations (`0000` to `1111`).",
  },
  "f5-1.3.3-q03": {
    prompt: "State the value of output `F` for a **NAND** gate (`F = (A · B)'`) when given the inputs `A = 1` and `B = 1`.",
    explanation: "For `A = 1` and `B = 1`, the AND operation gives `1 · 1 = 1`; after it is inverted by the NAND bar, the output `F` becomes `0`.",
  },
  "f5-1.3.3-q04": {
    prompt: "State the value of output `F` for a **NOR** gate (`F = (A + B)'`) when given the inputs `A = 0` and `B = 0`.",
    explanation: "For `A = 0` and `B = 0`, `A + B = 0`; when it is inverted by the NOR gate, the output `F` is `1`.",
  },
  "f5-1.3.3-q05": {
    prompt: "State the value of output `F` for an **XOR** gate (exclusive OR) when both inputs have the same value, namely `A = 1` and `B = 1`.",
    explanation: "Table 1.3.5 stresses the property of the XOR gate: if both inputs have the same value (`0,0` or `1,1`), the output produced is `0`.",
  },
  "f5-1.3.3-q06": {
    prompt: "Based on Enrichment Exercise 1 Question 8 (p. 56), state the 4-bit output sequence `w, x, y, z` (separated by commas, or without separators) for the truth table of an **XNOR** gate for the inputs `(0,0)`, `(0,1)`, `(1,0)` and `(1,1)`.",
    explanation: "The output of an XNOR gate is the inverse of XOR: it gives `1` when both inputs are the same (`0,0 → 1` and `1,1 → 1`) and `0` when the inputs are different (`0,1 → 0` and `1,0 → 0`).",
  },
  "f5-1.3.3-q07": {
    prompt: "Write the Boolean expression for the output `F` of an **OR** gate that receives two inputs `A` and `B` (use capital letters and the standard operator symbol).",
    explanation: "In Boolean algebra (Table 1.3.5), the OR gate operation is represented by the plus sign: `F = A + B` (read as `A ATAU B`, that is, A OR B).",
  },
  "f5-1.3.3-q08": {
    prompt: "Which matching of logic gates with Boolean expressions is **correct** based on Table 1.3.5 of the textbook?",
    options: { a: "AND gate: `F = A · B` and OR gate: `F = A + B`", b: "AND gate: `F = A + B` and OR gate: `F = A · B`", c: "NAND gate: `F = A + B` and NOT gate: `F = A · B`", d: "XOR gate: `F = A · B` and XNOR gate: `F = A + B`" },
    explanation: "The dot operator `·` represents logical multiplication (AND gate), while the `+` operator represents logical addition (OR gate).",
  },
  "f5-1.3.3-q09": {
    prompt: "A two-input logic gate produces the output sequence `0, 1, 1, 0` for the inputs `(0,0), (0,1), (1,0), (1,1)`. What type of logic gate is it?",
    options: { a: "XOR gate (Exclusive OR)", b: "OR gate (logical addition A + B)", c: "XNOR gate (Exclusive NOR)", d: "NOR gate (OR followed by NOT)" },
    explanation: "Only the XOR gate gives `1` when the inputs are different (`0,1` and `1,0`) and gives `0` when both inputs are the same (`0,0` and `1,1`). For comparison, OR gives `0, 1, 1, 1`, XNOR `1, 0, 0, 1` and NOR `1, 0, 0, 0`.",
  },
  "f5-1.3.3-q10": {
    prompt: "Which logic gate gives an output of `1` **only** when all its inputs are `0` (`A = 0` and `B = 0`), and `0` for all other combinations?",
    options: { a: "NOR gate (`F = (A + B)'`)", b: "NAND gate (`F = (A · B)'`)", c: "AND gate (`F = A · B`)", d: "OR gate (`F = A + B`)" },
    explanation: "The OR gate gives `0, 1, 1, 1`; when it is inverted to become a NOR gate, its truth table becomes `1, 0, 0, 0`.",
  },
  "f5-1.3.3-q11": {
    prompt: "For a two-input **NAND** gate, how many rows in its truth table give an output value of `1`?",
    options: { a: "3 rows (all combinations except `A = 1, B = 1`)", b: "1 row only (namely `A = 1, B = 1`)", c: "2 rows only", d: "4 rows in total" },
    explanation: "The truth table of the NAND gate gives the output `1, 1, 1, 0` for `(0,0), (0,1), (1,0), (1,1)`, which is 3 rows with the value `1`.",
  },
  "f5-1.3.3-q12": {
    prompt: "What are the two main uses of building a **truth table** according to page 42 of the textbook?",
    options: { a: "Checking the output of gates/logic circuits and proving Boolean algebra theorems.", b: "Calculating the electricity cost of a silicon chip and determining the number of physical pins on the plastic casing.", c: "Converting Java source code directly into an SQL database.", d: "Replacing all the logic gates in a computer with mechanical switches." },
    explanation: "The textbook (p. 42) states that truth tables are used to check the output of gates/logic circuits and to prove the equivalence of Boolean algebra theorems.",
  },
  "f5-1.3.3-q13": {
    prompt: "In a truth table, letters such as `A`, `B` or `X` are written at the top of the input columns. What are these letters for?",
    options: { a: "To stand for the inputs as variables", b: "To show the type of logic gate used", c: "To state an output value that never changes", d: "To replace the binary digits in every row" },
    explanation: "A variable is a name for an input. Its value can change between 0 and 1 in each row of the truth table.",
  },
  "f5-1.3.3-q14": {
    prompt: "The input rows for three variables `A`, `B`, `C` are listed in order, starting `000`, `001`, `010`, `011`. What is the **next** row?",
    explanation: "The rows are arranged like counting in binary. After 011 comes 100, then 101, 110 and 111, until there are 8 rows.",
  },
  "f5-1.3.3-q15": {
    prompt: "Badrul makes a truth table for the inputs `A`, `B` and `C`, but writes only six rows: `000`, `001`, `010`, `011`, `100`, `101`. Which rows are missing?",
    options: { a: "`102` and `111`", b: "`110` and `111`", c: "`011` and `110`", d: "None, because 2 × 3 = 6" },
    explanation: "Three variables have 2 × 2 × 2 = 8 input combinations, not 6. The two that are not there yet are 110 and 111.",
  },
  "f5-1.3.3-q16": {
    prompt: "The symbol `⊕` is used in Boolean expressions and the mark `'` means bar. Which pair is **correct**?",
    options: { a: "XOR: `F = (A ⊕ B)'`; XNOR: `F = A ⊕ B`", b: "XOR: `F = A + B`; XNOR: `F = (A + B)'`", c: "XOR: `F = A ⊕ B`; XNOR: `F = (A + B)'`", d: "XOR: `F = A ⊕ B`; XNOR: `F = (A ⊕ B)'`" },
    explanation: "The plus sign in a circle is the exclusive OR operator. XNOR inverts the output of XOR, so the whole expression gets a bar.",
  },
  "f5-1.3.3-q17": {
    prompt: "An AND gate has three inputs, `F = A.B.C`. How many rows of its truth table give `F = 1`?",
    explanation: "An AND gate gives 1 only when all inputs are 1. Of the 8 rows, only row 111 meets this condition.",
  },
  "f5-1.3.3-q18": {
    prompt: "The hall light comes on if **at least one** of three switches is on, `F = A + B + C`. How many input combinations turn the light on?",
    explanation: "An OR gate gives 0 only when all inputs are 0, which is row 000. So 8 - 1 = 7 combinations turn the light on.",
  },
  "f5-1.3.3-q19": {
    prompt: "A NAND gate takes the inputs `X` and `Y`. Write the Boolean expression of its output. Use `.` for AND, brackets, and `'` for bar.",
    explanation: "The AND gate gives X.Y, then the whole result is inverted. So the bar must cover both letters: `(X.Y)'`, not `X'.Y'`.",
  },
  "f5-1.3.3-q20": {
    prompt: "The truth table of a **NOR** gate below has one wrong row. Which row is it?",
    explanation: "NOR gives 1 only when both inputs are 0. For A = 1 and B = 1, A + B = 1, which is inverted to 0, not 1.",
  },
  "f5-1.3.4-q01": {
    prompt: "Referring to Example 5 of the textbook (pp. 46–47): `P = (A · B)'` (NAND gate), `Q = A'` (NOT gate), and `F = P + Q` (OR gate). What is the value of the final output `F` when `A = 1` and `B = 1`?",
    explanation: "When `A = 1, B = 1`: `P = (1 · 1)' = 0` and `Q = 1' = 0`. So through the OR gate, `F = 0 + 0 = 0`.",
  },
  "f5-1.3.4-q02": {
    prompt: "Still on the Example 5 circuit (`P = (A · B)'`, `Q = A'`, `F = P + Q`), what are the intermediate value `P` and the final output `F` (write in the format `P,F`, that is, two bits separated by a comma) when `A = 0` and `B = 1`?",
    explanation: "For `A = 0, B = 1`: `0 · 1 = 0` is inverted by NAND to become `P = 1`; `Q = 0' = 1`; so `F = 1 + 1 = 1`.",
  },
  "f5-1.3.4-q03": {
    prompt: "Given a two-input combined circuit: `P = A'` (NOT gate), `Q = P · B` (AND gate), and `F = (Q + A)'` (NOR gate). State the value of `F` when `A = 0` and `B = 0`.",
    explanation: "`P = 0' = 1`; `Q = 1 · 0 = 0`; `Q + A = 0 + 0 = 0`; after passing through the NOR gate, `F = 0' = 1`.",
  },
  "f5-1.3.4-q04": {
    prompt: "For the same circuit (`P = A'`, `Q = P · B`, `F = (Q + A)'`), state the value of `F` when `A = 0` and `B = 1`.",
    explanation: "`P = 0' = 1`; `Q = 1 · 1 = 1`; `Q + A = 1 + 0 = 1`; inverted by NOR, this gives `F = 0`.",
  },
  "f5-1.3.4-q05": {
    prompt: "Trace the following circuit: Gate 1 is `ATAU` (OR) (`P = A + B`), Gate 2 is `TAK DAN` (NAND) (`Q = (A · B)'`), and Gate 3 is `DAN` (AND) (`F = P · Q`). State the sequence of 4 values of output `F` for `(0,0), (0,1), (1,0), (1,1)` separated by commas.",
    explanation: "`(0,0): 0·1=0`; `(0,1): 1·1=1`; `(1,0): 1·1=1`; `(1,1): 1·0=0`. This sequence `0,1,1,0` proves that the combination `(A + B) · (A · B)'` is equivalent to the `XATAU` (XOR) gate!",
  },
  "f5-1.3.4-q06": {
    prompt: "Referring to Reinforcement Exercise 1.3 Question 6 (p. 54): Gate 1 (NOT) receives `A` and produces `P = A'`; Gate 2 (OR) receives `P` and `B` and produces `Q = A' + B`; Gate 3 (NAND) receives `A` and `B` and produces `R = (A · B)'`; Gate 4 (NOR) receives `Q` and `R` and produces `F = (Q + R)'`. What is the value of `F` when `A = 1` and `B = 0`?",
    explanation: "When `A = 1, B = 0`: `P = 0`, `Q = 0 + 0 = 0`, but `R = (1 · 0)' = 1`. So `Q + R = 0 + 1 = 1`, which is inverted by Gate 4 (NOR) to become `F = 0`.",
  },
  "f5-1.3.4-q07": {
    prompt: "Given the circuit `P = (A + B)'` (NOR gate) and `F = P · B` (AND gate). What is the value of output `F` when `A = 0` and `B = 1`?",
    explanation: "When `A = 0, B = 1`: `A + B = 1`, so `P = (1)' = 0`. Next, `F = P · B = 0 · 1 = 0`.",
  },
  "f5-1.3.4-q08": {
    prompt: "When building a truth table for a combined logic circuit that contains three logic gates (`P`, `Q` and the final output `F`), what is the best step to avoid mistakes?",
    options: { a: "Provide columns for the intermediate outputs `P` and `Q` before evaluating the `F` column.", b: "Guess the final output column `F` directly without calculating the output values of the intermediate gates.", c: "Use only 2 input rows even though the circuit has two variables, `A` and `B`.", d: "Change all the NAND gates to OR gates first." },
    explanation: "Table 1.3.6 (p. 47) shows that the output of each intermediate gate (`P` and `Q`) is made into a column in the truth table, filled in from left to right, so that the final value `F` can be traced accurately row by row.",
  },
  "f5-1.3.4-q09": {
    prompt: "Which of the following is the final output column `F` in Table 1.3.6 (Example 5: `F = (A · B)' + A'`) for the input rows `(0,0), (0,1), (1,0), (1,1)`?",
    explanation: "In Table 1.3.6 (p. 47), `F = 1` for `(0,0)`, `(0,1)` and `(1,0)`, and `F = 0` only when `A = 1` and `B = 1`.",
  },
  "f5-1.3.4-q10": {
    prompt: "Look at the result of Table 1.3.6, where the circuit `F = (A · B)' + A'` gives the output `1, 1, 1, 0`. Which single logic gate has a truth table that is **exactly the same** as the whole combined circuit?",
    options: { a: "NAND gate", b: "AND gate", c: "NOR gate", d: "XOR gate" },
    explanation: "Because `A'` is already contained in `(A · B)' = A' + B'`, the output `1, 1, 1, 0` is fully equivalent to one `TAK DAN` (NAND) gate!",
  },
  "f5-1.3.4-q11": {
    prompt: "Given the combined circuit `F = (A · B') + (A' · B)`. What is the value of `F` when `A = 1` and `B = 0`?",
    options: { d: "No output" },
    explanation: "Substitute `A = 1, B = 0`: `B' = 1` and `A' = 0`. So `(1 · 1) + (0 · 0) = 1 + 0 = 1`.",
  },
  "f5-1.3.4-q12": {
    prompt: "If a circuit has an `XATAU` (XOR) gate that receives `A` and `B` and produces `P`, followed by a `DAN` (AND) gate that receives `P` and `A` and produces `F`, when does `F` have the value `1`?",
    options: { a: "Only when `A = 1` and `B = 0`", b: "Only when `A = 1` and `B = 1`", c: "Only when `A = 0` and `B = 1`", d: "When `A = 0` and `B = 0`" },
    explanation: "For `F = P · A = 1`, both `A` and `P` must be `1`. If `A = 1`, the XOR gate `P = A ⊕ B` is only `1` when `B = 0`.",
  },
  "f5-1.3.4-q13": {
    prompt: "Trace the circuit below. Write the four values of `F` for `(A,B)` = (0,0), (0,1), (1,0), (1,1), separated by commas.",
    explanation: "P = 0,1,1,1 and Q = 1,0,1,0. The AND gate gives 1 only in the row where both P and Q are 1, which is (1,0).",
  },
  "f5-1.3.4-q14": {
    prompt: "The `P` column of this table is already filled in. The last gate of the circuit is NAND: `F = (A . P)'`. Complete the `F` column from top to bottom, separated by commas.",
    explanation: "A . P = 0,0,1,0 because only the third row has A = 1 and P = 1. The NAND gate inverts that result to 1,1,0,1.",
  },
  "f5-1.3.4-q15": {
    prompt: "For the circuit below, what are the values of `P`, `Q` and `F` when `A = 1` and `B = 0`?",
    explanation: "A + B = 1, inverted to P = 0. A . B = 0, so Q = 0. Finally F = 0 + 0 = 0.",
  },
  "f5-1.3.4-q16": {
    prompt: "Circuit: `P = A . B`, `Q = B'`, `F = P + Q`. Hui Min's truth table has one mistake in the `F` column. Which row is it?",
    explanation: "In the row A = 1, B = 1: P = 1 and Q = 0. The OR gate gives 1 if any of its inputs is 1, so F should be 1.",
  },
  "f5-1.3.4-q17": {
    prompt: "Make the truth table of the circuit below. Which single gate gives the **same** output `F` as this circuit?",
    options: { a: "AND gate", b: "NAND gate", c: "XOR gate", d: "OR gate" },
    explanation: "P . Q = 1 only when A = 0 and B = 0. After inverting, F = 0,1,1,1, which is the same as the truth table of an OR gate.",
  },
  "f5-1.3.4-q18": {
    prompt: "A circuit has two inputs and four gates: three gates in between and one last gate that gives `F`. If each input and each gate output gets one column, how many columns does its truth table have?",
    explanation: "Two input columns plus four gate output columns (including F) make 6 columns. The in-between columns make F easier to work out.",
  },
  "f5-1.3.4-q19": {
    prompt: "The last gate of a circuit is an OR gate, `F = P + Q`. We know `P = 1`, but `Q` has not been worked out. What can we say about `F`?",
    options: { a: "`F = 1`, whatever the value of `Q`", b: "`F = 0`, whatever the value of `Q`", c: "`F = 1` only if `Q = 1` too", d: "`F = 2` if `Q = 1` too" },
    explanation: "An OR gate needs only one input of 1 to give 1. In binary logic, 1 + 1 is still 1.",
  },
  "f5-1.3.4-q20": {
    prompt: "Make the truth table of the circuit below. How many rows give `F = 1`?",
    explanation: "P = 1,1,0,0 and Q = 1,1,0,1. Q . A = 0,0,0,1, which is inverted to F = 1,1,1,0. There are 3 rows with F = 1.",
  },
  "f5-1.3.5-q01": {
    prompt: "Referring to Figure 1.3.3 of the textbook (p. 48): Part 1 passes input `B` through a NOT gate to produce `P = B'`. Part 2 passes `A` and `P` into an AND gate to produce `Q`. Write the Boolean expression for `Q` (use the sign `'` for the bar and `.` for AND).",
    explanation: "The AND gate logically multiplies input `A` by `P = B'`, producing `Q = A.B'` (read as `A darab B bar`, that is, A times B bar).",
  },
  "f5-1.3.5-q02": {
    prompt: "Continuing Figure 1.3.3 (p. 48): Part 3 passes `Q` (which is `A.B'`) together with line `A` into an OR gate to produce the final output `F`. Complete the Boolean expression for `F`.",
    explanation: "The OR gate combines its two inputs with the `+` sign, producing `F = A.B' + A`.",
  },
  "f5-1.3.5-q03": {
    prompt: "Input `A` passes through a NOT gate to produce `P`, while input `B` passes through a NOT gate to produce `Q`. Both `P` and `Q` then enter an AND gate to produce `F`. Write the Boolean expression for `F` (use `'` as the bar sign).",
    explanation: "Because each input is inverted separately before entering the AND gate, the expression is `A'.B'` (not `(A.B)'`).",
  },
  "f5-1.3.5-q04": {
    prompt: "In a two-input circuit, Gate 1 is `DAN` (AND), which receives `A` and `B` (`P = A.B`), Gate 2 is `ATAU` (OR), which receives `A` and `B` (`Q = A + B`), and Gate 3 is `DAN` (AND), which receives `P` and `Q`. Complete the Boolean expression for output `F`.",
    explanation: "Gate 3 is an AND gate, so the results `(A.B)` and `(A + B)` are connected using the dot operator `.`, namely `F = (A.B) . (A + B)`.",
  },
  "f5-1.3.5-q05": {
    prompt: "If `P = A + B` is passed directly into a **NOT** gate to produce `F`, write the Boolean expression for `F` using brackets and the `'` sign.",
    explanation: "Inverting the whole result of `A + B` requires placing the bar/complement sign on the whole bracket: `(A + B)'` (equivalent to a NOR gate).",
  },
  "f5-1.3.5-q06": {
    prompt: "What is the total number of logic gates in the circuit represented by the Boolean expression `F = (A' . B) + B'` (assume that each `'` sign uses a separate NOT gate)?",
    explanation: "There are 2 NOT gates (for `A'` and `B'`), 1 AND gate (for `A' . B`), and 1 OR gate (for `+`), making a total of `4` logic gates.",
  },
  "f5-1.3.5-q07": {
    prompt: "What is the circuit difference between the Boolean expression `F = A' · B'` and `F = (A · B)'`?",
    options: { a: "`A' · B'` inverts each input before the AND gate; `(A · B)'` inverts the output of the AND gate.", b: "There is no difference because the bar can be moved inside the brackets, so the truth tables are the same.", c: "`A' · B'` combines two inverted inputs with an OR gate; `(A · B)'` uses an XOR gate.", d: "`(A · B)'` only needs an AND gate because a bar outside the brackets does not need a NOT gate." },
    explanation: "In `A' · B'`, `A` and `B` are inverted separately (two NOT gates) before entering the AND gate. In `(A · B)'`, `A` and `B` are multiplied first and the result is inverted (NAND gate). Their truth tables are different: `A' · B'` is `1` only for `(0,0)`, while `(A · B)'` is `1` for `(0,0), (0,1), (1,0)`.",
  },
  "f5-1.3.5-q08": {
    prompt: "In Reinforcement Exercise 1.3 Question 6 (p. 54): Gate 1 (NOT) produces `A'`, Gate 2 (OR) combines `A'` with `B`, Gate 3 (NAND) combines `A` with `B`, and Gate 4 (NOR) combines the outputs of Gate 2 and Gate 3. Which is the full Boolean expression for `F`?",
    options: { d: "`F = A' + B + (A · B)'` (without the bar for Gate 4)" },
    explanation: "The output of Gate 2 is `(A' + B)` and the output of Gate 3 is `(A · B)'`. Because Gate 4 is a NOR gate, the two outputs are added (`+`) and the whole result is barred (`'`).",
  },
  "f5-1.3.5-q09": {
    prompt: "In Enrichment Exercise 1 Question 8 (p. 57), a circuit receives 3 inputs: `A` and `B` enter a NAND gate to produce `P`, while `C` enters a NOT gate to produce `Q`. Finally, `P`, the input `B` and `Q` enter one AND gate to produce `X`. What is the Boolean expression for `X`?",
    explanation: "`P = (A · B)'` from the NAND gate and `Q = C'` from the NOT gate. The last AND gate combines `P`, `B` and `Q` into `X = (A · B)' · B · C'`.",
  },
  "f5-1.3.5-q10": {
    prompt: "Arrange the steps for deriving the Boolean expression for the circuit in Figure 1.3.3 (p. 48) in order from the input to the final output.",
    steps: { s1: "Identify the circuit's two input variables, A and B, and break the circuit down by gate sections", s2: "Determine the output of the NOT gate that receives input B as P = B'", s3: "Combine input A and P through the AND gate to obtain Q = A . B'", s4: "Combine output Q and input line A through the OR gate to become F = A . B' + A" },
    explanation: "The textbook divides the circuit into Part 1 (`P = B'`), Part 2 (`Q = A . B'`), and Part 3 (`F = A . B' + A`), following the signal flow from left to right.",
  },
  "f5-1.3.5-q11": {
    prompt: "Arrange the steps for deriving the Boolean expression for the Example 5 circuit (`F = (A · B)' + A'`) from the input stage to the output.",
    steps: { s1: "Pass inputs A and B into a NAND gate to produce the output P = (A . B)'", s2: "Pass the branch of input A into a NOT gate to produce the inverted output Q = A'", s3: "Feed both outputs P and Q into an OR gate at the final stage", s4: "Write the full output expression as F = (A . B)' + A'" },
    explanation: "Each intermediate branch (`P` and `Q`) is derived first before being combined at the last OR gate. Branches `P` and `Q` are at the same stage and do not depend on each other, so either `P` or `Q` can be derived first.",
  },
  "f5-1.3.5-q12": {
    prompt: "`P` is the output of an OR gate for `A` and `B`. `Q` is the output of a NOT gate for `B`. An AND gate takes `P` and `Q`. Write the Boolean expression for `F` using only `A` and `B`. Do not simplify it.",
    explanation: "F = P.Q. Replace P with A + B and Q with B'. Brackets are needed because the whole of A + B goes into the AND gate: `(A + B).B'`.",
  },
  "f5-1.3.5-q13": {
    prompt: "What is the Boolean expression of the circuit below? (TAK = NOT, ATAU = OR)",
    explanation: "Only line A goes through the NOT gate, so only A gets a bar. Then A' and B go into the OR gate, which is written with `+`.",
  },
  "f5-1.3.5-q14": {
    prompt: "A NOR gate takes `A` and `B` and gives `P`. Then `P` and `A` go into an OR gate. Write the Boolean expression for `F` using only `A` and `B`. Do not simplify it.",
    explanation: "F = P + A. Replace P with the output of the NOR gate, which is (A + B)'. The result is `(A + B)' + A`.",
  },
  "f5-1.3.5-q15": {
    prompt: "Circuit: `P = A'`, then `P` and `B` go into an AND gate, and the result together with `A` goes into an OR gate. Ravi writes `F = (A' + B).A`. What is his mistake?",
    options: { a: "The bar on A is not needed; it should be `(A + B).A`", b: "The AND and OR signs are swapped; it should be `A'.B + A`", c: "The bar must cover B too; it should be `(A' + B').A`", d: "There is no mistake; `(A' + B).A` is the correct answer" },
    explanation: "An AND gate is written with a dot and an OR gate with a plus sign. The AND output is A'.B, which is then joined with A by the OR gate.",
  },
  "f5-1.3.5-q16": {
    prompt: "In a circuit, `B` goes through a NOT gate (`P`), `A` and `P` go through an AND gate (`Q`), and `Q` with `B` go through a NOR gate (`F`). Arrange the steps to get the expression for `F`. Start from the inputs, and replace the in-between letter before moving to the next gate.",
    steps: { s1: "Write the output of the NOT gate, `P = B'`", s2: "Write the output of the AND gate, `Q = A.P`", s3: "Replace `P` to get `Q = A.B'`", s4: "Write the output of the NOR gate, `F = (Q + B)'`", s5: "Replace `Q` to get `F = (A.B' + B)'`" },
    explanation: "Move from input to output, one gate at a time. In each part, write the gate's output first, then replace the in-between letter with the earlier expression.",
  },
  "f5-1.3.5-q17": {
    prompt: "The mark `'` means bar. How is the expression `A.B'` read?",
    options: { a: "A bar times B", b: "A plus B bar", c: "A times B bar", d: "A times B, all under a bar" },
    explanation: "The dot is read as times (AND). The bar is only over B, so only B is read as 'B bar'.",
  },
  "f5-1.3.5-q18": {
    prompt: "Write the Boolean expression for `F` in the circuit below without simplifying it. Use `'` for bar, `.` for AND and brackets. (TAK DAN = NAND, TAK = NOT)",
    explanation: "A is inverted first to A'. The NAND gate takes A' and B, so the whole of A'.B gets a bar: `(A'.B)'`.",
  },
  "f5-1.3.6-q01": {
    prompt: "Referring to the example on page 50 of the textbook: convert the logic statement condition `(A = 0 DAN B = 0)` (DAN = AND) into a Boolean expression term (use the sign `'` for the bar and `.` for AND).",
    explanation: "The condition `A = 0` is represented by `A'` (through a NOT gate) and `B = 0` is represented by `B'`, then connected by an AND gate to become `A'.B'`.",
  },
  "f5-1.3.6-q02": {
    prompt: "Convert the logic statement condition `(A = 1 DAN B = 0)` (DAN = AND) into a Boolean expression term (use `'` for the bar).",
    explanation: "`A = 1` stays as `A`, while `B = 0` is inverted by one NOT gate to become `B'`, connected with an AND gate as `A.B'`.",
  },
  "f5-1.3.6-q03": {
    prompt: "Based on Step 2 on page 50 of the textbook, how many basic logic gates are needed to build only the term `A' · B'`?",
    explanation: "Step 2 in the textbook (p. 50) explains that three gates are involved: two NOT gates to produce `A'` and `B'`, and one AND gate to connect `(A' DAN B')` (A' AND B').",
  },
  "f5-1.3.6-q04": {
    prompt: "Referring to Table 1.3.7 of the textbook (p. 51) for the expression `F = A'B' + AB + AB'`, what is the value of output `F` when `A = 0` and `B = 1`?",
    explanation: "When `A = 0, B = 1`: `A'B' = 1·0 = 0`, `AB = 0·1 = 0`, and `AB' = 0·0 = 0`. So `F = 0 + 0 + 0 = 0`.",
  },
  "f5-1.3.6-q05": {
    prompt: "Referring to Activity 5(a) of the textbook (p. 51): `Nilai output F = 1, jika (A = 0 ATAU B = 0) ATAU (A = 1 DAN B = 0)` (the value of output F is one if the condition is met; ATAU = OR, DAN = AND). What is the value of output `F` when `A = 1` and `B = 1`?",
    explanation: "When `A = 1` and `B = 1`: the condition `(A = 0 ATAU B = 0)` is false (`0`), and the condition `(A = 1 DAN B = 0)` is also false (`0`). So `F = 0`.",
  },
  "f5-1.3.6-q06": {
    prompt: "Referring to Activity 5(b) of the textbook (p. 51): `Q = (A' · B') + (A · B)'`. State the value of `Q` when `A = 0` and `B = 0`.",
    explanation: "When `A = 0, B = 0`: `A' = 1` and `B' = 1`, making `A' · B' = 1 · 1 = 1`. `A · B = 0`, so `(A · B)' = 1`. So `Q = 1 + 1 = 1`.",
  },
  "f5-1.3.6-q07": {
    prompt: "Given the logic statement: `Output F = 1 jika (A = 0 DAN B = 1) ATAU (A = 1 DAN B = 0)` (jika = if, DAN = AND, ATAU = OR). Which Boolean expression represents this statement correctly?",
    explanation: "`(A = 0 DAN B = 1)` becomes `A'·B`, `(A = 1 DAN B = 0)` becomes `A·B'`, and the connecting word `ATAU` (OR) is represented by `+`.",
  },
  "f5-1.3.6-q08": {
    prompt: "In the example of building a circuit for `F = A'B' + AB + AB'` on page 50 of the textbook, which logic gate is used in **Step 5** to combine the three product branches (`A'B'`, `AB` and `AB'`)?",
    options: { a: "Three-input OR gate", b: "Three-input AND gate", c: "Three-input NOT gate", d: "One-input NAND gate" },
    explanation: "The three terms are connected with the `+` (OR) operator, so Step 5 uses one three-input OR gate to produce the output `F`.",
  },
  "f5-1.3.6-q09": {
    prompt: "Which logic statement matches the Boolean expression `F = (A + B') · A'`?",
    options: { a: "`F = 1` if `(A = 1 ATAU B = 0)` AND `(A = 0)`", b: "`F = 1` if `(A = 0 DAN B = 1)` OR `(A = 1)`", c: "`F = 1` if `(A = 1 ATAU B = 1)` AND `(A = 1)`", d: "`F = 1` if `(A = 0 ATAU B = 0)` OR `(A = 0)`" },
    explanation: "`(A + B')` means `(A = 1 ATAU B = 0)` (A = 1 OR B = 0), the dot `·` means `DAN` (AND), while `A'` means `(A = 0)`.",
  },
  "f5-1.3.6-q10": {
    prompt: "Arrange the steps for building a logic gate circuit and truth table from a logic statement using the method on page 50 of the textbook.",
    steps: { s1: "Identify and count the input variables involved (for example A and B)", s2: "Break the Boolean expression down into small terms and determine the NOT gates and AND gates for each term", s3: "Connect the outputs of all the terms using an OR gate to form a complete logic circuit diagram", s4: "Build a truth table by listing the input columns, a column for each intermediate gate and the final output column F" },
    explanation: "The textbook's systematic method starts with identifying the inputs, building a sub-circuit for each term, combining them at the final gate, and confirming the output through a truth table.",
  },
  "f5-1.3.6-q11": {
    prompt: "Arrange the steps for translating the statement `F = 1 jika (A = 0 DAN B = 0) ATAU (A = 1 DAN B = 1)` (jika = if, DAN = AND, ATAU = OR) into a logic gate circuit.",
    steps: { s1: "Translate the first condition (A = 0 AND B = 0) into A'.B' using two NOT gates and one AND gate", s2: "Translate the second condition (A = 1 AND B = 1) into A.B using one AND gate", s3: "Connect the outputs A'.B' and A.B into one OR gate to produce F", s4: "Test all four input rows (0,0), (0,1), (1,0), (1,1) in a truth table" },
    explanation: "Each `DAN` (AND) condition is built as an AND gate branch (with a NOT gate for inputs that are 0), then combined through an OR gate and tested in a truth table. The two branches do not depend on each other, so either the first or the second condition can be translated first.",
  },
  "f5-1.3.6-q12": {
    prompt: "Write the Boolean expression, without simplifying it, for: `F = 1` if `(A = 0 AND B = 1)` OR `(A = 1 AND B = 1)`. Use `'` for bar, `.` for AND and `+` for OR.",
    explanation: "A condition of 0 is written with a bar and a condition of 1 without one. So (A = 0 AND B = 1) is A'.B and (A = 1 AND B = 1) is A.B, joined by `+`.",
  },
  "f5-1.3.6-q13": {
    prompt: "Which gates are needed to build only the term `A.B'`?",
    options: { a: "One NOT gate and one AND gate", b: "Two NOT gates and one AND gate", c: "Only one AND gate", d: "One NOT gate and one OR gate" },
    explanation: "Count the bars first: only B has a bar, so one NOT gate. Then one AND gate joins A with B'.",
  },
  "f5-1.3.6-q14": {
    prompt: "The circuit for `F = A'.B + A.B` uses only NOT gates, AND gates with two inputs, and OR gates. The bar on `A` is made once. How many logic gates are used **in total**?",
    explanation: "A' needs one NOT gate, each term needs one AND gate (two), and one OR gate joins them: 1 + 2 + 1 = 4.",
  },
  "f5-1.3.6-q15": {
    prompt: "The circuit for `F = A'.B + A.B'` is ready. Which set of fields (columns) is complete for its truth table?",
    explanation: "Every input and every expression that comes out of a gate gets its own field. That way, the value of F can be worked out step by step.",
  },
  "f5-1.3.6-q16": {
    prompt: "Which logic statement does `F = A'.B' + A.B'` stand for?",
    options: { a: "`F = 1` if `(A = 0 AND B = 0)` OR `(A = 1 AND B = 0)`", b: "`F = 1` if `(A = 1 AND B = 1)` OR `(A = 0 AND B = 1)`", c: "`F = 1` if `(A = 0 OR B = 1)` AND `(A = 1 OR B = 1)`", d: "`F = 1` if `(A = 0 AND B = 0)` OR `(A = 0 AND B = 1)`" },
    explanation: "A letter with a bar means the input is 0. A'.B' is (A = 0 AND B = 0), A.B' is (A = 1 AND B = 0), and `+` is OR.",
  },
  "f5-1.3.6-q17": {
    prompt: "Complete the `F` column for the circuit `F = A'.B' + A'.B`. Write the four values of `F` for `(A,B)` = (0,0), (0,1), (1,0), (1,1), separated by commas.",
    explanation: "A'.B' = 1 only at (0,0) and A'.B = 1 only at (0,1). The OR gate joins them into 1,1,0,0. Notice that F is always the same as A'.",
  },
  "f5-1.3.6-q18": {
    prompt: "Arrange the steps to build the circuit and truth table for `F = A'.B + B`.",
    steps: { s1: "Count the input variables, `A` and `B`", s2: "Invert `A` with a NOT gate", s3: "Join `A'` and `B` with an AND gate", s4: "Join `A'.B` and `B` with an OR gate", s5: "Make a truth table to check `F`" },
    explanation: "Start with the inputs, build the term (bar first, then AND), join the terms with OR, and finally check with a truth table.",
  },
  "f5-1.3.7-q01": {
    prompt: "Referring to Example 6 of the textbook (p. 52, Alarm System): siren `F` will sound (`1`) if `(A = ON DAN B = ON)` OR `(A = OFF DAN B = OFF)` (DAN = AND), that is, `F = A·B + A'·B'`. Does the siren sound (`1`) or stay silent (`0`) when switch `A = 0 (OFF)` and `B = 0 (OFF)`?",
    explanation: "When both `A = 0` and `B = 0`, the term `A'·B' = 1 · 1 = 1`, so `F = 0 + 1 = 1` (the siren sounds).",
  },
  "f5-1.3.7-q02": {
    prompt: "Still on the Example 6 Alarm System (`F = A·B + A'·B'`), state the output `F` (`0` or `1`) when sensor `A = 1 (ON)` but sensor `B = 0 (OFF)`.",
    explanation: "When `A = 1, B = 0`: `A·B = 0` and `A'·B' = 0 · 1 = 0`, so `F = 0` (the siren does not sound).",
  },
  "f5-1.3.7-q03": {
    prompt: "Referring to Example 6 (p. 52), the textbook states that the branch `A' · B'` is **equivalent** to one single combination gate according to De Morgan's law `(A + B)' = A' · B'`. Name this single combination gate.",
    accept: ["NOR", "NOR gate"],
    explanation: "According to the note in Step 4 of Example 6 (p. 52), `(A + B)' = A' · B'`, so the two NOT gates and one AND gate for `A'·B'` can be replaced directly with one `TAK ATAU` (NOR) gate!",
  },
  "f5-1.3.7-q04": {
    prompt: "Referring to Activity 6 of the textbook (p. 52, Traffic Light System with 3 inputs `A`, `B`, `C`): what is the total number of rows in the truth table for testing all the input combinations of the traffic light?",
    explanation: "The traffic light system uses 3 inputs (`A`, `B` and `C`), so its truth table has `2³ = 8` rows.",
  },
  "f5-1.3.7-q05": {
    prompt: "In the Activity 6 Traffic Light System (p. 52), the output `F = 1` only when exactly one input is `ON (1)` and the other two are `OFF (0)` (`F = A·B'·C' + A'·B·C' + A'·B'·C`). What is the value of `F` if `A = 1`, `B = 1` and `C = 0`?",
    explanation: "For `A = 1, B = 1, C = 0`, all three terms `1·0·1`, `0·1·1` and `0·0·0` are `0`, so `F = 0` (this prevents two lights from being on at the same time!).",
  },
  "f5-1.3.7-q06": {
    prompt: "An automatic plant watering machine turns on (`F = 1`) when the soil is dry (`K = 1`) **AND** it is not hot midday (`P = 0`), that is, `F = K · P'`. What is the value of `F` when the soil is dry (`K = 1`) and it is hot midday (`P = 1`)?",
    explanation: "When `K = 1` and `P = 1`, the value of `P' = 0`. So `F = 1 · 0 = 0` (the sprinkler is not activated at hot midday).",
  },
  "f5-1.3.7-q07": {
    prompt: "Referring to Enrichment Exercise 1 Question 7 (p. 57): given the 3-input expression `Q = A·B·C + (A·B·C)'`. What is the value of `Q` for any combination of inputs `A, B, C` (for example `A = 1, B = 0, C = 1`)?",
    explanation: "In Boolean algebra, any term `X` that is ORed with its complement `X'` (`X + X'`) always gives the value `1`!",
  },
  "f5-1.3.7-q08": {
    prompt: "Referring to Activity 6 of the textbook (p. 52): The traffic light outputs `F = 1` if `(A = ON, B = OFF, C = OFF)` OR `(A = OFF, B = ON, C = OFF)` OR `(A = OFF, B = OFF, C = ON)`. Which Boolean expression is correct?",
    explanation: "Each `ON` state is represented by the original variable and each `OFF` state is represented by the bar sign `'`; the three states are connected by the `+` (OR) operator.",
  },
  "f5-1.3.7-q09": {
    prompt: "Look at the Example 6 Alarm System (`F = A·B + A'·B'`), which gives the output `1, 0, 0, 1` for `(0,0), (0,1), (1,0), (1,1)`. If an engineer wants to replace the whole circuit with **one single combination gate** to save chip size, which gate should be chosen?",
    options: { a: "XNOR gate (Exclusive NOR)", b: "XOR gate (Exclusive OR)", c: "NAND gate", d: "NOR gate" },
    explanation: "The Did You Know section (p. 52) explains that Boolean equations make it easier to modify the size of a circuit by replacing gates; the output `1, 0, 0, 1` is fully equivalent to one `XTAKATAU` (XNOR) gate.",
  },
  "f5-1.3.7-q10": {
    prompt: "A bank safe can only be opened (`F = 1`) when the Manager presses the approval switch (`M = 1`) **AND** at least one of two cashiers (`J1 = 1` **OR** `J2 = 1`) confirms the key. Which Boolean expression is correct?",
    explanation: "At least one cashier is represented by `(J1 + J2)`, which is then ANDed with the Manager's compulsory approval `M`, producing `F = M · (J1 + J2)`.",
  },
  "f5-1.3.7-q11": {
    prompt: "Referring to Enrichment Exercise 1 Question 9 (p. 57): `Q = A·B·C + A·(B' + C')`. What is the value of `Q` when `A = 1`, `B = 1` and `C = 0`?",
    options: { d: "Circuit error" },
    explanation: "Substitute `A = 1, B = 1, C = 0`: `A·B·C = 1·1·0 = 0`, while `A·(B' + C') = 1·(0 + 1) = 1·1 = 1`. So `Q = 0 + 1 = 1`.",
  },
  "f5-1.3.7-q12": {
    prompt: "Why do computer engineers write the Boolean expression first when designing an integrated circuit for a control system?",
    options: { a: "So that the circuit can be simplified or replaced with equivalent gates without changing the output.", b: "Because a silicon chip can only work after the truth table paper is inserted into the plastic casing.", c: "So that all the logic gates can be removed and replaced with resistors only.", d: "To change the computer's binary system to a decimal system." },
    explanation: "The Did You Know section (p. 52) stresses that Boolean expressions allow basic circuits (AND, NOT, OR) to be simplified or replaced with combination gates (NAND / NOR) that are more compact but produce the same output.",
  },
  "f5-1.3.7-q13": {
    prompt: "A warning light comes on (`F = 1`) when the engine is running (`E = 1`) AND the door is not closed (`T = 0`), so `F = E.T'`. Which circuit diagram is correct?",
    options: { a: "`E` through a NOT gate, then with `T` into an AND gate", b: "`E` and `T` into an AND gate, then the result through a NOT gate", c: "`T` through a NOT gate, then with `E` into an AND gate", d: "`T` through a NOT gate, then with `E` into an OR gate" },
    explanation: "The bar is only on T, so the NOT gate goes on line T only, before the AND gate. If the NOT gate came after AND, the circuit would stand for (E.T)'.",
  },
  "f5-1.3.7-q14": {
    prompt: "The circuit diagram below has two inputs. Which problem does this circuit solve? (TAK = NOT, ATAU = OR)",
    options: { a: "A bell rings only if both doors are open (1)", b: "A bell rings if at least one of two doors is shut (0)", c: "A bell rings if at least one of two doors is open (1)", d: "A bell rings only if both doors are shut (0)" },
    explanation: "The circuit is F = A' + B'. The NOT gates detect an input of 0, and the OR gate gives 1 if any one of the conditions is met.",
  },
  "f5-1.3.7-q15": {
    prompt: "The lab fan runs (`F = 1`) if gas is detected (`G = 1`), OR if both of these are true: the room is hot (`H = 1`) AND the window is shut (`K = 0`). Write the Boolean expression for `F`. Use `'` for bar, `.` for AND and `+` for OR.",
    explanation: "A shut window is K = 0, so it is written K'. Hot room AND shut window is H.K', which is then joined with G by OR: `G + H.K'`.",
  },
  "f5-1.3.7-q16": {
    prompt: "A stair light is controlled by two switches. The light is on only when the two switches are in **different** positions. Which single gate fits?",
    options: { a: "XOR gate", b: "OR gate", c: "XNOR gate", d: "NAND gate" },
    explanation: "XOR gives 0 when both inputs are the same and 1 when they differ. OR and NAND each still give 1 in one case where the inputs are the same.",
  },
  "f5-1.3.7-q17": {
    prompt: "A water pump is controlled by `F = M.(S + H')`. The main switch is on (`M = 1`), the manual switch is off (`S = 0`) and there is no rain (`H = 0`). What is the value of `F`?",
    explanation: "H' = 1 because H = 0. S + H' = 0 + 1 = 1, then M.1 = 1. The pump runs.",
  },
  "f5-1.3.7-q18": {
    prompt: "A gate opens if card `A` OR card `B` is scanned AND alarm `C` is not active, so `F = (A + B).C'`. How many of the 8 input combinations open the gate?",
    explanation: "C must be 0, so 4 combinations of A and B are left. A + B = 1 for three of them: (0,1), (1,0) and (1,1).",
  },
  "f5-1.3.7-q19": {
    prompt: "A pupil has written the logic statement and changed it into `F = A.B + A'.B'` for an alarm system. What is the **next** step?",
    options: { a: "Rewrite the problem in machine language", b: "Fix the siren straight onto input A and input B", c: "Draw the logic gate circuit for the expression", d: "Make a truth table for a different scenario" },
    explanation: "The order is logic statement, Boolean expression, circuit diagram, and finally a truth table to test the output.",
  },
  "f5-1.3.7-q20": {
    prompt: "The term `A'.B'` is built with two NOT gates and one AND gate. How can this circuit be made smaller without changing its output?",
    options: { a: "Replace all three gates with one NAND gate", b: "Replace all three gates with one NOR gate", c: "Remove both NOT gates and keep the AND gate", d: "Change the AND gate to an OR gate and keep the NOT gates" },
    explanation: "A'.B' is 1 only when A = 0 and B = 0. The NOR gate, (A + B)', has the same truth table, so one gate is enough.",
  },
  "f5-2.1-b01": {
    prompt: "Classify each of the following SQL commands as Data Definition Language (DDL), Data Manipulation Language (DML) or Data Control Language (DCL).",
    buckets: { ddl: "DDL (Structure Definition)", dml: "DML (Record Manipulation)", dcl: "DCL (Access Control)" },
    cards: { c1: "`CREATE TABLE`, `ALTER TABLE`, and `DROP TABLE`", c2: "`INSERT INTO`, `UPDATE`, and `DELETE FROM`", c4: "`GRANT` and `REVOKE`" },
    explanation: "DDL defines the table structure (`CREATE, ALTER, DROP`), DML manipulates and accesses data (`SELECT, INSERT, UPDATE, DELETE`), while DCL controls access rights (`GRANT, REVOKE`).",
  },
  "f5-2.1-b02": {
    prompt: "Match each database design concept in the Chapter 2 Recap (p. 119) with its definition.",
    pairs: { p1: { left: "Weak entity", right: "An entity whose existence depends on a strong entity (rectangle with a double line)" }, p2: { left: "Multivalued attribute", right: "An attribute that stores more than one value for one entity, such as Kemahiran" }, p3: { left: "Partial dependency", right: "A non-key attribute depends on only part of the combined primary key (removed at 2NF)" }, p4: { left: "Transitive dependency", right: "A functional dependency between two non-key attributes (removed at 3NF)" } },
    explanation: "All four concepts cover the basics of ERD modelling and normalisation up to `3NF`.",
  },
  "f5-2.1-b03": {
    prompt: "Referring to Activity 6 Question 7 (p. 112, table `PRODUK`): three `'MEJA KOMPUTER'` records are priced at `375` (`P02`), `500` (`P04`), and `120` (`P10`) respectively. What value is returned by `SELECT AVG(Harga) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';`? Give the answer to 2 decimal places.",
    explanation: "`(375 + 500 + 120) / 3 = 995 / 3 = 331.67`.",
  },
  "f5-2.1-b04": {
    prompt: "Complete the SQL statement to remove only the `Pekerjaan` field from the structure of the `TETAMU` table (Activity 3 Question 3, p. 88) without deleting the table.",
    explanation: "The format on page 86 for removing one field from a table structure is `ALTER TABLE nama_jadual DROP nama_medan;`.",
  },
  "f5-2.1-b05": {
    prompt: "A student wants to update the address of customer number `'1100'` only, but the statement accidentally changes the address of **all the customers** in the table! Click the line that contains the error/missing clause.",
    lines: { "0": "-- Purpose: Update the customer address for NoPelanggan = '1100' only" },
    explanation: "The statement on line 3 is ended straight away with `;` without the clause `WHERE NoPelanggan = '1100'`, causing all the records in the `PELANGGAN` table to have their address changed.",
  },
  "f5-2.1-b06": {
    prompt: "Click the line in the SQL query below that triggers a syntax error because it uses the wrong filter clause on an aggregate function.",
    explanation: "On line 4, filtering on an aggregate function group after `GROUP BY` must use the clause `HAVING COUNT(*) >= 5` and not `WHERE`.",
  },
  "f5-2.1-b07": {
    prompt: "Arrange the complete SQL statement that displays the total sales for each `KodKawasan` that exceeds `RM500`, sorted in descending order by total sales.",
    explanation: "The full order of the `SELECT` clauses is `SELECT` → `FROM` → (`WHERE`) → `GROUP BY` → `HAVING` → `ORDER BY`.",
  },
  "f5-2.1-b08": {
    prompt: "Select **all** the characteristics that a relational table must fulfil to satisfy the conditions of the Relational Data Model / `1NF` (pp. 69–70).",
    options: { a: "Each data cell in the relation has only one atomic value (no repeating groups).", b: "Each attribute (field) in the same table has a different name.", c: "The order of the record rows from top to bottom must be sorted alphabetically before the table is valid.", d: "Each record is unique and is identified by the primary key." },
    explanation: "Page 69 lists the characteristics of a relation: single (atomic) values, different attribute names, different records, while the order of attributes and the order of records are **not** important.",
  },
  "f5-2.1-b09": {
    prompt: "Referring to Reinforcement Exercise 2.1 Question 3 (p. 117): given the schemas `PELAJAR(NoPelajar <KP>, NamaPelajar, Alamat, NoTelefon)` and `BILIK(NoBilik <KP>, Lokasi, NoPelajar <KA>)`. What is the role of `NoPelajar` in the two tables?",
    options: { a: "Primary key in the `PELAJAR` table and foreign key in the `BILIK` table.", b: "Foreign key in the `PELAJAR` table and primary key in the `BILIK` table.", c: "A derived attribute in both tables.", d: "Primary key for both tables with no foreign key." },
    explanation: "`NoPelajar` uniquely identifies each student in `PELAJAR` (primary key) and appears in `BILIK` (dashed underline) as the foreign key that links the two tables.",
  },
  "f5-2.1-b10": {
    prompt: "In the open source software **XAMPP** (p. 78), what do the five letters `X-A-M-P-P` stand for?",
    options: { a: "Cross-OS (`X`), `Apache`, `MySQL`, `PHP` and `Perl`", b: "`XML`, `Apache`, `MySQL`, `Python` and `Pascal`", c: "`XHTML`, `Android`, `MongoDB`, `PHP` and `Python`", d: "Cross-OS (`X`), `Access`, `MariaDB`, `PHP` and `Python`" },
    explanation: "The Did You Know box (p. 78) explains that `XAMPP` is short for `X` (four OSs: Windows, Linux, Mac OS, Solaris), `Apache`, `MySQL`, `PHP` and `Perl`.",
  },
  "f5-2.1-b11": {
    prompt: "Which SQL statement is correct for adding a new field `NoTelefon` of type `VARCHAR(12)` to the existing `PELANGGAN` table (Reinforcement Exercise 2.1 Question 5(c), p. 118)?",
    explanation: "Adding a new field to the structure of an existing table uses the DDL statement `ALTER TABLE PELANGGAN ADD NoTelefon VARCHAR(12);`.",
  },
  "f5-2.1-b12": {
    prompt: "Match each table change with the keyword used together with `ALTER TABLE`.",
    pairs: { p1: { left: "Add the field `Emel`" }, p2: { left: "Increase the size of the field `Alamat` from 15 to 30" }, p3: { left: "Rename the field `Tel` to `NoTelefon`" }, p4: { left: "Remove the field `Faks`" } },
    explanation: "ADD adds a field, MODIFY changes the data type or size, CHANGE renames a field and DROP removes a field.",
  },
  "f5-2.1-b13": {
    prompt: "Sort each SQL statement by its effect.",
    buckets: { struktur: "Changes the table structure", data: "Changes the data in the table", papar: "Only displays data" },
    explanation: "ALTER and DROP are DDL and change the structure. UPDATE and DELETE change the data, while SELECT only reads data without changing it.",
  },
  "f5-2.1-b14": {
    prompt: "Put the work of building the robotics club database in order, from the ERD until the first data is entered.",
    steps: { s1: "List the entities and attributes", s2: "Identify the primary key of each entity", s3: "Draw the ERD with its cardinality", s4: "Map the ERD to a relational schema", s5: "Create the tables with CREATE TABLE", s6: "Enter the records with INSERT INTO" },
    explanation: "An ERD needs the entities, attributes and primary keys first. The schema is mapped from the ERD, then the tables are created and only then are records entered.",
  },
  "f5-2.1-b15": {
    prompt: "What value does the query below display?",
    explanation: "WHERE picks only the Alat Tulis (stationery) records: S1, S3 and S4. SUM adds 40 + 25 + 35 = 100.",
  },
  "f5-2.1-b16": {
    prompt: "The manager wants the most expensive product at the top of the list, but the cheapest product appears first. Tap the line that needs to be corrected.",
    explanation: "ORDER BY sorts in ascending order by default. The line should be ORDER BY Harga DESC; so that the prices go from high to low.",
  },
  "f5-2.1-b17": {
    prompt: "Every member must have a unique `NoAhli`, but two members can still be saved with the same `NoAhli`. Tap the line that causes this problem.",
    explanation: "NOT NULL only blocks empty values. NoAhli must be defined as PRIMARY KEY because the main key must be unique and cannot be null.",
  },
  "f5-2.1-b18": {
    prompt: "In the ERD of a tuition centre, every `GURU` (teacher) must teach at least one `KELAS` (class) and can teach many `KELAS`. Select ALL the correct statements.",
    options: { a: "The minimum cardinality on the KELAS side is one", b: "The relationship mengajar (teaches) is drawn as an oval", c: "The maximum cardinality on the KELAS side is many", d: "The type of cardinality on the KELAS side is Optional Many", e: "GURU and KELAS are drawn as rectangles" },
    explanation: "A minimum of one and a maximum of many is Mandatory Many, not optional. Entities are drawn as rectangles and relationships as diamonds.",
  },
  "f5-2.1-b19": {
    prompt: "One `MURID` (student) can join many `KELAB` (clubs), and one `KELAB` has many `MURID`. How is this relationship mapped to a schema?",
    options: { a: "Put `NoKelab` as a foreign key in the `MURID` table only", b: "Put `NoMurid` as a foreign key in the `KELAB` table only", c: "Combine `MURID` and `KELAB` into one big table", d: "Form a new table that contains `NoMurid` and `NoKelab`" },
    explanation: "In a many-to-many relationship, a new table must be formed. The primary keys of both entities become foreign keys in that new table.",
  },
  "f5-2.1.1-q01": {
    prompt: "Match each type of attribute in Table 2.1.2 of the textbook (p. 62) with its description and example.",
    pairs: { p1: { left: "Key attribute", right: "A unique, underlined attribute that distinguishes each record, such as NoKadPengenalan (identity card number)" }, p2: { left: "Multivalued attribute", right: "Has more than one value (double-lined oval), such as a teacher's Skills" }, p3: { left: "Derived attribute", right: "Results from a calculation on other attributes (dashed oval), such as GajiTahunan (annual salary) = salary × 12" }, p4: { left: "Composite attribute", right: "Can be broken down into several smaller parts, such as Address (Street, City, Postcode)" } },
    explanation: "Dr. Peter Chen's ERD notation distinguishes key attributes (underlined), multivalued attributes (double-lined oval), derived attributes (dashed oval) and composite attributes (branched).",
  },
  "f5-2.1.1-q02": {
    prompt: "Match the ERD structure components on pages 60–63 of the textbook with their symbol notation.",
    pairs: { p1: { left: "Strong entity (example: MURID, GURU)", right: "A single-lined rectangle; can exist without depending on another entity" }, p2: { left: "Weak entity (example: TANGGUNGAN)", right: "A double-lined rectangle; its existence depends on a strong entity" }, p3: { left: "Regular relationship (example: teaches)", right: "A single-lined diamond shape labelled with a verb" }, p4: { left: "Weak relationship (example: has)", right: "A double-lined diamond shape that joins a strong entity with a weak entity" } },
    explanation: "A weak entity such as `TANGGUNGAN` (dependants) depends on `KAKITANGAN` (staff) and is represented by a double-lined rectangle together with a double-lined diamond relationship.",
  },
  "f5-2.1.1-q03": {
    prompt: "Match the four types of cardinality relationship in Table 2.1.3 (p. 64) with their data quantity definitions.",
    pairs: { p1: { left: "Mandatory One", right: "The minimum cardinality value is one and the maximum is one" }, p2: { left: "Mandatory Many", right: "The minimum cardinality value is one and the maximum is many" }, p3: { left: "Optional One", right: "The minimum cardinality value is zero and the maximum is one" }, p4: { left: "Optional Many", right: "The minimum cardinality value is zero and the maximum is many" } },
    explanation: "Mandatory has a minimum cardinality of 1 (must take part), while optional has a minimum cardinality of 0 (may not take part).",
  },
  "f5-2.1.1-q04": {
    prompt: "Referring to the School Sports Store case study on pages 65–66 of the textbook, match each entity with its primary key.",
    pairs: { p1: { left: "BARANG (item)" }, p2: { left: "MURID (student)" }, p3: { left: "PINJAMAN (loan)" }, p4: { left: "PEMBEKAL (supplier)" } },
    explanation: "Each entity in the sports store database has one unique primary key, which is underlined in the ERD in Figure 2.1.7.",
  },
  "f5-2.1.1-q05": {
    prompt: "Match the four steps for sketching an ERD (p. 66) with the function of each step.",
    pairs: { p1: { left: "Step 1", right: "List all the entities together with their attributes" }, p2: { left: "Step 2", right: "Identify the unique primary key for each entity" }, p3: { left: "Step 3", right: "Identify the relationship verb between pairs of entities" }, p4: { left: "Step 4", right: "Sketch the complete ERD symbols together with the cardinality symbols" } },
    explanation: "A systematic ERD sketch starts with a list of entities/attributes, then deciding the primary keys, deciding the relationship verbs, and sketching the cardinality.",
  },
  "f5-2.1.1-q06": {
    prompt: "In an employee information system, the attribute `Umur` (age) is not stored permanently but is calculated automatically from `TarikhSemasa - TarikhLahir` (current date minus date of birth). What type of attribute is `Umur` in an ERD?",
    options: { a: "Derived attribute (represented by a dashed oval)", b: "Key attribute (represented by underlined text)", c: "Composite attribute (broken down into sub-attributes such as Day, Month and Year)", d: "Multivalued attribute (represented by a double-lined oval)" },
    explanation: "Just like `GajiTahunan` (annual salary) in Table 2.1.2, an attribute whose value results from a calculation on other attributes is a derived attribute.",
  },
  "f5-2.1.1-q07": {
    prompt: "Look at the sports store situation on page 66: *\"A student can make one loan or not make any loan.\"*\nWhat is the cardinality on the side of the entity `PINJAMAN` (loan) in relation to `MURID` (student)?",
    options: { a: "Optional One (minimum zero, maximum one)", b: "Mandatory One (minimum one, maximum one)", c: "Mandatory Many (minimum one, maximum many)", d: "Optional Many (minimum zero, maximum many)" },
    explanation: "The phrase 'not make any loan' shows a minimum of `0` (optional), while 'one loan' shows a maximum of `1`, which is Optional One.",
  },
  "f5-2.1.1-q08": {
    prompt: "Which computer science figure founded the *Entity Relationship Diagram (ERD)* model in the 1970s?",
    explanation: "The Did You Know section (p. 62) states that Dr. Peter Chen was the founder of the ERD in the 1970s.",
  },
  "f5-2.1.1-q09": {
    prompt: "Which of the tips for drawing an ERD on page 64 of the textbook is **correct**?",
    options: { a: "Each entity is drawn only once and overlapping relationships are removed", b: "The same entity needs to be drawn repeatedly for each attribute it has", c: "The diamond relationship symbol should be labelled with an integer and not a verb", d: "The primary key does not need to be underlined in an ERD" },
    explanation: "In a neat ERD, each entity is drawn only once, its primary key is underlined, relationships are labelled with verbs and overlapping relationships are removed.",
  },
  "f5-2.1.1-q10": {
    prompt: "Referring to Reinforcement Exercise 2.1 Question 2(b) (p. 117): *\"In a hospital, a patient can be treated by several doctors and a doctor can treat more than one patient.\"*\nWhat is the type of maximum cardinality relationship between `DOKTOR` (doctor) and `PESAKIT` (patient)?",
    options: { a: "Many-to-many (M:N)", b: "One-to-one (1:1)", c: "One-to-many (1:M): one doctor, many patients", d: "One-to-many (1:M): one patient, many doctors" },
    explanation: "One patient can be treated by many doctors and one doctor can treat many patients. When both entities can be related to more than one record of the partner entity, the maximum cardinality is many-to-many (`M:N`), not `1:1` or `1:M` from either side.",
  },
  "f5-2.1.1-q11": {
    prompt: "A school stores related data about students, books and loans. Teachers, librarians and students share the data. What is this collection of data called?",
    options: { a: "Entity relationship diagram", b: "Primary key", c: "Database", d: "Composite attribute" },
    explanation: "A set of related data shared by different kinds of users is a database. An ERD is the diagram used to model that data.",
  },
  "f5-2.1.1-q12": {
    prompt: "Why is an Entity Relationship Diagram (ERD) drawn before a clinic's database is built?",
    options: { a: "To model the data the clinic needs", b: "To put the first patient record into the table", c: "To work out how much storage is left on the server", d: "To sort the patient names alphabetically" },
    explanation: "An ERD is the base model of a database. It models the data an organisation needs before tables are built and records are entered.",
  },
  "f5-2.1.1-q13": {
    prompt: "Which group lists all three basic components of an ERD?",
    options: { a: "Entity, table and record", b: "Attribute, foreign key and schema", c: "Relationship, record and data type", d: "Entity, attribute and relationship" },
    explanation: "An ERD is made of three basic components: entities, attributes and relationships. Tables, records and data types only appear once the database is built.",
  },
  "f5-2.1.1-q14": {
    prompt: "Match each ERD term with its meaning.",
    pairs: { p1: { left: "Entity", right: "A unique object or concept such as a person, place, thing or event" }, p2: { left: "Attribute", right: "A characteristic that describes an object, also called a field" }, p3: { left: "Relationship", right: "A link that shows how two objects share information" }, p4: { left: "Primary key", right: "A unique value that tells one record apart from the others" } },
    explanation: "For example, a student is an entity, the name is an attribute of the student, and \"registers\" is the relationship between a student and a club.",
  },
  "f5-2.1.1-q15": {
    prompt: "In a library ERD, a student borrows books. Match each element with the way it is drawn.",
    pairs: { p1: { left: "Entity `BUKU`", right: "Rectangle" }, p2: { left: "Attribute `Tajuk`", right: "Oval" }, p3: { left: "Relationship `meminjam`", right: "Diamond" }, p4: { left: "Primary key `NoBuku`", right: "Oval with the name underlined" } },
    explanation: "Entities are rectangles, attributes are ovals and relationships are diamonds. A primary key is also an attribute, but its name is underlined.",
  },
  "f5-2.1.1-q16": {
    prompt: "An ERD has six types of attribute. Which of these is NOT one of the six types?",
    options: { a: "Simple attribute", b: "Foreign attribute", c: "Derived attribute", d: "Composite attribute" },
    explanation: "The six types are simple, single-valued, multivalued, derived, key and composite attributes. The word \"foreign\" is used for a foreign key, not a type of attribute.",
  },
  "f5-2.1.1-q17": {
    prompt: "Match each type of attribute with the correct description.",
    pairs: { p1: { left: "Simple attribute", right: "Cannot be divided into smaller parts" }, p2: { left: "Single-valued attribute", right: "Holds one value only, for example an identity card number" }, p3: { left: "Multivalued attribute", right: "Holds several values at once, for example the skills of a teacher" }, p4: { left: "Composite attribute", right: "Can be split, for example an address into street, town and postcode" } },
    explanation: "Simple and composite are about whether the attribute can be split. Single-valued and multivalued are about how many values it holds.",
  },
  "f5-2.1.1-q18": {
    prompt: "For the entity `MURID`, a learner draws two separate primary keys, `NoMurid` and `NoKadPengenalan`. Why must this drawing be corrected?",
    options: { a: "An entity cannot have a unique attribute", b: "Each entity has only one primary key", c: "A primary key must be drawn as a double-lined oval", d: "Only a weak entity needs a primary key" },
    explanation: "Both attributes are unique, but each entity has only one primary key. The learner has to choose one of them.",
  },
  "f5-2.1.1-q19": {
    prompt: "A teacher asks: \"How much `KELAB` data is linked to the `MURID` data?\" Which ERD term describes this quantity?",
    options: { a: "Normalisation", b: "Transitive dependency", c: "Integrity", d: "Cardinality" },
    explanation: "Cardinality shows the relationship in terms of the quantity of data between one entity and another, that is, its minimum and maximum.",
  },
  "f5-2.1.1-q20": {
    prompt: "At the end of an ERD line that touches an entity, there are two small symbols. Match each type of cardinality with its pair of symbols.",
    pairs: { p1: { left: "Mandatory One", right: "Bar and bar" }, p2: { left: "Mandatory Many", right: "Bar and three-pronged line" }, p3: { left: "Optional One", right: "Circle and bar" }, p4: { left: "Optional Many", right: "Circle and three-pronged line" } },
    explanation: "The inner symbol shows the minimum: a bar means one and a circle means zero. The symbol next to the entity shows the maximum: a bar means one and a three-pronged line means many.",
  },
  "f5-2.1.1-q21": {
    prompt: "A new `PELANGGAN` (customer) may not have made any `TEMPAHAN` (booking) yet, but an old customer can make many bookings. What is the cardinality on the `TEMPAHAN` side?",
    options: { a: "Optional Many", b: "Optional One", c: "Mandatory Many", d: "Mandatory One" },
    explanation: "The minimum is zero because a customer can have no booking, so it is optional. The maximum is many, so the answer is Optional Many.",
  },
  "f5-2.1.1-q22": {
    prompt: "The school cooperative still records its sales in a book and wants to develop a database system. What must be done first?",
    options: { a: "Enter all the old sales records", b: "Choose colours for the sales report display", c: "Identify the problems of the existing system", d: "Back up the new database" },
    explanation: "The problems, processes and data flow of the existing system must be understood first. Only then is the solution shown as an ERD.",
  },
  "f5-2.1.2-q01": {
    prompt: "Arrange the steps for mapping an Entity Relationship Diagram (ERD) to a relational schema (textbook pp. 69 and 70).",
    steps: { s1: "Convert each entity in the ERD into a relation (table) name", s2: "Convert each attribute of the entity into a field name in the table", s3: "Underline the unique attribute chosen as the primary key for each relation", s4: "Determine the foreign keys (dashed underline) based on the 1:1, 1:M or M:N relationship type" },
    explanation: "Mapping an ERD to a relational schema converts entities into table names and attributes into fields, marks the primary keys, and places the foreign keys according to cardinality.",
  },
  "f5-2.1.2-q02": {
    prompt: "Arrange the normalisation process for the Inventory Management Table (pp. 74–76) from the unnormalised form (`0NF`) to `3NF`.",
    steps: { s1: "Identify the original table that still has repeating groups of data (for example Football and Netball in one cell)", s2: "Separate each item so that values are atomic (one value per cell) and form the combined primary key NoBarang + IDMurid", s3: "Remove partial dependencies by splitting the table into BARANG, MURID and PINJAMAN", s4: "Remove the transitive dependency (Alamat depends on NamaPembekal) by creating the table PEMBEKAL" },
    explanation: "Normalisation moves in stages: a `0NF` table that has repeating groups is turned into `1NF` (atomic values and a combined primary key), then `2NF` removes partial dependencies, and `3NF` removes transitive dependencies.",
  },
  "f5-2.1.2-q03": {
    prompt: "Arrange the steps for forming Second Normal Form (`2NF`) based on page 75 of the textbook.",
    steps: { s1: "Make sure the table is already in First Normal Form (1NF)", s2: "Examine tables that have a combined primary key (candidate keys such as NoBarang and IDMurid)", s3: "Check whether each non-key attribute depends fully on both keys or on only one of the keys", s4: "Move attributes that have a partial dependency into a new table together with the key that determines them" },
    explanation: "`2NF` focuses on removing partial dependencies in `1NF` tables that have a composite/combined primary key.",
  },
  "f5-2.1.2-q04": {
    prompt: "Arrange how to map the many-to-many (`M:N`) relationship between `PEMBEKAL` (supplier) and `BAHAN_MENTAH` (raw material) (Example 1(3), p. 72) to a relational schema.",
    steps: { s1: "Form the first table PEMBEKAL(NoPembekal, Nama, Alamat) with NoPembekal as the primary key", s2: "Form the second table BAHAN_MENTAH(NoBahan, JumlahUnit, Kos) with NoBahan as the primary key", s3: "Create a new linking table named PEMBEKAL_BAHAN_MENTAH", s4: "Put NoPembekal and NoBahan in as foreign keys that also act as the composite key in the linking table" },
    explanation: "The tables `PEMBEKAL` and `BAHAN_MENTAH` are formed first (in any order) so that their primary keys are known. In an `M:N` relationship, a new linking table must then be formed that holds the primary keys of both original entities as foreign keys.",
  },
  "f5-2.1.2-q05": {
    prompt: "Referring to Enrichment Exercise 2 Question 9 (Kolej Gemilang Examination Results, p. 121), arrange the steps for normalising the course results slip to `3NF`.",
    steps: { s1: "List all the attributes from the slip (KodKursus, NamaKursus, NamaPensyarah, NoBilik, NoPelajar, NamaPelajar, Gred) as one table with atomic values", s2: "Set the composite primary key (KodKursus, NoPelajar) to identify each row of student grades", s3: "Separate PELAJAR(NoPelajar, NamaPelajar) and KURSUS(KodKursus, NamaKursus, NamaPensyarah, NoBilik) from KEPUTUSAN(KodKursus, NoPelajar, Gred)", s4: "Separate PENSYARAH(NamaPensyarah, NoBilik) if NoBilik depends on NamaPensyarah and not on KodKursus" },
    explanation: "The slip's attributes are listed as one atomic table with a composite primary key (`1NF`). The slip is then split into `PELAJAR`, `KURSUS` and `KEPUTUSAN` to remove partial dependencies (`2NF`), followed by separating the transitive dependency `NamaPensyarah → NoBilik` (`3NF`).",
  },
  "f5-2.1.2-q06": {
    prompt: "In a **one-to-many (`1:M`)** relationship between `PELANGGAN` (customer) (`1`), who makes many `PESANAN` (orders) (`M`) (Example 1(2), p. 72), how is the foreign key determined?",
    options: { a: "The primary key `NoPelanggan` (the One side) becomes the foreign key in the table `PESANAN` (the Many side).", b: "The primary key `NoPesanan` from the Many side (`PESANAN`) becomes the foreign key in the table `PELANGGAN`.", c: "A third table `PELANGGAN_PESANAN` must be created for every 1:M relationship.", d: "Neither table needs any foreign key." },
    explanation: "The golden rule of a `1:M` relationship (p. 72): the primary key on the One side becomes the foreign key in the table on the Many side.",
  },
  "f5-2.1.2-q07": {
    prompt: "In a **one-to-one (`1:1`)** relationship between `PENGETUA` (principal) (the mandatory side) and `SEKOLAH` (school) (Example 1(1), p. 71), which key is made the foreign key?",
    options: { a: "`NoID` (the primary key of `PENGETUA`, the mandatory side) becomes the foreign key in `SEKOLAH`.", b: "The foreign key is chosen at random from non-key attributes such as `Alamat`.", c: "Both `PENGETUA` and `SEKOLAH` must be combined into `0NF`.", d: "The primary key of `SEKOLAH` (the optional side) becomes the foreign key in the table `PENGETUA`." },
    explanation: "Table 2.1.4 of the textbook states that for a `1:1` relationship, the foreign key is chosen from the primary key of the entity on the mandatory side.",
  },
  "f5-2.1.2-q08": {
    prompt: "What is meant by the **transitive dependency** that must be removed to reach Third Normal Form (`3NF`)?",
    options: { a: "A non-key attribute depends on another non-key attribute in the same table.", b: "Two different values are stored in one cell of the same field.", c: "All non-key attributes depend fully on a single primary key.", d: "A non-key attribute depends on only part of a combined primary key." },
    explanation: "On page 76, `Alamat` (address) depends on `NamaPembekal` (supplier name) although both are non-key attributes in the table `BARANG`: that is a transitive dependency. Two values in one cell is a `1NF` problem, dependency on part of a combined key is a partial dependency (`2NF`), and full dependency on the primary key is the desired state.",
  },
  "f5-2.1.2-q09": {
    prompt: "What is the term for the data error or conflict that occurs when a user updates a table that still contains repeated data?",
    options: { a: "Anomaly", b: "Cardinality", c: "Aggregate", d: "Composite key" },
    explanation: "The textbook (p. 74 & Enrichment Exercise 2 Question 5) defines an anomaly as an error that occurs while updating a table that contains repeated data.",
  },
  "f5-2.1.2-q10": {
    prompt: "Which of the following is true about the difference in line notation and `null` values between a **primary key** and a **foreign key** in a relational schema (p. 69)?",
    options: { a: "A primary key has a solid underline and cannot be `null`; a foreign key has a dashed underline and can be `null`.", b: "A primary key can accept a `null` value, while a foreign key cannot accept a `null` value.", c: "A primary key has a dashed underline, while a foreign key has a solid underline.", d: "Each table can have five separate primary keys." },
    explanation: "Page 69 explains that a primary key is marked with a solid line and must not be `null`, while a foreign key is marked with a dashed line.",
  },
  "f5-2.1.2-q11": {
    prompt: "How does the relational data model present data and its relationships?",
    options: { a: "As flowcharts", b: "As ovals and diamonds", c: "As a centred list", d: "As tables" },
    explanation: "The relational data model keeps data in tables. Ovals and diamonds are symbols used in an ERD.",
  },
  "f5-2.1.2-q12": {
    prompt: "Put the work of developing a clinic's database in the correct order.",
    steps: { s1: "Identify the problems of the existing record system", s2: "Draw the Entity Relationship Diagram (ERD)", s3: "Build the relational data model from the ERD", s4: "Normalise the relational schema to reduce anomalies", s5: "Create the database tables with SQL" },
    explanation: "The relational data model is the next step after drawing the ERD. Its schema is normalised before the real tables are created.",
  },
  "f5-2.1.2-q13": {
    prompt: "In the relational data model, what does \"hubungan\" (relation) mean?",
    options: { a: "A verb written inside a diamond shape", b: "A table made of records and fields", c: "A line that joins two computers in a network", d: "A unique value that identifies one record" },
    explanation: "In an ERD, a relationship joins entities. In the relational data model, a relation is a table made of records and fields.",
  },
  "f5-2.1.2-q14": {
    prompt: "Study the hotel database schema below. Which feature of the relational data model is not followed?",
    options: { a: "The name of each relation must be different", b: "The name of each attribute in a relation must be different", c: "Each data item must have one value only", d: "Each relation must have a foreign key" },
    explanation: "Two relations share the same name, BILIK. Every relation (table) must have a name different from the other relations.",
  },
  "f5-2.1.2-q15": {
    prompt: "What does a schema describe?",
    options: { a: "The screen design that website users see", b: "The list of users allowed to access the database", c: "The overall logical structure of a database", d: "The time taken to access one record" },
    explanation: "A schema shows the logical structure of the database: the relation names, attributes and keys. It is not the actual records or a screen design.",
  },
  "f5-2.1.2-q16": {
    prompt: "What result do we want when normalisation is carried out?",
    options: { a: "A logical data model with the fewest anomalies", b: "One big table that combines all the entities", c: "More repeated data to act as copies", d: "A backup file that can be restored later" },
    explanation: "Normalisation puts attributes in the right tables so that anomalies are as few as possible. The result is several tidy tables, not one big table.",
  },
  "f5-2.1.2-q17": {
    prompt: "The address of the supplier Setia Sukan is written in three records. The supplier moves, but the clerk changes the address in one record only. What is the result?",
    options: { a: "The other two records are deleted automatically", b: "Integrity drops and the data becomes inaccurate", c: "The primary key of the table turns into a foreign key", d: "The table reaches third normal form" },
    explanation: "The same supplier now has different addresses. Failing to change every repeated record reduces integrity and gives inaccurate data.",
  },
  "f5-2.1.2-q18": {
    prompt: "The table below is not normalised. One student can borrow many books, and each class has one class teacher. Put the steps to normalise it up to third normal form in order.",
    steps: { s1: "Remove the repeating groups and set NoMurid and NoBuku as keys", s2: "Find that Tajuk depends on NoBuku only", s3: "Split the book data and the student data into their own tables", s4: "Find that GuruKelas depends on Kelas", s5: "Split Kelas and GuruKelas into a new table" },
    explanation: "1NF removes repeating groups. 2NF removes partial dependency (Tajuk on NoBuku), and 3NF removes transitive dependency (GuruKelas on Kelas).",
  },
  "f5-2.1.2-q19": {
    prompt: "One `KELAS` (class) has many `MURID` (students), and each student is in one class only. Which schema is correct?",
    explanation: "In a one-to-many relationship, the primary key of the one side (NoKelas) becomes the foreign key on the many side (MURID).",
  },
  "f5-2.1.3-q01": {
    prompt: "Complete the SQL DDL statement (Example 2, p. 80) to create a new table named `barang`.",
    explanation: "The DDL statement `CREATE TABLE nama_jadual (...)` is used to create the structure of a new table in SQL (nama_jadual = table name).",
  },
  "f5-2.1.3-q02": {
    prompt: "Complete the constraint on the field `NoBarang` below so that it is defined as the main key of the table.",
    explanation: "The keyword `PRIMARY KEY` sets a unique field that cannot accept a `null` value as the main key of the table.",
  },
  "f5-2.1.3-q03": {
    prompt: "Based on Example 3(b) on pages 82–83 of the textbook, which keyword is placed in `ALTER TABLE ... ADD` to insert the new field `Jumlah` right **after** the field `Kuantiti`?",
    explanation: "In MySQL, the clause `AFTER nama_medan` (nama_medan = field name) is used with `ALTER TABLE ... ADD` to place a new field between two existing fields.",
  },
  "f5-2.1.3-q04": {
    prompt: "Based on Example 4(a) (p. 84), complete the `ALTER TABLE` keyword to change the size of the field `Alamat` from `VARCHAR(15)` to `VARCHAR(20)` **without** changing the field's name.",
    explanation: "`ALTER TABLE ... MODIFY` is used when only the data type or size of a field is changed without changing the field name.",
  },
  "f5-2.1.3-q05": {
    prompt: "Based on Example 4(b) (p. 85), complete the `ALTER TABLE` keyword to change the field name `Nama` to `NamaBarang` with the size `VARCHAR(20)`.",
    explanation: "To change an existing field name to a new field name in MySQL, the statement `ALTER TABLE ... CHANGE nama_lama nama_baharu jenis(saiz)` is used (old name, new name, type(size)).",
  },
  "f5-2.1.3-q06": {
    prompt: "Based on Example 6 (p. 88), complete the SQL DDL statement to delete the whole structure of the table `barang` from the database.",
    explanation: "`DROP TABLE nama_jadual;` deletes the whole structure and table from the database, unlike `DELETE`, which only deletes record rows.",
  },
  "f5-2.1.3-q07": {
    prompt: "Which matching of SQL language categories with example commands is **correct** according to page 77 of the textbook?",
    explanation: "Data Definition Language (DDL) defines structures (`CREATE, ALTER, DROP`), Data Manipulation Language (DML) manipulates records (`SELECT, INSERT, UPDATE, DELETE`), and Data Control Language (DCL) controls permissions (`GRANT, REVOKE`).",
  },
  "f5-2.1.3-q08": {
    prompt: "Based on Table 2.1.11 (p. 78), what is the difference between the data types `CHAR` and `VARCHAR` in MySQL?",
    options: { a: "`CHAR` is for fixed-length strings (such as Gender); `VARCHAR` is for variable-length strings (such as Name).", b: "`CHAR` can only store decimal numbers, while `VARCHAR` stores dates.", c: "`VARCHAR` is limited to only 1 character while `CHAR` stores 65,535 words.", d: "`CHAR` is for variable-length strings (such as Address); `VARCHAR` is for fixed-length strings (such as Gender)." },
    explanation: "`CHAR` allocates a fixed length for uniform data such as Gender (`'L'`/`'P'`), while `VARCHAR` adjusts the length to the actual characters for non-uniform data such as `Nama` (name) and `Alamat` (address). Both store strings, not decimal numbers or dates.",
  },
  "f5-2.1.3-q09": {
    prompt: "In Table 2.1.11 (p. 78), what is the standard format for storing dates for the `DATE` data type in MySQL?",
    explanation: "MySQL stores the `DATE` data type in the format of a four-digit year followed by the month and day: `YYYY-MM-DD` (while `TIME` is `HH:MM:SS`).",
  },
  "f5-2.1.3-q10": {
    prompt: "Arrange the steps for launching `phpMyAdmin` through the `XAMPP Control Panel` and creating a new database `storsukan` (p. 79).",
    steps: { s1: "Open the XAMPP Control Panel and click the Start button on the Apache module and the MySQL module", s2: "Click the Admin button on the MySQL module to launch the phpMyAdmin interface", s3: "Click the Databases tab and type the new database name, storsukan", s4: "Click the Create button so that the storsukan database is created and displayed in the left panel" },
    explanation: "The Apache and MySQL services need to be turned on in XAMPP first before opening phpMyAdmin and creating a database through the Databases tab.",
  },
  "f5-2.1.3-q11": {
    prompt: "Referring to Activity 3 (Hotel Room Booking System, p. 88), arrange the lines of the SQL statement to create the structure of the table `TETAMU` (guest) correctly.",
    explanation: "The statement `CREATE TABLE TETAMU (` is opened first, followed by the field definitions separated by commas, and closed with `);`. The last field line (`Alamat ..., Pekerjaan ...`) does not end with a comma, so it must be placed before `);`. The lines `NoTetamu ... PRIMARY KEY,` and `Nama ... NOT NULL,` can swap places because the order of the fields does not change the structure of the relation.",
  },
  "f5-2.1.3-q12": {
    prompt: "Cikgu Lim wants to view and change student records stored in a database. Why is SQL suitable?",
    options: { a: "SQL can draw an entity relationship diagram", b: "SQL can turn pictures into text", c: "SQL can access and update data", d: "SQL can design the layout of a web page" },
    explanation: "SQL, or Structured Query Language, is used to access and update data in a database.",
  },
  "f5-2.1.3-q13": {
    prompt: "A company changes its computers from IBM machines to Microsoft machines. Why can the same SQL statements still be used?",
    options: { a: "SQL is rewritten automatically whenever the machine changes", b: "SQL is run only by the web browser, not by the database", c: "SQL is a standard language that does not depend on the type of machine", d: "SQL is a language made only for Microsoft machines" },
    explanation: "According to ANSI, SQL is the standard language for communicating with a database. The standard does not depend on the type of machine.",
  },
  "f5-2.1.3-q14": {
    prompt: "Why must the data type of each field be chosen correctly?",
    options: { a: "The choice sets how many tables can be created", b: "The choice sets who can log in", c: "The choice sets the colour of the field on the screen", d: "The choice affects storage space and performance" },
    explanation: "The data type decides what the field can store and how much storage it needs. The right choice also helps the performance of the database.",
  },
  "f5-2.1.3-q15": {
    prompt: "The field `Ulasan` (review) stores strings that can be as long as 3000 characters. Which data type is suitable?",
    explanation: "TINYTEXT stores strings only up to 255 characters, while TEXT stores strings up to 65,535. INT is for numbers and DATE is for dates. Note: the textbook (p. 78) states these limits in words, but MySQL counts characters.",
  },
  "f5-2.1.3-q16": {
    prompt: "The field `Kuantiti` (quantity) stores a number without a decimal point, for example 120. Fill in its data type.",
    explanation: "INT stores whole numbers, from -2,147,483,648 to 2,147,483,647. Numbers with a decimal point use FLOAT or DOUBLE instead.",
  },
  "f5-2.1.3-q17": {
    prompt: "The field `Suhu` (temperature) stores small numbers such as 27.5. The field `Hasil` (income) stores large numbers such as 98765432.75. Which data types fit best?",
    explanation: "Both have a decimal point, so INT does not suit them. FLOAT is for small and DOUBLE is for large numbers with a decimal point.",
  },
  "f5-2.1.3-q18": {
    prompt: "A shop stores the date and time of each sale in one field, `MasaJualan`. The opening time is stored in another field, `MasaBuka`. Which data types are correct?",
    explanation: "DATETIME stores the date and the time together. TIME stores only the time in the format HH:MM:SS, while DATE stores only the date.",
  },
  "f5-2.1.3-q19": {
    prompt: "Which of these is NOT something to consider before creating a table?",
    options: { a: "The user who will delete the records", b: "The data type and maximum size of the fields", c: "The fields that will accept null values", d: "The field that will be the main key" },
    explanation: "Before creating a table, identify the data types and sizes, the fields that accept null and the main key field. All three are written in CREATE TABLE.",
  },
  "f5-2.1.3-q20": {
    prompt: "The field `NoTelefon` must have a value and cannot be left empty. It is not the main key. Fill in the two missing words.",
    explanation: "NOT NULL means the field must have a value and cannot be left empty. PRIMARY KEY is only for the main key.",
  },
  "f5-2.1.3-q21": {
    prompt: "The table `buku` has the fields `NoBuku`, `Tajuk` and `Harga`. What is the field order after the statement below is run?",
    explanation: "A new field is added after the last field. To place it between two fields, the AFTER statement is needed.",
  },
  "f5-2.1.4-q01": {
    prompt: "Complete the keyword on the second line of the `INSERT INTO` statement (Example 7, p. 89) to insert new record values into the table `PELANGGAN` (customer).",
    explanation: "The standard format for inserting an SQL record is `INSERT INTO nama_jadual (...) VALUES (...);`.",
  },
  "f5-2.1.4-q02": {
    prompt: "Based on Example 7(b) (p. 90), the table `barang` has 5 fields (`NoBarang, NamaBarang, Kuantiti, HargaSeunit, IDMurid`). If the statement `INSERT INTO barang (NoBarang, NamaBarang, Kuantiti) VALUES ('A06', 'Wisel', 12);` is executed, what value do the fields `HargaSeunit` and `IDMurid` receive?",
    explanation: "When an insertion is made only into certain fields that allow empty values, the fields that are not listed receive the value `null` (Figure 2.1.37).",
  },
  "f5-2.1.4-q03": {
    prompt: "Referring to Reinforcement Exercise 2.1 Question 6(c) (p. 118), complete the SQL statement to delete the record of the student named `'Yurni Yusof'` from the table `MURID`.",
    explanation: "To delete certain record rows in a table, the DML command `DELETE FROM nama_jadual WHERE syarat;` is used (table name, condition).",
  },
  "f5-2.1.4-q04": {
    prompt: "Referring to Reinforcement Exercise 2.1 Question 6(a) (p. 118), complete the keyword on the second line to change the name `'Ana Azman'` to `'Anusha'` in the table `MURID`.",
    explanation: "In an `UPDATE` statement, the keyword `SET` states the new value to be set in the target field.",
  },
  "f5-2.1.4-q05": {
    prompt: "Referring to Activity 4 Question 2 (p. 96), the hotel wants to increase the `Harga` (price) rate of every room in the table `BILIK` (room) by `10%` (that is, multiply by `1.10`). Complete the calculation expression on the right of the `=`.",
    explanation: "A 10% increase is calculated by multiplying the current value `Harga * 1.10` or adding `Harga * 0.1` to `Harga` (without a `WHERE` clause so that all rooms are updated at the same time). `10%` is not a valid SQL expression, while `Harga + 10` only adds RM10 and not 10%.",
  },
  "f5-2.1.4-q06": {
    prompt: "Based on Example 9(b) (pp. 94–95), which clause must be written on the third line so that the stock increase `Kuantiti = Kuantiti + 10` only applies to items whose quantity is less than 25 units?",
    explanation: "The clause `WHERE Kuantiti < 25` filters the individual records to be updated; without `WHERE`, all the records in the table will be increased by 10 units.",
  },
  "f5-2.1.4-q07": {
    prompt: "What is the effect of executing the statement `DELETE FROM BARANG;` **without** any `WHERE` clause (Example 8(b), p. 93)?",
    options: { a: "All the records in `BARANG` are deleted but the table structure remains.", b: "The structure of the table `BARANG` is deleted completely from the database, like `DROP TABLE`.", c: "Only the first record in the table `BARANG` is deleted.", d: "No records are deleted and MySQL displays a syntax error." },
    explanation: "The reminder on page 93 stresses that `DELETE FROM BARANG;` deletes all the data rows but keeps the table structure, while `DROP TABLE` deletes the table structure.",
  },
  "f5-2.1.4-q08": {
    prompt: "When inserting data into a MySQL table using `INSERT INTO`, for which data types **must** the values be enclosed in single quotation marks `' '` (p. 90)?",
    options: { a: "`CHAR`, `VARCHAR` and `DATE`", b: "`INT` and `DOUBLE` only", c: "Table names and the keyword `VALUES`", d: "No data in SQL needs single quotation marks" },
    explanation: "The textbook (p. 90) states that all string and date type data such as `CHAR`, `VARCHAR` and `DATE` must be inserted using single quotation marks `'...'`.",
  },
  "f5-2.1.4-q09": {
    prompt: "Referring to Enrichment Exercise 2 Question 10(e) (p. 121), which SQL statement is correct for updating `KodKawasan` (area code) from `'615'` to `'610'` in the table `PELANGGAN` (customer)?",
    explanation: "`SET KodKawasan = '610'` sets the new value, while `WHERE KodKawasan = '615'` selects the records of customers who are currently in area `615`.",
  },
  "f5-2.1.4-q10": {
    prompt: "Arrange the clauses of the SQL statement to update the football stock quantity (`NoBarang = 'A01'`) to `25` units.",
    explanation: "The order of the SQL update syntax is `UPDATE nama_jadual` → `SET medan = nilai_baharu` → `WHERE syarat;` (table name, field = new value, condition).",
  },
  "f5-2.1.4-q11": {
    prompt: "Referring to Activity 4 Question 3 (p. 96), arrange the SQL statement to delete the booking records of customers who checked in on `'2016-11-01'` from the table `TEMPAHAN` (booking).",
    explanation: "The order of the SQL record deletion syntax starts with the keyword `DELETE`, followed by the table clause `FROM TEMPAHAN`, and the condition clause `WHERE TarikhMasuk = '2016-11-01';`.",
  },
  "f5-2.1.4-q12": {
    prompt: "The fields of the table `BUKU` are in the order `NoBuku`, `Tajuk`, `Harga`. Which statement puts one record into all the fields correctly?",
    explanation: "When data goes into every field, the values must follow the order of the fields in the table: NoBuku, Tajuk, then Harga.",
  },
  "f5-2.1.4-q13": {
    prompt: "The table `BARANG` has the records below. What is the value of `Kuantiti` for item `A03` after the UPDATE statement is run?",
    explanation: "The quantity of A03 is 20, which is less than 25, so the record is updated: 20 + 5 = 25. A02 and A04 do not meet the WHERE condition.",
  },
  "f5-2.1.4-q14": {
    prompt: "The table `TEMPAHAN` has six records as shown below. How many records are left after the DELETE statement is run?",
    explanation: "Only the records that meet the WHERE condition are deleted, which are T2 and T5. So 6 - 2 = 4 records are left.",
  },
  "f5-2.1.4-q15": {
    prompt: "Student `M12` moves to another class. Complete the SQL statement to change the record that is already in the table.",
    explanation: "UPDATE is used to change records that already exist. INSERT INTO adds a new record instead.",
  },
  "f5-2.1.4-q16": {
    prompt: "The field `Faks` in the table `PELANGGAN` is no longer needed. Which statement removes the field together with its structure?",
    explanation: "DROP removes the structure of a field, while DELETE removes only data. DROP TABLE would remove the whole table.",
  },
  "f5-2.1.4-q17": {
    prompt: "The statement below does not store the date of birth correctly. Which correction is needed?",
    options: { a: "Put `2008-03-15` inside quotation marks", b: "Remove the quotation marks from `'M21'` and `'Chong'`", c: "Replace `VALUES` with `SET`", d: "Change the date to the format `15-03-2008`" },
    explanation: "Data of type char, varchar and date must be inside quotation marks, so the date has to be written as '2008-03-15'.",
  },
  "f5-2.1.4-q18": {
    prompt: "Put the SQL lines in order to add a new guest to three fields only.",
    explanation: "The table name comes first, then the names of the fields to fill. The keyword VALUES comes before the list of values, which follows the same field order.",
  },
  "f5-2.1.4-q19": {
    prompt: "The table `BUKU` has three records with `Harga` (price) 10, 20 and 30. What are the three `Harga` values after `UPDATE BUKU SET Harga = 15;` is run?",
    explanation: "The statement has no WHERE, so every record is updated. SET replaces the old value with 15; it does not add 15.",
  },
  "f5-2.1.5-q01": {
    prompt: "Complete the shorthand symbol in the `SELECT` statement (Example 10(a), pp. 97–98) to display **all the fields** in the table `PRODUK`.",
    explanation: "The asterisk symbol `*` in `SELECT * FROM PRODUK;` represents all the fields (columns) in the table.",
  },
  "f5-2.1.5-q02": {
    prompt: "Based on Example 11 (pp. 98–99), complete the SQL clause to combine the repeated `IDMurid` records in the table `BARANG` so that each borrower is displayed once by group.",
    explanation: "`GROUP BY IDMurid` combines several records that have the same `IDMurid` value into one group.",
  },
  "f5-2.1.5-q03": {
    prompt: "Referring to Reinforcement Exercise 2.1 Question 6(b) (p. 118), complete the keyword at the end of `ORDER BY` to sort all the `MURID` records in **descending** order based on `No_Murid`.",
    explanation: "By default `ORDER BY` sorts in ascending order (`ASC`); the keyword `DESC` must be added for descending order.",
  },
  "f5-2.1.5-q04": {
    prompt: "Referring to Activity 5 Question 7 (p. 102, table `PRODUK`), complete the logical operator in the `WHERE` clause to list the products whose name is `'MEJA MAKAN'` (dining table) **and** that are made of `'GETAH'` (rubber) wood.",
    explanation: "When both conditions must be met at the same time, the `AND` operator is used in the `WHERE` clause. The textbook uses `AND`; `OR`, on the other hand, displays products that meet only one of the conditions.",
  },
  "f5-2.1.5-q05": {
    prompt: "Referring to the table `PRODUK` on page 102: there are products made of the woods `GETAH` (`P01, P05, P06, P09, P10`), `LAPIS` (`P02`), `JATI` (`P03, P07`) and `NYATUH` (`P04, P08`). How many group rows are displayed by `SELECT JenisKayu FROM PRODUK GROUP BY JenisKayu;`?",
    explanation: "There are 4 unique values of `JenisKayu` (wood type) (`GETAH`, `LAPIS`, `JATI`, `NYATUH`), so `GROUP BY JenisKayu` combines the 10 product records into `4` group rows.",
  },
  "f5-2.1.5-q06": {
    prompt: "Referring to Activity 5 Question 5 (p. 102), complete the inequality comparison operator in SQL to list the names of products that are **not** made of `'JATI'` (teak) wood.",
    explanation: "In SQL, the condition 'not equal to' is written using the operator `<>` (or `!=`).",
  },
  "f5-2.1.5-q07": {
    prompt: "If someone writes `SELECT Nama, Harga FROM PRODUK ORDER BY Harga;` without stating `ASC` or `DESC`, how is the query result sorted?",
    options: { a: "Sorted in ascending order from the lowest price to the highest price.", b: "Sorted in descending order from the highest price to the lowest price.", c: "MySQL displays a syntax error because `ASC` must be written every time.", d: "All prices that are the same are combined and added up." },
    explanation: "Page 100 states that `ORDER BY` basically sorts data in ascending order by default.",
  },
  "f5-2.1.5-q08": {
    prompt: "Referring to Activity 5 Question 6 (p. 102), which SQL statement is correct for displaying all the information of products made of `'NYATUH'` wood **or** `'JATI'` wood?",
    explanation: "One record row only has one type of wood at a time; to display both groups of products, nyatuh wood and teak (jati) wood, the `WHERE` conditions are connected with `OR`.",
  },
  "f5-2.1.5-q09": {
    prompt: "Of the three basic clauses `SELECT`, `FROM` and `WHERE` in Table 2.1.13 (p. 96), which clause is **optional**?",
    options: { a: "`WHERE`, because it only filters records", b: "`SELECT`, because the table name in `FROM` is already enough", c: "`FROM`, because the field names in `SELECT` are already enough", d: "All three, `SELECT`, `FROM` and `WHERE`, are optional" },
    explanation: "`SELECT` (the fields displayed) and `FROM` (the source table) must be stated when retrieving data, while `WHERE` is optional because it is only needed to filter certain records (without it, all records are displayed).",
  },
  "f5-2.1.5-q10": {
    prompt: "Referring to Activity 5 Question 8 (p. 102), arrange the SQL clauses to list the `Nama` (name) and `Harga` (price) of products made of `'GETAH'` (rubber) wood, sorted in ascending order by `Nama`.",
    explanation: "The valid order of SQL clauses is `SELECT` → `FROM` → `WHERE` → `ORDER BY`.",
  },
  "f5-2.1.5-q11": {
    prompt: "Arrange the SQL clauses when combining `WHERE` filtering, `GROUP BY` grouping and `ORDER BY` sorting in one query.",
    explanation: "`WHERE` must come before `GROUP BY`, and `ORDER BY` is always in the very last position.",
  },
  "f5-2.1.5-q12": {
    prompt: "A shop manager only wants to see the list of items and does not want to change any record. Which SQL statement is suitable?",
    explanation: "SELECT is used to access data from a table. UPDATE, INSERT and DELETE change the records in the table.",
  },
  "f5-2.1.5-q13": {
    prompt: "Fill in the keyword that tells MySQL which table to read.",
    explanation: "SELECT lists the fields to display, while FROM gives the name of the table to read data from.",
  },
  "f5-2.1.5-q14": {
    prompt: "Based on the table `ALAT` below, which item name appears on the first line of the query result?",
    explanation: "ORDER BY sorts in ascending order when DESC is not written. The lowest price is 0.80, so Pemadam appears first.",
  },
  "f5-2.1.5-q15": {
    prompt: "The table `UJIAN` stores the marks of four students. In what order does the query below display the names?",
    explanation: "DESC sorts the marks from high to low: 92 (Devi), 78 (Aina), 65 (Chong), 51 (Badrul). The names are not in alphabetical order because the sort field is Markah.",
  },
  "f5-2.1.5-q16": {
    prompt: "A teacher wants to display only `Nama` and `NoTelefon` for the students in class 5 Bestari. Which statement is correct?",
    explanation: "The fields to display come after SELECT, the table name after FROM and the condition after WHERE.",
  },
  "f5-2.1.5-q17": {
    prompt: "How many records does the query below display?",
    explanation: "AND needs both conditions to be met. Only K1 and K4 are Merah (red) and have a Harga (price) below 50.",
  },
  "f5-2.1.5-q18": {
    prompt: "`SELECT Negeri FROM MURID;` displays 8 lines. When `GROUP BY Negeri` is added, only 3 lines are displayed. Why?",
    options: { a: "Records with the same state are combined into one", b: "Five student records are deleted from the table", c: "Only states that start with a capital letter are shown", d: "The records are sorted in descending order and the last lines are hidden" },
    explanation: "GROUP BY combines records into small groups, so repeated data is shown only once. The original records do not change.",
  },
  "f5-2.1.5-q19": {
    prompt: "The table `AHLI` has 40 records. The query `SELECT Nama FROM AHLI;` has no WHERE. What is displayed?",
    options: { a: "The name from the first record only", b: "An error because WHERE must be written", c: "The names from all 40 records", d: "All the fields of the 40 records" },
    explanation: "WHERE is optional. Without it all records are shown, but only the field Nama, because that is the field listed after SELECT.",
  },
  "f5-2.1.6-q01": {
    prompt: "Referring to the table `PRODUK` (Activity 6, p. 112): there are `10` product rows (`P01` to `P10`). What single value is returned by `SELECT COUNT(NoProduk) FROM PRODUK;`?",
    explanation: "The `COUNT` function counts the number of record rows in a table; there are 10 product records from `P01` to `P10`.",
  },
  "f5-2.1.6-q02": {
    prompt: "In the table `PRODUK` (p. 112), there are two `'MEJA MAKAN'` (dining table) records: `P03` (`Harga = 800`, `Kuantiti = 500`, `JATI`) and `P09` (`Harga = 300`, `Kuantiti = 200`, `GETAH`). What is the output of the Activity 6 Question 2 query below?",
    explanation: "`SUM(Kuantiti)` adds up the values of the field `Kuantiti` for both `'MEJA MAKAN'` records: `500 + 200 = 700`.",
  },
  "f5-2.1.6-q03": {
    prompt: "In the table `PRODUK` (p. 112), there are three `'KERUSI'` (chair) records with the prices `60` (`P06`), `100` (`P07`) and `110` (`P08`). What three values in a row (format `min,maks,purata`, that is, min, max, average) are returned by the following Activity 6 Question 3 query?",
    explanation: "The lowest price `MIN` is `60`, the highest price `MAX` is `110`, and the average `AVG` is `(60 + 100 + 110) / 3 = 270 / 3 = 90`.",
  },
  "f5-2.1.6-q04": {
    prompt: "In the table `PRODUK` (p. 112), the three `'MEJA KOMPUTER'` (computer desk) records have the quantities `1000` (`P02`), `500` (`P04`) and `1000` (`P10`). What is the output of `SELECT SUM(Kuantiti) FROM PRODUK WHERE Nama = 'MEJA KOMPUTER';` (Activity 6 Question 8)?",
    explanation: "The total quantity of the three `'MEJA KOMPUTER'` records is `1000 + 500 + 1000 = 2500`.",
  },
  "f5-2.1.6-q05": {
    prompt: "Based on Example 13(b) (Figure 2.1.62, p. 105), which SQL keyword is used to give the temporary column name (alias) `JumlahBarang` to the result of `SUM(Kuantiti)`?",
    explanation: "The expression `AS` renames the output column heading of an aggregate function to a more meaningful name such as `JumlahBarang` (total items).",
  },
  "f5-2.1.6-q06": {
    prompt: "Based on Example 19 (p. 111) and Activity 6 Question 5, which clause must be used after `GROUP BY JenisKayu` to filter so that only groups with `COUNT(*) > 1` are displayed?",
    explanation: "The `WHERE` clause cannot filter the results of aggregate function groups; instead, `HAVING` is used after `GROUP BY` to filter groups of data.",
  },
  "f5-2.1.6-q07": {
    prompt: "In the table `PRODUK` (p. 112), the number of products by `JenisKayu` (wood type) is: `GETAH` (5 products), `JATI` (2 products), `NYATUH` (2 products) and `LAPIS` (1 product). How many wood type rows are displayed by the query `SELECT JenisKayu, COUNT(*) FROM PRODUK GROUP BY JenisKayu HAVING COUNT(*) > 1;`?",
    explanation: "`LAPIS` has only `1` product (not more than 1), so only `3` wood type groups (`GETAH`, `JATI`, `NYATUH`) are displayed.",
  },
  "f5-2.1.6-q08": {
    prompt: "What is the main difference between the aggregate functions `COUNT(Kuantiti)` and `SUM(Kuantiti)`?",
    options: { a: "`COUNT` counts the number of records that have a `Kuantiti` value; `SUM` adds up the `Kuantiti` values.", b: "`COUNT` adds up the `Kuantiti` values; `SUM` counts the number of records that have a `Kuantiti` value.", c: "`COUNT` finds the largest `Kuantiti` value; `SUM` finds the average `Kuantiti` value.", d: "`COUNT` can only be used with `DELETE`, while `SUM` is used with `UPDATE`." },
    explanation: "Table 2.1.14 (p. 103) states that `COUNT` counts the number of records, while `SUM` returns the total of the numeric values in a certain field. `COUNT(Kuantiti)` counts records whose `Kuantiti` field is not empty (not `NULL`), while `COUNT(*)` counts all records. Finding the largest value is the job of `MAX` and the average is the job of `AVG`.",
  },
  "f5-2.1.6-q09": {
    prompt: "Why does the statement `SELECT IDMurid, COUNT(*) FROM BARANG WHERE COUNT(*) > 2 GROUP BY IDMurid;` trigger an error in SQL?",
    options: { a: "Because the condition `COUNT(*) > 2` must be written in `HAVING`, not `WHERE`.", b: "Because aggregate functions such as `COUNT(*)` cannot be listed in the `SELECT` clause.", c: "Because the `GROUP BY` clause must be written before the `WHERE` clause.", d: "Because the number `2` must be written in single quotation marks `'2'`." },
    explanation: "Page 111 explains that `WHERE` cannot be used to specify aggregate function groups; group conditions must use `HAVING`, which is placed after `GROUP BY`. `COUNT(*)` can be listed in `SELECT`, `WHERE` is always written before `GROUP BY`, and numbers do not need quotation marks.",
  },
  "f5-2.1.6-q10": {
    prompt: "Referring to Enrichment Exercise 2 Question 10(b) (p. 121, table `PELANGGAN`), which SQL statement is correct for listing the total sales cost (`Jumlah`) of all customers **for each area** (`KodKawasan`)?",
    explanation: "`SUM(Jumlah)` calculates the total sales, while `GROUP BY KodKawasan` groups them by each area code.",
  },
  "f5-2.1.6-q11": {
    prompt: "Referring to Enrichment Exercise 2 Question 10(c) (p. 121), which SQL statement gets the minimum, maximum and average sales values (`Jumlah`) for all customers in one query?",
    explanation: "SQL allows several aggregate functions (`MIN`, `MAX`, `AVG`) to be called at the same time in one `SELECT` clause.",
  },
  "f5-2.1.6-q12": {
    prompt: "In the table `PELANGGAN` (p. 121), three customers in area `'713'` have the `Jumlah` values: Leona (`0.00`), Amy (`0.00`) and Suria (`216.55`). What is the result of `SELECT COUNT(*), SUM(Jumlah) FROM PELANGGAN WHERE KodKawasan = '713';`?",
    options: { a: "`COUNT(*)` = `3` and `SUM(Jumlah)` = `216.55`", b: "`COUNT(*)` = `1` and `SUM(Jumlah)` = `216.55`", c: "`COUNT(*)` = `3` and `SUM(Jumlah)` = `72.18`", d: "`COUNT(*)` = `10` and `SUM(Jumlah)` = `0.00`" },
    explanation: "All three customer rows in area `'713'` are counted by `COUNT(*)` (`3` records), while `0.00 + 0.00 + 216.55` gives `216.55`.",
  },
  "f5-2.1.6-q13": {
    prompt: "The table `SEWA` has 50 records. How many values does `SELECT SUM(Bayaran) FROM SEWA;` return?",
    options: { a: "50 values, because every record is shown", b: "Two values, the lowest and the highest", c: "No value, because SUM changes the records", d: "One value, because the data is combined" },
    explanation: "An aggregate function combines a set of data and returns a single value. Without GROUP BY, the whole table is one set.",
  },
  "f5-2.1.6-q14": {
    prompt: "Which group lists all five SQL aggregate functions?",
    explanation: "The five aggregate functions are SUM, MIN, MAX, AVG and COUNT. ORDER BY sorts data, SET is used in UPDATE and ADD adds a field.",
  },
  "f5-2.1.6-q15": {
    prompt: "The table `KANTIN` stores the sales of four days. What value does the query below display?",
    explanation: "SUM returns the total of the values in a field: 120 + 85 + 95 + 200 = 500.",
  },
  "f5-2.1.6-q16": {
    prompt: "The table `UJIAN` stores the marks of four students. What value does the query below display?",
    explanation: "AVG returns the average: (60 + 75 + 90 + 55) / 4 = 280 / 4 = 70.",
  },
  "f5-2.1.6-q17": {
    prompt: "The field `Suhu` in the table `CUACA` stores 31, 28, 35 and 30. What is the result of `SELECT MIN(Suhu), MAX(Suhu) FROM CUACA;`?",
    options: { a: "28 and 35", b: "35 and 28", c: "31 and 30", d: "28 and 31" },
    explanation: "MIN returns the lowest value (28) and MAX returns the highest value (35). The results follow the order of the functions after SELECT.",
  },
  "f5-2.1.6-q18": {
    prompt: "The query below counts the members of each sports house. What count is shown for the `Merah` (red) house?",
    explanation: "GROUP BY puts the records into groups by Rumah, then COUNT(*) counts the records in each group. The Merah group has 3 records: M1, M3 and M6.",
  },
  "f5-2.1.6-q19": {
    prompt: "The number of records for each club is: Robotik 5, Catur 2, Sains 3 and Seni 1. Which clubs are shown when `GROUP BY Kelab HAVING COUNT(*) > 2` is used?",
    options: { a: "Robotik, Sains and Catur", b: "Catur and Seni", c: "Robotik and Sains", d: "All four clubs" },
    explanation: "HAVING chooses the groups that meet the condition. More than 2 means 3 and above, so Catur, which has exactly 2, is not shown.",
  },
  "f5-2.1.6-q20": {
    prompt: "A teacher wants to know how many students registered. Fill in the correct aggregate function.",
    explanation: "COUNT counts the records. SUM does not suit because we want the number of students, not the total of a field.",
  },
  "f5-2.1.7-q01": {
    prompt: "Based on the School Sports Records case study on pages 112–115 of the textbook, arrange the complete workflow for building a relational database using MySQL from the original form.",
    steps: { s1: "Study the original sports record form (0NF) and carry out normalisation through 1NF and 2NF until a 3NF relational schema is formed", s2: "Create a new database named sukan in phpMyAdmin through the Databases tab", s3: "Build the structure of all the 3NF tables using CREATE TABLE statements with primary keys in the SQL tab", s4: "Insert the participant, event and position records using INSERT INTO statements", s5: "Retrieve, update and analyse the sports house medal information using SELECT and UPDATE statements and aggregate functions" },
    explanation: "Developing an anomaly-free SQL database must start with normalisation to `3NF` before creating the database and tables, inserting data and running queries.",
  },
  "f5-2.1.7-q02": {
    prompt: "Arrange the normalisation process for the School Sports Records (Table 2.1.15 to Table 2.1.18, pp. 113–114) until `3NF` is reached.",
    steps: { s1: "Identify the repeating attributes on the participant/event form and set the combined primary key (IDPeserta, NoAcara)", s2: "Separate the partial dependencies into the tables PESERTA(IDPeserta, ...), ACARA(NoAcara, NamaAcara) and KEDUDUKAN(IDPeserta, NoAcara, Pingat)", s3: "Identify the transitive dependency in the table PESERTA, where Kategori (Under 15/18) depends on Kelas", s4: "Form a new table KATEGORI_PESERTA to separate the relationship between Kategori and Kelas" },
    explanation: "The repeating attributes are identified and the combined primary key is set first (`1NF`). Table 2.1.17 (`2NF`) then splits `PESERTA`, `KEDUDUKAN` and `ACARA`, while Table 2.1.18 (`3NF`) identifies the transitive dependency `Kategori ↔ Kelas` and separates it into `KATEGORI_PESERTA`.",
  },
  "f5-2.1.7-q03": {
    prompt: "When a `3NF` database has the parent tables `PESERTA` and `ACARA` and the child table `KEDUDUKAN`, which references foreign keys from both, arrange the correct order for running the SQL.",
    steps: { s1: "Create the parent tables PESERTA and ACARA first using CREATE TABLE", s2: "Create the linking table KEDUDUKAN, which has the composite key (IDPeserta, NoAcara) and the foreign key references", s3: "Insert the parent records into PESERTA and ACARA using INSERT INTO", s4: "Insert the medal result records into the KEDUDUKAN table" },
    explanation: "To maintain referential integrity, the parent tables must be created before the child table that references them through foreign keys, and the parent records must be inserted before the child records that reference them. The parent records can be inserted either before or after the `KEDUDUKAN` table is created.",
  },
  "f5-2.1.7-q04": {
    prompt: "Arrange the SQL statements to build the `ACARA` table in the `sukan` database and insert the first two events (`100 m` and `400 m`).",
    explanation: "The table is created with `CREATE TABLE` first, before records are inserted with `INSERT INTO` and checked with `SELECT`. The two `INSERT INTO` statements can be run in any order because `ORDER BY NoAcara` displays the same result.",
  },
  "f5-2.1.7-q05": {
    prompt: "Arrange the clauses of the SQL query that joins the `PESERTA` and `KEDUDUKAN` tables to list the names of the participants who won an `'Emas'` medal in alphabetical order.",
    explanation: "A two-table query matches the primary key `PESERTA.IDPeserta` with the foreign key `KEDUDUKAN.IDPeserta` in `WHERE`, filters for the `'Emas'` medal, and sorts the names.",
  },
  "f5-2.1.7-q06": {
    prompt: "In Table 2.1.17 (`2NF`, p. 113) for the School Sports Records, why is the attribute `Pingat` placed in the table `KEDUDUKAN(IDPeserta, NoAcara, Pingat)` and not in the `PESERTA` or `ACARA` table?",
    options: { a: "Because `Pingat` depends fully on the combination of `IDPeserta` and `NoAcara`.", b: "Because `Pingat` depends on `IDPeserta` only, which is part of the key.", c: "Because `Pingat` depends on `NoAcara` only, which is part of the key.", d: "Because `Pingat` is the primary key of the `ACARA` table." },
    explanation: "For example, Komala (`1000`) won `'Gangsa'` in `A01` but `'Emas'` in `A02`, and other participants can win different medals in the same event. So `Pingat` does not depend on `IDPeserta` alone or `NoAcara` alone, but has full functional dependency on the composite key `(IDPeserta, NoAcara)`. `Pingat` is also not the primary key of `ACARA`.",
  },
  "f5-2.1.7-q07": {
    prompt: "In the `sukan` database (Table 2.1.18), which SQL statement can count the number of `'Emas'` medals won in the `KEDUDUKAN` table?",
    explanation: "Because `Pingat` stores text (`'Emas'`), the function `COUNT(*)` together with `WHERE Pingat = 'Emas'` is used to count the number of gold win records. `SUM` and `AVG` are only meaningful for numeric fields, while `ALTER TABLE` changes the table structure and does not count records.",
  },
  "f5-2.1.7-q08": {
    prompt: "What is the main problem if the school keeps building one single `0NF` table in MySQL without carrying out normalisation first?",
    options: { a: "High data redundancy and the risk of update, insertion and deletion anomalies.", b: "MySQL does not allow the `SELECT` statement to be used on a table that has more than three fields.", c: "XAMPP will delete the database automatically after 24 hours.", d: "All `VARCHAR` string data will turn into `INT`." },
    explanation: "Without normalisation, participant information such as name, class and sports house has to be repeated for each event, which invites anomalies when data is updated or deleted.",
  },
  "f5-2.1.7-q09": {
    prompt: "Referring to Enrichment Exercise 2 Question 8 (Asrama Kolej Cemerlang, p. 120): each `ASRAMA` has many `BILIK`, and each `BILIK` is occupied by several `PELAJAR`. What is the correct placement of the foreign keys?",
    options: { a: "`NoAsrama` becomes a foreign key in `BILIK`; `NoBilik` becomes a foreign key in `PELAJAR`.", b: "`NoBilik` becomes a foreign key in `ASRAMA`; `NoPelajar` becomes a foreign key in `BILIK`.", c: "`NoBilik` becomes a foreign key in the `ASRAMA` table, while `NoAsrama` becomes the primary key of `PELAJAR`.", d: "None of the three tables needs any foreign key." },
    explanation: "Both relationships, `ASRAMA (1) - (M) BILIK` and `BILIK (1) - (M) PELAJAR`, are one-to-many, so the primary key of the `1` side is placed as a foreign key on the `M` side.",
  },
  "f5-2.1.7-q10": {
    prompt: "In phpMyAdmin (p. 115), what important thing must be checked before typing the statement `CREATE TABLE PESERTA (...)` in the `SQL` tab and pressing `Go`?",
    options: { a: "The `sukan` database has been selected first in the left panel.", b: "The MySQL module in the XAMPP Control Panel has been turned off first.", c: "All the MySQL system databases have been deleted first.", d: "The statement `DELETE FROM PESERTA` has been run first." },
    explanation: "Step 2 on page 115 reminds users to click the database name `sukan` first before opening the SQL tab, so that the table is created in the correct database. MySQL must keep running, the system databases do not need to be deleted, and `DELETE FROM` cannot be run on a table that does not exist yet.",
  },
  "f5-2.1.7-q11": {
    prompt: "A cooperative needs open source software that can store, arrange and retrieve sales data. Which software is suitable?",
    explanation: "MySQL is open source database management software. Apache is a web server, while Notepad only edits text.",
  },
  "f5-2.1.7-q12": {
    prompt: "Which of these is NOT a reason why MySQL is popular?",
    options: { a: "It is easy for users to use", b: "It does not need any tables", c: "It has high performance", d: "It is reliable for managing data" },
    explanation: "MySQL is popular because it is easy to use, high performing and reliable. Data in MySQL is still kept in tables.",
  },
  "f5-2.1.7-q13": {
    prompt: "Put the phpMyAdmin steps in order to build the `koperasi` database, create the table `BARANG` and fill in its data.",
    steps: { s1: "Click the Databases tab", s2: "Type the name koperasi and click the Create button", s3: "Click the name of the koperasi database", s4: "Click the SQL tab and run CREATE TABLE BARANG", s5: "Run INSERT INTO BARANG" },
    explanation: "The database is created first, then chosen so that the table goes to the right place. Data can be entered only after the table exists.",
  },
  "f5-2.1.7-q14": {
    prompt: "The keys of the table below are `NoMurid` and `NoKursus`. When forming 2NF, which attribute stays with both keys?",
    options: { c: "`NamaMurid` and `NamaKursus`" },
    explanation: "Markah depends on both the student and the course. NamaMurid depends only on NoMurid and NamaKursus only on NoKursus, so both move to other tables.",
  },
  "f5-2.1.7-q15": {
    prompt: "In `PEKERJA (NoPekerja, Nama, KodJabatan, NamaJabatan)`, `NamaJabatan` depends on `KodJabatan`. Which 3NF schema is correct?",
    explanation: "Non-key attributes that depend on each other are split into a new table. KodJabatan stays in PEKERJA as a foreign key so that the two tables are still linked.",
  },
  "f5-2.1.7-q16": {
    prompt: "Put the SQL statements in order so that the last display shows book `B01` with the price 25.",
    explanation: "The table must exist before a record is entered, and the record must exist before it is updated. SELECT runs last to show the new price.",
  },
  "f5-2.1.7-q17": {
    prompt: "A club gives you a form whose table is still in 0NF. What is the first step before the database is built?",
    options: { a: "Run aggregate functions on the form", b: "Enter the form data with INSERT INTO", c: "Produce a normalised relational schema", d: "Export the form as a backup file" },
    explanation: "A 0NF table has repeated data. A normalised relational schema is produced first, and only then are the database and tables created.",
  },
  "f5-3.1-b01": {
    prompt: "Key 1: Separate each of the following statements into **Characteristic/Task of Client-side Scripting (JavaScript)** or **Limitation/Not a Task of Client-side Scripting**.",
    buckets: { boleh: "Task of a Client-side Scripting Language", tidak: "Not a Task of Client-side Scripting" },
    cards: { c1: "Validating the user's form input in the web browser quickly", c2: "Updating the total price in a shopping cart when the item quantity changes", c3: "Directly accessing the main database located on the web server computer", c4: "Modifying internal system files stored on the web server computer", c5: "Loaded by implicit embedding through <script src=\"myScript.js\"></script>" },
    explanation: "Client-side scripting processes interaction and input validation in the user's browser quickly, but cannot directly access the server's database or file system.",
  },
  "f5-3.1-b02": {
    prompt: "Key 2: Match each JavaScript algorithm or concept in Chapter 3.1 with its main mechanism.",
    pairs: { p1: { left: "Bubble sort", right: "Compares pairs of adjacent elements and swaps their positions if they are in the wrong order" }, p2: { left: "Selection sort", right: "Finds the index of the smallest element (min) in the rest of the list before swapping positions" }, p3: { left: "Binary search", right: "Checks the element at indeksTengah in a sorted list and halves the search range" }, p4: { left: "Queue (FIFO)", right: "Inserts new data and removes the earliest value using push() & shift()" }, p5: { right: "A collection of ready-made functions that are called without having to rewrite their internal algorithms" } },
    explanation: "Each algorithm has a unique characteristic: bubble sort compares adjacent neighbours, selection sort tracks the index `min`, binary search halves a sorted list, and a queue follows the FIFO principle.",
  },
  "f5-3.1-b03": {
    prompt: "Key 3: The **selection sort (*selection sort*)** program below should sort the list `pensil` in ascending order into `[1, 1, 2, 3, 3]`, but it displays `[1, 1, 1, 1, 1]`. Press the line that has the logic error.",
    explanation: "On line 9, `pensil[i] = pensil[min]` overwrites the original value of `pensil[i]` before that value has been copied to `pensil[min]`, so both positions receive the smallest value and the list becomes `[1, 1, 1, 1, 1]`. The correct swap needs a temporary variable: `sementara = pensil[i]; pensil[i] = pensil[min]; pensil[min] = sementara;`.",
  },
  "f5-3.1-b04": {
    prompt: "Key 4: The interactive program below should calculate and display the average price using the **function** `KiraPurata()`, but it displays `undefined`. Press the line that has the mistake.",
    lines: { "0": "<button onclick=\"papar()\">Calculate Average</button>" },
    explanation: "The function `KiraPurata()` calculates `purata` correctly on line 8, but line 9 `return;` does not return any value, so the function returns `undefined`. Line 9 should be `return purata;` so that `document.write(KiraPurata([10, 20, 30]))` displays the value `20`.",
  },
  "f5-3.1-b05": {
    prompt: "Key 5: Trace the complete program below, which combines a constant, an array, a `for` loop, a selection condition, and a function. What value is displayed?",
    explanation: "The condition `senarai[i] >= 50` is met by four marks: `65`, `80`, `50` (because `>=` includes `50`), and `91`. The function returns `4`.",
  },
  "f5-3.1-b06": {
    prompt: "Key 6: Trace the following binary search (*binary search*). How many times is the body of the `while` loop run until `noCarian` is found?",
    explanation: "At first `indeksAwal = 0, indeksAkhir = 4, indeksTengah = 2` (`data[2] = 96 != 186`). In round 1 (`kiraanGelung = 1`), because `96 < 186`, `indeksAwal` becomes `3`, and `indeksTengah = Math.floor((4 + 3) / 2) = 3`. Now `data[3] == 186`, so the `while` condition is `false` and the loop ends after `1` iteration.",
  },
  "f5-3.1-b07": {
    prompt: "Key 7: Trace the combination of queue operations (*queue*) and the `math.js` library below. What final output is printed?",
    explanation: "Following the FIFO principle `push` + `shift`, `pertama = 9` and `kedua = 4`. The value of `math.sqrt(9)` is `3`, and `math.pow(3, 4)` is `3⁴ = 81`.",
  },
  "f5-3.1-b08": {
    prompt: "Key 8: Rearrange the lines of code to form the function `cariMaksimum(senarai)`, which returns the largest value in an array of positive numbers.",
    explanation: "The function starts with `maks = -1`, loops from index `0` to `bil - 1` to update `maks` every time `senarai[i] > maks`, and finally returns `maks` using `return`.",
  },
  "f5-3.1-b09": {
    prompt: "Key 9: Choose the **THREE** statements that are **TRUE** about arrays, constants and control structures in JavaScript.",
    options: { a: "The first index of an array is 0 and the last index is namaTatasusunan.length - 1", b: "A do...while loop runs its block of statements at least once even if the initial condition is false", c: "The const keyword declares a constant whose value cannot be changed while the program runs", d: "The continue keyword ends the whole for loop immediately, like break", e: "The prompt() box automatically returns an integer value without needing parseInt()" },
    explanation: "JavaScript arrays are zero-indexed (`0` to `length - 1`), `do...while` checks the condition after the first iteration, and `const` sets a fixed constant.",
  },
  "f5-3.1-b10": {
    prompt: "Key 10: Based on the `MAJLISMAKAN` procedure in Question 6 of Reinforcement Exercise 3.1, what total cost (`jumlahKos`) is displayed when `MAJLISMAKAN(\"Akuan Sdn Bhd\", 2, 220);` is called?",
    explanation: "The parameter `menu` has the value `2` (Ayam, chicken), which sets `kos = 20.00`. With `bilTetamu = 220`, the value `jumlahKos = 20.00 * 220 = 4400` is printed directly by `document.write()` inside the procedure. The value `3300` results if the price of menu 1 (`15.00`) is used.",
  },
  "f5-3.1-b11": {
    prompt: "Key 11: A school club registration form needs an immediate check that the identity card number field contains exactly 12 digits as soon as the student presses the **Semak** (Check) button, before any data is sent to the server. Which approach is the most efficient?",
    options: { a: "A client-side JavaScript function is called through onclick to check the .length of the input and display window.alert() if it is not 12", b: "Using only CSS <style> to count the number of digits in the field and display an error dialogue box to the student", c: "Writing static HTML code without any scripting language because the <p> tag can validate the length of the text entered", d: "Sending the form to the server first, then a server script checks the length of the identity card number and returns an error page" },
    explanation: "Immediate form input validation in the web browser using a client-side JavaScript function and the `onclick` event gives fast feedback without burdening the server computer. A check by a server script only happens after the data is sent, so it does not meet the condition in the question, while CSS and static HTML cannot count the length of the input.",
  },
  "f5-3.1-b12": {
    prompt: "Kunci 12: Arrange the flow of communication between the user, the web browser and the web server when a dynamic web page is opened.",
    steps: { s1: "The computer user types a URL in the web browser", s2: "The web browser forwards the URL to the web server", s3: "The web server runs the server scripting language", s4: "The web server sends the web page to the browser", s5: "The browser translates the HTML and runs the client script" },
    explanation: "The server script runs on the server before the web page is sent. The client script runs in the browser after the web page is received.",
  },
  "f5-3.1-b13": {
    prompt: "Kunci 13: Match each part of the code with its use in client web programming.",
    pairs: { p1: { right: "Declares a value that cannot change" }, p2: { right: "Returns a value from a function to its caller" }, p3: { right: "Sets the .js file loaded by the <script> tag" }, p4: { right: "Gets the remainder of a division" }, p5: { right: "Takes input from the user" }, p6: { right: "Runs an instruction after a button is clicked" } },
    explanation: "`const` is for constants, `return` is for function values, `src` is for the script source and `%` is for modulus. `prompt()` takes input, while `onclick` links a button click to an instruction.",
  },
  "f5-3.1-b14": {
    prompt: "Kunci 14: Sort each piece of code or flowchart into the control structure **sequence**, **selection** or **repetition**.",
    buckets: { jujukan: "Sequence", pilihan: "Selection", ulangan: "Repetition" },
    cards: { c4: "A flowchart with an arrow that goes back to the condition", c5: "A flowchart in one straight line without any condition", c6: "A flowchart with TRUE and FALSE branches that meet before End" },
    explanation: "Sequence runs statements one by one without a condition. Selection picks one branch based on a condition, while repetition goes back to the condition so that the same block runs again.",
  },
  "f5-3.1-b15": {
    prompt: "Kunci 15: The function `cariMinimum()` should return the lowest price, which is `7`, but it returns `-1`. Tap the line that has the mistake.",
    explanation: "To find the minimum, the starting value must be very high, for example 999. With a starting value of -1, no price is smaller than it, so `min` never changes.",
  },
  "f5-3.1-b16": {
    prompt: "Kunci 16: The function `kiraGenap()` should count the **even** numbers in the array, which is `4`, but it returns `2`. Tap the line that has the mistake.",
    explanation: "An even number has remainder 0 when divided by 2, so the condition is `no[i] % 2 == 0`. The condition `== 1` counts odd numbers, which are 7 and 3.",
  },
  "f5-3.1-b17": {
    prompt: "Kunci 17: A shop adds a delivery charge to cheap items. Trace the program below. What total payment is shown?",
    explanation: "The price 10 does not reach 20, so the charge 5 is added to make 15. The prices 25 and 40 are added without a charge, so 15 + 25 + 40 = 80.",
  },
  "f5-3.1-b18": {
    prompt: "Kunci 18: A club system has two tasks.\n\n**Task 1**: Serve applications in the order they arrive.\n**Task 2**: Find one member number in a sorted list of 5000 numbers.\n\nWhich method suits each task best?",
    options: { b: "Task 1: queue; Task 2: binary search", a: "Task 1: binary search; Task 2: queue", c: "Task 1: bubble sort; Task 2: selection sort", d: "Task 1: maximum value; Task 2: mean value" },
    explanation: "A *queue* follows FIFO, so the application that arrives first is served first. Binary search suits a large amount of data that is already sorted.",
  },
  "f5-3.1-b19": {
    prompt: "Kunci 19: What happens after the user clicks the **Kira** (Calculate) button below?",
    options: { b: "A pop-up box shows 11", a: "A pop-up box shows -7", c: "A new page shows 11", d: "A new page shows -7" },
    explanation: "The button click calls `papar()`. `harga[1]` is 15 and `harga[2]` is 4, so `window.alert()` shows 11 in a pop-up box.",
  },
  "f5-3.1-b20": {
    prompt: "Kunci 20: Study the program below. Choose ALL the statements that are true.",
    options: { a: "The value shown is 31", b: "The value shown is 124", c: "kiraPurata() is a function because it returns a value", d: "suhu in the calling statement is an actual parameter", e: "no in the brackets of the definition is an actual parameter" },
    explanation: "The total of the temperatures is 124 and there are 4 of them, so the mean is 31. `return` makes `kiraPurata()` a function, `suhu` is the actual parameter and `no` is the formal parameter.",
  },
  "f5-3.1.1-q01": {
    prompt: "Separate each of the following statements or code according to the correct web technology role.",
    buckets: { html: "HTML (Structure)", css: "CSS (Presentation Style)", js: "JavaScript (Client Scripting)" },
    cards: { c1: "Defines the structure of a web document using pairs of start tags and close tags", c2: "Sets the heading text colour using the block <style> h1 { color: blue; } </style>", c3: "Validates the user's form input in the web browser before the data is sent", c4: "Recalculates the total price in a shopping cart automatically when the quantity changes", c5: "Arranges text, audio, video and link <a href=\"...\"> elements so that they are easy to read", c6: "Is an extension language to HTML for changing the appearance of a web page" },
    explanation: "HTML defines the structure of the document content, CSS controls the style and visual presentation, while JavaScript processes user interaction dynamically in the web browser.",
  },
  "f5-3.1.1-q02": {
    prompt: "Categorise each of the following web development tasks according to whether it is carried out by a Client-side Scripting Language or a Server-side Scripting Language.",
    buckets: { klien: "Client-side Scripting Language", pelayan: "Server-side Scripting Language" },
    cards: { c1: "Runs at the front end by the web browser on the user's computer", c2: "Accesses and updates records in a database on the server computer", c3: "Changes the font type or background colour of a web page instantly without contacting the server", c4: "Directly accesses the file system stored in the web server", c5: "Checks for form fields left empty instantly in the browser before the form is sent", c6: "Works at the back end using languages such as PHP or ASP" },
    explanation: "Client-side scripting (such as JavaScript) runs in the user's browser for fast response, while access to the server's database and file system needs server-side scripting (such as PHP or ASP).",
  },
  "f5-3.1.1-q03": {
    prompt: "Separate the following characteristics of writing JavaScript code into the Explicit Embedding or Implicit Embedding method.",
    cards: { c1: "JavaScript code is written directly together with the HTML code in an .html file", c2: "JavaScript code is stored in a separate file with the extension .js, such as myScript.js", c3: "Refers to an external script file using <script src=\"myScript.js\"></script>", c4: "Writes <script> document.write(\"5\"); </script> directly in the <body> element", c5: "Makes it easy for a subprogram such as f1() in one .js file to be called by several HTML pages" },
    explanation: "Explicit embedding embeds JavaScript statements directly in the HTML document, while implicit embedding separates the code into a `.js` file that is linked through the `src` attribute.",
  },
  "f5-3.1.1-q04": {
    prompt: "Classify the following statements as characteristics of a Static Web Page or a Dynamic Web Page according to Table 3.1.1 in the textbook.",
    buckets: { statik: "Static Web Page", dinamik: "Dynamic Web Page" },
    cards: { c1: "Built using HTML code only, without scripting", c2: "The displayed content is fixed according to the HTML tags written", c3: "The displayed content can be called from a database or change according to user actions", c4: "Example: a page that only displays fixed background information about an organisation", c5: "Example: a list of upcoming activities on the home page that changes according to the calendar date" },
    explanation: "A static web page only displays fixed content according to the HTML tags, while a dynamic web page displays content that changes based on a database or user interaction.",
  },
  "f5-3.1.1-q05": {
    prompt: "Separate the following client/server architecture components into their categories.",
    buckets: { klien: "Client-side Component / Concept", pelayan: "Server-side & Database Component" },
    cards: { c1: "Web browser on the user's smartphone or laptop", c2: "Interprets HTML content and runs the downloaded JavaScript scripts", c3: "Web server application that processes URL requests and sends specific pages", c4: "Central database that stores user records permanently" },
    explanation: "The client uses a web browser to request pages and run client scripts, while the web server and database process requests on the server side.",
  },
  "f5-3.1.1-q06": {
    prompt: "Which pair of HTML tags must be used to write JavaScript code in an HTML document?",
    options: { a: "<script> and </script>", b: "<style> and </style>", c: "<javascript> and </javascript>", d: "<code src=\"js\"> and </code>" },
    explanation: "JavaScript code in an HTML document is always placed between the start tag `<script>` and the close tag `</script>`.",
  },
  "f5-3.1.1-q07": {
    prompt: "Why are tasks carried out by a client-side scripting language on a web page faster than server-side scripting?",
    options: { a: "Because the code is processed directly by the browser on the client computer without waiting for the server", b: "Because the web server has a direct connection to a local database on the user's computer", c: "Because JavaScript code is compiled by CSS before being sent to the server", d: "Because the web page no longer needs any HTML tags to be displayed" },
    explanation: "Client-side scripting is run directly by the web browser after the page is downloaded to the client computer, which gives an immediate response without waiting for server processing.",
  },
  "f5-3.1.1-q08": {
    prompt: "A web developer stores the subprogram `f1()` in the external file `myScript.js`. Which HTML line is correct for linking that file using the *implicit embedding* method?",
    explanation: "For the implicit embedding method, an external file with the extension `.js` is referenced using the `src` attribute in the `<script>` tag, that is `<script src=\"myScript.js\"></script>`.",
  },
  "f5-3.1.1-q09": {
    prompt: "In the HTML element `<a href=\"www.google.com\">Ini adalah contoh pautan</a>`, the parts `href` and `\"www.google.com\"` are known respectively as...",
    options: { a: "Attribute name and attribute value", b: "Start tag and close tag", c: "JavaScript variable and constant", d: "Attribute value and attribute name" },
    explanation: "An attribute in an HTML start tag consists of two parts, the attribute name (`href`) and the attribute value (`\"www.google.com\"`).",
  },
  "f5-3.1.1-q10": {
    prompt: "Which of the following tasks can **NOT** be carried out by a client-side scripting language alone?",
    options: { a: "Updating customer order records in a database on the web server", b: "Calculating the change in the total price of items in a shopping cart when the quantity is changed", c: "Checking whether the e-mail address typed by the user in a form contains the '@' character", d: "Changing the page background colour when the user presses the theme button" },
    explanation: "Tasks that involve the database or file system on the web server side cannot be carried out by client-side scripting, for the sake of security and the client/server architecture.",
  },
  "f5-3.1.1-q11": {
    prompt: "What is **HTML** (Hypertext Markup Language)?",
    options: { b: "The standard markup language for designing web pages", a: "A scripting language run only by the web server", c: "A graphical program used to surf the Internet", d: "A place that stores the data the client asks for" },
    explanation: "HTML is the standard markup language web designers use to design web pages. The program for surfing the web is the browser, and the place that stores data is the database.",
  },
  "f5-3.1.1-q12": {
    prompt: "In the HTML element below, what is `href=\"https://www.mohe.gov.my/en/\"` and where is it placed?",
    options: { d: "An attribute that gives extra information, inside the start tag", a: "An attribute that gives extra information, inside the close tag", b: "The content shown to visitors, between the two tags", c: "A closing tag that ends the element, at the end of the line" },
    explanation: "An attribute holds extra information about an HTML element and is usually placed in the start tag. The content shown here is the text Laman Web KPT Malaysia.",
  },
  "f5-3.1.1-q13": {
    prompt: "Which situation shows **interaction** between a client and a web page?",
    options: { a: "A user asks for a bus timetable from a web page", b: "A web designer changes the heading colour with CSS", c: "An administrator deletes old files on their own computer", d: "A technician installs network cables in an office" },
    explanation: "Interaction means a request to get some information from a web page. Asking a web page for a bus timetable is such a request.",
  },
  "f5-3.1.1-q14": {
    prompt: "A shop owner wants to update the content of the shop's web page easily every day. Which web page is suitable?",
    options: { c: "A dynamic web page, built with server scripting", a: "A static web page, built with HTML only", b: "A dynamic web page, built with HTML only and no script", d: "A static web page, built with server scripting" },
    explanation: "A dynamic web page is built with server scripting such as ASP or PHP. The owner can update its content easily.",
  },
  "f5-3.1.1-q15": {
    prompt: "What is the name for a small program that runs based on the user's interaction with a web page?",
    options: { d: "Scripting", a: "Database", b: "Attribute value" },
    explanation: "Scripting is a small program that runs based on the user's interaction with a web page. It is found on the client side and on the server side.",
  },
  "f5-3.1.1-q16": {
    prompt: "A user types a URL in the web browser. What is the correct order after that?\n\n**P**: The server runs the server script\n**Q**: The browser forwards the URL to the server\n**R**: The browser runs the client script\n**S**: The server sends the web page to the browser",
    explanation: "The browser forwards the URL (Q), the server runs the server script (P), the server sends the web page (S), and finally the browser runs the client script (R) so that the user can read the page.",
  },
  "f5-3.1.1-q17": {
    prompt: "Sort each statement into an **advantage** of client scripting languages or **not** an advantage.",
    buckets: { ya: "Advantage", tidak: "Not an advantage" },
    cards: { c1: "Web pages become more interactive", c2: "Web developers can decide the design and features of the web page", c3: "Web usability improves for browsers that support many client scripting languages", c4: "Can reach system files on the web server", c5: "Can update the database on the server side", c6: "Every task must be sent to the server first" },
    explanation: "Client scripting makes web pages more interactive, lets developers control the design and improves web usability. It cannot reach the server's database or system files, and its tasks do not involve the server.",
  },
  "f5-3.1.1-q18": {
    prompt: "An HTML file has no script in it. What does the web browser do?",
    options: { c: "It builds the web page from that HTML code", a: "It asks the server to write the missing script", b: "It shows an error message because a script is required", d: "It changes the HTML code into a .js file" },
    explanation: "A script is not required. If the HTML has no script, the browser builds the web page from the HTML code alone.",
  },
  "f5-3.1.1-q19": {
    prompt: "Who does each of these actions when a web page is opened?",
    buckets: { pengguna: "Computer user", pelayar: "Web browser", pelayan: "Web server" },
    cards: { c1: "Types the URL of the web page", c2: "Forwards the URL to be processed", c3: "Runs the server scripting language", c4: "Sends the specific web page based on the URL", c5: "Translates the HTML content it receives", c6: "Runs the client script on that web page" },
    explanation: "The user types the URL and the browser forwards it. The server runs the server script and sends the web page, then the browser translates the HTML and runs the client script.",
  },
  "f5-3.1.2-q01": {
    prompt: "Arrange the flowchart steps for the **ascending bubble sort (*bubble sort*)** algorithm for the list `no = [5, 1, 4, 3, 2]`.",
    steps: { s1: "Start & set no = [5, 1, 4, 3, 2], bilNombor = no.length, sementara = no[0]", s2: "Set the outer loop i = 0 and test the condition i < bilNombor - 1?", s3: "If TRUE, set the inner loop j = 0 and test the condition j < bilNombor - i - 1?", s4: "Compare adjacent elements: is no[j] > no[j + 1]?", s5: "If TRUE, swap the positions: sementara = no[j], no[j] = no[j + 1], no[j + 1] = sementara", s6: "Update j = j + 1 (and i = i + 1 after the inner loop ends), then display no & End" },
    explanation: "The bubble sort flowchart starts the outer loop `i`, followed by the inner loop `j`, which compares adjacent pairs `no[j] > no[j+1]` and swaps the positions using `sementara`.",
  },
  "f5-3.1.2-q02": {
    prompt: "Arrange the flowchart steps for the **ascending selection sort (*selection sort*)** algorithm for the list `tinggi = [6, 7, 7, 6, 5, 6]`.",
    steps: { s1: "Start & set tinggi = [6, 7, 7, 6, 5, 6] and bilKetinggian = tinggi.length", s2: "Start the outer loop i = 0; while i < bilKetinggian - 1, set the initial smallest index min = i", s3: "Start the inner loop j = i + 1; while j < bilKetinggian, test the condition tinggi[j] < tinggi[min]?", s4: "If the comparison condition is TRUE, update the index of the smallest value min = j", s5: "After the inner loop ends, test min != i? If TRUE, swap tinggi[i] with tinggi[min] using sementara", s6: "Add i = i + 1 until the outer loop ends, then display the list tinggi & End" },
    explanation: "In selection sort, the smallest index `min = i` is set first, the inner loop finds the smallest element in the rest of the list (`min = j`), and the positions are swapped only once per outer pass if `min != i`.",
  },
  "f5-3.1.2-q03": {
    prompt: "Arrange the flowchart flow for a **binary search (*binary search*)** looking for `noCarian = 2` in the sorted list `no = [1, 2, 3, 4, 5]`.",
    steps: { s1: "Start & set no = [1, 2, 3, 4, 5], noCarian = 2, indeksAwal = 0, indeksAkhir = no.length - 1", s2: "Calculate indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2)", s3: "Test the loop condition: no[indeksTengah] != noCarian && indeksAwal < indeksAkhir?", s4: "If no[indeksTengah] > noCarian, change indeksAkhir = indeksTengah - 1; if smaller, change indeksAwal = indeksTengah + 1", s5: "Recalculate indeksTengah = Math.floor((indeksAkhir + indeksAwal) / 2) and repeat the loop check", s6: "When the loop ends, test no[indeksTengah] == noCarian? If TRUE, display \"Jumpa\" & End" },
    explanation: "Binary search finds the middle index first, narrows the search range by half (`indeksAkhir` or `indeksAwal`), and recalculates `indeksTengah` at the end of each `while` iteration.",
  },
  "f5-3.1.2-q04": {
    prompt: "Arrange the flowchart steps to calculate the **average (*mean*)** using a `do...while` loop as in Example 13 of the textbook.",
    steps: { s1: "Start & give the initial values pembilang = 0, ulang = false, jumlah = 0, purata = 0", s2: "Display the prompt box \"Masukkan satu nombor:\" and store the integer in no", s3: "Update pembilang = pembilang + 1 and jumlah = jumlah + no", s4: "Display the confirm box \"Ulang sekali lagi?\" and store the Boolean answer in ulang", s5: "Test the condition ulang == true? If TRUE, go back and ask for the next number input", s6: "If FALSE, calculate purata = jumlah / pembilang, display purata & End" },
    explanation: "For calculating the mean interactively with `do...while`, the variables `pembilang` and `jumlah` are initialised to `0`, updated for each input, and `purata = jumlah / pembilang` is calculated after the user chooses Cancel (`ulang == false`). The updates of `pembilang` and `jumlah` can be done before or after the confirm box because both happen before the condition `ulang` is tested.",
  },
  "f5-3.1.2-q05": {
    prompt: "Arrange the flowchart steps for the **queue (*queue*)** operation using the subprograms `push()` and `shift()` as in Example 15.",
    steps: { s1: "Start & declare the empty queue queueNo = []", s2: "Set noBaru = 5 and add it to the back of the queue with queueNo.push(noBaru)", s3: "Add the next values noBaru = -1 and noBaru = 12 using queueNo.push(noBaru)", s4: "Display the current list in queueNo, which is 5, -1, 12", s5: "Remove the earliest value from the front of the queue with noKeluar = queueNo.shift()", s6: "Display the value of noKeluar (5) and the remaining list queueNo (-1, 12) & End" },
    explanation: "In a FIFO queue structure using `push()` and `shift()`, data is added from the back one by one and the earliest value (`5`) is removed from the front using `shift()`.",
  },
  "f5-3.1.2-q06": {
    prompt: "What is the main condition that a data list **must** meet before the binary search algorithm (*binary search*) can be run on it?",
    options: { a: "The elements in the list must already be sorted first", b: "The number of elements in the list must be an odd number only", c: "All elements must consist of positive whole numbers only", d: "The initial value of indeksAkhir must be set to 999" },
    explanation: "Binary search compares the target value with the middle element to discard half of the list; this method is only valid if the data has been sorted in ascending or descending order.",
  },
  "f5-3.1.2-q07": {
    prompt: "In the bubble sort flowchart for `kodBuku = [110, 102, 105, 101, 100]`, which comparison condition is used to arrange the list in **descending order**?",
    explanation: "For descending order (large to small), positions are swapped when the element on the left is smaller than the element on its right (`kodBuku[j] < kodBuku[j + 1]`).",
  },
  "f5-3.1.2-q08": {
    prompt: "The queue data structure (*queue*) operates according to the **FIFO** principle. What is the meaning of FIFO and the correct pair of JavaScript functions to implement it?",
    options: { a: "First-In, First-Out; using the pair push() & shift() or unshift() & pop()", b: "First-In, First-Out; using the pair push() & pop() at the same end", c: "First-In, Final-Out; using the pair unshift() & shift() at the front only", d: "Fast-In, Fast-Out; using the pair Math.floor() & length" },
    explanation: "FIFO means the earliest value inserted will be removed first (like bank queue numbers). It is implemented either by entering at the back and leaving from the front (`push` + `shift`) or by entering at the front and leaving from the back (`unshift` + `pop`).",
  },
  "f5-3.1.2-q09": {
    prompt: "In the flowchart for finding the lightest bag weight for `berat = [3, 3, 2, 5, 4, 5]` (Example 12), why is `beratPalingRingan` given the initial value `999` and not `0`?",
    options: { a: "Because no positive weight is less than 0, so the minimum value would stay 0", b: "Because JavaScript requires all array variables to start with 999", c: "Because 999 sets the maximum number of iterations allowed for the for loop in the flowchart", d: "So that the comparison berat[i] > beratPalingRingan is always true" },
    explanation: "To find the minimum value with the condition `berat[i] < beratPalingRingan`, the initial value must be a high number (such as `999`) so that the first element (`3`) replaces the initial value straight away. If the initial value is `0`, no positive weight is less than `0`, so the answer wrongly stays `0`. The value `999` is not a loop limit and not a JavaScript requirement.",
  },
  "f5-3.1.2-q10": {
    prompt: "What is the main limitation of implementing the *queue* operation using array functions such as `shift()` in JavaScript according to the textbook?",
    options: { a: "Less efficient for a large queue because all the remaining elements must be shifted every time shift() is called", b: "The shift() function can only remove Boolean elements and does not support String or number elements", c: "The shift() function needs a server database connection every time it is called", d: "The array must be sorted with bubble sort first before shift() can remove the front element" },
    explanation: "Because the queue is implemented on top of an array (array), removing the front element with `shift()` forces all the other elements to shift their indexes, which is less efficient for a large queue. `shift()` can remove elements of any data type, runs in the browser without a database, and does not need the array to be sorted.",
  },
  "f5-3.1.2-q11": {
    prompt: "A library sorts the list of its 200 members by alphabet. Why is this sorting useful?",
    options: { b: "Searching is easier and the display is neater", a: "The number of names in the list becomes smaller", c: "Repeated names are removed from the list", d: "All the names change into number data" },
    explanation: "A list is sorted to make searching easier and the display neater. Sorting changes only the order, not the number of items or their data type.",
  },
  "f5-3.1.2-q12": {
    prompt: "A student has just started to learn sorting algorithms. What is the **advantage** of bubble sort for this student?",
    options: { b: "It is easier to build and easier to understand", a: "It does not need to compare any items", c: "It is the best choice for very large lists", d: "It can sort without swapping any items" },
    explanation: "The advantage of bubble sort is that its algorithm is easier to build and understand. It still compares items one by one, so it does not suit large lists.",
  },
  "f5-3.1.2-q13": {
    prompt: "Which situation suits bubble sort best?",
    options: { d: "Arranging eight books on a small shelf", a: "Arranging millions of customer records of a bank", b: "Arranging the data of everyone in a country", c: "Arranging all the orders of a large online shop" },
    explanation: "Bubble sort compares items one by one to the end of the list. So it suits a small number of items and learning, not large real applications.",
  },
  "f5-3.1.2-q14": {
    prompt: "A teacher wants to line up 12 students by height in class. Why does selection sort suit this?",
    options: { a: "The number of items to sort is small", b: "The list of heights is already sorted", c: "The heights are Boolean data", d: "Selection sort does not need to compare items" },
    explanation: "Selection sort suits a small number of items, for example lining up the students of one class by height. It still compares items.",
  },
  "f5-3.1.2-q15": {
    prompt: "Selection sort is used to arrange marks in **descending** order. Which item is each referred item compared with?",
    options: { c: "The largest item, to see if the referred item is smaller", a: "The smallest item, to see if the referred item is larger", b: "The middle item, to see if its value equals the referred item", d: "The item next to it, to see if both are even" },
    explanation: "For descending order, the referred item is compared with the **largest** item so that large values come first. Comparing with the smallest item is used for ascending order.",
  },
  "f5-3.1.2-q16": {
    prompt: "Which statement describes a queue correctly?",
    options: { d: "A linear data structure that keeps values in an orderly way", a: "A control structure that repeats a block of code a few times", b: "An algorithm that arranges values in ascending order", c: "An operator that joins two Boolean conditions" },
    explanation: "A queue is a linear data structure, which keeps values in memory in an orderly way. It stores values in the order they arrive and does not sort them.",
  },
  "f5-3.1.2-q17": {
    prompt: "At a clinic, a new patient's name is put into a queue. Then the earliest patient's name is removed from the queue because the patient has been called. What are the names of these two operations, in order?",
    options: { a: "enqueue, then dequeue", b: "dequeue, then enqueue", c: "enqueue, then enqueue", d: "dequeue, then dequeue" },
    explanation: "`enqueue` puts data into a queue, while `dequeue` removes old data from a queue.",
  },
  "f5-3.1.2-q18": {
    prompt: "What is the **advantage** of using the functions `push()`, `shift()`, `unshift()` and `pop()` to carry out a queue?",
    options: { c: "Easy to use by simply calling the function", a: "Very suitable for a queue with many values", b: "Other values do not move when shift() is called", d: "The last value in is taken out first" },
    explanation: "These four functions are easy to use because the programmer only calls them. Their limit is that values must move each time `shift()` is called, so they do not suit a large queue.",
  },
  "f5-3.1.2-q19": {
    prompt: "Arrange the flowchart steps to find the **maximum** temperature in the list `suhu = [31, 35, 29]`.",
    steps: { s1: "Start, set suhu = [31, 35, 29], suhuMaks = -1 and i = 0", s2: "Test the loop condition: i < suhu.length?", s3: "If TRUE, compare: suhu[i] > suhuMaks?", s4: "If it is larger, set suhuMaks = suhu[i]", s5: "Set i = i + 1 and go back to the loop condition", s6: "When the loop condition is FALSE, show suhuMaks and End" },
    explanation: "A low starting value (-1) is given first. Each temperature is compared with `suhuMaks`, and the final result 35 is shown only after every temperature has been read.",
  },
  "f5-3.1.2-q20": {
    prompt: "Arrange the flowchart steps for a queue that uses `unshift()` and `pop()`. Ali arrives first, followed by Bala, then the first person is served.",
    steps: { s1: "Start and set an empty queue: barisan = []", s2: "Run barisan.unshift(\"Ali\")", s3: "Run barisan.unshift(\"Bala\")", s4: "Show barisan: Bala, Ali", s5: "Run namaKeluar = barisan.pop()", s6: "Show namaKeluar: Ali, then End" },
    explanation: "`unshift()` puts names in from the front, so Ali, who came first, is at the back. `pop()` takes out the name at the back, which is Ali, following FIFO.",
  },
  "f5-3.1.2-q21": {
    prompt: "The data to be sorted is too large to fit in memory. Which type of sorting is used?",
    options: { b: "External sort", a: "Internal sort", c: "Binary search", d: "Queue" },
    explanation: "Internal sort is used when the data fits in memory. If the data is too large, external sort is used.",
  },
  "f5-3.1.3-q01": {
    prompt: "Trace the following program for finding the maximum value. What is the final value displayed?",
    explanation: "`jarakTerpanjang` starts at `-1`, changes to `10` at `i = 0`, stays `10` for `8` and `8`, is updated to `12` at `i = 3`, and stays `12` after comparing `5`.",
  },
  "f5-3.1.3-q02": {
    prompt: "Trace the following program for finding the minimum value. What output is printed by `document.write(noMinimum)`?",
    explanation: "`noMinimum` changes from `999` to `5` (`i = 0`), then to `-1` (`i = 1`). No later element is smaller than `-1`, so `-1` is displayed.",
  },
  "f5-3.1.3-q03": {
    prompt: "Trace the collecting of `String` values in the following queue structure (*queue*). What is the name of the patient stored in `namaKeluar`?",
    explanation: "Each `unshift()` call inserts a name from the front, making the array order `[\"Ah Chong\", \"Ramasamy\", \"Siti Maimunah\"]`. The `pop()` function removes the element at the very back (the earliest to enter), which is `\"Siti Maimunah\"`.",
  },
  "f5-3.1.3-q04": {
    prompt: "Trace the following binary search (*binary search*). What is the **first** value of `indeksTengah` calculated on line 4?",
    explanation: "The array `no` has 7 elements (`no.length = 7`), so `indeksAkhir = 7 - 1 = 6`. The value of `Math.floor((6 + 0) / 2)` is `Math.floor(3)`, which is `3` (referring to the value `48`).",
  },
  "f5-3.1.3-q05": {
    prompt: "The following `String` list is sorted in ascending alphabetical order using selection sort (*selection sort*). What is the value of `namaPesakit[0]` after the whole loop is complete?",
    explanation: "String comparison `<` in JavaScript orders alphabetically (ASCII): `\"Ah Chong\"` comes before `\"Ramasamy\"` and `\"Siti Aminah\"`, so `namaPesakit[0]` becomes `\"Ah Chong\"`.",
  },
  "f5-3.1.3-q06": {
    prompt: "Trace the following program that calculates the average (*mean*) with the constant `BIL_NEGERI`. What output is displayed?",
    explanation: "The total number of cases is `100 + 200 + 150 + 350 = 800`. Divided by the constant `BIL_NEGERI` (`4`), the value of `purata` is `800 / 4 = 200`.",
  },
  "f5-3.1.3-q07": {
    prompt: "Trace the queue operation (*queue*) for the following decimal numbers. After `shift()` is called once, what is the value at the first index `queueNo[0]`?",
    explanation: "Before `shift()`, the queue is `[5.5, -1.3, 12.95]`. The `shift()` call removes `5.5` from the front, causing `-1.3` to shift to index `0` (`queueNo[0] = -1.3`).",
  },
  "f5-3.1.3-q08": {
    prompt: "Which JavaScript keyword is used to declare a **constant** such as the value of pi (`3.142`) that cannot change while the program runs?",
    explanation: "According to the KSSM textbook Chapter 3.1.3, the keyword `const` is used in JavaScript to refer to a constant whose value is fixed and cannot be changed.",
  },
  "f5-3.1.3-q09": {
    prompt: "In the program for calculating the average (Example 13), the statement `no = parseInt(prompt(\"Masukkan satu nombor:\"));` is used. What is the purpose of the `parseInt()` function there?",
    options: { a: "To convert the string from the prompt box to an integer so that jumlah + no adds the numbers", b: "To open the OK and Cancel confirmation window to decide whether the do...while loop is repeated", c: "To make the variable no a constant so that its value cannot be changed in the loop", d: "To sort the numbers entered in ascending order before they are stored in no" },
    explanation: "The `prompt()` box always returns data of type `String`. Without `parseInt()`, the expression `jumlah + no` would join text instead of adding integer values. The OK and Cancel box is the job of `confirm()`, a constant is declared with `const`, and `parseInt()` does not sort anything.",
  },
  "f5-3.1.3-q10": {
    prompt: "Based on Table 3.1.2 (Basic data types in JavaScript), which matching of values and data types is **CORRECT**?",
    options: { a: "100.50 → Number, \"BMW 318i\" → String, false → Boolean", b: "\"100.50\" → Number, BMW 318i → String, \"false\" → Boolean", c: "5 → Integer, 100.50 → String, true → Number", d: "true → String, -1.3 → Boolean, \"Ali\" → Number" },
    explanation: "In JavaScript, integers and decimals both belong to the data type `Number`, text inside quotation marks is a `String`, and `true`/`false` without quotation marks is `Boolean`.",
  },
  "f5-3.1.3-q11": {
    prompt: "Look at the **mistaken** swap snippet (*swap*) below for `no = [5, 1]`. What are the contents of the array `no` after both lines are run?",
    explanation: "The first line `no[0] = no[1]` overwrites the original value `5` with `1` (making `[1, 1]`). Without the variable `sementara`, the value `5` is lost, so the second line sets `no[1] = 1`.",
  },
  "f5-3.1.3-q12": {
    prompt: "In the program for getting the *count* value (Example 14), the user enters three names in a row and presses **OK** twice in the `confirm(\"Ulang sekali lagi?\")` box, then presses **Cancel** after the third name. What is the final value of `pembilang`?",
    explanation: "Each time a participant enters a name, `pembilang = pembilang + 1` is run: round 1 (`1`, click OK), round 2 (`2`, click OK), round 3 (`3`, click Cancel → `ulang` is `false` and the loop ends).",
  },
  "f5-3.1.3-q13": {
    prompt: "The program below shows `1800`. What is the reason?",
    options: { b: "gaji is a variable, so its value can change", a: "gaji is a constant, so the new value is accepted", c: "var keeps both values and picks the largest", d: "document.write() adds 300 to the first value" },
    explanation: "A variable is memory space that keeps a temporary value, and the value can change while the program runs. The second line replaces 1500 with 1800.",
  },
  "f5-3.1.3-q14": {
    prompt: "A programmer names a variable `namaPelajar`. What is the term for the name given to a variable?",
    accept: ["identifier"],
    explanation: "The name given to a variable is called an identifier. `namaPelajar` is an example of an identifier chosen to match the value it keeps.",
  },
  "f5-3.1.3-q15": {
    prompt: "What does **data type** mean in a program?",
    options: { d: "The kind of value or set of data used", a: "The name given to each variable", b: "The number of values found in a list", c: "The real place where data is stored on the web server" },
    explanation: "A data type is the kind of value or set of data used in a program, for example number, string and Boolean.",
  },
  "f5-3.1.3-q16": {
    prompt: "Which value is best kept as a **constant** in a program?",
    options: { a: "The number of days in a week", b: "The total price of the items in a trolley", c: "The age of each user who registers", d: "The student marks being added up" },
    explanation: "A constant keeps a fixed value that does not change. The number of days in a week is always seven, while the other values change.",
  },
  "f5-3.1.3-q17": {
    prompt: "Trace the binary search on a sorted list of names. What is the **only** name shown by this program?",
    explanation: "The first `indeksTengah` is (4 + 0) / 2 = 2, which is Kumar, so that name is shown. Lina comes after Kumar in the alphabet, so `indeksAwal` becomes 3 and the new middle index is 3, which is Lina. The loop then ends.",
  },
  "f5-3.1.3-q18": {
    prompt: "The list `hadir` keeps Boolean data for five students. What value is shown?",
    explanation: "`pembilang` goes up by 1 only when the value read is `true`. There are three `true` values in the list, so 3 is shown.",
  },
  "f5-3.1.3-q19": {
    prompt: "The list `masa` keeps the running times (seconds) of four students. What is the output of this program?",
    explanation: "`masaTerpantas` starts at 999, becomes 12.5 and then 11.8. The values 13.2 and 11.9 are not smaller than 11.8, so the minimum is 11.8.",
  },
  "f5-3.1.3-q20": {
    prompt: "The list `buah` holds String values and is sorted with bubble sort. Look at the comparison symbol used. What is the output of this program?",
    explanation: "The items are swapped when the first item is **smaller** (`<`) than the second, so the order is descending by alphabet: Mangga, Durian, Betik.",
  },
  "f5-3.1.3-q21": {
    prompt: "Where is a client JavaScript program embedded, and what interprets it?",
    options: { d: "In an HTML document, by the browser", a: "In an HTML document, by the web server", b: "In a database, by the browser", c: "In a CSS file, by the database" },
    explanation: "A client JavaScript program is written and embedded in an HTML document, then interpreted by the browser on the client computer.",
  },
  "f5-3.1.4-q01": {
    prompt: "Trace the following sequence control structure. What value of `bayaranAkhir` is displayed?",
    explanation: "In sequence, line by line: `diskaun = 0.25 * 80 = 20`, followed by `bayaranAkhir = 80 - 20 = 60`. The value `20` is the discount only, while `55` results if `25` is subtracted directly from `80` instead of 25% of it.",
  },
  "f5-3.1.4-q02": {
    prompt: "Based on the selection control structure with the logical operator `&&` (Example 26), what `gred` string is displayed?",
    accept: ["Gred B (Grade B)"],
    explanation: "For `markah = 67`, both conditions `67 >= 65` and `67 <= 69` are `true`, so the `&&` operator produces `true` at the `\"Gred B\"` branch.",
  },
  "f5-3.1.4-q03": {
    prompt: "Trace the `for` loop that contains the keyword `break` (as in Example 29). How many times is the word `Salam` printed?",
    explanation: "At `pembilang = 1`, `Salam ` is printed (1st time). At `pembilang = 2`, `Salam ` is printed first (2nd time) before `if (pembilang == 2) break;` ends the whole loop.",
  },
  "f5-3.1.4-q04": {
    prompt: "Trace the `for` loop that contains the keyword `continue` below. What is the final value of `jumlah` displayed?",
    explanation: "When `i == 3`, `continue` skips the line `jumlah = jumlah + i` for that round only and carries on with `i = 4`. So `jumlah = 1 + 2 + 4 = 7`. Note: the textbook (page 190) says that `continue` finishes the block of code, but JavaScript really skips the lines after `continue`.",
  },
  "f5-3.1.4-q05": {
    prompt: "Look at the initial value `ulang = 4` in the `do...while` loop (Example 31). How many times is the message `Salam Sejahtera!` displayed?",
    explanation: "The `do...while` structure runs the loop body at least once before checking the condition `ulang <= 3`. After the first print, `ulang` becomes `5`, the condition is `false`, and the loop stops.",
  },
  "f5-3.1.4-q06": {
    prompt: "In contrast, look at the initial value `ulang = 4` in the `while` loop (Example 32). How many times is the message `Salam Sejahtera!` displayed?",
    explanation: "In a `while` loop, the condition `ulang <= 3` (`4 <= 3`) is checked first and is `false` straight away, so the block of statements inside it is not run at all (`0` times).",
  },
  "f5-3.1.4-q07": {
    prompt: "Trace the loop that uses the modulus operator `%` to determine even numbers (Activity 9). What is the final value of `bilGenap`?",
    explanation: "Between `1` and `9`, the numbers that give a remainder of `0` when divided by `2` (`n % 2 == 0`) are `2, 4, 6, 8`, which is `4` even numbers. The answer `5` counts the odd numbers (`1, 3, 5, 7, 9`), while `9` counts every loop iteration without testing the condition.",
  },
  "f5-3.1.4-q08": {
    prompt: "Based on Example 27 (logical operator OR `||`), what output is produced by the code snippet below?",
    options: { a: "Anda layak mengundi. (You are eligible to vote.)", b: "Anda tidak layak mengundi. (You are not eligible to vote.)", c: "No output is displayed", d: "Syntax error because umur is less than 21" },
    explanation: "The logical operator OR (`||`) only needs **one of** the conditions to be `true`. Although `umur >= 21` is `false`, `statusDaftar == true` is `true`, so the `if` condition is met.",
  },
  "f5-3.1.4-q09": {
    prompt: "Study the following `switch-case` selection control structure. What text will be displayed?",
    options: { a: "Menu Ayam (Chicken Menu)", b: "Menu AyamMenu Sayur (Chicken Menu Vegetable Menu)", c: "Menu Daging (Meat Menu)", d: "Menu Sayur (Vegetable Menu)" },
    explanation: "The value of `kodMenu` matches `case 2:`, sets `hidangan = \"Menu Ayam\"`, and the `break;` statement exits the `switch` block without falling through to the `default` branch.",
  },
  "f5-3.1.4-q10": {
    prompt: "The `for` loop statement in JavaScript consists of three main components inside the brackets. What are the three components in order?",
    options: { a: "The initial counter value, the condition/end value of the counter, and the update of the counter value", b: "The function name, the formal parameters, and the return value", c: "The const constant declaration, the break statement, and the continue statement", d: "The first index, the middle index, and the last index of the array" },
    explanation: "The syntax `for (pembilang = 1; pembilang <= 3; pembilang++)` contains the initial value (`pembilang = 1`), the condition/end value (`pembilang <= 3`), and the counter update (`pembilang++`).",
  },
  "f5-3.1.4-q11": {
    prompt: "Which of the following JavaScript expressions uses the correct **relational operator** to check whether `noPelajar` is **not equal to** `123`?",
    explanation: "According to Table 3.1.13, the relational operator symbol for 'not equal to' in JavaScript is `!=`, while `==` is 'equal to'.",
  },
  "f5-3.1.4-q12": {
    prompt: "Which real-world situation most accurately shows the combination of a **repetition control structure** and a **selection control structure** at an ATM (like the introductory example in Chapter 3.1.4)?",
    options: { a: "Allowing the customer to try the PIN number again up to three times if the PIN is not valid", b: "Inserting the ATM card first before typing the PIN number in a fixed sequence of steps only", c: "Printing the same fixed date on every receipt without checking the account balance", d: "Subtracting the withdrawal amount from the original balance using a single subtraction formula only" },
    explanation: "Checking whether the PIN number is valid or not uses a selection control structure, while allowing retries up to 3 times uses a repetition control structure. Inserting the card and then the PIN in a fixed order is a sequence only, while printing a fixed date and subtracting an amount with one formula do not involve selection or repetition.",
  },
  "f5-3.1.4-q13": {
    prompt: "What is the job of a **control structure** in a program?",
    options: { a: "To control the flow of a program in a block of code", b: "To keep a list of values in one variable", c: "To load a .js file into an HTML document", d: "To give a name to every variable" },
    explanation: "A control structure controls the flow of a program in a block of code. It decides whether a statement runs or not, and also repeats statements.",
  },
  "f5-3.1.4-q14": {
    prompt: "Study the pseudocode below. How does its control structure look in a flowchart?",
    options: { c: "One condition with a TRUE branch and a FALSE branch, then End", a: "One straight line from Start to End with no condition", b: "One condition, and an arrow that goes back to that condition after printing", d: "Two loops that repeat until the counter reaches the end value" },
    explanation: "The words Jika (If) and Sebaliknya (Otherwise) show the selection structure `if...else`. In a flowchart, one condition has a TRUE branch and a FALSE branch that meet again before End.",
  },
  "f5-3.1.4-q15": {
    prompt: "In the sequence structure below, what are the roles of line 1, line 3 and line 4, in order?",
    options: { b: "Data input, process, output", a: "Process, data input, output", c: "Data input, output, process", d: "Output, process, data input" },
    explanation: "Line 1 sets the input data, line 3 is the process because it does an arithmetic operation, and line 4 shows the output.",
  },
  "f5-3.1.4-q16": {
    prompt: "Which statement takes input data **interactively** from the user?",
    options: { b: "namaAnda = prompt(\"Enter your name: \");", c: "window.alert(\"Your name is \" + namaAnda);", d: "document.write(\"Your name is \" + namaAnda);" },
    explanation: "`prompt()` asks the user to type a value while the program runs, so the input is interactive. `namaAnda = \"Muthu\"` is set in the program, and the other two show output.",
  },
  "f5-3.1.4-q17": {
    prompt: "The logical expression `umur >= 18` is evaluated in the program below. Type the output shown on the screen.",
    explanation: "A logical expression gives a Boolean value, `true` or `false`. 15 is not greater than or equal to 18, so the result is `false`.",
  },
  "f5-3.1.4-q18": {
    prompt: "Which JavaScript statements are used for the **selection** control structure?",
    options: { d: "if and if...else", a: "for and while", b: "while and do...while", c: "for and if...else" },
    explanation: "The selection control structure uses `if` and `if...else`. The statements `for`, `while` and `do...while` are used for repetition.",
  },
  "f5-3.1.4-q19": {
    prompt: "Which symbol is the logical operator **NOT** in JavaScript?",
    explanation: "The logical operator NOT is written as `!`. The symbol `&&` is AND, `||` is OR, and `!=` is the relational operator for not equal to.",
  },
  "f5-3.1.4-q20": {
    prompt: "Which type of repetition does each of the statements `for` and `while` belong to?",
    options: { c: "for: counter based; while: condition based", a: "for: condition based; while: counter based", b: "for and while: both condition based only", d: "for and while: both counter based only" },
    explanation: "There are two types of repetition structure. Counter based repetition uses `for`, while condition based repetition uses `while` and `do...while`.",
  },
  "f5-3.1.4-q21": {
    prompt: "Trace the `while` loop that contains `break` below. What is the **last** number shown?",
    explanation: "`break` can also be used in a `while` loop. The numbers 1, 2 and 3 are shown, then when `i` is 4, `break` ends the loop before 4 is shown.",
  },
  "f5-3.1.4-q22": {
    prompt: "What is the output of the program below?",
    options: { d: "Tunggu di luar (Wait outside)", a: "Boleh masuk (May enter)", b: "Both texts are shown", c: "No output is shown" },
    explanation: "The operator `&&` needs **every** condition to be true. `adaKad == true` is true but `umur >= 18` is false, so the `else` part runs.",
  },
  "f5-3.1.5-q01": {
    prompt: "Three of the following statements are **main advantages** of using the *standard library* for programmers. Identify the **ONE** statement that is the **ODD ONE OUT (WRONG)**.",
    options: { a: "Programmers must rewrite the internal algorithm code every time a standard library function is called", b: "Can be used straight away without needing to know its internal implementation in detail", c: "Can be used over and over again in a program just by calling the function name", d: "Can reduce program development time because there is no need to write the same code repeatedly" },
    explanation: "The main advantage of the standard library is that programmers just call its functions (for example `math.pow()`) without having to rewrite or know the internal implementation code.",
  },
  "f5-3.1.5-q02": {
    prompt: "Three of the following functions are mathematical functions provided by the `math.js` library (Table 3.1.30). Choose the **ONE** that does **NOT** belong to `math.js`.",
    explanation: "`Date.today()` is a function from the date standard library `date.js`, while `math.sqrt()`, `math.pow()`, and `math.cube()` belong to `math.js`.",
  },
  "f5-3.1.5-q03": {
    prompt: "Three of the following functions are related to date processing in the `date.js` library (Table 3.1.33). Choose the **ONE** that is **DIFFERENT**.",
    explanation: "`math.divide(x, y)` is a function for dividing two numbers in `math.js`, not a date function in `date.js`.",
  },
  "f5-3.1.5-q04": {
    prompt: "Three of the following objects or functions are built-in (*built-in*) facilities of the browser environment & JavaScript for input/output interaction. Choose the **ONE** that is the **ODD ONE OUT**.",
    explanation: "`System.out.println()` is an output statement in the Java language (Form 4), while JavaScript uses `document.write()`, `window.alert()`, and `window.prompt()`.",
  },
  "f5-3.1.5-q05": {
    prompt: "Three of the following components fall within the scope of the definition of a programming language's *standard library* according to the textbook. Choose the **ONE** that is **NOT** related.",
    options: { a: "Physical installation of the processor chip and motherboard in a web server", b: "Definitions for commonly used algorithms such as sorting and mathematics", c: "Ready-to-use data structure facilities", d: "Standard mechanisms for input and output operations" },
    explanation: "The standard library covers a collection of software methods/functions, including common algorithms, data structures, and input and output mechanisms, not the physical hardware of a computer.",
  },
  "f5-3.1.5-q06": {
    prompt: "A student needs to calculate powers, square roots, and floor values in ten different parts of a program. Three of the actions below make wise use of the *standard library*; choose the **ONE** action that does **NOT** make use of its advantages.",
    options: { a: "Writing a new manual multiplication loop in each of the ten parts of the code", b: "Loading math.js once in the <head> section and calling math.pow() every time it is needed", c: "Calling math.sqrt() directly by passing the argument value without writing a square root algorithm", d: "Using Math.floor() to get the whole-number middle index value in a binary search" },
    explanation: "Rewriting a manual loop over and over again wastes development time and increases the risk of errors, which goes against the main purpose of the standard library.",
  },
  "f5-3.1.5-q07": {
    prompt: "Three of the following methods are valid ways to get or load the `math.js` library in a JavaScript project according to the textbook. Choose the **ONE** that is **WRONG**.",
    options: { a: "Loading it using the styling tag <style src=\"math.js\"></style>", b: "Downloading the math.js file and linking it through <script src=\"math.js\"></script>", c: "Installing the package through a package manager such as npm or bower", d: "Referring to a CDN link directly in the src attribute of the <script> tag" },
    explanation: "A JavaScript library file `.js` must be loaded using the `<script src=\"...\"></script>` tag, not the CSS `<style>` tag.",
  },
  "f5-3.1.5-q08": {
    prompt: "Three of the following objects are standard objects (*standard built-in objects*) in JavaScript for manipulating data. Choose the **ONE** that is **NOT** a standard JavaScript object.",
    explanation: "`java.util.Scanner` is a library class in the Java language, while `Math`, `String`, `Number`, `Date`, and `Array` are standard objects in JavaScript.",
  },
  "f5-3.1.5-q09": {
    prompt: "What is the advantage of the concept of *abstraction* when a programmer calls `math.sqrt(144)` from the *standard library*?",
    options: { a: "The programmer gets 12 without needing to know the steps for calculating the square root", b: "The web browser will convert the JavaScript code into an SQL database automatically", c: "The HTML code no longer needs the <script> tag to run any function", d: "All variables in the program will turn into const constants automatically" },
    explanation: "The standard library hides the complexity of the internal implementation; programmers only need to know the function name, the input parameters, and the result returned. The `math.sqrt()` function does not convert code to SQL, does not replace the `<script>` tag, and does not make variables into constants.",
  },
  "f5-3.1.5-q10": {
    prompt: "Choose the **THREE** advantages of using the *standard library* for programmers as specifically stated in Chapter 3.1.5 of the textbook.",
    options: { a: "Can be used without needing to know its internal implementation", b: "Can be used over and over again when needed just by calling its functions", c: "Can reduce program development time because there is no need to write statements repeatedly", d: "Allows client-side scripts to access the server's secret file system without permission", e: "Removes the need for a web browser to interpret HTML documents" },
    explanation: "The three main advantages of the standard library are: it is used without needing to know the internal implementation, it can be called repeatedly, and it saves program development time.",
  },
  "f5-3.1.5-q11": {
    prompt: "Choose the **FOUR** functions that are part of the *standard library* `math.js` according to Table 3.1.30 in the textbook.",
    explanation: "Table 3.1.30 lists `math.add`, `math.divide`, `math.subtract`, `math.pow`, `math.sqrt`, `math.cube`, and `math.sort` as functions defined in `math.js`.",
  },
  "f5-3.1.5-q12": {
    prompt: "In developing client web applications using JavaScript, choose the **THREE** situations that show the correct use of a *standard library* or built-in functions.",
    options: { a: "Using math.sqrt() and math.pow() to calculate the length of the hypotenuse of a triangle", b: "Using Date.today() from date.js to display the current date on the page", c: "Using the push() and shift() functions on an Array object to manage a ticket queue", d: "Using math.js to delete an SQL database table directly from the browser", e: "Calling a date.js function without loading the date.js file first in the HTML document" },
    explanation: "Mathematical calculations (`math.js`), dates (`date.js` after it is loaded with `<script src=\"date.js\">`), and built-in array methods (`Array`) are valid applications of standard libraries on the client side.",
  },
  "f5-3.1.5-q13": {
    prompt: "Where must the *standard library* of a programming language be defined?",
    options: { a: "In the specification of that programming language", b: "In the database on the web server", c: "In the attribute value of an HTML tag", d: "In the CSS file that changes the page style" },
    explanation: "A *standard library* must be defined in the specification of the programming language. So every programmer of that language can call the same methods or functions.",
  },
  "f5-3.1.5-q14": {
    prompt: "What is a *standard library* in programming?",
    options: { c: "A collection of methods or functions that are ready to use", a: "A list of all the variables written by the user", b: "A place that stores the data sent by a form", d: "A group of web pages opened by the browser" },
    explanation: "A *standard library* is a collection of methods or functions provided for use in program code. The programmer only calls the functions that are needed.",
  },
  "f5-3.1.5-q15": {
    prompt: "A JavaScript program must **work out a square root** and **show today's date**. Which *standard library* suits the first task and the second task?",
    options: { b: "math.js, then date.js", a: "date.js, then math.js", c: "math.js for both tasks", d: "date.js for both tasks" },
    explanation: "`math.js` holds mathematics functions such as `math.sqrt()`, while `date.js` holds date functions.",
  },
  "f5-3.1.5-q16": {
    prompt: "Hakim must work out powers in five places in his program. He writes `math.pow()` in each place. Which advantage of a *standard library* does this show?",
    options: { b: "A function can be used again and again by calling it", a: "A function can be called only once in a program", c: "A function changes numbers into dates automatically", d: "A function must be rewritten before every call" },
    explanation: "A function in a *standard library* can be used again and again when needed just by calling it. The code for the power does not have to be written five times.",
  },
  "f5-3.1.5-q17": {
    prompt: "Why can a *standard library* shorten the **development time** of a program?",
    options: { d: "Statements do not have to be written again and again", a: "The browser will write the program for the user", b: "The program no longer needs any variables", c: "The web server runs all the client's mathematics functions" },
    explanation: "Development time is shorter because the programmer does not have to write statements again and again. The ready function only needs to be called.",
  },
  "f5-3.1.5-q18": {
    prompt: "Program P and program Q both show `125`. What is the advantage of program Q?",
    options: { a: "The power is worked out without writing its steps", b: "The result of Q is larger than the result of P", c: "Q can run even if math.js is not loaded", d: "Q uses a shorter loop than P" },
    explanation: "Program Q only calls `math.pow(5, 3)`. The programmer does not need to know or write how the power is worked out, but `math.js` must be loaded first.",
  },
  "f5-3.1.5-q19": {
    prompt: "Choose ALL the things that are included in the *standard library* of a programming language.",
    options: { a: "Definitions of commonly used algorithms", b: "The URL typed by the user in the browser", c: "Data structures", d: "The values the user enters in a form", e: "Mechanisms for input and output" },
    explanation: "A *standard library* covers definitions of commonly used algorithms, data structures, and mechanisms for input and output. URLs and form values are data from the user, not part of the library.",
  },
  "f5-3.1.5-q20": {
    prompt: "Five students build programs with `math.js`. Choose ALL the situations that show an **advantage** of the *standard library*.",
    options: { a: "Aina calls math.pow() without knowing how the power is worked out", b: "Badrul writes his own square root steps for every number", c: "Chong calls math.sqrt() six times by writing only its name", d: "Devi finishes earlier because she does not write the same statements repeatedly", e: "Elina calls math.pow() before loading the math.js file" },
    explanation: "Aina uses a function without knowing how it works inside, Chong uses it again and again and Devi saves development time. Badrul does not use the library, and Elina forgot that a library must be loaded first.",
  },
  "f5-3.1.6-q01": {
    prompt: "Given that `<script src=\"math.js\"></script>` has been loaded. What value is displayed by the statement below?",
    explanation: "`math.sqrt(16)` produces `4` and `math.pow(3, 2)` produces `3² = 9`. Then `math.add(4, 9)` returns `13`.",
  },
  "f5-3.1.6-q02": {
    prompt: "Based on the function `math.cube(x)` in Table 3.1.30 (`x * x * x`), what is the output value of the following code?",
    explanation: "`math.cube(4)` multiplies three equal numbers, that is `4 * 4 * 4 = 64`.",
  },
  "f5-3.1.6-q03": {
    prompt: "In Activity 10 (Pythagoras' Theorem `c = √(a² + b²)`), given `a = 120` and `b = 160`. What value of the hypotenuse `c` is displayed?",
    explanation: "`math.pow(120, 2)` = `14400` and `math.pow(160, 2)` = `25600`. Their sum is `40000`, and `math.sqrt(40000)` produces `200`.",
  },
  "f5-3.1.6-q04": {
    prompt: "Complete the empty HTML attribute (`____`) in the `<script>` tag inside `<head>` to load the `date.js` library file.",
    explanation: "The `src` (source) attribute is used in the `<script src=\"date.js\"></script>` tag to load an external standard library file.",
  },
  "f5-3.1.6-q05": {
    prompt: "Complete the function call from `date.js` (`Date.____()`) in the blank so that the variable `hariIni` stores today's date (Example 35).",
    explanation: "According to Table 3.1.33 and Example 35, `Date.today()` in the `date.js` library is used to produce today's date.",
  },
  "f5-3.1.6-q06": {
    prompt: "Trace the combination of the functions `math.divide()` and `math.subtract()` from `math.js` below. What output is printed?",
    explanation: "`math.divide(100, 4)` produces `25`, then `math.subtract(25, 7)` subtracts `7` from `25` and returns `18`.",
  },
  "f5-3.1.6-q07": {
    prompt: "Based on Question 4 of Reinforcement Exercise 3.1, which JavaScript expression correctly uses a function in `math.js` to calculate the energy `E = MC²`?",
    explanation: "In the formula `E = MC²`, only the variable `C` is squared using `math.pow(C, 2)`, then multiplied by `M`.",
  },
  "f5-3.1.6-q08": {
    prompt: "What does `window.alert(\"Selamat Datang!\")` do when it is called in a client-side JavaScript program?",
    options: { a: "Displays a pop-up notification message box in the web browser window", b: "Asks the user to type input text into a field and returns a string", c: "Saves text directly into a text file on the server computer", d: "Permanently changes the document title in the <title> tag" },
    explanation: "`window.alert()` displays a pop-up dialogue box with a notification message and an OK button to the browser user. Asking for text input is the job of `window.prompt()`, while client-side JavaScript does not write files on the server and `alert()` does not change the `<title>` tag.",
  },
  "f5-3.1.6-q09": {
    prompt: "Which of the following statements correctly uses a `date.js` function to convert the string `'today'` into the form of a `Date` object (Table 3.1.33)?",
    explanation: "Table 3.1.33 states that `Date.parse('today')` in `date.js` works to convert the input into the form of a `Date` object.",
  },
  "f5-3.1.6-q10": {
    prompt: "Arrange the following HTML & JavaScript document lines to load `math.js` and display the square root of `25` (following the structure of Example 33).",
    steps: { s4: "<script> document.write(\"Result: \", math.sqrt(25)); </script>" },
    explanation: "The library file `math.js` needs to be loaded inside `<head>` first before the function `math.sqrt(25)` is called inside `<script>` in the `<body>` section.",
  },
  "f5-3.1.6-q11": {
    prompt: "Arrange the following lines of code to load the `date.js` library and display today's date (following Example 35).",
    explanation: "After `<script src=\"date.js\"></script>` is loaded inside `<head>`, the variable `hariIni` receives the value from `Date.today()` and is printed using `document.write(hariIni)`.",
  },
  "f5-3.1.6-q12": {
    prompt: "What does the *standard library* `math.js` contain?",
    options: { c: "Built-in functions and constants with many data types", a: "Image and video files to show on a web page", b: "CSS rules for the colour and size of headings", d: "User records stored by the web server" },
    explanation: "`math.js` contains *built-in* functions and constants with many data types such as numbers. Examples of its functions are `math.add()` and `math.sqrt()`.",
  },
  "f5-3.1.6-q13": {
    prompt: "Which program has a graphical interface that shows HTML files and is used to navigate the WWW?",
    options: { d: "Browser", a: "Server", b: "Database", c: "Package manager" },
    explanation: "A *browser* is a program with a graphical interface that shows HTML files and is used to navigate the WWW. A server processes requests and sends web pages.",
  },
  "f5-3.1.6-q14": {
    prompt: "A library wants to show the return date of a book, which is a few days after today. Which `date.js` function suits best?",
    explanation: "`Date.today().add().days()` adds days to today. `Date.today()` only gives today's date, while `math.add()` is a `math.js` function.",
  },
  "f5-3.1.6-q15": {
    prompt: "`math.js` has been loaded. Trace the three lines of code below. What value is shown?",
    explanation: "`math.cube(3)` is 3 x 3 x 3 = 27. Then 27 + 9 = 36, and the square root of 36 is 6.",
  },
  "f5-3.1.6-q16": {
    prompt: "Study the code that uses `math.pow()`, `math.subtract()` and `math.divide()`. What is the output of this code?",
    explanation: "2 to the power of 5 is 32. The balance is 47 - 32 = 15, and 15 / 3 = 5.",
  },
  "f5-3.1.6-q17": {
    prompt: "A list of numbers in a matrix must be sorted with `math.js`. Complete the name of the function.",
    explanation: "According to the table of `math.js` functions, `math.sort(x)` sorts the items in a matrix. The programmer does not have to write a sorting algorithm.",
  },
  "f5-3.1.6-q18": {
    prompt: "Arrange the steps to use `math.js` from a **source link** to show the square root of 49.",
    steps: { s1: "Get the source link for the content of math.js", s2: "Set that link in the src attribute of the <script> tag inside <head>", s3: "The browser loads math.js from that link", s4: "The program inside <body> calls math.sqrt(49)", s5: "document.write() shows the result, which is 7" },
    explanation: "The library source must be set and loaded first. Only then can a function such as `math.sqrt()` be called and its result shown.",
  },
  "f5-3.1.6-q19": {
    prompt: "The code below fails to show `9`. What is the correction?",
    options: { c: "Add <script src=\"math.js\"></script> inside <head>", a: "Add <script src=\"date.js\"></script> inside <head>", b: "Change math.sqrt(81) to math.cube(81)", d: "Change the <script> tag to a <style> tag" },
    explanation: "A library must be loaded before its functions can be used. This code calls `math.sqrt()` but has no `<script>` tag with a `src` attribute for `math.js`.",
  },
  "f5-3.1.6-q20": {
    prompt: "Where can `math.js` be used?",
    options: { b: "In node.js on the server and in the browser", a: "Only on the server, not in the browser", c: "Only in a database, not in a program", d: "In an HTML file that has no script" },
    explanation: "`math.js` can be used in node.js on the *server* and also in the *browser* for client programs.",
  },
  "f5-3.1.7-q01": {
    prompt: "Separate the following characteristics and code snippets into the category **Procedure (*Procedure*)** or **Function (*Function*)** according to Table 3.1.35 in the textbook.",
    buckets: { proc: "Procedure", func: "Function" },
    cards: { c1: "Does not return any value to the caller", c2: "Returns a value to the caller using a return statement", c3: "Called as a single statement: toCelcius(fahrenheit);", c4: "Called in a variable assignment: celcius = toCelcius(fahrenheit);", c5: "Prints the result directly using document.write() inside its body without return", c6: "Ends with the line return jumlah; to send back the calculated result" },
    explanation: "Although both are written with the keyword `function` in JavaScript, a procedure does not return a value, while a function returns a value through `return` to be stored or processed by the caller.",
  },
  "f5-3.1.7-q02": {
    prompt: "Separate each of the following code elements into **Actual Parameter (*Actual Parameter*)** or **Formal Parameter (*Formal Parameter*)**.",
    buckets: { actual: "Actual Parameter", formal: "Formal Parameter" },
    cards: { c1: "A variable or value passed in the statement that calls a subprogram", c2: "An identifier listed in the brackets in the definition header of the called subprogram", c3: "SenaraiPertama in the call jum1 = JumlahNo(SenaraiPertama);", c4: "nombor in the definition header function JumlahNo(nombor) { ... }", c5: "The values \"UNiA\", 1, 100 in the call MAJLISMAKAN(\"UNiA\", 1, 100);", c6: "namaOrganisasi, menu, bilTetamu in function MAJLISMAKAN(namaOrganisasi, menu, bilTetamu)" },
    explanation: "Actual parameters are the values/variables passed by the caller, while formal parameters are the receiving variables in the definition header of the called subprogram.",
  },
  "f5-3.1.7-q03": {
    prompt: "Study the following subprogram calls and classify whether the subprogram being called acts as a **Procedure** or a **Function**.",
    buckets: { prosedur: "Procedure Call", fungsi: "Function Call" },
    explanation: "A call that stands alone as an instruction (`MAJLISMAKAN(...)`, `paparTajukLaporan()`) is a procedure, while a call whose value is assigned or combined directly in `document.write(...)` is a function that returns a value.",
  },
  "f5-3.1.7-q04": {
    prompt: "In the relationship between two subprograms (Figure 3.1.45), separate the following roles into **Calling Subprogram** or **Called Subprogram**.",
    buckets: { pemanggil: "Calling Subprogram", dipanggil: "Called Subprogram" },
    cards: { c1: "Writes the name of another subprogram along with its arguments to start running it", c2: "Receives values through formal parameters and runs a specific task block", c3: "Returns control (and a value through return if it is a function) after its task is finished", c4: "Stores the returned values in variables such as jum1, jum2 and jum3" },
    explanation: "The calling subprogram passes arguments and receives back control/the return value, while the called subprogram runs the code statements inside its body.",
  },
  "f5-3.1.7-q05": {
    prompt: "Based on Example 36 (`function JumlahNo(nombor)`), separate the following statements into **Advantages of Subprogram Modularisation** or **Practice Without Subprograms**.",
    buckets: { modular: "Using Subprograms (Procedure/Function)", tanpa: "Without Subprograms" },
    cards: { c1: "One function JumlahNo() can be called repeatedly for SenaraiPertama, SenaraiKedua and SenaraiKetiga", c2: "A large program is broken into small modules that are easy to maintain according to task", c3: "Having to copy the same summing for loop three times for three different lists", c4: "Can process number lists of different sizes and number types (integers and decimals) through parameters" },
    explanation: "Subprograms simplify code by breaking a long program into reusable modules without having to copy the same loop over and over again.",
  },
  "f5-3.1.7-q06": {
    prompt: "Trace Example 37 below. What temperature value in degrees Celsius is displayed?",
    explanation: "The function receives `77`, subtracts `32` to produce `45`, then `(5 / 9) * 45 = 5 * 5 = 25` and returns it through `return`.",
  },
  "f5-3.1.7-q07": {
    prompt: "Based on Example 36, what value is stored in `jum2` after the function `JumlahNo` is called?",
    explanation: "`JumlahNo` adds all the elements in `SenaraiKedua`: `333 + 222 + 111 = 666`, then returns `666` into `jum2`.",
  },
  "f5-3.1.7-q08": {
    prompt: "Based on Question 6 of Reinforcement Exercise 3.1, given the procedure header `function MAJLISMAKAN(namaOrganisasi, menu, bilTetamu)` with the menu codes `1: Daging` and `2: Ayam`. Which statement is correct for calling the procedure for the organisation **UNiA**, the **Daging** (meat) menu, and **100** guests?",
    explanation: "The organisation name is the string `\"UNiA\"`, the Daging (meat) menu choice is represented by the integer `1` (`if (menu == 1)`), and the number of guests is `100`.",
  },
  "f5-3.1.7-q09": {
    prompt: "A student writes the function `KiraDarab` as below, but `document.write(hasil)` displays `undefined`. What is the cause?",
    options: { a: "There is no return darab; statement in KiraDarab to return the value to the caller", b: "The function keyword cannot accept two parameters at once", c: "The variable hasil must be declared with the const keyword", d: "The multiplication symbol in JavaScript should be written as x and not *" },
    explanation: "Without the statement `return darab;`, the subprogram acts as a procedure that does not return a value, causing `hasil` to have the value `undefined`.",
  },
  "f5-3.1.7-q10": {
    prompt: "In the syntax `function kiraLuas(panjang, lebar)`, what separator symbol must be used between several parameters in the brackets?",
    options: { a: "Comma symbol (,)", b: "Semicolon symbol (;)", c: "Plus symbol (+)", d: "And symbol (&&)" },
    explanation: "In both the definition and the call of a JavaScript procedure/function, each parameter is separated using the comma symbol `,`.",
  },
  "f5-3.1.7-q11": {
    prompt: "Many lines of JavaScript instructions are gathered in one block of code. What is this block of code called?",
    options: { b: "Module", a: "Constant", c: "Parameter", d: "Index" },
    explanation: "Lines of instructions gathered in one block of code are called a module. A module can be split by task into several subprograms.",
  },
  "f5-3.1.7-q12": {
    prompt: "A shop program is split into `main()`, `kiraDiskaun()` and `cetakResit()`. What is the job of `main()`?",
    options: { d: "To call the other modules so that they run", a: "To store all the prices of the shop's items", b: "To load the CSS file of the web page", c: "To replace all the other modules" },
    explanation: "Each module does its own task. The subprogram `main()` calls modules such as `kiraDiskaun()` and `cetakResit()` so that they run.",
  },
  "f5-3.1.7-q13": {
    prompt: "The function `jumlahNo()` is called twice with different lists. What is the output of this program?",
    options: { a: "9 dan 30 (9 and 30)", b: "30 dan 9 (30 and 9)", c: "9 dan 39 (9 and 39)", d: "39 dan 39 (39 and 39)" },
    explanation: "The first call adds 2 + 3 + 4 = 9. The second call starts again with `jumlah = 0`, so 10 + 20 = 30.",
  },
  "f5-3.1.7-q14": {
    prompt: "Water boils at 212 degrees Fahrenheit. What Celsius value does this program show?",
    explanation: "`suhuAir` passes the value 212 to `fahrenheit`. (5 / 9) x (212 - 32) = (5 / 9) x 180 = 100.",
  },
  "f5-3.1.7-q15": {
    prompt: "Study the program below. Sort each name into **formal parameter** or **actual parameter**.",
    buckets: { rasmi: "Formal parameter", sebenar: "Actual parameter" },
    explanation: "Formal parameters are in the subprogram being called: `panjang`, `lebar` and `tinggi`. Actual parameters are the variables in the calling statement: `a`, `b` and `c`.",
  },
  "f5-3.1.7-q16": {
    prompt: "Read the body of each subprogram definition. Sort them into **procedure** or **function**.",
    buckets: { prosedur: "Procedure", fungsi: "Function" },
    explanation: "A function returns a value to its caller with `return`. A procedure does a task such as showing a message but does not return a value.",
  },
  "f5-3.1.7-q17": {
    prompt: "The function `hargaAkhir(harga)` returns the price after a discount. Which statement calls this function with the value 80 and keeps the result in `bayar`?",
    explanation: "The value a function returns must be assigned to a variable: `bayar = hargaAkhir(80);`. The call `hargaAkhir(80);` alone does not keep the result.",
  },
  "f5-3.1.8-q01": {
    prompt: "Based on Question 7 of Reinforcement Exercise 3.1, what value is printed by the following JavaScript snippet?",
    explanation: "Array indexes start from `0`: `ketumpatan[0] = 0.25`, `ketumpatan[1] = 2.35`, and `ketumpatan[2] = 0.77`.",
  },
  "f5-3.1.8-q02": {
    prompt: "Trace Example 39(b), which adds up the array elements using a `for` loop. What is the final value of `jumlah`?",
    explanation: "The loop adds all five elements from index `0` to `4`: `5 + (-1) + 4 + 12 + 8 = 28`.",
  },
  "f5-3.1.8-q03": {
    prompt: "Given the array declaration `var pH = [3, 1, 2, 1, 0];`. What is the result of the expression `pH.length + pH[0]`?",
    explanation: "The array `pH` has `5` elements (`pH.length = 5`) and the element at the first index `pH[0]` is `3`, so `5 + 3 = 8`.",
  },
  "f5-3.1.8-q04": {
    prompt: "Trace the sorting of the two parallel arrays `negara` and `suhu` in ascending order (Example 42). What country name is at `negara[0]` after the sort is complete?",
    explanation: "Each time a temperature is swapped in ascending order (`43.3, 46.4, 51.3, 55.0`), the country name at the same index is swapped too. The country with the lowest temperature (`43.3`) is `\"Ghana\"` at index `0`.",
  },
  "f5-3.1.8-q05": {
    prompt: "Trace the assignment of values to the array using indexes below. What value is displayed?",
    explanation: "`markah[1]` has the value `85` and `markah[0]` has the value `70`, so `markah[2] = 85 - 70 = 15`.",
  },
  "f5-3.1.8-q06": {
    prompt: "Trace the linear search on the following array. What index number `i` is printed when the value `12` is found?",
    explanation: "The element `12` is the 4th element in the list but is at index `3` because array indexes start from `0` (`0:5, 1:-1, 2:4, 3:12`).",
  },
  "f5-3.1.8-q07": {
    prompt: "An array is declared with 7 student height values: `var tinggi = [152, 160, 158, 165, 170, 155, 162];`. What is the **last valid index** of the array `tinggi`?",
    explanation: "For an array that has `7` elements (`tinggi.length == 7`), the indexes start from `0` up to `length - 1`, so the last index is `6`.",
  },
  "f5-3.1.8-q08": {
    prompt: "Based on Question 8 of Reinforcement Exercise 3.1, which syntax is **CORRECT** for declaring the array `nilaiPH` with the initial values `3, 1, 2, 1, 0` in JavaScript?",
    explanation: "In JavaScript, an array is declared using the keyword `var` (or `const`) followed by square brackets `[unsur1, unsur2, ...]`.",
  },
  "f5-3.1.8-q09": {
    prompt: "What happens when the statement `document.write(no);` is run on `var no = [5, -1, 4];` without stating any index?",
    options: { a: "All the values in the array are displayed separated by commas, that is 5,-1,4", b: "Only the first value, which is 5, is displayed", c: "Only the number of elements, which is 3, is displayed", d: "The program stops with a syntax error because an index must be written" },
    explanation: "According to Chapter 3.1.8 of the textbook, calling just the array variable name in `document.write(no)` will display the whole list of values in the array.",
  },
  "f5-3.1.8-q10": {
    prompt: "A student writes the loop `for (i = 0; i <= no.length; i++)` to display all the elements of `var no = [10, 20, 30];`. What is the logic error in the loop condition?",
    options: { a: "The <= condition causes the loop to reach no[3], which has the value undefined", b: "The initial value of i should start at 1 and not 0", c: "The no.length property cannot be used in a for loop condition", d: "The counter update should be written as i-- to read from left to right" },
    explanation: "When `no.length` is `3`, the only indexes that exist are `0, 1, 2`. The correct condition is `i < no.length` (or `i <= no.length - 1`).",
  },
  "f5-3.1.8-q11": {
    prompt: "In Example 42 (sorting temperatures together with country names), why does the block `if (suhu[j] > suhu[j+1])` also swap the positions of `negara[j]` and `negara[j+1]` using `sementara2`?",
    options: { a: "So that each country name still matches its temperature value after the temperatures are sorted", b: "So that the country names are arranged in alphabetical order from A to Z regardless of temperature", c: "Because JavaScript forbids using only one array in a nested loop", d: "To combine the negara and suhu arrays into one long string that is displayed" },
    explanation: "`negara[]` and `suhu[]` are parallel arrays; if the positions in `suhu` are swapped without swapping `negara` at the same index, the temperature values will be paired with the wrong countries. The countries are ordered by temperature, not alphabetically, and the two arrays are not combined.",
  },
  "f5-3.1.8-q12": {
    prompt: "The user types the digit `4` and then `6` in the two `prompt` boxes below. What output is produced and why?",
    options: { a: "46, because prompt() returns a String and + joins strings", b: "10, because the array converts all input to integers automatically", c: "4,6 because the + operator prints all the array elements separated by commas", d: "NaN because strings cannot be stored in an array" },
    explanation: "Without `parseInt()` or `parseFloat()`, `no[0]` stores `\"4\"` and `no[1]` stores `\"6\"`, so `\"4\" + \"6\"` produces the string concatenation `\"46\"`. An array does not convert input to integers, and strings can be stored in an array, so the output is not `10`, `4,6` or `NaN`.",
  },
  "f5-3.1.8-q13": {
    prompt: "A teacher wants a program to keep the marks of 30 students. Why is an **array** suitable?",
    options: { a: "One list of values is kept in one variable", b: "Every mark must have its own variable", c: "The marks are put in ascending order as soon as they are declared", d: "The values inside cannot change after they are set" },
    explanation: "An array keeps one list of values in one variable, so 30 separate variables are not needed. Its values can change and are not sorted automatically.",
  },
  "f5-3.1.8-q14": {
    prompt: "In array processing, **getting the total** of the values and **searching** for a value are examples of which operations, in order?",
    options: { c: "Arithmetic operation, then logic operation", a: "Logic operation, then arithmetic operation", b: "Arithmetic operation for both", d: "Logic operation for both" },
    explanation: "Getting the total of the values uses addition, so it is an arithmetic operation. Searching for a value needs a comparison such as `no[i] == 12`, so it is a logic operation.",
  },
  "f5-3.1.8-q15": {
    prompt: "The user types `9` in the `prompt` box. Which line **displays** the values of the array `no` to the user of the program?",
    options: { b: "Line 4, because the array values are shown", a: "Line 1, because the first values of the array are set", c: "Line 2, because one value is received from the user", d: "Line 3, because one array value is multiplied by 2" },
    explanation: "Displaying means showing the values in an array to the user. Line 1 is the declaration, line 2 is input and line 3 is processing.",
  },
  "f5-3.1.8-q16": {
    prompt: "The array `jualan` keeps the sales of four days in RM. What value of `jumlah` is shown?",
    explanation: "Only values greater than 100 are added, which are 120 and 140. So 120 + 140 = 260.",
  },
  "f5-3.1.8-q17": {
    prompt: "Complete the index number so that the program below shows `Rabu`.",
    explanation: "Array indexes start at 0. Isnin is index 0, Selasa is index 1 and Rabu is index 2.",
  },
  "f5-3.1.8-q18": {
    prompt: "One value in the array `markah` is changed after it is declared. What is the output of the program below?",
    explanation: "`markah[1]` refers to the second value because indexes start at 0. The value 70 is replaced with 75, and `document.write(markah)` shows all the values.",
  },
  "f5-3.1.8-q19": {
    prompt: "The arrays `murid` and `tinggi` match by index. What is the output of the program below?",
    explanation: "The value 150 is at index 2 in `tinggi`, so `murid[2]` is Raj. The program shows that name followed by the index number `i`, which is 2.",
  },
  "f5-3.1.8-q20": {
    prompt: "The loop below shows the array values one by one. Look at the start value and update value of `i`. What is the output?",
    explanation: "`i` starts at 2 and goes down by 1 each round until 0. So the values at indexes 2, 1 and 0 are shown in that order.",
  },
  "f5-3.1.8-q21": {
    prompt: "The user types `27` and then `33`. What value does this program show?",
    explanation: "Two inputs go into the array `suhu`, at index 0 and index 1. `suhu.length` is the number of values, which is 2, not the temperatures.",
  },
  "f5-3.1.9-q01": {
    prompt: "Complete the event attribute name (`____`) in the `<button>` tag so that the subprogram `FungsiMath()` runs when the user clicks the button (Reinforcement Exercise Question 9).",
    explanation: "The HTML event attribute `onclick` in the `<button>` tag is used to call a JavaScript instruction or subprogram as soon as the button is clicked.",
  },
  "f5-3.1.9-q02": {
    prompt: "Based on Question 9 of Reinforcement Exercise 3.1, what value of `y` is displayed when the user clicks the **Kiraan Matematik** (Mathematical Calculation) button?",
    explanation: "When the button is clicked, `FungsiMath()` calculates `y = 2 * 10 + 3 = 20 + 3 = 23` and displays `23`.",
  },
  "f5-3.1.9-q03": {
    prompt: "Complete the HTML tag name (`____`) used to produce a form for collecting text input and a submit button from the user (Example 44).",
    explanation: "The HTML tag `<form>...</form>` produces a form that collects user input fields such as `type=\"text\"` and a `type=\"submit\"` button.",
  },
  "f5-3.1.9-q04": {
    prompt: "In Example 44, what is the value of the `type` attribute (`type=\"____\"`) in the `<input>` element to produce the **Hantar** (Submit) button that sends the form data to the `action` page?",
    explanation: "The element `<input type=\"submit\" value=\"Hantar\">` produces a button for submitting the form to the processing file stated in the `action` attribute.",
  },
  "f5-3.1.9-q05": {
    prompt: "In Example 48, the link `<a href=\"javascript:lamanWeb()\">` calls a function that opens a URL in a new browser window of size `400x300`. Complete the method of the `window` object (`window.____`).",
    explanation: "The `window.open()` function opens a new browser window or tab and loads the URL resource according to the width and height specifications that are set.",
  },
  "f5-3.1.9-q06": {
    prompt: "Based on the program adapted from Example 46 (a subprogram calling another subprogram), when the user clicks the **Selepas Isih** (After Sorting) button, what sequence of numbers is displayed (separated by commas without spaces, for example `9,8,7`)?",
    explanation: "Clicking the button calls `selepasIsih()`, which sends `[4, 1, 3, 2]` to `isihanBuih()`, which in turn calls `tukarKedudukan()` to sort in ascending order into `1,2,3,4`.",
  },
  "f5-3.1.9-q07": {
    prompt: "Which of the following HTML code is **CORRECT** for displaying a pop-up box `Hai!` as soon as the user clicks the **Klik Sini** (Click Here) button (Example 43)?",
    explanation: "The `<button>` tag uses the `onclick` attribute, which contains the complete JavaScript statement `window.alert('Hai!')` including the brackets and argument.",
  },
  "f5-3.1.9-q08": {
    prompt: "How can a hypertext link `<a>` call the JavaScript subprogram `lamanWeb()` when the user clicks the logo image inside it (Example 49)?",
    explanation: "The scheme `href=\"javascript:lamanWeb()\"` in the `<a>` tag allows a click on the text or on the `<img src=\"...\">` element inside it to run the JavaScript subprogram `lamanWeb()`.",
  },
  "f5-3.1.9-q09": {
    prompt: "In Example 46, the interactive program is divided into three separate functions: `selepasIsih()`, `isihanBuih()`, and `tukarKedudukan()`. What is the advantage of this design?",
    options: { a: "Each subprogram has a specific task, is easy to test and can be called again", b: "It allows JavaScript to access the server database without using PHP", c: "It avoids using any variables or arrays in memory", d: "The web browser can only run a for loop if it is placed in three different <script> tags" },
    explanation: "Breaking tasks into subprograms that call other subprograms makes the code modular, avoids repeating code, and makes maintenance easier. Subprograms do not give access to the server database, still use variables and arrays, and a `for` loop can run in a single `<script>` tag.",
  },
  "f5-3.1.9-q10": {
    prompt: "Arrange the following lines of code to build an interactive web page that displays a list of marks when the **Papar Markah** (Display Marks) button is clicked (following the structure of Example 45).",
    explanation: "The button `<button onclick=\"paparMarkah()\">` is placed inside `<body>` and linked to the definition `function paparMarkah()` inside the `<script>` block.",
  },
  "f5-3.1.9-q11": {
    prompt: "Arrange the flow of actions when the user interacts with the Example 46 program (the `Selepas Isih` (After Sorting) button that calls a chain of subprograms).",
    steps: { s1: "The user clicks the HTML button <button onclick=\"selepasIsih()\">Selepas Isih</button>", s2: "The onclick event triggers a call to the subprogram selepasIsih()", s3: "selepasIsih() declares the array no and then calls isihanBuih()", s4: "isihanBuih() compares pairs of elements and calls tukarKedudukan() when no[j] > no[j + 1]", s5: "After all the loops are complete, isihanBuih() displays the sorted array through document.write(no)" },
    explanation: "The interaction starts from the `onclick` event on the HTML button, followed by the chain of calls `selepasIsih()` → `isihanBuih()` → `tukarKedudukan()`, and ends with the result being displayed.",
  },
  "f5-3.1.9-q12": {
    prompt: "Which web page is an **interactive web page**?",
    options: { c: "A page that shows the total price after the user clicks a button", a: "A page that shows the school's history as text", b: "A page that shows teachers' photos with no buttons or links", d: "A page that shows the same timetable to everyone" },
    explanation: "An interactive web page can interact with the user. The page that shows the total price responds to the user's click, while the other pages do not respond to the user.",
  },
  "f5-3.1.9-q13": {
    prompt: "A user fills in an order form and clicks **Hantar** (Submit). The data is sent to the page `action_page.php`. What does the **server** do after that?",
    options: { d: "It processes the form input and returns an answer", a: "It shows an empty form without processing the input", b: "It changes the text field into a button", c: "It deletes the JavaScript functions in the browser" },
    explanation: "The server processes the input entered in the form and returns the answer that is wanted. The browser only shows the form and sends its data.",
  },
  "f5-3.1.9-q14": {
    prompt: "Which HTML tag lets the user click text or an image to go to a chosen web page?",
    explanation: "The tag `<a>...</a>` is a *hyperlink*. The user clicks the text or image inside it to go to the chosen website or web page.",
  },
  "f5-3.1.9-q15": {
    prompt: "Complete the attribute (`____`) that sets the URL of the website that opens when the user clicks the text `Laman Web KPT Malaysia`.",
    explanation: "The URL in the `href` attribute of the `<a>` tag is the website that is set. That website opens after the user clicks the text.",
  },
  "f5-3.1.9-q16": {
    prompt: "Arrange the flow when a user uses a web form that has a **Nama** (Name) field and a **Hantar** (Submit) button.",
    steps: { s1: "The browser shows the form made by the <form> tag", s2: "The user types a name in the text field", s3: "The user clicks the Hantar (Submit) button", s4: "The form data is sent to the page action_page.php", s5: "The server processes the form input", s6: "The server returns the answer to the user" },
    explanation: "The form collects the input first. A `submit` button sends the data to the page in the `action` attribute, then the server processes the data and returns an answer.",
  },
  "f5-3.1.9-q17": {
    prompt: "Arrange the lines of code so that a click on the link calls `bukaKPT()` and opens a new window. The link is written **before** the script.",
    explanation: "`href=\"javascript:bukaKPT()\"` calls the subprogram when the link is clicked. `window.open()` inside the subprogram body opens the URL in a browser window.",
  },
  "f5-3.1.9-q18": {
    prompt: "The **Papar** (Show) button below calls `papar()`, which calls other functions. What value is shown after the button is clicked?",
    explanation: "`papar()` first calls `ganda(5)` and receives 10. Then `tambah(10, 3)` returns 13 to be shown.",
  },
  "f5-3.1.9-q19": {
    prompt: "A shopkeeper clicks the **Semak Stok** (Check Stock) button. How many items have a stock below 5, as shown by the program?",
    explanation: "The button click calls `semakStok()`. The values 3, 0 and 1 are below 5, so `bil` goes up three times.",
  },
  "f5-3.1.9-q20": {
    prompt: "A button on a web page calls a function that contains `document.write(no);`. Where is the list `no` shown after the button is clicked?",
    options: { c: "On a new document or page", a: "Inside an alert pop-up box", b: "Inside the text field of a form", d: "On the label of the clicked button" },
    explanation: "When a button click calls the function, `document.write()` shows the result on a new document or page. A pop-up box is made by `window.alert()`.",
  },
  "f5-3.2-b01": {
    prompt: "Key 1: Match each PHP function with its exact task in server-side web development.",
    pairs: { p1: { right: "Opens a text file to add new data at the end of the file" }, p2: { right: "Reads one line of text from a file and splits it into an array by commas" }, p3: { right: "Takes one record row from an SQL query result as an array" }, p4: { right: "Checks whether the input string follows a valid e-mail address format" }, p5: { right: "Starts or continues a user session before accessing the $_SESSION variable" } },
    explanation: "Look for the clue in each name: mode `'a'` is append (add at the end), `explode` splits text, `fetch` takes a record, and `filter_var` with `VALIDATE_EMAIL` checks an e-mail address. `session_start()` must be called before `$_SESSION` is used.",
  },
  "f5-3.2-b02": {
    prompt: "Key 2: Separate the following SQL statements into the category **Action Query** or **Select Query**.",
    buckets: { tindakan: "Action Query", memilih: "Select Query" },
    cards: { c1: "CREATE TABLE MURID (NOMURID int(11), NAMA varchar(30));", c3: "UPDATE MURID SET KELAS = '5 Sains 1' WHERE NOMURID = 'CL001';", c4: "SELECT * FROM MURID WHERE NEGERILAHIR = 'Kedah';", c5: "SELECT NAMA, KELAS FROM MURID;" },
    explanation: "`CREATE`, `INSERT` and `UPDATE` change the database, so all three are action queries. `SELECT` only reads and shows records without changing them.",
  },
  "f5-3.2-b03": {
    prompt: "Key 3: Choose ALL the statements that are TRUE about PHP server-side scripting language processing and its security.",
    options: { a: "PHP code is run entirely on the web server computer and the result is sent to the browser as HTML", b: "Data validation should be done on the client side (responsive) and also on the server side (database security)", c: "The function htmlspecialchars() converts special characters such as < and > into HTML entities such as &lt; and &gt;", d: "The client's web browser can see the source code of the mysqli_connect() connection through the 'View Page Source' function", e: "The access mode fopen('fail.txt', 'w') keeps all the old records and adds new text at the end of the file" },
    explanation: "PHP runs on the server, so its code cannot be seen with 'View Page Source'. Checking on the client side gives a quick response, while checking on the server side gives security. `htmlspecialchars()` stops script injection, and mode `'w'` deletes the original content of the file.",
  },
  "f5-3.2-b04": {
    prompt: "Key 4: Choose ALL the actions that are CORRECT in managing a MySQL database using XAMPP and `phpMyAdmin`.",
    options: { a: "The Apache and MySQL services need to be clicked 'Start' in the XAMPP Control Panel before opening phpMyAdmin", b: "The 'Export' menu is used to make a database backup file (.sql)", c: "The 'Import' menu is used to restore (restore) a database from a backup file (.sql)", d: "The 'Structure' tab allows the administrator to change a field ('Change') or remove a field ('Drop')", e: "The restore process (restore) can bring back all data without needing any backup file that was ever made" },
    explanation: "Apache & MySQL must be turned on first; in `phpMyAdmin`, `Structure` manages table fields, `Export` produces a `.sql` backup file, and `Import` restores the database from an existing `.sql` backup file.",
  },
  "f5-3.2-b05": {
    prompt: "Key 5: Trace the PHP script below, which imports marks from a line of text and calculates the average. What is the final value of `$purata` printed?",
    explanation: "`$medan[0]` is `\"Ali\"`, while `$medan[1] = 80`, `$medan[2] = 70`, and `$medan[3] = 90`. The total is `80 + 70 + 90 = 240`, and `$purata = 240 / 3 = 80`.",
  },
  "f5-3.2-b06": {
    prompt: "Key 6: Complete the PHP superglobal variable at `____` (including the `$` sign) to read the value of `nomurid` when the user opens the link `Kemaskini.php?nomurid=M105`.",
    explanation: "A parameter sent through the URL query string (`?nomurid=M105`) is read on the target page using the superglobal variable `$_GET['nomurid']`.",
  },
  "f5-3.2-b07": {
    prompt: "Key 7: The club member registration script `ProsesDaftar.php` below fails to save the membership type chosen on the form `DaftarAhli.php`. Press the line that contains the error.",
    explanation: "In the form `DaftarAhli.php`, the choice element is named `<select name=\"jenis\">`. So line 6 must read `$_POST['jenis']` and not `$_POST['Ahli']`. The textbook has the same printing mistake on page 263.",
  },
  "f5-3.2-b08": {
    prompt: "Key 8: This text file reading script `Biodata.php` never enters the `while` loop at all even though the file `Biodata.txt` has 50 student records! Press the line that causes the loop to be skipped.",
    explanation: "At the start of a file that is not empty, `feof($f)` is `False`. Without the negation sign `!`, the condition `while (feof($f))` is false straight away and the loop never runs. It must be written `while (!feof($f))`.",
  },
  "f5-3.2-b09": {
    prompt: "Key 9: Rearrange the complete lines of code of `ProsesKemaskini.php` to update one student's record in the database `dbPelajar` and return to the page `Senarai.php`.",
    steps: { s2: "if (!$con) { die('Connection Failed' . mysqli_connect_error()); }" },
    explanation: "The program makes and verifies the connection, selects `dbPelajar`, gets the `$_POST` input including the key `nomurid`, runs `UPDATE ... SET ... WHERE NOMURID = '$nomurid'`, closes the connection, and redirects back to `Senarai.php`. The `$_POST` input and the `$sql` string can be prepared before or between the connection steps, as long as `$sql` is built after the input is read; the check `if (!$con)`, however, must be made after `mysqli_connect()` and before `mysqli_select_db()`.",
  },
  "f5-3.2-b10": {
    prompt: "Key 10: A school wants to upgrade its student late attendance system from text file storage (`Lewat.txt`) to a MySQL database (`dbDisiplin`). What is the main advantage of this change?",
    options: { a: "Records can be searched, filtered and updated directly with SQL without reading and splitting each line of a text file", b: "It allows the web browser to access student records directly without needing any server-side scripting language such as PHP", c: "It removes the need to validate user input on the registration form", d: "It makes sure all user passwords are displayed openly in the browser URL" },
    explanation: "A MySQL database makes conditional queries (`SELECT ... WHERE`), updating specific records (`UPDATE ... WHERE`), uniqueness constraints (`UNIQUE KEY`), and managing backup and restore through SQL easier.",
  },
  "f5-3.2-b11": {
    prompt: "Key 11: Trace the session verification code below when a user enters a VALID username and password (1 record found in the table `PENGGUNA`). What is the final value of `$_SESSION['PenggunaSah']`?",
    options: { c: "`True` as the string text `'PenggunaSah'`", d: "An error because `session_start()` is not allowed to be on the first line of a PHP block" },
    explanation: "When 1 record is found, `$hasil = mysqli_num_rows($rekod)` has the value `1` (`> 0`), so the `if` branch sets `$_SESSION['PenggunaSah'] = 1;` to mark that the user has been verified.",
  },
  "f5-3.2-b12": {
    prompt: "Key 12: Match each need with the correct `fopen()` access mode.",
    pairs: { p1: { left: "Only read a price list" }, p2: { left: "Write a new score from the start of the file" }, p3: { left: "Write a visitor log from the end of the file" }, p4: { left: "Read and write from the start of the file" } },
    explanation: "r is for reading only, w writes from the start and a writes from the end. The + in r+ adds writing to the reading mode.",
  },
  "f5-3.2-b13": {
    prompt: "Key 13: Put the work of building a club website with sign up and login in order, until a member logs in successfully.",
    steps: { s1: "Start Apache and MySQL in XAMPP", s2: "Create the database `dbKelab` in phpMyAdmin", s3: "Create the table `PENGGUNA` with `CREATE TABLE`", s4: "A member signs up and the record is saved with `INSERT INTO`", s5: "The member logs in and `SELECT` looks for the record", s6: "The members' page is shown because the record is found" },
    explanation: "The server must be running before the database and table are built. The member's record must be saved at sign up before login can find it.",
  },
  "f5-3.2-b14": {
    prompt: "Key 14: Sort each PHP function by the data source it works with.",
    buckets: { fail: "Text file", db: "MySQL database" },
    explanation: "Text file functions start with the letter f, such as fopen and fgets. Functions that work with MySQL start with mysqli_.",
  },
  "f5-3.2-b15": {
    prompt: "Key 15: Each line of `Pesanan.txt` stores an item name, a quantity and a unit price. The file has three lines: `Pen,3,2`, `Buku,4,5` and `Fail,2,3`. What is the final value of `$jumlah`?",
    explanation: "Each repetition adds quantity x price: 3 x 2 = 6, 4 x 5 = 20 and 2 x 3 = 6. The total is 6 + 20 + 6 = 32.",
  },
  "f5-3.2-b16": {
    prompt: "Key 16: This script should list the names of club members, but no names are shown. The connection and the query both worked. Tap the wrong line.",
    explanation: "mysqli_fetch_array takes records from the query result, which is $hasil. $con is only the connection to the database and does not hold records.",
  },
  "f5-3.2-b17": {
    prompt: "Key 17: A test form has the fields name (compulsory), email (compulsory), phone (not compulsory) and mark. Select ALL the validation checks that are suitable.",
    options: { a: "The name field is not empty", b: "The phone field must be filled in by every user", c: "The email follows the format of an email address", d: "The mark is between 0 and 100", e: "The name contains only digits" },
    explanation: "Compulsory fields are checked so that they are not empty, the email is checked for its format and the mark for its range. A field that is not compulsory can be left empty.",
  },
  "f5-3.2-b18": {
    prompt: "Key 18: A line of a text file contains `Hana,5 Amanah,69`, which is the name, class and mark. What is the output of the code below?",
    explanation: "$medan[0] is Hana and $medan[2] is 69. The mark 69 does not reach 70 but meets >= 60, so the grade is C.",
  },
  "f5-3.2.1-q01": {
    prompt: "Separate the following roles and characteristics according to the components in the client/server model (client/server) for Internet communication.",
    buckets: { klien: "Web Client (Web Browser)", pelayan: "Web Server" },
    cards: { c1: "Requests a specific service or web page from the server", c2: "Interprets the HTML code received and displays it to the user", c3: "Runs server-side scripting language code such as PHP", c4: "Finds the requested web page and accesses the database", c5: "Sends the script processing result back as an HTML document", c6: "Provides a form interface for the user to enter keywords or a destination" },
    explanation: "The client asks and displays; the server finds, processes and sends. A PHP script runs on the server, so the client receives only finished HTML.",
  },
  "f5-3.2.1-q02": {
    prompt: "Categorise the following processing characteristics as belonging to either a Server-side Scripting Language or a Client-side Scripting Language.",
    buckets: { pelayan: "Server-side Scripting Language", klien: "Client-side Scripting Language" },
    cards: { c1: "Does not depend on the type or support of the user's web browser", c2: "Depends on the web browser and can be blocked if the browser does not support it", c3: "Directly accesses and manipulates records in a MySQL database", c4: "Gives form validation feedback immediately before the form is sent", c5: "The original source code such as <?php ... ?> is not visible when the user views the page source" },
    explanation: "Ask where the code runs. A server script runs on the server, so it can reach the database and its code is not sent to the user. A client script runs in the browser, so it responds at once but depends on that browser.",
  },
  "f5-3.2.1-q03": {
    prompt: "Separate the following technologies into examples of a Server-side Scripting Language that processes data on the web server and a page Markup / Styling Language.",
    buckets: { skrip: "Server-side Scripting Language", penanda: "Markup & Styling Language (Not Server-side Scripting)" },
    explanation: "A scripting language can process data, for example calculate and make decisions. HTML only marks the structure of a page and CSS only sets its look, so neither processes data on the server.",
  },
  "f5-3.2.1-q04": {
    prompt: "Classify the following examples of web page applications according to whether they need a Dynamic Web Page (Server-side Scripting) or whether a Static Web Page is enough.",
    buckets: { dinamik: "Dynamic Web Page (Server-side Scripting)", statik: "Static Web Page" },
    cards: { c1: "An online community message board (message board)", c2: "A blog guestbook that stores visitors' comments", c3: "A flight ticket price search system by destination and date", c4: "A brochure page of school history information that is fixed for all visitors", c5: "A yearly examination timetable poster without any user input" },
    explanation: "Ask whether the content changes with the user or the data. If a page stores comments or looks up prices, it has to be dynamic. If every visitor sees the same content, a static page is enough.",
  },
  "f5-3.2.1-q05": {
    prompt: "Based on the restaurant analogy for the client/server concept in a network, match the following situations to the corresponding web system component.",
    buckets: { permintaan: "Client & User Request", pemprosesan: "Server & Behind-the-Scenes Processing" },
    cards: { c1: "A customer chooses a food order based on the menu displayed", c2: "A user types search keywords in a web browser", c3: "A cook prepares a dish according to the customer's specific order", c4: "A PHP script on the Apache server filters database records according to the user's input" },
    explanation: "A restaurant customer is like the client because the customer makes a request. The kitchen is like the server because the work is done behind the scenes, and the customer only receives the result.",
  },
  "f5-3.2.1-q06": {
    prompt: "Why is a web page described as the main link or intermediary between the user and a system on the Internet?",
    options: { a: "The web page determines how the user interacts, enters input and accesses information in the system", b: "The web page replaces the need for a web server so that the database can be stored directly in the user's browser", c: "The web page makes sure all users receive the same static information without any input", d: "The web page prevents any communication between the client computer and the server computer" },
    explanation: "A web page acts as an intermediary that determines how the user enters input, manipulates information, and how far the user can access a system such as banking, a search engine or an airline.",
  },
  "f5-3.2.1-q07": {
    prompt: "What is the main advantage of a server-side scripting language compared with a client-side scripting language in terms of web browser compatibility?",
    options: { a: "All processing happens on the server, so the script does not depend on the support or restrictions of the user's browser", b: "Server-side scripting code is run directly by the browser without needing a connection to the web server", c: "A server-side scripting language does not need any server software such as Apache to operate", d: "A server-side scripting language can only be opened using one specific brand of web browser" },
    explanation: "A server-side scripting language does not depend on the browser because all processing is carried out on the server computer and only the HTML output is sent to the user's browser.",
  },
  "f5-3.2.1-q08": {
    prompt: "Why are good web developers encouraged to combine both client-side scripting languages and server-side scripting languages in a website?",
    options: { a: "Data validation on the client gives an immediate response, while validation on the server ensures security", b: "Because a web browser cannot display ordinary HTML tags without a server-side scripting language", c: "So that PHP code can be moved to run entirely in the user's browser", d: "So that forms do not need to be used at all because data is sent directly through links on the web page" },
    explanation: "Combining client-side scripting (such as JavaScript) and server-side scripting (such as PHP) makes a website more responsive while also ensuring security validation on the server side against hacking attempts.",
  },
  "f5-3.2.1-q09": {
    prompt: "What happens to the PHP code in a `.php` file when a user requests the web page through a web browser?",
    options: { a: "The web server runs the PHP code and sends the result to the browser in HTML form", b: "The web server sends the raw code `<?php ... ?>` directly to the browser to be interpreted by the user's computer", c: "The web browser changes the file extension `.php` to `.txt` before storing it in the database", d: "The PHP code is only run after the user closes the web browser window" },
    explanation: "A Hypertext Preprocessor (PHP) script is processed on the server computer (for example Apache in XAMPP), while the client browser only receives and displays the HTML result.",
  },
  "f5-3.2.1-q10": {
    prompt: "Which statement is TRUE about client and server processes in a network environment?",
    options: { a: "The client and server can be on different computers in a network or on the same computer (`localhost`)", b: "Client and server processes must be run on two different physical computers connected through the Internet", c: "The web server acts by requesting services from the customer's web browser", d: "Only the HTML language is categorised as a server-side scripting language" },
    explanation: "The client and server can operate on different machines connected through the Internet or on the same single development computer through a local server (`localhost`).",
  },
  "f5-3.2.1-q11": {
    prompt: "A parents' association wants to build a new website. What must be identified first?",
    options: { a: "The number of visitors in the first year", b: "The purpose of building the website", c: "The type of browser used by each member", d: "The name of the backup file for the database" },
    explanation: "The purpose of a website decides what it displays. The display then decides how users handle information and how far they can access the system.",
  },
  "f5-3.2.1-q12": {
    prompt: "A server-side scripting language does not depend on the browser. Even so, why is it sometimes not very safe?",
    options: { a: "Server scripting can be used to hack a website", b: "Server scripting works only if the browser supports it", c: "Server scripting cannot access data in a database", d: "Server scripting is run on the computer of every visitor" },
    explanation: "Server scripting can be misused to hack a website. That is why checking must be done on both the client side and the server side.",
  },
  "f5-3.2.1-q13": {
    prompt: "Who developed the World Wide Web (WWW) in 1989 and created the first web browser in 1990?",
    explanation: "Tim Berners-Lee developed the WWW for his employer, CERN. E. F. Codd is known for the relational data model.",
  },
  "f5-3.2.1-q14": {
    prompt: "Biology scientists analyse human genome data with a server-side scripting language. Which language is the backbone of bioinformatics analysis?",
    explanation: "Perl is the backbone of bioinformatics analysis and made a big contribution to the Human Genome Project.",
  },
  "f5-3.2.1-q15": {
    prompt: "Mei opens the library book catalogue on her phone. Sort each event by the side that carries it out.",
    buckets: { klien: "Client", pelayan: "Server" },
    cards: { c1: "The browser sends a request for the catalogue page", c2: "The catalogue page is looked up after the request arrives", c3: "A PHP script reads the book data in the database", c4: "The finished page is sent back to the browser", c5: "The HTML code is interpreted and shown on the phone screen" },
    explanation: "The web browser is the client: it asks for a service and displays the page. The web server finds the page, runs the PHP script and passes the page to the browser.",
  },
  "f5-3.2.1-q16": {
    prompt: "A web server has just received a request for a web page. What does the server do next?",
    options: { a: "Show the page on the user's screen", b: "Ask the browser to run the PHP script", c: "Find the web page that was requested", d: "Delete the old page from the browser" },
    explanation: "The server finds the page that was requested and then passes it to the browser. The browser interprets the page and displays it to the user.",
  },
  "f5-3.2.1-q17": {
    prompt: "An airline website needs to show the ticket price that a user wants. Which input must be entered?",
    options: { a: "Title and author of a book", b: "Destination and travel date", c: "Name of the web browser used", d: "Marks and grade of a student" },
    explanation: "Each website needs different input. A ticket system needs the destination and the date so that it can show the right price.",
  },
  "f5-3.2.2-q01": {
    prompt: "Complete the PHP function name in the blank `____` to open or create the text file `LogMasuk.txt` on the server.",
    explanation: "Before any read or write operation is done, the text file must first be opened using the function `fopen(\"nama_fail\", \"mod_capaian\")`.",
  },
  "f5-3.2.2-q02": {
    prompt: "You want to record each new visitor's name at the end of the file `LogMasuk.txt` WITHOUT deleting the earlier visitors' records. What access mode letter must be filled in at `____`?",
    explanation: "The access mode `a` (append) opens a file for writing starting at the end of the file so that existing records are preserved, while mode `w` writes from the beginning and deletes the old content.",
  },
  "f5-3.2.2-q03": {
    prompt: "Complete the PHP function name at `____` to write the value of the variable `$log` into the text file referenced by the pointer `$f`.",
    explanation: "The function `fwrite($f, $log)` (or its alias `fputs`) is used to write/record a text string into a file that has been opened.",
  },
  "f5-3.2.2-q04": {
    prompt: "Complete the closing statement at `____` to close the text file `$f` after all the text has been written.",
    explanation: "The statement `fclose($f);` must be called at the end of a text file operation to release the file pointer resource on the server.",
  },
  "f5-3.2.2-q05": {
    prompt: "Complete the name of the PHP checking function at `____` to make sure the user has pressed the `Submit` button before the file is opened and written.",
    explanation: "`if (isset($_POST[\"Submit\"]))` checks whether the button named `Submit` has been pressed and sent through the POST form before running the file storage block.",
  },
  "f5-3.2.2-q06": {
    prompt: "Based on the HTML text box below, what index key must be filled in at `$_POST['____']` to get the student name entered?",
    explanation: "The variable `$_POST` refers to the value of the `name` attribute in the `<input>` element, which is `'namapengguna'`, not the value of `type` (`'text'`) or the button's `value`.",
  },
  "f5-3.2.2-q07": {
    prompt: "What is the difference between the access mode `w+` and the access mode `a+` in the `fopen()` function?",
    options: { a: "`w+` deletes the original content of the file, while `a+` keeps it and writes at the end of the file", b: "`w+` only allows the file to be read, while `a+` only allows the file to be written", c: "`w+` keeps the old content of the file, while `a+` deletes the entire content of the file every time it is opened", d: "`w+` and `a+` are the same, because both delete the original content before writing new data" },
    explanation: "Based on Table 3.2.1, both `w+` and `a+` allow read/write and create a new file if it does not exist yet, but `w+` deletes the existing content from the beginning of the file while `a+` preserves the original content from the end of the file.",
  },
  "f5-3.2.2-q08": {
    prompt: "What is the effect if the tag `<form method='POST'>` is written WITHOUT stating the `action` attribute in a PHP file?",
    options: { a: "The form data is sent back to the same PHP file and processed by it when the submit button is clicked", b: "The form will forcibly change the sending method to `$_GET` and delete all the input", c: "The web browser will save the data directly into a `.txt` file on the server computer without going through PHP code", d: "The Apache web server will reject the request with an HTML syntax error" },
    explanation: "When the `action` attribute is not stated in `<form method='POST'>`, the user will be directed back to the same form object page to be processed by the PHP block on that page.",
  },
  "f5-3.2.2-q09": {
    prompt: "In the statement `$tarikh = date('d/m/Y h:i:s a', time());`, what do the format characters `Y` and `i` represent?",
    options: { a: "`Y` gives the 4-digit year value, while `i` gives the time value in minutes", b: "`Y` gives the 2-digit year value, while `i` gives the hour value in 24-hour time", c: "`Y` gives the name of the day of the week, while `i` gives the 'am' or 'pm' marker", d: "`Y` gives the month number 01–12, while `i` gives the day of the month 01–31" },
    explanation: "In the `date()` function, `d` = day (01–31), `m` = month (01–12), `Y` = 4-digit year, `h` = hour (01–12), `i` = minutes, and `a` = 'am' or 'pm'.",
  },
  "f5-3.2.2-q10": {
    prompt: "Rearrange the lines of PHP code for `SimpanTeks.php` in the correct order to create the file `LogMasuk.txt` and write the greeting `\"Selamat Datang\"`.",
    explanation: "The three compulsory steps of a text file operation in PHP are: (1) open the file with `fopen()`, (2) write the content with `fwrite()`, and (3) close the file with `fclose()`.",
  },
  "f5-3.2.2-q11": {
    prompt: "Rearrange the PHP block below so that the username together with a date/time stamp is recorded as a new line in `LogMasuk.txt` when the `Submit` button is pressed.",
    explanation: "After confirming `isset($_POST[\"Submit\"])`, the program prepares `$nama` and `$tarikh`, combines them in `$log` with `PHP_EOL`, writes `$log` using `fwrite()`, then closes the file with `fclose()`. The file is opened in mode `\"a\"` with `fopen()` inside the `if` block, either before or after `$nama`, `$tarikh` and `$log` are prepared, as long as it is before `fwrite()`.",
  },
  "f5-3.2.2-q12": {
    prompt: "A user types a name and password on a web page. A PHP script then writes the data to a text file. Where is the text file stored?",
    options: { a: "In the user's browser", b: "In the HTML tags of the form", c: "On the server computer", d: "In the user's keyboard" },
    explanation: "PHP is run by the server computer. So the data entered on the web page is saved on the server as a text file.",
  },
  "f5-3.2.2-q13": {
    prompt: "Three of the four basic operations on a text file are create/open, write and read. What is the other basic operation?",
    options: { a: "Editing", b: "Printing", c: "Compressing", d: "Translating" },
    explanation: "Editing means changing or adding to the content of a text file. Together with create/open, write and read, it makes up the four basic operations.",
  },
  "f5-3.2.2-q14": {
    prompt: "The script below fails to save the name in `Tetamu.txt`. What correction is needed?",
    options: { a: "Move the `fclose` line above the `fwrite` line", b: "Replace `fwrite` with `fgets` in the first line", c: "Remove the `fclose` line from the script", d: "Move the `fopen` line above the `fwrite` line" },
    explanation: "A text file must be opened before any operation is done on it. The correct order is fopen, fwrite, then fclose.",
  },
  "f5-3.2.2-q15": {
    prompt: "In the statement `$f = fopen(\"Skor.txt\",\"r\");`, what is the role of `$f`?",
    options: { a: "It stores the number of lines in the file", b: "It stands for the open text file", c: "It decides whether the file can be written to", d: "It renames the file to `f.txt`" },
    explanation: "$f is the variable that stands for the text file on the server. Other functions such as fwrite($f, ...) and fclose($f) use it to refer to the same file.",
  },
  "f5-3.2.2-q16": {
    prompt: "Two scripts open the same file. The first script can only read the file, while the second can only write to it. What makes the two scripts different?",
    options: { a: "The name of the file variable", b: "The access mode in `fopen()`", c: "The extension of the text file name", d: "The number of lines in the text file" },
    explanation: "The access mode decides which operations can be done on the file. For example, r is for reading only and w is for writing only.",
  },
  "f5-3.2.2-q17": {
    prompt: "A script must read and write the file `Stok.txt` starting from the beginning of the file, without clearing its content. Fill in the correct access mode.",
    explanation: "Mode r+ lets the file be read and written, with the pointer at the start of the file. Mode w+ clears the content, while mode a+ has its pointer at the end of the file.",
  },
  "f5-3.2.2-q18": {
    prompt: "The script file `Pelawat` contains text and PHP code. What file extension must it have to be recognised as a PHP file?",
    explanation: "A PHP file has the extension .php. It can contain text, JavaScript code and PHP code.",
  },
  "f5-3.2.2-q19": {
    prompt: "Mei presses the Hantar (submit) button on 5 March 2026. The value of `$_POST['nama']` is `Mei`. What is the value of `$log`?",
    explanation: "d gives a two-digit day (05), m gives a two-digit month (03) and Y gives a four-digit year. The dot only joins the strings and is not displayed.",
  },
  "f5-3.2.3-q01": {
    prompt: "Trace the line from the file `Biodata.txt` below. What value is stored in `$medan[3]` after the function `explode(',', $baris)` is run?",
    explanation: "Array indexes start from `0`: `$medan[0] = \"Khadijah\"`, `$medan[1] = \"Malaysia\"`, `$medan[2] = \"Siti Khadijah\"`, so `$medan[3]` is `\"4Bistari1\"`.",
  },
  "f5-3.2.3-q02": {
    prompt: "If one line in a text file contains **5 comma symbols** (`,`) separating the data items, how many array elements result from `explode(',', $baris)`?",
    explanation: "The number of elements separated by the `explode()` function is `bilangan simbol koma + 1` (number of comma symbols plus one), that is `5 + 1 = 6` elements (indexes 0 to 5).",
  },
  "f5-3.2.3-q03": {
    prompt: "What integer value is returned by the function `strcmp($nama, $user)` when both variables store exactly the SAME text (`\"Khadijah\"`)?",
    explanation: "The `strcmp()` function (string compare) returns the value `0` when both strings are completely the same (zero character differences).",
  },
  "f5-3.2.3-q04": {
    prompt: "The user enters the value `17` into the text box in `borang.php` and presses the `Hantar` (Submit) button. What full text is displayed in the browser by `berjaya.php`?",
    accept: ["Saya berumur 17 tahun. (I am 17 years old.)"],
    explanation: "The server replaces the block `<?php print $_POST['umur']; ?>` with the value `17`, then sends the complete text `Saya berumur 17 tahun.` to the browser.",
  },
  "f5-3.2.3-q05": {
    prompt: "Trace the `Biodata.php` excerpt below when the user enters `$nama = \"Farid\"` while `Biodata.txt` only contains the records `\"Khadijah\"` and `\"Amri\"`. What message will be printed at the end of the run?",
    accept: ["Rekod Tidak Dijumpai (Record Not Found)"],
    explanation: "Because no match is found in the `while` loop, the variable `$jumpa` stays `False`. The condition `if ($jumpa != True)` becomes true and prints `Rekod Tidak Dijumpai`.",
  },
  "f5-3.2.3-q06": {
    prompt: "Based on the HTML input element for the password in `LogMasuk.php` below, what value of the `type` attribute causes the password characters to be displayed as `*` symbols or hidden dots?",
    explanation: "The attribute `type=\"password\"` (or `\"Password\"`) hides the characters typed by the user with `*` symbols or circles for on-screen security.",
  },
  "f5-3.2.3-q07": {
    prompt: "Trace the code below and state the exact output displayed when `$nama = \"Ali\"` and `$katalaluan = \"rahsia123\"`.",
    accept: ["Gagal (Failed)"],
    explanation: "`strcmp(\"Ali\", \"Ali\") == 0` is true, but `strcmp(\"rahsia123\", \"rahsia\") == 0` is false because the password does not match, so the `else` branch prints `Gagal`.",
  },
  "f5-3.2.3-q08": {
    prompt: "When is a web page considered unique for each user?",
    options: { a: "When the page displays information specific to the logged-in user, such as their own biodata", b: "When the developer manually writes a separate `.html` file for every single visitor in the world", c: "When all visitors see the same static table content without any verification", d: "When the web page does not use any variables or data storage files" },
    explanation: "A server-side scripting language allows one template file such as `Biodata.php` to generate a dynamic display that is specific to the identity of the logged-in user.",
  },
  "f5-3.2.3-q09": {
    prompt: "What is the main difference between the form sending methods `POST` (`$_POST`) and `GET` (`$_GET`) in PHP?",
    options: { a: "`POST` sends data without displaying it in the URL, while `GET` displays the data parameters in the URL address bar", b: "`GET` encrypts passwords automatically in the database, while `POST` displays the password in the URL", c: "`POST` is only processed by the client browser, while only `GET` is sent to the web server", d: "`GET` can only send integer values, while `POST` can only send text strings" },
    explanation: "`method=\"POST\"` form data is not displayed in the browser URL, which makes it far more suitable for sensitive information such as passwords than `GET`, which sends key-value pairs in the URL.",
  },
  "f5-3.2.3-q10": {
    prompt: "In the program `Biodata.php`, what is the purpose of the statement `break;` placed right after `$jumpa = True;` inside the loop `while (!feof($f))`?",
    options: { a: "To end the loop immediately as soon as the matching user record is found", b: "To delete that user's record from the text file `Biodata.txt`", c: "To close the text file automatically without needing the function `fclose($f)`", d: "To skip the current line and go on to display the biodata of all the other students below it" },
    explanation: "When the username and password have been matched, `break;` exits the `while` loop so that the server does not waste time reading the remaining lines of the text file.",
  },
  "f5-3.2.3-q11": {
    prompt: "What does the expression `!feof($f)` do in the condition `while (!feof($f))` when reading the file `Biodata.txt`?",
    options: { a: "Continues the loop of reading lines as long as the file pointer has not reached the end of the file", b: "Reads only the last line of the text file and ignores all the earlier lines", c: "Makes sure the text file is deleted automatically as soon as the pointer reaches the end of the file", d: "Separates the text on each line using the comma symbol" },
    explanation: "`feof($f)` (file end-of-file) is true when the end of the file is reached, so `!feof($f)` makes sure the loop keeps running as long as there is still content to read.",
  },
  "f5-3.2.3-q12": {
    prompt: "In `LogMasuk.php`, the form tag is written as `<form action=\"Biodata.php\" method=\"POST\">`. What is the function of the attribute `action=\"Biodata.php\"`?",
    options: { a: "Determines the server script file that receives and processes the form data when the Masuk (Log in) button is pressed", b: "Names the text file where the username and password are stored on the server computer", c: "Downloads the PHP source code `Biodata.php` to the client's computer so that it can be run by the browser", d: "Sets the variable name `$_POST['Biodata.php']` that stores the form data in the script" },
    explanation: "The `action` attribute determines the destination URL or PHP script file on the server that is responsible for processing the form data sent by the user.",
  },
  "f5-3.2.3-q13": {
    prompt: "A small website does not have a database yet. The usernames, passwords and student details are kept in `Biodata.txt`. What is the role of this text file?",
    options: { a: "It acts like a database file", b: "It replaces the user's web browser", c: "It turns PHP code into HTML", d: "It encrypts the students' passwords" },
    explanation: "The text file acts like a database file because user information is stored in it first and read again when a user logs in.",
  },
  "f5-3.2.3-q14": {
    prompt: "Each line of `Biodata.txt` stores six items separated by commas: username, password, student name, class, gender and state of birth. Which line is correct?",
    explanation: "The line must have six items in the same order, separated by commas. explode() splits the items only at the commas.",
  },
  "f5-3.2.3-q15": {
    prompt: "One line of a text file contains `Ali,24,32,48,Matematik,3.20`. What does this example show?",
    options: { a: "A text file can store letters only", b: "Numbers must be in a separate file", c: "Each line can have one item only", d: "Numbers and text can be stored together" },
    explanation: "The content of a text file can be numbers, text or a mix of both. In this example, Ali and Matematik are text, while the rest are numbers.",
  },
  "f5-3.2.3-q16": {
    prompt: "Trace the code below. What output is displayed?",
    explanation: "explode() stores the first item at index 0, so $medan[0] is Rosli, $medan[1] is 5 Dinamik and $medan[2] is Kedah.",
  },
  "f5-3.2.3-q17": {
    prompt: "The file `Ahli.txt` has 4 lines of data and no empty line at the end. How many times is the loop body below run?",
    explanation: "The loop repeats as long as the end of the file has not been reached. fgets($f) reads one line each time, so the loop body runs once for each line.",
  },
  "f5-3.2.3-q18": {
    prompt: "`Biodata.txt` has the three lines below, in the order username, password and full name. Whose name is displayed when the user types `siti` and `bola3`?",
    explanation: "Both the username and the password must match. The first line has the same password but a different username, so only the third line matches.",
  },
  "f5-3.2.3-q19": {
    prompt: "Each line in a text file stores 8 items of book data. How many commas are needed in one line?",
    explanation: "The number of items is the number of commas plus one. So the number of commas is 8 - 1 = 7.",
  },
  "f5-3.2.3-q20": {
    prompt: "A user types `Aini`, but the text file stores `Aina`. What is the result of the condition `strcmp(\"Aini\", \"Aina\") == 0`?",
    options: { a: "True, because they have the same number of letters", b: "False, because the two texts are different", c: "True, because the first letters are the same", d: "An error, because strcmp accepts only numbers" },
    explanation: "strcmp returns 0 only when the two texts are the same. The last letter is different, so the result is not 0 and the condition is false.",
  },
  "f5-3.2.4-q01": {
    prompt: "Complete the access mode at `____` to open the file `Nombor.txt` for the purpose of only READING its content in `Purata.php`.",
    explanation: "Mode `r` (read) opens a text file for reading only, without the risk of deleting the original data as with mode `w`.",
  },
  "f5-3.2.4-q02": {
    prompt: "Complete the PHP function name at `____` to read one line of text from the file `$f` before it is separated by commas.",
    explanation: "The function `fgets($f)` reads one line of text from the file pointer `$f`, which is then split into an array by `explode(',', ...)`.",
  },
  "f5-3.2.4-q03": {
    prompt: "Complete the PHP function name at `____` to determine the number of elements in the array `$arrNombor`.",
    explanation: "The function `count($arrNombor)` returns the number of elements in the array so that the `for` loop knows how many times the addition must be repeated, and gives the divisor for the average value.",
  },
  "f5-3.2.4-q04": {
    prompt: "The file `Nombor.txt` contains one line `10,30,32,6,45,20`. Trace `Purata.php` and state the value of `$jumlah` after the `for` loop has finished running.",
    explanation: "The `for` loop adds all 6 elements from index 0 to 5: `10 + 30 + 32 + 6 + 45 + 20 = 143`.",
  },
  "f5-3.2.4-q05": {
    prompt: "Based on `gred.php` below, what value of `$gred` is assigned for the line in the file `Matematik.txt` that contains `\"Nadia,68\"`?",
    explanation: "`$markah` is `68`. The conditions `>= 80` and `>= 70` are false, while `elseif ($markah >= 60)` is true (range 60–69), so `$gred = \"C\"`.",
  },
  "f5-3.2.4-q06": {
    prompt: "Complete the PHP function name at `____` to separate the string `\"1,Johor,Johor Bahru\"` based on the comma separator into an array of three elements.",
    explanation: "The function `explode(pemisah, rentetan)` in PHP splits a text string into several array elements based on the separator character that is set.",
  },
  "f5-3.2.4-q07": {
    prompt: "Why is a large amount of data better stored in a text file and imported by a PHP script than asking the user to type it in one by one every time?",
    options: { a: "Data in a file can be read and processed repeatedly and automatically without being retyped", b: "A text file carries out average calculations and grade determination by itself without needing any PHP code", c: "A text file prevents the use of repetition structures such as `while` and `for` in PHP", d: "A text file can only store alphabetic data and rejects any integer numbers" },
    explanation: "Storing a large data set in a file allows a PHP program to import and manipulate it (such as finding the total, the average or a list of grades) quickly without repeated manual entry.",
  },
  "f5-3.2.4-q08": {
    prompt: "What will happen if the developer mistakenly writes `$f = fopen(\"Matematik.txt\", \"w\");` at the start of `gred.php` when wanting to import student marks?",
    options: { a: "The original content of the file `Matematik.txt` will be erased and become empty as soon as the file is opened", b: "The program still reads all the student names and marks as usual without any change", c: "New data will be added at the end of the text file automatically", d: "PHP will turn the file `Matematik.txt` into a MySQL table" },
    explanation: "Mode `\"w\"` deletes the existing content and opens the file for writing only; to import or read text file data, mode `\"r\"` must be used.",
  },
  "f5-3.2.4-q09": {
    prompt: "Given the statement `$lokasi = explode(',', '1, Johor, Johor Bahru');`. What values are stored in the first element and the third element of the array?",
    options: { a: "The first element (`$lokasi[0]`) stores `'1'` and the third element (`$lokasi[2]`) stores `' Johor Bahru'`", b: "The first element (`$lokasi[1]`) stores `'1'` and the third element (`$lokasi[3]`) stores `' Johor Bahru'`", c: "The first element (`$lokasi[0]`) stores `','` and the third element (`$lokasi[2]`) stores `'Johor'`", d: "The whole text is stored in `$lokasi[0]` because `explode()` does not accept the comma symbol" },
    explanation: "PHP arrays use zero-based indexes: the first element is at index `0` (`'1'`), the second element at index `1` (`' Johor'`), and the third element at index `2` (`' Johor Bahru'`).",
  },
  "f5-3.2.4-q10": {
    prompt: "Rearrange the lines of the program `Purata.php` in the correct logical order to read a list of numbers from `Nombor.txt`, calculate the total and the average value, and close the file.",
    steps: { s6: "print \"Total = \" . $jumlah . \"<br>Average Value = \" . $purata;" },
    explanation: "The program opens `Nombor.txt` in read mode (`\"r\"`), reads and splits the numbers into `$arrNombor`, calculates `$bilangan` with `count()`, adds the elements in the `for` loop, divides to get `$purata`, prints the result, and closes the file with `fclose($f)`. Because the numbers are already stored in `$arrNombor`, `fclose($f)` can also be placed anywhere after the reading `while` loop.",
  },
  "f5-3.2.4-q11": {
    prompt: "Rearrange the processing steps of `gred.php` to import student names and marks from `Matematik.txt` and display an HTML grade table.",
    steps: { s2: "print \"<table><th>Student Name</th><th>Mark</th><th>Grade</th>\";" },
    explanation: "The file is opened and the HTML table header is printed (these two steps can be written in any order) before the loop `while (!feof($f))` reads each line, determines the grade A to E, prints the row `<tr>...</tr>`, closes `</table>` outside the loop, and closes the file.",
  },
  "f5-3.2.4-q12": {
    prompt: "What is the value of `$bilangan` after the code below is run?",
    explanation: "explode() splits the text into four elements: 7, 3, 9 and 4. count() returns the number of elements, which is 4, not the total of their values (23).",
  },
  "f5-3.2.4-q13": {
    prompt: "The file `Suhu.txt` contains one line, `28,33,30,29`. What is the value of `$purata` after the code below is run?",
    explanation: "The total is 28 + 33 + 30 + 29 = 120 and there are 4 elements. Average = 120 / 4 = 30.",
  },
  "f5-3.2.4-q14": {
    prompt: "The array `$arr` stores 5, 8, 4 and 10. What is the value of `$jumlah` right after the repetition with `$x` equal to 2 is finished?",
    explanation: "$x starts from 0. After $x = 0, 1 and 2, the elements added are 5 + 8 + 4 = 17. The value 10 is added only when $x = 3.",
  },
  "f5-3.2.4-q15": {
    prompt: "Hana scores 80 marks and Ivan scores 79 marks. What grades does the code below give?",
    explanation: "80 meets the condition >= 80, so Hana gets A. 79 fails the first condition but meets >= 70, so Ivan gets B.",
  },
  "f5-3.2.4-q16": {
    prompt: "A script finds the average with `$purata = $jumlah / 6;`. The result is right for a file with 6 numbers but wrong when the file has 9 numbers. What is the best correction?",
    explanation: "The average is the total divided by the number of elements. $bilangan from count() changes with the data, so the code is right for a file of any size.",
  },
  "f5-3.2.4-q17": {
    prompt: "The file `Jualan.txt` stores daily sales in one line separated by commas. Put the steps of the script that finds the average sales in order.",
    steps: { s1: "Open `Jualan.txt` in mode `r`", s2: "Read the line and split its values with `explode()`", s3: "Get the number of values with `count()`", s4: "Add each value to the total in a `for` loop", s5: "Divide the total by the number of values", s6: "Display the average sales" },
    explanation: "The values must be read and split before they can be counted. count() comes first because both the for loop and the division use that number.",
  },
  "f5-3.2.4-q18": {
    prompt: "Each line of `Matematik.txt` has a name followed by a mark, for example `Lim,85`. Fill in the index to get the mark.",
    explanation: "After explode(), the first item is at index 0 (the name), so the mark is at index 1.",
  },
  "f5-3.2.5-q01": {
    prompt: "Complete the PHP function name at `____` to make a connection to the MySQL database server on the local computer (`localhost`).",
    explanation: "The function `mysqli_connect(\"hoskomputer\", \"namapengguna\", \"katalaluan\")` is the first step in building a connection between a PHP script and the MySQL server.",
  },
  "f5-3.2.5-q02": {
    prompt: "After the connection `$con` is successfully made, complete the PHP function name at `____` to select the database named `dbPelajar`.",
    explanation: "The second step is to select the name of the MySQL database to be used through `mysqli_select_db($con, \"dbPelajar\")`.",
  },
  "f5-3.2.5-q03": {
    prompt: "Complete the PHP function name at `____` to run the SQL query statement to get all the records from the table `MURID`.",
    explanation: "The function `mysqli_query($con, \"SELECT * FROM MURID\")` sends the SQL statement to the database and returns the result set into `$hasil`.",
  },
  "f5-3.2.5-q04": {
    prompt: "Complete the PHP function name at `____` in the `while` loop condition to take record rows one by one from `$hasil` as the array `$row`.",
    explanation: "The function `mysqli_fetch_array($hasil)` (or `mysqli_fetch_assoc`) extracts each query result row into the array `$row` so that field values such as `$row['NAMA']` can be accessed.",
  },
  "f5-3.2.5-q05": {
    prompt: "Complete the PHP function name at `____` to end the connection `$con` to the MySQL database at the end of the script `Senarai.php`.",
    explanation: "The fourth and last step in database interaction is to end the connection using `mysqli_close($con);`.",
  },
  "f5-3.2.5-q06": {
    prompt: "The table `MURID` has the fields `NOMURID`, `NAMA`, `KELAS`, and `NEGERILAHIR`. Complete the array key at `$row['____']` to get the student's state of birth.",
    explanation: "The associative index in `$row` must match exactly the column/field name in the database table, which is `'NEGERILAHIR'`.",
  },
  "f5-3.2.5-q07": {
    prompt: "Why are the four steps of database access in PHP (connect → select database → make query → end connection) described as sequential steps (sequential)?",
    options: { a: "A query cannot be run before a connection to the server is made and a database is selected first", b: "All four functions can be called in any random order without affecting the output", c: "The database connection must be closed with `mysqli_close()` before `mysqli_query()` is run", d: "Each step needs to be written in four different web browsers" },
    explanation: "Each step depends on the result of the step before it: `$con` from `mysqli_connect()` is needed by `mysqli_select_db()` and `mysqli_query()`, before it is finally closed with `mysqli_close($con)`.",
  },
  "f5-3.2.5-q08": {
    prompt: "What is the function of the checking block `if (!$con) { die('Sambungan Gagal' . mysqli_connect_error()); }` right after `mysqli_connect()`?",
    options: { a: "Stops the script and displays the cause of the error if the connection to the MySQL server fails", b: "Deletes the database automatically when the connection is successfully made so that old data does not overlap", c: "Lists all the records from the table `MURID` when `$con` is true", d: "Encrypts the user's password in the web browser" },
    explanation: "If the connection fails, `$con` is false (`!$con` becomes true). The `die()` function ends the script immediately while printing the connection error message `mysqli_connect_error()`.",
  },
  "f5-3.2.5-q09": {
    prompt: "Why are sensitive fields in a database table, such as passwords and credit card numbers, usually stored in encrypted form (encrypted)?",
    options: { a: "So that confidential data cannot be read by unauthorised parties if the database is broken into", b: "So that the function `mysqli_connect()` no longer needs the host name and username when making a connection", c: "To convert the MySQL table into an ordinary `.txt` text file", d: "Because MySQL is not able to store ordinary letter characters in a `varchar` field" },
    explanation: "Encryption protects sensitive data such as passwords and credit card numbers so that it cannot be read in plain text by unauthorised parties.",
  },
  "f5-3.2.5-q10": {
    prompt: "Rearrange the lines of PHP code according to the correct four sequential steps to connect to the database `dbPelajar`, get the `MURID` records, and close the connection.",
    steps: { s2: "if (!$con) { die('Connection Failed' . mysqli_connect_error()); }" },
    explanation: "The compulsory order is: make the connection (`mysqli_connect`), verify the connection (`if (!$con)`), select the database (`mysqli_select_db`), run the query (`mysqli_query`), and close the connection (`mysqli_close`).",
  },
  "f5-3.2.5-q11": {
    prompt: "Rearrange the parts of the program `Senarai.php` to display all the records of the table `MURID` in an HTML table after the database is selected.",
    steps: { s1: "print \"<table border='1'><tr><th>Student No</th><th>Name</th></tr>\";" },
    explanation: "The table header is printed and `mysqli_query()` is run (these two steps can be written in any order) before the loop `while ($row = mysqli_fetch_array($hasil))` extracts each field and prints the `<tr>` row, followed by the closing `</table>` and `mysqli_close($con)`.",
  },
  "f5-3.2.5-q12": {
    prompt: "In `mysqli_connect(\"localhost\",\"root\",\"\")`, what does `\"root\"` stand for?",
    options: { a: "The database username", b: "The name of the chosen database", c: "The database password", d: "The name of the table to read" },
    explanation: "The three values are the host name (localhost), the username (root) and the password (empty). The database is chosen later with mysqli_select_db.",
  },
  "f5-3.2.5-q13": {
    prompt: "The connection to the server is stored in `$con`. Which statement correctly chooses the database `dbKoperasi`?",
    explanation: "mysqli_select_db takes the connection and the name of the database. mysqli_query takes an SQL statement, not the name of a database.",
  },
  "f5-3.2.5-q14": {
    prompt: "The table `GURU` has 5 records. How many times does the code below print the word `Cikgu`?",
    explanation: "The SELECT query without WHERE takes all five records. Each while repetition takes one record, so print runs 5 times.",
  },
  "f5-3.2.5-q15": {
    prompt: "The current record in `$row` has `NOMURID` CL009, `NAMA` Farah, `KELAS` 5 Bakti and `NEGERILAHIR` Johor. What is the output of the code below?",
    explanation: "Values are taken from the record with the field name as the key. $row['NAMA'] gives Farah and $row['KELAS'] gives 5 Bakti.",
  },
  "f5-3.2.5-q16": {
    prompt: "The script below cannot display records from the table `AHLI` in the database `dbKelab`. Which step is missing?",
    options: { a: "Making the connection", b: "Making the query", c: "Choosing the database", d: "Ending the connection" },
    explanation: "The four steps are in sequence: connect, choose the database, make the query and end the connection. mysqli_select_db($con,\"dbKelab\") must come before mysqli_query.",
  },
  "f5-3.2.5-q17": {
    prompt: "Fill in the variable that must be passed to `mysqli_fetch_array` so that the book records can be read.",
    explanation: "The result of mysqli_query is stored in $senarai. mysqli_fetch_array takes records from that query result, not from the connection $con.",
  },
  "f5-3.2.5-q18": {
    prompt: "A website displays a list of medicines from a pharmacy database. Put the work done by the PHP script in order.",
    steps: { s1: "Connect to the database server", s2: "Choose the pharmacy database", s3: "Send a SELECT query to the medicine table", s4: "Fetch and display the records one by one", s5: "End the connection to the database" },
    explanation: "The steps are in sequence. Data cannot be obtained without a connection, and the connection is ended after all the records are displayed.",
  },
  "f5-3.2.6-q01": {
    prompt: "This `DaftarPelajar.php` program should display an error when the e-mail address does NOT follow a valid format, but instead it displays an error when the e-mail is valid! Press the line that contains the logic error.",
    lines: { "1": "    $errEmail = \"Please enter email\";", "5": "        $errEmail = \"The email address entered does not follow the format\";" },
    explanation: "Line 5 is missing the negation operator `!`. It should be written `if (!filter_var($email, FILTER_VALIDATE_EMAIL))` so that the error message is only set when the e-mail format is NOT valid.",
  },
  "f5-3.2.6-q02": {
    prompt: "This script should display `\"Sila Masukkan Nama\"` (Please enter name) when the `Nama` field is left empty, but it displays the error when the user HAS filled in the name. Press the wrong line.",
    lines: { "2": "        $errName = \"Please enter name\";" },
    explanation: "Line 2 uses `!empty(...)` (not empty) whereas we want to detect an empty field. It must be written `if (empty($_POST[\"Nama\"]))`.",
  },
  "f5-3.2.6-q03": {
    prompt: "This registration form is sent using `method=\"POST\"`, but the PHP validation block is never run after the `Daftar` (Register) button is clicked. Press the line with the problem.",
    lines: { "4": "        $errNoMurid = \"Please enter student number\";" },
    explanation: "Line 3 checks `\"GET\"` whereas the form is sent through `method=\"POST\"`. It should be `if ($_SERVER[\"REQUEST_METHOD\"] == \"POST\")`.",
  },
  "f5-3.2.6-q04": {
    prompt: "In `DaftarPelajar.php`, validation messages such as `Sila Masukkan Nama` (Please enter name) should be displayed in red `#FF0000`, but they are displayed in ordinary black. The label `Nama Murid *` (Student Name *), however, is displayed in bold as intended. Press the line that causes this problem.",
    lines: { "1": "<title>Register New Student Information</title>", "7": "<td class=\"tajuk\">Student Name *</td>" },
    explanation: "The selector for a `class` attribute must start with a full stop, like `.tajuk` on line 5, which works. Line 4 `error { ... }` selects an element named `<error>`, which does not exist, so it must be written `.error { color: #FF0000; }` so that `<span class=\"error\">` is displayed in red.",
  },
  "f5-3.2.6-q05": {
    prompt: "This test mark validation must accept numbers in the range `0` to `100` only. However, negative marks such as `-15` or a mark of `120` are still accepted as valid! Press the wrong condition line.",
    lines: { "2": "    $errMarkah = \"Please enter mark\";", "4": "    $errMarkah = \"Mark must be a number\";", "6": "    $errMarkah = \"Mark must be between 0 and 100\";" },
    explanation: "No number can be less than 0 AND greater than 100 at the same time! The logical operator on line 6 should use OR (`||`), that is `elseif ($markah < 0 || $markah > 100)`.",
  },
  "f5-3.2.6-q06": {
    prompt: "Even though the user has typed the student number in the text box, the program always displays the error `\"Sila Masukkan Nombor Murid\"` (Please enter student number). The HTML form (last two lines) is correct and follows the textbook. Press the wrong PHP line.",
    lines: { "2": "        $errNoMurid = \"Please enter student number\";", "6": "<td>Student No *</td>" },
    explanation: "The `<input>` element uses the attribute `name=\"NoMurid\"`, but line 2 checks `$_POST[\"NomborMurid\"]`, which does not exist (so `empty()` is always true). It must be `$_POST[\"NoMurid\"]`.",
  },
  "f5-3.2.6-q07": {
    prompt: "This script wants to make sure the password is at least 8 characters long, but it rejects a 10-character password and accepts a 3-character password! Press the wrong line.",
    lines: { "2": "    $errPass = \"Password must be filled in\";", "4": "    $errPass = \"Password must be at least 8 characters\";" },
    explanation: "To make sure of a minimum length of 8 characters, the error should be triggered when the length is less than 8 (`strlen($pass) < 8`), not `> 8`.",
  },
  "f5-3.2.6-q08": {
    prompt: "What is the function of `htmlspecialchars($_SERVER[\"PHP_SELF\"])` in the `action` attribute of the form in `DaftarPelajar.php`?",
    options: { a: "Converts special characters such as `<` and `>` into HTML entities to prevent script injection", b: "Checks whether the user's e-mail address has the `@` symbol and a valid domain name", c: "Saves form data automatically into a MySQL table without using `mysqli_query()`", d: "Makes sure all text boxes marked `*` are not left empty before the form is sent to the server" },
    explanation: "The function `htmlspecialchars()` converts HTML special characters (`<` → `&lt;`, `>` → `&gt;`, `&` → `&amp;`, `\"` → `&quot;`, `'` → `&#039;`) to prevent the exploitation of malicious scripts through the form URL.",
  },
  "f5-3.2.6-q09": {
    prompt: "What is the meaning of the asterisk symbol (`*`) placed on field labels such as `No Murid *`, `Nama Murid *`, and `E-mail *` in a registration form?",
    options: { a: "Marks a required field that must be filled in by the user before the data is saved", b: "Marks that the content of the field will be displayed as `*` symbols like a password field", c: "Marks an optional field that the user can ignore", d: "Marks that the field only accepts decimal values" },
    explanation: "Not all fields in a form must be filled in (for example an optional address or telephone), while fields marked `*` are required fields that must be confirmed as not empty before saving.",
  },
  "f5-3.2.6-q10": {
    prompt: "Why do web developers also consider validating input data on the client computer using JavaScript in addition to PHP validation on the server?",
    options: { a: "The user receives immediate feedback because a form that fails validation is not sent to the server", b: "Because JavaScript validation in the browser is completely sufficient and cannot be bypassed at all by hackers", c: "Because PHP does not have any function to check for empty fields or e-mail format", d: "So that the MySQL database can be moved into the client's browser" },
    explanation: "Client-side validation with JavaScript gives instant feedback without waiting for the form to be sent to the server, while server-side validation remains compulsory for data security.",
  },
  "f5-3.2.6-q11": {
    prompt: "Which of the following is NOT one of the four common ways of validating (validation) user input in a web page form?",
    options: { a: "Making a `.sql` backup file using the Export menu every time the user types a character", b: "Making sure that the content of input fields that must be filled with data is not left empty", c: "Checking whether the field content follows the set format, such as an e-mail or telephone number", d: "Checking whether the content of a numeric field meets certain range criteria, such as marks between 0 and 100" },
    explanation: "The four common ways of validating input are: checking that required fields are not empty, checking that the format is followed (e-mail/telephone), checking numeric criteria (for example 0–100), and checking whether the form has been sent to the server.",
  },
  "f5-3.2.6-q12": {
    prompt: "Which group lists four input fields that are usually found in a web form?",
    options: { a: "Text box, web server, list box, primary key", b: "Text file, radio button, database, submit button", c: "Text box, radio button, list box, submit button", d: "Text box, radio button, while loop, backup file" },
    explanation: "A form usually contains a text box, radio buttons, a list box and a submit button.",
  },
  "f5-3.2.6-q13": {
    prompt: "The field `No Murid` is compulsory in a registration form, but the user leaves it empty. What happens when the data is saved to the database?",
    options: { a: "The registration succeeds as usual", b: "The database fills in a random number", c: "All the other student records are deleted", d: "An error occurs and the registration fails" },
    explanation: "A compulsory field must be filled in. If it is empty, an error occurs when the data is saved and the registration fails, which is why empty fields must be checked.",
  },
  "f5-3.2.6-q14": {
    prompt: "Why must user input go through validation before it is saved?",
    options: { a: "To change the form from HTML to SQL", b: "To avoid errors when the data is saved", c: "To speed up the user's Internet connection", d: "To make a backup copy of the database" },
    explanation: "Validation makes sure the input is complete and in the right format. This avoids errors when the data is saved to the database.",
  },
  "f5-3.2.6-q15": {
    prompt: "The page `Daftar.php` has just been opened and the user has not pressed the submit button. Why does the code below show no error message?",
    options: { a: "The form has not been sent to the server yet", b: "The field `emel` has been filled in correctly", c: "The function `empty()` cannot check an email", d: "The browser cannot display PHP code" },
    explanation: "The first line checks whether the form has been sent with the POST method. Until the form is sent, the field check inside it is not run.",
  },
  "f5-3.2.6-q16": {
    prompt: "A school takes registrations through an online form. Why must this form be protected with correct data validation?",
    options: { a: "A form without checks cannot show colours", b: "The server cannot accept more than one form", c: "An online form cannot have a text box", d: "Hackers can get data through a form" },
    explanation: "A form is one of the ways hackers use to get data. Correct validation helps to protect the data in the form.",
  },
  "f5-3.2.6-q17": {
    prompt: "A script accepts a mark only if `$markah >= 0 && $markah <= 100` is true. The user types four values: 100, 0, 101 and 55. Which value is rejected?",
    explanation: "The equals sign (=) in both conditions lets 0 and 100 be accepted. 101 is more than 100, so the second condition is false and the value is rejected.",
  },
  "f5-3.2.6-q18": {
    prompt: "The message \"Sila Masukkan Kelas\" (please enter the class) does not appear when the box `kelas` is left empty but the box `nama` is filled in. Tap the wrong line.",
    explanation: "The third line checks the field nama again instead of the field kelas. It should be if (empty($_POST[\"kelas\"])).",
  },
  "f5-3.2.6-q19": {
    prompt: "A form has boxes named `emel` and `telefon`. The user types a valid email address, but the email error message still appears. Tap the wrong line.",
    explanation: "The value being checked comes from the telefon (phone) box, so it is not in email format. The first line should take $_POST[\"emel\"].",
  },
  "f5-3.2.7-q01": {
    prompt: "Arrange the steps for launching the server environment and opening the `phpMyAdmin` interface on the local computer.",
    steps: { s1: "Open the XAMPP Control Panel window", s2: "Click the 'Start' button in the Apache and MySQL sections until both turn green", s3: "Open a web browser and type http://localhost/dashboard in the address bar", s4: "Click the 'phpMyAdmin' menu on the XAMPP dashboard page" },
    explanation: "Before building or accessing a database, the Apache Web Server and MySQL database must be activated from the XAMPP Control Panel first, before browsing to `http://localhost/dashboard` and choosing `phpMyAdmin`.",
  },
  "f5-3.2.7-q02": {
    prompt: "Arrange the steps for building a new database named `dbPelajar` using the `phpMyAdmin` application.",
    steps: { s1: "Click the 'Databases' menu at the top left of the phpMyAdmin window", s2: "Enter the database name 'dbPelajar' in the 'Create database' field", s3: "Choose the collation standard 'utf8_general_ci' in the 'Collation' field", s4: "Click the 'Create' button to build the new database" },
    explanation: "In `phpMyAdmin`, a new database is built through the `Databases` menu → fill in the name in `Create database` and choose the Collation `utf8_general_ci` (these two fields can be filled in any order) → click `Create`.",
  },
  "f5-3.2.7-q03": {
    prompt: "Arrange the steps for updating a table structure (changing or removing fields) in the database `dbPelajar` through `phpMyAdmin`.",
    steps: { s1: "Log in to the phpMyAdmin page", s2: "Click the database 'dbPelajar' and choose the table to be updated", s3: "Click the 'Structure' menu tab to display the list of table fields", s4: "Click 'Change' to change a field or click 'Drop' to remove a field" },
    explanation: "Updating the field structure of a table in `phpMyAdmin` is done through the `Structure` tab, using the action `Change` (change) or `Drop` (remove).",
  },
  "f5-3.2.7-q04": {
    prompt: "Arrange the steps for making a data backup (`backup`) of the database `dbPelajar` using `phpMyAdmin`.",
    steps: { s1: "Log in to the phpMyAdmin page", s2: "Click the name of the database 'dbPelajar' to be backed up", s3: "Click the 'Export' menu on the top navigation bar", s4: "Type the backup file name, such as 'dbPelajarBackup', in the template field", s5: "Click the 'Go' button to download the backup file 'dbPelajarBackup.sql'" },
    explanation: "The backup process (`backup`) in `phpMyAdmin` uses the `Export` menu and produces a file with the extension `.sql` (for example `dbPelajarBackup.sql`).",
  },
  "f5-3.2.7-q05": {
    prompt: "Arrange the steps for restoring (`restore`) a database from a `.sql` backup file using `phpMyAdmin`.",
    steps: { s1: "Log in to the phpMyAdmin page", s2: "Click the name of the target database to be restored", s3: "Click the 'Import' menu on the top navigation bar", s4: "Click the 'Choose File' button in the 'File to import' field and choose the .sql backup file", s5: "Click the 'GO' button to restore the database to its original state" },
    explanation: "The restore process (`restore`) needs an existing `.sql` backup file and is carried out through the menu `Import` → `Choose File` → `GO`.",
  },
  "f5-3.2.7-q06": {
    prompt: "In the `phpMyAdmin` application, which pair of menus is CORRECT for the process of backing up (`backup`) and restoring (`restore`) a database?",
    options: { a: "Backing up (`backup`) uses the `Export` menu, while restoring (`restore`) uses the `Import` menu", b: "Backing up (`backup`) uses the `Import` menu, while restoring (`restore`) uses the `Export` menu", c: "Both backing up and restoring are done through the `Drop` button on the `Structure` tab", d: "Backing up (`backup`) uses the `Collation` menu, while restoring (`restore`) uses the `Change` menu" },
    explanation: "The `Export` command outputs the database structure and data into a `.sql` backup file, while the `Import` command puts the `.sql` file back in to restore the database.",
  },
  "f5-3.2.7-q07": {
    prompt: "What is the function of choosing the `Collation` (such as `utf8_general_ci`) when building a new database in `phpMyAdmin`?",
    options: { a: "Sets the standard for encoding and ordering letters and numbers in the database", b: "Sets the administrator password for the Apache and MySQL servers in the XAMPP package before the database is built", c: "Makes an automatic backup table every hour into a `.txt` text file", d: "Removes all fields that have repeated data" },
    explanation: "`Collation` contains the standard for ordering letters and numbers in database tables; the textbook specifies choosing `utf8_general_ci`.",
  },
  "f5-3.2.7-q08": {
    prompt: "Why do system administrators usually name backup files with the date and time included, such as `BackupdbPelajar_2016-12-31_08_45_11.sql`?",
    options: { a: "It makes it easier for the administrator to choose the latest backup file during the restore process (Restore)", b: "Because MySQL rejects any `.sql` file that does not contain a date in the year 2016", c: "So that the backup file can be opened and restored without needing to turn on the MySQL service in XAMPP", d: "To delete the original database as soon as the clock shows 8.45 in the morning" },
    explanation: "Naming backup files with the date and time included makes it easier for the administrator to choose the correct and latest backup copy when data is lost or damaged.",
  },
  "f5-3.2.7-q09": {
    prompt: "What file extension (file extension) is produced when a MySQL database is successfully backed up through the `Export` function in `phpMyAdmin`?",
    options: { a: "`.sql` (for example `dbPelajarBackup.sql`)", b: "`.php` (for example `dbPelajarBackup.php`)", c: "`.html` (for example `dbPelajarBackup.html`)", d: "`.exe` (for example `dbPelajarBackup.exe`)" },
    explanation: "A MySQL database backup file is saved with the extension `.sql`, which contains SQL commands to rebuild the table structure and re-insert the data records.",
  },
  "f5-3.2.7-q10": {
    prompt: "Why are the backup (`backup`) and restore (`restore`) facilities considered to complement each other in ensuring data security?",
    options: { a: "A backup file is useless without the ability to restore it when data is damaged, and restoring needs a backup file", b: "The restore process (`restore`) can bring back all deleted records even if no backup file was ever made", c: "Both aim to replace the need for user passwords on a website", d: "Backup and restore are only used once, when installing the XAMPP software" },
    explanation: "A backup stores a safe copy of the database, while restoring returns that copy to the system when damage occurs; the two are key complements in data security.",
  },
  "f5-3.2.7-q11": {
    prompt: "Which statement describes phpMyAdmin correctly?",
    options: { a: "A scripting language for building forms", b: "A web browser installed with XAMPP", c: "A web-based GUI application for MySQL", d: "A text file that stores student records" },
    explanation: "phpMyAdmin gives a graphical interface (GUI) that opens in a web browser, so that MySQL databases are easy to manage.",
  },
  "f5-3.2.7-q12": {
    prompt: "Which of these is NOT a use of phpMyAdmin?",
    options: { a: "Creating a new database for a cooperative", b: "Designing HTML forms for a website", c: "Updating the structure of a database table", d: "Restoring a database from a backup file" },
    explanation: "phpMyAdmin is used to create, update, back up and restore a database. HTML forms are written in the web page files.",
  },
  "f5-3.2.7-q13": {
    prompt: "The disk of a cooperative's server breaks and all the sales data is lost. Which action should have been taken before this happened?",
    options: { a: "Changing the database collation", b: "Removing unused fields", c: "Making a backup of the database", d: "Renaming the sales table" },
    explanation: "A backup keeps data safe if damage or loss happens. Without a backup file, there is no data to restore.",
  },
  "f5-3.2.7-q14": {
    prompt: "On Monday, a backup is made when the table has 50 records. On Wednesday, a new backup is made with 62 records. On Friday, the table has 70 records when the database is damaged. How many records are there after the latest backup is restored?",
    options: { a: "62 records", b: "50 records", c: "70 records", d: "112 records" },
    explanation: "Restoring brings the database back to its state at the latest backup, which is Wednesday with 62 records. Records added after that are not in the backup file.",
  },
  "f5-3.2.7-q15": {
    prompt: "In the XAMPP control panel, Apache is green but MySQL is not. What must be done before a database can be built?",
    options: { a: "Click the Stop button for Apache", b: "Import the latest backup file", c: "Install a new web browser", d: "Click the Start button for MySQL" },
    explanation: "Green shows that a service is running. Both Apache and MySQL must be started before phpMyAdmin is used to build a database.",
  },
  "f5-3.2.7-q16": {
    prompt: "The database `dbKelab` has to be backed up today and restored after it is damaged next week. Put the actions in phpMyAdmin in the correct order.",
    steps: { s1: "Choose `dbKelab` and click the Export menu", s2: "Name the backup file and click Go", s3: "Click the Import menu after the database is damaged", s4: "Click Choose File and find the backup file", s5: "Click Go to restore the database" },
    explanation: "Export produces the .sql backup file. That file must exist before Import can restore the database.",
  },
  "f5-3.2.7-q17": {
    prompt: "In the Structure tab of phpMyAdmin, the field `Tel` has to be renamed to `NoTelefon` without removing the field. Which link must be clicked on the row of the field `Tel`?",
    explanation: "Change lets you edit the name or properties of a field. Drop removes the field from the table.",
  },
  "f5-3.2.8-q01": {
    prompt: "Complete the SQL keyword at `____` to build a new table named `PENGGUNA` in the database.",
    explanation: "The `CREATE TABLE` statement is an SQL Action Query used to create a new table structure along with the data type of each field.",
  },
  "f5-3.2.8-q02": {
    prompt: "Complete the two SQL keywords at `____` to add one new student record to the table `MURID`.",
    explanation: "The Action Query command `INSERT INTO nama_jadual VALUES (...)` is used to insert a new record row into a database table.",
  },
  "f5-3.2.8-q03": {
    prompt: "Complete the SQL filter clause keyword at `____` to select all the records of students who come from the state of `'KEDAH'` only.",
    explanation: "In a Select Query (`SELECT`), the `WHERE` clause sets the search criteria so that only rows that meet the condition `NEGERILAHIR = 'KEDAH'` are returned.",
  },
  "f5-3.2.8-q04": {
    prompt: "In `Negeri.php`, the drop-down list element is written as `<select id=\"PilihanNegeri\" name=\"Negeri\">`. Complete the key `$_POST[\"____\"]` in `PelajarNegeri.php` to get the state chosen by the user.",
    explanation: "PHP takes the value of the `<select>` choice based on the attribute `name=\"Negeri\"` (not the attribute `id=\"PilihanNegeri\"`).",
  },
  "f5-3.2.8-q05": {
    prompt: "Complete the SQL operator at `____` to find all students whose names start with the word `'Siti'` followed by any characters (`'Siti%'`).",
    explanation: "The `LIKE` operator is used with the wildcard character `%` in the `WHERE` clause to search for partial text pattern matches.",
  },
  "f5-3.2.8-q06": {
    prompt: "Trace the MySQL command below (Reinforcement Exercise 3.2 Question 9). What value is stored in the field/column `b` in the table `TEST` after this command is run?",
    explanation: "The values in `VALUES (1, 2, 3)` are matched according to the order of the field list `(a, b, c)`: `a = 1`, `b = 2`, and `c = 3`.",
  },
  "f5-3.2.8-q07": {
    prompt: "What is the exact difference between an **Action Query** and a **Select Query** in an SQL database?",
    options: { a: "An Action Query creates tables or changes data, while a Select Query retrieves data to be displayed", b: "An Action Query only uses the `SELECT` command, while a Select Query uses the commands `CREATE TABLE` and `INSERT INTO`", c: "A Select Query deletes each record as soon as the record is displayed on the browser screen", d: "An Action Query is run in ordinary HTML without needing a MySQL server" },
    explanation: "An Action Query changes the structure or content of the database (`CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`), while a Select Query (`SELECT`) extracts existing data to be displayed, printed, or copied.",
  },
  "f5-3.2.8-q08": {
    prompt: "What is the difference in results between the statements `SELECT * FROM MURID;` and `SELECT NAMA, KELAS FROM MURID;`?",
    options: { a: "`SELECT *` retrieves all the fields of the table `MURID`, while `SELECT NAMA, KELAS` only retrieves those two fields", b: "`SELECT *` only retrieves the first row of the table, while `SELECT NAMA, KELAS` retrieves all the rows", c: "`SELECT NAMA, KELAS` is an Action Query that removes the fields `NOMURID` and `NEGERILAHIR` from the table", d: "Both produce an error because SQL does not allow more than one field to be selected" },
    explanation: "The symbol `*` in `SELECT *` represents all the columns/fields in the table, while listing `NAMA, KELAS` limits the query result to those two columns only.",
  },
  "f5-3.2.8-q09": {
    prompt: "In the statement `CREATE TABLE MURID ( ..., UNIQUE KEY NOMURID (NOMURID) );`, what is the function of the `UNIQUE KEY` constraint on the field `NOMURID`?",
    options: { a: "Makes sure no two student records in the table have the same `NOMURID` value", b: "Allows all students to share the same `NOMURID` value in the table", c: "Encrypts student names automatically when they are displayed in an HTML table", d: "Prevents the field `NOMURID` from being used in a `WHERE` clause" },
    explanation: "`UNIQUE KEY` guarantees that values in the `NOMURID` column are unique so that each student record has a different identifier.",
  },
  "f5-3.2.8-q10": {
    prompt: "Rearrange the lines of PHP code in `PelajarNegeri.php` to receive the state choice from the form, run a Select Query with the parameter `NEGERILAHIR`, and display the result.",
    explanation: "The script gets `$_POST[\"Negeri\"]`, connects and selects `dbPelajar`, builds the string `$sql` with the clause `WHERE NEGERILAHIR`, runs `mysqli_query()`, displays the rows through `mysqli_fetch_array()`, and closes the connection. `$namaNegeri` and `$sql` can be prepared before or after the connection is made, as long as `$sql` is built after `$namaNegeri` and before `mysqli_query()`.",
  },
  "f5-3.2.8-q11": {
    prompt: "Rearrange the structure of the HTML elements in `Negeri.php` to form a drop-down list box of states that sends data to `PelajarNegeri.php`.",
    steps: { s2: "  Choose State: <select id=\"PilihanNegeri\" name=\"Negeri\">" },
    explanation: "The `<option>` elements must be inside the `<select>...</select>` pair, and both `<select>` and the `<input type=\"submit\">` button must be inside `<form action=\"PelajarNegeri.php\" method=\"POST\">...</form>`. The order of the two `<option>` elements only determines the display order in the list, so either Johor or Kedah can be listed first.",
  },
  "f5-3.2.8-q12": {
    prompt: "Member information has been stored in a database. Which mechanism is used to get the information back?",
    options: { a: "Validation", b: "A query", c: "A backup", d: "Normalisation" },
    explanation: "A query is the mechanism for getting information back from a database. Validation checks the input before data is stored.",
  },
  "f5-3.2.8-q13": {
    prompt: "Queries follow a set format. What is the short name of the language that most database management systems use for writing queries?",
    explanation: "Most database management systems use Structured Query Language (SQL). PHP only sends the SQL statement to MySQL.",
  },
  "f5-3.2.8-q14": {
    prompt: "What does a query do with the data in a database?",
    options: { a: "It turns the data in a table into small picture files", b: "It moves the database to the client's computer", c: "It checks the email format before the form is sent", d: "It finds and arranges data from one or more tables" },
    explanation: "A query finds and arranges data according to search criteria, and the data can come from one or more tables.",
  },
  "f5-3.2.8-q15": {
    prompt: "A teacher runs a query to get a list of students from Kedah. What can be done with the result of the query?",
    options: { a: "It can be displayed, printed or saved", b: "It can only be displayed on the screen", c: "It can only be saved, not displayed", d: "It can only be printed by the administrator" },
    explanation: "The result of a query can be displayed on the screen, printed or copied/saved, as the user needs.",
  },
  "f5-3.2.8-q16": {
    prompt: "Which of the four queries below is an action query?",
    explanation: "UPDATE changes data, so it is an action query. SELECT only takes data that already exists, so it is a select query.",
  },
  "f5-3.2.8-q17": {
    prompt: "A user picks `KEDAH` from the list box `Negeri`. Based on the table `MURID` below, how many records does the query find?",
    explanation: "The value KEDAH is joined into the SQL statement as WHERE NEGERILAHIR = 'KEDAH'. The matching records are CL001, CL003 and CL005.",
  },
  "f5-3.2.8-q18": {
    prompt: "A user wants to see a list of students by state. Put the events in order from the user's choice until the list is displayed.",
    steps: { s1: "The user picks a state from the list box", s2: "The user presses the submit button", s3: "The script takes the state name through `$_POST`", s4: "The state name is joined into the SQL statement", s5: "`mysqli_query` runs the SQL statement", s6: "The matching student records are displayed" },
    explanation: "The chosen value reaches the script only after the form is sent. The SQL statement must be complete before it is run and its result is displayed.",
  },
  "f5-3.2.9-q01": {
    prompt: "Rearrange the lines of code in `ProsesDaftar.php` to save the registration information of a new Chess Club member into the table `PENGGUNA` and redirect to `Admin.php`.",
    explanation: "`ProsesDaftar.php` connects to `dbPelajar`, reads the form data `$_POST`, builds the command `INSERT INTO PENGGUNA`, runs `mysqli_query()`, then directs the browser to the next page with `header('location:Admin.php')`. Reading `$_POST` and building `$sql` can be done before or after the connection, as long as `$sql` is built after the data is read and before `mysqli_query()`.",
  },
  "f5-3.2.9-q02": {
    prompt: "Rearrange the lines of code in `ProsesMasuk.php` to check whether the username and password exist in the table `PENGGUNA` during the login process.",
    explanation: "The login process looks for a record that matches both `NAMAPENGGUNA` and `KATALALUAN`, counts the number of rows found using `mysqli_num_rows($rekod)`, and redirects to `Masuk.php` if `$hasil > 0` or back to `LogMasuk.php` if it fails. The connection and the reading of `$_POST` can be written in any order because both are only needed at `mysqli_query()`.",
  },
  "f5-3.2.9-q03": {
    prompt: "Rearrange the lines of code in `Masuk.php` to get the parameter `namapengguna` from the redirected URL and display it on the members' home page.",
    steps: { s3: "?><head><title>Home Page</title></head>", s4: "<body><p>Welcome, Username: <?php print $nama; ?></p>", s5: "<a href=\"KelabCatur.php\">Log Out</a></body></html>" },
    explanation: "Because `ProsesMasuk.php` sends the username through the URL `Masuk.php?namapengguna=...`, the page `Masuk.php` must access it using `$_GET['namapengguna']` before printing `$nama`.",
  },
  "f5-3.2.9-q04": {
    prompt: "Rearrange the structure of the HTML form in `LogMasuk.php` so that the user can enter the username and password and send them to `ProsesMasuk.php`.",
    steps: { s2: "  Username: <input name=\"namapengguna\" size=\"10\" type=\"text\">", s3: "  Password: <input name=\"katalaluan\" size=\"15\" type=\"password\">" },
    explanation: "The login form sets `action=\"ProsesMasuk.php\"` and `method=\"POST\"`, provides the text box `namapengguna`, a `type=\"password\"` field for `katalaluan`, and a `type=\"submit\"` submit button. The username and password boxes can be arranged in any order because both are still sent to `ProsesMasuk.php`.",
  },
  "f5-3.2.9-q05": {
    prompt: "Arrange the complete interaction flow of a new user, starting from membership registration until successfully viewing the club members' home page.",
    steps: { s1: "The user fills in the new member's information on the DaftarAhli.php form", s2: "ProsesDaftar.php saves the member record to the table PENGGUNA using INSERT INTO", s3: "The user enters the username and password on the LogMasuk.php form", s4: "ProsesMasuk.php confirms the record exists with SELECT and mysqli_num_rows() > 0", s5: "Masuk.php displays the username obtained through $_GET['namapengguna']" },
    explanation: "Registration (`INSERT INTO`) creates the account in the database first, followed by login (`SELECT` + `mysqli_num_rows`), which redirects a valid member to the page `Masuk.php`.",
  },
  "f5-3.2.9-q06": {
    prompt: "What is the function of `mysqli_num_rows($rekod)` in the script `ProsesMasuk.php`?",
    options: { a: "Counts the number of record rows returned by the `SELECT` query in `$rekod`", b: "Adds one new user record row to the table `PENGGUNA`", c: "Gets the text value of the field `NAMAPENGGUNA` as an associative array", d: "Deletes all the rows that have the wrong password" },
    explanation: "If `mysqli_num_rows($rekod)` returns a value `> 0`, it means there is a member record that matches the username and password entered.",
  },
  "f5-3.2.9-q07": {
    prompt: "In `ProsesMasuk.php`, when the login is successful, the statement `header(\"location:Masuk.php?namapengguna=\" . $namapengguna);` is run. How does `Masuk.php` read the `namapengguna` value?",
    options: { a: "Using `$_GET['namapengguna']` because the value is sent as a parameter in the URL", b: "Using `$_POST['namapengguna']` because all `header()` redirects send a POST form", c: "Using `fopen('namapengguna', 'r')` because URL parameters are stored as a text file", d: "Using `mysqli_connect('namapengguna')` directly in the `<title>` tag" },
    explanation: "Any parameter included after the `?` sign in a URL (such as `Masuk.php?namapengguna=Ali`) is an HTTP GET query string and is accessed with `$_GET['namapengguna']`.",
  },
  "f5-3.2.9-q08": {
    prompt: "Which SQL statement is used in the **Register (`Sign Up`)** process compared with the **Log In (`Login`)** process?",
    options: { a: "Register uses `INSERT INTO PENGGUNA`, while Log In uses `SELECT ... WHERE`", b: "Register uses `SELECT * FROM PENGGUNA`, while Log In uses `CREATE TABLE PENGGUNA`", c: "Register uses `UPDATE PENGGUNA`, while Log In uses `DROP TABLE PENGGUNA`", d: "Both Register and Log In only use `INSERT INTO` without `SELECT`" },
    explanation: "Registration adds a new record to the database using the Action Query `INSERT INTO`, while login checks whether a record exists using the Select Query `SELECT ... WHERE`.",
  },
  "f5-3.2.9-q09": {
    prompt: "What happens in `ProsesMasuk.php` if a user enters the wrong password so that `$hasil = mysqli_num_rows($rekod)` has the value `0`?",
    options: { a: "The `else` branch is run and `header(\"location:LogMasuk.php\")` returns the user to the login page", b: "The user is still taken to `Masuk.php` but without the username being displayed", c: "The script registers the new password automatically into the table `PENGGUNA`", d: "The user's original record in the database is deleted immediately" },
    explanation: "When `$hasil` is `0`, the condition `if ($hasil > 0)` is false, so the `else` block redirects the browser back to `LogMasuk.php`.",
  },
  "f5-3.2.9-q10": {
    prompt: "Why do most websites, such as school club portals, company employee systems and social media, require registration (`sign up`) and login (`login`)?",
    options: { a: "To verify that the user is a registered member before allowing access to information", b: "Because the Apache server cannot display any `.png` images without the table `PENGGUNA`", c: "To prevent the use of the SQL language on the web server side", d: "So that all public visitors can change the database table structure through `phpMyAdmin` after registering" },
    explanation: "The register and login mechanism limits the sharing of data, pictures, articles and system functions to verified registered members or employees only.",
  },
  "f5-3.2.9-q11": {
    prompt: "A user fills in the form below and presses the Daftar (register) button. What does `ProsesDaftar.php` receive?",
    options: { a: "Only the username and password", b: "Only the membership type because it is chosen from a list", c: "The student number, class and state of birth of the user", d: "The username, password and membership type" },
    explanation: "The action attribute sends the form to ProsesDaftar.php. All three elements that have a name are sent: namapengguna, katalaluan and jenis.",
  },
  "f5-3.2.9-q12": {
    prompt: "Which website most needs users to sign up before its data can be accessed?",
    options: { a: "A public page that shows the opening hours of a museum", b: "A school society membership site that shares photos of its members", c: "An advertising page that shows the prices of a shop's goods", d: "A public page that shows the map of a national park" },
    explanation: "A membership website shares photos, videos or articles only with registered members. Public information is meant to be seen by everyone.",
  },
  "f5-3.2.9-q13": {
    prompt: "A members' page has the code `<a href=\"KelabCatur.php\">Log Keluar</a>`. What happens when a member clicks Log Keluar (log out)?",
    options: { a: "The page `KelabCatur.php` opens", b: "The member's record is deleted", c: "The page `Log Keluar.php` opens", d: "The registration form is sent again" },
    explanation: "The href attribute sets the page that the link goes to. The text Log Keluar is only what the user sees.",
  },
  "f5-3.2.9-q14": {
    prompt: "The table `PENGGUNA` below has two records. A user types the username `aina` and the password `naga2`. What are the value of `$hasil` and the login result?",
    options: { a: "`1`, login succeeds", b: "`2`, login succeeds", c: "`0`, login fails", d: "`2`, login fails" },
    explanation: "AND needs the username and the password to match in the same record. The password naga2 belongs to chong, so no record is found and the value is 0.",
  },
  "f5-3.2.9-q15": {
    prompt: "Devi signs up as a new club member. Put the events in order from the form until her registration is saved.",
    steps: { s1: "Devi fills in the username, password and membership type", s2: "Devi presses the Daftar (register) button", s3: "The process script takes the form input through `$_POST`", s4: "The process script runs `INSERT INTO`", s5: "Devi's record exists in the user table" },
    explanation: "The input is sent only after the button is pressed. The process script takes the input first, then saves it as a new record with INSERT INTO.",
  },
  "f5-3.2.9-q16": {
    prompt: "The address `Masuk.php?namapengguna=devi` is opened in a browser. What does the code below in `Masuk.php` print?",
    explanation: "$_GET['namapengguna'] takes the value after the equals sign in the page address, which is devi. The value is then joined to the text.",
  },
  "f5-3.2.10-q01": {
    prompt: "This user verification script `Sahkan.php` fails to keep the status `$_SESSION['PenggunaSah'] = 1` across pages even though the login is successful! Press the first line that has a problem because the session start function is missing.",
    explanation: "The variable `$_SESSION['PenggunaSah']` is used without calling `session_start();` first! The function `session_start();` must be called at the start of the script before any access to `$_SESSION`.",
  },
  "f5-3.2.10-q02": {
    prompt: "DANGER! When a teacher updates one student's information in `ProsesKemaskini.php`, ALL the student records in the table `MURID` change to that student's name, class and state! Press the line that causes this disaster.",
    explanation: "The `UPDATE` statement on line 7 is missing the clause `WHERE NOMURID = '$nomurid'`. Without `WHERE`, SQL updates every row in the table `MURID`!",
  },
  "f5-3.2.10-q03": {
    prompt: "The user clicks the link `<a href='Kemaskini.php?nomurid=CL001'>Kemaskini</a>` from `Senarai.php`, but `Kemaskini.php` fails to get the value `CL001`, so the form is empty. Press the wrong line in `Kemaskini.php`.",
    explanation: "The hypertext link `<a href='Kemaskini.php?nomurid=CL001'>` sends the parameter through the URL (HTTP GET), not a POST form. Line 2 must use `$noM = $_GET['nomurid'];`.",
  },
  "f5-3.2.10-q04": {
    prompt: "Study the `Kemaskini.php` code below (the connection `$con` was made earlier). The form is displayed with the correct student name, but after the teacher changes the name and presses the Simpan (Save) button, `ProsesKemaskini.php` does not update any record. Press the line that causes this problem.",
    lines: { "8": "  <input type=\"submit\" value=\"Save\">" },
    explanation: "The student number is stored in the variable `$noM` on the first line, but line 7 prints `$noP`, which was never defined, so the hidden field `nomurid` is sent empty and the clause `WHERE NOMURID = ''` does not match any record. It must print `<?php print $noM; ?>` (or `$row['NOMURID']`). The textbook also prints `$noP` on page 272; that is a printing mistake.",
  },
  "f5-3.2.10-q05": {
    prompt: "In `Senarai.php`, each table row displays the student number and name correctly, but every Kemaskini (Update) link opens `Kemaskini.php?nomurid=` without a student number. Press the wrong line.",
    lines: { "2": "    $lnk = \"<a href='Kemaskini.php?nomurid=$nomurid'>Update</a>\";" },
    explanation: "Line 3 uses `$nomurid`, which was never assigned inside the loop, so its value is empty. The textbook has the same mistake on page 270. The line should take the student number directly from the record: `$lnk = \"<a href='Kemaskini.php?nomurid=\" . $row['NOMURID'] . \"'>Kemaskini</a>\";`.",
  },
  "f5-3.2.10-q06": {
    prompt: "This `ProsesKemaskini.php` script is stopped by the fatal error `Call to undefined function`. Press the line that causes the error.",
    explanation: "Line 7 spells it with the digit `1` (`mysq1i_close`) and not the lowercase letter `l`! The correct spelling of the PHP function is `mysqli_close($con);`. The textbook has the same printing mistake on page 263.",
  },
  "f5-3.2.10-q07": {
    prompt: "The student record is not updated by `ProsesKemaskini.php` and `mysqli_query()` returns `false`. Press the wrong line.",
    explanation: "The `UPDATE` command in SQL must use the clause `SET medan = 'nilai'`, that is `UPDATE MURID SET NAMA = '$nama', KELAS = '$kelas' WHERE NOMURID = '$nomurid'`, not `VALUES (...)`.",
  },
  "f5-3.2.10-q08": {
    prompt: "What is the main importance of user verification (`user verification`) before allowing any change or update to be made to a database?",
    options: { a: "Limits database changes to valid users according to their respective levels of access rights", b: "Allows all visitors without a password to delete database tables more quickly", c: "Replaces the need for the `WHERE` clause in an SQL `UPDATE` statement", d: "Converts all MySQL databases into `.txt` text files after the user logs in so that they are easier to edit" },
    explanation: "User verification makes sure that only authorised users (for example company employees or administrators) can access and change data according to their respective levels of access rights.",
  },
  "f5-3.2.10-q09": {
    prompt: "In the form `Kemaskini.php`, why is the element `<input type=\"hidden\" name=\"nomurid\" value=\"<?php print $noM; ?>\">` needed when `No Murid` is already displayed as ordinary text on the screen?",
    options: { a: "To send `nomurid` to `ProsesKemaskini.php` through `$_POST` without allowing the user to edit it", b: "To display the student number as asterisk symbols `*` like a password field so that it cannot be read", c: "To change the form method from `POST` to `GET` automatically", d: "Because ordinary text in the tag `<p><b>...</b></p>` is already sent automatically into `$_POST` together with the form" },
    explanation: "Ordinary text inside `<p>` is not sent with the form data. The field `<input type=\"hidden\">` stores and sends `nomurid` to `ProsesKemaskini.php` to be used in the clause `WHERE NOMURID = '$nomurid'` without being changeable by the user.",
  },
  "f5-3.2.10-q10": {
    prompt: "What is the sequence of the three main steps in the process of updating database data through a web page as in Figure 3.2.55?",
    options: { a: "List all records → Display one selected record in a form → Save the update to the database", b: "Delete all table records → Create a new table → Import a `.sql` backup file that contains the latest data", c: "Run `UPDATE` without `WHERE` → Open an empty form → Display the list of updated records", d: "Close the connection `mysqli_close()` → Choose a record → Open the connection `mysqli_connect()`" },
    explanation: "The update flow starts with `Senarai.php` (displays all records with a select link), followed by `Kemaskini.php` (gets & displays 1 selected record in a form), and ends with `ProsesKemaskini.php` (`UPDATE ... SET ... WHERE`).",
  },
  "f5-3.2.10-q11": {
    prompt: "In `Kemaskini.php`, why is the function `htmlspecialchars($row['NAMA'], ENT_QUOTES)` used before the value of `$nama` is put into the attribute `value='<?php print $nama; ?>'`?",
    options: { a: "So that a quotation mark in a name such as `Dato' Ali` does not end the attribute `value='...'` too early", b: "To change all lowercase letters in the student's name to uppercase before it is displayed in the form text box", c: "To separate the student's full name into several array elements based on commas", d: "To check whether the student's name is a valid e-mail address" },
    explanation: "The `ENT_QUOTES` flag in `htmlspecialchars()` converts both single and double quotation marks to HTML entities so that a value containing the `'` mark is displayed completely and safely in the input box.",
  },
  "f5-3.2.10-q12": {
    prompt: "A website has to verify users before data can be changed. Which table must be in the database?",
    options: { a: "A table that stores browser names and screen sizes", b: "A table that stores usernames and passwords", c: "A table that stores backup file names and their dates", d: "A table that stores the colours and logo of the website" },
    explanation: "The username and password that are typed in are compared with the records in that table. Without the table, there are no records to match.",
  },
  "f5-3.2.10-q13": {
    prompt: "The address of a student has to be changed through a website. What must be done first?",
    options: { a: "Delete all the records in the table", b: "Create a new table for the address", c: "Delete the session of the verified user", d: "Find the student's record in the table" },
    explanation: "The record to be updated must first be found in the table. The data is changed only after the right record is displayed.",
  },
  "f5-3.2.10-q14": {
    prompt: "The page `Sah.php` shows a message based on the value of `$_SESSION['PenggunaSah']`. A user types a wrong password, and the value stays `0`. Which message is displayed?",
    options: { d: "No message because the session is deleted" },
    explanation: "The value 0 means no record matched. The condition == 1 is false, so the else part prints Anda Pengguna Tidak Sah (you are not a valid user).",
  },
  "f5-3.2.10-q15": {
    prompt: "In a school system, teachers can change marks, but students can only view their own marks. Which concept does this situation show?",
    options: { a: "Every user has a separate database", b: "Students need not be verified before logging in to the system", c: "Different user levels have different access rights", d: "Marks are stored in a text file on the student's phone" },
    explanation: "Different user levels are given different access rights and activities. This limits the changes that can be made to the database.",
  },
  "f5-3.2.10-q16": {
    prompt: "After a teacher updates a student record, the field `KELAS` (class) shows the student's name instead of the class. Tap the wrong line.",
    explanation: "The variable $kelas takes its value from the nama box. The line should be $kelas = $_POST['kelas']; so that the right class is saved.",
  },
  "f5-3.2.10-q17": {
    prompt: "A user who types the correct password is treated as invalid, while a user who types it wrongly is treated as valid. Tap the line that needs to be corrected.",
    explanation: "A user is valid if at least one record is found. The condition should be if ($hasil > 0), not if ($hasil == 0).",
  },
  "f5-3.2.10-q18": {
    prompt: "A teacher clicks the link `Kemaskini.php?nomurid=CL005` in the student list. Which record does the code below show in the form?",
    options: { a: "All the records in the MURID table", b: "The first five records in the MURID table", c: "The record of the student who was registered last", d: "Only the record of student CL005" },
    explanation: "$_GET['nomurid'] takes CL005 from the page address. WHERE then picks only the record with that student number.",
  },
  "f5-3.3-q01": {
    prompt: "Separate the following web application development components according to the technology that carries them out: **HTML & CSS**, **JavaScript (Client)** or **PHP & MySQL (Server)**.",
    buckets: { js: "JavaScript (Client)", php: "PHP & MySQL (Server)" },
    cards: { c1: "Displays an external document in an <iframe> frame and sets position: fixed;", c2: "Combines table cell lines using border-collapse: collapse;", c3: "Checks for input that is not a number using isNaN() before the form is sent", c4: "Displays an OK/Cancel confirmation box through window.confirm()", c5: "Runs the query UPDATE murid SET ... and header('location:Senarai.php')", c6: "Determines the redirect to Admin.php or Pengguna.php based on the JENISPENGGUNA field" },
    explanation: "HTML & CSS manage the element structure (`<iframe>`, tables) and styling (`position: fixed`, `border-collapse`), JavaScript handles input validation (`isNaN`) and popup boxes (`window.confirm`) in the client browser, while PHP & MySQL manage the database and role access control on the server.",
  },
  "f5-3.3-q02": {
    prompt: "Match each web page design artefact or component with its main purpose.",
    pairs: { p1: { left: "Information Inventory", right: "A complete list of the website's content and functions resulting from gathering user input" }, p2: { left: "Site Diagram", right: "A picture of the structural relationship between pages in hierarchical, sequential or complex form" }, p3: { left: "Wireframe", right: "A schematic layout sketch of the page interface before coding" }, p4: { right: "A line of navigation links that tracks the position of the user's current page" } },
    explanation: "The four application framework processes produce an information inventory (content), a site diagram (page structure), a *wireframe* (interface) and navigation elements such as *breadcrumbs*.",
  },
  "f5-3.3-q03": {
    prompt: "Arrange the priority in which CSS styles are applied (*cascading order*) from **highest priority to lowest priority** when all three set the colour of the same `<h1>` element.",
    steps: { s1: "Inline Style: <h1 style=\"color: blue;\">Heading</h1>", s2: "Internal Style Sheet: <style> h1 { color: red; } </style> at the bottom of <head>", s3: "External Style Sheet: <link rel=\"stylesheet\" type=\"text/css\" href=\"style1.css\"> at the top of <head>" },
    explanation: "*Inline Style* always holds the highest priority on that element, followed by the internal `<style>` rule declared after the `<link>` to the external CSS file.",
  },
  "f5-3.3-q04": {
    prompt: "Arrange the lines of PHP code for the login verification process for the administrator and ordinary users in `JenisPengguna.php`.",
    steps: { s5: "} else { echo \"Wrong Username or Password\"; }" },
    explanation: "The script reads the `$_POST` input, checks for a match in the table `PENGGUNA`, confirms `mysqli_num_rows($hasil) > 0`, then redirects the user according to the value of `JENISPENGGUNA`.",
  },
  "f5-3.3-q05": {
    prompt: "Based on Enrichment Exercise 3 Question 5 (p. 358), identify the line of PHP code in `ProsesKemaskini.php` that contains **SQL syntax and PHP variable errors**.",
    explanation: "Line 6 is wrong because an SQL `UPDATE` statement must use the keyword `SET` (not `CHANGE`) and the class variable must have the symbol `$` (`kelas='$kelas'`).",
  },
  "f5-3.3-q06": {
    prompt: "The following JavaScript function should reject mark input that is empty or not a number, and ask for `OK`/`Cancel` confirmation before sending the form. Press the line that has the **error in using a popup function**.",
    lines: { "3": "    window.alert(\"Please enter a mark in number form!\");", "6": "  var setuju = window.alert(\"Send this mark now?\");" },
    explanation: "Line 7 is wrong because `window.alert()` only displays a notification box and returns `undefined`, not a Boolean value `true`/`false`. It should use `window.confirm(\"Hantar markah ini sekarang?\")`.",
  },
  "f5-3.3-q07": {
    prompt: "Complete the name of the PHP function that converts single (`'`) and double (`\"`) quotation marks into safe HTML entities when filling in the `value` in the form `Kemaskini.php`.",
    explanation: "`htmlspecialchars($row['NAMA'], ENT_QUOTES)` makes sure quotation marks in the database data do not break the structure of the HTML attribute `value=\"...\"`.",
  },
  "f5-3.3-q08": {
    prompt: "Complete the value of the CSS `position` property so that the notification box shifts `20px` from its original position in the document flow without changing the position of the other element boxes around it.",
    explanation: "`position: relative;` shifts an element relative to its normal/original position according to the `top`/`left` values without affecting the arrangement of other boxes.",
  },
  "f5-3.3-q09": {
    prompt: "Choose **all** the statements that are true about design principles, HTML, JavaScript and PHP in interactive web page development (Chapter 3.3).",
    options: { a: "The higher the screen resolution (such as `1680 × 1050` compared with `1440 × 900`), the more pixels can be displayed on the screen.", b: "The checkbox `<input type=\"checkbox\">` allows the user to choose more than one option at a time.", c: "In a dual-role system, `Admin.php` is reserved for the administrator to register new users and delete user records.", d: "The `<br>` and `<img>` tags must be closed with the `</br>` and `</img>` tags in an HTML document.", e: "`position: static;` in CSS causes an element to stay fixed on the screen even when the page is scrolled (*scroll*)." },
    explanation: "The statements about higher screen resolution, the `checkbox` and `Admin.php` for the administrator are true according to Chapter 3.3 of the textbook. The `<br>` and `<img>` tags are *empty elements* (no closing tag), while the element that stays in the *viewport* while scrolling is `position: fixed;`, not `static`.",
  },
  "f5-3.3-q10": {
    prompt: "Study the following JavaScript snippet:\n`var jawapan = window.confirm(\"Padam rekod ini?\");`\nWhat is the data type and value of `jawapan` when the user presses the **Cancel** button?",
    options: { a: "The Boolean value `false`", b: "The string value `\"Cancel\"`", c: "The value `null`", d: "The Boolean value `true`" },
    explanation: "`window.confirm()` always returns a Boolean value: `true` if the user presses **OK**, and `false` if the user presses **Cancel**.",
  },
  "f5-3.3-q11": {
    prompt: "In `Senarai.php`, a link is written as `<a href=\"Kemaskini.php?nomurid=M105\">Kemaskini</a>`. How does the file `Kemaskini.php` access the value `'M105'`?",
    options: { a: "Through the superglobal variable `$_GET['nomurid']`", b: "Through the superglobal variable `$_POST['M105']`", c: "Through the JavaScript function `window.prompt('nomurid')`", d: "Through the CSS tag `<link href=\"nomurid\">`" },
    explanation: "A parameter sent through the URL query string (`?nomurid=M105`) uses the HTTP `GET` method and is read in PHP using `$_GET['nomurid']`.",
  },
  "f5-3.3-q12": {
    prompt: "A school portal has hundreds of pages. Select ALL that are **navigation techniques** for helping visitors move between pages.",
    options: { a: "Drop-down menu", b: "Alert box", e: "Navigation bar" },
    explanation: "A toolbar, a navigation bar and a drop-down menu arrange links so visitors can find pages easily. An Alert box only shows a message, while a text area only holds text.",
  },
  "f5-3.3-q13": {
    prompt: "A library arranges the same book data in four ways. Match each arrangement with its classification method.",
    pairs: { p1: { left: "Book titles from A to Z", right: "Alphabetical order" }, p2: { left: "Books by number of loans, few to many", right: "Order of magnitude" }, p3: { left: "Books separated into novels, magazines and dictionaries", right: "Category" }, p4: { left: "Novels split further into the subcategories horror and history", right: "Hierarchy" } },
    explanation: "Alphabetical order looks at letters, magnitude looks at amounts, and category looks at types. A hierarchy splits one type into smaller subcategories.",
  },
  "f5-3.3-q14": {
    prompt: "The age field must keep the `id` value `u1`. The message **Sila isi umur** (Please fill in your age) is never shown even when the age field is left empty. Tap the line that has the **error**.",
    explanation: "The input field has the `id` value `u1`, but the script looks for `u2`, which does not exist. The `id` in `getElementById` must be the same as the `id` of the field to be read.",
  },
  "f5-3.3-q15": {
    prompt: "According to the textbook (p. 292), sort these HTML elements by whether they need a closing tag.",
    buckets: { ya: "Needs a close tag", tk: "Does not need a close tag" },
    cards: { c1: "`<p>` for a paragraph", c2: "`<br>` for a new line", c3: "`<h1>` for a big heading", c4: "`<img>` for a graphic", c5: "`<title>` for the page title" },
    explanation: "Elements that wrap text need a start tag and a close tag. `<br>` and `<img>` are empty elements, which means they have only a start tag.",
  },
  "f5-3.3-q16": {
    prompt: "A club website must show the name and telephone number of every member. Complete the missing SQL keyword.",
    explanation: "`FROM` states the name of the table that the data comes from. The column names are written after `SELECT`.",
  },
  "f5-3.3-q17": {
    prompt: "A search site uses JavaScript to check the form and PHP to get the data. Arrange the work from the start until the result is shown.",
    steps: { s1: "The user types a pupil number in the HTML form.", s2: "JavaScript in the browser checks that the field is not empty.", s3: "The form is sent to a PHP file on the server.", s4: "PHP connects to the database.", s5: "`SELECT` gets that pupil's record.", s6: "The pupil's information is shown in the user's browser." },
    explanation: "JavaScript works on the user's side before the form is sent. PHP works on the server and must connect before `SELECT` can run.",
  },
  "f5-3.3-q18": {
    prompt: "The table `murid` has three records (NOMURID, NAMA, KELAS):\nM01, Aida, 5 Cerdas\nM02, Badrul, 5 Bestari\nM03, Chandra, 5 Cerdas\nWhat is the result of `SELECT NAMA FROM murid WHERE KELAS = '5 Cerdas'`?",
    options: { b: "Aida and Chandra", a: "Aida, Badrul and Chandra", c: "M01 and M03", d: "Badrul only" },
    explanation: "`WHERE` picks the records of class 5 Cerdas, which are M01 and M03. `SELECT NAMA` then takes only the NAMA column, so the result is Aida and Chandra.",
  },
  "f5-3.3.1-q01": {
    prompt: "Referring to Figure 3.3.2 (pp. 275–279), separate the following considerations into the principle **Type of Web Environment Being Built** or **Emphasis of Information**.",
    buckets: { env: "Type of Web Environment", emp: "Emphasis of Information" },
    cards: { c1: "Compatibility with web browsers such as Chrome, Firefox and Internet Explorer", c2: "The variety of device screen sizes and pixel resolutions (for example 1440 x 900 or 1680 x 1050)", c3: "The need for Internet access speed and additional supporting software such as Flash", c4: "The use of drop shadow (drop shadow), texture and lighting effects on main elements", c5: "The use of white space (white space) around important content", c6: "The use of bold (bold) or italic (italic) text, different colours or a border (border)" },
    explanation: "The web environment evaluates the technical factors of user access (browser, screen resolution, Internet speed, supporting software), while emphasis of information draws the eye's focus using drop shadow, white space, bold/italic and border.",
  },
  "f5-3.3.1-q02": {
    prompt: "Separate the following design features into the principle **Typography** or **Navigation** based on the textbook.",
    buckets: { typo: "Typography", nav: "Navigation" },
    cards: { c1: "Arranging text according to the Z-shaped or F-shaped eye scanning pattern", c2: "Standardising browser-safe font types and differentiating the size of headings from descriptions", c3: "Supporting facilities for people with disabilities (OKU) such as text-to-speech screen readers and Braille Keyboards", c4: "Providing a trail of the current location using breadcrumbs", c5: "Providing a site map (site map) and consistent drop-down menus", c6: "Using a navigation bar or graphic links to make moving between pages easier" },
    explanation: "The Typography principle covers the choice of browser-safe fonts, text size hierarchy, Z-shaped/F-shaped reading patterns and support for people with disabilities (OKU), while Navigation uses navigation bars, breadcrumbs, site maps and drop-down menus.",
  },
  "f5-3.3.1-q03": {
    prompt: "Classify the following practices for choosing web page colours, graphics and layout as **Good Practice** or **Practice to Avoid**.",
    buckets: { good: "Good Practice", bad: "Practice to Avoid" },
    cards: { c1: "Using strong contrast between the Log In button and the page background", c2: "Using more graphics and attractive images than long text for a children's website", c3: "Keeping a simple interface focused on the search box, like the Google home page", c4: "Using a text colour in the same tone as the background colour so that it is hard to read", c5: "Putting too many bright colours and cluttered graphics on one page", c6: "Mixing too many different typefaces in the same paragraph" },
    explanation: "Effective design prioritises clear contrast, font consistency and visual balance according to the target user, and avoids text in the same tone as the background or cluttered colours.",
  },
  "f5-3.3.1-q04": {
    prompt: "Separate the following design techniques into the principle **Differentiation of Elements** or **Visual Balance & Target Users**.",
    buckets: { diff: "Differentiation of Elements", bal: "Visual Balance & Target Users" },
    cards: { c1: "Using reversed text (a light colour on a dark box) for the main action button", c2: "Differentiating the colour and label shape of the Register button from the Log In button, like Twitter", c3: "Distributing the weight of text, graphic and empty space elements evenly on the left and right of the screen", c4: "Adjusting the density of information according to visitors' age, literacy level and purpose" },
    explanation: "Differentiation of elements uses contrast in shape, different labels and reversed text to make action buttons stand out, while visual balance distributes elements harmoniously according to the user profile.",
  },
  "f5-3.3.1-q05": {
    prompt: "Categorise the following typographic content layout patterns as **Z-Shaped Pattern** or **F-Shaped Pattern** in screen-based reading.",
    buckets: { z: "Z-Shaped Pattern", f: "F-Shaped Pattern" },
    cards: { c1: "Suitable for a simple landing page that has little text and one call-to-action button in the bottom right corner", c2: "The eye moves across the top bar, diagonally to the bottom left, then across again to the bottom right", c3: "Suitable for news article or blog pages that are dense with text paragraphs and subheadings", c4: "The eye scans the heading line at the top, followed by a vertical scan along the left side of the page" },
    explanation: "The Z-shaped pattern suits simple visual pages (top left -> top right -> bottom left -> bottom right), while the F-shaped pattern is common on text-heavy pages where users scan the headings and the left column.",
  },
  "f5-3.3.1-q06": {
    prompt: "Based on the discussion of LCD screen resolution in the textbook (pp. 276–277), what is the relationship between the screen resolution value (such as `1440 × 900` compared with `1680 × 1050`) and the display of a web page?",
    options: { a: "The higher the screen resolution, the more pixels are displayed, so images and content space are more detailed.", b: "The higher the screen resolution, the fewer the pixels in the display, causing elements to look blurry.", c: "Screen resolution only depends on Internet access speed and is not related to the number of pixels.", d: "All web browsers automatically change the monitor resolution to `800 × 600` pixels." },
    explanation: "Screen resolution refers to the number of horizontal × vertical pixels (for example a 19\" monitor `1440×900` and a 22\" one `1680×1050`); the higher the resolution, the more pixels and visual space can be displayed.",
  },
  "f5-3.3.1-q07": {
    prompt: "An education portal wants to make sure its text content is friendly to people with visual disabilities (OKU). Based on the **Typography** principle (p. 279), which facility must the website's text design support?",
    options: { a: "Real text that is compatible with screen readers (*text-to-speech*) and *Braille Keyboards*.", b: "Converting all text paragraphs into graphic image files without a description attribute.", c: "Using light grey text on a white background so that users' eyes are not dazzled.", d: "Adding fast blinking animation to every main heading to attract attention." },
    explanation: "Well-structured HTML text allows assistive technologies for people with disabilities, such as *text-to-speech* and *Braille Keyboards*, to read web page content accurately.",
  },
  "f5-3.3.1-q08": {
    prompt: "Why are web developers advised to choose a list of browser-safe fonts (*browser-safe fonts*) and standardise the font types within a website?",
    options: { a: "So that text is displayed consistently and is easy to read across various browsers and operating systems.", b: "So that designers are free to choose unique decorative fonts because every browser will download the fonts automatically.", c: "So that the HTML file size becomes smaller because each font type used is stored inside the file.", d: "Because browser-safe fonts change the user's screen resolution automatically." },
    explanation: "Browser-safe fonts make sure the typographic display stays neat, uniform and readable even when opened in different browsers or devices.",
  },
  "f5-3.3.1-q09": {
    prompt: "Which of the following designs best meets the principle of **User-Centred Design** for a preschool learning website (children aged 5–6 years)?",
    options: { a: "Cheerfully coloured graphics, large picture link icons and minimal text.", b: "Displaying dense academic text tables in an `8px` font without any illustrations.", c: "Using a three-level technical text menu without visual icons.", d: "Using black text on a dark blue background." },
    explanation: "User-centred design adapts the presentation to the target group; children are more attracted to and more easily understand graphic links and illustrations than long text.",
  },
  "f5-3.3.1-q10": {
    prompt: "What is the main purpose of using the techniques of *drop shadow*, white space (*white space*) and bold text (*bold*) on a web page?",
    options: { a: "To give **emphasis** so that users' attention is focused on the most important information.", b: "To save space so that more content can be fitted onto one web page.", c: "To decorate every part of the page equally so that no element stands out more than another.", d: "To speed up page loading time because bold text and shadows need less data." },
    explanation: "According to the textbook (p. 277), *drop shadow*, texture/lighting, white space and `bold`/`italic`/colour/`border` formatting are techniques under the **Emphasis of Information** principle.",
  },
  "f5-3.3.1-q11": {
    prompt: "Sort each statement under the term **Principle** or **Design** by its meaning.",
    buckets: { pr: "Principle", rb: "Design" },
    cards: { c1: "The base on which something is built", c2: "The structure used in the process of building something", c3: "The base people hold on to while something is developed", c4: "The arrangement of the living room, kitchen and bedrooms when planning a house" },
    explanation: "A **principle** is the base on which something is developed or built. **Design** is the arrangement or structure used in the process of building something.",
  },
  "f5-3.3.1-q12": {
    prompt: "Sort the following into **basic principles of web design** or **not a basic principle**.",
    buckets: { ya: "Basic design principle", bk: "Not a basic principle" },
    cards: { c1: "Type of web environment built", c2: "Contrast of elements on the web", c3: "Emphasis of information on the web", c4: "Typography", c5: "Colour and graphics", c6: "Navigation", c7: "Visual balance", c8: "Form data validation", c9: "Connection to the server computer", c10: "Deleting user records" },
    explanation: "The seven basic principles are type of web environment, contrast of elements, emphasis of information, typography, colour and graphics, navigation, and visual balance. The other three are programming tasks for interactive sites.",
  },
  "f5-3.3.1-q13": {
    prompt: "A shop's website looks neat on a 19 inch monitor, but half of its content is cut off on a 5 inch phone. What should the web designer do?",
    options: { b: "Make the display flexible to suit the screen size.", a: "Ask all customers to open the site on a 19 inch monitor.", c: "Use fewer colours so the content fits on the phone.", d: "Allow only one browser so that all devices have the same screen size." },
    explanation: "Users have screens of different sizes, so the display must be flexible. A designer cannot expect everyone to use the same screen.",
  },
  "f5-3.3.1-q14": {
    prompt: "The home page has four grey buttons of the same size. The designer wants the **Daftar** (Register) button to stand out the most. Which change works best?",
    options: { d: "Change only the Daftar button to bright orange.", a: "Change all four buttons to the same bright orange.", b: "Enlarge all four buttons to one same size.", c: "Change the Daftar button to a shade close to the background." },
    explanation: "The more an element differs from those around it, the more it stands out. If all the buttons change together, none of them is different.",
  },
  "f5-3.3.1-q15": {
    prompt: "A club's website uses green and the club's bird logo on every page. What does this choice of colour and graphics bring out?",
    options: { a: "The image and identity of the site", b: "The visitor's current location on the site", c: "The visitor's Internet speed", d: "The browser version used by the visitor" },
    explanation: "Well chosen colours and graphics bring out the image and identity of a site. A visitor's current location is shown by navigation instead.",
  },
  "f5-3.3.1-q16": {
    prompt: "The user's Internet speed must be considered when designing a website. Which website needs fast access the most?",
    options: { c: "An online game", a: "A news site that shows daily articles", b: "A page with the school's address and phone number", d: "A list of textbooks for each form" },
    explanation: "Entertainment sites such as online games need faster access than information sites such as news.",
  },
  "f5-3.3.2-q01": {
    prompt: "Based on Figure 3.3.13 (p. 283), arrange the **four main processes** of designing a web application framework in the correct order.",
    steps: { s1: "Content / information structuring", s2: "Page structuring", s3: "Interface design (wireframe)", s4: "Navigation design" },
    explanation: "Application framework design starts with content/information structuring, followed by page structuring (site diagram), interface design (wireframe), and finally navigation design.",
  },
  "f5-3.3.2-q02": {
    prompt: "Arrange the steps for carrying out the **Content / Information Structuring** phase (pp. 284–285) from start to finish.",
    steps: { s1: "Gathering input and target users' needs through interviews, questionnaires or surveys", s2: "Forming an inventory of the website's information and functions (for example the zoom in and shopping cart functions)", s3: "Classifying the information according to a suitable scheme (alphabetical, chronological, category, hierarchy, spatial or magnitude)" },
    explanation: "Developers gather user input first, list all the content/functions in an information inventory, then classify the information according to the scheme in Table 3.3.1.",
  },
  "f5-3.3.2-q03": {
    prompt: "Arrange the **breadcrumbs** navigation trail from the most general (parent) page to the most specific page for a student who is opening the CSS notes.",
    steps: { s1: "Home Page", s2: "Form 5", s3: "Chapter 3: Web Programming" },
    explanation: "*Breadcrumbs* navigation displays the hierarchical path of the user's current location, starting from the Home Page on the left to the most specific current page on the right.",
  },
  "f5-3.3.2-q04": {
    prompt: "In the **wireframe** sketch (page schematic) of an e-commerce portal, arrange the vertical layout blocks of the page from the very top to the very bottom.",
    steps: { s1: "Header (Header): website logo and main search box", s2: "Main Navigation Bar: product category links and shopping cart icon", s3: "Main Content Area: grid of product images, prices and buy buttons", s4: "Footer (Footer): copyright information, contact us and site map (sitemap)" },
    explanation: "A *wireframe* sketch plans the position of interface blocks vertically, starting with the header (header) and navigation bar at the top, the main content in the middle, and the footer (footer) at the bottom.",
  },
  "f5-3.3.2-q05": {
    prompt: "Arrange the flow of **Sequential** structured pages for an online tutorial module that must be followed step by step.",
    steps: { s1: "Page 1: Introduction & Module Objectives", s2: "Page 2: Concept Notes & Code Examples", s3: "Page 3: Interactive Practical Exercise", s4: "Page 4: Assessment Quiz & Completion Certificate" },
    explanation: "**Sequential** page structuring arranges pages in one chronological line or linear narrative from the first step to the last step.",
  },
  "f5-3.3.2-q06": {
    prompt: "Based on Table 3.3.1 (p. 285), which information classification scheme is most suitable for arranging a directory of post office branches by state and district on a map of Malaysia?",
    options: { a: "*Spatial* (Geographical) Classification", b: "Chronological Classification", c: "Order of Magnitude Classification", d: "Random Classification Without Categories" },
    explanation: "In Table 3.3.1, *spatial* or geographical classification arranges information based on physical location, space or region such as states and districts.",
  },
  "f5-3.3.2-q07": {
    prompt: "What type of page structuring starts from one main (parent) page at the top and then branches into categories and subpages below it?",
    options: { a: "Hierarchical Structure", b: "Sequential Structure", c: "Single Line Structure", d: "Endless Loop Structure" },
    explanation: "A **hierarchical** (tree) structure links the Home Page at the top level to category and subcategory pages in a site diagram (*site diagram*).",
  },
  "f5-3.3.2-q08": {
    prompt: "What is the function of a **wireframe** sketch (page schematic) during the interface design phase of a web application?",
    options: { a: "To sketch the layout of titles, navigation, images and page content before the actual coding starts.", b: "To test the display speed of a completed web page on an Apache server.", c: "To produce a complete final design with the actual colours, fonts and images that is turned directly into CSS code.", d: "To list all the page links in a website so that users can find them quickly." },
    explanation: "A *wireframe* is a sketch of the visual framework (page schematic) that shows the placement of web page interface components without the distraction of code or complex final graphics.",
  },
  "f5-3.3.2-q09": {
    prompt: "What is the difference in function between the navigation components **breadcrumbs** and **site map (sitemap)**?",
    options: { a: "*Breadcrumbs* show the path to the current page, while a *sitemap* lists links to related pages.", b: "*Breadcrumbs* only work on a PHP server, while a *sitemap* only works in JavaScript.", c: "*Breadcrumbs* list links to related pages, while a *sitemap* shows the user's path to the current page.", d: "Both work the same way, that is, they list the main menu links at the top of each page." },
    explanation: "*Breadcrumbs* help users know their current position in the site hierarchy (for example `Utama > Produk > Buku`), while a *sitemap* lists links to related pages for users to visit (p. 289).",
  },
  "f5-3.3.2-q10": {
    prompt: "A news site arranges its article archive by publication date from January to December. Based on Table 3.3.1, what information classification scheme is used?",
    options: { a: "Chronological", b: "Alphabetical Order", c: "Spatial / Geographical", d: "Order of Magnitude" },
    explanation: "Arranging information by time order or date of events (such as news archives and historical timelines) is known as **chronological** classification.",
  },
  "f5-3.3.2-q11": {
    prompt: "A shop classifies its sales information **in alphabetical order** of user names. Arrange these sales records from top to bottom.",
    steps: { s1: "Aiman: 9 March, RM75", s2: "Devi: 2 January, RM310", s3: "Mei Ling: 20 May, RM18", s4: "Zaki: 14 February, RM140" },
    explanation: "Alphabetical order looks at the first letter of the user name: A, D, M, Z. The dates and amounts are not used, because those are the chronological and magnitude methods.",
  },
  "f5-3.3.2-q12": {
    prompt: "Arrange the sales totals of these products when the information is classified **by order of magnitude**, from the small totals to the large ones.",
    steps: { s1: "Cap: RM15", s2: "Backpack: RM85", s3: "Racket: RM240", s4: "Sports shoes: RM610" },
    explanation: "Order of magnitude goes from the small sales totals to the large ones: RM15, RM85, RM240 and RM610. The product names do not affect the order.",
  },
  "f5-3.3.2-q13": {
    prompt: "Shop P classifies its sales into clothes, shoes and bags. Shop Q splits Muslim women's wear into the subcategories blouses and modern kurung. Which classification method does each shop use?",
    options: { a: "P: category, Q: hierarchy", b: "P: hierarchy, Q: category", c: "P: category, Q: spatial", d: "P: chronology, Q: hierarchy" },
    explanation: "Shop P uses only the category or type of product. Shop Q uses a hierarchy because one type is split further into subcategories below it.",
  },
  "f5-3.3.2-q14": {
    prompt: "In a **site diagram**, a box labelled Produk is joined by an arrow to a box labelled Tempahan. What does this mean?",
    options: { c: "Produk and Tempahan are web pages that are linked.", a: "Produk and Tempahan are two images on the same page.", b: "Records in Produk are copied to the Tempahan table in the database.", d: "Each box is a link and the arrow is the page that opens." },
    explanation: "In a site diagram a box stands for each web page, while a line or arrow stands for the link between pages.",
  },
  "f5-3.3.2-q15": {
    prompt: "Three websites have these features:\nX: tells the story of an explorer from beginning to end\nY: a commercial site with dense information and many functions\nZ: the first page shows several categories to choose from\nWhich page structuring style suits each one?",
    options: { d: "X sequential, Y complex, Z hierarchical", a: "X hierarchical, Y complex, Z sequential", b: "X complex, Y sequential, Z hierarchical", c: "X sequential, Y hierarchical, Z complex" },
    explanation: "Sequential suits storytelling or chronological information, complex suits dense commercial sites, and hierarchical starts from a first page that shows categories.",
  },
  "f5-3.3.2-q16": {
    prompt: "After the pages are structured, a team moves on to **interface design**. What is decided at this stage?",
    options: { b: "How the structure of the site is shown to users", a: "A list of all the information that will go into the site", c: "The number of categories for the information in the inventory", d: "The interview questions for getting input from users" },
    explanation: "Interface design decides how the site's structure is shown and how users reach the information. The list, the categories and the interviews belong to content structuring, which is done earlier.",
  },
  "f5-3.3.2-q17": {
    prompt: "**Web navigation** is the process of linking text, diagrams, audio and video on a website. What is used to link these objects?",
    options: { d: "Hypertext or hypermedia links", a: "A site diagram or a flow chart", b: "A questionnaire or an interview", c: "An external or an internal style sheet" },
    explanation: "Objects on a website are joined to one another by hypertext or hypermedia links. A site diagram only pictures those links during planning.",
  },
  "f5-3.3.2-q18": {
    prompt: "A visitor to a museum's website wants to know which page is open now and which other parts can be explored. Why can **navigation** help?",
    options: { b: "Navigation shows the current location and the choices available.", a: "Navigation speeds up Internet access and shrinks image files.", c: "Navigation checks form data and stores it in the database.", d: "Navigation changes the background colour and font for each visitor." },
    explanation: "Navigation has two functions: it helps visitors know where they are now, and it guides them to the choices provided.",
  },
  "f5-3.3.2-q19": {
    prompt: "Which navigation technique arranges the choices for users vertically or horizontally, and was once used by Google.com?",
    options: { b: "Sitemap", d: "Drop-down menu" },
    explanation: "A toolbar arranges the choices offered to users vertically or horizontally. Breadcrumbs show the current location, not a list of choices.",
  },
  "f5-3.3.2-q20": {
    prompt: "A school website has one row that always groups the links Utama, Guru, Murid and Galeri horizontally. Which navigation technique is this?",
    options: { a: "Navigation bar", c: "Sitemap", d: "Links using graphics" },
    explanation: "A navigation bar groups a set of links on a page, either horizontally or vertically. Breadcrumbs only show the path to the current page.",
  },
  "f5-3.3.2-q21": {
    prompt: "All the links on a website use graphics. The site looks attractive but is slow to load. Which change can **make it load faster**?",
    options: { c: "Change the graphic links to text links.", a: "Add a colourful icon to every graphic link.", b: "Rearrange the graphic links from horizontal to vertical.", d: "Enlarge the graphics so each link is easier to see." },
    explanation: "Graphic links make a site more attractive, but text links make it load faster.",
  },
  "f5-3.3.2-q22": {
    prompt: "When the link **Kelab** (Clubs) is chosen, a list of links Robotik, Catur and Koir opens below it as one group. Which navigation technique is this?",
    options: { a: "Drop-down menu", b: "Sitemap", d: "Links using graphics" },
    explanation: "A drop-down menu lists links that belong to the same group so the choices are shown in a more orderly way.",
  },
  "f5-3.3.2-q23": {
    prompt: "An online shop uses a **hierarchical structure**. Arrange its pages from the top level to the bottom level.",
    steps: { s1: "Home page that shows all the categories", s2: "Clothes category", s3: "Women's clothes subcategory", s4: "Batik Blouse product page" },
    explanation: "A hierarchical structure starts from a first page that shows the categories, then branches into sections and subsections that are more and more specific.",
  },
  "f5-3.3.3-q01": {
    prompt: "Complete the HTML tag for the main heading (**the largest and most important heading level**) on a web page (p. 292).",
    explanation: "HTML provides six heading levels from `<h1>` (largest/most important size) to `<h6>` (smallest size).",
  },
  "f5-3.3.3-q02": {
    prompt: "Complete the empty element tag (*empty element*) to make a **new line break** (*line break*) in an HTML paragraph without starting a new `<p>` element.",
    explanation: "The `<br>` tag is an *empty element* (no closing tag `</br>`) that moves the text after it down to a new line.",
  },
  "f5-3.3.3-q03": {
    prompt: "Based on the textbook example (p. 295), complete the attribute name in the `<img>` tag to specify the location of the image file `logo.png`.",
    explanation: "The `<img>` tag uses the attribute `src` (*source*) to refer to the address or name of the image file to be displayed.",
  },
  "f5-3.3.3-q04": {
    prompt: "Complete the attribute name in the hypertext link tag `<a>` to direct the user to the page `kedua.html` when the text is clicked.",
    explanation: "The link element `<a>` uses the attribute `href` (*hypertext reference*) to set the destination URL or target HTML file.",
  },
  "f5-3.3.3-q05": {
    prompt: "Based on the inline frame example in the textbook, complete the name of the HTML tag that displays the document `pertama.html` inside a frame on the current page.",
    explanation: "The element `<iframe src=\"pertama.html\"></iframe>` (*inline frame*) embeds and displays another HTML document inside a frame area of the current web page.",
  },
  "f5-3.3.3-q06": {
    prompt: "Complete the name of the HTML5 semantic element (p. 293) that works as an introductory container for the logo, site title or navigation links at the top of a document.",
    explanation: "The element `<header>...</header>` is inside `<body>` to hold the page's introductory content such as the logo, author name and navigation links (different from `<head>`, which stores the document metadata).",
  },
  "f5-3.3.3-q07": {
    prompt: "Which of the following pairs are **empty elements (*empty element*)** in HTML that only have a *start tag* without a *close tag*?",
    options: { a: "`<br>` and `<img>`", b: "`<h1>` and `<p>`", c: "`<html>` and `<body>`", d: "`<iframe>` and `<header>`" },
    explanation: "Empty elements (*empty elements*) such as `<br>`, `<img>` and `<hr>` do not wrap any inner text content, so they are written with a *start tag* only, without a closing tag.",
  },
  "f5-3.3.3-q08": {
    prompt: "Where will the text written in the element `<title>Portal Murid</title>` be displayed by the web browser?",
    options: { a: "In the title bar or tab of the web browser window.", b: "As a large heading at the top of the page's `<body>` content area.", c: "In a `window.alert()` popup box as soon as the page is opened.", d: "As a caption below every `<img>` picture on the page." },
    explanation: "The `<title>` tag is placed inside `<head>` and sets the document title shown in the web browser's title bar or tab as well as the bookmark title (*bookmark*). It is not displayed in the `<body>` content area; large headings in the content are written with tags such as `<h1>`.",
  },
  "f5-3.3.3-q09": {
    prompt: "What is displayed by the HTML code `<iframe height=\"40%\" width=\"100%\" src=\"jadual.html\"></iframe>`?",
    options: { a: "Displays the content of `jadual.html` in a frame 100% wide and 40% high inside the current page.", b: "Changes the whole browser tab to the page `jadual.html` only after the user clicks on the frame.", c: "Downloads the image file `jadual.html` without displaying it.", d: "Hides the file `jadual.html` in the `<head>` metadata section." },
    explanation: "`<iframe>` creates an inline frame on the current page with the set `width` and `height` measurements and loads the source document from the `src` attribute.",
  },
  "f5-3.3.3-q10": {
    prompt: "Arrange the following lines of HTML code to form the complete and valid basic structure of a web page document.",
    steps: { s2: "  <head><title>First Page</title></head>", s4: "    <h1>Good Morning</h1>" },
    explanation: "An HTML document is opened with `<html>`, followed by the metadata section `<head>...</head>`, then the display content section `<body>...</body>`, and is closed with `</html>`.",
  },
  "f5-3.3.3-q11": {
    prompt: "Arrange the following four HTML *heading* tags by text display size from **largest to smallest**.",
    steps: { s1: "<h1>Main Heading</h1>", s2: "<h2>Section Subheading</h2>", s3: "<h4>Small Subheading</h4>", s4: "<h6>Smallest Heading Note</h6>" },
    explanation: "The HTML *heading* level number is inversely proportional to its size: `<h1>` is the largest and main one, followed by `<h2>`, `<h3>`, `<h4>`, `<h5>` and `<h6>`, the smallest.",
  },
  "f5-3.3.3-q12": {
    prompt: "Which web page can be classed as **interactive**?",
    options: { b: "A draughts game that reacts to every move the player makes.", a: "A digital poster showing the date and place of the school sports day.", c: "A fixed list of teachers' names joined only by text links.", d: "A page on the school's history with many old colour pictures." },
    explanation: "A web page is classed as interactive when it can respond to what the user does. A page that is only read is static, even if it has pictures.",
  },
  "f5-3.3.3-q13": {
    prompt: "Your friend opens a document in the World Wide Web (WWW). Which statement describes that document correctly?",
    options: { d: "A web page, which is a text file written in HTML", a: "A web browser, which is a program written in HTML", b: "A web page, which is an image file drawn in CSS", c: "A database, which is a text file written in SQL" },
    explanation: "Each document in the WWW is known as a web page. Every web page is a text file written in HTML, and the browser only displays it.",
  },
  "f5-3.3.3-q14": {
    prompt: "HTML is a kind of **Markup Language**. What does a language of this kind describe?",
    options: { b: "The content and structure of a document", a: "The relationships between tables in a database", c: "The calculation steps carried out by the web server", d: "The user's Internet access speed" },
    explanation: "A markup language describes the content and structure of a document. That is why HTML can be seen as the skeleton of every web page.",
  },
  "f5-3.3.3-q15": {
    prompt: "Hakim wants to type the HTML tags for his first web page. Which program can he use as an *HTML editor*?",
    options: { a: "Calculator" },
    explanation: "HTML documents are written with an HTML editor. A text editor such as Notepad is a common HTML editor, because HTML tags are only text.",
  },
  "f5-3.3.3-q16": {
    prompt: "The HTML line below is opened in a web browser. Type the text that will be shown as the content of the page.",
    explanation: "The content shown sits between the start tag `<h2>` and the close tag `</h2>`. The tags themselves are not shown to the user.",
  },
  "f5-3.3.3-q17": {
    prompt: "Complete the name of the HTML element that arranges text as a **paragraph**. The same name goes in both blanks.",
    explanation: "The `<p>` (paragraph) element arranges text as a paragraph. The `<br>` element only starts a new line.",
  },
  "f5-3.3.3-q18": {
    prompt: "The picture `pantai.jpg` must be shown 300 pixels wide and 180 pixels high. Complete the missing word.",
    explanation: "`width` sets the width and `height` sets the height at which the graphic is shown by the `<img>` element.",
  },
  "f5-3.3.3-q19": {
    prompt: "In the early 1990s, users could not book flight tickets through a website. What was the cause?",
    options: { c: "Users could not send information to the server.", a: "Websites then had no text links between documents yet.", b: "Websites then were too interactive for ordinary users.", d: "Servers then deleted every document after it was read." },
    explanation: "Early websites were only collections of static documents joined by text links. There was no way for users to send information to the server to be processed.",
  },
  "f5-3.3.4-q01": {
    prompt: "Match each method of writing CSS (pp. 299–302) with its syntax or implementation feature.",
    pairs: { p1: { right: "Stored in a separate `.css` file and linked with `<link rel=\"stylesheet\" type=\"text/css\" href=\"style1.css\">`" }, p2: { right: "Written inside the tag pair `<style>...</style>` in the same HTML document" }, p3: { right: "Written directly on an HTML element using the attribute `style=\"...\"` and has the highest priority" } },
    explanation: "CSS can be written as External (`<link ... href=\"style1.css\">`), Internal (`<style>...</style>`) or Inline (`<h1 style=\"color: blue;\">`, which overrides the other two methods if they conflict).",
  },
  "f5-3.3.4-q02": {
    prompt: "Match the values of the CSS `position` property with how the element is positioned on the web page.",
    pairs: { p1: { right: "Default position following the document flow order and not affected by the top/left properties" }, p2: { right: "Stays in a fixed position in the browser viewport even when the page is scrolled (scroll)" }, p3: { right: "Shifts from the element's original/normal position without affecting the box space of other elements" }, p4: { right: "Position is measured directly relative to the origin (0,0) of the parent container or document" } },
    explanation: "The four CSS position modes in the textbook are `static` (default), `fixed` (stays in the viewport while scrolling), `relative` (shift from the original position) and `absolute` (measured from the origin `(0,0)`).",
  },
  "f5-3.3.4-q03": {
    prompt: "Match the CSS text and font styling properties (pp. 303–308) with their display effects.",
    pairs: { p1: { right: "Aligns text to the centre horizontally" }, p2: { right: "Adds a black shadow effect to the text characters" }, p3: { right: "Sets the character typeface to Arial Black" }, p4: { right: "Displays text in slanted (italic) form" } },
    explanation: "*Text* styling uses `color`, `text-align` and `text-shadow`, while *Font* styling uses `font-family`, `font-size` and `font-style`.",
  },
  "f5-3.3.4-q04": {
    prompt: "Match the CSS background and border properties (*Borders*, pp. 309–326) with their functions.",
    pairs: { p1: { right: "Colours the element's background light green" }, p2: { right: "Sets an image file as the background of the page or element" }, p3: { right: "Draws a dashed border line" }, p4: { right: "Sets the border line thickness to 5 pixels" } },
    explanation: "Backgrounds are styled with `background-color` or `background-image: url(...)`, while borders are styled with `border-style` (`solid`/`dashed`), `border-width` and `border-color`.",
  },
  "f5-3.3.4-q05": {
    prompt: "Match the HTML elements and CSS table properties (*Tables*, pp. 313–324) with their roles.",
    pairs: { p1: { left: "<tr>, <th> and <td>", right: "Build table rows, table header cells and table data cells" }, p2: { right: "Combines the double border lines of table cells into one single line" }, p3: { right: "Gives inner spacing between the cell's text content and its border line" } },
    explanation: "HTML tables are built using `<tr>`, `<th>` and `<td>`, while the CSS `border-collapse: collapse;` joins the cell border lines and `padding` adds inner space to the cells. Note: the textbook (p. 323) calls `padding` the distance between cells, but the space is really inside each cell.",
  },
  "f5-3.3.4-q06": {
    prompt: "An HTML document loads `style1.css`, which sets `h1 { color: green; }`, has `<style> h1 { color: red; } </style>` inside `<head>`, and writes `<h1 style=\"color: blue;\">Tajuk</h1>` inside `<body>`. What colour is the text `Tajuk` displayed in by the web browser?",
    options: { a: "Blue (`blue`), because *Inline Style* has the highest priority compared with other styles.", b: "Green (`green`), because *External Style Sheet* always overrides all other styles.", c: "Red (`red`), because *Internal Style Sheet* always overrides *Inline Style*.", d: "Default black, because a CSS conflict cancels all the colour rules." },
    explanation: "According to the CSS *cascading* rules in the textbook (p. 302), **Inline Style** has the highest priority compared with Internal Style Sheet and External Style Sheet. When all three styles set the colour of `<h1>` at the same time, the *inline* style `blue` is used.",
  },
  "f5-3.3.4-q07": {
    prompt: "Which HTML syntax is correct for linking an external CSS file named `gaya.css` to an HTML document?",
    explanation: "An *External Style Sheet* file is called inside `<head>` using the element `<link rel=\"stylesheet\" type=\"text/css\" href=\"gaya.css\">`.",
  },
  "f5-3.3.4-q08": {
    prompt: "A developer wants the customer help bar to always stick to the bottom right corner of the browser window even when the user scrolls (*scroll*) down a long page. Which CSS `position` value should be used?",
    explanation: "The value `position: fixed;` anchors the element to the *browser viewport*, making it stay in the same place even when the page is scrolled up or down.",
  },
  "f5-3.3.4-q09": {
    prompt: "What is the main advantage of using an **External Style Sheet** for a school website that has 30 HTML pages?",
    options: { a: "The look of all 30 pages can be changed by editing just one `.css` file.", b: "Each page loads without the browser needing to read any other file besides the HTML file itself.", c: "It has priority that overrides *Inline Style* on every element.", d: "It removes the need to write HTML tags such as `<body>` and `<p>`." },
    explanation: "With an *External Style Sheet*, one `.css` file is shared by many HTML pages, so design and colour changes for all 30 pages are made only once in that file, and the style of the whole website stays consistent and easy to maintain.",
  },
  "f5-3.3.4-q10": {
    prompt: "Why is an element's border line not visible if someone only writes `border-width: 5px; border-color: red;` without setting `border-style`?",
    options: { a: "The default value of `border-style` is `none`, so a line type such as `solid` must be stated.", b: "Because `border-color` only accepts hexadecimal codes such as `#FF0000`, not the colour name `red`.", c: "Because `border-width` must be written in the unit `%`, not `px`, before it is displayed.", d: "Because border properties are only displayed on `<table>` elements, not on other elements." },
    explanation: "The `border-style` property (such as `solid` or `dashed`) must be stated because its default value in CSS is `none`; without it, `border-width` and `border-color` are not drawn. The textbook example (p. 324) writes all three properties together. The order in which these properties are written in a CSS rule is not important.",
  },
  "f5-3.3.4-q11": {
    prompt: "HTML has already produced the structure of a web page. Why does a web builder add **CSS** to that HTML?",
    options: { a: "To change the style and presentation of the page.", b: "To store user records in a database.", c: "To check form data before it is sent to the server.", d: "To replace all the HTML tags in the document." },
    explanation: "CSS is an extension to HTML. HTML builds the structure, while CSS changes the style and describes the presentation of the HTML document.",
  },
  "f5-3.3.4-q12": {
    prompt: "One piece of CSS is added to `<h1>`. Match each piece with the change that can be seen on the heading.",
    pairs: { p1: { right: "The heading's letters turn green" }, p2: { right: "The area behind the letters turns green" }, p3: { right: "The heading's letters become bigger" }, p4: { right: "The heading's letters become slanted" } },
    explanation: "`color` changes the text colour, while `background-color` changes the background colour. `font-size` sets the size of the letters and `font-style` sets their style.",
  },
  "f5-3.3.4-q13": {
    prompt: "The small picture `bunga.jpg` is used as the background of a large page:\n`body { background-image: url(\"bunga.jpg\"); }`\nNothing else is set. What will be seen?",
    options: { b: "The flower picture repeats until it fills the page.", a: "Only one flower picture in the middle of the page.", c: "One flower picture stretched to the size of the page.", d: "Only a white background because the picture is too small." },
    explanation: "By default, a background picture is repeated until it fills the whole HTML document.",
  },
  "f5-3.3.4-q14": {
    prompt: "The HTML document is saved in `E:/laman`, but the picture `kelas.jpg` is saved in `D:/foto`. Which CSS makes that picture the page background?",
    explanation: "A picture stored in another place must be reached through its path or directory, which is `D:/foto/kelas.jpg`. The file name alone works only if the picture is in the same place as the HTML document.",
  },
  "f5-3.3.4-q15": {
    prompt: "The timetable on a class website is shown without an outline. Which CSS adds an outline 1 pixel thick to the table?",
    explanation: "The `border` property adds an outline to a table. The value `1px` is the thickness of the line and `solid` is its type.",
  },
  "f5-3.3.4-q16": {
    prompt: "A table must fill half the width of the HTML document and 30% of its height. Which CSS setting is correct?",
    explanation: "`width` sets the width and `height` sets the height of a table. Half the width of the document is 50%, not 50 pixels.",
  },
  "f5-3.3.4-q17": {
    prompt: "A designer wants to arrange the text inside a `table`. Match each wish with the CSS that suits it.",
    pairs: { p1: { left: "Prices sit against the right edge of the cell" }, p2: { left: "Item names start at the left edge of the cell" }, p3: { left: "Item codes sit in the middle of the cell" }, p4: { left: "The letters in the cell turn red" } },
    explanation: "Text in a table has three alignments, `left`, `center` and `right`, set with `text-align`. The colour of the letters is set with `color`.",
  },
  "f5-3.3.4-q18": {
    prompt: "Azlan wants a blue line around each `<p>` paragraph, not around a table. What should he do?",
    options: { a: "Set the `border` properties on `p`.", b: "Change the paragraphs into tables because only tables have borders.", c: "Set only `color: blue;` on `p`.", d: "Set `background-color: blue;` on `body`." },
    explanation: "Borders can be given to paragraphs and headings, just like tables. `color` only changes the colour of the letters and does not draw a line.",
  },
  "f5-3.3.4-q19": {
    prompt: "The code below sets the position of a heading:\n`h1 { position: relative; width: 200px; height: 60px; left: 30px; }`\nMatch each part of the code with the position component it sets.",
    pairs: { p1: { right: "Container" }, p2: { right: "Type of position" }, p3: { right: "Width of the container" }, p4: { right: "Height of the container" }, p5: { right: "Position from the left" } },
    explanation: "Position is set through the container, the type of position, the width and height of the container, and the `top`, `left`, `right` or `bottom` values.",
  },
  "f5-3.3.5-q01": {
    prompt: "Based on the JavaScript data validation example in the textbook, complete the built-in function that checks whether the value `teksnombor` is **not a number** (*Not-a-Number*).",
    explanation: "The function `isNaN(nilai)` returns `true` when the input entered is not a valid number, allowing the script to reject character input in a numeric field.",
  },
  "f5-3.3.5-q02": {
    prompt: "Complete the JavaScript DOM property to get the text typed by the user in the input box `<input type=\"text\" id=\"n1\">`.",
    explanation: "The current value in an `<input>` form field is accessed through the `.value` property, for example `document.getElementById(\"n1\").value`.",
  },
  "f5-3.3.5-q03": {
    prompt: "Complete the value of the `type` attribute in the `<input>` element so that the user **can only choose one** study mode in the same `name=\"mod\"` group.",
    explanation: "`<input type=\"radio\">` buttons that share the same `name` attribute form one exclusive choice group in which only one choice can be marked at a time.",
  },
  "f5-3.3.5-q04": {
    prompt: "Complete the JavaScript Boolean property used to test whether a radio button or checkbox has been **marked** by the user.",
    explanation: "The `.checked` property is `true` when a `radio` or `checkbox` element is marked by the user, and `false` if it is not marked.",
  },
  "f5-3.3.5-q05": {
    prompt: "Based on the Popup Box section in the textbook, complete the `window` method that displays a confirmation box with two choice buttons, **OK** (`true`) and **Cancel** (`false`).",
    explanation: "`window.confirm(\"...\")` displays a message with the buttons **OK** (returns `true`) and **Cancel** (returns `false`).",
  },
  "f5-3.3.5-q06": {
    prompt: "Complete the JavaScript popup box method that provides one text field to ask users to type their name before it is displayed through `.innerHTML`.",
    explanation: "`window.prompt(mesej, nilaiLalai)` asks for one text input value from the user and returns that string (or `null` if the user presses Cancel).",
  },
  "f5-3.3.5-q07": {
    prompt: "What is the main difference between the elements `<input type=\"radio\">` and `<input type=\"checkbox\">` in an HTML form?",
    options: { a: "`radio` (with the same `name`) allows only one choice, while `checkbox` allows several choices at once.", b: "The `radio` button allows several choices at once, while `checkbox` limits the user to one choice only.", c: "`checkbox` cannot be checked using the `.checked` property in JavaScript.", d: "`radio` sends data directly to MySQL without needing a `<form>` element." },
    explanation: "The `radio` button is used for a single exclusive choice (for example Gender or Study Mode), while `checkbox` is used when the user can mark several subjects or hobbies at once.",
  },
  "f5-3.3.5-q08": {
    prompt: "What value is returned by `window.prompt(\"Masukkan umur:\", \"\")` if the user presses the **Cancel** button straight away without entering data?",
    explanation: "When the user cancels the `window.prompt()` box by pressing **Cancel**, the function returns the value `null`, so code usually checks `if (nama != null && nama != \"\")` before displaying the output.",
  },
  "f5-3.3.5-q09": {
    prompt: "Two radio buttons are written as `<input type=\"radio\" name=\"pilihan1\"> Ya` and `<input type=\"radio\" name=\"pilihan2\"> Tidak`. Why can both buttons be marked at the same time when tested in a browser?",
    options: { a: "The `name` attributes of the two buttons are different, so the browser treats them as two separate groups.", b: "Because a `radio` button only becomes a single choice if every button is given the same `id` attribute.", c: "Because the `checked` attribute has not been set on one of the buttons.", d: "Because the `value` attribute has not been given to each radio button." },
    explanation: "All `radio` buttons in a single-choice group must share the same `name` attribute value (for example `name=\"pilihan\"`). Here `pilihan1` and `pilihan2` are different, so each button becomes its own group. The attributes `id`, `checked` and `value` do not determine the group.",
  },
  "f5-3.3.5-q10": {
    prompt: "Arrange the lines of the JavaScript function `semakBorang()` to validate that the name field (`n1`) is not left empty and that the age field (`u1`) only accepts numbers.",
    steps: { s4: "  if (teksnama == \"\") { window.alert(\"Name cannot be empty!\"); }", s5: "  else if (isNaN(teksnombor)) { window.alert(\"Age must be a number!\"); }" },
    explanation: "The validation function reads `.value` from the DOM elements first, checks for an empty field (`== \"\"`), then checks whether the numeric input is valid using `isNaN(...)`. The two lines that read `.value` can be written in any order as long as both come before the `if` check.",
  },
  "f5-3.3.5-q11": {
    prompt: "Based on the `window.prompt()` example in the textbook, arrange the steps of the JavaScript function to ask for the user's name and display a greeting in the element `<p id=\"papar\"></p>`.",
    steps: { s1: "var nama = window.prompt(\"Please enter your name:\", \"\");", s3: "  document.getElementById(\"papar\").innerHTML = \"Welcome, \" + nama;" },
    explanation: "The script calls `window.prompt()`, confirms that the user did not press Cancel (`nama != null`) or leave it empty, then writes the greeting into `.innerHTML`.",
  },
  "f5-3.3.5-q12": {
    prompt: "What makes a page an **interactive user page**?",
    options: { c: "Visitors can give input and get a response from it.", a: "Visitors can read its content on every type of screen.", b: "Its content has many colours, pictures and fonts.", d: "Its content is written by more than one web designer." },
    explanation: "An interactive user page lets visitors interact with the content of the site. Attractive looks alone do not make it interactive.",
  },
  "f5-3.3.5-q13": {
    prompt: "Which pair are both **interactive activities** that visitors to a website can do?",
    options: { d: "Giving a comment and choosing an option button", a: "Reading an article and looking at a background picture", b: "Giving a comment and looking at the school logo", c: "Reading a paragraph and answering a popup box" },
    explanation: "Giving comments, leaving a phone number, validating form data, making choices and answering popup boxes are interactive activities. Only reading or looking is not.",
  },
  "f5-3.3.5-q14": {
    prompt: "The function `kiraJumlah()` must run when the button is clicked. Complete the missing attribute.",
    explanation: "The `onclick` attribute calls the JavaScript function as soon as the user clicks the button.",
  },
  "f5-3.3.5-q15": {
    prompt: "A script checks the radio button **Besar** (Large) with `document.getElementById(\"besar\").checked`. Complete the attribute that gives the button its unique name.",
    explanation: "`id` is a unique name for each button so that a script can reach it. `name` can be the same for all the buttons in one group.",
  },
  "f5-3.3.5-q16": {
    prompt: "A shop's site needs three popup boxes:\n1: asks the customer to type a discount code\n2: tells the customer that stock has run out\n3: asks whether the customer is sure about cancelling an order\nWhich types of box suit 1, 2, 3 in that order?",
    explanation: "A Prompt box takes a value that is typed, an Alert box gives feedback, and a Confirm box asks the user to confirm something.",
  },
  "f5-3.3.5-q17": {
    prompt: "A user types `27` in the field `n2`, then clicks the button that calls the function below. What happens?",
    options: { d: "No message is shown.", a: "The message Bukan nombor (Not a number) is shown.", b: "The message 27 is shown.", c: "The text field is cleared." },
    explanation: "`isNaN(\"27\")` is false because 27 is a number. The instruction inside the `if` does not run, so no message is shown.",
  },
  "f5-3.3.5-q18": {
    prompt: "A form has four checkboxes: Matematik, English, Sains and Sejarah. A pupil ticks Matematik and Sejarah, then clicks a button that lists every checkbox whose `checked` is true in a *text area*. What does the *text area* contain?",
    options: { a: "Matematik only" },
    explanation: "The script puts in only the ticked checkboxes. Checkboxes allow more than one choice, so both ticked subjects are listed.",
  },
  "f5-3.3.5-q19": {
    prompt: "A user types the word `lima` (five) in the Nombor Giliran field. Arrange what happens until the error message is shown.",
    steps: { s1: "The user clicks the Pengesahan Nombor Giliran button.", s2: "`onclick` calls the function `semakNombor()`.", s3: "The value in the text field is read with `getElementById`.", s4: "`isNaN` finds that the value is not a number.", s5: "An alert popup box shows the error message." },
    explanation: "Clicking the button calls the function through `onclick`. The function reads the field's value, checks it with `isNaN`, and finally shows an alert box.",
  },
  "f5-3.3.6-q01": {
    prompt: "Based on the data update flow in the textbook, arrange the interaction between the three PHP files (`Senarai.php`, `Kemaskini.php`, `ProsesKemaskini.php`) from start to finish.",
    steps: { s1: "Senarai.php displays a table of all student records with the link Kemaskini.php?nomurid=...", s2: "Kemaskini.php reads $_GET['nomurid'] and runs SELECT * FROM MURID WHERE NOMURID = '$noP'", s3: "Kemaskini.php displays an HTML form (method=\"POST\") filled with the original values of the student record", s4: "ProsesKemaskini.php reads $_POST, runs SQL UPDATE ... WHERE NOMURID='$nomurid', and redirects back to Senarai.php" },
    explanation: "`Senarai.php` sends the record ID through a URL parameter (`GET`) to `Kemaskini.php` to be displayed in a form, while `ProsesKemaskini.php` receives the form data (`POST`), runs `UPDATE`, and calls `header('location:Senarai.php');`.",
  },
  "f5-3.3.6-q02": {
    prompt: "Arrange the lines of PHP code in `Kemaskini.php` to connect to the database `dbPelajar` and access the selected student record.",
    explanation: "`Kemaskini.php` gets the parameter `$_GET['nomurid']`, opens the connection `mysqli_connect(\"localhost\", \"root\", \"\")`, selects the database `mysqli_select_db($con, \"dbPelajar\")`, runs the `SELECT` query, and extracts the row through `mysqli_fetch_array($hasil)`. Reading `$_GET['nomurid']` can be done before, between or after the two connection steps, as long as it is before the `SELECT` query that uses `$noP`.",
  },
  "f5-3.3.6-q03": {
    prompt: "Arrange the lines of PHP code in `ProsesKemaskini.php` to save the changes to the student information and return to the list page.",
    explanation: "After connecting to the database and reading the `$_POST` values, the script builds the statement `UPDATE ... SET ... WHERE ...`, runs it with `mysqli_query($con, $q)`, and redirects the browser through `header('location:Senarai.php');`. Reading `$_POST` and building `$q` can be done before or between the connection steps, as long as `$q` is built after the data is read and before `mysqli_query()`.",
  },
  "f5-3.3.6-q04": {
    prompt: "Arrange the structure of the HTML form elements in `Kemaskini.php` so that the primary key `nomurid` is also sent, hidden, to `ProsesKemaskini.php`.",
    steps: { s3: "  Name: <input type=\"text\" name=\"nama\" value=\"<?php echo htmlspecialchars($row['NAMA'], ENT_QUOTES); ?>\">", s4: "  <input type=\"submit\" value=\"Save Update\">" },
    explanation: "The field `<input type=\"hidden\" name=\"nomurid\" ...>` makes sure the record's primary key is sent with the `POST` data to `ProsesKemaskini.php` without being changed accidentally by the user. The hidden field and the `nama` text box can be arranged in any order inside `<form>`.",
  },
  "f5-3.3.6-q05": {
    prompt: "Arrange the lines of the `while` loop code in `Senarai.php` to display each student record row together with an update link.",
    steps: { s4: "  echo \"<td><a href='Kemaskini.php?nomurid=\" . $row[\"NOMURID\"] . \"'>Update</a></td></tr>\";" },
    explanation: "The loop `while ($row = mysqli_fetch_array($hasil))` reads each record of the table `MURID` and generates the dynamic link `Kemaskini.php?nomurid=...` for that row.",
  },
  "f5-3.3.6-q06": {
    prompt: "Why does the textbook use the function `htmlspecialchars($row['NAMA'], ENT_QUOTES)` when displaying the original value inside the attribute `value=\"...\"` in the update form?",
    options: { a: "So that quotation marks in a student's name do not end the `value` attribute value too early.", b: "To change all the letters of the student's name to uppercase before it is displayed in the text box.", c: "To encrypt the student's name so that it cannot be read by other users.", d: "Because PHP does not allow `echo` to be used inside an HTML attribute without this function." },
    explanation: "`htmlspecialchars(..., ENT_QUOTES)` converts `\"` to `&quot;` and `'` to `&#039;`. So a name containing quotation marks does not end the `value` attribute value too early, whether the attribute is written with double or single quotes, and the name is displayed in full in the text box.",
  },
  "f5-3.3.6-q07": {
    prompt: "Referring to Enrichment Exercise 3 Question 5 (p. 358), what is the mistake in the connection line `$con = mysqli_connect(\"root\", \"localhost\", \"\");`?",
    options: { a: "The first and second arguments are swapped; `\"localhost\"` must be written before `\"root\"`.", b: "PHP variables cannot start with the symbol `$`.", c: "The function `mysqli_connect` needs the database name as its first argument, not the server name.", d: "The server name must be written in uppercase `\"LOCALHOST_DB\"`." },
    explanation: "The syntax `mysqli_connect(host, username, password)` needs the host name `\"localhost\"` as the first argument and the username `\"root\"` as the second argument.",
  },
  "f5-3.3.6-q08": {
    prompt: "Study the following PHP statement, which fails to update student data:\n`$q = \"UPDATE pelajar CHANGE nama='$nama', kelas='kelas' WHERE nopelajar='$no'\";`\nWhat are the **two** main errors in the query string?",
    options: { a: "The keyword `CHANGE` is used instead of `SET`, and the symbol `$` is missing in `'$kelas'`.", b: "Using `UPDATE` instead of `SELECT`, and using a `WHERE` clause.", c: "Writing the equals sign `=` in the clause `WHERE nopelajar='$no'`.", d: "The single quotation marks around `'$nama'` stop the variable's value from being inserted into the SQL string." },
    explanation: "The SQL syntax for updating a record is `UPDATE jadual SET medan=nilai WHERE syarat` (not `CHANGE`), and a PHP variable must have the prefix `$` (`'$kelas'`).",
  },
  "f5-3.3.6-q09": {
    prompt: "What is the effect if the statement `UPDATE murid SET KELAS='5 Sains'` is run **without** the clause `WHERE NOMURID='$nomurid'`?",
    options: { a: "All records in the table `murid` will have their class changed to `'5 Sains'`.", b: "No record is updated because MySQL rejects an `UPDATE` statement that does not have a `WHERE` clause.", c: "Only the record in the last row will be updated.", d: "The table `murid` will be deleted completely from the database." },
    explanation: "Without the `WHERE` filter clause, the `UPDATE` command will change the value of the `KELAS` field for every record row that exists in the table.",
  },
  "f5-3.3.6-q10": {
    prompt: "What is the function of the statement `header('location:Senarai.php');` at the end of the file `ProsesKemaskini.php`?",
    options: { a: "Redirects the browser back to `Senarai.php` so that the user can see the latest data.", b: "Inserts the HTML `<header>` element at the top of the file `Senarai.php`.", c: "Displays the content of `Senarai.php` below a success message without leaving the page `ProsesKemaskini.php`.", d: "Loads an external CSS file named `Senarai.php`." },
    explanation: "The function `header('location:Senarai.php');` sends an HTTP *Location* header so that the browser opens `Senarai.php` again straight away after the update process is complete.",
  },
  "f5-3.3.6-q11": {
    prompt: "Which page has **dynamic content** that suits the user's request?",
    options: { c: "A biodata page that changes with the pupil number searched for.", a: "A school rules page that is the same for everyone who opens it.", b: "A school vision page written only with the tags `<h1>` and `<p>`.", d: "A school map page that shows one fixed picture." },
    explanation: "Dynamic content changes with the user's search or request. The other pages show the same content to everyone, so their content is static.",
  },
  "f5-3.3.6-q12": {
    prompt: "A room booking site is written in PHP, accesses a database, and its content changes on the user's request. What is the other feature an interactive site should have?",
    options: { a: "Its content is updated often.", b: "Its content is read only by the administrator.", c: "Its content is stored in a CSS file.", d: "Its content is made up of text only." },
    explanation: "The four features of an interactive site are that it uses a web programming language, has access to a database, changes on the user's request, and has content that is updated often.",
  },
  "f5-3.3.6-q13": {
    prompt: "A teacher uses an interactive site to find and correct a pupil's record. Arrange the five elements of an interactive site in the order they are used.",
    steps: { s1: "The teacher fills in the pupil number on a form object.", s2: "After the form is sent, the site connects to the server computer.", s3: "The pupil's information is searched for on the teacher's request.", s4: "The information found is displayed to the teacher.", s5: "The teacher updates the data and saves it back into the database." },
    explanation: "The five elements are the form, the connection to the server, the search, the display, and the facility to update data. Data can be corrected only after it has been found and displayed.",
  },
  "f5-3.3.6-q14": {
    prompt: "The table `buku` has the columns JUDUL, PENULIS and HARGA. Which SQL statement gets **only** the columns JUDUL and HARGA?",
    explanation: "The format is `SELECT columns FROM table`. Column names go after `SELECT` and the table name goes after `FROM`.",
  },
  "f5-3.3.6-q15": {
    prompt: "The table `ahli` has the columns NAMA, UMUR, KELAB and TELEFON. Which columns does `SELECT * FROM ahli` get?",
    options: { a: "NAMA, UMUR, KELAB and TELEFON", b: "NAMA only", c: "NAMA and TELEFON", d: "No columns" },
    explanation: "The symbol `*` selects every column in the table, so the column names need not be written one by one.",
  },
  "f5-3.3.6-q16": {
    prompt: "Arrange the workflow of the pages `Cari.php` and `Papar.php` when looking up a pupil's information.",
    steps: { s1: "The user types the pupil number in the form in `Cari.php`.", s2: "The user clicks the Cari (Search) button.", s3: "`Papar.php` receives the pupil number from the form.", s4: "The pupil's record is read from the table in the database.", s5: "The pupil's name, class and state of birth are displayed." },
    explanation: "`Cari.php` only takes the pupil number. After the Cari button is clicked, `Papar.php` gets the record from the database and displays it.",
  },
  "f5-3.3.6-q17": {
    prompt: "The MySQL server is shut down when the code below runs. What happens?",
    options: { b: "The failure message is shown and the `SELECT` does not run.", a: "The failure message is shown, then the pupil record is still read.", c: "No message is shown and the page opens again.", d: "The database `dbPelajar` is chosen and all its records are deleted." },
    explanation: "The connection fails, so `!$con` is true. `die` shows the error message and stops the script, so the lines after it do not run. Note: in PHP 8.1 and later the script stops with a PHP error before `die`; `SELECT` is still not run.",
  },
  "f5-3.3.7-q01": {
    prompt: "Based on Figures 3.3.85–3.3.88 (pp. 349–353), arrange the system login verification flow, starting from the form `LogMasuk.php` until the user arrives at the page that matches their role.",
    steps: { s1: "The user enters namapengguna and katalaluan in the form LogMasuk.php (method=\"POST\")", s2: "JenisPengguna.php checks for a matching record in the table PENGGUNA using mysqli_query and mysqli_num_rows", s3: "If a record is found, JenisPengguna.php checks the value of the field $row['JENISPENGGUNA']", s4: "The administrator is redirected to Admin.php, while an ordinary user is redirected to Pengguna.php?namapengguna=..." },
    explanation: "`LogMasuk.php` sends the login information to `JenisPengguna.php`, which verifies that the account exists and then separates the redirects between `Admin.php` (Administrator) and `Pengguna.php` (ordinary User).",
  },
  "f5-3.3.7-q02": {
    prompt: "Arrange the lines of PHP code in `JenisPengguna.php` (p. 352) to verify the login and redirect the user according to their role.",
    steps: { s6: "else { echo \"Wrong Username or Password\"; }" },
    explanation: "`JenisPengguna.php` counts the number of matching rows with `mysqli_num_rows($hasil)`; if `> 0`, it checks `$row['JENISPENGGUNA'] == 'Pentadbir'` to choose between `Admin.php` and `Pengguna.php`, while if it is `0` it displays a login error.",
  },
  "f5-3.3.7-q03": {
    prompt: "Arrange the HTML form elements in `LogMasuk.php` (p. 351) so that the password is protected while it is being typed and is sent securely to `JenisPengguna.php`.",
    steps: { s2: "  Username: <input type=\"text\" name=\"namapengguna\"><br>", s3: "  Password: <input type=\"password\" name=\"katalaluan\"><br>", s4: "  <input type=\"submit\" value=\"Log In\">" },
    explanation: "The login form uses `method=\"POST\"` so that the password is not exposed in the URL, and `<input type=\"password\">` so that the characters typed are hidden as dots/asterisks. The username and password boxes can be arranged in any order.",
  },
  "f5-3.3.7-q04": {
    prompt: "Arrange the lines of PHP code in `Padam.php`, which is called by the administrator from `Admin.php`, to delete the selected user record.",
    explanation: "When the administrator presses the *Hapus Rekod* (Delete Record) link (`Padam.php?namapengguna=...`), the script reads `$_GET['namapengguna']`, runs `DELETE FROM PENGGUNA WHERE NAMAPENGGUNA = '$namaP'`, and returns to `Admin.php`. Reading `$_GET['namapengguna']` can be done before, between or after the two connection steps, as long as it is before the `DELETE` query.",
  },
  "f5-3.3.7-q05": {
    prompt: "Arrange the lines of PHP code for `Pengguna.php` so that the page displays the name of an ordinary user who has just logged in, as in Figure 3.3.88(b) (p. 352).",
    steps: { s5: "echo \"System User :\" . $row[\"NAMAPENGGUNA\"];" },
    explanation: "`Pengguna.php` receives the parameter `namapengguna` from the `JenisPengguna.php` redirect, makes a `SELECT` query specifically for that user only, and displays the permitted information. Reading `$_GET` and making the connection can be written in any order because both are only needed at the `SELECT` query.",
  },
  "f5-3.3.7-q06": {
    prompt: "Based on the dual-role system in the textbook (pp. 349–353), what is the main difference in access rights between the **Administrator (`Admin.php`)** interface and the **Ordinary User (`Pengguna.php`)** interface?",
    options: { a: "`Admin.php` can register and delete user accounts, while `Pengguna.php` only displays that user's information.", b: "`Pengguna.php` can delete the administrator account, while `Admin.php` can only read data without changing it.", c: "Both `Admin.php` and `Pengguna.php` give full access to the table `PENGGUNA` without any role restrictions.", d: "`Admin.php` only contains CSS code, while `Pengguna.php` contains the MySQL database." },
    explanation: "The system administrator manages user accounts in `Admin.php`: registering new users (`Daftar.php`), viewing the list of all users and deleting records (`Padam.php`). An ordinary user, on the other hand, is limited to viewing only the information set for them in `Pengguna.php`.",
  },
  "f5-3.3.7-q07": {
    prompt: "Which PHP MySQLi function is used in `JenisPengguna.php` to check whether the `SELECT` query successfully found at least one row matching the username and password?",
    explanation: "`mysqli_num_rows($hasil)` returns the number of rows in the `SELECT` query result set; a value `> 0` confirms that the combination of `NAMAPENGGUNA` and `KATALALUAN` exists.",
  },
  "f5-3.3.7-q08": {
    prompt: "Why must the element `<input type=\"password\" name=\"katalaluan\">` and `method=\"POST\"` be used in the form `LogMasuk.php`?",
    options: { a: "`password` hides the characters typed, while `POST` does not display the form data in the URL.", b: "Because `method=\"GET\"` is not supported by any modern web browser.", c: "`type=\"password\"` encrypts the password before it is stored in MySQL, while `method=\"POST\"` deletes the password after it is sent.", d: "So that the user does not need to type a username when logging in." },
    explanation: "`type=\"password\"` hides the password characters on the screen from being seen by people nearby, while the `POST` method sends form data without displaying it in the query string in the URL address bar. Neither of them encrypts the password.",
  },
  "f5-3.3.7-q09": {
    prompt: "In the table `PENGGUNA`, Farah's record has `NAMAPENGGUNA = 'farah'`, `KATALALUAN = '1234'` and `JENISPENGGUNA = 'Pengguna'`. What happens when Farah logs in with `'farah'` and `'1234'`?",
    options: { a: "Redirected to `Pengguna.php?namapengguna=farah` because her type is not `'Pentadbir'`.", b: "The browser is redirected to `Admin.php` because `$bil_baris > 0` and Farah's record exists in the table.", c: "The message `\"Nama Pengguna atau Katalaluan Salah\"` (Wrong Username or Password) is displayed because Farah is not an administrator.", d: "Farah's record is deleted automatically by `Padam.php`." },
    explanation: "Because a matching record is found (`$bil_baris == 1`) but the value of `JENISPENGGUNA` is `'Pengguna'` (not `'Pentadbir'`), the `else` branch is run and directs Farah to `Pengguna.php?namapengguna=farah`.",
  },
  "f5-3.3.7-q10": {
    prompt: "In `JenisPengguna.php`, why is the logical operator `AND` used in the clause `WHERE NAMAPENGGUNA='$nama' AND KATALALUAN='$katalaluan'` and not the operator `OR`?",
    options: { a: "So that login only succeeds if the username **and** password match in the same record.", b: "Because MySQL does not support the keyword `OR` in the `WHERE` clause of a `SELECT` statement.", c: "So that a user can log in by typing only the username without a password.", d: "To sort the list of users in alphabetical order." },
    explanation: "The `AND` operator makes sure both conditions are true at the same time; if `OR` is used, someone could log in just by guessing a valid username even if the password is wrong.",
  },
  "f5-3.3.7-q11": {
    prompt: "Puan Rina arranges, controls and manages the processes in the school co-operative's website system. What is Puan Rina's role?",
    options: { d: "System administrator", a: "End user", b: "Graphic designer", c: "Website visitor" },
    explanation: "A system administrator is the person who runs a website and carries out certain procedures. An end user only sees the information set for that user.",
  },
  "f5-3.3.7-q12": {
    prompt: "The table PENGGUNA stores (user name, password, user type):\namir, 1122, Pentadbir\nbella, 3344, Ahli Biasa\nchong, 5566, Pentadbir\nThey log in by typing:\namir and 1122\nbella and 3344\nchong and 6655\nWho is taken to `Admin.php`?",
    options: { b: "Amir only", a: "Amir and Chong", c: "Amir and Bella", d: "Bella only" },
    explanation: "Amir logs in correctly and his type is Pentadbir (administrator). Bella is taken to `Pengguna.php`, while Chong fails to log in because his password is wrong.",
  },
  "f5-3.3.7-q13": {
    prompt: "In `JenisPengguna.php`, a user's login query finds no matching record, so `$bil_baris` is 0. What is shown?",
    options: { d: "A message that the user name or password is wrong", a: "The page `Pengguna.php` for that user", b: "The page `Admin.php` with an empty table", c: "A form to register a new user" },
    explanation: "The condition `$bil_baris>0` is false when no record matches. The `else` part runs and the login error message is shown.",
  },
  "f5-3.3.7-q14": {
    prompt: "A club has finished `LogMasuk.php`, `Admin.php` and `Pengguna.php`. After login, the system still does not know which page to open. Which page has not been built?",
    options: { c: "The page that determines the user type", a: "The page that deletes user records", b: "The page that registers new users", d: "The page that updates pupil records" },
    explanation: "A site with two categories of user needs four pages: login, user type, system administrator and ordinary user. `JenisPengguna.php` chooses the page to open.",
  },
  "f5-3.3.7-q15": {
    prompt: "The table PENGGUNA has 3 administrator records and 5 ordinary member records. How many rows of data does the loop below print?",
    options: { a: "8 rows", b: "1 row", c: "3 rows", d: "5 rows" },
    explanation: "`SELECT * FROM PENGGUNA` takes all the records whatever the user type. The `while` loop prints one row for each record, which is 3 + 5 = 8.",
  },
  "f5-3.3.7-q16": {
    prompt: "Siti is a new member who is not in the system yet. Arrange the events until Siti can see her information.",
    steps: { s1: "The system administrator registers a user name for Siti.", s2: "Once registered, Siti opens the login page.", s3: "Siti enters her user name and password, then clicks Masuk (Log in).", s4: "Siti's user type is determined from the database.", s5: "The ordinary user's page is shown to Siti." },
    explanation: "Siti's record must be registered first so that her login can be matched. The user type in the database then decides which page is shown.",
  },
};
