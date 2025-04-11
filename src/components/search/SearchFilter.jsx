// src\components\search\SearchFilter.jsx
"use client"; // Pastikan ini komponen client-side

import React, { useState, useEffect } from 'react';
import { Search, X, Filter } from 'lucide-react';

const SearchFilter = ({ 
  searchTerm, 
  setSearchTerm, 
  showFilters, 
  setShowFilters,
  placeholder = "Cari nomor, judul, lirik, atau pengarang lagu..."
}) => {
  // State untuk mendeteksi apakah kode berjalan di browser
  const [isMobile, setIsMobile] = useState(false);
  const [isClient, setIsClient] = useState(false);
  
  // Lebih pendek placeholder untuk mobile
  const mobilePlaceholder = "Cari lagu misa...";
  
  // Deteksi browser dan ukuran layar setelah komponen dirender
  useEffect(() => {
    setIsClient(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    // Initial check
    checkMobile();
    
    // Add event listener
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Size ikon yang berbeda berdasarkan ukuran layar
  const searchIconSize = isClient && isMobile ? 16 : 20;
  const clearIconSize = isClient && isMobile ? 14 : 18;
  const filterIconSize = isClient && isMobile ? 14 : 16;
  
  return (
    <div className="relative w-full">
      <div className="flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-100">
        <div className="flex-grow relative">
          <input
            type="text"
            placeholder={isClient && isMobile ? mobilePlaceholder : placeholder}
            className="w-full px-4 py-3 sm:py-3.5 md:py-4 pl-10 sm:pl-12 rounded-l-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-800/20 focus:border-transparent text-sm sm:text-base"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search 
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500" 
            size={searchIconSize}
          />
          
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Hapus pencarian"
            >
              <X size={clearIconSize} />
            </button>
          )}
        </div>
        <button
          aria-label={showFilters ? "Sembunyikan filter" : "Tampilkan filter"}
          className="bg-red-800 hover:bg-red-900 text-white h-full px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center text-sm font-medium transition-colors duration-200 rounded-r-full cursor-pointer"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={filterIconSize} className={isClient && !isMobile ? "mr-2" : ""} />
          {isClient && !isMobile && <span>Filter</span>}
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;