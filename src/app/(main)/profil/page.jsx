"use client";

import React, { useEffect, useRef, useState, lazy, Suspense, useCallback } from "react";
import Head from "next/head";
import Image from "next/image";
import HistorySection from "@/components/features/profil/HistorySection";
import VisionMissionSection from "@/components/features/profil/VisionMissionSection";
const OrganizationsSection = lazy(() =>
  import("@/components/features/profil/organization/OrganizationsSection")
);
import PeriodToggle from "@/components/features/profil/PeriodToggle";
import { generateSlug } from "@/lib/utils/seoHelpers";
import { boardMembers20252026 } from "@/lib/data/board-members/boardMembers20252026";
import { boardMembers20242025 } from "@/lib/data/board-members/boardMembers20242025";
import { boardMembers20232024 } from "@/lib/data/board-members/boardMembers20232024";
import { boardMembers20222023 } from "@/lib/data/board-members/boardMembers20222023";
import { boardMembers20202021 } from "@/lib/data/board-members/boardMembers20202021";
import { boardMembers20192020 } from "@/lib/data/board-members/boardMembers20192020";
import {
  initialAnimations,
  setupScrollAnimations,
  enhanceHoverEffects,
} from "@/lib/utils/animations";
import ProfileStyles from "@/lib/utils/profileStyles";
import anime from "animejs/lib/anime.es.js";

const TORN_PATH =
  "M0,28 L0,14 Q15,4 30,12 Q45,20 60,8 Q75,0 90,10 Q105,18 120,6 Q135,0 150,11 Q165,20 180,7 Q195,0 210,12 Q225,22 240,9 Q255,2 270,13 Q285,22 300,8 Q315,0 330,11 Q345,20 360,6 Q375,0 390,12 Q405,22 420,7 Q435,0 450,13 Q465,22 480,8 Q495,0 510,12 Q525,22 540,7 Q555,0 570,11 Q585,20 600,6 Q615,0 630,13 Q645,22 660,8 Q675,0 690,12 Q705,22 720,7 Q735,0 750,11 Q765,20 780,6 Q795,0 810,13 Q825,22 840,8 Q855,0 870,12 Q885,22 900,7 Q915,0 930,11 Q945,20 960,6 Q975,0 990,13 Q1005,22 1020,8 Q1035,0 1050,12 Q1065,22 1080,7 Q1095,0 1110,11 Q1125,20 1140,6 Q1155,0 1170,13 Q1185,22 1200,10 L1200,28 Z";

