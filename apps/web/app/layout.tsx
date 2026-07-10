import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Conversa — Interview practice",
  description: "Practice the conversations that are difficult to practice alone.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
