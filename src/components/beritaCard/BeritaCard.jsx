import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function BeritaCard({ 
  title = "Selamat Menempuh Ujian Tengah Semester",
  date = "18 Maret 2024",
  tags = ["#UTS"],
  image = "/imageberita.png",
  content = "KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.",
  slug = "/berita/detail-berita"
}) {
  return (
    <div className="flex flex-col md:flex-row overflow-hidden bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 mb-6">
      {/* Image container with proper aspect ratio */}
      <div className="relative md:w-1/3 h-48 md:h-auto overflow-hidden">
        <Image 
          className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
          src={image} 
          height={400} 
          width={400} 
          alt={title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:hidden"></div>
      </div>
      
      {/* Content container */}
      <div className="flex flex-col p-4 md:p-6 md:w-2/3 justify-between relative">
        {/* Tags container */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="inline-flex items-center text-xs font-medium text-gray-600 bg-gray-100 px-2.5 py-0.5 rounded-full">
            {date}
          </span>
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className="inline-flex items-center text-xs font-medium text-[#795900] bg-[#FFDF9E] px-2.5 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* Title */}
        <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
          {title}
        </h2>
        
        {/* Content */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {content}
        </p>
        
        {/* Read more button */}
        <div className="mt-auto">
          <Link 
            href={slug}
            className="inline-flex items-center px-4 py-2 bg-[#795900] text-[#FFDF9E] rounded-lg text-sm font-medium transition-colors hover:bg-[#57503e] focus:outline-none focus:ring-2 focus:ring-[#FFDF9E] focus:ring-offset-2"
          >
            Baca Selengkapnya
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BeritaCard