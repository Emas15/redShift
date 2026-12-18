"use client";

import { useState } from "react";
import type { LessonQuiz } from "@/content/lessons";

let audio: AudioContext | null = null;

function playTone(kind: "correct" | "wrong") {
  const Context =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Context) return;
  if (!audio) audio = new Context();
  const ctx = audio;
  if (ctx.state === "suspended") void ctx.resume();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.setValueAtTime(0.0001, now);
  if (kind === "correct") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(523, now);
    osc.frequency.linearRampToValueAtTime(784, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    osc.start(now);
    osc.stop(now + 0.34);
  } else {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(196, now);
    osc.frequency.linearRampToValueAtTime(130, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

export function QuizList({ questions }: { questions: LessonQuiz[] }) {
  return (
    <div className="quiz-list">
      {questions.map((question, index) => (
        <QuestionCard key={question.prompt} question={question} number={index + 1} />
      ))}
    </div>
  );
}

function QuestionCard({ question, number }: { question: LessonQuiz; number: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const showResult = picked !== null;

  function choose(index: number) {
    if (picked !== null) return;
    setPicked(index);
    playTone(index === question.answerIndex ? "correct" : "wrong");
  }

  return (
    <fieldset className="quiz quiz-card">
      <legend className="quiz-prompt">
        <span className="quiz-number sketch-label">{number}</span>
        <span className="body-copy">{question.prompt}</span>
      </legend>
      <div className="quiz-options" role="group">
        {question.options.map((option, index) => {
          const selected = picked === index;
          const correct = index === question.answerIndex;
          const mark = showResult && correct ? "is-correct" : showResult && selected ? "is-wrong" : "";
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              className={mark || undefined}
              onClick={() => choose(index)}
            >
              <span>{option}</span>
              {showResult && correct ? <span className="quiz-mark" aria-hidden="true">✓</span> : null}
              {showResult && selected && !correct ? <span className="quiz-mark" aria-hidden="true">✕</span> : null}
            </button>
          );
        })}
      </div>
      {showResult ? <p className="quiz-why body-copy">{question.why}</p> : null}
    </fieldset>
  );
}
