export const generateKeywords = (baseKeywords, customKeywords = []) => {
  const base = [
    "KMK ITERA",
    "Unit Kegiatan Mahasiswa Katolik",
    "St. Thomas Aquinas",
    "Institut Teknologi Sumatera",
    "UKM Katolik ITERA",
  ];

  return [...base, ...baseKeywords, ...customKeywords].filter(Boolean).join(", ");
};

export const createBreadcrumbs = (path, customLabels = {}) => {
  const pathSegments = path.split("/").filter(Boolean);
  const breadcrumbs = [{ name: "Beranda", url: "/" }];

  let currentPath = "";
  pathSegments.forEach((segment) => {
    currentPath += `/${segment}`;
    const label =
      customLabels[segment] ||
      segment.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
    breadcrumbs.push({ name: label, url: `${currentPath}/` });
  });

  return breadcrumbs;
};

export const generateSlug = (text) => {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const extractPreview = (text, maxLength = 150) => {
  if (!text) return "";

  const cleanText = String(text).replace(/\s+/g, " ").trim();
  if (!cleanText) return "";

  if (cleanText.length <= maxLength) {
    return cleanText;
  }

  const truncated = cleanText.substring(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(" ");

  return (
    (lastSpaceIndex > 0 ? truncated.substring(0, lastSpaceIndex) : truncated) +
    "..."
  );
};

export const formatLaguNumber = (tipe, nomorLagu) => {
  if (tipe === "Lainnya") {
    return "Lainnya";
  }
  return `${tipe} ${nomorLagu}`.trim();
};

const UPPER_ACRONYMS = new Set([
  "KMK",
  "ITERA",
  "UKM",
  "BPH",
  "PEMIRA",
  "MB",
  "PS",
  "KA",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
]);

/**
 * Normalizes ALL-CAPS titles (e.g. "MALAM KUDUS, MALAM KUDUS") into natural
 * Title Case while preserving mixed-case titles and standard acronyms/numerals.
 */
export const normalizeTitleCase = (raw) => {
  if (!raw || typeof raw !== "string") return "";
  const trimmed = raw.trim();
  const letters = trimmed.replace(/[^A-Za-z]/g, "");
  const isAllCaps = letters.length > 3 && letters === letters.toUpperCase();
  if (!isAllCaps) return trimmed;

  return trimmed
    .toLowerCase()
    .replace(/\b([a-z]+)\b/g, (word) => {
      const upper = word.toUpperCase();
      if (UPPER_ACRONYMS.has(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
};

/**
 * Strips redundant org name suffix from base page titles (since title.template
 * already appends ` | KMK ITERA` = 12 chars) and clamps length to <= maxBaseLen
 * so final `<title>` stays <= 60 chars.
 */
export const clampTitleBase = (raw, maxBaseLen = 48) => {
  if (!raw) return "";
  let cleaned = normalizeTitleCase(String(raw))
    .replace(/\bKMK\s+St\.?\s*Thomas\s+Aquinas\s+ITERA\b/gi, "KMK")
    .replace(/\bKMK\s+St\.?\s*Thomas\s+Aquinas\b/gi, "KMK")
    .replace(/\bKMK\s+ITERA\b/gi, "KMK")
    .replace(/\s+/g, " ")
    .trim();

  if (cleaned.length <= maxBaseLen) return cleaned;

  const sliced = cleaned.slice(0, maxBaseLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;-\s]+$/, "")}…`;
};

export const serializeFirestoreDoc = (obj) => {
  if (!obj || typeof obj !== "object") return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v.toDate === "function") {
      out[k] = v.toDate().toISOString();
    } else if (
      v &&
      typeof v === "object" &&
      "seconds" in v &&
      "nanoseconds" in v
    ) {
      out[k] = new Date(v.seconds * 1000).toISOString();
    } else if (v instanceof Date) {
      out[k] = v.toISOString();
    } else if (Array.isArray(v)) {
      out[k] = v.map(serializeFirestoreDoc);
    } else {
      out[k] = v;
    }
  }
  return out;
};

const ID_MONTHS = {
  januari: "01",
  februari: "02",
  maret: "03",
  april: "04",
  mei: "05",
  juni: "06",
  juli: "07",
  agustus: "08",
  september: "09",
  oktober: "10",
  november: "11",
  desember: "12",
};

export const parseToIsoDate = (val) => {
  if (!val) return undefined;
  try {
    if (typeof val.toDate === "function") return val.toDate().toISOString();
    if (typeof val === "object" && "seconds" in val) {
      return new Date(val.seconds * 1000).toISOString();
    }
    if (typeof val === "string") {
      const m = val
        .trim()
        .match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
      if (m) {
        const mm = ID_MONTHS[m[2].toLowerCase()];
        if (mm) {
          return new Date(
            `${m[3]}-${mm}-${m[1].padStart(2, "0")}T00:00:00+07:00`
          ).toISOString();
        }
      }
      const d = new Date(val);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
  } catch {
    return undefined;
  }
  return undefined;
};

export const sortArticlesNewestFirst = (articles = []) => {
  const getTime = (item) => {
    const iso =
      parseToIsoDate(item?.date) ||
      parseToIsoDate(item?.createdAt) ||
      parseToIsoDate(item?.updatedAt);
    if (!iso) return 0;
    const ms = Date.parse(iso);
    return Number.isNaN(ms) ? 0 : ms;
  };

  return [...articles].sort((a, b) => getTime(b) - getTime(a));
};
