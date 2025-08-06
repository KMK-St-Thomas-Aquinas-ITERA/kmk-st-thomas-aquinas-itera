"use client";

import { useState, useEffect } from "react";

export default function PWAManager({ triggerInstall, onInstallComplete }) {
  const [isSupported, setIsSupported] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      setIsSupported(true);
      registerServiceWorker();
    }

    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream);
    setIsInstalled(window.matchMedia("(display-mode: standalone)").matches);

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  useEffect(() => {
    if (triggerInstall) {
      handleInstallClick();
    }

    async function handleInstallClick() {
      if (isIOS) {
        // Show iOS instructions via alert or console
        alert(
          "Untuk menginstall di iOS:\n\n1. Tap tombol Share 📤\n2. Pilih 'Add to Home Screen' ➕"
        );
        onInstallComplete?.();
        return;
      }

      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === "accepted") {
          console.log("User accepted the install prompt");
          setDeferredPrompt(null);
          setIsInstalled(true);
        } else {
          console.log("User dismissed the install prompt");
        }

        onInstallComplete?.();
      } else {
        // No install prompt available
        alert(
          "Aplikasi PWA sudah terinstall atau browser tidak mendukung instalasi PWA."
        );
        onInstallComplete?.();
      }
    }
  }, [triggerInstall, isIOS, deferredPrompt, onInstallComplete]);

  async function registerServiceWorker() {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
        updateViaCache: "none",
      });

      console.log("Service Worker registered successfully:", registration);

      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              if (
                confirm(
                  "Update tersedia! Refresh halaman untuk mendapatkan versi terbaru?"
                )
              ) {
                window.location.reload();
              }
            }
          });
        }
      });
    } catch (error) {
      console.error("Service Worker registration failed:", error);
    }
  }

  // This component doesn't render any UI
  return null;
}
