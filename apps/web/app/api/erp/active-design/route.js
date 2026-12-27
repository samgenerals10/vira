import { NextResponse } from "next/server";
import { z } from "zod";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const ActiveDesignSchema = z.object({
  active_navbar: z.string().min(1).optional(),
  active_loader: z.string().min(1).optional(),
  active_button: z.string().min(1).optional(),
  active_theme: z.enum(["white", "black"]).optional(),
  active_effect: z.string().min(1).optional(),
  settings: z.record(z.any()).optional(),
});

/**
 * PATCH /api/erp/active-design
 * Persists the founder's chosen live design across the entire application.
 */
export async function PATCH(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  let body;
  try {
    body = ActiveDesignSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid payload", details: err.errors }, { status: 400 });
  }

  const { supabase, user } = gate;
  const { data: updated, error } = await supabase
    .from("site_active_config")
    .update({ ...body, updated_at: new Date().toISOString() })
    .eq("id", "flagship")
    .select()
    .single();

  if (error || !updated) {
    return NextResponse.json({ error: error?.message || "Failed to update active design" }, { status: 500 });
  }

  await supabase.from("audit_logs").insert({
    actor_user_id: user.id,
    action: "ActiveDesignChanged",
    resource_type: "site_active_config",
    resource_id: "flagship",
    reason: "Founder applied design from Visual Design Catalogue",
    after_state: updated,
  });

  return NextResponse.json({ config: updated });
}
