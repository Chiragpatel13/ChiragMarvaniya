import { Orbitron, Syne } from "next/font/google";
import "./globals.css";
import { PointerTrail } from "@/components/UI/PointerTrail";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chirag Marvaniya | FSW_DEV + CE_STUDENT",
  description: "Full-Stack Web Developer & Computer Engineer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${syne.variable} antialiased`}>
        <PointerTrail />
        {children}
      </body>
    </html>
  );
}
