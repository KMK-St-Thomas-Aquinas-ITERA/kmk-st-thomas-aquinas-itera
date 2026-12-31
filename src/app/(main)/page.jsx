import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "@/components/features/home/HeroSection";
import WelcomeSection from "@/components/features/home/WelcomeSection";
import NewsSection from "@/components/features/home/NewsSection";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import { HOME_FAQS } from "@/lib/data/homeFaqs";
import {
  generateKeywords,
  serializeFirestoreDoc,
  sortArticlesNewestFirst,
} from "@/lib/utils/seoHelpers";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SpotifyPlayer = dynamic(() =>
  import("@/components/features/home/SpotifyPlayer")
);
const LiturgicalCalendar = dynamic(() =>
  import("@/components/features/home/LiturgicalCalendar")
);
const CallToAction = dynamic(() =>
  import("@/components/features/home/CallToAction")
);
const UpcomingEvents = dynamic(() =>
  import("@/components/features/home/UpcomingEvents")
);
const FAQSection = dynamic(() =>
  import("@/components/features/home/FAQSection")
);

const TestimonialSection = dynamic(
  () => import("@/components/features/home/TestimonialsSection"),
  {
    loading: () => (
      <div className="h-96 flex items-center justify-center">
        Memuat testimonial...
      </div>
    ),
  }
);

const GallerySection = dynamic(
  () => import("@/components/features/home/GallerySection"),
  {
    loading: () => (
      <div className="h-96 flex items-center justify-center">
        Memuat galeri...
      </div>
    ),
  }
);

export async function generateMetadata() {
  const title = "KMK St. Thomas Aquinas ITERA | UKM Katolik Kampus ITERA";
  const description =
    "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas ITERA. Temukan kegiatan rohani, jadwal misa sekitar ITERA, lirik & partitur lagu misa, doa, dan berita.";

  const keywords = generateKeywords([
    "unit kegiatan mahasiswa katolik",
    "mahasiswa katolik ITERA",
    "UKM katolik Lampung",
    "kegiatan rohani kampus",
    "institut teknologi sumatera",
    "st thomas aquinas",
    "caecilia choir",
    "misa kampus",
    "persaudaraan kristiani",
  ]);

  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: "https://kmk.ukm.itera.ac.id/",
      type: "website",
      siteName: "KMK St. Thomas Aquinas ITERA",
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "KMK St. Thomas Aquinas ITERA - Unit Kegiatan Mahasiswa Katolik",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image.png"],
      creator: "@kmkitera",
      site: "@kmkitera",
    },
    alternates: {
      canonical: "https://kmk.ukm.itera.ac.id/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

async function getInitialArticles() {
  try {
    const q = query(collection(db, "articles"), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) =>
      serializeFirestoreDoc({
        id: d.id,
        slug: d.data().slug || d.id,
        ...d.data(),
      })
    );
    return sortArticlesNewestFirst(items).slice(0, 12);
  } catch (err) {
    console.warn("[home/getInitialArticles]", err.message);
    return [];
  }
}

export default async function HomePage() {
  const initialArticles = await getInitialArticles();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: "https://kmk.ukm.itera.ac.id/",
      },
    ],
  };
  return (
    <div className="min-h-screen bg-white font-lato">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <HeroSection />
      <WelcomeSection />
      <NewsSection initialArticles={initialArticles} showSidebarOnMobile={true}>
        <div className="space-y-6 sm:space-y-8">
          <div id="liturgical-calendar">
            <Suspense
              fallback={
                <div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>
              }
            >
              <LiturgicalCalendar />
            </Suspense>
          </div>
          <Suspense
            fallback={
              <div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>
            }
          >
            <SpotifyPlayer />
          </Suspense>
        </div>
      </NewsSection>

      <div className="wave-divider">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 50"
          className="text-white fill-current"
        ></svg>
      </div>

      <CallToAction />

      <Suspense
        fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}
      >
        <TestimonialSection />
      </Suspense>

      <Suspense
        fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}
      >
        <GallerySection />
      </Suspense>

      <Suspense
        fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}
      >
        <UpcomingEvents />
      </Suspense>

      <Suspense
        fallback={<div className="h-96 bg-gray-100 animate-pulse"></div>}
      >
        <FAQSection />
      </Suspense>
    </div>
  );
}

export const runtime = "nodejs";
export const revalidate = 3600;
