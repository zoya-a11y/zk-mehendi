import type { Metadata } from "next";
import { Playfair_Display, Poppins, Montserrat } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"]
});

const poppins = Poppins({ 
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"]
});

const montserrat = Montserrat({ 
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Best Mehendi Artist in Bangalore | ZK Mehendi Art",
  description: "ZK Mehendi Art is the premier luxury mehendi artist in Bangalore. Specializing in Bridal, Arabic, Baby Shower, and Event mehendi with home service available.",
  keywords: "Best Mehendi Artist in Bangalore, Luxury Mehendi Artist Bangalore, Professional Mehendi Artist Bangalore, Bridal Mehendi Artist Bangalore, Home Mehendi Service Bangalore, Wedding Mehendi Bangalore, Arabic Mehendi Bangalore",
  openGraph: {
    title: "Best Mehendi Artist in Bangalore | ZK Mehendi Art",
    description: "Premium Bridal, Arabic, and Luxury Mehendi in Bangalore.",
    url: "https://zkmehendiart.vercel.app",
    siteName: "ZK Mehendi Art",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Mehendi Artist in Bangalore | ZK Mehendi Art",
    description: "Premium Bridal, Arabic, and Luxury Mehendi in Bangalore.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} ${montserrat.variable}`}>
      <head>
        <link rel="canonical" href="https://zkmehendiart.vercel.app" />
      </head>
      <body className="font-body bg-background text-foreground antialiased selection:bg-zk-secondary selection:text-zk-dark">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
