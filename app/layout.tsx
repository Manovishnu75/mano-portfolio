import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./sections.css";

export const metadata: Metadata = {
  title: "Mano Vishnu A V — GenAI Developer",
  description:
    "Portfolio of Mano Vishnu A V: GenAI developer and M.Sc. Data Science student. Explore projects, skills and certifications through an interactive terminal.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="aurora" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
