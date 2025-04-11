// src\utils\laguMisaHelpers.js
export const formatNomorLagu = (nomor) => {
  return `PS ${nomor}`;
};

export const getCategoryColor = (kategori) => {
  const colors = {
    Pembuka: "bg-yellow-600",
    Persembahan: "bg-red-800",
    Komuni: "bg-yellow-500",
    Penutup: "bg-red-700",
    Mazmur: "bg-yellow-700",
    Kyrie: "bg-red-600",
    "Bapa Kami": "bg-yellow-800",
    "Anak Domba Allah": "bg-red-900",
  };

  return colors[kategori] || "bg-gray-600";
};

export const getCategoryTextColor = (kategori) => {
  const darkTextCategories = ["Komuni"];
  return darkTextCategories.includes(kategori) ? "text-gray-900" : "text-white";
};

export const splitLirikToBait = (lirik) => {
  if (!lirik) return [];
  return lirik.split("\n\n").filter((bait) => bait.trim() !== "");
};

export const getLirikPreview = (lirik, lines = 2) => {
  if (!lirik) return "";
  const allLines = lirik.split("\n");
  const preview = allLines.slice(0, lines).join("\n");

  return preview + (allLines.length > lines ? "..." : "");
};

export const filterLagu = (
  laguList,
  searchTerm,
  category,
  favoriteIds,
  onlyFavorites
) => {
  let filteredList = [...laguList];

  if (onlyFavorites && favoriteIds.length > 0) {
    filteredList = filteredList.filter((lagu) => favoriteIds.includes(lagu.id));
  }

  if (searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    filteredList = filteredList.filter(
      (lagu) =>
        lagu.judul.toLowerCase().includes(searchLower) ||
        lagu.lirik.toLowerCase().includes(searchLower) ||
        formatNomorLagu(lagu.nomorLagu).toLowerCase().includes(searchLower) ||
        lagu.nomorLagu.includes(searchTerm)
    );
  }

  if (category) {
    filteredList = filteredList.filter((lagu) => lagu.kategori === category);
  }

  return filteredList;
};

const laguMisaHelpers = {
  formatNomorLagu,
  getCategoryColor,
  getCategoryTextColor,
  splitLirikToBait,
  getLirikPreview,
  filterLagu,
};

export default laguMisaHelpers;
