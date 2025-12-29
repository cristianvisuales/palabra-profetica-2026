import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Palabra Profética 2026 | Ministerio Jesucristo Fuente de Vida",
  description: "Alumbramiento Profético 2026 - Todo lo que la tierra retuvo, hoy el cielo lo libera. Año de Cumplimiento, Gracia y Provisión. Profeta Dina Ruta.",
  keywords: ["palabra profética", "2026", "profecía", "ministerio", "Dina Ruta", "Jesucristo Fuente de Vida"],
  authors: [{ name: "Profeta Dina Ruta" }],
  openGraph: {
    title: "Palabra Profética 2026",
    description: "Todo lo que la tierra retuvo, hoy el cielo lo libera. Año de Cumplimiento, Gracia y Provisión.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
