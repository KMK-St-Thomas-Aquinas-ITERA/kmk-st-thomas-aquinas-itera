"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function PWAManager() {
  const [isSupported, setIsSupported] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      setIsSupported(true);
      registerServiceWorker();
    }

    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream);

    // Check if PWA is installed
    const isPWAInstalled =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    setIsInstalled(isPWAInstalled);

    // Check if user has dismissed the prompt
    const dismissed = localStorage.getItem("pwa-install-dismissed") === "true";
    setIsDismissed(dismissed);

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

  async function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === "accepted") {
        console.log("User accepted the install prompt");
        setDeferredPrompt(null);
        setIsInstalled(true);
        localStorage.setItem("pwa-install-dismissed", "true");
      }
    }
  }

  function handleDismiss() {
    setIsDismissed(true);
    localStorage.setItem("pwa-install-dismissed", "true");
  }

  if (!isSupported || isInstalled || isDismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-gradient-to-br from-[#FCEDC6] to-[#FCEDC6]/90 border border-[#FC696D]/20 rounded-lg shadow-lg p-4 z-50 backdrop-blur-sm">
      {/* Tombol close di sudut kanan atas */}
      <button
        onClick={handleDismiss}
        className="absolute -top-1 -right-1 w-6 h-6 bg-[#FCEDC6] hover:bg-[#FFDF9E] text-[#261A00] rounded-full flex items-center justify-center text-sm transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#FC696D]/30 focus:ring-offset-1 z-10 cursor-pointer border border-[#FC696D]/30 shadow-sm"
        title="Tutup prompt instalasi"
        aria-label="Tutup prompt instalasi"
      >
        ✕
      </button>

      <div className="flex items-start space-x-3 relative">
        <Image
          src="/logokmk.png"
          alt="KMK ITERA"
          width={40}
          height={40}
          className="w-10 h-10 rounded-lg flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-[#261A00]">
            Pasang Aplikasi KMK ITERA
          </h3>
          <p className="text-xs text-[#261A00]/70 mt-1">
            Dapatkan akses cepat ke informasi terbaru KMK
          </p>

          {isIOS ? (
            <div className="mt-3">
              <p className="text-xs text-[#261A00]/70">
                Untuk menginstall di iOS:
              </p>
              <ol className="text-xs text-[#261A00]/70 mt-1 list-decimal list-inside">
                <li>
                  Tap tombol Share <span className="inline-block">📤</span>
                </li>
                <li>
                  Pilih &quot;Add to Home Screen&quot;{" "}
                  <span className="inline-block">➕</span>
                </li>
              </ol>
            </div>
          ) : (
            deferredPrompt && (
              <button
                onClick={handleInstallClick}
                className="mt-3 w-full bg-[#FC696D] hover:bg-[#FC696D]/90 text-white text-xs font-medium py-2 px-3 rounded-md transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Pasang Aplikasi
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
