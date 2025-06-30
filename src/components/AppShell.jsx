"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ButtonBringToTop from "@/components/button/BringToTop";
import LoadingScreen from "./loadingScreen/LoadingScreen";
import { AppProvider, useApp } from "./appProvider/AppProvider";
import RenunganButton from "./renunganbutton/renunganbutton";

const AppContent = ({ children }) => {
  const { isLoading } = useApp();

  return (
    <>
      {isLoading && <LoadingScreen />}
      <div
        className={`transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/login";
  const showNavAndFooter = !isAdminPage && !isLoginPage;
  const mainContentClass = showNavAndFooter
    ? "mt-14 sm:mt-16 md:mt-20 flex-grow"
    : "flex-grow";

  return (
    <AppProvider>
      <div className="flex flex-col justify-between min-h-screen">
        {showNavAndFooter && <Navbar />}
        <main className={mainContentClass}>
          {children}
          <ButtonBringToTop />
          <RenunganButton />
        </main>
        {showNavAndFooter && <Footer />}
      </div>
    </AppProvider>
  );
}
