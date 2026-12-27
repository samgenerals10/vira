import { NextResponse } from "next/server";
import { z } from "zod";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const UpdateCatalogueSchema = z.object({
  component_key: z.string().min(1),
  status: z.enum(["Hidden", "InternalTesting", "Beta", "Active", "Paused", "Retired"]),
});

/**
 * PATCH /api/erp/catalogue
 * Activate or pause a registered design component in the ERP Design Catalogue.
 */
export async function PATCH(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  let body;
  try {
    body = UpdateCatalogueSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid payload", details: err.errors }, { status: 400 });
  }

  const { supabase, user } = gate;
  const { data: updated, error } = await supabase
    .from("component_catalogue")
    .update({ status: body.status })
    .eq("component_key", body.component_key)
    .select()
    .single();

  if (error || !updated) {
    return NextResponse.json({ error: error?.message || "Component not found" }, { status: 404 });
  }

  await supabase.from("audit_logs").insert({
    actor_user_id: user.id,
    action: "CatalogueComponentUpdated",
    resource_type: "component_catalogue",
    resource_id: body.component_key,
    reason: `Set status to ${body.status}`,
    after_state: { status: body.status },
  });

  return NextResponse.json({ component: updated });
}
