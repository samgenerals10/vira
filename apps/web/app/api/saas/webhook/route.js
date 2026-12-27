import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

/**
 * POST /api/saas/webhook
 * Idempotent Paystack webhook handler verifying x-paystack-signature (HMAC SHA-512).
 */
export async function POST(request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return NextResponse.json({ error: "PAYSTACK_SECRET_KEY not configured" }, { status: 503 });
  }

  const rawBody = await request.text();
  const sig = request.headers.get("x-paystack-signature") || "";
  const expected = crypto.createHmac("sha512", secret).update(rawBody).digest("hex");

  if (!sig || sig !== expected) {
    return NextResponse.json({ error: "Invalid Paystack signature" }, { status: 401 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Malformed JSON" }, { status: 400 });
  }

  if (event?.event === "charge.success" && event?.data?.reference) {
    const ref = event.data.reference;
    const supabase = await createClient();
    const { data: sub } = await supabase
      .from("saas_subscriptions")
      .update({ status: "active" })
      .eq("paystack_reference", ref)
      .select()
      .maybeSingle();

    if (sub) {
      await supabase
        .from("tenant_portfolios")
        .update({ plan_key: sub.plan_key, updated_at: new Date().toISOString() })
        .eq("tenant_id", sub.tenant_id);
    }
  }

  return NextResponse.json({ received: true });
}
