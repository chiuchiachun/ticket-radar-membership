import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "監票控制台",
  description: "Ticket Radar Membership Application",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
