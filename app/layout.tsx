import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bhavana Thakare | Full-Stack Developer",
  description: "Portfolio of Bhavana Thakare - Full-Stack Developer specializing in React, Next.js, and modern web technologies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-primary text-text-primary antialiased selection:bg-accent-purple selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
