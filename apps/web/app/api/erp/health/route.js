import { NextResponse } from "next/server";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

/**
 * GET /api/erp/health
 * Live Deployment Test Bench diagnostics for the Founder ERP.
 */
export async function GET() {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  const { supabase, user, aal } = gate;
  const [{ count: featureCount }, { count: tenantCount }, { count: catalogueCount }] = await Promise.all([
    supabase.from("features").select("*", { count: "exact", head: true }),
    supabase.from("tenants").select("*", { count: "exact", head: true }),
    supabase.from("component_catalogue").select("*", { count: "exact", head: true }),
  ]);

  return NextResponse.json({
    ok: true,
    checkedAt: new Date().toISOString(),
    environment: process.env.VERCEL_ENV || "development",
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    founder: { id: user.id, email: user.email, aal },
    counts: {
      features: featureCount ?? 0,
      tenants: tenantCount ?? 0,
      catalogueComponents: catalogueCount ?? 0,
    },
  });
}
