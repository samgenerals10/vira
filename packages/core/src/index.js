/**
 * @vira/core — Exact Enigma Reference Palette:
 * Pure White (#FFFFFF), Warm Light Gray (#F7F7F7), Soft Buttercream (#FAF9D7),
 * Obsidian Black (#111111), Neutral Gray (#666666).
 * Champagne Gold (#C5A46D) is reserved exclusively for the VIRA Logo & its description.
 */
export const VIRA_BRAND_TOKENS = {
  obsidian: "#111111",
  champagneGold: "#C5A46D",
  ivory: "#FFFFFF",
  buttercream: "#FAF9D7",
  mistGray: "#F7F7F7",
  silver: "#666666",
  charcoal: "#161616",
};

const WHITE_THEME = {
  mode: "white",
  bg: "#FFFFFF",
  surface: "#F7F7F7",
  surfaceAlt: "#FAF9D7",
  text: "#111111",
  muted: "#666666",
  gold: "#111111",
  goldFoil: "#111111",
  goldShadow: "#000000",
  goldText: "#FFFFFF",
  logoGold: "#C5A46D",
  pink: "#10B981",
  border: "#E6E6E6",
};

const BLACK_THEME = {
  mode: "black",
  bg: "#0B0B0B",
  surface: "#151515",
  surfaceAlt: "#222118",
  text: "#FAFAFA",
  muted: "#9E9E9E",
  gold: "#FAFAFA",
  goldFoil: "#FAFAFA",
  goldShadow: "#000000",
  goldText: "#0B0B0B",
  logoGold: "#C5A46D",
  pink: "#34D399",
  border: "#2A2A2A",
};

export const VIRA_THEMES = {
  white: WHITE_THEME,
  black: BLACK_THEME,
  day: WHITE_THEME,
  night: BLACK_THEME,
};
