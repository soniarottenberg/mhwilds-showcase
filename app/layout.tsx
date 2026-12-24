import type { Metadata } from "next";
import "./globals.css";
import { inter } from "./fonts";
import Providers from "./providers";

export const metadata: Metadata = {
  title: { default: "Bestiaire · Monster Hunter Wilds", template: "%s · Bestiaire Monster Hunter Wilds" },
  description: "Les grands monstres de Monster Hunter Wilds : habitats, espèces et faiblesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='fr'>
      <body className={`${inter.className} min-h-screen bg-ink text-parchment`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
