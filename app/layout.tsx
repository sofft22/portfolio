import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Boluwatife Daniel | Web Developer for Growing Businesses",
  description:
    "I design and build fast, high-converting websites and online stores for businesses. Next.js, React, TypeScript & Tailwind.",
  metadataBase: new URL("https://portfolio.boluwatifedaniel2009.workers.dev"),
  openGraph: {
    title: "Boluwatife Daniel | Web Developer",
    description:
      "Fast, high-converting websites and online stores for growing businesses.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-bg text-text antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
