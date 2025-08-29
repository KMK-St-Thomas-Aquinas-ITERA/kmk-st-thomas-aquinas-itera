"use client";

import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import Head from "next/head";
import Image from "next/image";
import HistorySection from "../../components/profil/HistorySection";
import VisionMissionSection from "../../components/profil/VisionMissionSection";
const OrganizationsSection = lazy(() =>
  import("../../components/profil/organization/OrganizationsSection")
);
import { generateSlug } from "../../utils/seoHelpers";
import { boardMembers20252026 } from "../../lib/boardMembers20252026";
import { boardMembers20242025 } from "../../lib/boardMembers20242025";
import { boardMembers20232024 } from "../../lib/boardMembers20232024";
import { boardMembers20222023 } from "../../lib/boardMembers20222023";
import { boardMembers20202021 } from "../../lib/boardMembers20202021";
import { boardMembers20192020 } from "../../lib/boardMembers20192020";
import {
  initialAnimations,
  setupScrollAnimations,
  enhanceHoverEffects,
} from "../../utils/animations";
import ProfileStyles from "../../utils/profileStyles";
import anime from "animejs/lib/anime.es.js";

export default function ProfilePage() {
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const [isOrganizationVisible, setIsOrganizationVisible] = useState(false);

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationMembersLD) }}
        />
      </Head>

      <div className="min-h-screen bg-yellow-50">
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
                    <span className="block text-white mt-1">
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

          <div className="organization-section">
            <h2
              className="section-title text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 sm:mb-6 md:mb-10 text-center px-4"
              style={{ opacity: 1, transform: "translateY(0)" }}
            >
              Struktur Organisasi
            </h2>

            <div className="text-center mb-4 sm:mb-6 md:mb-10 max-w-3xl mx-auto px-4">
              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                Kepengurusan KMK St. Thomas Aquinas dijalankan oleh
                mahasiswa-mahasiswa dengan semangat pelayanan dan dedikasi
                tinggi. Berikut adalah struktur kepengurusan organisasi kami.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="text-center py-8 sm:py-12 bg-white rounded-xl shadow-lg p-4 sm:p-6 md:p-8 max-w-6xl mx-auto mb-8 sm:mb-12">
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
              {isOrganizationVisible && <OrganizationsSection />}
            </Suspense>
          </div>
        </div>
      </div>

      <style jsx global>
        {ProfileStyles}
      </style>
    </>
  );
}
