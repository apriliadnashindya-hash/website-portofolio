import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Apriliadna Shindya Salasa - Statistics & Data Portfolio",
  description:
    "Portfolio of Apriliadna Shindya Salasa, a statistics graduate and data analyst skilled in data processing, statistical analysis, and data visualization.",
  keywords: [
    "Apriliadna Shindya Salasa",
    "Statistics",
    "Data Analyst",
    "Power BI",
    "Data Visualization",
    "Portfolio",
  ],
  authors: [{ name: "Apriliadna Shindya Salasa" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Apriliadna Shindya Salasa - Statistics & Data Portfolio",
    description:
      "Statistical analysis, data processing, and data visualization projects.",
    siteName: "Apriliadna Shindya Salasa Portfolio",
  },
  twitter: {
    card: "summary",
    title: "Apriliadna Shindya Salasa - Statistics & Data Portfolio",
    description:
      "Statistical analysis, data processing, and data visualization projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
