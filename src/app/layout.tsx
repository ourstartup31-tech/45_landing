import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import { ContentProtection } from "@/components/ContentProtection";
import { IntroSplash } from "@/components/IntroSplash";
import { ScrollReset } from "@/components/ScrollReset";
import "./globals.css";

export const metadata: Metadata = {
  title: "45° — Creative Media × Technology Solutions",
  description:
    "We study every angle, find the right trajectory and take ideas further. Creative media production and custom technology solutions engineered with precision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[var(--color-ivory)] text-[var(--color-charcoal)] font-sans select-none">
        <ContentProtection />
        <ScrollReset />
        <IntroSplash />
        {children}
      </body>
    </html>
  );
}
