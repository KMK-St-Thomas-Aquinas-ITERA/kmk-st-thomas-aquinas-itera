import React from 'react'
import Image from 'next/image'

function ModalEvent({ isVisible, onClose }) {
    if(!isVisible) return null;

    return (
        <div onClick={() => onClose()}  className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center gap-10">
            <button className='flex items-center'>
                <Image 
                    className="w-14 h-14 aspect-square object-cover drop-shadow-2xl items-center"
                    src="/arrow_left.png" 
                    height={1080} 
                    width={1080} 
                    alt="Gambar Berita"
                />
            </button>

            <div className="max-w-screen-xl bg-[#FFDF9E] rounded-3xl shadow-xl overflow-hidden">
                <div className="relative bg-cover bg-center h-96 flex items-center justify-center">
                    <img
                        src="/image23.png"
                        alt="Background Image"
                        className="absolute inset-0 w-full h-full object-cover filter brightness-75"
                    />
                    <div className="items-end absolute inset-0 bg-gradient-to-t from-black to-transparent grid grid-cols-6">
                        <div className="col-span-2 p-4">
                            <p className="text-2xl lg:text-2xl font-bold text-white">KEPENGURUSAN 2023/2024</p>
                            <button className="bg-[#E7C681] rounded-xl outline outline-black outline-2 px-4">#KMK-GATHERING</button>
                        </div>
                        <div className="p-4">
                            <p className="text-xl lg:text-xl font-bold text-white">Tempat</p>
                            <p className="text-sm lg:text-sm  text-white">TAHURA CAMP</p>
                        </div>
                        <div className="p-4">
                            <p className="text-xl lg:text-xl font-bold text-white">Tanggal</p>
                            <p className="text-sm lg:text-sm  text-white">21 - 22 Oktober 2023</p>
                        </div>
                        <div className="p-4">
                            <p className="text-xl lg:text-xl font-bold text-white">Hasil Dokumentasi</p>
                            <p className="text-sm lg:text-sm  text-white">facebook.com</p>
                        </div>
                        <div className="p-4 flex flex-col items-end justify-end text-right">
                            <p className="text-xl lg:text-xl font-bold text-white">Scan untuk melihat dokumentasi</p>
                            <img src="/bg-qr.png" alt="QR Code" className="cursor-pointer w-24 h-24 md:w-32 md:h-32"/>
                            
                        </div>
                    </div>
                </div>
                <div className="p-5 md:flex md:justify-between">
                    <div className="md:pr-5">
                        <p className="text-base md:text-lg font-poppins">
                            KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan. KMK St. Thomas Aquinas ITERA mengucapkan selamat menghadapi UTS untuk seluruh mahasiswa/i ITERA. Selalu andalkan Tuhan disetiap langkah yang kita ambil agar kiranya hasil yang kita dapat nantinya bisa menjadi hasil yang terbaik bisa kita dapatkan.
                        </p>
                    </div>
                </div>
            </div> 
            <button className='flex flex-col items-center w-max gap-20'>
                <Image 
                    className="w-14 h-14 aspect-square object-cover drop-shadow-2xl"
                    src="/arrow_right.png" 
                    height={1080} 
                    width={1080} 
                    alt="Gambar Berita"
                />  
            </button>
                 
        </div>
    )
}

export default ModalEvent