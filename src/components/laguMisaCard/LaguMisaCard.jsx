import React from 'react';
import Link from 'next/link';
import { User, Calendar } from 'lucide-react';

// Perbaikan: Tetapkan warna kategori secara konsisten
const getCategoryColor = (kategori) => {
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

const LaguMisaCard = ({ lagu }) => {
  // Dapatkan warna kategori sebelum render
  const categoryColorClass = getCategoryColor(lagu.kategori);
  
  return (
    <Link href={`/lagu-misa/${lagu.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">
        <div className={`p-2 text-white text-xs font-medium ${categoryColorClass}`}>
          {lagu.kategori}
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-800">{lagu.judul}</h3>
            <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              No. {lagu.nomorLagu}
            </span>
          </div>
          
          <div className="flex items-center text-gray-600 mb-2">
            <User size={16} className="mr-2" />
            <span className="text-sm">{lagu.pengarang}</span>
          </div>
          
          <div className="flex items-center text-gray-600 mb-3">
            <Calendar size={16} className="mr-2" />
            <span className="text-sm">{lagu.tahun}</span>
          </div>
          
          <p className="text-gray-500 text-sm line-clamp-3 mb-4 flex-grow">
            {lagu.lirikPreview}
          </p>
          
        </div>
      </div>
    </Link>
  );
};

export default LaguMisaCard;