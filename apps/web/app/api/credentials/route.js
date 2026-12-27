import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../lib/supabase/server";
import { requireFounderErpSession } from "../../../lib/auth/erp-guard";

const CredentialSubmitSchema = z.object({
  portfolio_slug: z.string().trim().min(2).max(80).default("flagship"),
  subject_name: z.string().trim().min(2).max(120),
  title: z.string().trim().min(3).max(160),
  issuer_name: z.string().trim().min(2).max(140),
  issuer_domain: z.string().trim().max(140).optional().default(""),
  issued_year: z.string().trim().min(4).max(10),
  evidence_url: z.string().trim().max(400).optional().default(""),
});

const CredentialVerifySchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["verified", "revoked", "pending"]),
});

/**
 * GET /api/credentials?hash=...&slug=...
 * Public cryptographic verification lookup for VIRA credentials.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const hash = searchParams.get("hash");
  const slug = searchParams.get("slug");
  const supabase = await createClient();

  let query = supabase.from("verified_credentials").select("*").order("created_at", { ascending: false });
  if (hash) query = query.eq("credential_hash", hash);
  if (slug) query = query.eq("portfolio_slug", slug);

  const { data, error } = await query.limit(25);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ credentials: data || [] });
}

/**
 * POST /api/credentials
 * Authenticated member submits a credential claim for issuer/authority verification.
 */
export async function POST(request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return NextResponse.json({ error: "Please sign in to submit a credential claim." }, { status: 401 });
  }

  let body;
  try {
    body = CredentialSubmitSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid credential payload", details: err.errors }, { status: 400 });
  }

  const digest = crypto
    .createHash("sha256")
    .update(`${user.id}:${body.portfolio_slug}:${body.title}:${body.issuer_name}:${Date.now()}`)
    .digest("hex")
    .slice(0, 16);

  const { data, error } = await supabase
    .from("verified_credentials")
    .insert({
      owner_user_id: user.id,
      ...body,
      credential_hash: `vira_sha256_${digest}`,
      status: "pending",
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ credential: data }, { status: 201 });
}

/**
 * PATCH /api/credentials
 * Founder-only verification/revocation action with audit logging.
 */
export async function PATCH(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  let body;
  try {
    body = CredentialVerifySchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid status payload", details: err.errors }, { status: 400 });
  }

  const { data, error } = await gate.supabase
    .from("verified_credentials")
    .update({
      status: body.status,
      verified_at: body.status === "verified" ? new Date().toISOString() : null,
    })
    .eq("id", body.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await gate.supabase.from("audit_logs").insert({
    actor_user_id: gate.user.id,
    action: "CredentialStatusChanged",
    resource_type: "verified_credentials",
    resource_id: data.id,
    after_state: data,
  });

  return NextResponse.json({ credential: data });
}
