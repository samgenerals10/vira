import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../lib/supabase/server";

const MARKETS = ["Templates", "Components", "Digital Products", "Mentorship", "Courses", "AI Agents"];

const ListingSchema = z.object({
  slug: z.string().trim().min(3).max(80).regex(/^[a-z0-9-]+$/),
  category: z.enum(MARKETS),
  title: z.string().trim().min(3).max(140),
  summary: z.string().trim().min(10).max(500),
  price_usd: z.coerce.number().int().min(0).max(100000),
  seller_name: z.string().trim().min(2).max(120),
});

/**
 * GET /api/marketplace
 * Returns published listings across VIRA's 6 Creator Markets.
 */
export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("marketplace_listings")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ listings: data || [] });
}

/**
 * POST /api/marketplace
 * Authenticated creator publishes a listing into the 6 Creator Markets.
 */
export async function POST(request) {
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
    body = ListingSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid listing payload", details: err.errors }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("marketplace_listings")
    .insert({ owner_user_id: user.id, ...body })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ listing: data }, { status: 201 });
}
