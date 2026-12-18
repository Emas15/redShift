import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LessonView } from "@/components/lesson-view";
import { isServiceId } from "@/content/services";

export default function LearnPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  return (
    <Suspense fallback={<p className="body-copy">Loading the lesson.</p>}>
      <LessonRoute params={params} />
    </Suspense>
  );
}

async function LessonRoute({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  if (!isServiceId(service)) notFound();
  return <LessonView serviceId={service} />;
}
