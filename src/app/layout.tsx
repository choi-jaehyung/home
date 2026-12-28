import type { Metadata } from "next";
import { Geist, Geist_Mono, Nanum_Myeongjo, Nanum_Gothic } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthRedirect from "@/components/AuthRedirect";
import "./globals.css";
import "katex/dist/katex.min.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nanumMyeongjo = Nanum_Myeongjo({
  variable: "--font-nanum-myeongjo",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const nanumGothic = Nanum_Gothic({
  variable: "--font-nanum-gothic",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

const lineSeed = localFont({
  src: [
    { path: "../../public/fonts/LINESeedKR-Th.woff2", weight: "300" },
    { path: "../../public/fonts/LINESeedKR-Rg.woff2", weight: "400" },
    { path: "../../public/fonts/LINESeedKR-Bd.woff2", weight: "700" },
  ],
  variable: "--font-line-seed",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.roarion.me"),
  title: {
    template: "%s | 최재형 Jaehyung Choi",
    default: "최재형 Jaehyung Choi — CFO, Finance, Web3",
  },
  description: "재무전문가 22년, 제조업에서 IT 그리고 금융업까지",
  openGraph: {
    siteName: "최재형 Jaehyung Choi",
    type: "website",
    images: [{ url: "/profile.png", width: 400, height: 400, alt: "최재형 Jaehyung Choi" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/profile.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="bg-paper">
        <div className={`${geistSans.variable} ${geistMono.variable} ${nanumMyeongjo.variable} ${nanumGothic.variable} ${lineSeed.variable} font-sans min-h-full flex flex-col bg-paper text-gray-900 antialiased`}>
          <AuthRedirect />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
