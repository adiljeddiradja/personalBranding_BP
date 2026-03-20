import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adrian Dewantara | Konsultan Strategi Digital",
  description: "Tingkatkan skala bisnis Anda bersama konsultan strategi digital terpercaya. Membantu founder dan eksekutif mengambil keputusan presisi.",
  openGraph: {
    title: "Adrian Dewantara | Konsultan Strategi Digital",
    description: "Tingkatkan skala bisnis Anda bersama konsultan strategi digital terpercaya.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
