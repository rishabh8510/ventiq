import type { Metadata } from "next";
import { DM_Sans, Mona_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const monaSans = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dev266.kodesolution.com/ventiq/"),
  title: "Ventiq – Venture Capital & Advisory",
  description: "Guiding Growth Through Strategic Funding. Venture capital consulting, fundraising support, and growth advisory services for startups and investors.",
  keywords: ["venture capital", "VC advisory", "fundraising", "seed round", "growth equity"],
  authors: [{ name: "Ventiq" }],
  icons: {
    icon: [
      { url: "/images/favicon.png", sizes: "32x32" },
      { url: "/images/favicon.png", sizes: "16x16" },
    ],
    apple: [
      { url: "/images/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "Ventiq – Venture Capital & Advisory",
    description: "Guiding Growth Through Strategic Funding. Strategic venture capital consulting and growth advisory.",
    url: "https://dev266.kodesolution.com/ventiq/",
    siteName: "Ventiq",
    images: [
      {
        url: "/images/blog3.jpg",
        width: 1200,
        height: 630,
        alt: "Ventiq Venture Capital",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ventiq – Venture Capital & Advisory",
    description: "Guiding Growth Through Strategic Funding. Strategic venture capital consulting and growth advisory.",
    images: ["/images/blog3.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${monaSans.variable} scroll-smooth`}>
      <body className="antialiased min-h-screen bg-white text-zinc-900 selection:bg-[#C8F8A9] selection:text-[#0B100D]">
        {children}
      </body>
    </html>
  );
}
