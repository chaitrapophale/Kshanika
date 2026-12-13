import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KSHANIKA — One Pen. Infinite Possibilities.",
  description:
    "Meet KSHANIKA. A speculative futuristic temporal writing instrument designed to take you beyond yesterday, today, and tomorrow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070B] text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
