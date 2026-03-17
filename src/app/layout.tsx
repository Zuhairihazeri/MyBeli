import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "MyBeli — Discover Malaysian Brands",
  description: "Search and discover the best Malaysian brands — F&B, fashion, beauty, chocolate, and more.",
  keywords: ["Malaysia", "brands", "local", "F&B", "fashion", "beauty", "Made in Malaysia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
