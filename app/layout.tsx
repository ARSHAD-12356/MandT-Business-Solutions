import type { Metadata } from "next";
import type { ReactNode } from "react";
import BrandLoader from "@/components/brand-loader";
import "./globals.css";

export const metadata: Metadata = {
  title: "M&T Business Solutions | A Multi-Business Enterprise",
  description:
    "A diversified business group delivering fashion retail, global trade and technology-driven solutions for businesses and consumers worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BrandLoader />
        {children}
      </body>
    </html>
  );
}
