import { notFound } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import PortfolioClient from "../../PortfolioClient";

export const dynamic = "force-dynamic";

export default async function ShareablePortfolioPage({ params }) {
  const { slug } = await params;
  const supabase = await createClient();

  const [{ data: portfolio }, { data: activeConfig }] = await Promise.all([
    supabase.from("tenant_portfolios").select("*").eq("slug", slug).eq("published", true).maybeSingle(),
    supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle(),
  ]);

  if (!portfolio) {
    notFound();
  }

  return (
    <PortfolioClient
      initialConfig={{
        ...(activeConfig || {}),
        active_theme: portfolio.theme || "white",
      }}
      initialProfile={{
        owner_name: portfolio.display_name,
        kicker: `${portfolio.profile_family.toUpperCase()} · /p/${portfolio.slug}`,
        headline: portfolio.headline,
        bio: portfolio.bio,
        verified_entries_count: Array.isArray(portfolio.projects) ? portfolio.projects.length : 1,
        issuers_count: 1,
        record_started_year: new Date(portfolio.created_at).getFullYear().toString(),
      }}
      initialProjects={Array.isArray(portfolio.projects) ? portfolio.projects : []}
      initialDispatches={Array.isArray(portfolio.dispatches) ? portfolio.dispatches : []}
    />
  );
}
