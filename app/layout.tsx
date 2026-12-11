import type { Metadata, Viewport } from "next";
import {
  Dancing_Script,
  Playfair_Display,
  Poppins,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a0b14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"),
  ),
  title: "Happy Birthday Harika ❤️",
  description:
    "A romantic digital love letter, unwrapped memories, and a birthday wish made just for Harika.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Happy Birthday Harika ❤️",
    description:
      "Tap to unwrap a digital love letter and birthday surprise made with all my love for Harika.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Happy Birthday Harika ❤️",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Birthday Harika ❤️",
    description:
      "Tap to unwrap a digital love letter and birthday surprise made just for Harika.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dancingScript.variable} ${poppins.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#1a0b14] font-sans text-[#fdf6ee] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
