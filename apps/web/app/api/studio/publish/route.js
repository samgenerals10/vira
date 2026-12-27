import { NextResponse } from "next/server";
import { z } from "zod";
import { requireFounderErpSession } from "../../../../lib/auth/erp-guard";

const ProfileUpdateSchema = z.object({
  kind: z.literal("profile"),
  owner_name: z.string().trim().min(2).max(120),
  kicker: z.string().trim().min(2).max(160),
  headline: z.string().trim().min(2).max(160),
  bio: z.string().trim().min(10).max(1000),
  verified_entries_count: z.coerce.number().int().min(0).max(99999),
  issuers_count: z.coerce.number().int().min(0).max(99999),
  record_started_year: z.string().trim().min(4).max(10),
  resume_url: z.string().trim().max(500).optional().default(""),
});

const ProjectCreateSchema = z.object({
  kind: z.literal("project"),
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  category: z.string().trim().min(2).max(80),
  year: z.string().trim().min(4).max(10),
  title: z.string().trim().min(2).max(140),
  summary: z.string().trim().min(5).max(500),
  metric: z.string().trim().min(2).max(120),
  image_url: z.string().trim().max(500).optional().default(""),
  live_url: z.string().trim().max(500).optional().default(""),
});

const DispatchCreateSchema = z.object({
  kind: z.literal("dispatch"),
  tag: z.string().trim().min(2).max(40),
  title: z.string().trim().min(2).max(140),
  excerpt: z.string().trim().min(5).max(500),
  published_label: z.string().trim().min(2).max(40).default("Today"),
});

const PublishSchema = z.discriminatedUnion("kind", [
  ProfileUpdateSchema,
  ProjectCreateSchema,
  DispatchCreateSchema,
]);

/**
 * POST /api/studio/publish
 * Founder-only endpoint to publish portfolio profile updates, new projects, or dispatches.
 */
export async function POST(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  let body;
  try {
    body = PublishSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid publish payload", details: err.errors }, { status: 400 });
  }

  const { supabase, user } = gate;

  if (body.kind === "profile") {
    const { kind: _, ...fields } = body;
    const { data, error } = await supabase
      .from("portfolio_profile")
      .upsert({ id: "flagship", ...fields, updated_at: new Date().toISOString() })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await supabase.from("audit_logs").insert({
      actor_user_id: user.id,
      action: "PortfolioProfileUpdated",
      resource_type: "portfolio_profile",
      resource_id: "flagship",
      after_state: data,
    });
    return NextResponse.json({ profile: data });
  }

  if (body.kind === "project") {
    const { kind: _, ...fields } = body;
    const { data, error } = await supabase
      .from("portfolio_projects")
      .upsert({ ...fields, updated_at: new Date().toISOString() }, { onConflict: "slug" })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await supabase.from("audit_logs").insert({
      actor_user_id: user.id,
      action: "PortfolioProjectPublished",
      resource_type: "portfolio_projects",
      resource_id: data.id,
      after_state: data,
    });
    return NextResponse.json({ project: data }, { status: 201 });
  }

  const { kind: _, ...fields } = body;
  const { data, error } = await supabase
    .from("portfolio_dispatches")
    .insert(fields)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await supabase.from("audit_logs").insert({
    actor_user_id: user.id,
    action: "PortfolioDispatchPublished",
    resource_type: "portfolio_dispatches",
    resource_id: data.id,
    after_state: data,
  });
  return NextResponse.json({ dispatch: data }, { status: 201 });
}

/**
 * DELETE /api/studio/publish?kind=project|dispatch&id=<uuid>
 */
export async function DELETE(request) {
  const gate = await requireFounderErpSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.reason }, { status: gate.status });
  }

  const { searchParams } = new URL(request.url);
  const kind = searchParams.get("kind");
  const id = searchParams.get("id");
  if (!id || (kind !== "project" && kind !== "dispatch")) {
    return NextResponse.json({ error: "Missing valid kind and id" }, { status: 400 });
  }

  const table = kind === "project" ? "portfolio_projects" : "portfolio_dispatches";
  const { error } = await gate.supabase.from(table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, id });
}
