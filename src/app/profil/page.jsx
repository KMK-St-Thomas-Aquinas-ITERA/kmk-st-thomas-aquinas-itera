"use client";

import React, { useEffect, useRef, useState } from "react";
import Head from "next/head";

// Component imports
import HeroBanner from "../../components/profil/HeroBanner";
import TabNavigation from "../../components/profil/TabNavigation";
import HistorySection from "../../components/profil/HistorySection";
import VisionSection from "../../components/profil/VisionSection";
import MissionSection from "../../components/profil/MissionSection";
import QuoteSection from "../../components/profil/QuoteSection";
import OrganizationsSection from "../../components/profil/organization/OrganizationsSection";

// Utils imports
import { 
  createParticles, 
  initialAnimations, 
  tabChangeAnimation
} from "../../utils/animations";

// Styles import
import ProfileStyles from "../../components/profil/profileStyles";

const ProfilePage = () => {
  // Refs for sections
  const historyRef = useRef(null);
  const visionRef = useRef(null);
  const missionRef = useRef(null);
  
  // State management
  const [activeTab, setActiveTab] = useState("history");

  // Initial animations on component mount
  useEffect(() => {
    initialAnimations();

    // Particle background effect
    const particlesEl = document.querySelector(".particles-bg");
    if (particlesEl) {
      createParticles(particlesEl);
    }

    // Clean up event listeners on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Tab change animations
  useEffect(() => {
    tabChangeAnimation();
  }, [activeTab]);

  // Scroll handler
  const handleScroll = () => {
    // Animation for scroll could be added here if needed
  };

  // Tab change handler
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  return (
    <>
      {/* Metadata */}
      <Head>
        <title>Profil | KMK St. Thomas Aquinas ITERA</title>
        <meta
          name="description"
          content="Profil KMK St. Thomas Aquinas ITERA"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="profile-page">
        {/* Combined Hero Banner + Tab Section */}
        <div className="hero-with-tabs">
          {/* Hero Banner with Reduced Height */}
          <HeroBanner 
            title="Profil KMK St. Thomas Aquinas ITERA" 
            subtitle="Mengenal lebih dekat tentang kami" 
            createParticles={createParticles}
          />

          {/* Container for all content - Pulled up into hero */}
          <div className="container mx-auto px-4 py-8 md:py-12">
            {/* Navigation Tabs - Overlapping with Hero */}
            <TabNavigation 
              activeTab={activeTab} 
              handleTabChange={handleTabChange} 
            />

            {/* Tab Content */}
            <div className="tab-content mb-8 md:mb-10">
              {/* Sejarah Tab */}
              <HistorySection 
                ref={historyRef} 
                isActive={activeTab === "history"} 
              />

              {/* Visi Tab */}
              <VisionSection 
                ref={visionRef} 
                isActive={activeTab === "vision"} 
              />

              {/* Misi Tab */}
              <MissionSection 
                ref={missionRef} 
                isActive={activeTab === "mission"} 
              />
            </div>

            {/* Section: Struktur Organisasi / Organigram */}
            <OrganizationsSection />

            {/* Section: Quote */}
            <QuoteSection 
              quote="Iman dan ilmu pengetahuan seperti dua sayap yang memungkinkan kita terbang menuju kebenaran."
              author="St. Thomas Aquinas"
            />
          </div>
        </div>
      </div>

      {/* Globally scoped styles */}
      <style jsx global>
        {ProfileStyles}
      </style>
    </>
  );
};

export default ProfilePage;