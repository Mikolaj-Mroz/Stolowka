import type { Metadata } from "next";
import "./globals.css";
// TODO: import '@bruceblay/materia-ui/styles.css' after install
import { Header } from "@/components/layout/Header";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Student Cafeteria — Tavern",
  description: "Daily menu, ratings and dish ranking in a medieval tavern atmosphere",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      {/* TODO: SoundProvider from materia-ui */}
      <body className="min-h-full flex flex-col tavern-body">
        <Header />
        <NavBar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
