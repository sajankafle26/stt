import type { Metadata } from "next";
import { Geist, Geist_Mono ,Source_Sans_3, Ubuntu } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Top IT Institutes & Job‑Ready Programs in Nepal",
  description: "Offers UI UX Design,  Full‑stack development, Mern Stack ",
};
 
const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-heading',
  display: 'swap',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body  className={`${sourceSans.variable} ${ubuntu.variable}`} >
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
