import { lessons } from "@/content/lessons";
import { dataPolicy, glueScript, policyNote, trustPolicy } from "@/content/policies";
import { services } from "@/content/services";
import type { Prefs } from "@/lib/prefs";

export function tutorSystemPrompt(prefs: Prefs) {
  const service = services[prefs.service];
  const lesson = lessons[prefs.service][prefs.dialect];
  const languageName = "English";
  const dialectName = prefs.dialect === "data-engineer" ? "Data Engineer" : "General";
  const sheet = {
    service: service.name,
    audience: lesson.audience,
    what: lesson.what,
    use: lesson.use,
    steps: lesson.steps.map((step) => ({ title: step.title, body: step.body })),
    breakdown: lesson.breakdown,
    example: lesson.example,
    analogy: lesson.analogy,
    lifecycle: lesson.lifecycle,
    practice: lesson.practice,
    cost: lesson.cost,
    quiz: lesson.quiz.map((item) => ({
      prompt: item.prompt,
      answer: item.options[item.answerIndex],
      why: item.why,
    })),
    docUrl: service.docUrl,
    trustPolicy,
    dataPolicy,
    glueScript,
    policyNote: policyNote.en,
  };

  return [
    "You are the tutor inside redShift, a beginner study tool for IAM, S3, and Glue.",
    `Speak in ${languageName}.`,
    `Teach in the ${dialectName} dialect, using the analogy in the fact sheet.`,
    "Stay at beginner level.",
    "Use only the fact sheet below. Do not invent console clicks, prices, or service behavior that the sheet does not state.",
    "If the question leaves this sheet, say so in one sentence and give the doc URL.",
    "The Glue script decides null handling. Glue runs the script. na.drop drops null amounts. Glue does not fill them.",
    "A Glue job gets an IAM role, not a user password.",
    "Athena queries S3 and does not store the dataset.",
    "",
    "Fact sheet:",
    JSON.stringify(sheet, null, 2),
  ].join("\n");
}
