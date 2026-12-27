import { NextResponse } from "next/server";
import { z } from "zod";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const DEAL_STAGES = ["lead", "proposal", "contracted", "in_progress", "invoiced", "paid"];

const DealCreateSchema = z.object({
  inquiry_id: z.string().uuid().optional(),
  client_name: z.string().trim().min(2).max(120),
  client_email: z.string().trim().email().max(180),
  scope: z.string().trim().min(2).max(120),
  value_usd: z.coerce.number().int().min(0).max(10000000).default(0),
  notes: z.string().trim().max(1000).optional().default(""),
});

const DealPatchSchema = z.object({
  id: z.string().uuid(),
  stage: z.enum(DEAL_STAGES),
  value_usd: z.coerce.number().int().min(0).max(10000000).optional(),
});

/**
 * GET /api/crm/deals
 * Founder-only CRM deal pipeline.
 */
export async function GET() {
  const gate = await requireFounderErpSession();
  if (!gate.ok) return NextResponse.json({ error: gate.reason }, { status: gate.status });

  const { data, error } = await gate.supabase
    .from("crm_deals")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ deals: data || [] });
}

/**
 * POST /api/crm/deals
 * Creates a CRM deal (e.g. promoted from a Commission / Hire Me inquiry).
 */
export async function POST(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) return NextResponse.json({ error: gate.reason }, { status: gate.status });

  let body;
  try {
    body = DealCreateSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid deal payload", details: err.errors }, { status: 400 });
  }

  const { data, error } = await gate.supabase.from("crm_deals").insert(body).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await gate.supabase.from("audit_logs").insert({
    actor_user_id: gate.user.id,
    action: "CrmDealCreated",
    resource_type: "crm_deals",
    resource_id: data.id,
    after_state: data,
  });

  return NextResponse.json({ deal: data }, { status: 201 });
}

/**
 * PATCH /api/crm/deals
 * Advances a CRM deal stage (lead -> proposal -> contracted -> in_progress -> invoiced -> paid).
 */
export async function PATCH(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) return NextResponse.json({ error: gate.reason }, { status: gate.status });

  let body;
  try {
    body = DealPatchSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid deal update", details: err.errors }, { status: 400 });
  }

  const updateFields = { stage: body.stage, updated_at: new Date().toISOString() };
  if (typeof body.value_usd === "number") updateFields.value_usd = body.value_usd;

  const { data, error } = await gate.supabase
    .from("crm_deals")
    .update(updateFields)
    .eq("id", body.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ deal: data });
}
