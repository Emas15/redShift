import { Suspense } from "react";
import { cookies } from "next/headers";
import { TutorPanel } from "@/components/tutor-chat";
import { isUnlocked, UNLOCK_COOKIE } from "@/lib/unlock";

export default function TutorPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<p className="body-copy">Loading the tutor.</p>}>
      <TutorRoute searchParams={searchParams} />
    </Suspense>
  );
}

async function TutorRoute({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionParam = params.session_id;
  const sessionId = Array.isArray(sessionParam) ? sessionParam[0] : (sessionParam ?? null);
  const jar = await cookies();
  const unlocked = isUnlocked(jar.get(UNLOCK_COOKIE)?.value);

  return <TutorPanel initialUnlocked={unlocked} sessionId={sessionId} />;
}
