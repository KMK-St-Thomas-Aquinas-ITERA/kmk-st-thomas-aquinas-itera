"use client";

import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import Head from "next/head";
import HeroBanner from "../../components/profil/HeroBanner";
import TabNavigation from "../../components/profil/TabNavigation";
import HistorySection from "../../components/profil/HistorySection";
import VisionSection from "../../components/profil/VisionSection";
import MissionSection from "../../components/profil/MissionSection";
import QuoteSection from "../../components/profil/QuoteSection";
const OrganizationsSection = lazy(() =>
  import("../../components/profil/organization/OrganizationsSection")
);
import { initialAnimations } from "../../utils/animations";
import ProfileStyles from "../../components/profil/profileStyles";
import anime from "animejs/lib/anime.es.js";

const ProfilePage = () => {
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const missionRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  const [activeTab, setActiveTab] = useState("history");
  const [isOrganizationVisible, setIsOrganizationVisible] = useState(false);

  useEffect(() => {
    initialAnimations();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsOrganizationVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const organizationSection = document.querySelector(".tab-content");
    if (organizationSection) {
      observer.observe(organizationSection);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (activeTab) {
      const tabElement = document.querySelector(`.tab-content-active`);
      if (tabElement) {
        tabElement.style.opacity = 0;
        setTimeout(() => {
          tabElement.style.opacity = 1;
        }, 50);
      }
    }
  }, [activeTab]);

  useEffect(() => {
    // Hero section animation
    anime({
      targets: heroRef.current,
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 1000,
    });

    // Title animation
    anime({
      targets: titleRef.current,
      translateY: [30, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 200,
    });

    // Subtitle animation
    anime({
      targets: subtitleRef.current,
      translateY: [20, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 400,
    });
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      <Head>
        <title>Profil | KMK St. Thomas Aquinas ITERA</title>
        <meta
          name="description"
          content="Profil KMK St. Thomas Aquinas ITERA"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-yellow-50">
        {/* Hero Section */}
        <div className="hero-with-tabs">
          <div className="container mx-auto px-4 py-8 md:py-12">
            <TabNavigation
              activeTab={activeTab}
              handleTabChange={handleTabChange}
            />

            <div className="tab-content mb-8 md:mb-10">
              <HistorySection
                ref={historyRef}
                isActive={activeTab === "history"}
              />

              <VisionSection
                ref={visionRef}
                isActive={activeTab === "vision"}
              />

              <MissionSection
                ref={missionRef}
                isActive={activeTab === "mission"}
              />
            </div>

            {/* Struktur Organisasi ditampilkan tanpa kondisi loading */}
            <h2
              className="section-title text-3xl md:text-4xl font-bold text-primary mb-6 md:mb-10 text-center"
              style={{ opacity: 1, transform: "translateY(0)" }}
            >
              Struktur Organisasi
            </h2>

            <div className="text-center mb-6 md:mb-10 max-w-3xl mx-auto px-4">
              <p className="text-gray-700 text-base md:text-lg">
                Kepengurusan KMK St. Thomas Aquinas dijalankan oleh
                mahasiswa-mahasiswa dengan semangat pelayanan dan dedikasi
                tinggi. Berikut adalah struktur kepengurusan organisasi kami.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="text-center py-12 bg-white rounded-xl shadow-lg p-4 md:p-8 max-w-6xl mx-auto mb-12">
                  <div
                    className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                    role="status"
                  >
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                      Loading...
                    </span>
                  </div>
                  <p className="mt-4 text-gray-600">
                    Memuat struktur organisasi...
                  </p>
                </div>
              }
            >
              {isOrganizationVisible && <OrganizationsSection />}
            </Suspense>

            <QuoteSection
              quote="Iman dan ilmu pengetahuan seperti dua sayap yang memungkinkan kita terbang menuju kebenaran."
              author="St. Thomas Aquinas"
            />
          </div>
        </div>
      </div>

      <style jsx global>
        {ProfileStyles}
      </style>
    </>
  );
};

export default ProfilePage;
