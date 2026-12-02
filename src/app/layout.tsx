import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FeedDrop — Live YouTube Thumbnail & Title Previewer + AI Eye-Test",
  description:
    "Test your YouTube thumbnails and titles inside real competitor feeds across Desktop Grid, Search List, and Mobile — with 0.5-second AI first-glance diagnosis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable} dark`}>
      <body className="bg-[#09090B] text-zinc-100 antialiased selection:bg-red-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
