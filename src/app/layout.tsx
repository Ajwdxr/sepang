import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sepang Weekend — Race Companion",
  description:
    "An unofficial fan companion for Formula 1's return to Sepang International Circuit. Circuit guide, strategy lab, predictions and a beginner's crash course, built for the Malaysian race weekend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-ink text-paper antialiased">{children}</body>
    </html>
  );
}
