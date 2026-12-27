/**
 * @vira/core — Color Hunt "Editorial Monochrome Studio" palette (#FFFFFF, #F4F4F5, #18181B, #71717A, #0A0A0A).
 * Champagne Gold (#C5A46D) is reserved exclusively for the VIRA Logo & its description.
 */
export const VIRA_BRAND_TOKENS = {
  obsidian: "#0A0A0A",
  champagneGold: "#C5A46D",
  ivory: "#FFFFFF",
  slateInk: "#18181B",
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
  gold: "#18181B",
  goldFoil: "#18181B",
  goldShadow: "#000000",
  goldText: "#FFFFFF",
  logoGold: "#C5A46D",
  pink: "#10B981",
  border: "#E4E4E7",
};

const BLACK_THEME = {
  mode: "black",
  bg: "#0A0A0A",
  surface: "#141414",
  surfaceAlt: "#1F1F23",
  text: "#FAFAFA",
  muted: "#A1A1AA",
  gold: "#FAFAFA",
  goldFoil: "#FAFAFA",
  goldShadow: "#000000",
  goldText: "#0A0A0A",
  logoGold: "#C5A46D",
  pink: "#34D399",
  border: "#27272A",
};

export const VIRA_THEMES = {
  white: WHITE_THEME,
  black: BLACK_THEME,
  day: WHITE_THEME,
  night: BLACK_THEME,
};
