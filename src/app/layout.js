import { Montserrat, Zilla_Slab } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const zillaSlab = Zilla_Slab({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-zilla-slab",
  display: "swap",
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
    <html lang="en" className={`${montserrat.variable} ${zillaSlab.variable}`}>
      <body className="min-h-screen flex flex-col bg-brand-surface text-brand-text font-sans antialiased">
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
