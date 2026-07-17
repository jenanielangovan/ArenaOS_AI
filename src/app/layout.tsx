import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArenaOS AI — The AI Operating System for Smart Stadiums",
  description:
    "ArenaOS AI is the world's first AI-powered stadium operating system for smart stadiums and tournament management. Manage crowds, vendors, security, and operations with cutting-edge AI.",
  keywords: [
    "stadium management",
    "AI",
    "smart stadium",
    "tournament management",
    "crowd management",
    "sports technology",
  ],
  openGraph: {
    title: "ArenaOS AI — Smart Stadium OS",
    description: "The AI Operating System for Smart Stadiums and Tournament Management",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased noise-overlay">{children}</body>
    </html>
  );
}
