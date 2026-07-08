import type { Metadata } from "next";
import { Poppins } from "next/font/google";
// @ts-ignore: allow importing CSS as a side-effect in this Next.js layout
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Deliotte Hotel & Suites | Arrive. Exhale. Belong.",
  description:
    "Deliotte Hotel & Suites — premium rooms, fine dining, private chefs and grand event halls. A serene experience from arrival to farewell.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
