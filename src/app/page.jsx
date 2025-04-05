// src\app\page.jsx
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import NewsSection from "@/components/home/NewsSection";
import latestNews from "@/lib/newsData";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SpotifyPlayer = dynamic(() => import("@/components/home/SpotifyPlayer"));
const LiturgicalCalendar = dynamic(() => import("@/components/kalenderLiturgi/KalenderLiturgi"));
const CallToAction = dynamic(() => import("@/components/home/CallToAction"));
const UpcomingEvents = dynamic(() => import("@/components/home/UpcomingEvents"));
const FAQSection = dynamic(() => import("@/components/home/FAQSection"));

// Lazy load komponen yang tidak perlu muncul saat pertama kali halaman di-load
const TestimonialSection = dynamic(() => import("@/components/home/TestimonialsSection"), {
  loading: () => <div className="h-96 flex items-center justify-center">Memuat testimonial...</div>
});

const GallerySection = dynamic(() => import("@/components/home/GallerySection"), {
  loading: () => <div className="h-96 flex items-center justify-center">Memuat galeri...</div>
});


export default function HomePage() {
  return (
    <div className="min-h-screen bg-yellow-50 font-poppins">
      <HeroSection />
      <WelcomeSection />
      
      <NewsSection news={latestNews} showSidebarOnMobile={true}>
        <div className="space-y-5 sm:space-y-6">
          <Suspense fallback={<div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>}>
            <LiturgicalCalendar />
          </Suspense>
          <Suspense fallback={<div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>}>
            <SpotifyPlayer />
          </Suspense>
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
      
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}>
        <TestimonialSection />
      </Suspense>
      
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}>
        <GallerySection />
      </Suspense>
      
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}>
        <UpcomingEvents />
      </Suspense>
      
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}>
        <FAQSection />
      </Suspense>
    </div>
  );
}