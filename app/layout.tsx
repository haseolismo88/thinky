import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thinky2 — Viral 3D Drama Engine",
  description: "TikTok Affiliate Viral 3D Drama Prompt Factory",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ms"><body>{children}</body></html>;
}
