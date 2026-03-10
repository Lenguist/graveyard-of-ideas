import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-pixel",
  subsets: ["latin"],
});

const vt323 = VT323({
  weight: "400",
  variable: "--font-terminal",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Graveyard of Ideas",
  description:
    "A resting place for abandoned hackathon projects and forgotten research directions. R.I.P.",
  openGraph: {
    title: "Graveyard of Ideas",
    description: "Where projects come to rest.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${pressStart.variable} ${vt323.variable} antialiased`}
        style={{ background: "#05080f", color: "#c8b97e" }}
      >
        {children}
      </body>
    </html>
  );
}
