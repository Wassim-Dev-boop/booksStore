import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BookWorld - Livres, résumés et recommandations",
  description: "Un site éditorial moderne sur les livres, les résumés, les catégories et les conseils de lecture.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
