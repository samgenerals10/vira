/**
 * @vira/core — Shared White/Black themes with Turquoise Blue, Gray, Black, White & Hot Pink accents.
 * Champagne Gold (#C5A46D) is reserved exclusively for the VIRA Logo & its description.
 */
export const VIRA_BRAND_TOKENS = {
  obsidian: "#0A0A0A",
  champagneGold: "#C5A46D",
  ivory: "#FFFFFF",
  turquoise: "#06B6D4",
  turquoiseDark: "#0891B2",
  hotPink: "#EC4899",
  silver: "#71717A",
  charcoal: "#141414",
};

const WHITE_THEME = {
  mode: "white",
  bg: "#FFFFFF",
  surface: "#F4F4F5",
  surfaceAlt: "#E4E4E7",
  text: "#0A0A0A",
  muted: "#52525B",
  gold: "#06B6D4",
  goldFoil: "#06B6D4",
  goldShadow: "#0891B2",
  goldText: "#FFFFFF",
  logoGold: "#C5A46D",
  pink: "#EC4899",
  border: "#E4E4E7",
};

const BLACK_THEME = {
  mode: "black",
  bg: "#0A0A0A",
  surface: "#141414",
  surfaceAlt: "#222225",
  text: "#FAFAFA",
  muted: "#A1A1AA",
  gold: "#06B6D4",
  goldFoil: "#06B6D4",
  goldShadow: "#0E7490",
  goldText: "#0A0A0A",
  logoGold: "#C5A46D",
  pink: "#EC4899",
  border: "#27272A",
};

export const VIRA_THEMES = {
  white: WHITE_THEME,
  black: BLACK_THEME,
  day: WHITE_THEME,
  night: BLACK_THEME,
};
