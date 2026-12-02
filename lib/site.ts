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
  { id: "app", label: "Inside the app" },
  { id: "made-for-you", label: "Made for you" },
  { id: "schools", label: "For schools" },
  { id: "plans", label: "Plans" },
  { id: "faq", label: "FAQ" },
];

/**
 * Free plan defaults (server fallbacks; the console can change them).
 * Daily practice and revision are open to every student on every plan.
 */
export const free = { ownTestsPerWeek: 1, mocksPerMonth: 1, chaptersPerSubject: 2 };

export const faqs = [
  {
    q: "Is NeoPrepMate really free to start?",
    a: `Yes, and it stays free. Free gives you Today's 20 and unlimited practice every day, the first ${free.chaptersPerSubject} chapters of each subject in full, ${free.ownTestsPerWeek} test of your own a week and ${free.mocksPerMonth} full mock with rank a month, plus revision, Reels, your plan and progress report.`,
  },
  {
    q: "Is there video and study material for every chapter?",
    a: `Yes. Every chapter of Physics, Chemistry and Biology has video lessons, notes, PDFs, slides, flashcards, practice questions and a chapter test. Free opens the first ${free.chaptersPerSubject} chapters of each subject; Plus and Pro open every chapter.`,
  },
  {
    q: "What's the difference between Plus and Pro?",
    a: "Plus opens every chapter with its chapter tests, unlimited tests of your own, weekly full mocks with rank and a limited number of doubts. Pro adds help made for you: notes on the topics you find hard, tests on the chapters you pick, and an expert who answers your doubts step by step.",
  },
  {
    q: "How does \"Made for you\" work?",
    a: "On Pro, ask in one short form: a chapter and what confuses you for notes, or the chapters, number of questions (5 to 180) and difficulty for a test. Our expert team makes it and you're notified when it's ready.",
  },
  {
    q: "Can parents follow progress?",
    a: "Yes. When a student turns it on, parents get a short Sunday summary on WhatsApp: days practised, questions answered and the mock rank. Students can also send the plan details and price to a parent in one tap.",
  },
  {
    q: "Our school or coaching centre wants to use it. How?",
    a: "Your centre gets a code. Students enter it in the app and the centre pays for their plan. The centre sees test scores, practice time and the chapters students find hard. Talk to us for a demo.",
  },
  {
    q: "What if I pay and change my mind?",
    a: "Plans bought on the website are paid once and never renew on their own. Ask within 7 days for a full refund, no questions asked. NeoPrepMate works in any browser and on Android.",
  },
];
