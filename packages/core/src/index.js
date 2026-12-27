/**
 * @vira/core — Shared White/Black themes & Metallic Champagne Gold Foil tokens
 */
export const CHAMPAGNE_GOLD_FOIL =
  "linear-gradient(135deg, #F7E8C2 0%, #DFBF7A 26%, #C5A46D 52%, #F3E1AE 76%, #A88444 100%)";

export const VIRA_BRAND_TOKENS = {
  obsidian: "#0A0A0A",
  champagneGold: "#C5A46D",
  champagneFoil: CHAMPAGNE_GOLD_FOIL,
  ivory: "#FFFFFF",
  silver: "#737373",
  charcoal: "#171717",
};

const WHITE_THEME = {
  mode: "white",
  bg: "#FFFFFF",
  surface: "#F7F6F3",
  surfaceAlt: "#EFECE6",
  text: "#0A0A0A",
  muted: "#5A564E",
  gold: "#C5A46D",
  goldFoil: CHAMPAGNE_GOLD_FOIL,
  goldText: "#0A0A0A",
  border: "#E3DDD2",
};

const BLACK_THEME = {
  mode: "black",
  bg: "#0A0A0A",
  surface: "#171717",
  surfaceAlt: "#222222",
  text: "#F5F3EF",
  muted: "#9A9A9A",
  gold: "#C5A46D",
  goldFoil: CHAMPAGNE_GOLD_FOIL,
  goldText: "#0A0A0A",
  border: "#2C2C2C",
};

export const VIRA_THEMES = {
  white: WHITE_THEME,
  black: BLACK_THEME,
  day: WHITE_THEME,
  night: BLACK_THEME,
};
