"use client";

import { usePathname } from 'next/navigation';
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import ButtonBringToTop from "@/components/button/BringToTop";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAdminPage = pathname.startsWith('/admin');
  const isLoginPage = pathname === '/login';
  const showNavAndFooter = !isAdminPage && !isLoginPage;
  const mainContentClass = showNavAndFooter 
    ? "mt-14 sm:mt-16 md:mt-20 flex-grow"
    : "flex-grow";

  return (
    <div className="flex flex-col justify-between min-h-screen">
      {showNavAndFooter && <Navbar />}
      
      <main className={mainContentClass}>
        {children}
        <ButtonBringToTop />
      </main>

      {showNavAndFooter && <Footer />}
    </div>
  );
}