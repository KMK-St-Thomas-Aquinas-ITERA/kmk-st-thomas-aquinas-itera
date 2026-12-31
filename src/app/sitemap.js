import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/config/firebase";
import { generateSlug, parseToIsoDate } from "@/lib/utils/seoHelpers";

export const dynamic = "force-static";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://kmk.ukm.itera.ac.id"
).replace(/\/$/, "");

// Real substantive revision timestamps for purely code-driven static pages
const PROFIL_REVISION_DATE = new Date("2025-10-01T00:00:00+07:00");
const JADWAL_MISA_REVISION_DATE = new Date("2026-12-31T00:00:00+07:00");

function parseTimestamp(timestamp) {
  const iso = parseToIsoDate(timestamp);
  if (!iso) return undefined;
  const date = new Date(iso);
  if (isNaN(date.getTime())) return undefined;

  const now = new Date();
  if (date > now) return now;

  const minDate = new Date("2020-01-01T00:00:00Z");
  if (date < minDate) return minDate;
  return date;
}

function maxDate(dates, fallback) {
  const valid = dates.filter((d) => d instanceof Date && !isNaN(d.getTime()));
  if (valid.length === 0) return fallback;
  return new Date(Math.max(...valid.map((d) => d.getTime())));
}

export default async function sitemap() {
  let laguMisaRoutes = [];
  try {
    const laguSnapshot = await getDocs(
      query(collection(db, "lagu-misa"), orderBy("updatedAt", "desc"), limit(1000))
    );
    laguMisaRoutes = laguSnapshot.docs.map((doc) => {
      const data = doc.data();
      const lastModified =
        parseTimestamp(data.updatedAt) ||
        parseTimestamp(data.createdAt) ||
        PROFIL_REVISION_DATE;
      return {
        url: `${BASE_URL}/lagu-misa/${doc.id}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error("Error fetching lagu misa for sitemap:", error);
  }

  let eventRoutes = [];
  try {
    const eventsSnapshot = await getDocs(
      query(collection(db, "events"), orderBy("createdAt", "desc"), limit(500))
    );
    eventRoutes = eventsSnapshot.docs.map((doc) => {
      const data = doc.data();
      const lastModified =
        parseTimestamp(data.updatedAt) ||
        parseTimestamp(data.createdAt) ||
        parseTimestamp(data.date) ||
        PROFIL_REVISION_DATE;
      return {
        url: `${BASE_URL}/event/${doc.id}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error("Error fetching events for sitemap:", error);
  }

  let beritaRoutes = [];
  try {
    const beritaSnapshot = await getDocs(
      query(collection(db, "articles"), orderBy("createdAt", "desc"), limit(200))
    );
    beritaRoutes = beritaSnapshot.docs.map((doc) => {
      const data = doc.data();
      const slug = data.slug || doc.id;
      const lastModified =
        parseTimestamp(data.updatedAt) ||
        parseTimestamp(data.date) ||
        parseTimestamp(data.createdAt) ||
        PROFIL_REVISION_DATE;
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

  let prayerRoutes = [];
  try {
    const prayerSnapshot = await getDocs(
      query(collection(db, "prayers"), orderBy("createdAt", "desc"), limit(200))
    );
    prayerRoutes = prayerSnapshot.docs
      .filter((d) => d.data().title && d.data().content)
      .map((doc) => {
        const data = doc.data();
        const slug = generateSlug(data.title) || doc.id;
        const lastModified =
          parseTimestamp(data.updatedAt) ||
          parseTimestamp(data.createdAt) ||
          PROFIL_REVISION_DATE;
        return {
          url: `${BASE_URL}/kumpulan-doa/${slug}/`,
          lastModified,
          changeFrequency: "yearly",
          priority: 0.7,
        };
      });
  } catch (error) {
    console.warn("Prayers collection error:", error);
  }

  const latestLaguDate = maxDate(
    laguMisaRoutes.map((r) => r.lastModified),
    PROFIL_REVISION_DATE
  );
  const latestEventDate = maxDate(
    eventRoutes.map((r) => r.lastModified),
    PROFIL_REVISION_DATE
  );
  const latestBeritaDate = maxDate(
    beritaRoutes.map((r) => r.lastModified),
    PROFIL_REVISION_DATE
  );
  const latestPrayerDate = maxDate(
    prayerRoutes.map((r) => r.lastModified),
    PROFIL_REVISION_DATE
  );
  const latestSiteDate = maxDate(
    [
      latestLaguDate,
      latestEventDate,
      latestBeritaDate,
      latestPrayerDate,
      PROFIL_REVISION_DATE,
      JADWAL_MISA_REVISION_DATE,
    ],
    PROFIL_REVISION_DATE
  );

  const staticRoutes = [
    {
      url: `${BASE_URL}/`,
      lastModified: latestSiteDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/profil/`,
      lastModified: PROFIL_REVISION_DATE,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jadwal-misa/`,
      lastModified: JADWAL_MISA_REVISION_DATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/lagu-misa/`,
      lastModified: latestLaguDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/kumpulan-doa/`,
      lastModified: latestPrayerDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/event/`,
      lastModified: latestEventDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/berita/`,
      lastModified: latestBeritaDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const allRoutes = [
    ...staticRoutes,
    ...beritaRoutes,
    ...prayerRoutes,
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
