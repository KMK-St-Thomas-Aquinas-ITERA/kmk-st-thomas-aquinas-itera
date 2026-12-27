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
  const title =
    "KMK St. Thomas Aquinas ITERA | Unit Kegiatan Mahasiswa Katolik Institut Teknologi Sumatera";
  const description =
    "Unit Kegiatan Mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera. Bergabunglah dengan kegiatan rohani, sosial, dan pengembangan diri.";

  const keywords = generateKeywords([
    "unit kegiatan mahasiswa katolik",
    "mahasiswa katolik ITERA",
    "UKM katolik",
    "kegiatan rohani kampus",
    "institut teknologi sumatera",
    "st thomas aquinas",
    "caecilia choir",
    "misa kampus",
    "persaudaraan kristiani",
  ]);

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url: "https://kmk.ukm.itera.ac.id",
      type: "website",
      siteName: "KMK St. Thomas Aquinas ITERA",
      images: [
        {
          url: "/og-home.jpg",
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
      images: ["/twitter-home.jpg"],
      creator: "@kmkitera",
      site: "@kmkitera",
    },
    alternates: {
      canonical: "https://kmk.ukm.itera.ac.id",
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
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://kmk.ukm.itera.ac.id#organization",
    name: "KMK St. Thomas Aquinas ITERA",
    alternateName: [
      "Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas ITERA",
      "KMK ITERA",
    ],
    description:
      "Unit Kegiatan Mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.",
    url: "https://kmk.ukm.itera.ac.id",
    logo: "https://kmk.ukm.itera.ac.id/logokmk.png",
    image: "https://kmk.ukm.itera.ac.id/og-image.jpg",
    sameAs: [
      "https://www.instagram.com/kmkitera",
      "https://www.youtube.com/@kmkitera",
      "https://open.spotify.com/artist/1tUkmTNgsYiwQjtIXsLlCO",
    ],
    foundingDate: "2015",
    founder: {
      "@type": "Organization",
      name: "Institut Teknologi Sumatera",
    },
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: "Institut Teknologi Sumatera",
      url: "https://www.itera.ac.id",
    },
    location: {
      "@type": "Place",
      name: "Institut Teknologi Sumatera",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lampung Selatan",
        addressRegion: "Lampung",
        addressCountry: "ID",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "general",
      availableLanguage: ["Indonesian"],
    },
    memberOf: {
      "@type": "Organization",
      name: "Keuskupan Tanjungkarang",
    },
    knowsAbout: [
      "Kegiatan Rohani Katolik",
      "Pembinaan Iman",
      "Musik Liturgi",
      "Pelayanan Sosial",
      "Pengembangan Mahasiswa",
    ],
    offers: [
      {
        "@type": "Service",
        name: "Kegiatan Rohani",
        description: "Misa, doa bersama, pendalaman iman, dan rekoleksi",
      },
      {
        "@type": "Service",
        name: "Pengembangan Diri",
        description:
          "Pelatihan kepemimpinan, soft skills, dan pengembangan talenta",
      },
      {
        "@type": "Service",
        name: "Pelayanan Sosial",
        description: "Kegiatan bakti sosial dan pelayanan kepada masyarakat",
      },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://kmk.ukm.itera.ac.id#website",
    name: "KMK St. Thomas Aquinas ITERA",
    description:
      "Website resmi Unit Kegiatan Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
    url: "https://kmk.ukm.itera.ac.id",
    publisher: {
      "@id": "https://kmk.ukm.itera.ac.id#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: "https://kmk.ukm.itera.ac.id/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
    inLanguage: "id-ID",
  };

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
        item: "https://kmk.ukm.itera.ac.id",
      },
    ],
  };
  return (
    <div className="min-h-screen bg-white font-lato">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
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
