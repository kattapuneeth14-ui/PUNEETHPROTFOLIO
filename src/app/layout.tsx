import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import ParticleBackground from "@/components/canvas/ParticleBackground";
import CommandMenu from "@/components/ui/CommandMenu";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ChatBot from "@/components/ui/ChatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Puneeth Rama Pavan | AI & Software Engineer",
  description: "Portfolio of Katta Puneeth Rama Pavan, building intelligent software using AI, Machine Learning, Computer Vision and 3D web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col relative overflow-x-hidden">
        <ScrollProgress />
        <CommandMenu />
        <ChatBot />
        <Cursor />
        <ParticleBackground />
        <Navbar />
        <main className="flex-grow pt-24 pb-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
