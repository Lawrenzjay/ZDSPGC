import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZDSPGC Aurora Campus",
  description:
    "Zamboanga del Sur Provincial Government College - Aurora Campus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}