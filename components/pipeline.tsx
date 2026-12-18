"use client";

import { useSyncExternalStore } from "react";
import {
  lessons,
  type Glyph,
  type LessonStep,
  type PicCluster,
  type PicNode,
} from "@/content/lessons";
import { services } from "@/content/services";
import type { Dialect, ServiceId } from "@/content/types";

const motionQuery = "(prefers-reduced-motion: reduce)";

const official: Partial<Record<Glyph, string>> = {
  s3: services.s3.icon,
  iam: services.iam.icon,
  glue: services.glue.icon,
};

function subscribeMotion(onStoreChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
}

export function ServiceDiagram({
  serviceId,
  dialect,
}: {
  serviceId: ServiceId;
  dialect: Dialect;
}) {
  const picture = lessons[serviceId][dialect].picture;
  const reduce = useReducedMotion();
  const clusters = numberClusters(picture.clusters);

  return (
    <figure className="arch-board" aria-label={`${services[serviceId].name} diagram`}>
      <figcaption className="body-copy arch-intro">{picture.intro}</figcaption>
      <div className="arch">
        {clusters.map((cluster, index) => (
          <div className="arch-piece" key={cluster.name}>
            {index > 0 ? (
              <FlowArrow label={picture.links[index - 1]} reduce={reduce} lane />
            ) : null}
            <Cluster cluster={cluster} reduce={reduce} />
          </div>
        ))}
      </div>
    </figure>
  );
}

function numberClusters(clusters: PicCluster[]) {
  let n = 1;
  const next = () => String(n++);
  return clusters.map((cluster) => ({
    ...cluster,
    above: cluster.above ? { ...cluster.above, n: next() } : undefined,
    numbered: cluster.nodes.map((node) => ({ node, n: next() })),
  }));
}

export function ServiceSteps({
  serviceId,
  dialect,
}: {
  serviceId: ServiceId;
  dialect: Dialect;
}) {
  const steps = lessons[serviceId][dialect].steps;
  return (
    <ol className="walkthrough">
      {steps.map((step, index) => (
        <li className="walk-step" key={step.title}>
          <span className="walk-index sketch-label">{String(index + 1).padStart(2, "0")}</span>
          <Mark glyph={step.glyph} />
          <div>
            <h3 className="sketch-label">{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Cluster({
  cluster,
  reduce,
}: {
  cluster: ReturnType<typeof numberClusters>[number];
  reduce: boolean;
}) {
  return (
    <div className="arch-cluster">
      <span className="arch-cluster-name sketch-label">{cluster.name}</span>
      {cluster.above ? (
        <div className="arch-above">
          <Node node={cluster.above.node} n={cluster.above.n} />
          <FlowArrow label={cluster.above.via} reduce={reduce} down />
        </div>
      ) : null}
      <div className={`arch-cluster-row${cluster.flow === "stack" ? " is-stack" : ""}`}>
        {cluster.numbered.map(({ node, n }, index) => (
          <div className="arch-cell" key={`${node.title}-${index}`}>
            {index > 0 && cluster.join ? (
              <FlowArrow
                label={cluster.join}
                reduce={reduce}
                down={cluster.flow === "stack"}
              />
            ) : null}
            <Node node={node} n={n} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Node({ node, n }: { node: PicNode; n: string }) {
  return (
    <div className="arch-node">
      <span className="arch-icon-wrap">
        <span className="arch-badge sketch-label">{n}</span>
        <Mark glyph={node.glyph} />
      </span>
      <span className="arch-name sketch-label">{node.title}</span>
      <span className="arch-note">{node.caption}</span>
    </div>
  );
}

export function Mark({ glyph }: { glyph: Glyph | LessonStep["glyph"] }) {
  const src = official[glyph];
  if (src) {
    return (
      // Official architecture icon, shown at its own colors.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" width={64} height={64} />
    );
  }
  return <Sketch glyph={glyph} />;
}

function Sketch({ glyph }: { glyph: Glyph }) {
  if (glyph === "user") return <UserSketch />;
  if (glyph === "group") return <GroupSketch />;
  if (glyph === "policy") return <PolicySketch />;
  if (glyph === "decision") return <DecisionSketch />;
  if (glyph === "lock") return <LockSketch />;
  return <FileSketch />;
}

function FileSketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M14 8 H38 L52 22 V56 H14 Z" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M38 8 V22 H52" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M22 32 H44 M22 40 H44 M22 48 H34" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function UserSketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="22" r="10" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M14 54 C16 40, 48 40, 50 54" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function GroupSketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="24" cy="22" r="8" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="40" cy="22" r="8" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M8 54 C10 42, 34 42, 36 54" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M28 54 C30 42, 54 42, 56 54" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function PolicySketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M16 8 H48 V56 H16 Z" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M24 22 H40 M24 32 H40 M24 42 H33" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function DecisionSketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="20" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M22 33 L29 40 L44 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LockSketch() {
  return (
    <svg className="arch-file" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="16" y="28" width="32" height="24" rx="3" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M22 28 V20 a10 10 0 0 1 20 0 V28" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="32" cy="40" r="2.4" fill="currentColor" />
    </svg>
  );
}

function FlowArrow({
  label,
  reduce,
  down = false,
  lane = false,
}: {
  label: string;
  reduce: boolean;
  down?: boolean;
  lane?: boolean;
}) {
  const path = down ? "M18 2 C 8 18, 28 40, 18 56" : "M4 16 C 28 6, 52 26, 78 16";
  const viewBox = down ? "0 0 36 68" : "0 0 92 32";
  const head = down ? "M11 54 L18 66 L25 54" : "M70 9 L86 16 L70 23";

  return (
    <div className={`arch-arrow${down ? " arch-arrow-down" : ""}${lane ? " arch-arrow-lane" : ""}`}>
      <span className="arch-arrow-label sketch-label">{label}</span>
      <svg className={down ? "arch-svg-down" : "arch-svg"} viewBox={viewBox} aria-hidden="true">
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d={head} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <TravelDots path={path} reduce={reduce} still={down ? { x: 18, y: 30 } : { x: 40, y: 16 }} />
      </svg>
    </div>
  );
}

function TravelDots({
  path,
  reduce,
  still,
}: {
  path: string;
  reduce: boolean;
  still: { x: number; y: number };
}) {
  if (reduce) return <circle cx={still.x} cy={still.y} r="3.2" fill="currentColor" />;
  return (
    <>
      {[0, 1, 2].map((index) => (
        <circle key={index} r="3.2" fill="currentColor">
          <animateMotion dur="2.6s" begin={`${-index * 0.86}s`} repeatCount="indefinite" path={path} />
        </circle>
      ))}
    </>
  );
}
