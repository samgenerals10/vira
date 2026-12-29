import "./globals.css";
import { ViraGlobalMotion } from "@vira/animation";

export const metadata = {
  title: "VIRA — Samuel Adjetey Mensah",
  description: "Verified Identity of Résumé and Achievement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#FFFFFF", color: "#0A0A0A", fontFamily: "system-ui, sans-serif" }}>
        <ViraGlobalMotion />
        {children}
      </body>
    </html>
  );
}
