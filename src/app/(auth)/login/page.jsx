"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/config/firebase";
import Image from "next/image";
import { LogIn, KeyRound, AtSign, AlertCircle } from "lucide-react";
import anime from "animejs";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const containerRef = useRef(null);
  const leftPanelRef = useRef(null);
  const formElementsRef = useRef([]);

  useEffect(() => {
    const tl = anime.timeline({
      easing: "easeOutExpo",
      duration: 1000,
    });

    tl.add({
      targets: containerRef.current,
      opacity: [0, 1],
      scale: [0.95, 1],
    })
      .add(
        {
          targets: leftPanelRef.current,
          translateX: ["-100%", "0"],
          opacity: [0, 1],
        },
        "-=800"
      )
      .add(
        {
          targets: formElementsRef.current,
          translateY: [30, 0],
          opacity: [0, 1],
          delay: anime.stagger(100),
        },
        "-=800"
      );
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/admin");
    } catch (err) {
      setError("Email atau password salah. Silakan coba lagi.");
      // Animasi shake saat error
      anime({
        targets: containerRef.current,
        translateX: [-10, 10, -5, 5, 0],
        duration: 500,
        easing: "easeInOutSine",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-50 via-red-50 to-yellow-100 p-4 font-poppins">
      <div
        ref={containerRef}
        className="w-full max-w-4xl flex rounded-2xl shadow-2xl overflow-hidden bg-white"
        style={{ opacity: 0 }}
      >
        {/* Panel Kiri (Dekoratif) */}
        <div
          ref={leftPanelRef}
          className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#8B2E2F] to-[#AD7E2D] p-12 flex-col justify-between text-white relative overflow-hidden"
        >
          <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/10 rounded-full"></div>
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full"></div>

          <div className="z-10">
            <Image
              src="/logokmk.png"
              width={64}
              height={64}
              alt="Logo KMK"
              className="rounded-full shadow-lg"
            />
            <h2 className="text-3xl font-bold mt-6 leading-tight">
              Keluarga Mahasiswa Katolik
            </h2>
            <p className="mt-2 opacity-80 text-lg">St. Thomas Aquinas ITERA</p>
          </div>
          <p className="text-sm italic opacity-70 z-10">
            "Iman dan akal adalah seperti dua sayap yang membawa roh manusia
            merenungkan kebenaran."
          </p>
        </div>

        {/* Panel Kanan (Form) */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center">
          <div className="w-full max-w-sm mx-auto">
            <div
              ref={(el) => (formElementsRef.current[0] = el)}
              style={{ opacity: 0 }}
            >
              <h1 className="text-3xl font-bold text-gray-900">Login</h1>
              <p className="text-gray-600 mt-2 mb-8">
                Silakan masuk untuk mengakses dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div
                ref={(el) => (formElementsRef.current[1] = el)}
                style={{ opacity: 0 }}
              >
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700"
                >
                  Email
                </label>
                <div className="relative mt-1">
                  <AtSign
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>
              </div>
              <div
                ref={(el) => (formElementsRef.current[2] = el)}
                style={{ opacity: 0 }}
              >
                <label
                  htmlFor="password-login"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <div className="relative mt-1">
                  <KeyRound
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    id="password-login"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <div
                ref={(el) => (formElementsRef.current[3] = el)}
                style={{ opacity: 0 }}
              >
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-red-400 transition-all duration-300 transform hover:scale-105"
                >
                  {isLoading ? (
                    "Memproses..."
                  ) : (
                    <>
                      <LogIn size={18} className="mr-2" />
                      Login
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
