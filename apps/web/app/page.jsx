import { createClient } from "../lib/supabase/server";
import PortfolioClient from "./PortfolioClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let config = {
    active_navbar: "nav-liquid-mercury-foil",
    active_loader: "loader-vira-corner-5s",
    active_button: "btn-magnetic-primary",
    active_theme: "white",
    active_effect: "effect-none",
  };
  let profile = null;
  let projects = [];
  let dispatches = [];
  let experiences = [];
  let credentials = [];

  try {
    const supabase = await createClient();
    const [cfgRes, profRes, projRes, dispRes, expRes, credRes] = await Promise.all([
      supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle(),
      supabase.from("portfolio_profile").select("*").eq("id", "flagship").maybeSingle(),
      supabase.from("portfolio_projects").select("*").eq("published", true).order("sort_order", { ascending: true }),
      supabase.from("portfolio_dispatches").select("*").eq("published", true).order("created_at", { ascending: false }).limit(10),
      supabase.from("portfolio_experiences").select("*").eq("published", true).order("sort_order", { ascending: true }),
      supabase.from("portfolio_credentials").select("*").eq("published", true).order("sort_order", { ascending: true }),
    ]);

    if (cfgRes.data) config = cfgRes.data;
    if (profRes.data) profile = profRes.data;
    if (projRes.data) projects = projRes.data;
    if (dispRes.data) dispatches = dispRes.data;
    if (expRes.data) experiences = expRes.data;
    if (credRes.data) credentials = credRes.data;
  } catch {
    // Fallback to default seed data if env vars absent during build
  }

  return (
    <PortfolioClient
      initialConfig={config}
      initialProfile={profile}
      initialProjects={projects}
      initialDispatches={dispatches}
      initialExperiences={experiences}
      initialCredentials={credentials}
    />
  );
}
