import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "21 | Blackjack Strategy Trainer — Mithryl Labs",
  description:
    "Interactive blackjack basic strategy trainer and card counting practice. Master perfect play, Hi-Lo counting, and the Illustrious 18 deviations. Built by Mithryl Labs.",
  openGraph: {
    title: "21 | Blackjack Strategy Trainer",
    description:
      "Master blackjack basic strategy and card counting with interactive drills. Reduce the house edge and gain a mathematical advantage.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark h-full antialiased`}>
      <body className="min-h-full">
<div className="ambient-orbs" aria-hidden="true">
          <div className="ambient-orb ambient-orb-1" />
          <div className="ambient-orb ambient-orb-2" />
          <div className="ambient-orb ambient-orb-3" />
        </div>
        {children}
      </body>
    </html>
  );
}
