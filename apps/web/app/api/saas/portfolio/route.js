import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../../lib/supabase/server";

const MemberPortfolioPatchSchema = z.object({
  id: z.string().uuid(),
  display_name: z.string().trim().min(2).max(120).optional(),
  headline: z.string().trim().min(4).max(160).optional(),
  bio: z.string().trim().min(10).max(800).optional(),
  theme: z.enum(["white", "black"]).optional(),
  custom_domain: z.string().trim().max(180).optional(),
  projects: z.array(z.any()).max(100).optional(),
});

/**
 * GET /api/saas/portfolio
 * Returns the authenticated user's SaaS portfolios.
 */
export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("tenant_portfolios")
    .select("*")
    .eq("owner_user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ portfolios: data || [] });
}

/**
 * PATCH /api/saas/portfolio
 * Updates an owned SaaS portfolio (RLS + explicit owner_user_id check).
 */
export async function PATCH(request) {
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
    body = MemberPortfolioPatchSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid update payload", details: err.errors }, { status: 400 });
  }

  const { id, ...fields } = body;
  const { data, error } = await supabase
    .from("tenant_portfolios")
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("owner_user_id", user.id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ portfolio: data });
}
