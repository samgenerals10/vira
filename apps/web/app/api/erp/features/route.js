import { NextResponse } from "next/server";
import { z } from "zod";
import { FeatureLifecycleStateSchema } from "@vira/schemas";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const UpdateFeatureSchema = z.object({
  key: z.string().min(1),
  lifecycle_state: FeatureLifecycleStateSchema,
  reason: z.string().min(3).max(300),
});

/**
 * PATCH /api/erp/features
 * Transition a module lifecycle state and record an immutable audit log entry.
 */
export async function PATCH(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  let body;
  try {
    body = UpdateFeatureSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid payload", details: err.errors }, { status: 400 });
  }

  const { supabase, user } = gate;
  const { data: existing, error: fetchErr } = await supabase
    .from("features")
    .select("*")
    .eq("key", body.key)
    .maybeSingle();

  if (fetchErr || !existing) {
    return NextResponse.json({ error: "Feature not found" }, { status: 404 });
  }

  const { data: updated, error: updErr } = await supabase
    .from("features")
    .update({
      lifecycle_state: body.lifecycle_state,
      version: existing.version + 1,
      updated_at: new Date().toISOString(),
    })
    .eq("id", existing.id)
    .eq("version", existing.version)
    .select()
    .single();

  if (updErr) {
    return NextResponse.json({ error: "Version conflict or update failed", details: updErr.message }, { status: 409 });
  }

  await supabase.from("audit_logs").insert({
    actor_user_id: user.id,
    action: "FeatureStateChanged",
    resource_type: "feature",
    resource_id: existing.key,
    reason: body.reason,
    before_state: { lifecycle_state: existing.lifecycle_state, version: existing.version },
    after_state: { lifecycle_state: updated.lifecycle_state, version: updated.version },
  });

  return NextResponse.json({ feature: updated });
}
