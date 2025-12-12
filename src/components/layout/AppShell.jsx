"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ButtonBringToTop from "@/components/common/BringToTop";
import LoadingScreen from "@/components/common/LoadingScreen";
import { AppProvider, useApp } from "@/components/common/AppProvider";
import RenunganButton from "@/components/common/RenunganButton";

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
