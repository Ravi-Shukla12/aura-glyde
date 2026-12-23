import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import SocialRail from "./components/layout/SocialRail";
import Footer from "./components/layout/Footer";
const display=localFont({src:"./fonts/cormorant.woff2",variable:"--font-playfair",weight:"400 700",display:"swap"});
const body=localFont({src:"./fonts/manrope.woff2",variable:"--font-inter",weight:"400 800",display:"swap"});
export const metadata: Metadata = { title:"Aura Glyde — Luxury Window Coverings", description:"Premium blinds, shades, shutters and drapery designed for modern living.", icons: { icon: "/icons/logo.png" } };
export default function RootLayout({children}:LayoutProps<"/">) {
 return <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}><body className="min-h-full flex flex-col font-inter text-charcoal bg-ivory"><Navbar /><SocialRail />{children}<Footer /></body></html>;
}
