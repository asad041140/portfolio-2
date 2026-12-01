import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammadasadportfolio.vercel.app"),
  title: "Muhammad Asad — Computer Science Student | Scholarship Portfolio",
  description:
    "Academic and personal portfolio of Muhammad Asad, an Intermediate in Computer Science (ICS) student in Faisalabad, Pakistan, applying for undergraduate Computer Science scholarships.",
  keywords: [
    "Muhammad Asad",
    "Computer Science Student",
    "ICS Student",
    "Faisalabad",
    "Scholarship Portfolio",
    "Python Beginner",
  ],
  authors: [{ name: "Muhammad Asad" }],
  openGraph: {
    title: "Muhammad Asad — Computer Science Student | Scholarship Portfolio",
    description:
      "Verified academic background, foundational skills, certificates, and first published web project of Muhammad Asad.",
    url: "https://muhammadasadportfolio.vercel.app/",
    siteName: "Muhammad Asad Portfolio",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-slate-950 text-slate-100 selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
