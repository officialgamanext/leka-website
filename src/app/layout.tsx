import type { Metadata } from "next";
import { DemoModalProvider } from "@/components/DemoModalContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEKA | Smart Billing & Management Software Solutions for Every Business",
  description: "LEKA provides powerful, easy-to-use billing software and management systems for cafes, bakeries, retail shops, restaurants, hotels, schools, colleges, pharmacies, hospitals, and custom projects. Boost efficiency and sales.",
  keywords: [
    "billing software",
    "management system",
    "cafe billing",
    "bakery billing",
    "restaurant billing system",
    "hotel management software",
    "school management system",
    "hospital management system",
    "custom software development",
    "stock management",
    "GST billing"
  ],
  openGraph: {
    title: "LEKA | Smart Billing & Management Solutions",
    description: "Save time, reduce errors, and grow your business with powerful billing and management solutions tailored for cafes, retail, restaurants, schools, and hospitals.",
    type: "website",
    locale: "en_IN",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <DemoModalProvider>
          {children}
        </DemoModalProvider>
      </body>
    </html>
  );
}

