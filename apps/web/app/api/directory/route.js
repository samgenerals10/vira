import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

/**
 * GET /api/directory
 * Public verified talent directory listing published VIRA SaaS portfolios.
 */
export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("tenant_portfolios")
      .select("id, slug, display_name, profile_family, headline, plan_key, created_at")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(60);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ members: data || [] });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
