import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md. Arafat Hossen | Full Stack Developer",
  description: "Portfolio of Md. Arafat Hossen - Full Stack Developer | MERN Stack | Next.js | TypeScript",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
