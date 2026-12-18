"use client";

import Link from "next/link";
import { useState } from "react";
import { dataPolicy, glueScript, policyNote, trustPolicy } from "@/content/policies";
import { services as catalog } from "@/content/services";
import type { Copy, Language, ServiceId } from "@/content/types";
import { t } from "@/content/ui";
import { GlueScreens, IamScreens, S3Screens } from "./console-screens";
import { usePrefs } from "./prefs-provider";
import { emptyLab, useLabState, writeLab, type LabIdentity } from "./use-lab-state";

type Identity = LabIdentity;

const copy: Record<string, Copy> = {
  iamTitle: { en: "IAM lab", banglish: "IAM lab" },
  s3Title: { en: "S3 lab", banglish: "S3 lab" },
  glueTitle: { en: "Glue lab", banglish: "Glue lab" },
  flowTitle: { en: "Workflow", banglish: "Workflow" },
  iamLead: {
    en: "These pages are how you create a role. Under them, choose who receives access.",
    banglish: "Ei page gulo role bananor page. Niche ke access pabe seta choose koro.",
  },
  s3Lead: {
    en: "These pages are how you create a bucket. Under them, create raw-data and clean-data, and leave them private.",
    banglish: "Ei page gulo bucket bananor page. Niche raw-data ar clean-data banao, private rekhe.",
  },
  glueLead: {
    en: "These pages are one Glue job. Under them, choose GlueRole and run the script.",
    banglish: "Ei page gulo ekta Glue job. Niche GlueRole choose kore script run koro.",
  },
  check: { en: "Check", banglish: "Check" },
  checkBuckets: { en: "Check buckets", banglish: "Bucket check koro" },
  needChoice: { en: "Choose an identity first.", banglish: "Age ekta identity choose koro." },
  wrongIdentity: {
    en: "Choose a role. A user has a password. A group is only a set of users. A job assumes a role.",
    banglish: "Role choose koro. User er password thake. Group shudhu user der set. Job role assume kore.",
  },
  iamDone: {
    en: "GlueRole is ready. A job can assume it, and no password is stored on the job.",
    banglish: "GlueRole ready. Job eta assume korte parbe. Job er upor password nai.",
  },
  s3Done: {
    en: "raw-data and clean-data exist. Leave Block Public Access on unless a file is meant to be public.",
    banglish: "raw-data ar clean-data ache. Public na korle Block Public Access on rekho.",
  },
  bothDone: {
    en: "GlueRole is ready, and both buckets exist.",
    banglish: "GlueRole ready, ar dui bucket o ache.",
  },
  reset: { en: "Reset lab", banglish: "Lab reset koro" },
  iamCrumb: {
    en: "IAM → Roles → Create role → Trusted entity type: AWS service → Use case: Glue",
    banglish:
      "IAM → Roles → Create role → Trusted entity type: AWS service → Use case: Glue",
  },
  s3Crumb: {
    en: "S3 → Create bucket → Block all public access: On",
    banglish: "S3 → Create bucket → Block all public access: On",
  },
  glueCrumb: {
    en: "Glue → ETL jobs → Create job",
    banglish: "Glue → ETL jobs → Create job",
  },
  pick: {
    en: "Who receives access to S3?",
    banglish: "S3 er access ke pabe?",
  },
  userWhy: {
    en: "A user has a password. A Glue job is not a person, so a password does not belong on it.",
    banglish:
      "User er password thake. Glue job manush na, tai tar upor password boshe na.",
  },
  groupWhy: {
    en: "A group is a team of users. A Glue job cannot join a team.",
    banglish: "Group holo user der team. Glue job team e join korte pare na.",
  },
  roleWhy: {
    en: "A role is the visitor pass. Glue assumes it, with no password stored in the job.",
    banglish:
      "Role holo visitor pass. Glue eta assume kore. Job er vitor password thake na.",
  },
  trust: { en: "Trust policy", banglish: "Trust policy" },
  data: { en: "Data policy", banglish: "Data policy" },
  copyJson: { en: "Copy", banglish: "Copy" },
  copied: { en: "Copied", banglish: "Copied" },
  create: { en: "Create bucket", banglish: "Bucket banao" },
  created: { en: "Bucket created", banglish: "Bucket ready" },
  block: {
    en: "Block all public access",
    banglish: "Block all public access",
  },
  leak: {
    en: "Public bucket. This is how the data leaks.",
    banglish: "Public bucket. Data leak er rasta eta.",
  },
  roleLabel: { en: "IAM role", banglish: "IAM role" },
  noRole: {
    en: "No role exists yet. Run will return AccessDenied.",
    banglish: "Ekhon o kono role nai. Run AccessDenied dibe.",
  },
  pickRole: {
    en: "Select a role",
    banglish: "Ekta role choose koro",
  },
  script: { en: "Script", banglish: "Script" },
  run: { en: "Run", banglish: "Run" },
  success: {
    en: "Job succeeded. The role read raw-data and wrote clean-data. The null drop is in the script.",
    banglish:
      "Job success. Role raw-data poreche ar clean-data te likheche. Null drop script er vitor.",
  },
  denied: {
    en: "AccessDenied on s3:GetObject. The job has no role that can read raw-data.",
    banglish:
      "s3:GetObject e AccessDenied. Job er kono role nai ja raw-data porte pare.",
  },
  missing: {
    en: "raw-data or clean-data does not exist yet. Create both buckets, then try again.",
    banglish:
      "raw-data ba clean-data ekhono nai. Dui bucket banao, tarpor abar try koro.",
  },
};

