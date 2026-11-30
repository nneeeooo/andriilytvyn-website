import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { PageShell } from "@/components/page-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Logo face: phone header title and breadcrumb. */
const stretchPro = localFont({ src: "./fonts/StretchPro.otf", variable: "--font-stretch-pro" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "nneeeooo",
  description: "Blog, portfolio and videos by Andrii Lytvyn",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${stretchPro.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col select-none">
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
