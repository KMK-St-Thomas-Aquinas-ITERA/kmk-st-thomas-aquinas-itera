"use client";

import { createContext, useContext, useEffect, useState } from "react";
import LoadingScreen from "../loadingScreen/LoadingScreen";

const AppContext = createContext(null);

export const useApp = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
};

export default function AppProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);

  useEffect(() => {
    const hasSeenLoading = sessionStorage.getItem("hasSeenLoading");

    if (hasSeenLoading) {
      setIsLoading(false);
      setIsAnimationComplete(true);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("hasSeenLoading", "true");

      setTimeout(() => {
        setIsAnimationComplete(true);
      }, 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AppContext.Provider
      value={{ isLoading, setIsLoading, isAnimationComplete }}
    >
      {!isAnimationComplete && (
        <div
          className={`fixed inset-0 z-[9999] transition-opacity duration-500 ${
            isLoading ? "opacity-100" : "opacity-0"
          }`}
        >
          <LoadingScreen />
        </div>
      )}
      {children}
    </AppContext.Provider>
  );
}
