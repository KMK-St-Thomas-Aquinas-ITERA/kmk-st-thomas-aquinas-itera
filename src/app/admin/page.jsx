"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { db } from "@/config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/config/firebase";
import { useRouter } from "next/navigation";
import LaguMisaManagement from "@/components/features/admin/LaguMisaManagement";
import EventManagement from "@/components/features/admin/EventManagement";
import TestimonialManagement from "@/components/features/admin/TestimonialManagement";
import UpdateCalendarSection from "@/components/features/admin/UpdateCalendarSection";
import UpdateRenunganSection from "@/components/features/admin/UpdateRenunganSection";
import UpcomingEventsManagement from "@/components/features/admin/UpcomingEventsManagement";
import ArticleManagement from "@/components/features/admin/ArticleManagement";
import KumpulanDoaManagement from "@/components/features/admin/KumpulanDoaManagement";
import {
  BookText,
  CalendarHeart,
  Music,
  GanttChartSquare,
  MessageSquareQuote,
  ExternalLink,
  LogOut,
  ChevronDown,
  Calendar,
  Newspaper,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("lagu");
  const [stats, setStats] = useState({
    laguCount: 0,
    eventCount: 0,
    testimonialCount: 0,
    articleCount: 0,
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Gagal logout:", error);
      alert("Gagal untuk logout.");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      const laguSnapshot = await getDocs(collection(db, "lagu-misa"));
      const eventSnapshot = await getDocs(collection(db, "events"));
      const testimonialSnapshot = await getDocs(collection(db, "testimonials"));
      const articleSnapshot = await getDocs(collection(db, "articles"));
      setStats({
        laguCount: laguSnapshot.size,
        eventCount: eventSnapshot.size,
        testimonialCount: testimonialSnapshot.size,
        articleCount: articleSnapshot.size,
      });
    };
    fetchStats();
  }, [activeTab]);

  return (
    <div className="bg-yellow-20 min-h-screen">
      <header className="bg-gradient-to-r from-[#FCEDC6] to-[#FCEDC6]/90 shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <Image
                src="/logokmk.png"
                width={56}
                height={56}
                alt="Logo KMK"
                className="w-12 h-12 sm:w-14 sm:h-14"
              />
              <div className="h-10 sm:h-12 w-0.5 bg-gradient-to-b from-[#FC696D]/80 via-[#FC696D] to-[#FC696D]/60 rounded-full"></div>
              <div>
                <p className="font-rubik text-sm sm:text-base md:text-lg font-bold text-[#261A00]">
                  KMK St. Thomas Aquinas
                </p>
                <div className="h-0.5 w-20 sm:w-24 bg-[#FC696D] rounded-full my-0.5"></div>
                <p className="font-rubik text-xs sm:text-sm font-medium text-[#261A00]/90">
                  Institut Teknologi Sumatera
                </p>
              </div>
              <div className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-md ml-4 hidden lg:block">
                ADMIN DASHBOARD
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-medium text-[#261A00] bg-white/50 rounded-lg hover:bg-white/80 transition-colors flex items-center gap-2 shadow-sm border border-black/5"
              >
                <ExternalLink size={16} />
                <span className="hidden sm:inline">Lihat Situs</span>
              </a>

              {user && (
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="relative w-10 h-10">
                      <Image
                        src="/logokmk.png"
                        fill
                        className="rounded-full object-cover"
                        alt="Admin Avatar"
                      />
                    </div>
                    <div className="text-left hidden md:block">
                      <p className="font-semibold text-sm text-gray-800">
                        {user.displayName || user.email}
                      </p>
                      <p className="text-xs text-gray-500">Administrator</p>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-gray-500 transition-transform ${
                        isProfileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-xl py-1 z-40 border animate-fadeIn">
                      <div className="px-4 py-3">
                        <p className="text-sm font-semibold">
                          {user?.displayName || "Admin"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user?.email}
                        </p>
                      </div>
                      <div className="border-t border-gray-100"></div>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#FC696D] flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Lagu Misa
              </p>
              <p className="text-3xl font-bold text-[#261A00]">
                {stats.laguCount}
              </p>
            </div>
            <Music size={32} className="text-[#FC696D]/50" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Event</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.eventCount}
              </p>
            </div>
            <CalendarHeart size={32} className="text-blue-500/50" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Testimoni
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.testimonialCount}
              </p>
            </div>
            <MessageSquareQuote size={32} className="text-green-500/50" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Berita</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.articleCount}
              </p>
            </div>
            <Newspaper size={32} className="text-purple-500/50" />
          </div>
        </div>

        <div className="mb-6 border-b border-gray-200">
          <nav className="flex -mb-px space-x-6 sm:space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("lagu")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "lagu"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <BookText size={16} />
              <span>Lagu Misa</span>
            </button>
            <button
              onClick={() => setActiveTab("event")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "event"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <GanttChartSquare size={16} />
              <span>Event</span>
            </button>
            <button
              onClick={() => setActiveTab("testimonial")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "testimonial"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <MessageSquareQuote size={16} />
              <span>Testimoni</span>
            </button>
            <button
              onClick={() => setActiveTab("kalender")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "kalender"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <Calendar size={16} />
              <span>Kalender Liturgi</span>
            </button>
            <button
              onClick={() => setActiveTab("renungan")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "renungan"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <BookText size={16} />
              <span>Renungan Harian</span>
            </button>
            <button
              onClick={() => setActiveTab("berita")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "berita"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <Newspaper size={16} />
              <span>Berita & Artikel</span>
            </button>
            <button
              onClick={() => setActiveTab("upcoming")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "upcoming"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <CalendarHeart size={16} />
              <span>Acara Mendatang</span>
            </button>
            <button
              onClick={() => setActiveTab("doa")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm cursor-pointer ${
                activeTab === "doa"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <BookText size={16} />
              <span>Kumpulan Doa</span>
            </button>
          </nav>
        </div>

        <div className="mt-8">
          {activeTab === "lagu" && <LaguMisaManagement />}
          {activeTab === "event" && <EventManagement />}
          {activeTab === "testimonial" && <TestimonialManagement />}
          {activeTab === "kalender" && <UpdateCalendarSection />}
          {activeTab === "renungan" && <UpdateRenunganSection />}
          {activeTab === "berita" && <ArticleManagement />}
          {activeTab === "upcoming" && <UpcomingEventsManagement />}
          {activeTab === "doa" && <KumpulanDoaManagement />}
        </div>
      </main>
    </div>
  );
}
