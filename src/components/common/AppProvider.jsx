"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import LoadingScreen from "@/components/common/LoadingScreen";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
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

  const value = {
    isLoading,
    setIsLoading,
  };

  return (
    <AppContext.Provider value={value}>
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
};
