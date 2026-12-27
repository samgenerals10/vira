import { createClient } from "../../lib/supabase/server";
import ExploreClient from "./ExploreClient";

export const dynamic = "force-dynamic";

export default async function ExplorePage() {
  let plans = [];
  let portfolios = [];
  let config = { active_navbar: "nav-liquid-mercury-foil", active_theme: "white" };

  try {
    const supabase = await createClient();
    const [plansRes, portRes, cfgRes] = await Promise.all([
      supabase.from("saas_plans").select("*").order("price_usd_monthly", { ascending: true }),
      supabase.from("tenant_portfolios").select("id, slug, display_name, profile_family, headline, plan_key").eq("published", true).order("created_at", { ascending: false }).limit(12),
      supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle(),
    ]);
    if (plansRes.data) plans = plansRes.data;
    if (portRes.data) portfolios = portRes.data;
    if (cfgRes.data) config = cfgRes.data;
  } catch {
    // Fallback
  }

  return <ExploreClient initialPlans={plans} initialPortfolios={portfolios} initialConfig={config} />;
}
