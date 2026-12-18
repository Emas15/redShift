"use client";

import { LabView } from "./lab-view";
import { projectLabKey, TaskForm } from "./lab-home";
import { planLab } from "@/lib/lab-plan";
import { emptyLab, useLabTask, writeLab, writeLabTask } from "./use-lab-state";

export function ProjectLab() {
  const task = useLabTask();
  const plan = task ? planLab(task) : null;

  function build(next: string) {
    writeLabTask(next);
    writeLab(projectLabKey, emptyLab);
  }

  return (
    <div className="lab">
      <TaskForm initial={task} onBuild={build} />
      {task && !plan ? (
        <p className="result-banner is-bad">Choose a task from the list.</p>
      ) : null}
      {plan ? (
        <LabView
          storageKey={projectLabKey}
          services={plan.services}
          kicker={plan.label}
          title="Workflow"
          lead={plan.reason}
        />
      ) : null}
    </div>
  );
}
