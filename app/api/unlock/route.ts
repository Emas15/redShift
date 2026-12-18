import { NextResponse } from "next/server";
import { hasPaidSession, rememberPaidSession, withUnlockCookie } from "@/lib/unlock";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { sessionId?: string } | null;
  const sessionId = body?.sessionId;
  if (!sessionId) {
    return NextResponse.json({ unlocked: false, error: "Missing session." }, { status: 400 });
  }

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === "paid" || hasPaidSession(sessionId);
    if (!paid) {
      return NextResponse.json({ unlocked: false }, { status: 402 });
    }
    rememberPaidSession(sessionId);
    const response = NextResponse.json({ unlocked: true });
    return withUnlockCookie(response, sessionId);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not confirm payment.";
    return NextResponse.json({ unlocked: false, error: message }, { status: 500 });
  }
}
