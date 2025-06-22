import dynamic from "next/dynamic";
import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import NewsSection from "@/components/home/NewsSection";
import latestNews from "@/lib/newsData";
import { generateKeywords } from "@/utils/seoHelpers";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const SpotifyPlayer = dynamic(() => import("@/components/home/SpotifyPlayer"));
const LiturgicalCalendar = dynamic(() =>
  import("@/components/home/LiturgicalCalendar")
);
const CallToAction = dynamic(() => import("@/components/home/CallToAction"));
const UpcomingEvents = dynamic(() =>
  import("@/components/home/UpcomingEvents")
);
const FAQSection = dynamic(() => import("@/components/home/FAQSection"));

const TestimonialSection = dynamic(
  () => import("@/components/home/TestimonialsSection"),
  {
    loading: () => (
      <div className="h-96 flex items-center justify-center">
        Memuat testimonial...
      </div>
    ),
  }
);

const GallerySection = dynamic(
  () => import("@/components/home/GallerySection"),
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
    "KMK St. Thomas Aquinas ITERA | Komunitas Mahasiswa Katolik Institut Teknologi Sumatera";
  const description =
    "Komunitas mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera. Bergabunglah dengan kegiatan rohani, sosial, dan pengembangan diri.";

  const keywords = generateKeywords([
    "komunitas mahasiswa katolik",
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
      url: "https://kmk-st-thomas-aquinas-itera.vercel.app",
      type: "website",
      siteName: "KMK St. Thomas Aquinas ITERA",
      images: [
        {
          url: "/og-home.jpg",
          width: 1200,
          height: 630,
          alt: "KMK St. Thomas Aquinas ITERA - Komunitas Mahasiswa Katolik",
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
      canonical: "https://kmk-st-thomas-aquinas-itera.vercel.app",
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
    "@id": "https://kmk-st-thomas-aquinas-itera.vercel.app#organization",
    name: "KMK St. Thomas Aquinas ITERA",
    alternateName: [
      "Komunitas Mahasiswa Katolik St. Thomas Aquinas ITERA",
      "KMK ITERA",
    ],
    description:
      "Komunitas mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.",
    url: "https://kmk-st-thomas-aquinas-itera.vercel.app",
    logo: "https://kmk-st-thomas-aquinas-itera.vercel.app/logokmk.png",
    image: "https://kmk-st-thomas-aquinas-itera.vercel.app/og-home.jpg",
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

  // Website schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://kmk-st-thomas-aquinas-itera.vercel.app#website",
    name: "KMK St. Thomas Aquinas ITERA",
    description:
      "Website resmi Komunitas Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera",
    url: "https://kmk-st-thomas-aquinas-itera.vercel.app",
    publisher: {
      "@id": "https://kmk-st-thomas-aquinas-itera.vercel.app#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target:
        "https://kmk-st-thomas-aquinas-itera.vercel.app/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
    inLanguage: "id-ID",
  };

  // FAQ Schema untuk halaman beranda
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apa itu KMK St. Thomas Aquinas ITERA?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "KMK St. Thomas Aquinas ITERA adalah Komunitas Mahasiswa Katolik di Institut Teknologi Sumatera yang didirikan pada tahun 2015. Kami adalah wadah berkumpulnya mahasiswa Katolik untuk bertumbuh dalam iman, pengetahuan, dan pelayanan.",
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
          text: "Sekretariat KMK St. Thomas Aquinas ITERA berlokasi di Student Center lantai 2, Kampus Institut Teknologi Sumatera, Lampung Selatan.",
        },
      },
    ],
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: "https://kmk-st-thomas-aquinas-itera.vercel.app",
      },
    ],
  };
  return (
    <div className="min-h-screen bg-yellow-50 font-poppins">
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
      <NewsSection news={latestNews} showSidebarOnMobile={true}>
        <div className="space-y-5 sm:space-y-6">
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
