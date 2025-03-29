'use client'
import React, { useState } from 'react'

import EventCard from "@/components/eventCard/EventCard";
import KalenderLiturgi from "@/components/kalenderLiturgi/KalenderLiturgi";
import KategoriCard from "@/components/kategoriCard/KategoriCard";
import ModalEvent from '@/components/modal/ModalEvent';

export default function Page() {

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-[#FFF8EB] max-w-screen-2xl w-full mx-auto px-4 md:px-8 items-center justify-center">
      <div className="flex w-full py-5 md:py-10 justify-center">
        <h1 className="md:w-full font-poppins font-bold text-black text-lg md:text-5xl text-center">EVENT DAN KEGIATAN</h1>
      </div>
    
      <div className="flex flex-col xl:flex-row gap-14 ">
        {/* LIST BERITA TERKINI */}
        <div className="flex flex-col lg:gap-7 w-full md:basis-3/4 items-center">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-7 bg-[#dcdcdc78] rounded-3xl max-w-screen-2xl p-4 justify-center">
            <div className="flex flex-col gap-7 basis-1/2 w-full">
              {Array.from({length: 3}, (_, index) =>(
                <div key={index} onClick={() => setShowModal(true)} role="button" tabIndex={0} className="cursor-pointer">
                  <EventCard isModal={false}/>
                </div>
              ))}
            </div>  
      
            <div className="flex flex-col gap-7 basis-1/2 w-full">
            {Array.from({length: 3}, (_, index) =>(
                <div key={index} onClick={() => setShowModal(true)} role="button" tabIndex={0} className="cursor-pointer">
                  <EventCard isModal={false}/>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-7 basis-1/2 w-full">
            {Array.from({length: 3}, (_, index) =>(
                <div key={index} onClick={() => setShowModal(true)} role="button" tabIndex={0} className="cursor-pointer">
                  <EventCard isModal={false}/>
                </div>
              ))}
            </div>  
            <div className="md:hidden flex flex-col gap-7 basis-1/2 w-full">
            {Array.from({length: 3}, (_, index) =>(
                <div key={index} onClick={() => setShowModal(true)} role="button" tabIndex={0} className="cursor-pointer">
                  <EventCard isModal={false}/>
                </div>
              ))}
            </div>  
          </div>
          <div className="flex w-full mt-5 lg:mt-0 justify-between text-xs xl:text-2xl lg:text-lg">
              <button className=" w-max bg-[#FFDF9E] font-poppins font-bold rounded-xl p-5 py-3 text-[#795900] outline outline-[#795900] outline-2">
                  Sebelumnya
              </button>
              <button className=" w-max bg-[#FFDF9E] font-poppins font-bold rounded-xl p-5 py-3  text-[#795900] outline outline-[#795900] outline-2">
                  Selanjutnya
              </button>
          </div>

        </div>

        {/* KALENDER LITURGI */}
        <div className="block md:basis-1/4 w-full">
          {/* Kategori */}
          <KategoriCard/>

          {/* Kalender Liturgi Hari ini */}
          <KalenderLiturgi/>
          
          {/* KMK CHOIR PLAYBUTTON */}
          <div className="mt-5 h-40 overflow-hidden">
            <iframe src="https://open.spotify.com/embed/track/6eZBnAdGV6idwskKvNhSAF?utm_source=generator" width="100%" height="100%" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
          </div>
        </div>
      </div>
      <ModalEvent isVisible={showModal} onClose={() => setShowModal(false)}/>
    </div>
  );
}
