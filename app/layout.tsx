import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

// Заголовочный шрифт
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
  preload: false,
});

// Основной шрифт
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  preload: false,
});

export const metadata: Metadata = {
  title: "Экстрим-парк в Новотроицке",
  description: "Верёвочный парк, трассы, активный отдых для всей семьи",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        sizes: "any",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-[#0B0B0B] text-white">
        {children}
      </body>
    </html>
  );
}