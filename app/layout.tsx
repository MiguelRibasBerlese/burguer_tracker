import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burger Tracker",
  description: "Controle de hambúrgueres mensais para funcionários",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body style={{ minHeight: '100vh' }}>{children}</body>
    </html>
  );
}
