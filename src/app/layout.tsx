import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Be_Vietnam_Pro,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { DemoNotice } from "@/components/DemoNotice";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageTopButton } from "@/components/PageTopButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500"],
  variable: "--font-jakarta",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hoasi-minhkhue.nklamweb.com"),
  title: "Atelier Minh Khuê — Phòng Tranh Cá Nhân / Private Gallery",
  description:
    "Private fine-art gallery and exhibition catalog for painter Trần Minh Khuê across Hanoi and Milan.",
  openGraph: {
    title: "Atelier Minh Khuê — Phòng Tranh Cá Nhân / Private Gallery",
    description:
      "Private fine-art gallery and exhibition catalog for painter Trần Minh Khuê across Hanoi and Milan.",
    url: "https://hoasi-minhkhue.nklamweb.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${jakarta.variable} ${beVietnam.variable}`}
    >
      <body className="gallery-canvas-bg text-on-surface font-body antialiased selection:bg-surface-container selection:text-on-surface">
        <LanguageProvider>
          <div className="min-h-screen flex flex-col">
            <DemoNotice />
            <Header />
            <main id="top" className="flex-1">
              {children}
            </main>
            <Footer />
            <PageTopButton />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
