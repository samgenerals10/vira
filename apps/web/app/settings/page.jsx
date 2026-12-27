import { createClient } from "../../lib/supabase/server";
import SettingsClient from "./SettingsClient";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  let user = null;
  let aal = "aal1";
  let hasFounderGrant = false;
  let config = { active_navbar: "nav-liquid-mercury-foil", active_theme: "white" };

  try {
    const supabase = await createClient();
    const { data: userData } = await supabase.auth.getUser();
    user = userData?.user || null;

    if (user) {
      const [{ data: aalData }, { data: grant }] = await Promise.all([
        supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        supabase.from("founder_grants").select("active").eq("user_id", user.id).eq("active", true).maybeSingle(),
      ]);
      aal = aalData?.currentLevel || "aal1";
      hasFounderGrant = Boolean(grant);
    }

    const { data: cfg } = await supabase.from("site_active_config").select("*").eq("id", "flagship").maybeSingle();
    if (cfg) config = cfg;
  } catch {
    // Fallback
  }

  return <SettingsClient user={user} aal={aal} hasFounderGrant={hasFounderGrant} initialConfig={config} />;
}
