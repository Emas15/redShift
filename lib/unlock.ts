import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export const UNLOCK_COOKIE = "redshift_tutor";

const TWELVE_HOURS = 1000 * 60 * 60 * 12;

const paidSessions = new Set<string>();

function secret() {
  const value = process.env.UNLOCK_SECRET;
  if (!value) {
    throw new Error("UNLOCK_SECRET is not set");
  }
  return value;
}

export function rememberPaidSession(sessionId: string) {
  paidSessions.add(sessionId);
}

export function hasPaidSession(sessionId: string) {
  return paidSessions.has(sessionId);
}

export function signUnlock(sessionId: string) {
  const exp = Date.now() + TWELVE_HOURS;
  const payload = `${sessionId}.${exp}`;
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function isUnlocked(value: string | undefined) {
  if (!value || !process.env.UNLOCK_SECRET) return false;
  const parts = value.split(".");
  if (parts.length < 3) return false;
  const sig = parts.pop();
  const exp = Number(parts.pop());
  const sessionId = parts.join(".");
  if (!sig || !sessionId || !Number.isFinite(exp) || exp < Date.now()) {
    return false;
  }
  const payload = `${sessionId}.${exp}`;
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
  const left = Buffer.from(sig);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export function withUnlockCookie(response: NextResponse, sessionId: string) {
  response.cookies.set(UNLOCK_COOKIE, signUnlock(sessionId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
