import Navbar from "@/components/navbar/Navbar";
import { Inter, Rubik, Poppins } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import {Analytics} from "@vercel/analytics/next";
import Footer from "@/components/footer/Footer";
import AppProvider from "@/components/appProvider/AppProvider";
import ButtonBringToTop from "@/components/button/BringToTop";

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
  title: "KMK St. Thomas Aquinas ITERA",
  description: "Website KMK St. Thomas Aquinas ITERA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
        </AppProvider>
        <SpeedInsights />
        <Analytics/>
      </body>
    </html>
  );
}
