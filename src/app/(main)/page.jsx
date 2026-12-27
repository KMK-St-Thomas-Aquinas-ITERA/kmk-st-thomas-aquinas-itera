import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "@/components/features/home/HeroSection";
import WelcomeSection from "@/components/features/home/WelcomeSection";
import NewsSection from "@/components/features/home/NewsSection";
import { generateKeywords } from "@/lib/utils/seoHelpers";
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

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apa itu KMK St. Thomas Aquinas ITERA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "KMK St. Thomas Aquinas ITERA adalah Unit Kegiatan Mahasiswa Katolik di Institut Teknologi Sumatera yang didirikan pada tahun 2015. Kami adalah wadah berkumpulnya mahasiswa Katolik untuk bertumbuh dalam iman, pengetahuan, dan pelayanan.",
        },
      },
      {
        "@type": "Question",
        name: "Bagaimana cara bergabung dengan KMK St. Thomas Aquinas ITERA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Anda dapat bergabung dengan menghubungi pengurus KMK melalui media sosial kami atau datang langsung pada kegiatan rutin kami. Semua mahasiswa Katolik ITERA dipersilakan bergabung.",
        },
      },
      {
        "@type": "Question",
        name: "Apa saja kegiatan yang ada di KMK St. Thomas Aquinas ITERA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kegiatan kami meliputi misa rutin, pendalaman iman, kegiatan sosial, pengembangan diri, musik liturgi (Caecilia Choir), rekoleksi, dan berbagai acara rohani sesuai kalender liturgi Katolik.",
        },
      },
      {
        "@type": "Question",
        name: "Dimana lokasi sekretariat KMK St. Thomas Aquinas ITERA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Saat ini KMK St. Thomas Aquinas belum memiliki lokasi sekretariat yang tetap. Untuk informasi lebih lanjut tentang lokasi pertemuan, silakan hubungi pengurus KMK.",
        },
      },
    ],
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
      <NewsSection showSidebarOnMobile={true}>
        <div className="space-y-6 sm:space-y-8">
          <Suspense
            fallback={
              <div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>
            }
          >
            <LiturgicalCalendar />
          </Suspense>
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
