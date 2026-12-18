import type { Copy, Language } from "./types";

export const ui = {
  tagline: "simplified and clean learning",
  footer:
    "redShift is an independent study tool. It is not affiliated with, endorsed by, or sponsored by Amazon Web Services.",
  nav: {
    services: "Learn",
    lab: "Practice",
    tutor: "Ask",
  },
  dialectLabel: "Dialect",
  languageLabel: "Language",
  levelLabel: "Level",
  dialects: [
    { id: "general" as const, label: "General" },
    { id: "data-engineer" as const, label: "Data Engineer" },
  ],
  languages: [
    { id: "en" as const, label: "English" },
    { id: "banglish" as const, label: "Banglish" },
  ],
  levels: [
    { id: "beginner" as const, label: "Beginner", enabled: true },
    { id: "intermediate" as const, label: "Intermediate", enabled: false },
    { id: "advanced" as const, label: "Advanced", enabled: false },
  ],
  homeLead: {
    en: "On the lesson, choose General or Data Engineer.",
    banglish: "Lesson e General ba Data Engineer choose koro.",
  } satisfies Copy,
  home: {
    kicker: { en: "Beginner lessons", banglish: "Beginner lesson" },
    title: { en: "A clear lesson", banglish: "Ekta clear lesson" },
    titleAccent: { en: "for each service.", banglish: "prottek service er jonno." },
    sub: {
      en: "Read the lesson, practice it in a lab, then ask one question. Every service follows that same path.",
      banglish:
        "Lesson poro, lab e practice koro, tarpor ekta question koro. Prottek service ei same path follow kore.",
    },
    start: { en: "Start learning", banglish: "Lesson shuru koro" },
    labs: { en: "Open the labs", banglish: "Lab khulo" },
    servicesTitle: { en: "Choose a service", banglish: "Ekta service choose koro" },
    learnTitle: { en: "Learn a service", banglish: "Ekta service shikho" },
    learnText: {
      en: "Each service has its own lesson, picture, and short quiz.",
      banglish: "Prottek service er nijer lesson, picture, ar choto quiz ache.",
    },
    practiceTitle: { en: "Practice in a lab", banglish: "Lab e practice koro" },
    practiceText: {
      en: "One lab per service, or a task that uses only the services it needs.",
      banglish: "Prottek service er alada lab, ba ekta task je shudhu dorkari service use kore.",
    },
    askTitle: { en: "Ask one question", banglish: "Ekta question koro" },
    askText: {
      en: "The tutor answers about the lesson you just read.",
      banglish: "Tutor shei lesson er upor answer dey, ja tumi porcho.",
    },
  },
  sections: {
    whatItIs: { en: "What it is", banglish: "Eta ki" },
    whatItDoes: { en: "What it does", banglish: "Eta ki kore" },
    breakdown: { en: "Simple breakdown", banglish: "Simple breakdown" },
    example: { en: "One example", banglish: "Ekta example" },
    analogy: { en: "One analogy", banglish: "Ekta analogy" },
    diagram: { en: "Pipeline", banglish: "Pipeline" },
    steps: { en: "Step by step", banglish: "Step by step" },
    lifecycle: { en: "Lifecycle", banglish: "Lifecycle" },
    bestPractice: { en: "Best practice", banglish: "Best practice" },
    cost: { en: "Cost", banglish: "Cost" },
    quiz: { en: "Quiz", banglish: "Quiz" },
    links: { en: "Official links", banglish: "Official links" },
    watch: { en: "Watch", banglish: "Dekho" },
  } satisfies Record<string, Copy>,
  doc: { en: "Official documentation", banglish: "Official documentation" },
  docHint: { en: "Read the service overview", banglish: "Service overview poro" },
  video: { en: "Official video", banglish: "Official video" },
  videoHint: { en: "Watch a short introduction", banglish: "Choto intro dekho" },
  openLab: { en: "Open the lab", banglish: "Lab kholo" },
  labHint: { en: "Practice this service", banglish: "Ei service practice koro" },
  anyQuestion: { en: "Any question", banglish: "Any question" },
  tutorHint: { en: "Ask about this lesson", banglish: "Ei lesson niye jiggesh koro" },
  later: "Later",
};

export function t(text: Copy, language: Language) {
  return text[language];
}
