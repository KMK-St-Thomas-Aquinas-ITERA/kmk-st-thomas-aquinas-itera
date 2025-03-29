"use client";

import React, { useState, useEffect } from "react";
import KmkpediaCard from "@/components/kmkpediaCard/KmkpediaCard";
import ModalKmkPedia from "@/components/modal/ModalKmkPedia";
import { db } from "@/config/firebase"; // Impor konfigurasi Firebase
import { collection, getDocs } from "firebase/firestore"; // Impor Firestore methods

export default function Page() {
  const [showModal, setShowModal] = useState(false);
  const [kmkData, setKmkData] = useState([]); // State untuk menyimpan data
  const [selectedData, setSelectedData] = useState(null); // State untuk menyimpan data yang dipilih

  // Mengambil data dari Firestore saat komponen pertama kali dimuat
  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "kmkpedia"));
        const data = querySnapshot.docs.map((doc) => doc.data());
        setKmkData(data);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };
    fetchData();
  }, []);

  // Fungsi untuk menangani klik pada kartu
  const handleCardClick = (data) => {
    setSelectedData(data); // Set data yang dipilih
    setShowModal(true); // Tampilkan modal
  };

  return (
    <div className="flex flex-col bg-[#FFF8EB] max-w-screen-2xl mx-auto my-auto items-center">
      <div className="flex w-full py-5 md:py-8 justify-center">
        <h1 className="w-72 md:w-full font-poppins font-bold text-black text-2xl md:text-4xl text-center">
          KMK-PEDIA
        </h1>
      </div>
      <div className="flex md:gap-28">
        {/* LIST Kmk-Pedia */}
        <div className="flex flex-row gap-20 basis-1/2 w-full">
          {kmkData.slice(0, 3).map((data, index) => (
            <button key={index} onClick={() => handleCardClick(data)}>
              <KmkpediaCard data={data} />{" "}
              {/* Pass data to KmkpediaCard component */}
            </button>
          ))}
        </div>

      </div>
      <ModalKmkPedia
        isVisible={showModal}
        onClose={() => setShowModal(false)}
        kmkData={selectedData} // Kirim data yang dipilih ke modal
      />{" "}
    </div>
  );
}
