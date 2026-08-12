import type { Metadata } from "next";
import {
  Fraunces,
  Source_Serif_4,
  Outfit,
  Frank_Ruhl_Libre,
} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
});

const ui = Outfit({
  subsets: ["latin"],
  variable: "--font-ui",
});

const hebrew = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  variable: "--font-he",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Rav Yissochor Weissberg zt\"l · Machon Ohr Yissachar",
    template: "%s · Rav Yissochor Weissberg zt\"l",
  },
  description:
    "The Torah of Rav Yissochor Weissberg zt\"l — niftar at 36 — gathered by Machon Ohr Yissachar. Twenty-four seforim and kuntresim to learn and download.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${ui.variable} ${hebrew.variable}`}
    >
      <body>
        <div className="grain" aria-hidden="true" />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
