"use client";

import Link from "next/link";
import { services } from "@/content/services";
import { serviceIds } from "@/content/types";
import { t, ui } from "@/content/ui";
import { usePrefs } from "@/components/prefs-provider";

const horizon = [
  { name: "EC2", icon: "/icons/ec2.svg" },
  { name: "Lambda", icon: "/icons/lambda.svg" },
  { name: "VPC", icon: "/icons/vpc.svg" },
  { name: "RDS", icon: "/icons/rds.svg" },
  { name: "DynamoDB", icon: "/icons/dynamodb.svg" },
  { name: "CloudFront", icon: "/icons/cloudfront.svg" },
  { name: "SQS", icon: "/icons/sqs.svg" },
  { name: "CloudWatch", icon: "/icons/cloudwatch.svg" },
];

function orbitPoint(index: number, count: number) {
  const angle = -Math.PI / 2 - (2 * Math.PI * index) / count;
  return {
    left: `${50 + Math.cos(angle) * 34}%`,
    top: `${48 + Math.sin(angle) * 34}%`,
    animationDelay: `${index * 0.35}s`,
  };
}

export default function HomePage() {
  const { prefs, setService } = usePrefs();
  const language = prefs.language;

  return (
    <div className="home-landing">
      <section className="home-hero">
        <div className="home-copy">
          <p className="home-kicker">{t(ui.home.kicker, language)}</p>
          <h1>
            {t(ui.home.title, language)}
            <span>{t(ui.home.titleAccent, language)}</span>
          </h1>
          <p className="home-sub">{t(ui.home.sub, language)}</p>
          <div className="home-actions">
            <a className="home-primary" href="#services">
              <PlayMark />
              {t(ui.home.start, language)}
            </a>
            <Link className="home-secondary" href="/lab">
              <FlaskMark />
              {t(ui.home.labs, language)}
            </Link>
          </div>
        </div>
        <div className="home-stage" aria-hidden="true">
          <svg className="home-arc" viewBox="0 0 560 420">
            <ellipse className="lab-dash" cx="280" cy="202" rx="190" ry="143" />
          </svg>
          {horizon.map((item, index) => (
            <figure key={item.name} className="stage-slot" style={orbitPoint(index, horizon.length)}>
              {/* Official architecture icon, shown at its own colors. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.icon} alt="" width={40} height={40} />
              <figcaption>{item.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="home-paths" aria-label="Ways to study">
        <a className="path-card" href="#services">
          <BookMark />
          <span>
            <strong>{t(ui.home.learnTitle, language)}</strong>
            <span>{t(ui.home.learnText, language)}</span>
          </span>
        </a>
        <Link className="path-card" href="/lab">
          <FlaskMark />
          <span>
            <strong>{t(ui.home.practiceTitle, language)}</strong>
            <span>{t(ui.home.practiceText, language)}</span>
          </span>
        </Link>
        <Link className="path-card" href="/tutor">
          <ChatMark />
          <span>
            <strong>{t(ui.home.askTitle, language)}</strong>
            <span>{t(ui.home.askText, language)}</span>
          </span>
        </Link>
      </section>

      <section className="home-services" id="services">
        <div className="home-services-head">
          <h2>{t(ui.home.servicesTitle, language)}</h2>
          <p>{t(ui.homeLead, language)}</p>
        </div>
        <div className="home-service-grid">
          {serviceIds.map((id) => (
            <Link
              key={id}
              href={`/learn/${id}`}
              className={`home-service tone-${id}`}
              onClick={() => setService(id)}
            >
              {/* Official architecture icon, shown at its own colors. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={services[id].icon} alt="" width={56} height={56} />
              <span>
                <strong>{services[id].name}</strong>
                <span>{t(services[id].card, language)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.5 V18.5 L19 12 Z" fill="currentColor" />
    </svg>
  );
}

function FlaskMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M10 3 H14 L13.2 9.2 L19 18.5 A3 3 0 0 1 16.4 22 H7.6 A3 3 0 0 1 5 18.5 L10.8 9.2 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BookMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 4.5 H11 A4 4 0 0 1 15 8.5 V20 L10 17.2 L5 20 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M15 8.5 H19 V20 L15 17.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function ChatMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 6 H20 V16 H12 L7 20 V16 H4 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
