import type { Metadata } from "next";
import { Anton, Space_Mono, Archivo, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const notoJP = Noto_Sans_JP({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NTAPZUP — Pop Culture Streetwear Zine Store",
    template: "%s | NTAPZUP",
  },
  description:
    "Kaos oversize tema pop culture & anime. Stay upz, stay fresh. Mantap!",
  icons: {
    icon: "/images/brand/logo-portrait.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body
        className={`${anton.variable} ${spaceMono.variable} ${archivo.variable} ${notoJP.variable} antialiased`}
      >
        <CartProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
