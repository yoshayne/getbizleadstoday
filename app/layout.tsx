import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://simplydevineenterprises.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Simply Devine Enterprises — We Are Your Marketing Source",
  description:
    "Get high-quality, real-time leads for your business within 48 hours. Simply Devine Enterprises is your trusted partner for lead generation.",
  openGraph: {
    title: "Simply Devine Enterprises — We Are Your Marketing Source",
    description:
      "Get high-quality, real-time leads for your business within 48 hours.",
    url: siteUrl,
    siteName: "Simply Devine Enterprises",
    images: [{ url: "/hero.jpg", width: 1718, height: 916 }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
