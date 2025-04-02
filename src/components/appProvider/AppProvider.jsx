"use client";

import { createContext, useContext, useEffect, useState, useRef } from "react";
import anime from "animejs/lib/anime.es.js";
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

// Custom AnimatePresence replacement using Anime.js
const CustomAnimatePresence = ({ children, show }) => {
  const elementRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(show);
  
  useEffect(() => {
    // When show changes to true, immediately render the element
    if (show) {
      setShouldRender(true);
    }
    
    // When show changes to false, animate out then remove from DOM
    if (!show && shouldRender && elementRef.current) {
      const animation = anime({
        targets: elementRef.current,
        opacity: [1, 0],
        duration: 500,
        easing: 'easeOutQuad',
        complete: () => {
          setShouldRender(false);
        }
      });
      
      return () => animation.pause();
    }
  }, [show, shouldRender]);
  
  // When first rendered and show is true, animate in
  useEffect(() => {
    if (show && shouldRender && elementRef.current) {
      anime({
        targets: elementRef.current,
        opacity: [0, 1],
        duration: 500,
        easing: 'easeInQuad'
      });
    }
  }, [shouldRender, show]);
  
  if (!shouldRender) return null;
  
  return (
    <div ref={elementRef} style={{ opacity: show ? 1 : 0 }}>
      {children}
    </div>
  );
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
      <CustomAnimatePresence show={isLoading}>
        {isLoading && <LoadingScreen />}
      </CustomAnimatePresence>
      {children}
    </AppContext.Provider>
  );
}
