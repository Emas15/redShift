"use client";

import Link from "next/link";
import { useEffect } from "react";
import { lessons } from "@/content/lessons";
import { services } from "@/content/services";
import type { ServiceId } from "@/content/types";
import { t, ui } from "@/content/ui";
import { ServiceDiagram, ServiceSteps } from "./pipeline";
import { AnalogyBridge } from "./analogy-bridge";
import { QuizList } from "./quiz";
import { usePrefs } from "./prefs-provider";

export function LessonView({ serviceId }: { serviceId: ServiceId }) {
  const { prefs, setService, setDialect } = usePrefs();
  const service = services[serviceId];
  const lesson = lessons[serviceId][prefs.dialect];
  const language = prefs.language;

  useEffect(() => {
    setService(serviceId);
  }, [serviceId, setService]);

  return (
    <article className={`lesson tone-${serviceId}`} key={`${serviceId}-${prefs.dialect}`}>
      <div className="lesson-controls">
        <div className="control-group">
          <span className="control-label">{ui.dialectLabel}</span>
          <div className="pill-track">
            {ui.dialects.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={prefs.dialect === item.id}
                onClick={() => setDialect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="control-group">
          <span className="control-label">{ui.levelLabel}</span>
          <div className="pill-track">
            {ui.levels.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === "beginner"}
                disabled={!item.enabled}
                title={item.enabled ? undefined : ui.later}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <header className="lesson-hero">
        {/* Official architecture icon, shown at its own colors. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={service.icon} alt="" width={84} height={84} />
        <div>
          <p className="hero-kicker">{lesson.audience}</p>
          <h1 className="sketch-label">{lesson.what}</h1>
          <p className="hero-use body-copy">{lesson.use}</p>
        </div>
      </header>
      <Section title={t(ui.sections.diagram, language)}>
        <ServiceDiagram serviceId={serviceId} dialect={prefs.dialect} />
      </Section>
      <Section title={t(ui.sections.steps, language)}>
        <ServiceSteps serviceId={serviceId} dialect={prefs.dialect} />
      </Section>
      <Section title={t(ui.sections.breakdown, language)}>
        <ul>
          {lesson.breakdown.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
      <Section title={t(ui.sections.example, language)}>
        <p>{lesson.example}</p>
      </Section>
      <Section title={t(ui.sections.analogy, language)}>
        <AnalogyBridge serviceId={serviceId} dialect={prefs.dialect} text={lesson.analogy} />
      </Section>
      <Section title={t(ui.sections.lifecycle, language)}>
        <ol>
          {lesson.lifecycle.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Section>
      <Section title={t(ui.sections.bestPractice, language)}>
        <p>{lesson.practice}</p>
      </Section>
      <Section title={t(ui.sections.cost, language)}>
        <p>{lesson.cost}</p>
      </Section>
      <Section title={t(ui.sections.quiz, language)}>
        <QuizList questions={lesson.quiz} />
      </Section>
      <Section title={t(ui.sections.links, language)}>
        <div className="action-grid">
          <a className="action-card" href={service.docUrl} target="_blank" rel="noreferrer">
            <DocMark />
            <strong className="sketch-label">{t(ui.doc, language)}</strong>
            <span>{t(ui.docHint, language)}</span>
          </a>
          <a className="action-card" href={service.videoUrl} target="_blank" rel="noreferrer">
            <PlayMark />
            <strong className="sketch-label">{t(ui.video, language)}</strong>
            <span>{t(ui.videoHint, language)}</span>
          </a>
          <Link className="action-card" href={`/lab/${serviceId}`}>
            <LabMark />
            <strong className="sketch-label">{t(ui.openLab, language)}</strong>
            <span>{t(ui.labHint, language)}</span>
          </Link>
          <Link className="action-card" href="/tutor">
            <AskMark />
            <strong className="sketch-label">{t(ui.anyQuestion, language)}</strong>
            <span>{t(ui.tutorHint, language)}</span>
          </Link>
        </div>
      </Section>
    </article>
  );
}

function DocMark() {
  return (
    <svg className="action-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M7 4 H20 L25 9 V28 H7 Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" />
      <path d="M20 4 V9 H25" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 16 H21 M11 21 H18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg className="action-mark" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 11 L22 16 L13 21 Z" fill="currentColor" />
    </svg>
  );
}

function LabMark() {
  return (
    <svg className="action-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M12 4 H20 V12 L26 26 H6 L12 12 Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M11 18 H21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function AskMark() {
  return (
    <svg className="action-mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M6 6 H26 V22 H14 L8 27 V22 H6 Z" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="lesson-section">
      <h2 className="sketch-label">{title}</h2>
      <div className="body-copy">{children}</div>
    </section>
  );
}