const leads: Record<ServiceId, Copy> = {
  iam: copy.iamLead,
  s3: copy.s3Lead,
  glue: copy.glueLead,
};

const titles: Record<ServiceId, Copy> = {
  iam: copy.iamTitle,
  s3: copy.s3Title,
  glue: copy.glueTitle,
};

export function LabView({
  storageKey,
  services,
  kicker,
  title,
  lead,
}: {
  storageKey: string;
  services: ServiceId[];
  kicker: string;
  title: string;
  lead: string;
}) {
  const { prefs } = usePrefs();
  const language = prefs.language;
  const state = useLabState(storageKey);
  const [copied, setCopied] = useState<"trust" | "data" | null>(null);
  const roleLocked = services.includes("iam");
  const finishOn = services[services.length - 1];

  function patch(next: Partial<typeof state>) {
    writeLab(storageKey, { ...state, result: null, ...next });
  }

  function finish() {
    if (services.includes("iam") && !state.identity) {
      writeLab(storageKey, { ...state, result: "need-choice" });
      return;
    }
    if (services.includes("iam") && state.identity !== "role") {
      writeLab(storageKey, { ...state, result: "denied" });
      return;
    }
    if (services.includes("s3") && (!state.rawCreated || !state.cleanCreated)) {
      writeLab(storageKey, { ...state, result: "missing-bucket" });
      return;
    }
    if (services.includes("glue") && state.identity !== "role") {
      writeLab(storageKey, { ...state, result: "denied" });
      return;
    }
    writeLab(storageKey, { ...state, result: "success" });
  }

  async function copyText(kind: "trust" | "data", value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(kind);
  }

  return (
    <div className="lab">
      <header className="lab-hero">
        <div className="lab-hero-mark" aria-hidden="true">
          {services.map((id) => (
            // Official architecture icon, shown at its own colors.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={id} src={catalog[id].icon} alt="" width={40} height={40} />
          ))}
        </div>
        <div>
          <p className="lab-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p>{lead}</p>
        </div>
        <div className="lab-hero-actions">
          <Link href="/lab" className="lab-back">
            All labs
          </Link>
          <button
            type="button"
            className="lab-reset"
            onClick={() => {
              writeLab(storageKey, emptyLab);
              setCopied(null);
            }}
          >
            {t(copy.reset, language)}
          </button>
        </div>
      </header>
      {services.includes("iam") ? (
      <section className="lab-pair">
        <div className="console-strip">
          <IamScreens identity={state.identity} />
        </div>
        <Join />
        <div className="lab-panel">
        <div className="lab-panel-bar">
          <strong>This lab</strong>
          <span>{t(copy.iamCrumb, language)}</span>
        </div>
        <h2 className="sketch-label">{t(copy.pick, language)}</h2>
        <div className="choice-row">
          {(["user", "group", "role"] as Identity[]).map((identity) => (
            <button
              key={identity}
              type="button"
              className="pick-card"
              aria-pressed={state.identity === identity}
              onClick={() => patch({ identity })}
            >
              <PickIcon kind={identity} />
              <strong>{identity === "user" ? "User" : identity === "group" ? "Group" : "Role"}</strong>
              <span>
                {identity === "user"
                  ? "A person, with a password"
                  : identity === "group"
                    ? "A set of users"
                    : "Temporary, assumed by Glue"}
              </span>
            </button>
          ))}
        </div>
        {state.identity === "user" ? <p>{t(copy.userWhy, language)}</p> : null}
        {state.identity === "group" ? <p>{t(copy.groupWhy, language)}</p> : null}
        {state.identity === "role" ? (
          <div className="policy-stack">
            <p>{t(copy.roleWhy, language)}</p>
            <PolicyBlock
              title={t(copy.trust, language)}
              value={trustPolicy}
              copied={copied === "trust"}
              copyLabel={t(copy.copyJson, language)}
              copiedLabel={t(copy.copied, language)}
              onCopy={() => copyText("trust", trustPolicy)}
            />
            <PolicyBlock
              title={t(copy.data, language)}
              value={dataPolicy}
              copied={copied === "data"}
              copyLabel={t(copy.copyJson, language)}
              copiedLabel={t(copy.copied, language)}
              onCopy={() => copyText("data", dataPolicy)}
            />
            <p>{policyNote[language]}</p>
          </div>
        ) : null}
        {finishOn === "iam" ? (
          <Finish language={language} services={services} state={state} onFinish={finish} label={t(copy.check, language)} />
        ) : null}
        </div>
      </section>
      ) : null}

      {services.includes("s3") ? (
      <section className="lab-pair">
        <div className="console-strip">
          <S3Screens picture={state} />
        </div>
        <Join />
        <div className="lab-panel">
        <div className="lab-panel-bar">
          <strong>This lab</strong>
          <span>{t(copy.s3Crumb, language)}</span>
        </div>
        <div className="bucket-grid">
          <BucketCard
            name="raw-data"
            language={language}
            created={state.rawCreated}
            isPublic={state.rawPublic}
            onCreate={() => patch({ rawCreated: true })}
            onPublic={(rawPublic) => patch({ rawPublic })}
          />
          <BucketCard
            name="clean-data"
            language={language}
            created={state.cleanCreated}
            isPublic={state.cleanPublic}
            onCreate={() => patch({ cleanCreated: true })}
            onPublic={(cleanPublic) => patch({ cleanPublic })}
          />
        </div>
        {finishOn === "s3" ? (
          <Finish
            language={language}
            services={services}
            state={state}
            onFinish={finish}
            label={services.includes("iam") ? t(copy.check, language) : t(copy.checkBuckets, language)}
          />
        ) : null}
        </div>
      </section>
      ) : null}

      {services.includes("glue") ? (
      <section className="lab-pair">
        <div className="console-strip">
          <GlueScreens picture={state} />
        </div>
        <Join />
        <div className="lab-panel">
        <div className="lab-panel-bar">
          <strong>This lab</strong>
          <span>{t(copy.glueCrumb, language)}</span>
        </div>
        <label className="role-field">
          <span>{t(copy.roleLabel, language)}</span>
          <select
            value={state.identity === "role" ? "GlueRole" : ""}
            onChange={(event) => {
              if (roleLocked) return;
              patch({ identity: event.target.value === "GlueRole" ? "role" : null });
            }}
          >
            <option value="">{roleLocked ? t(copy.noRole, language) : t(copy.pickRole, language)}</option>
            {state.identity === "role" || !roleLocked ? <option value="GlueRole">GlueRole</option> : null}
          </select>
        </label>
        <h2 className="sketch-label">{t(copy.script, language)}</h2>
        <Editor name="clean-sales.py" value={glueScript} />
        {finishOn === "glue" ? (
          <Finish language={language} services={services} state={state} onFinish={finish} label={t(copy.run, language)} play />
        ) : null}
        </div>
      </section>
      ) : null}
    </div>
  );
}

