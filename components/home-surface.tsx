"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function HomeSurface() {
  const path = usePathname();

  useEffect(() => {
    const study = path.startsWith("/learn") || path.startsWith("/lab") || path.startsWith("/tutor");
    document.body.dataset.home = path === "/" ? "true" : "false";
    document.body.dataset.study = study ? "true" : "false";
  }, [path]);

  return null;
}
