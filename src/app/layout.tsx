import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const font = Space_Grotesk({ subsets: ["latin"], variable: "--font-main", display: "swap" });

export const metadata: Metadata = {
  title: "Firman Damai Zebua | Web & Mobile Developer",
  description:
    "Portofolio Firman Damai Zebua, S.Kom. Web dan mobile developer di Medan: ClassTrack, aplikasi Flutter, dan website.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
