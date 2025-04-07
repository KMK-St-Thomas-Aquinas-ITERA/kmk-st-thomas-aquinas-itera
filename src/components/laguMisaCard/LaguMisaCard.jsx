// src\app\lagu-misa\components\LaguMisaCard.jsx
import React from 'react';
import Link from 'next/link';
import { Music, Bookmark } from 'lucide-react';

// Import helper functions
import { formatNomorLagu, getCategoryColor } from '@/utils/laguMisaHelpers';

const LaguMisaCard = ({ lagu }) => {
  // Dapatkan warna kategori
  const categoryColorClass = getCategoryColor(lagu.kategori);
  
  // Format nomor lagu dengan awalan PS
  const formattedNumber = formatNomorLagu(lagu.nomorLagu);
  
  return (
    <Link href={`/lagu-misa/${lagu.id}`} className="block h-full">
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 h-full flex flex-col hover:border-red-200 relative group">
        {/* Nomor PS di bagian atas card */}
        <div className="absolute -right-6 sm:-right-8 top-4 rotate-45 bg-yellow-500 text-white py-0.5 sm:py-1 px-6 sm:px-10 text-xs font-semibold shadow-sm z-10">
          {formattedNumber}
        </div>
        
        {/* Header dengan warna kategori */}
        <div className={`p-2 sm:p-3 ${categoryColorClass} text-white flex items-center justify-between`}>
          <span className="text-xs sm:text-sm font-medium flex items-center">
            <Music size={12} className="mr-1 sm:mr-1.5 sm:w-3.5 sm:h-3.5" />
            {lagu.kategori}
          </span>
        </div>
        
        <div className="p-3 sm:p-4 flex flex-col flex-grow relative">
          {/* Judul Lagu */}
          <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3 line-clamp-2 group-hover:text-red-800 transition-colors">
            {lagu.judul}
          </h3>
          
          {/* Preview lirik dengan efek gradient fade */}
          <div className="relative mt-1 sm:mt-2 mb-3 sm:mb-4 flex-grow">
            <p className="text-gray-500 text-xs sm:text-sm italic line-clamp-2 sm:line-clamp-3">
              {lagu.lirikPreview}
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-6 sm:h-8 bg-gradient-to-t from-white to-transparent"></div>
          </div>
          
          {/* Call to action button */}
          <div className="mt-auto pt-2 border-t border-gray-100">
            <button className="w-full text-xs sm:text-sm text-red-800 hover:text-red-900 py-1 sm:py-1.5 flex items-center justify-center transition-colors group-hover:font-medium">
              <Bookmark size={12} className="mr-1 sm:mr-1.5 sm:w-3.5 sm:h-3.5" />
              Lihat Lirik
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default LaguMisaCard;