"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { lessons } from "@/content/lessons";
import { services } from "@/content/services";
import { serviceIds, type Dialect, type ServiceId } from "@/content/types";
import { t, ui } from "@/content/ui";
import { usePrefs } from "./prefs-provider";

const prompts = [
  { service: "iam" as const, text: "What does IAM decide before AWS does the work?" },
  { service: "s3" as const, text: "How does S3 find one file?" },
  { service: "glue" as const, text: "Does Glue fill empty values by itself?" },
];

export function TutorPanel({
  initialUnlocked,
  sessionId,
}: {
  initialUnlocked: boolean;
  sessionId: string | null;
}) {
  const router = useRouter();
  const { prefs } = usePrefs();
  const [unlocked, setUnlocked] = useState(initialUnlocked);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;
    let cancel = false;
    fetch("/api/unlock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const body = (await response.json()) as { unlocked?: boolean; error?: string };
        if (cancel) return;
        if (body.unlocked) {
          setUnlocked(true);
          router.replace("/tutor");
        } else if (body.error) {
          setError(body.error);
        }
      })
      .catch(() => {
        if (!cancel) setError("Could not confirm the payment.");
      });
    return () => {
      cancel = true;
    };
  }, [router, sessionId]);

  async function startCheckout() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      const body = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (response.ok && body.url) {
        window.location.href = body.url;
        return;
      }
      setError(body.error ?? "Could not start checkout.");
    } catch {
      setError("Could not start checkout.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="tutor">
      <header className="tutor-hero">
        <TutorOrbit />
        <div>
          <p className="tutor-kicker">Ask</p>
          <h1>Any question</h1>
          <p>
            {unlocked
              ? prefs.language === "banglish"
                ? "IAM, S3, ar Glue niye jiggesh koro. Answer lesson er vitore thake."
                : "Ask about IAM, S3, or Glue. The answer stays inside the lesson."
              : prefs.language === "banglish"
                ? "Lesson khola thake. Tutor ekta test payment e khule. IAM, S3, ar Glue niye jiggesh koro."
                : "The lesson stays open. The tutor opens after one test payment. Ask about IAM, S3, or Glue."}
          </p>
        </div>
      </header>
      <ul className="tutor-topics">
        {serviceIds.map((id) => (
          <li key={id} className={`tone-${id}`}>
            {/* Official architecture icon, shown at its own colors. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={services[id].icon} alt="" width={42} height={42} />
            <div>
              <strong>{services[id].name}</strong>
              <span>{t(services[id].card, prefs.language)}</span>
            </div>
          </li>
        ))}
      </ul>
      {unlocked ? (
        <TutorChat />
      ) : (
        <div className="paywall">
          <div className="paywall-copy">
            <h2>One question, about this lesson</h2>
            <ul>
              {prompts.map((item) => (
                <li key={item.text}>
                  <TopicDot id={item.service} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="lab-run" onClick={startCheckout} disabled={busy}>
            {busy ? "Opening checkout..." : t(ui.anyQuestion, prefs.language)}
          </button>
          {error ? <p className="denied">{error}</p> : null}
        </div>
      )}
    </section>
  );
}

function TutorOrbit() {
  return (
    <div className="tutor-orbit" aria-hidden="true">
      <span className="orbit-core">?</span>
      {serviceIds.map((id) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={id} className={`orbit-${id}`} src={services[id].icon} alt="" width={36} height={36} />
      ))}
    </div>
  );
}

function TopicDot({ id }: { id: ServiceId }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={services[id].icon} alt="" width={18} height={18} />
  );
}

type ChatLine = {
  id: number;
  role: "user" | "assistant";
  text: string;
  href?: string;
};

function TutorChat() {
  const { prefs } = usePrefs();
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatLine[]>([]);
  const [topic, setTopic] = useState<ServiceId>(prefs.service);
  const nextId = useRef(1);
  const replyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimer.current !== null) window.clearTimeout(replyTimer.current);
    };
  }, []);

  function ask(text: string) {
    const question = text.trim();
    if (!question || pending) return;
    const reply = lessonReply(question, prefs.dialect, topic);
    setTopic(reply.service);
    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: "user", text: question },
    ]);
    setDraft("");
    setPending(true);
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700;
    replyTimer.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { id: nextId.current++, role: "assistant", text: reply.text, href: reply.href },
      ]);
      setPending(false);
    }, delay);
  }

  return (
    <div className="chat">
      <ol className="chat-log">
        {messages.length === 0 ? (
          <li className="chat-empty">
            <p>Pick a question, or write your own.</p>
            <div className="prompt-row">
              {prompts.map((item) => (
                <button key={item.text} type="button" onClick={() => setDraft(item.text)}>
                  <TopicDot id={item.service} />
                  {item.text}
                </button>
              ))}
            </div>
          </li>
        ) : null}
        {messages.map((message) => (
          <li key={message.id} className={`chat-${message.role}`}>
            <span className="chat-who">{message.role === "user" ? "You" : "Tutor"}</span>
            <p className="body-copy">
              {message.text}
              {message.href ? (
                <>
                  {" "}
                  <a href={message.href}>Official guide</a>
                </>
              ) : null}
            </p>
          </li>
        ))}
        {pending ? (
          <li className="chat-assistant is-pending" aria-live="polite">
            <span className="chat-who">Tutor</span>
            <span className="typing">
              <i />
              <i />
              <i />
            </span>
          </li>
        ) : null}
      </ol>
      <form
        className="chat-form"
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
      >
        <label className="sr-only" htmlFor="tutor-question">
          {t(ui.anyQuestion, prefs.language)}
        </label>
        <input
          id="tutor-question"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={
            prefs.language === "banglish"
              ? "Glue nijei null fill korbe?"
              : "Does Glue fill nulls by itself?"
          }
        />
        <button type="submit" className="lab-run" disabled={pending || draft.trim() === ""}>
          Ask
        </button>
      </form>
    </div>
  );
}

type LessonChunk = {
  text: string;
  tags: string[];
};

function lessonReply(question: string, dialect: Dialect, current: ServiceId) {
  const asked = question.trim().toLowerCase();
  const words = questionWords(asked);
  const hinted = namedService(asked);
  const searchIds = hinted ? [hinted] : [current, ...serviceIds.filter((id) => id !== current)];

  let best: { service: ServiceId; text: string; score: number } | null = null;

  for (const service of searchIds) {
    for (const chunk of lessonChunks(lessons[service][dialect])) {
      const score = matchScore(words, chunk, service, asked);
      if (!best || score > best.score) {
        best = { service, text: chunk.text, score };
      }
    }
  }

  if (!best || best.score < 2) {
    const service = hinted ?? current;
    return {
      service,
      text: "That question leaves this lesson.",
      href: services[service].docUrl,
    };
  }

  return { service: best.service, text: best.text };
}

function lessonChunks(lesson: (typeof lessons)[ServiceId][Dialect]): LessonChunk[] {
  return [
    { text: `${lesson.what} ${lesson.use}`, tags: ["overview"] },
    ...lesson.steps.map((step) => ({
      text: `${step.title}. ${step.body}`,
      tags: ["step", step.title.toLowerCase()],
    })),
    { text: lesson.breakdown.join(" "), tags: ["breakdown", "parts"] },
    { text: lesson.example, tags: ["example"] },
    { text: lesson.analogy, tags: ["analogy"] },
    {
      text: `${lesson.what} ${lesson.lifecycle.join(" ")}`,
      tags: ["lifecycle", "life cycle"],
    },
    { text: lesson.practice, tags: ["practice"] },
    { text: lesson.cost, tags: ["cost", "price", "pay", "charge"] },
    ...lesson.quiz.map((item) => {
      const answer = item.options[item.answerIndex];
      return {
        text: `${item.prompt} ${answer}. ${item.why}`,
        tags: ["quiz"],
      };
    }),
  ];
}

function questionWords(asked: string) {
  const stop = new Set([
    "a",
    "an",
    "the",
    "is",
    "are",
    "was",
    "were",
    "be",
    "it",
    "its",
    "it's",
    "this",
    "that",
    "these",
    "those",
    "what",
    "which",
    "who",
    "whom",
    "how",
    "why",
    "when",
    "where",
    "do",
    "does",
    "did",
    "can",
    "could",
    "would",
    "should",
    "will",
    "of",
    "to",
    "for",
    "from",
    "with",
    "about",
    "on",
    "in",
    "at",
    "by",
    "and",
    "or",
    "if",
    "me",
    "my",
    "you",
    "your",
    "please",
    "tell",
    "explain",
    "mean",
    "means",
  ]);
  return asked
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length > 1 && !stop.has(word));
}

function matchScore(words: string[], chunk: LessonChunk, service: ServiceId, asked: string) {
  const haystack = chunk.text.toLowerCase();
  let score = 0;
  let tagged = false;

  for (const word of words) {
    if (haystack.includes(word)) score += 2;
  }

  for (const tag of chunk.tags) {
    if (tag.length > 3 && asked.includes(tag)) {
      score += 8;
      tagged = true;
    }
  }

  if (asked.includes(service) || asked.includes(services[service].name.toLowerCase())) {
    score += 2;
  }

  if (chunk.tags.includes("overview")) {
    score -= tagged ? 0 : 1;
  }

  return score;
}

function namedService(asked: string): ServiceId | null {
  if (asked.includes("glue")) return "glue";
  if (asked.includes("s3") || asked.includes("bucket")) return "s3";
  if (asked.includes("iam")) return "iam";
  return null;
}
