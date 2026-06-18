import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "Hassan Ahmed — AI & Computational Chemistry Researcher",
  description:
    "Building next-generation AI systems for molecular science, quantum chemistry, and scientific discovery. Incoming PhD student at HKUST.",
  keywords: [
    "Hassan Ahmed",
    "Computational Chemistry",
    "Machine Learning Potentials",
    "Quantum Chemistry",
    "AI for Science",
    "MLatom",
    "HKUST",
    "Xiamen University",
    "Dral Group",
    "Conformer Search",
  ],
  authors: [{ name: "Hassan Ahmed" }],
  openGraph: {
    title: "Hassan Ahmed — AI & Computational Chemistry Researcher",
    description: "Building next-generation AI systems for molecular science and quantum chemistry.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Ahmed",
    description: "AI & Computational Chemistry Researcher",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
