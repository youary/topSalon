import type { Metadata } from "next";
import { Cormorant_Garamond, Oswald, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display",
});

const signage = Oswald({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-signage",
  display: "swap",
});

const body = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TopSalon — Cuts with character.",
  description:
    "Vintage craftsmanship meets modern precision. Secure your next appointment at TopSalon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${signage.variable} ${body.variable}`}>
        {children}
      </body>
    </html>
  );
}
