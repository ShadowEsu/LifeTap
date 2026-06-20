import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/utils";
import type { WaitlistPayload } from "@/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistPayload;
    const email = body.email?.trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    // TODO: connect Resend, Supabase, or webhook
    // const webhook = process.env.WAITLIST_WEBHOOK_URL;
    // if (webhook) await fetch(webhook, { method: "POST", body: JSON.stringify({ email }) });

    console.info("[waitlist]", email);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
