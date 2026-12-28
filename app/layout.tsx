import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Your Name | Web Developer",
  description: "Full-stack web developer building fast, modern web applications with Next.js, React, TypeScript and Tailwind CSS.",
  openGraph: {
    title: "Your Name | Web Developer",
    description: "Full-stack web developer building fast, modern web applications.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#FBF9F5] text-[#2C1A1D] antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
