import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ASTHETIC PRODUCTS — Digital goods, beautifully made", description: "Thoughtful digital products for your next big idea." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }