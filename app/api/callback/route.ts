import { NextResponse } from "next/server";
import { makeReference, validateCallback } from "@/lib/rehab";
import { callback } from "@/lib/rehab.content";

/**
 * Rehab centre call-back requests (/rehab hero form).
 *
 * Validates and returns a reference number. Same pattern as /api/booking:
 * collects only what is needed to call the person back (NDPA 2023).
 * Never write request details to public logs in production.
 */
export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const str = (k: string) => String(d[k] ?? "").trim().slice(0, 200);
  const name = str("name");
  const phone = str("phone");
  const time = (callback.times as readonly string[]).includes(str("time")) ? str("time") : callback.times[0];

  const errors = validateCallback({ name, phone });
  if (Object.keys(errors).length) return NextResponse.json({ error: Object.values(errors)[0], errors }, { status: 422 });

  const request = { ref: makeReference(), name, phone, time, audience: str("audience"), receivedAt: new Date().toISOString() };

  if (process.env.NODE_ENV !== "production") console.log("[rehab callback]", request);
  // TODO: connect to backend — deliver `request` to the rehab admissions team securely (email/SMS/admin dashboard).

  return NextResponse.json({ ok: true, ref: request.ref });
}
