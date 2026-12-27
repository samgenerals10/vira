import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

/**
 * GET /api/portfolio
 * Returns the public flagship portfolio profile, published projects, and dispatches.
 */
export async function GET() {
  try {
    const supabase = await createClient();
    const [profileRes, projectsRes, dispatchesRes] = await Promise.all([
      supabase.from("portfolio_profile").select("*").eq("id", "flagship").maybeSingle(),
      supabase.from("portfolio_projects").select("*").eq("published", true).order("sort_order", { ascending: true }),
      supabase.from("portfolio_dispatches").select("*").eq("published", true).order("created_at", { ascending: false }).limit(12),
    ]);

    return NextResponse.json({
      profile: profileRes.data || null,
      projects: projectsRes.data || [],
      dispatches: dispatchesRes.data || [],
    });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
