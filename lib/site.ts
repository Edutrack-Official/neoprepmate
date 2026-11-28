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
    "NeoPrepMate is a NEET preparation app for Class 11, Class 12 and repeaters: 20 minutes of practice a day, chapter-wise lessons and reels, practice that brings your mistakes back, NEET-style mock tests with rank, AI doubt help with a teacher behind it, a weekly plan and a human mentor.",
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
  { id: "planning", label: "Planning" },
  { id: "tests", label: "Tests" },
  { id: "revision", label: "Revision" },
  { id: "mentoring", label: "Mentoring" },
  { id: "analytics", label: "Analytics" },
  { id: "schools", label: "For schools" },
  { id: "plans", label: "Plans" },
];

/** Free plan defaults (server fallbacks; the console can change them). */
export const free = { perDay: 40, ownTestsPerWeek: 1, mocksPerMonth: 1, chaptersPerSubject: 2 };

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
    a: `Yes. The free plan gives you ${free.perDay} practice questions every day, the first ${free.chaptersPerSubject} chapters of each subject in full, ${free.ownTestsPerWeek} test of your own a week and ${free.mocksPerMonth} full mock with rank a month. It stays free. Pro opens every chapter, unlimited practice and tests, and doubt help.`,
  },
  {
    q: "Which classes and subjects does it cover?",
    a: "NEET Physics, Chemistry and Biology (Botany and Zoology), for Class 11, Class 12 and repeaters. Content follows the NEET year you choose.",
  },
  {
    q: "Do I get study material for each chapter?",
    a: "Yes. Every chapter comes with its own preparation material — notes, PDFs, flashcards, practice questions with explanations, hand-picked YouTube links and a chapter test. Free opens the first 2 chapters of each subject in full; Pro opens every chapter.",
  },
  {
    q: "Is the mentor a real person?",
    a: "Yes. On Mentor + Pro, a human mentor is matched to you on language and subjects. They plan your week, send you personalised tests, notes and material, call you for 30 minutes every week, and reply within a day (within 12 hours when a test is close)."
  },
  {
    q: "How does doubt help work?",
    a: "Type the question or add a photo and you get a worked, step-by-step answer in seconds. If it doesn't help, tap \"Ask a teacher\" and a teacher answers, usually within a day. Doubts come with Pro.",
  },
  {
    q: "Our school or coaching centre wants to use it. How?",
    a: "Your centre gets a code. Students enter it in the app and their plan is paid by the centre (most centres give Pro). The centre sees test scores, practice time and the chapters students find hard. Talk to us for a demo.",
  },
  {
    q: "What if I pay and change my mind?",
    a: "Website plans are paid once and never auto-renew. You can ask for a full refund within 7 days, no questions asked.",
  },
  {
    q: "Where can I use it?",
    a: "On the web, in any browser — on a computer, tablet or phone. Nothing to install."
  },
];
