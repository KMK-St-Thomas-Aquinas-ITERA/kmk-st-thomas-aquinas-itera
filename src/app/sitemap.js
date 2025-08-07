import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/config/firebase";

const BASE_URL = "https://www.kmkitera.com";

// Helper function untuk safely parse dan validate tanggal
function parseTimestamp(timestamp) {
  if (!timestamp) return new Date();

  try {
    let date;

    if (typeof timestamp.toDate === "function") {
      // Firestore Timestamp
      date = timestamp.toDate();
    } else if (timestamp.seconds) {
      // Firestore Timestamp serialized
      date = new Date(timestamp.seconds * 1000);
    } else if (typeof timestamp === "string") {
      // String date
      date = new Date(timestamp);
    } else if (timestamp instanceof Date) {
      // Already a Date object
      date = timestamp;
    } else {
      // Default fallback
      return new Date();
    }

    // Validate that the date is valid
    if (isNaN(date.getTime())) {
      console.warn("Invalid date encountered, using current date as fallback");
      return new Date();
    }

    // Ensure date is not in the future (sitemap best practice)
    const now = new Date();
    if (date > now) {
      return now;
    }

    // Ensure date is not too far in the past (reasonable limit)
    const minDate = new Date("2020-01-01");
    if (date < minDate) {
      return minDate;
    }

    return date;
  } catch (error) {
    console.warn("Error parsing timestamp:", error);
    return new Date();
  }
}

