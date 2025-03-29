import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

export default function NotFound() {
  return (
    <div className="bg-[#FFF8EB] min-h-[70vh] flex flex-col items-center justify-center py-20 px-4">
      <Image 
        src="/logokmk.png" 
        width={120} 
        height={120} 
        alt="Logo KMK"
        className="mb-6"
      />
      <h1 className="font-poppins font-bold text-2xl md:text-4xl text-center text-[#261A00] mb-4">
        Halaman tidak ditemukan!
      </h1>
      <p className="font-poppins text-center text-lg mb-8 max-w-md">
        Maaf, halaman yang Anda cari tidak dapat ditemukan. Silakan kembali ke beranda.
      </p>
      <Link href="/" className="bg-[#FFDF9E] font-poppins font-bold rounded-full px-6 py-3 text-[#261A00] outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">
        Kembali ke Beranda
      </Link>
    </div>
  )
}
