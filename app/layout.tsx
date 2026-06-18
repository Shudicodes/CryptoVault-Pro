import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoVault Pro",
  description: "Premium cryptocurrency investment and wallet management platform",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
