// components/AppProvider.jsx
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
  
  // Set loading to false after the component mounts and animations complete
  useEffect(() => {
    // Check for a session flag to avoid showing loading on every refresh
    const hasSeenLoading = sessionStorage.getItem("hasSeenLoading");
    
    if (hasSeenLoading) {
      setIsLoading(false);
      return;
    }
    
    // Show loading screen for 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Set a session flag
      sessionStorage.setItem("hasSeenLoading", "true");
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <AppContext.Provider value={{ isLoading, setIsLoading }}>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>
      {children}
    </AppContext.Provider>
  );
}