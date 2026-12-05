
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard | Product Catalog",
  description:
    "Discover everyday sneakers, audio devices, wearables and gadgets at ShipYard.",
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