const scrollStyles = `
  .scroll-outer {
    position: relative;
    padding: 30px 0 60px;
    margin: 0 8px;
  }
  @media (min-width: 640px) {
    .scroll-outer { margin: 0 16px; }
  }
  @media (min-width: 1024px) {
    .scroll-outer { margin: 0 32px; }
  }
  .scroll-content {
    background: #f5ead0;
    background-image:
      radial-gradient(ellipse at 0% 50%, rgba(180,140,40,0.08) 0%, transparent 40%),
      radial-gradient(ellipse at 100% 50%, rgba(180,140,40,0.08) 0%, transparent 40%);
    padding: 8px 16px;
    position: relative;
    box-shadow:
      inset 6px 0 16px rgba(140,100,10,0.13),
      inset -6px 0 16px rgba(140,100,10,0.13);
  }
  @media (min-width: 640px) {
    .scroll-content { padding: 8px 32px; }
  }
  @media (min-width: 1024px) {
    .scroll-content { padding: 8px 48px; }
  }
  .scroll-content::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-image: repeating-linear-gradient(
      0deg, transparent, transparent 28px,
      rgba(160,120,20,0.04) 28px, rgba(160,120,20,0.04) 29px
    );
    pointer-events: none;
  }
  .torn-edge {
    width: 100%;
    overflow: hidden;
    line-height: 0;
    position: relative;
    z-index: 2;
    font-size: 0;
  }
  .torn-edge.top { margin-bottom: -2px; }
  .torn-edge.bot { margin-top: -2px; transform: scaleY(-1); }
  .torn-edge svg {
    display: block;
    width: 100%;
    /* mobile: tinggi lebih besar supaya ujung path tidak keliatan */
    height: 48px;
  }
  @media (min-width: 640px) {
    .torn-edge svg { height: 36px; }
  }
  @media (min-width: 1024px) {
    .torn-edge svg { height: 28px; }
  }
  .roller {
    position: absolute;
    left: -12px;
    right: -12px;
    height: 48px;
    z-index: 10;
    border-radius: 24px;
    box-shadow:
      0 5px 14px rgba(140,100,10,0.22),
      0 2px 4px rgba(140,100,10,0.12),
      inset 0 2px 4px rgba(255,248,210,0.30),
      inset 0 -4px 8px rgba(140,100,10,0.22);
    background: linear-gradient(to bottom,
      #f0e098 0%,
      #f7ebb0 10%,
      #e8d070 26%,
      #d4b040 50%,
      #b88c20 72%,
      #8a6510 88%,
      #5e4208 100%
    );
  }
  @media (min-width: 640px) {
    .roller {
      left: -20px;
      right: -20px;
      height: 56px;
      border-radius: 28px;
    }
  }
  @media (min-width: 1024px) {
    .roller {
      left: -32px;
      right: -32px;
      height: 64px;
      border-radius: 32px;
    }
  }
  .roller.top { top: 10px; }
  .roller.bot { bottom: 20px; }
  .roller::before, .roller::after {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 36px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(to bottom,
      #f2e4a8 0%,
      #f8efbc 16%,
      #ddc048 44%,
      #b08a1c 68%,
      #6e4a0a 88%,
      #3e2a06 100%
    );
    box-shadow: 2px 0 8px rgba(0,0,0,0.18), inset 0 2px 4px rgba(255,245,190,0.45), inset 0 -3px 6px rgba(80,50,5,0.32);
    z-index: 11;
  }
  @media (min-width: 640px) {
    .roller::before, .roller::after {
      width: 44px;
      height: 72px;
    }
  }
  @media (min-width: 1024px) {
    .roller::before, .roller::after {
      width: 50px;
      height: 82px;
    }
  }
  .roller::before { left: -14px; }
  .roller::after  { right: -14px; }
  @media (min-width: 640px) {
    .roller::before { left: -16px; }
    .roller::after  { right: -16px; }
  }
  @media (min-width: 1024px) {
    .roller::before { left: -18px; }
    .roller::after  { right: -18px; }
  }
  .roller-shine {
    position: absolute;
    top: 7px;
    left: 40px;
    right: 40px;
    height: 5px;
    border-radius: 4px;
    background: rgba(255,252,225,0.18);
    pointer-events: none;
  }
  @media (min-width: 640px) {
    .roller-shine { left: 48px; right: 48px; top: 8px; height: 6px; }
  }
  @media (min-width: 1024px) {
    .roller-shine { left: 56px; right: 56px; top: 9px; }
  }
  .roller-ring {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 7px;
    height: 38px;
    border-radius: 4px;
    background: linear-gradient(to bottom, #eed868, #c09828, #7a5410);
    box-shadow: inset 0 1px 2px rgba(255,245,160,0.4);
  }
  @media (min-width: 640px) {
    .roller-ring { width: 8px; height: 44px; }
  }
  @media (min-width: 1024px) {
    .roller-ring { width: 9px; height: 50px; }
  }
  .roller-ring.l { left: 18px; }
  .roller-ring.r { right: 18px; }
  @media (min-width: 640px) {
    .roller-ring.l { left: 22px; }
    .roller-ring.r { right: 22px; }
  }
  @media (min-width: 1024px) {
    .roller-ring.l { left: 26px; }
    .roller-ring.r { right: 26px; }
  }
`;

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

  // Build Person JSON-LD synchronously for SSR
  const BASE_URL = "https://www.kmkitera.com";
  const collectPeopleFromBoard = (board) => {
    if (!board) return [];
    const collected = [];
    const pushMember = (m) => {
      if (!m || !m.name) return;
      collected.push({
        name: m.name,
        position: m.position,
        photo: m.photo,
        instagram: m.instagram,
      });
    };
    pushMember(board.chairman);
    pushMember(board.secretary_general);
    (board.core_team || []).forEach(pushMember);
    (board.departments || []).forEach((dept) => {
      pushMember(dept.head);
      if (dept.secretary) pushMember(dept.secretary);
      (dept.staff || []).forEach(pushMember);
      (dept.divisions || []).forEach((div) => {
        pushMember(div.head);
        (div.staff || []).forEach(pushMember);
      });
    });
    return collected;
  };
  const allBoards = [
    boardMembers20252026,
    boardMembers20242025,
    boardMembers20232024,
    boardMembers20222023,
    boardMembers20202021,
    boardMembers20192020,
  ];
  const map = new Map();
  allBoards.forEach((board) => {
    collectPeopleFromBoard(board).forEach((p) => {
      map.set(p.name, p);
    });
  });
  const uniquePeople = Array.from(map.values());
  const peopleLD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: uniquePeople.map((person, idx) => {
      const slug = generateSlug(person.name);
      const fullUrl = `${BASE_URL}/profil#person-${slug}`;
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
          memberOf: { "@id": "https://www.kmkitera.com/profil" },
        },
      };
    }),
  };

  const organizationMembersLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.kmkitera.com/profil",
    hasMember: (peopleLD.itemListElement || []).map((li) => ({
      "@id": li.item["@id"],
    })),
  };

  return (
    <>
      <Head>
        <title>Profil | KMK St. Thomas Aquinas ITERA</title>
        <meta
          name="description"
          content="Profil KMK St. Thomas Aquinas ITERA"
        />
        {/* Keywords include member names and roles for better discoverability */}
        <meta
          name="keywords"
          content={peopleLD.itemListElement
            .map((li) => `${li.item.name}, ${li.item.jobTitle}`)
            .join(", ")}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Person list JSON-LD to help Google understand members and roles */}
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
      </Head>

      <div className="min-h-screen bg-white">
        <div className="relative mt-4 md:mt-2 h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
          <Image
            src="/comp-bg-profil.webp"
            alt="Background Profil KMK St. Thomas Aquinas"
            fill
            className="object-cover filter opacity-75"
            sizes="100vw"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#fcedc6]/35 via-[#261A00]/61 to-[#fcedc6]/35"></div>
          <div className="absolute inset-0 bg-black/25"></div>

          <div className="absolute inset-0 opacity-20 hidden sm:block">
            <div className="absolute top-10 right-10 w-32 h-32 border-2 border-white/30 rounded-full"></div>
            <div className="absolute bottom-20 left-10 w-24 h-24 border-2 border-white/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/25 rounded-lg rotate-45"></div>
            <div className="absolute bottom-1/3 right-1/4 w-20 h-20 border border-white/15 rounded-lg rotate-12"></div>
          </div>

          <div className="relative z-10 h-full flex items-center justify-center px-4">
            <div className="container mx-auto text-center">
              <div className="max-w-4xl mx-auto">
                <div
                  ref={titleRef}
                  style={{ opacity: 0, transform: "translateY(30px)" }}
                >
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-lg">
                    Profil
                    <span className="block text-white mt-1 font-playfair">
                      KMK St. Thomas Aquinas
                    </span>
                  </h1>
                  <div className="h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 bg-yellow-300 mx-auto mb-4 sm:mb-6"></div>
                </div>

                <div
                  ref={subtitleRef}
                  style={{ opacity: 0, transform: "translateY(20px)" }}
                >
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/95 mb-4 sm:mb-6 max-w-3xl mx-auto leading-relaxed drop-shadow-md px-4">
                    Unit Kegiatan Mahasiswa Katolik
                    <span className="block">Institut Teknologi Sumatera</span>
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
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

          {/* ===== SECTION ORGANIGRAM SCROLL ===== */}
          <div className="mb-0 relative z-20">
            <h2
              className="section-title text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2 text-center px-4"
              style={{ opacity: 1, transform: "translateY(0)" }}
            >
              Struktur Organisasi
            </h2>
            
            {isOrganizationVisible && (
              <Suspense fallback={<div className="h-20" />}>
                <div className="flex justify-center w-full">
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
                </div>
              </Suspense>
            )}
          </div>

          <div className="scroll-outer organization-section">
            {/* Roller atas */}
            <div className="roller top">
              <div className="roller-shine" />
              <div className="roller-ring l" />
              <div className="roller-ring r" />
            </div>

            {/* Pinggiran kertas robek atas */}
            <div className="torn-edge top">
              <svg
                viewBox="0 0 1200 28"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={TORN_PATH} fill="#f5ead0" />
              </svg>
            </div>

            {/* Konten utama */}
            <div className="scroll-content">
              <Suspense
                fallback={
                  <div className="text-center py-8 sm:py-12 bg-white/60 rounded-xl shadow-lg p-4 sm:p-6 md:p-8 max-w-6xl mx-auto mb-8 sm:mb-12">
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

            {/* Pinggiran kertas robek bawah */}
            <div className="torn-edge bot">
              <svg
                viewBox="0 0 1200 28"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d={TORN_PATH} fill="#f5ead0" />
              </svg>
            </div>

            {/* Roller bawah */}
            <div className="roller bot">
              <div className="roller-shine" />
              <div className="roller-ring l" />
              <div className="roller-ring r" />
            </div>
          </div>
          {/* ===== END SECTION ORGANIGRAM ===== */}

        </div>
      </div>

      <style jsx global>
        {ProfileStyles}
      </style>
      <style jsx global>
        {scrollStyles}
      </style>
    </>
  );
}