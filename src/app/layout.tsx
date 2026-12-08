import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Serif_Display } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/Toaster";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a56db",
};

export const metadata: Metadata = {
  title: "Iqra Public School Kohat | Best School in Kohat Since 1995",
  description:
    "Iqra Public School & Colleges Kohat — quality education since 1995 across 4 campuses in Kohat. Admissions open for 2026-27.",
  robots: "index, follow",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    title: "Iqra Public School Kohat | Best School in Kohat Since 1995",
    description:
      "Quality education since 1995 across 4 campuses in Kohat. Admissions open for 2026-27.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iqra Public School Kohat | Best School in Kohat Since 1995",
    description:
      "Quality education since 1995 across 4 campuses in Kohat. Admissions open for 2026-27.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSerif.variable}`}
    >
      <body>
        <Toaster />
        {children}
        <Script src="/chatbot/widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
