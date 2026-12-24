import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "mapn/styles.css";
import config from "../../event.config";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={geistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
