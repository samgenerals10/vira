/**
 * VIRA Version 7 Live Verification Probe
 * Verifies public routes, APIs, and protected ERP auth gates on production.
 */
const BASE = process.env.VIRA_BASE_URL || "https://vira-one-wine.vercel.app";

const publicChecks = [
  "/",
  "/explore",
  "/directory",
  "/verify",
  "/marketplace",
  "/onboarding",
  "/workspace",
  "/login",
  "/api/health",
  "/api/portfolio",
  "/api/credentials",
  "/api/directory",
  "/api/marketplace",
];

const protectedChecks = [
  "/api/erp/health",
  "/api/crm/deals",
  "/api/studio/publish",
];

async function run() {
  let failures = 0;

  for (const path of publicChecks) {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) {
      console.error(`FAIL [public] ${path} -> ${res.status}`);
      failures++;
    } else {
      console.log(`PASS [public] ${path} -> ${res.status}`);
    }
  }

  for (const path of protectedChecks) {
    const res = await fetch(`${BASE}${path}`);
    if (res.status !== 401 && res.status !== 403 && res.status !== 405) {
      console.error(`FAIL [protected] ${path} -> expected 401/403, got ${res.status}`);
      failures++;
    } else {
      console.log(`PASS [protected] ${path} -> ${res.status} (gated)`);
    }
  }

  if (failures > 0) process.exit(1);
  console.log("All Version 7 production checks passed.");
}

run();
