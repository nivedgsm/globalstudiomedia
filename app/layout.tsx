import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://globalstudiomedia.com"),

  title: {
    default: "Global Studio Media | Integrated Marketing Communication in Trivandrum",
    template: "%s | Global Studio Media",
  },

  description:
    "Global Studio Media partners with brands and founders in Trivandrum through integrated marketing communication, content, creative production, digital solutions and paid media.",

  keywords: [
    "Global Studio Media",
    "integrated marketing communication",
    "media production",
    "film production",
    "advertising",
    "video production",
    "creative studio",
  ],

  authors: [{ name: "Global Studio Media" }],
  creator: "Global Studio Media",
  publisher: "Global Studio Media",

  icons: {
    icon: [
      { url: "/favicon.ico" },

      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },

  manifest: "/site.webmanifest",

  openGraph: {
    title: "Global Studio Media",
    description:
      "Integrated marketing communication for brands and founders in Trivandrum, Kerala.",
    url: "https://globalstudiomedia.com",
    siteName: "Global Studio Media",
    images: [
      {
        url: "/hero-studio.webp",
        width: 1672,
        height: 941,
        alt: "Global Studio Media",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Global Studio Media",
    description:
      "Strategy, content, production and digital solutions connected through integrated marketing communication.",
    images: ["/hero-studio.webp"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