export function ServiceLab({ service }: { service: ServiceId }) {
  const { prefs } = usePrefs();
  const language = prefs.language;
  return (
    <LabView
      storageKey={`redshift-lab-${service}`}
      services={[service]}
      kicker={catalog[service].name}
      title={t(titles[service], language)}
      lead={t(leads[service], language)}
    />
  );
}

function Finish({
  language,
  services,
  state,
  onFinish,
  label,
  play,
}: {
  language: Language;
  services: ServiceId[];
  state: ReturnType<typeof useLabState>;
  onFinish: () => void;
  label: string;
  play?: boolean;
}) {
  const success = services.includes("glue")
    ? t(copy.success, language)
    : services.includes("s3") && services.includes("iam")
      ? t(copy.bothDone, language)
      : services.includes("s3")
        ? t(copy.s3Done, language)
        : t(copy.iamDone, language);
  const denied = services.includes("glue") ? t(copy.denied, language) : t(copy.wrongIdentity, language);

  return (
    <>
      <button type="button" className="lab-run" onClick={onFinish}>
        {play ? <PlayIcon /> : null}
        {label}
      </button>
      {state.result === "success" ? (
        <div className="result-banner is-ok">
          <p>{success}</p>
          {services.includes("s3") && (state.rawPublic || state.cleanPublic) ? <p>{t(copy.leak, language)}</p> : null}
        </div>
      ) : null}
      {state.result === "denied" ? <p className="result-banner is-bad">{denied}</p> : null}
      {state.result === "missing-bucket" ? <p className="result-banner is-bad">{t(copy.missing, language)}</p> : null}
      {state.result === "need-choice" ? <p className="result-banner is-bad">{t(copy.needChoice, language)}</p> : null}
    </>
  );
}

