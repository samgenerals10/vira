import "./globals.css";
import { ViraGlobalMotion } from "@vira/animation";
import { createClient } from "../lib/supabase/server";

export const metadata = {
  title: "VIRA — Samuel Adjetey Mensah",
  description: "Verified Identity of Résumé and Achievement.",
};

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@400;600;700&family=Outfit:wght@400;600;700;800&family=DM+Sans:wght@400;600;700&family=Playfair+Display:wght@500;700;800&family=Cormorant+Garamond:wght@500;700&family=Fraunces:wght@500;700&family=JetBrains+Mono:wght@400;600;700&family=Syne:wght@600;700;800&display=swap";

export default async function RootLayout({ children }) {
  let fontFamily = "'Inter', system-ui, sans-serif";
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("site_active_config")
      .select("settings")
      .eq("id", "flagship")
      .maybeSingle();
    if (data?.settings?.googleFont) {
      fontFamily = `'${data.settings.googleFont}', system-ui, sans-serif`;
    }
  } catch {
    // Fallback to Inter
  }

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS_URL} />
      </head>
      <body style={{ margin: 0, background: "#FFFFFF", color: "#111111", fontFamily }}>
        <ViraGlobalMotion />
        {children}
      </body>
    </html>
  );
}
