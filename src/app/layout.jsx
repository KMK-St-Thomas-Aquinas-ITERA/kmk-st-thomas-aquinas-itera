import { Inter, Rubik, Poppins } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import AppProvider from "@/components/appProvider/AppProvider";
import AppShell from "@/components/AppShell";
import { AuthProvider } from "@/context/AuthContext";
import Head from 'next/head';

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
  metadataBase: new URL("https://kmk-st-thomas-aquinas-itera.vercel.app"),
  title: "KMK St. Thomas Aquinas ITERA",
  description:
    "Website resmi KMK St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan.",
  keywords:
    "KMK, ITERA, St. Thomas Aquinas, Mahasiswa Katolik, UKM, Institut Teknologi Sumatera",
  verification: {
    google: "KfBywNqdBS_q4GGqGPDkoJ5TXOm1D1_Z3eijltNKdJU",
  },
  openGraph: {
    title: "KMK St. Thomas Aquinas ITERA",
    description:
      "Website resmi KMK St. Thomas Aquinas Institut Teknologi Sumatera",
    images: [
      {
        url: "logokmk.png",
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
      <Head>
        <meta
          name="google-site-verification"
          content="KfBywNqdBS_q4GGqGPDkoJ5TXOm1D1_Z3eijltNKdJU"
        />
      </Head>
      <body
        className={`${inter.variable} ${rubik.variable} ${poppins.variable} font-sans`}
      >
        <AuthProvider>
          <AppProvider>
            <AppShell>{children}</AppShell>
          </AppProvider>
        </AuthProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
