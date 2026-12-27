import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "../../../../lib/supabase/server";

const PROFILE_FAMILIES = [
  "Engineering & Tech",
  "Design & Creative",
  "Executive & Consulting",
  "Academic & Research",
  "Educator & Mentor",
  "Founder & Venture",
];

const OnboardingSchema = z.object({
  slug: z.string().trim().min(3).max(48).regex(/^[a-z0-9-]+$/),
  display_name: z.string().trim().min(2).max(120),
  profile_family: z.enum(PROFILE_FAMILIES),
  headline: z.string().trim().min(4).max(160),
  bio: z.string().trim().min(10).max(800),
  theme: z.enum(["white", "black"]).default("white"),
  custom_domain: z.string().trim().max(180).optional().default(""),
});

/**
 * POST /api/saas/onboarding
 * Provisions a new multi-tenant workspace + shareable /p/<slug> portfolio for the signed-in user.
 */
export async function POST(request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return NextResponse.json({ error: "Please sign in first to claim your VIRA portfolio URL." }, { status: 401 });
  }

  let body;
  try {
    body = OnboardingSchema.parse(await request.json());
  } catch (err) {
    return NextResponse.json({ error: "Invalid onboarding details", details: err.errors }, { status: 400 });
  }

  // Create tenant
  const { data: tenant, error: tenantErr } = await supabase
    .from("tenants")
    .insert({
      slug: body.slug,
      kind: "personal",
      name: body.display_name,
    })
    .select()
    .single();

  if (tenantErr) {
    const isConflict = tenantErr.code === "23505";
    return NextResponse.json(
      { error: isConflict ? `The URL slug "${body.slug}" is already taken.` : tenantErr.message },
      { status: isConflict ? 409 : 500 },
    );
  }

  // Create owner membership
  const { error: memErr } = await supabase.from("memberships").insert({
    tenant_id: tenant.id,
    user_id: user.id,
    role: "owner",
  });

  if (memErr) {
    return NextResponse.json({ error: memErr.message }, { status: 500 });
  }

  // Create shareable portfolio with starter project
  const starterProjects = [
    {
      id: "starter-1",
      category: body.profile_family.toUpperCase(),
      year: "2026",
      title: `${body.display_name} — Flagship Case Study`,
      summary: body.bio,
      metric: "Verified VIRA Identity",
    },
  ];

  const { data: portfolio, error: portErr } = await supabase
    .from("tenant_portfolios")
    .insert({
      tenant_id: tenant.id,
      owner_user_id: user.id,
      slug: body.slug,
      display_name: body.display_name,
      profile_family: body.profile_family,
      headline: body.headline,
      bio: body.bio,
      theme: body.theme,
      custom_domain: body.custom_domain,
      projects: starterProjects,
      dispatches: [
        {
          id: "welcome-1",
          tag: "VERIFIED",
          title: `${body.display_name} joined VIRA`,
          excerpt: `Launched ${body.profile_family} portfolio at /p/${body.slug}.`,
          publishedAt: "Today",
        },
      ],
    })
    .select()
    .single();

  if (portErr) {
    return NextResponse.json({ error: portErr.message }, { status: 500 });
  }

  return NextResponse.json({ portfolio, shareUrl: `/p/${portfolio.slug}` }, { status: 201 });
}
