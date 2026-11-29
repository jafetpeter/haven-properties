import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { ShortlistProvider } from "@/context/ShortlistContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShortlistDrawer } from "@/components/layout/ShortlistDrawer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://haven-properties.example"
  ),
  title: {
    default: "Haven Properties — Curated Architectural Residences",
    template: "%s | Haven Properties",
  },
  description:
    "A fictional quiet-luxury Philippine residential brokerage and executive rental advisory showcasing modern tropical architecture, thoughtful UX, and editorial storytelling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-canvas text-ink font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <ShortlistProvider>
            <Header />
            <ShortlistDrawer />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </ShortlistProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
