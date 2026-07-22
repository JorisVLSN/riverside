import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

const sans = Nunito_Sans({ variable: "--font-sans", subsets: ["latin"] });
const serif = Fraunces({ variable: "--font-serif", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Riverside Hotel Academy", template: "%s · Riverside Hotel Academy" },
  description: "Learn how hotels work through story-driven, scenario-based training.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${sans.variable} ${serif.variable}`}><body className="font-[var(--font-sans)]"><AppShell>{children}</AppShell></body></html>;
}

