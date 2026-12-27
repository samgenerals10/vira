import { createClient } from "../../lib/supabase/server";
import StudioClient from "./StudioClient";

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  let config = {
    active_navbar: "nav-liquid-mercury-foil",
    active_loader: "loader-vira-corner-5s",
    active_button: "btn-magnetic-primary",
    active_theme: "white",
  };

  try {
    const supabase = await createClient();
    const { data } = await supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle();
    if (data) config = data;
  } catch {
    // Fallback
  }

  return <StudioClient initialConfig={config} />;
}
