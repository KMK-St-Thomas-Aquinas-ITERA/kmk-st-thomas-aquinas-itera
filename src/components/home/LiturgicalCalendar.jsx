// components/LiturgicalCalendar.jsx
"use client";

import React from "react";

const LiturgicalCalendar = ({
  date = "23 Mar 2025",
  liturgicalColor = "Ungu",
  title = "HARI MINGGU PRAPASKAH III",
  readings = {
    first: "Kel 20:1-17",
    psalm: "19:8.9.10.11",
    second: "1Kor 1:22-25",
    gospel: "Yoh 2:13-25",
  },
  source = "imankatolik.or.id",
}) => {
  // Map liturgical colors to their background and text colors
  const colorClasses = {
    Ungu: "bg-purple-100 text-purple-800 border-purple-200",
    Hijau: "bg-green-100 text-green-800 border-green-200",
    Merah: "bg-red-100 text-red-800 border-red-200",
    Putih: "bg-gray-100 text-gray-800 border-gray-200",
  };

  const colorClass = colorClasses[liturgicalColor] || colorClasses["Ungu"];

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5 sm:mb-6 transform transition-all duration-500 hover:shadow-xl">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FC696D]/80 to-[#9a0000]/80 mix-blend-multiply"></div>
        <div className="h-16 sm:h-20 md:h-24 bg-gradient-to-r from-[#FC696D] to-[#9a0000] flex items-center justify-between px-4 sm:px-6">
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-0 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 mr-1.5 sm:mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Kalender Liturgi
          </h3>
        </div>
        <div className="p-3 sm:p-4 md:p-6 bg-white rounded-b-xl shadow-inner relative overflow-hidden hover:shadow-lg">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FC696D] to-[#f8c838]"></div>
          <div className="flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
              <h4 className="text-base sm:text-lg font-bold text-gray-900 flex items-center">
                <span className="inline-block w-1 h-5 sm:h-6 bg-[#FC696D] mr-2 rounded-full"></span>
                {date}
              </h4>
              <span
                className={`px-2 py-0.5 sm:px-2.5 sm:py-1 ${colorClass} text-xs rounded-full font-medium shadow-sm`}
              >
                {liturgicalColor}
              </span>
            </div>
            <div className="p-2 sm:p-3 md:p-4 bg-gray-50 rounded-lg mb-3 sm:mb-4 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-100/30 text-7xl font-thin z-0">
                ✝
              </div>

              <div className="relative z-10">
                <h5 className="text-sm sm:text-base md:text-xl font-bold text-gray-900 mb-1.5 sm:mb-2 text-center">
                  {title}
                </h5>
                <div className="h-0.5 w-12 sm:w-16 md:w-20 bg-[#FC696D] mx-auto mb-3 sm:mb-4"></div>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                    <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                      Bacaan I
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                      {readings.first}
                    </span>
                  </div>
                  <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                    <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                      Mazmur
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                      {readings.psalm}
                    </span>
                  </div>
                  <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                    <span className="text-xs font-semibold text-gray-600 block mb-0.5 sm:mb-1">
                      Bacaan II
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-gray-900 block">
                      {readings.second}
                    </span>
                  </div>
                  <div className="bg-white p-2 sm:p-3 rounded-lg shadow-sm border border-gray-100 hover:border-[#FC696D]/20 transition-colors duration-200">
                    <span className="text-xs font-semibold text-[#FC696D]/80 block mb-0.5 sm:mb-1">
                      Injil
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#FC696D] block">
                      {readings.gospel}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Source attribution */}
            <div className="flex justify-end mt-1">
              <span className="text-xs text-gray-500 flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 mr-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.172 13.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.102 1.101"
                  />
                </svg>
                {source}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiturgicalCalendar;
