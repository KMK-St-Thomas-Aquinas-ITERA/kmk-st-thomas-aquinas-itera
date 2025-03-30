"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import TestimonialSection from "@/components/home/TestimonialsSection";
import GallerySection from "@/components/home/GallerySection";
import SpotifyPlayer from "@/components/home/SpotifyPlayer";
import LiturgicalCalendar from "@/components/home/LiturgicalCalendar";
import CallToAction from "@/components/home/CallToAction";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import FAQSection from "@/components/home/FAQSection";
import NewsSection from "@/components/home/NewsSection";
import latestNews from "@/lib/newsData";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeNewsTab, setActiveNewsTab] = useState("#UMUM");

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-yellow-50 font-poppins">
      <HeroSection />
      <WelcomeSection />
      <NewsSection news={latestNews}>
        <div className="space-y-5 sm:space-y-6">
          <LiturgicalCalendar />
          <SpotifyPlayer />
        </div>
      </NewsSection>

      <div className="wave-divider">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 100"
          className="text-white fill-current"
        >
          <path
            fillOpacity="10"
            d="M0,64L60,64C120,64,240,64,360,58.7C480,53,600,43,720,42.7C840,43,960,53,1080,53.3C1200,53,1320,43,1380,37.3L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          ></path>
        </svg>
      </div>
      <CallToAction />
      <TestimonialSection />
      <GallerySection />
      <UpcomingEvents />
      <FAQSection />
    </div>
  );
}
