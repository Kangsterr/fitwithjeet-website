import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FitWithJeet | Online fat loss and nutrition coaching",
  description:
    "1:1 online coaching with Simranjeet Singh, MNU certified nutritionist. Helping busy women lose 5–10 kg and get toned in 90 days, with PCOD and thyroid support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
