import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "FitFinder Telkom - Platform Gym & Fitness Kawasan Tel-U",
  description: "Dashboard penemu & perbandingan gym mahasiswa Telkom University di Sukapura, Sukabirus, Ciganitri, dan Bojongsoang.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} h-full antialiased font-sans dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#0B0C0B] text-[#F4F5F3] selection:bg-[#B8F552] selection:text-[#0B0C0B]">
        {children}
      </body>
    </html>
  );
}
