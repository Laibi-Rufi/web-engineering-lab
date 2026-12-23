import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Office Hours", description: "Weekly office hours availability" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}