import { Suspense } from "react";
import { LabRouter } from "@/components/lab-router";

export function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["iam"] },
    { slug: ["s3"] },
    { slug: ["glue"] },
    { slug: ["project"] },
  ];
}

export default function LabPage() {
  return (
    <Suspense fallback={null}>
      <LabRouter />
    </Suspense>
  );
}
