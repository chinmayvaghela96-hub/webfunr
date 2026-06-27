import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WebFurn — AI-Powered Home Furnishing OS",
  description:
    "Upload a photo of any room, let AI create a 3D digital twin, redesign the interior through conversation, and shop curated luxury furniture — all in one platform.",
  keywords: [
    "AI interior design",
    "luxury furniture",
    "3D room scanner",
    "home furnishing",
    "digital twin",
  ],
  openGraph: {
    title: "WebFurn — Your Space. Reimagined by AI.",
    description:
      "The luxury AI-powered home furnishing operating system. Scan, design, and furnish any room.",
    type: "website",
    locale: "en_US",
    siteName: "WebFurn",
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
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col font-sans bg-wf-indigo-deep text-wf-cream overflow-x-hidden">
        {/* Subtle striped overlay for depth */}
        <div
          className="striped-bg pointer-events-none fixed inset-0 z-0"
          aria-hidden="true"
        />

        {/* Main content */}
        <div className="relative z-10 flex flex-col flex-1">{children}</div>
      </body>
    </html>
  );
}
