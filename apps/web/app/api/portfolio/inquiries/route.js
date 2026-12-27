import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../../lib/supabase/server";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const InquirySchema = z.object({
  sender_name: z.string().trim().min(2).max(120),
  sender_email: z.string().trim().email().max(180),
  scope: z.string().trim().min(2).max(120).default("Advisory / Architecture"),
  message: z.string().trim().min(10).max(2000),
});

/**
 * POST /api/portfolio/inquiries
 * Public endpoint for visitors to submit Commission / Hire Me inquiries.
 */
export async function POST(request) {
  let body;
  try {
    body = InquirySchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Please check your name, email, and message.", details: err.errors }, { status: 400 });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("portfolio_inquiries")
      .insert(body)
      .select("id, created_at")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({ ok: true, inquiry: data }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

/**
 * GET /api/portfolio/inquiries
 * Founder-only endpoint to review incoming Commission / Hire Me inquiries.
 */
export async function GET() {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }
  const { data, error } = await gate.supabase
    .from("portfolio_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ inquiries: data || [] });
}
