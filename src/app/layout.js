import { Manrope } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap",
  adjustFontFallback: true,
});

export const metadata = {
  title: {
    default: "Aarambh Design | Interior Architecture & Styling — Delhi NCR",
    template: "%s | Aarambh Design",
  },
  description:
    "Aarambh Design is a Delhi NCR interior architecture and styling studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen flex flex-col bg-brand-surface text-brand-text font-sans antialiased">
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
