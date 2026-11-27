import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { FanDisclaimer } from "@/components/fan-disclaimer";

import "./globals.css";

// Tipografía provisoria (la de create-next-app) hasta definir la de la marca:
// ver TODO.md, «Tipografía».
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NuzLAB",
  description:
    "Planifica y registra tus runs de Nuzlocke: mapa de capturas por ruta, team builder y cajas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <div className="flex flex-1 flex-col">{children}</div>
        <FanDisclaimer />
      </body>
    </html>
  );
}
