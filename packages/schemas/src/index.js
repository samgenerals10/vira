import { z } from "zod";

/**
 * Zod schema for ERP-registered atomic UI component manifests.
 */
export const ComponentManifestSchema = z.object({
  id: z.string().min(1),
  family: z.enum(["navbar", "loader", "button", "section", "effect"]),
  variantKey: z.string().min(1),
  semver: z.string().regex(/^\d+\.\d+\.\d+$/),
  bundleBudgetKb: z.number().positive(),
  gpuTier: z.enum(["none", "css", "canvas", "webgl"]),
  reducedMotionFallback: z.string().min(1),
  wcagChecklistPassed: z.boolean(),
});

/**
 * Zod schema for ERP feature lifecycle states (Section 12).
 */
export const FeatureLifecycleStateSchema = z.enum([
  "Hidden",
  "InterestTesting",
  "InternalTesting",
  "Beta",
  "Active",
  "Paused",
  "Retired",
]);
