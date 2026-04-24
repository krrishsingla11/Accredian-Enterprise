import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accredian Enterprise | Next-Gen Expertise For Your Enterprise",
  description:
    "Accredian Enterprise helps organizations upskill their workforce with tailored learning solutions, industry insights, and expert guidance. Train your teams with the best in L&D.",
  keywords:
    "enterprise learning, corporate training, upskilling, professional development, Accredian, L&D, workforce training",
  openGraph: {
    title: "Accredian Enterprise | Next-Gen Expertise For Your Enterprise",
    description:
      "Cultivate high-performance teams through expert learning with Accredian Enterprise.",
    type: "website",
    url: "https://enterprise.accredian.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
