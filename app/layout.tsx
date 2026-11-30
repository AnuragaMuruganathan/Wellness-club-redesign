import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { getMedia } from "@/lib/media";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const favicon = getMedia("favicon");
const favicon32 = favicon.variants.find((variant) => variant.width === 32)?.src ?? favicon.fallback;
const favicon180 = favicon.variants.find((variant) => variant.width === 180)?.src ?? favicon.fallback;
const socialImage = getMedia("hero-poster");

export const metadata: Metadata = {
  metadataBase: new URL("https://wellness-club.holywings.com/"),
  title: "Holywings Wellness Club | Oceanfront Gym & Spa Bali",
  description: "Bali's first oceanfront wellness destination. Train, recover, and connect in Canggu, Bali.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Holywings Wellness Club — Oceanfront Wellness, Canggu Bali",
    description: "Train, recover, and reconnect at Bali's first oceanfront wellness destination.",
    url: "/",
    siteName: "Holywings Wellness Club",
    type: "website",
    locale: "en_US",
    images: [{ url: socialImage.fallback, width: socialImage.width, height: socialImage.height, alt: "Holywings Wellness Club" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Holywings Wellness Club — Oceanfront Wellness, Canggu Bali",
    description: "Train, recover, and reconnect at Bali's first oceanfront wellness destination.",
    images: [socialImage.fallback],
  },
  icons: {
    icon: [{ url: favicon32, sizes: "32x32", type: "image/webp" }],
    apple: [{ url: favicon180, sizes: "180x180", type: "image/webp" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={barlowCondensed.variable}>{children}</body>
    </html>
  );
}
