"use client";

import React, { useEffect, useRef, useState, lazy, Suspense, useCallback } from "react";
import Image from "next/image";
import HistorySection from "@/components/features/profil/HistorySection";
import VisionMissionSection from "@/components/features/profil/VisionMissionSection";
const OrganizationsSection = lazy(() =>
  import("@/components/features/profil/organization/OrganizationsSection")
);
import PeriodToggle from "@/components/features/profil/PeriodToggle";
import { generateSlug } from "@/lib/utils/seoHelpers";
import { boardMembers20252026 } from "@/lib/data/board-members/boardMembers20252026";
import {
  initialAnimations,
  setupScrollAnimations,
  enhanceHoverEffects,
} from "@/lib/utils/animations";
import ProfileStyles from "@/lib/utils/profileStyles";
import anime from "animejs/lib/anime.es.js";


export default function ProfilePage() {
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const [isOrganizationVisible, setIsOrganizationVisible] = useState(false);
  const [activePeriod, setActivePeriod] = useState("2025-2026");

  const handlePeriodChange = useCallback((period) => {
    setActivePeriod(period);
  }, []);

  useEffect(() => {
    initialAnimations();
    const scrollObserver = setupScrollAnimations();
    setTimeout(() => {
      enhanceHoverEffects();
    }, 1000);

    // Animasi untuk judul dan subtitle
    anime({
      targets: titleRef.current,
      translateY: [30, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 200,
    });

    anime({
      targets: subtitleRef.current,
      translateY: [20, 0],
      opacity: [0, 1],
      easing: "easeOutExpo",
      duration: 800,
      delay: 400,
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsOrganizationVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const organizationSection = document.querySelector(".organization-section");
    if (organizationSection) {
      observer.observe(organizationSection);
    }

    return () => {
      observer.disconnect();
      scrollObserver.disconnect();
    };
  }, []);

  // Build lightweight Person JSON-LD for active executive board only (~2 KB instead of 154 KB)
  const BASE_URL = "https://kmk.ukm.itera.ac.id";
  const collectCoreBoard = (board) => {
    if (!board) return [];
    const collected = [];
    const pushMember = (m) => {
      if (!m || !m.name) return;
      collected.push({
        name: m.name,
        position: m.position,
        photo: m.photo,
      });
    };
    pushMember(board.chairman);
    pushMember(board.secretary_general);
    (board.core_team || []).forEach(pushMember);
    return collected;
  };
  const uniquePeople = collectCoreBoard(boardMembers20252026);
  const peopleLD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: uniquePeople.map((person, idx) => {
      const slug = generateSlug(person.name);
      const fullUrl = `${BASE_URL}/profil/#person-${slug}`;
      const image = person.photo
        ? `${BASE_URL}${person.photo}`
        : `${BASE_URL}/default-avatar.jpg`;
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Person",
          "@id": fullUrl,
          name: person.name,
          jobTitle: person.position,
          url: fullUrl,
          image,
          memberOf: { "@id": "https://kmk.ukm.itera.ac.id/#organization" },
        },
      };
    }),
  };

  const organizationMembersLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://kmk.ukm.itera.ac.id/#organization",
    hasMember: (peopleLD.itemListElement || []).map((li) => ({
      "@id": li.item["@id"],
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationMembersLD),
        }}
      />

      <div className="min-h-screen bg-white">
        <div className="relative mt-4 md:mt-2 h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
          <Image
            src="/comp-bg-profil.webp"
            alt="Background Profil KMK St. Thomas Aquinas"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />

          <div className="absolute inset-0 bg-[#1A1206]/55" />

          <div className="relative z-10 h-full flex items-center justify-center px-4">
            <div className="container mx-auto text-center">
              <div className="max-w-3xl mx-auto">
                <div ref={titleRef}>
                  <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-semibold text-[#FFF8EB] mb-3 sm:mb-4 leading-tight">
                    Profil
                    <span className="block mt-1">
                      KMK St. Thomas Aquinas
                    </span>
                  </h1>
                  <div className="h-[2px] w-14 sm:w-20 bg-[#E8D5A3] mx-auto mb-4 sm:mb-5" />
                </div>

                <div ref={subtitleRef}>
                  <p className="text-sm sm:text-base md:text-lg text-[#FFF8EB]/90 max-w-2xl mx-auto leading-relaxed px-4 text-pretty">
                    Unit Kegiatan Mahasiswa Katolik{" "}
                    <span className="block sm:inline">
                      Institut Teknologi Sumatera
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-10">
          <div className="mb-12 sm:mb-16 md:mb-20">
            <HistorySection ref={historyRef} />
          </div>

          <div className="mb-12 sm:mb-16 md:mb-20">
            <VisionMissionSection ref={visionRef} />
          </div>

          {/* ===== SECTION ORGANIGRAM ===== */}
          <div className="mb-12 sm:mb-16 md:mb-20 organization-section max-w-7xl mx-auto">
            <h2
              className="section-title text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2 sm:mb-4 text-center px-4"
              style={{ opacity: 1, transform: "translateY(0)" }}
            >
              Struktur Organisasi
            </h2>

            <div className="mb-2 sm:mb-4 text-center flex justify-center w-full">
              <Suspense fallback={<div className="h-20" />}>
                <PeriodToggle
                  activePeriod={activePeriod}
                  handlePeriodChange={handlePeriodChange}
                  periods={[
                    { id: "2019-2020", label: "Periode 2019/2020" },
                    { id: "2020-2021", label: "Periode 2020/2021" },
                    { id: "2022-2023", label: "Periode 2022/2023" },
                    { id: "2023-2024", label: "Periode 2023/2024" },
                    { id: "2024-2025", label: "Periode 2024/2025" },
                    { id: "2025-2026", label: "Periode 2025/2026" },
                  ]}
                />
              </Suspense>
            </div>

            <div className="bg-white rounded-[2rem] shadow-sm px-4 sm:px-6 md:px-8 pb-8 pt-0 max-w-6xl mx-auto mt-6 sm:mt-8">
              <Suspense
                fallback={
                <div className="text-center py-8 sm:py-12">
                  <div
                    className="inline-block h-6 w-6 sm:h-8 sm:w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                    role="status"
                  >
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                      Loading...
                    </span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base">
                    Memuat struktur organisasi...
                  </p>
                </div>
              }
            >
              {isOrganizationVisible && (
                <OrganizationsSection activePeriod={activePeriod} />
              )}
              </Suspense>
            </div>
          </div>
          {/* ===== END SECTION ORGANIGRAM ===== */}

        </div>
      </div>

      <style jsx global>
        {ProfileStyles}
      </style>
    </>
  );
}