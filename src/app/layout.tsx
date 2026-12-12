import type { Metadata } from "next";
import "./globals.css";
// TODO: import '@bruceblay/materia-ui/styles.css' po instalacji
import { Header } from "@/components/layout/Header";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Stołówka Studencka — Tawerna",
  description: "Menu dnia, oceny i ranking dań w klimacie średniowiecznej tawerny",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className="h-full antialiased">
      {/* TODO: SoundProvider z materia-ui */}
      <body className="min-h-full flex flex-col tawerna-body">
        <Header />
        <NavBar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
