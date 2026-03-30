import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Canapeo OS",
  description: "Outil interne de configuration et commande — Canapeo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-white text-neutral-900 antialiased font-(--font-geist)">
        <header className="border-b border-neutral-200 px-6 py-3 flex items-center gap-6">
          <span className="text-sm font-semibold tracking-tight">Canapeo OS</span>
          <nav className="flex items-center gap-4">
            <Link href="/configurateur" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
              Configurateur
            </Link>
            <Link href="/commandes" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
              Commandes
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
