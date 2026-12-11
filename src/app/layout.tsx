import type { Metadata } from "next";
import { Archivo_Black, DM_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PortfolioPreloader } from "@/components/ui/page-loader";
import { BackToTop } from "@/components/ui/back-to-top";
import { ScrollEffects } from "@/components/ui/scroll-effects";
import { MotionOrchestrator } from "@/components/ui/motion-orchestrator";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Reynald Quijano | Portfolio",
  description:
    "Reynald Quijano’s portfolio — web development, cloud computing, and software engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <body>
        <PortfolioPreloader />
        <MotionOrchestrator />
        <ScrollEffects />
        <div className="scroll-progress" aria-hidden="true" />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <BackToTop />
      </body>
    </html>
  );
}
