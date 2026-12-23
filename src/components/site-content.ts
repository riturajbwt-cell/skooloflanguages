export const pageWidth = "mx-auto w-[calc(100%-2rem)] max-w-7xl sm:w-[calc(100%-3rem)] lg:w-[calc(100%-5rem)] min-[90rem]:max-w-8xl";
export const coursesId = "language-courses";
export const languagesId = "languages-offered";
export const deliveryId = "delivery-modes";
export const blogId = "blogs";
export const contactId = "contact";

export const contact = {
  email: "mail@skooloflanguages.com",
  phones: [
    { label: "+91 93930 54590", href: "tel:+919393054590" },
    { label: "+91 70107 01878", href: "tel:+917010701878" },
  ],
  linkedin: "https://www.linkedin.com/company/sol-skool-of-languages/",
};

function inquiry(subject: string) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

function profilePage(page: number) {
  return `/SOL_Company_Profile_v4.pdf#page=${page}`;
}

export const navigation = [
  { label: "Home", href: "#top" },
  { label: "B2B Enterprise Solutions", menu: "enterprise" },
  { label: "Language Courses", menu: "courses" },
  { label: "About Us", menu: "about" },
  { label: "Blogs", href: `#${blogId}` },
  { label: "Contact", href: `#${contactId}` },
  { label: "Request a Quote", href: inquiry("Request a Quote"), featured: true },
] as const;

export type MenuId = Extract<(typeof navigation)[number], { menu: string }>["menu"];

export const enterpriseId = "enterprise-solutions";
export const enterpriseQuote = inquiry("Enterprise solutions inquiry");

type EnterpriseService = {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  capabilities?: readonly { id: string; label: string; description: string }[];
  applications?: readonly string[];
};

export const enterpriseServices: readonly EnterpriseService[] = [
  {
    id: "genai",
    label: "GenAI Data & Evaluation",
    shortLabel: "GenAI",
    description: "Collect multilingual training data and put model outputs in front of language specialists who can judge accuracy, nuance and naturalness.",
    capabilities: [
      { id: "rlhf", label: "RLHF/Preference Rating", description: "Reviewers compare AI responses for grammar, pronunciation, tone and other criteria in your rubric." },
      { id: "mtpe", label: "MTPE", description: "Machine translation post-editing. Human editors refine automated translations for accuracy, fluency and consistency." },
      { id: "multimodal-capture", label: "Multimodal capture", description: "Collect images and audio across languages and markets, with local context built into the brief." },
      { id: "mapping", label: "Mapping", description: "Start with a pilot batch, align local-language reviewers to your guidelines and check quality as delivery scales." },
      { id: "data-entry", label: "Data Entry", description: "Capture and organize records according to your format and validation rules." },
    ],
  },
  {
    id: "localization",
    label: "Localization & Language Ops",
    shortLabel: "Localization",
    description: "Keep meaning, tone and terminology consistent across written materials, live conversations and recorded media.",
    capabilities: [
      { id: "translation", label: "Translation", description: "Translate documents, books and campaign materials with attention to context and terminology." },
      { id: "interpretation", label: "Interpretation", description: "Support live multilingual communication in meetings, briefings and business visits." },
      { id: "transcription", label: "Transcription", description: "Turn audio and video into written records, with speakers identified when needed." },
    ],
  },
  {
    id: "corporate-training",
    label: "Corporate & MNC Training",
    shortLabel: "Training",
    description: "Teach teams the language they use at work. Tailor a programme around everyday tasks such as reading specifications, joining international calls and coordinating with overseas colleagues.",
    applications: ["Technical and customer-facing teams", "Classroom, online and hybrid delivery"],
  },
  {
    id: "academic-partnerships",
    label: "Academic Partnerships",
    shortLabel: "Academic",
    description: "Build a language programme that fits your institution’s curriculum. We work with universities, colleges and business schools to connect language study to students’ academic and career goals.",
    applications: ["Campus cohorts and institutional programmes", "Business, technical and study-abroad pathways"],
  },
  {
    id: "voice-support",
    label: "Voice Support",
    shortLabel: "Voice",
    description: "Support customer conversations with multilingual call centre teams. We align the language coverage and delivery scope with your workflows and the markets you serve.",
  },
];

export const enterpriseAnchor = (id: string) => `enterprise-${id}`;

export const courseLinks = {
  custom: { label: "Custom & Tailor-Made Learning", href: inquiry("Custom & Tailor-Made Learning") },
  enroll: { label: "Learner Portal / Enroll", href: inquiry("Course Enrollment") },
};

export const courseTracks = ["Job-Oriented", "Study Abroad", "Work Abroad", "Travel"] as const;

export const courseGuides = [
  { label: "What to expect from your first course", href: "/blog/your-first-language-course" },
  { label: "Online, hybrid or classroom?", href: "/blog/choosing-your-course-format" },
] as const;

export const deliveryModes = [
  { label: "Online", description: "Join live, instructor-led classes remotely and practise with your group." },
  { label: "Hybrid", description: "Combine online lessons with in-person sessions for guided practice." },
  { label: "Classroom", description: "Meet your instructor and group in person for classroom activities and conversation." },
] as const;

export const aboutLinks = [
  { label: "Company Story", href: "#about-sol" },
  { label: "Team", href: profilePage(9) },
  { label: "Language Experts", href: profilePage(4) },
  { label: "Security/Compliance", href: inquiry("Security/Compliance") },
  { label: "Case Studies", href: profilePage(5) },
];

export const trainingLanguages = [
  "Spanish", "German", "French", "Japanese", "Chinese", "Italian", "Portuguese", "English",
];

// Language names and groups follow the Qualification Breakdown sheet.
export const languageGroups = [
  {
    name: "European",
    languages: ["English", "French", "German", "Italian", "Portuguese", "Russian", "Spanish", "Spanish (Latin)"],
  },
  {
    name: "Asian",
    languages: ["Arabic", "Arabic (Modern Standard)", "Chinese (Simplified)", "Japanese", "Korean", "Urdu"],
  },
  {
    name: "Indian",
    languages: ["Bengali", "Gujarati", "Hindi", "Kannada", "Malayalam", "Marathi", "Sanskrit", "Sanskrit (Devanagari)", "Tamil", "Telugu"],
  },
] as const;
