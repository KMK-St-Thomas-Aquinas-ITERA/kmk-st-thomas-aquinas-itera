// Generate keywords untuk SEO
export const generateKeywords = (baseKeywords, customKeywords = []) => {
  const base = [
    'KMK ITERA',
    'Komunitas Mahasiswa Katolik',
    'St. Thomas Aquinas',
    'Institut Teknologi Sumatera',
    'UKM Katolik ITERA'
  ];
  
  return [...base, ...baseKeywords, ...customKeywords].join(', ');
};

// Create breadcrumbs untuk navigasi
export const createBreadcrumbs = (path, customLabels = {}) => {
  const pathSegments = path.split('/').filter(Boolean);
  const breadcrumbs = [{ name: 'Beranda', url: '/' }];
  
  let currentPath = '';
  pathSegments.forEach(segment => {
    currentPath += `/${segment}`;
    const label = customLabels[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    breadcrumbs.push({ name: label, url: currentPath });
  });
  
  return breadcrumbs;
};

// Generate SEO-friendly slug
export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Extract text preview dari content
export const extractPreview = (text, maxLength = 150) => {
  if (!text) return '';
  
  // Remove extra whitespace and line breaks
  const cleanText = text.replace(/\s+/g, ' ').trim();
  
  if (cleanText.length <= maxLength) {
    return cleanText;
  }
  
  // Cut at word boundary
  const truncated = cleanText.substring(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(' ');
  
  return (lastSpaceIndex > 0 ? truncated.substring(0, lastSpaceIndex) : truncated) + '...';
};

// Format nomor lagu untuk SEO
export const formatLaguNumber = (tipe, nomorLagu) => {
  if (tipe === "Lainnya") {
    return "Lainnya";
  }
  return `${tipe} ${nomorLagu}`;
};