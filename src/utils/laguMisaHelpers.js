// src\utils\laguMisaHelpers.js

/**
 * Format nomor lagu dengan awalan PS
 * @param {string} nomor - Nomor lagu
 * @returns {string} Nomor lagu dengan format PS
 */
export const formatNomorLagu = (nomor) => {
    return `PS ${nomor}`;
  };
  
  /**
   * Mendapatkan warna background berdasarkan kategori lagu
   * @param {string} kategori - Kategori lagu
   * @returns {string} Class CSS untuk background color
   */
  export const getCategoryColor = (kategori) => {
    const colors = {
      'Pembuka': 'bg-yellow-600',
      'Persembahan': 'bg-red-800',
      'Komuni': 'bg-yellow-500',
      'Penutup': 'bg-red-700',
      'Mazmur': 'bg-yellow-700',
      'Kyrie': 'bg-red-600',
      'Bapa Kami': 'bg-yellow-800',
      'Anak Domba Allah': 'bg-red-900'
    };
    
    return colors[kategori] || 'bg-gray-600';
  };
  
  /**
   * Mendapatkan warna text berdasarkan kategori lagu
   * @param {string} kategori - Kategori lagu
   * @returns {string} Class CSS untuk text color
   */
  export const getCategoryTextColor = (kategori) => {
    // Kategori dengan kontras rendah menggunakan teks gelap
    const darkTextCategories = ['Komuni'];
    
    return darkTextCategories.includes(kategori) ? 'text-gray-900' : 'text-white';
  };
  
  /**
   * Memisahkan lirik lagu menjadi bait-bait
   * @param {string} lirik - Lirik lagu utuh
   * @returns {string[]} Array berisi bait-bait lirik
   */
  export const splitLirikToBait = (lirik) => {
    if (!lirik) return [];
    return lirik.split('\n\n').filter(bait => bait.trim() !== '');
  };
  
  /**
   * Mendapatkan teks preview dari lirik lagu
   * @param {string} lirik - Lirik lagu utuh
   * @param {number} lines - Jumlah baris yang diinginkan untuk preview
   * @returns {string} Teks preview lirik
   */
  export const getLirikPreview = (lirik, lines = 2) => {
    if (!lirik) return '';
    
    const allLines = lirik.split('\n');
    const preview = allLines.slice(0, lines).join('\n');
    
    return preview + (allLines.length > lines ? '...' : '');
  };
  
  /**
   * Filter lagu berdasarkan kriteria pencarian
   * @param {Array} laguList - Daftar lagu lengkap
   * @param {string} searchTerm - Kata kunci pencarian
   * @param {string} category - Kategori untuk filter
   * @param {Array} favoriteIds - ID lagu favorit
   * @param {boolean} onlyFavorites - Hanya tampilkan favorit
   * @returns {Array} Daftar lagu yang telah difilter
   */
  export const filterLagu = (laguList, searchTerm, category, favoriteIds, onlyFavorites) => {
    let filteredList = [...laguList];
    
    // Filter favorit
    if (onlyFavorites && favoriteIds.length > 0) {
      filteredList = filteredList.filter(lagu => favoriteIds.includes(lagu.id));
    }
    
    // Filter pencarian
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filteredList = filteredList.filter(lagu => 
        lagu.judul.toLowerCase().includes(searchLower) ||
        lagu.lirik.toLowerCase().includes(searchLower) ||
        formatNomorLagu(lagu.nomorLagu).toLowerCase().includes(searchLower) ||
        lagu.nomorLagu.includes(searchTerm)
      );
    }
    
    // Filter kategori
    if (category) {
      filteredList = filteredList.filter(lagu => lagu.kategori === category);
    }
    
    return filteredList;
  };
  
  export default {
    formatNomorLagu,
    getCategoryColor,
    getCategoryTextColor,
    splitLirikToBait,
    getLirikPreview,
    filterLagu
  };