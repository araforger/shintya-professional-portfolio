import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shintya Asmarany | Logistics & Warehouse Operations Professional",
  description:
    "Personal portfolio of Shintya Asmarany, Logistics & Warehouse Operations Professional and D4 Multimedia and Network Engineering (Cum Laude) graduate from Batam State Polytechnic.",
  keywords: [
    "Shintya Asmarany",
    "Logistics Operator",
    "Warehouse Operations",
    "Inventory Management",
    "Stock Control",
    "Stock Opname",
    "Cycle Counting",
    "Batam State Polytechnic",
  ],
  openGraph: {
    title: "Shintya Asmarany | Logistics & Warehouse Operations Professional",
    description:
      "Logistics & Warehouse Operations Professional specializing in inventory management, stock control, cycle counting, data administration, and quality-focused production operations.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="font-sans min-h-screen overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
