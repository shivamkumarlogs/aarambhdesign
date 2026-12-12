import { Manrope, Cormorant_Garamond } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "block",
  adjustFontFallback: true,
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-heading",
  display: "block",
  adjustFontFallback: true,
});

export const metadata = {
  title: {
    default: "Aarambh Design | Home Interiors & Styling — Delhi NCR",
    template: "%s | Aarambh Design",
  },
  description:
    "Aarambh Design is a Delhi NCR home interiors and styling studio: complete home interiors, room makeovers, tablescaping, festive decor and seasonal makeovers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col bg-brand-surface text-brand-text font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
