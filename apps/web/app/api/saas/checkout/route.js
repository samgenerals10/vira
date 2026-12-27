import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../../lib/supabase/server";

const CheckoutSchema = z.object({
  plan_key: z.enum(["pro", "studio"]),
  tenant_id: z.string().uuid(),
});

/**
 * POST /api/saas/checkout
 * Initializes a Paystack checkout session for Pro ($19/mo) or Studio ($49/mo).
 */
export async function POST(request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  let body;
  try {
    body = CheckoutSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid checkout request", details: err.errors }, { status: 400 });
  }

  const { data: plan } = await supabase.from("saas_plans").select("*").eq("key", body.plan_key).maybeSingle();
  if (!plan) {
    return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  }

  const reference = `vira_${body.plan_key}_${crypto.randomBytes(6).toString("hex")}`;
  const amountMinor = plan.price_usd_monthly * 100;

  await supabase.from("saas_subscriptions").insert({
    tenant_id: body.tenant_id,
    user_id: user.id,
    plan_key: body.plan_key,
    paystack_reference: reference,
    amount_minor: amountMinor,
    currency: "USD",
    status: "pending",
  });

  const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
  if (!paystackSecret) {
    return NextResponse.json({
      configured: false,
      reference,
      message: "Paystack checkout reference recorded. Add PAYSTACK_SECRET_KEY in Vercel to enable live Paystack redirect.",
    });
  }

  const psRes = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${paystackSecret}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: user.email,
      amount: amountMinor,
      reference,
      metadata: {
        tenant_id: body.tenant_id,
        plan_key: body.plan_key,
        user_id: user.id,
      },
    }),
  });

  const psData = await psRes.json();
  if (!psRes.ok || !psData.status) {
    return NextResponse.json({ error: psData.message || "Paystack initialization failed." }, { status: 502 });
  }

  return NextResponse.json({
    configured: true,
    reference,
    authorization_url: psData.data?.authorization_url,
  });
}
