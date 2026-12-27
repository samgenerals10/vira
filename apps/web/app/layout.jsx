import "./globals.css";

export const metadata = {
  title: "VIRA — Samuel Adjetey Mensah",
  description: "Your identity. Beyond a résumé.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#FFFFFF", color: "#0A0A0A", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
