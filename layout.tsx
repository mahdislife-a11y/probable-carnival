import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PowerBlast Pressure Cleaning | Sydney's Premier Pressure Washing",
  description:
    "Professional pressure cleaning services across Sydney. Driveways, house washing, roof cleaning, decks & more. Fully insured. Free quotes.",
  keywords:
    "pressure cleaning Sydney, pressure washing Sydney, driveway cleaning, house washing, roof cleaning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
