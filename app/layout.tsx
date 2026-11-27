import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/CookieConsent";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Karzzfree | A Better Way Forward",
    template: "%s | Karzzfree",
  },
  description:
    "Karzzfree helps individuals explore debt settlement solutions and take a step toward financial relief.",
  keywords: [
    "Karzzfree",
    "debt settlement",
    "debt relief",
    "financial assistance",
    "debt resolution",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className={`${manrope.variable} antialiased`}>
        <CookieConsent />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}