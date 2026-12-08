import type { Metadata } from "next";
import { Geist, Geist_Mono, Whisper } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const acumin = localFont({
  src: "../fonts/acumin_all.ttf",
  variable: "--font-acumin",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Your Chemist",
    template: "%s | Your Chemist",
  },
  description: "Official store of Stone Pharmacy",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${acumin.variable} overflow-x-clip`}>
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/fsm1fry.css"></link>
      </head>

      <body className="min-h-full w-full overflow-x-clip relative text-secondary flex flex-col">

        {children}
      </body>
    </html>
  );
}
