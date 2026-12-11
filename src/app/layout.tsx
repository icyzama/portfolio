import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const sans = Hanken_Grotesk({ variable: "--font-sans-face", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Reynald Quijano | Full-Stack Developer",
  description:
    "Portfolio of Reynald Quijano, a full-stack developer in Manila building web applications with React, TypeScript, Node.js, and PostgreSQL.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} antialiased`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
