import { createClient } from "../supabase/server";

/**
 * Verify that the current request belongs to an authenticated Founder
 * with an active founder_grants row and verified MFA (aal2).
 * @returns {Promise<{ ok: boolean, status: number, reason?: string, user?: object, supabase?: object, aal?: string }>}
 */
export async function requireFounderErpSession() {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ok: false, status: 401, reason: "Authentication required." };
  }

  const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  const currentAal = aalData?.currentLevel || "aal1";

  const { data: grant } = await supabase
    .from("founder_grants")
    .select("user_id, email, active")
    .eq("user_id", user.id)
    .eq("active", true)
    .maybeSingle();

  if (!grant) {
    return {
      ok: false,
      status: 403,
      reason: "Forbidden: Founder grant required for Management ERP.",
      user,
      aal: currentAal,
    };
  }

  if (currentAal !== "aal2") {
    return {
      ok: false,
      status: 403,
      reason: "MFA (aal2) verification required for Management ERP.",
      user,
      aal: currentAal,
    };
  }

  return { ok: true, status: 200, user, supabase, aal: currentAal };
}
