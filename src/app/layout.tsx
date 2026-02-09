import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crazy Portfolio | Creative Developer",
  description: "A crazy, immersive portfolio built with Next.js and Three.js",
};

import { SmoothScroll } from "@/components/SmoothScroll";
import Cursor from "@/components/ui/Cursor";
import Loader from "@/components/Loader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased bg-background text-foreground overflow-x-hidden`}
      >
        <Loader />
        <SmoothScroll>
          <Cursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
