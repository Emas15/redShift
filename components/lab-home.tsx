"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/content/services";
import type { ServiceId } from "@/content/types";
import { isLabTask, labTaskGroups } from "@/lib/lab-plan";
import { emptyLab, writeLab, writeLabTask } from "./use-lab-state";

const cards: { id: ServiceId; line: string }[] = [
  { id: "iam", line: "Create a role, and see who is allowed to use it." },
  { id: "s3", line: "Create two buckets, and leave them private." },
  { id: "glue", line: "Open one job, attach GlueRole, and run the script." },
];

export const projectLabKey = "redshift-lab-project";

export function LabHome() {
  return (
    <div className="lab">
      <header className="lab-hero">
        <div className="lab-hero-mark" aria-hidden="true">
          {cards.map((card) => (
            // Official architecture icon, shown at its own colors.
            // eslint-disable-next-line @next/next/no-img-element
            <img key={card.id} src={services[card.id].icon} alt="" width={40} height={40} />
          ))}
        </div>
        <div>
          <p className="lab-kicker">Practice</p>
          <h1>Labs</h1>
          <p>Each service has its own lab. Or pick a task people usually do. The workflow uses only the services that task needs.</p>
        </div>
      </header>
      <section className="lab-block">
        <h2>One service</h2>
        <div className="lab-choices">
          {cards.map((card) => (
            <Link key={card.id} href={`/lab/${card.id}`} prefetch className={`lab-choice tone-${card.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={services[card.id].icon} alt="" width={48} height={48} />
              <strong>{services[card.id].name}</strong>
              <span>{card.line}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="lab-block">
        <h2>A task</h2>
        <TaskForm
          initial=""
          onBuild={(task) => {
            writeLabTask(task);
            writeLab(projectLabKey, emptyLab);
          }}
          goToProject
        />
      </section>
    </div>
  );
}

export function TaskForm({
  initial,
  onBuild,
  goToProject,
}: {
  initial: string;
  onBuild: (task: string) => void;
  goToProject?: boolean;
}) {
  const router = useRouter();
  const selected = isLabTask(initial) ? initial : "";
  const [draft, setDraft] = useState(selected);

  useEffect(() => {
    setDraft(isLabTask(initial) ? initial : "");
  }, [initial]);

  function submit(task: string) {
    const trimmed = task.trim();
    if (!trimmed) return;
    setDraft(trimmed);
    onBuild(trimmed);
    if (goToProject) router.push("/lab/project");
  }

  return (
    <form
      className="task-box"
      onSubmit={(event) => {
        event.preventDefault();
        submit(draft);
      }}
    >
      <label>
        What do you want to do?
        <select value={draft} onChange={(event) => setDraft(event.target.value)}>
          <option value="">Choose a task</option>
          {labTaskGroups().map((group) => (
            <optgroup key={group.name} label={group.name}>
              {group.tasks.map((task) => (
                <option key={task.id} value={task.id}>
                  {task.label}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <button type="submit" className="lab-run" disabled={!draft}>
        Build the workflow
      </button>
    </form>
  );
}
