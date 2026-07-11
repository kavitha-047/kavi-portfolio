import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kavitha Kanagaraj | Frontend Web Developer Portfolio",
  description: "Computer Science graduate & Frontend Developer specializing in creating fast, beautiful, and highly responsive React & Next.js web applications.",
  keywords: ["Kavitha Kanagaraj", "Frontend Developer", "Web Developer India", "React Developer", "Next.js Portfolio", "Vibe Coding", "Framer Motion Animations"],
  authors: [{ name: "Kavitha Kanagaraj" }],
  creator: "Kavitha Kanagaraj",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfoliokavi.netlify.app",
    title: "Kavitha Kanagaraj | Frontend Web Developer",
    description: "Computer Science graduate & Frontend Developer specializing in creating fast, beautiful, and highly responsive React & Next.js web applications.",
    siteName: "Kavitha Kanagaraj Portfolio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Kavitha Kanagaraj Web Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavitha Kanagaraj | Frontend Web Developer",
    description: "Computer Science graduate & Frontend Developer specializing in creating fast, beautiful, and highly responsive React & Next.js web applications.",
    images: ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${jetbrains.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
