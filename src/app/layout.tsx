import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import QueryProvider from "@/lib/query-provider";
import { CommandBar } from "@/components/shared/command-bar";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AEGIS | Autonomous Event Governance & Intelligence System",
  description: "One Intelligence. Every Stadium. Every Second. AI-Powered Mega Sporting Event Command & Governance System.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark antialiased h-full`}>
      <body className="bg-background text-foreground min-h-full font-sans">
        <QueryProvider>
          {children}
          <CommandBar />
        </QueryProvider>
      </body>
    </html>
  );
}
