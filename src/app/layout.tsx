import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DFD Sistem Informasi — Universitas Bung Hatta",
  description: "Data Flow Diagram (DFD) Sistem Informasi Terintegrasi Universitas Bung Hatta menggunakan Notasi Gane & Sarson. Analisis aliran data antar unit: Akademik, Kemahasiswaan, LPPM, Penjaminan Mutu, Keuangan, SDM, Kerjasama, dan Pimpinan.",
  keywords: "DFD, Data Flow Diagram, Universitas Bung Hatta, Sistem Informasi, Gane Sarson",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <TooltipProvider delay={200}>
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
