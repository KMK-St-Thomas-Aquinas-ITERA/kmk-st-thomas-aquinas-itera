// src/app/layout.jsx - Updated with Popup
import Navbar from "@/components/navbar/Navbar";
import { Inter, Rubik, Poppins } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import Footer from "@/components/footer/Footer";
import AppProvider from "@/components/appProvider/AppProvider";
import ButtonBringToTop from "@/components/button/BringToTop";
import NewFeaturePopup from "@/components/popup/NewFeaturePopup";

// Optimisasi font dengan meload subset yang dibutuhkan saja
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const rubik = Rubik({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-rubik",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://kmk-st-thomas-aquinas.vercel.app'),
  title: "KMK St. Thomas Aquinas ITERA",
  description: "Website resmi KMK St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan.",
  keywords: "KMK, ITERA, St. Thomas Aquinas, Mahasiswa Katolik, UKM, Institut Teknologi Sumatera",
  openGraph: {
    title: "KMK St. Thomas Aquinas ITERA",
    description: "Website resmi KMK St. Thomas Aquinas Institut Teknologi Sumatera",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "KMK St. Thomas Aquinas ITERA",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} ${rubik.variable} ${poppins.variable} font-sans`}
      >
        <AppProvider>
          <div className="flex flex-col justify-between min-h-screen">
            <Navbar />
            <div className="mt-14 sm:mt-16 md:mt-20 flex-grow">
              {children}
              <ButtonBringToTop />
            </div>
            <Footer />
          </div>
          
          {/* Popup Fitur Baru */}
          <NewFeaturePopup />
        </AppProvider>
        <SpeedInsights />
        <Analytics/>
      </body>
    </html>
  );
}