import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { parsePrefs, PREFS_COOKIE } from "@/lib/prefs";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const stripe = getStripe();
    const jar = await cookies();
    const prefs = parsePrefs(jar.get(PREFS_COOKIE)?.value);
    const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: 100,
            product_data: {
              name: "redShift tutor",
            },
          },
        },
      ],
      success_url: `${origin}/tutor?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/tutor`,
      metadata: {
        dialect: prefs.dialect,
        language: prefs.language,
        service: prefs.service,
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
