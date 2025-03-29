import React from 'react';
import { Music, User, Calendar, Tag } from 'lucide-react';

const DetailLagu = ({ lagu }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <div className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium mr-3">
            No. {lagu.nomorLagu}
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getCategoryColor(lagu.kategori)}`}>
            {lagu.kategori}
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">{lagu.judul}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center text-gray-700">
            <User size={20} className="mr-2 text-red-800" />
            <div>
              <p className="text-sm text-gray-500">Pengarang</p>
              <p className="font-medium">{lagu.pengarang}</p>
            </div>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Calendar size={20} className="mr-2 text-red-800" />
            <div>
              <p className="text-sm text-gray-500">Tahun</p>
              <p className="font-medium">{lagu.tahun}</p>
            </div>
          </div>
          
          <div className="flex items-center text-gray-700">
            <Tag size={20} className="mr-2 text-red-800" />
            <div>
              <p className="text-sm text-gray-500">Kategori</p>
              <p className="font-medium">{lagu.kategori}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <h2 className="flex items-center text-xl font-semibold mb-4 text-gray-800">
          <Music size={22} className="mr-2 text-red-800" />
          Lirik Lagu
        </h2>
        
        <div className="whitespace-pre-line text-gray-700 leading-relaxed">
          {lagu.lirik}
        </div>
      </div>
    </div>
  );
};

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

export default DetailLagu;