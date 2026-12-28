import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/config/firebase";

import { parseToIsoDate } from "@/lib/utils/seoHelpers";

export const dynamic = "force-static";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kmk.ukm.itera.ac.id"
).replace(/\/$/, "");
const BUILD_DATE = new Date();

function parseTimestamp(timestamp) {
  if (!timestamp) return undefined;

  try {
    let date;
    if (typeof timestamp.toDate === "function") {
      date = timestamp.toDate();
    } else if (timestamp.seconds) {
      date = new Date(timestamp.seconds * 1000);
    } else if (typeof timestamp === "string") {
      date = new Date(timestamp);
    } else if (timestamp instanceof Date) {
      date = timestamp;
    } else {
      return undefined;
    }

    if (isNaN(date.getTime())) return undefined;

    const now = new Date();
    if (date > now) return now;

    const minDate = new Date("2020-01-01");
    if (date < minDate) return minDate;

    return date;
  } catch {
    return undefined;
  }
}

export default async function sitemap() {
  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/profil/`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jadwal-misa/`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/lagu-misa/`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/kumpulan-doa/`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/event/`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/berita/`,
      lastModified: BUILD_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  let laguMisaRoutes = [];
  try {
    const laguQuery = query(
      collection(db, "lagu-misa"),
      orderBy("updatedAt", "desc"),
      limit(1000)
    );
    const laguSnapshot = await getDocs(laguQuery);
    laguMisaRoutes = laguSnapshot.docs.map((doc) => {
      const lastModified = parseTimestamp(doc.data().updatedAt);
      return {
        url: `${BASE_URL}/lagu-misa/${doc.id}/`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error("Error fetching lagu misa for sitemap:", error);
  }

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
      const lastModified = parseTimestamp(data.updatedAt || data.createdAt);
      return {
        url: `${BASE_URL}/event/${doc.id}/`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error("Error fetching events for sitemap:", error);
  }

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
      const slug = data.slug || doc.id;
      const parsedIso =
        parseToIsoDate(data.updatedAt) ||
        parseToIsoDate(data.date) ||
        parseToIsoDate(data.createdAt);
      const lastModified = parsedIso ? new Date(parsedIso) : BUILD_DATE;
      return {
        url: `${BASE_URL}/berita/${slug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
  } catch (error) {
    console.warn("Articles collection error:", error);
  }

  const allRoutes = [
    ...staticRoutes,
    ...beritaRoutes,
    ...eventRoutes,
    ...laguMisaRoutes,
  ];

  const seen = new Set();
  const uniqueRoutes = allRoutes.filter((route) => {
    if (!route.url || seen.has(route.url)) return false;
    seen.add(route.url);
    return true;
  });

  console.log(`Generated clean sitemap with ${uniqueRoutes.length} canonical URLs`);
  return uniqueRoutes;
}
