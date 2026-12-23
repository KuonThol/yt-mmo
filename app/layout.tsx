import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YT-MMO | Video Tools",
  description: "A clean, simple video link helper for YT-MMO.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
