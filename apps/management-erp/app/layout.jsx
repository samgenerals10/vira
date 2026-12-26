export const metadata = {
  title: "VIRA — Founder Management ERP",
  description: "Private Founder Operating Console (MFA Protected)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0A0A0A", color: "#F5F3EF", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
