import type { Metadata } from "next";
import "@fontsource/sora/500.css";
import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import { IntroSplash } from "@/components/IntroSplash";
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
      <body className="min-h-full bg-[var(--color-ivory)] text-[var(--color-charcoal)] font-sans selection:bg-[var(--color-gold)] selection:text-[var(--color-charcoal)]">
        <IntroSplash />
        {children}
      </body>
    </html>
  );
}
