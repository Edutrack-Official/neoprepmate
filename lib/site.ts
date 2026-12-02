/**
 * Everything the site says about NeoPrepMate. Every claim here is taken from
 * the product itself (neoprepmate_web + backend defaults). Prices are not
 * written here on purpose: they are set in the console and shown live at
 * `${site.app}/pricing`. Free limits are the server defaults and can change.
 */

export const site = {
  name: "NeoPrepMate",
  by: "by NeoTechMate",
  tagline: "Prep made for you.",
  description:
    "NeoPrepMate is a NEET preparation app for Class 11, Class 12 and repeaters: video lessons and study material for every chapter, 20 minutes of practice a day, reels, revision that brings your mistakes back, NEET-style mock tests with rank, a weekly plan, and notes, tests and doubt help made for you.",
  url: "https://neoprepmate.onrender.com",
  app: "https://prep.neotechmate.in",
  signUp: "https://prep.neotechmate.in/sign-up",
  signIn: "https://prep.neotechmate.in/sign-in",
  pricing: "https://prep.neotechmate.in/pricing",
  company: {
    legalName: "NEOTECHMATE",
    address: "SIHS Colony, Coimbatore, Tamil Nadu 641014, India",
    gstin: "33ABAFN6048G1ZG",
    email: "sales@neotechmate.in",
    phone: "+91 81225 17659",
    tel: "+918122517659",
    whatsapp: "918122517659",
    hours: "Monday to Saturday, 10 am to 6 pm IST",
  },
};

export const nav = [
  { id: "learn", label: "Learn" },
  { id: "planning", label: "Planning" },
  { id: "tests", label: "Tests" },
  { id: "revision", label: "Revision" },
  { id: "made-for-you", label: "Made for you" },
  { id: "schools", label: "For schools" },
  { id: "plans", label: "Plans" },
];

/**
 * Free plan defaults (server fallbacks; the console can change them).
 * Daily practice and revision are open to every student on every plan.
 */
export const free = { ownTestsPerWeek: 1, mocksPerMonth: 1, chaptersPerSubject: 2 };

export const points = [
  { v: "+1", what: "for every answer" },
  { v: "+1", what: "more if it's right" },
  { v: "+20", what: "for meeting the daily goal" },
  { v: "+10", what: "for each mistake put right" },
];

/** Sample questions for the "try one" demo (written for this site, NEET-style). */
export const demoQuestions = [
  {
    subject: "Biology",
    chapter: "Cell: The Unit of Life",
    q: "Which of these cell organelles is NOT bounded by a membrane?",
    options: ["Mitochondrion", "Ribosome", "Lysosome", "Golgi apparatus"],
    answer: 1,
    why: "Ribosomes are made of rRNA and protein only, with no membrane around them. Mitochondria are double-membrane bound; lysosomes and the Golgi apparatus are single-membrane bound.",
  },
  {
    subject: "Physics",
    chapter: "Laws of Motion",
    q: "A 2 kg block is pushed with a net force of 10 N. What is its acceleration?",
    options: ["0.2 m/s²", "2 m/s²", "5 m/s²", "20 m/s²"],
    answer: 2,
    why: "Newton's second law: a = F / m = 10 N ÷ 2 kg = 5 m/s².",
  },
  {
    subject: "Chemistry",
    chapter: "Structure of Atom",
    q: "What is the maximum number of electrons that the n = 2 shell can hold?",
    options: ["2", "8", "18", "32"],
    answer: 1,
    why: "A shell holds at most 2n² electrons. For n = 2: 2 × 2² = 8.",
  },
];

export const faqs = [
  {
    q: "Is NeoPrepMate really free to start?",
    a: `Yes, and it stays free. Free gives you Today's 20 and unlimited practice every day, the first ${free.chaptersPerSubject} chapters of each subject in full (videos, notes, PDFs and flashcards), ${free.ownTestsPerWeek} test of your own a week and ${free.mocksPerMonth} full mock with rank a month. Revision, Reels, your NEET plan and your progress report are all included.`,
  },
  {
    q: "Is there study material and video for every chapter?",
    a: `Yes. Every chapter of Physics, Chemistry and Biology now has its own video lessons and study material: notes, PDFs, slides, flashcards, practice questions and a chapter test. Free opens the first ${free.chaptersPerSubject} chapters of each subject in full. Plus and Pro open every chapter.`,
  },
  {
    q: "What's the difference between Plus and Pro?",
    a: "Plus opens every chapter with its chapter tests, unlimited tests of your own, weekly full mocks with rank and a limited number of doubts. Pro adds help made for you: notes made on the topics you find hard, tests made on the chapters you pick, and an expert who answers your doubts step by step. If you want help aimed at your own weak spots, pick Pro.",
  },
  {
    q: "How does \"Made for you\" work?",
    a: "On Pro, you ask in one short form: pick a subject and chapter, add a topic or what confuses you, and send. For a test, pick the chapters, the number of questions (5 to 180) and the difficulty. Our expert team makes it and you're told when it's ready. Notes go into Personalised notes in Learn, and tests go into Personalised tests in Tests.",
  },
  {
    q: "How does doubt help work?",
    a: "Type the question or add a photo and you get a worked, step-by-step answer in seconds. If it doesn't help, tap \"Ask an expert\" and an expert answers, usually within a day.",
  },
  {
    q: "Which classes and subjects does it cover?",
    a: "NEET Physics, Chemistry and Biology (Botany and Zoology), for Class 11, Class 12 and repeaters. Content follows the NEET year you choose.",
  },
  {
    q: "Our school or coaching centre wants to use it. How?",
    a: "Your centre gets a code. Students enter it in the app and their plan is paid by the centre (most centres give Pro). The centre sees test scores, practice time and the chapters students find hard. Talk to us for a demo.",
  },
  {
    q: "What if I pay and change my mind?",
    a: "Plans bought on the website are paid once and never renew on their own. Ask within 7 days of paying and we refund the full amount, no questions asked.",
  },
  {
    q: "Where can I use it?",
    a: "On the web, in any browser, on a computer, tablet or phone. There is nothing to install. NeoPrepMate is also on Android, from the Play Store.",
  },
];
