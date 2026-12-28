import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hardware Galaxy — Explore the universe of PC hardware",
  description: "Explore PC components, discover graphics cards, understand hardware specifications and build with confidence."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
