"use client";  

import React, { useState, useEffect, useRef } from 'react';  
import { db } from '@/config/firebase';  
import { doc, getDoc } from 'firebase/firestore';  
import { format } from 'date-fns';  
import { id } from 'date-fns/locale';  
import { 
  FaChevronLeft, 
  FaChevronRight, 
  FaCalendarAlt, 
  FaBible, 
  FaChurch, 
  FaCross,
  FaPray,
  FaRegStar
} from 'react-icons/fa';

function KalenderLiturgi() {  
  const [date, setDate] = useState(new Date());  
  const [liturgiData, setLiturgiData] = useState(null);  
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const kalenderRef = useRef(null);

  const fetchLiturgiData = async (selectedDate) => {  
    try {  
      setLoading(true);  
      
      const namaBulan = format(selectedDate, 'MMMM', { locale: id });  
      const capitalizedNamaBulan = namaBulan.charAt(0).toUpperCase() + namaBulan.slice(1);  
      const hari = selectedDate.getDate().toString();
      
      setSelectedDay(selectedDate.getDate());
      
      const docRef = doc(db, "kalender", capitalizedNamaBulan, "hari", hari);  
      const docSnap = await getDoc(docRef);  
      
      if (docSnap.exists()) {  
        setLiturgiData(docSnap.data());  
      } else {  
        console.log("Tidak ada data liturgi untuk tanggal ini");  
        setLiturgiData(null);  
      }  
    } catch (error) {  
      console.error("Error fetching liturgi data:", error);  
      setLiturgiData(null);  
    } finally {  
      setLoading(false);  
    }  
  };  

  useEffect(() => {  
    fetchLiturgiData(date);  
  }, [date]);  

  // Menentukan warna liturgis yang sesuai
  const getColorClass = (color) => {
    const colorMap = {
      'Warna Liturgi Ungu': 'bg-purple-800',
      'Warna Liturgi Putih': 'bg-gray-50',
      'Warna Liturgi Merah': 'bg-red-700',
      'Warna Liturgi Hijau': 'bg-green-700',
      'Warna Liturgi Hitam': 'bg-black',
      'Warna Liturgi Merah Muda': 'bg-pink-500'
    };
    
    return colorMap[color] || 'bg-purple-800'; // Default ke Ungu jika tidak ada
  };

  const handleDayClick = (dayNum) => {
    if (!dayNum) return; // Skip empty day cells
    
    const newDate = new Date(date.getFullYear(), date.getMonth(), dayNum);
    setDate(newDate);
    fetchLiturgiData(newDate);
    
    // Scroll ke atas kalender setelah pemilihan tanggal
    if (kalenderRef.current) {
      setTimeout(() => {
        // Scroll ke posisi yang lebih tinggi dengan menghitung offset
        window.scrollTo({
          top: kalenderRef.current.offsetTop - 85, // Offset 20px dari atas elemen
          behavior: 'smooth'
        });
      }, 100); // Delay kecil untuk memastikan state terupdate dulu
    }
  };

  const renderCalendar = () => {  
    const currentMonth = format(date, 'MMMM yyyy', { locale: id });  
    const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();  
    const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1).getDay();  
    // Adjust for Monday as first day
    const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];  
    const dates = [];  

    // Tambahkan tanggal kosong di awal  
    for (let i = 0; i < adjustedFirstDay; i++) {  
      dates.push(null);  
    }  

    // Tambahkan tanggal aktual  
    for (let i = 1; i <= daysInMonth; i++) {  
      dates.push(i);  
    }  

    const today = new Date();
    const isCurrentMonth = date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();

    return (  
      <div className="bg-white rounded-lg shadow-md p-4 border border-[#d9ba6d]">  
        <div className="flex justify-between items-center mb-4 border-b-2 border-[#d9ba6d] pb-3">  
          <button   
            onClick={() => setDate(new Date(date.getFullYear(), date.getMonth() - 1, 1))}  
            className="hover:bg-[#fcedc6] p-2 rounded-full text-[#795900] transition-all"  
            aria-label="Bulan sebelumnya"
          >  
            <FaChevronLeft />  
          </button>  
          <h2 className="text-xl font-bold text-[#795900] flex items-center">
            <FaCalendarAlt className="mr-2 text-[#d9ba6d]" />
            {currentMonth}
          </h2>  
          <button   
            onClick={() => setDate(new Date(date.getFullYear(), date.getMonth() + 1, 1))}  
            className="hover:bg-[#fcedc6] p-2 rounded-full text-[#795900] transition-all"  
            aria-label="Bulan berikutnya"
          >  
            <FaChevronRight />  
          </button>  
        </div>  
        <div className="grid grid-cols-7 text-center gap-1">  
          {days.map(day => (  
            <div key={day} className="font-bold text-[#795900] py-1">{day}</div>  
          ))}  
          {dates.map((dateNum, index) => (  
            <div   
              key={index}
              onClick={() => dateNum && handleDayClick(dateNum)}   
              className={`p-2 rounded-full cursor-pointer transition-all duration-200 ${  
                dateNum === selectedDay
                  ? 'bg-[#d9ba6d] text-white font-bold shadow-md transform scale-105'
                  : dateNum && isCurrentMonth && dateNum === today.getDate()
                  ? 'bg-[#fcedc6] text-[#795900] font-semibold'
                  : dateNum 
                  ? 'hover:bg-[#fcedc6]/30 text-gray-700' 
                  : ''
              }`}  
            >  
              {dateNum}
              {dateNum === selectedDay && (
                <div className="absolute w-1 h-1 rounded-full bg-white mx-auto left-0 right-0 bottom-1"></div>
              )}  
            </div>  
          ))}  
        </div>  
      </div>  
    );  
  };

  // Set color based on liturgiData.warna
  const liturgiColor = liturgiData?.warna || 'Ungu';
  const colorClass = getColorClass(liturgiColor);

  return (  
    <div ref={kalenderRef} className="bg-white rounded-xl shadow-2xl border-2 border-[#d9ba6d] overflow-hidden font-poppins">  
      {/* Header dengan desain katolik */}  
      <div className="bg-gradient-to-r from-[#fcedc6] to-[#795900] p-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <FaCross className="text-9xl text-white" />
          </div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center">
          <FaCross className="text-white text-2xl mb-2" />
          <h1 className="text-3xl font-bold text-white tracking-wide mb-2">Kalender Liturgi</h1>
          
          {/* Tanggal dipindahkan di bawah judul */}
          <p className="text-xl font-bold text-white">  
            {format(date, 'EEEE, d MMMM yyyy', { locale: id })}  
          </p>  
        </div>
      </div>  

      {/* Informasi Liturgi */}  
      <div className="p-6 bg-white border-b border-[#fcedc6]">
        <div className="flex flex-col gap-4">
          {/* Perayaan - Horizontal & sekarang di atas */}  
          <div className="bg-[#fcedc6]/30 rounded-lg p-4 shadow-sm border border-[#fcedc6] w-full">  
            <div className="flex items-center justify-center mb-3">  
              <FaChurch className="mr-2 text-[#795900]" />  
              <h3 className="font-bold text-[#795900] text-center">Perayaan</h3>  
            </div>  
            <div className="bg-white text-center p-3 rounded-lg text-[#795900] shadow-inner border border-[#fcedc6]">  
              {loading ? (
                <div className="animate-pulse h-7 bg-gray-200 rounded"></div>
              ) : (
                <p className="text-lg font-medium">{liturgiData?.perayaan || 'Perayaan tidak tersedia'}</p>
              )}  
            </div>  
          </div>  

          {/* Warna Liturgi - Horizontal & sekarang di bawah perayaan */}  
          <div className="bg-[#fcedc6]/30 rounded-lg p-4 shadow-sm border border-[#fcedc6] w-full">  
            <div className="flex items-center justify-center mb-3">  
              <FaPray className="mr-2 text-[#795900]" />  
              <h3 className="font-bold text-[#795900] text-center">Warna Liturgi</h3>  
            </div>  
            <div className={`${colorClass} text-center py-5 px-2 rounded-lg shadow-inner font-semibold ${liturgiColor === 'Putih' ? 'text-gray-800' : 'text-white'}`}>  
            </div>  
          </div>
        </div>  
      </div>  

      {/* Bacaan */}  
      <div className="px-6 pt-4 pb-6 bg-[#fcedc6]/20">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-[#fcedc6] w-full">  
          <div className="flex items-center justify-center mb-3">  
            <FaBible className="mr-2 text-[#795900]" />  
            <h3 className="font-bold text-[#795900] text-center">Bacaan Hari Ini</h3>  
          </div>  
          <div className="bg-[#fcedc6]/30 p-4 rounded-lg text-[#795900] shadow-inner border border-[#fcedc6]">
            {loading ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            ) : liturgiData?.bacaan ? (
              <ul className="space-y-2">
                {liturgiData.bacaan.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <FaRegStar className="mr-2 text-[#d9ba6d] mt-1 text-xs" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Keb. 2:1a,12-22; Mzm. 34:17-18,19-20,21,23; Yoh. 7:1-2,10,25-30</p>
            )}
          </div>  
        </div>  
      </div>  

      {/* Kalender */}  
      <div className="p-6 bg-gradient-to-b from-white to-[#fcedc6]/30">  
        {renderCalendar()}  
      </div>  
      
      {/* Footer */}
      <div className="px-6 pb-4 text-center">
        <p className="text-xs text-[#795900] italic">sumber: imankatolik.or.id</p>
      </div>
    </div>  
  );  
}  

export default KalenderLiturgi;