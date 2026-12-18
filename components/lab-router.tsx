"use client";

import { notFound, usePathname } from "next/navigation";
import { isServiceId } from "@/content/services";
import { LabHome } from "./lab-home";
import { ServiceLab } from "./lab-view";
import { ProjectLab } from "./project-lab";

export function LabRouter() {
  const path = usePathname();
  const part = path.split("/").filter(Boolean)[1];

  if (!part) return <LabHome />;
  if (part === "project") return <ProjectLab />;
  if (isServiceId(part)) return <ServiceLab service={part} />;
  notFound();
}
