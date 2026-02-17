import type { Metadata } from "next";
import { Inter, Great_Vibes, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import FloatingHearts from "@/components/effects/FloatingHearts";
import AudioPlayer from "@/components/layout/AudioPlayer";
import PageWrapper from "@/components/layout/PageWrapper";
import SparkleCursor from "@/components/effects/SparkleCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading"
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-subheading"
});

export const metadata: Metadata = {
  title: "Happy Birthday Muni ❤️",
  description: "A surprise website made just for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${greatVibes.variable} ${playfair.variable} antialiased selection:bg-romantic-500 selection:text-white`}
        suppressHydrationWarning
      >
        <FloatingHearts />
        <AudioPlayer />
        <SparkleCursor />
        <Navbar />
        <main className="relative z-10 min-h-screen pt-16">
          <PageWrapper>
            {children}
          </PageWrapper>
        </main>
      </body>
    </html>
  );
}
