import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

/**
 * GET /api/health
 * Public Version 7 readiness & database connectivity probe.
 */
export async function GET() {
  const startedAt = Date.now();
  try {
    const supabase = await createClient();
    const [plansRes, credRes, marketRes, projRes] = await Promise.all([
      supabase.from("saas_plans").select("key", { count: "exact", head: true }),
      supabase.from("verified_credentials").select("id", { count: "exact", head: true }),
      supabase.from("marketplace_listings").select("id", { count: "exact", head: true }),
      supabase.from("portfolio_projects").select("id", { count: "exact", head: true }),
    ]);

    return NextResponse.json({
      ok: true,
      service: "vira-web",
      version: "7.0.0",
      latencyMs: Date.now() - startedAt,
      slo: { rpoTarget: "5m", rtoTarget: "60m", wcag: "2.2 AA" },
      counts: {
        plans: plansRes.count ?? 0,
        verifiedCredentials: credRes.count ?? 0,
        marketplaceListings: marketRes.count ?? 0,
        portfolioProjects: projRes.count ?? 0,
      },
      checkedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
