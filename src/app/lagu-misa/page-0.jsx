'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, Music, ArrowUp } from 'lucide-react';
import LaguMisaCard from '@/components/laguMisaCard/LaguMisaCard';
import BringToTop from '@/components/button/BringToTop';

// Data dummy untuk lagu-lagu misa dengan nomor lagu
const dummyLagu = [
  {
    id: '1',
    nomorLagu: '001',
    judul: 'Jangan Lelah',
    kategori: 'Pembuka',
    pengarang: 'Pst. Antonius Budi',
    tahun: '2010',
    lirikPreview: 'Jangan lelah bekerja di ladang Tuhan\nWalau terik matahari menyengat...',
    lirik: `Jangan lelah bekerja di ladang Tuhan
Walau terik matahari menyengat
Jangan lelah bermisi bagi Tuhan
Walau banyak orang menentang

Ingatlah selalu firman Tuhan
Yang telah memanggilmu
Untuk menjadi saksiNya
Di mana pun engkau berada

Tuaian memang banyak
Pekerja sangat sedikit
Berdoalah kepada Tuhan
Agar ada pekerja-pekerja baru`
  },
  {
    id: '2',
    nomorLagu: '002',
    judul: 'Tuhan Kasihanilah Kami',
    kategori: 'Kyrie',
    pengarang: 'Antonius Soetanta',
    tahun: '1998',
    lirikPreview: 'Tuhan kasihanilah kami\nKristus kasihanilah kami...',
    lirik: `Tuhan kasihanilah kami
Kristus kasihanilah kami
Tuhan kasihanilah kami

Tuhan kasihanilah kami
Kristus kasihanilah kami
Tuhan kasihanilah kami`
  },
  // ... data lagu lainnya
];

// Tambahkan lebih banyak lagu untuk mencapai sekitar 100 lagu
const generateMoreLagu = () => {
  const additionalLagu = [];
  const categories = ['Pembuka', 'Persembahan', 'Komuni', 'Penutup', 'Mazmur', 'Kyrie', 'Bapa Kami', 'Anak Domba Allah'];
  
  for (let i = 9; i <= 100; i++) {
    // Format nomor lagu dengan leading zeros
    const nomorLagu = i.toString().padStart(3, '0');
    
    additionalLagu.push({
      id: i.toString(),
      nomorLagu: nomorLagu,
      judul: `Lagu Misa ${i}`,
      kategori: categories[Math.floor(Math.random() * categories.length)],
      pengarang: `Pengarang ${Math.floor(i / 10) + 1}`,
      tahun: (2000 + Math.floor(Math.random() * 25)).toString(),
      lirikPreview: `Ini adalah preview lirik lagu nomor ${i}...\nBaris kedua dari lirik lagu...`,
      lirik: `Ini adalah lirik lagu nomor ${i}
Baris kedua dari lirik lagu
Baris ketiga dari lirik lagu

Ini adalah bait kedua dari lirik lagu
Dengan beberapa baris
Untuk menunjukkan formatnya

Dan ini adalah bait terakhir
Dari lagu misa nomor ${i}
Sebuah lagu yang indah`
    });
  }
  
  return [...dummyLagu, ...additionalLagu];
};

const allLagu = generateMoreLagu();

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

const LaguMisaPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [filteredLagu, setFilteredLagu] = useState(allLagu);
  const [showFilters, setShowFilters] = useState(false);
  
  const categories = ['Pembuka', 'Persembahan', 'Komuni', 'Penutup', 'Mazmur', 'Kyrie', 'Bapa Kami', 'Anak Domba Allah'];
  
  useEffect(() => {
    let result = allLagu;
    
    if (searchTerm) {
      result = result.filter(lagu => 
        lagu.judul.toLowerCase().includes(searchTerm.toLowerCase()) || 
        lagu.pengarang.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lagu.lirik.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lagu.nomorLagu.includes(searchTerm) // Mencari berdasarkan nomor lagu
      );
    }
    
    if (selectedCategory) {
      result = result.filter(lagu => lagu.kategori === selectedCategory);
    }
    
    setFilteredLagu(result);
  }, [searchTerm, selectedCategory]);
  
  return (
    <div className="min-h-screen bg-yellow-50 pb-20">
      {/* Hero Section dengan gambar background */}
      <div 
        className="relative text-white py-16 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url('/bg-gereja.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Overlay gradient untuk memastikan teks tetap terbaca */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10 px-4">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center justify-center mb-6">
              <Music size={40} className="text-yellow-300" />
              <h1 className="text-4xl md:text-5xl font-bold ml-3">Lagu Misa</h1>
            </div>
            <p className="text-center text-xl max-w-3xl mx-auto text-yellow-100 mb-4">
              Kumpulan lagu-lagu misa untuk mengiringi perayaan liturgi. Temukan lirik lagu sesuai dengan kebutuhan Anda.
            </p>
          </div>
        </div>
      </div>
      
      {/* Search Section - sekarang terpisah dari judul */}
      <div className="bg-yellow-50 py-6 shadow-md">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="relative">
            <div className="flex items-center bg-white rounded-lg shadow-md overflow-hidden">
              <div className="flex-grow relative">
                <input
                  type="text"
                  placeholder="Cari nomor, judul, lirik, atau pengarang lagu..."
                  className="w-full px-4 py-3 pl-12 rounded-l-lg text-gray-800 focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute left-4 top-3.5 text-gray-500" size={20} />
              </div>
              <button
                className="bg-red-800 hover:bg-red-900 text-white h-full px-4 py-3 flex items-center text-sm font-medium transition-colors duration-200"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter size={16} className="mr-2" />
                Filter
              </button>
            </div>
            
            {/* Filters */}
            {showFilters && (
              <div className="mt-4 bg-white rounded-lg shadow-md p-4 text-gray-800 animate-fadeIn">
                <h3 className="font-medium mb-3 text-gray-700">Filter berdasarkan kategori:</h3>
                <div className="flex flex-wrap gap-2">
                  <button 
                    className={`px-3 py-1 rounded-full text-sm ${selectedCategory === '' ? 'bg-yellow-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                    onClick={() => setSelectedCategory('')}
                  >
                    Semua
                  </button>
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`px-3 py-1 rounded-full text-sm ${selectedCategory === category ? 'bg-red-800 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Lagu List Section */}
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedCategory ? `Lagu ${selectedCategory}` : 'Semua Lagu Misa'} 
            <span className="text-gray-500 ml-2 text-lg">({filteredLagu.length})</span>
          </h2>
          
          {selectedCategory && (
            <button 
              className="text-red-800 hover:text-red-900 text-sm font-medium flex items-center"
              onClick={() => setSelectedCategory('')}
            >
              Lihat semua lagu
            </button>
          )}
        </div>
        
        {filteredLagu.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada lagu yang ditemukan. Coba kata kunci lain.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredLagu.map(lagu => (
              <div key={lagu.id} className="transform transition duration-300 hover:-translate-y-1">
                <LaguMisaCard lagu={lagu} />
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Back to top button */}
      <BringToTop />
    </div>
  );
};

export default LaguMisaPage;