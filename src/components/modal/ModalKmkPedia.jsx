import React from 'react';
import Image from 'next/image';

function ModalKmkPedia({ isVisible, onClose, kmkData }) {
    if (!isVisible) return null;

    return (
        <div onClick={() => onClose()} className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
            <div className="flex gap-10 items-center">
                {/* Previous Button */}
                <button className='flex items-center'>
                    <Image
                        className="w-14 h-14 aspect-square object-cover drop-shadow-2xl items-center"
                        src="/arrow_left.png"
                        height={1080}
                        width={1080}
                        alt="Arrow Left"
                    />
                </button>
                <div className="outline outline-black outline-4 rounded-xl w-auto flex flex-col max-w-screen-xl max-h-screen-xl items-center transition-all duration-300 hover:scale-105">
                    {/* Image from Firebase */}
                    <Image
                        className="w-64 md:w-96 h-full aspect-square object-cover drop-shadow-2xl items-center rounded-t-xl"
                        src={kmkData.imageUrl}  // Dynamically set the image URL from kmkData
                        alt={kmkData.title || 'Gambar Berita'}
                        width={500}  // Optional: Set width as per your requirement
                        height={500} // Optional: Set height as per your requirement
                    />
                    <hr className='h-1' />
                    <div className="w-96 font-poppins flex flex-col px-5 md:px-4 pt-2 bg-[#e3dacf] pb-2 rounded-b-xl">
                        <h1 className="text-xs xl:text-xl lg:text-lg font-bold text-center">
                            {kmkData.title || 'Judul KMK-PEDIA #1'}
                        </h1>
                        <h2 className="text-xs xl:text-lg lg:text-base text-center">
                            {kmkData.releaseDate || 'Sabtu, 13 April 2024'}
                        </h2>
                    </div>
                </div>

                {/* Next Button */}
                <button className='flex flex-col items-center w-max gap-20'>
                    <Image
                        className="w-14 h-14 aspect-square object-cover drop-shadow-2xl items-center"
                        src="/arrow_right.png"
                        height={1080}
                        width={1080}
                        alt="Arrow Right"
                    />
                </button>
            </div>
        </div>
    );
}

export default ModalKmkPedia;
