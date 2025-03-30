"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import LoadingScreen from "../loadingScreen/LoadingScreen";

// Create context
const AppContext = createContext(null);

// Hook to use the app context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export default function AppProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let contentLoaded = false;
    let timerFinished = false;

    // Cek konten selesai dimuat
    window.onload = () => {
      contentLoaded = true;
      if (timerFinished) setIsLoading(false);
    };

    // Minimal waktu tampil
    setTimeout(() => {
      timerFinished = true;
      if (contentLoaded) setIsLoading(false);
    }, 2000); // Waktu minimal 2 detik

    // Simpan flag di session storage
    setTimeout(() => {
      sessionStorage.setItem("hasSeenLoading", "true");
    }, 2000);

    return () => {
      // Cleanup jika komponen unmount sebelum loading selesai
      contentLoaded = true;
      timerFinished = true;
    };
  }, []);

  return (
    <AppContext.Provider value={{ isLoading, setIsLoading }}>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>
      {children}
    </AppContext.Provider>
  );
}