export default async function sitemap() {
  try {
    const staticRoutes = [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1.0,
      },
      {
        url: `${BASE_URL}/profil`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/lagu-misa`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/jadwal-misa`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: `${BASE_URL}/event`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: `${BASE_URL}/kumpulan-doa`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      },
      {
        url: `${BASE_URL}/login`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.2,
      },
    ];

    // Dynamic routes untuk lagu misa
    let laguMisaRoutes = [];
    try {
      const laguQuery = query(
        collection(db, "lagu-misa"),
        orderBy("updatedAt", "desc"),
        limit(1000) // Limit untuk performa
      );

      const laguSnapshot = await getDocs(laguQuery);

      laguMisaRoutes = laguSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.updatedAt);

        return {
          url: `${BASE_URL}/lagu-misa/${doc.id}`,
          lastModified,
          changeFrequency: "monthly",
          priority: 0.7,
        };
      });
    } catch (error) {
      console.error("Error fetching lagu misa for sitemap:", error);
    }

    // Dynamic routes untuk events
    let eventRoutes = [];
    try {
      const eventsQuery = query(
        collection(db, "events"),
        orderBy("createdAt", "desc"),
        limit(500)
      );

      const eventsSnapshot = await getDocs(eventsQuery);

      eventRoutes = eventsSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.createdAt);

        return {
          url: `${BASE_URL}/event/${doc.id}`,
          lastModified,
          changeFrequency: "monthly",
          priority: 0.6,
        };
      });
    } catch (error) {
      console.error("Error fetching events for sitemap:", error);
    }

    // Dynamic routes untuk berita/articles
    let beritaRoutes = [];
    try {
      const beritaQuery = query(
        collection(db, "articles"),
        orderBy("date", "desc"),
        limit(200)
      );

      const beritaSnapshot = await getDocs(beritaQuery);

      beritaRoutes = beritaSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.date);

        return {
          url: `${BASE_URL}/berita/${data.slug || doc.id}`,
          lastModified,
          changeFrequency: "monthly",
          priority: 0.6,
        };
      });
    } catch (error) {
      console.warn("Articles collection not found or error:", error);
    }

    // Dynamic routes untuk testimonials (jika perlu untuk SEO)
    let testimonialRoutes = [];
    try {
      const testimonialsQuery = query(
        collection(db, "testimonials"),
        limit(50) // Batasi karena biasanya tidak perlu SEO individual
      );

      const testimonialsSnapshot = await getDocs(testimonialsQuery);

      testimonialRoutes = testimonialsSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.createdAt);

        return {
          url: `${BASE_URL}/testimoni/${doc.id}`,
          lastModified,
          changeFrequency: "yearly",
          priority: 0.3,
        };
      });
    } catch (error) {
      console.warn("Testimonials collection not found or error:", error);
    }

    // Dynamic routes untuk prayers/kumpulan doa
    let prayerRoutes = [];
    try {
      const prayersQuery = query(collection(db, "prayers"), limit(100));

      const prayersSnapshot = await getDocs(prayersQuery);

      prayerRoutes = prayersSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.updatedAt);

        return {
          url: `${BASE_URL}/kumpulan-doa/${doc.id}`,
          lastModified,
          changeFrequency: "yearly",
          priority: 0.5,
        };
      });
    } catch (error) {
      console.warn("Prayers collection not found or error:", error);
    }

    // Dynamic routes untuk upcoming events
    let upcomingEventRoutes = [];
    try {
      const upcomingEventsQuery = query(
        collection(db, "upcomingEvents"),
        limit(50)
      );

      const upcomingEventsSnapshot = await getDocs(upcomingEventsQuery);

      upcomingEventRoutes = upcomingEventsSnapshot.docs.map((doc) => {
        const data = doc.data();
        const lastModified = parseTimestamp(data.createdAt);

        return {
          url: `${BASE_URL}/event-mendatang/${doc.id}`,
          lastModified,
          changeFrequency: "weekly",
          priority: 0.6,
        };
      });
    } catch (error) {
      console.warn("Upcoming events collection not found or error:", error);
    }

    // Category-specific routes untuk lagu misa
    const laguCategories = [
      "Pembuka",
      "Kyrie",
      "Gloria",
      "Mazmur Tanggapan",
      "Alleluya",
      "Persiapan Persembahan",
      "Kudus",
      "Anamnesis",
      "Doksologi Agung",
      "Bapa Kami",
      "Damai Sejahtera",
      "Anak Domba Allah",
      "Komuni",
      "Syukur",
      "Penutup",
      "Madah Bakti",
      "Ordinarium",
      "Proprium",
      "Adven",
      "Natal",
      "Prapaskah",
      "Paskah",
      "Roh Kudus",
      "Hati Kudus Yesus",
      "Bunda Maria",
      "Malaikat",
      "Para Kudus",
      "Kasih",
      "Pujian dan Syukur",
      "Panggilan, Perutusan, Pelayanan",
      "Nusa Bangsa",
      "Kematian",
      "Akhir Zaman",
    ];

    const categoryRoutes = laguCategories.map((category) => ({
      url: `${BASE_URL}/lagu-misa?kategori=${encodeURIComponent(category)}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    }));

    // Additional utility routes
    const utilityRoutes = [
      // Profil sub-pages
      {
        url: `${BASE_URL}/profil#sejarah`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.7,
      },
      {
        url: `${BASE_URL}/profil#visi-misi`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.7,
      },
      {
        url: `${BASE_URL}/profil#struktur-organisasi`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      },
      // API endpoints (for developer reference, optional)
      {
        url: `${BASE_URL}/api/liturgiData`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.1,
      },
      {
        url: `${BASE_URL}/api/getRenungan`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.1,
      },
      // Social media integration pages (if any)
      {
        url: `${BASE_URL}/kontak`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.5,
      },
      {
        url: `${BASE_URL}/tentang-kami`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.4,
      },
    ];

    // Combine all routes
    const allRoutes = [
      ...staticRoutes,
      ...laguMisaRoutes,
      ...eventRoutes,
      ...beritaRoutes,
      ...prayerRoutes,
      ...testimonialRoutes,
      ...upcomingEventRoutes,
      ...categoryRoutes,
      ...utilityRoutes,
    ];

    // Filter out any potential duplicates and invalid URLs
    const uniqueRoutes = allRoutes.filter((route, index, self) => {
      // Validate URL
      if (!route.url || typeof route.url !== "string") {
        console.warn("Invalid URL found:", route);
        return false;
      }

      // Validate lastModified
      if (
        !route.lastModified ||
        !(route.lastModified instanceof Date) ||
        isNaN(route.lastModified.getTime())
      ) {
        console.warn("Invalid lastModified date for URL:", route.url);
        // Fix invalid date instead of filtering out
        route.lastModified = new Date();
      }

      // Check for duplicates
      const isDuplicate = self.findIndex((r) => r.url === route.url) !== index;
      if (isDuplicate) {
        console.warn("Duplicate URL found:", route.url);
        return false;
      }

      return true;
    });

    // Sort routes by priority (highest first) for better SEO
    const sortedRoutes = uniqueRoutes.sort((a, b) => {
      return (b.priority || 0) - (a.priority || 0);
    });

    console.log(`Generated sitemap with ${sortedRoutes.length} unique URLs`);
    console.log("Route distribution:", {
      static: staticRoutes.length,
      laguMisa: laguMisaRoutes.length,
      events: eventRoutes.length,
      berita: beritaRoutes.length,
      prayers: prayerRoutes.length,
      testimonials: testimonialRoutes.length,
      upcomingEvents: upcomingEventRoutes.length,
      categories: categoryRoutes.length,
      utilities: utilityRoutes.length,
      total: sortedRoutes.length,
    });

    return sortedRoutes;
  } catch (error) {
    console.error("Error generating sitemap:", error);

    // Return minimal sitemap on error to prevent complete failure
    const fallbackRoutes = [
      {
        url: BASE_URL,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 1.0,
      },
      {
        url: `${BASE_URL}/profil`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/lagu-misa`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.9,
      },
      {
        url: `${BASE_URL}/jadwal-misa`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: `${BASE_URL}/event`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: `${BASE_URL}/kumpulan-doa`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      },
    ];

    console.log(`Fallback sitemap with ${fallbackRoutes.length} URLs`);
    return fallbackRoutes;
  }
}
