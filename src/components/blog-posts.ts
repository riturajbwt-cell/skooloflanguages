export const blogPosts = [
  {
    slug: "your-first-language-course",
    title: "What to expect from your first language course",
    category: "Getting started",
    image: "/images/blog-first-course.webp",
    imageAlt: "A learner writing in her notebook beside a sunlit window.",
    tone: "bg-[#eacfbd] text-[#582e4b]",
    description: "Three ways to prepare for your first lessons and notice what you’re learning.",
    sections: [
      { title: "Start with a situation you care about", text: "Choose one conversation you would like to have, such as introducing yourself to a colleague or ordering something on a trip. Write down three things you would actually say. Bring that list to class so the new vocabulary has an immediate use." },
      { title: "Practise a short exchange", text: "Learn a greeting, a question and a reply together. Ask a classmate to swap roles with you. When the exchange starts to feel familiar, try changing one detail, such as the time, place or person." },
      { title: "Keep a record of what you can do", text: "At the end of each class, note one thing you could say without reading. Try it again before the next lesson. After a few weeks, compare your answers with your first notes and choose a new situation to practise." },
    ],
  },
  {
    slug: "fifteen-minute-language-routine",
    title: "A 15-minute language practice routine",
    category: "Study habits",
    image: "/images/blog-practice.webp",
    imageAlt: "Headphones, a notebook, a phone and a clock on a study desk.",
    tone: "bg-[#e7dded] text-[#4f2d64]",
    description: "Make room for listening, speaking and recall between lessons.",
    sections: [
      { title: "Five minutes to listen", text: "Pick a short dialogue from class. Listen once for the situation and once for a phrase you could use. If there is a transcript, read it after listening and compare it with what you heard." },
      { title: "Five minutes to speak", text: "Repeat the phrase aloud, then use it in a sentence about your own day. Record one attempt on your phone and listen back. Pick a single sound or pause to work on when you try again." },
      { title: "Five minutes to recall", text: "Close your notes and say or write three things you remember. Check them, then make a short prompt for tomorrow. A question like ‘How would I ask about a meeting time?’ gives you something concrete to return to." },
    ],
  },
  {
    slug: "choosing-your-course-format",
    title: "Online, hybrid or classroom?",
    category: "Course planning",
    image: "/images/blog-format.webp",
    imageAlt: "A learner taking an online lesson at a laptop.",
    tone: "bg-[#eedcb2] text-[#624627]",
    description: "Compare the three class formats around your schedule and learning goals.",
    sections: [
      { title: "Live online", text: "Online lessons can fit around travel and work. Think about where you can speak freely and whether you have time for a live session. Ask how the instructor runs speaking practice and gives feedback remotely." },
      { title: "Hybrid", text: "A hybrid schedule combines online and in-person sessions. Check which sessions happen in each format so you can plan for travel and keep your practice consistent from week to week." },
      { title: "Classroom", text: "A classroom gives you a regular place to practise and meet the same group. Before you choose, check the location, the class timings and how much time learners spend speaking with each other." },
    ],
  },
] as const;
