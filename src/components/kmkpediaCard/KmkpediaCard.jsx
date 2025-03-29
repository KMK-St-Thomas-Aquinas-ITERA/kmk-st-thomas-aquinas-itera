import Image from 'next/image'
import React from 'react'

function KmkpediaCard({ data }) { // Menerima props 'data'
  return (
    <div className="flex flex-col max-w-screen-xl max-h-screen-xl items-center transition-all duration-300 hover:scale-105">
        {/* Menampilkan gambar dari data jika ada */}
        <Image 
            className="w-32 md:w-60 h-full aspect-square object-cover drop-shadow-2xl items-center"
            src={data.imageUrl || "/imageberita.png"} // Menampilkan gambar dari data atau fallback ke gambar default
            height={1080} 
            width={1080} 
            alt={data.title || "Gambar Berita"} // Menampilkan alt text dari data atau fallback ke default
        />
        
        {/* Menampilkan title dan description dari data */}
        <div className="text-center mt-4">
            <h3 className="font-semibold text-lg">{data.title || "Judul Tidak Tersedia"}</h3>
            <p className="text-sm">{data.description || "Deskripsi Tidak Tersedia"}</p>
        </div>
    </div>
  )
}

export default KmkpediaCard
