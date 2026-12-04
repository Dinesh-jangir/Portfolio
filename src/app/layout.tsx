import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dineshjangir.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dinesh Jangir | AI/ML Engineer Portfolio",
    template: "%s | Dinesh Jangir",
  },
  description:
    "Portfolio of Dinesh Jangir — Computer Science Engineering student and AI/ML Engineer specializing in Machine Learning, Generative AI, NLP, RAG pipelines, and multi-agent systems.",
  keywords: [
    "Dinesh Jangir",
    "AI/ML Engineer",
    "Machine Learning",
    "Generative AI",
    "NLP",
    "RAG",
    "LangChain",
    "FAISS",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Dinesh Jangir", url: "https://github.com/Dinesh-jangir" }],
  creator: "Dinesh Jangir",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Dinesh Jangir | AI/ML Engineer",
    description:
      "Building intelligent systems with Machine Learning, Generative AI, NLP, and Multi-Agent RAG workflows.",
    siteName: "Dinesh Jangir Portfolio",
    images: [
      {
        url: "/assets/dinesh-jangir.jpg",
        width: 800,
        height: 1000,
        alt: "Dinesh Jangir — AI/ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dinesh Jangir | AI/ML Engineer",
    description:
      "Building intelligent systems with Machine Learning, Generative AI, NLP, and Multi-Agent RAG workflows.",
    images: ["/assets/dinesh-jangir.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-blue-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
