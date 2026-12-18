import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "SS Hair Studio | Artist Vipin Shreewas — Barwani, MP",
  description:
    "SS Hair Studio & The Dream Unisex Salon in Barwani, Madhya Pradesh. Professional hair artist, men's grooming, skin fades, bridal makeovers, saree draping & occasion hairstyling by Vipin Shreewas.",
  keywords: [
    "SS Hair Studio",
    "Vipin Shreewas",
    "Barwani Salon",
    "Bridal Makeup Barwani",
    "Mens Grooming Barwani",
    "The Dream Unisex Salon",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#12312b]/15 selection:text-[#12312b]">
        {children}
      </body>
    </html>
  );
}
