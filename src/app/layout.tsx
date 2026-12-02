import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ibm-arabic",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ghazi Amer Al Sedran | Computer Networks, Cloud & Cybersecurity Portfolio",
  description:
    "Portfolio of Ghazi Amer Al Sedran — Computer Networks student at Najran University specializing in TCP/IP, Routing & Switching, Cisco Packet Tracer, Cloud Computing, Cybersecurity, and Smart Financial Identity (Team Raqmat, Amad Hackathon 2026).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${ibmArabic.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F4F4F4] text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
