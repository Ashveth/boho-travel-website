import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TribeProvider } from "@/context/TribeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BOHO | Born in the Dust. Raised by the Wild.",
  description: "BOHO is a cinematic travel-community movement of explorers, campers, riders, and creators in the Western Ghats.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TribeProvider>
          {children}
        </TribeProvider>
      </body>
    </html>
  );
}