function Join() {
  return (
    <div className="lab-join" aria-hidden="true">
      <svg viewBox="0 0 36 48">
        <path className="lab-dash" d="M18 4 V34" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M8 30 L18 44 L28 30" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>Same step in this lab</span>
    </div>
  );
}

function PolicyBlock({
  title,
  value,
  copied,
  copyLabel,
  copiedLabel,
  onCopy,
}: {
  title: string;
  value: string;
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  onCopy: () => void;
}) {
  return <Editor name={title} value={value} action={copied ? copiedLabel : copyLabel} onAction={onCopy} />;
}

function Editor({
  name,
  value,
  action,
  onAction,
}: {
  name: string;
  value: string;
  action?: string;
  onAction?: () => void;
}) {
  const lines = value.split("\n");
  return (
    <div className="editor">
      <div className="editor-bar">
        <span>{name}</span>
        {action && onAction ? (
          <button type="button" onClick={onAction}>
            {action}
          </button>
        ) : null}
      </div>
      <pre>
        {lines.map((line, index) => (
          <span key={`${index}-${line}`} className="editor-line">
            <span>{index + 1}</span>
            <code>{paint(line)}</code>
          </span>
        ))}
      </pre>
    </div>
  );
}

function paint(line: string) {
  const parts = line.split(/("(?:[^"\\]|\\.)*")/g);
  return parts.map((part, index) =>
    part.startsWith('"') ? <em key={index}>{part}</em> : part || " ",
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 1.2 L10.5 6 L2 10.8 Z" />
    </svg>
  );
}

function PickIcon({ kind }: { kind: Identity }) {
  if (kind === "group") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="13" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="23" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 28 C6 20, 20 20, 22 28" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16 28 C18 21, 32 21, 34 28" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === "role") {
    return (
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <rect x="8" y="6" width="20" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M13 14 H23 M13 19 H21 M13 24 H18" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 30 C9 20, 27 20, 29 30" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function BucketCard({
  name,
  language,
  created,
  isPublic,
  onCreate,
  onPublic,
}: {
  name: string;
  language: Language;
  created: boolean;
  isPublic: boolean;
  onCreate: () => void;
  onPublic: (isPublic: boolean) => void;
}) {
  return (
    <div className="bucket-form">
      <div className="bucket-head">
        <h2 className="sketch-label">{name}</h2>
        <span className={created ? (isPublic ? "status-pill is-bad" : "status-pill is-ok") : "status-pill"}>
          {!created ? "Not created" : isPublic ? "Public" : "Not public"}
        </span>
      </div>
      <label>
        Bucket name
        <input value={name} readOnly />
      </label>
      <label>
        AWS Region
        <input value="US East (N. Virginia)" readOnly />
      </label>
      <label className="bpa">
        <input
          type="checkbox"
          checked={!isPublic}
          disabled={!created}
          onChange={(event) => onPublic(!event.target.checked)}
        />
        <span>{t(copy.block, language)}</span>
      </label>
      <ul>
        <li>Block public ACLs</li>
        <li>Block public bucket policies</li>
        <li>Block public access through access points</li>
        <li>Block public and cross-account access</li>
      </ul>
      <button type="button" className={created ? "lab-run is-done" : "lab-run"} onClick={onCreate} disabled={created}>
        {created ? t(copy.created, language) : t(copy.create, language)}
      </button>
      {created && isPublic ? <p className="leak-flag">{t(copy.leak, language)}</p> : null}
    </div>
  );
}
