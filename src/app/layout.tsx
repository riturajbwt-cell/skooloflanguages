import { SmoothScroll } from "@/components/smooth-scroll";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.woff2",
  variable: "--font-jakarta",
  weight: "400 800",
  display: "swap",
});

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skool of Languages | Language Training & Multilingual BPO",
  description:
    "Skool of Languages in Hyderabad offers foreign language training, translation, interpretation and multilingual BPO services for institutions and global teams.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${instrument.variable}`}>
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased selection:bg-gold selection:text-ink">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
