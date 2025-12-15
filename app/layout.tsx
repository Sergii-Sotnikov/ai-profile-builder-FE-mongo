// app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, Inter, Comfortaa } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";

const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-comfortaa",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

const playfair_display = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "BonVarènyk — справжні українські напівфабрикати",
  description:
    "BonVarènyk — сімейний бренд справжніх українських напівфабрикатів: вареники, пельмені, котлети, голубці, млинці та інші страви домашньої кухні.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={`${comfortaa.variable} ${inter.variable} ${playfair_display.variable}`}>
        <Header/>
        <main className="page-main">{children}</main>
      </body>
    </html>
  );
}
