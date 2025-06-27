"use client";

import { useState } from 'react';
import { Flower,X } from 'lucide-react';

export default function FloatingButton() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);

  const buttonStyle = {
    backgroundColor: '#1E2939'
  };

  return (
    <>
      <button
        onClick={openPopup}
        className="fixed bottom-6 left-6 px-4 py-3 text-white font-medium rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 z-50"
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#2a3441';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#1E2939';
        }}
      >
        Butuh Semangat? Klik Yuk!
      </button>

      {isPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-[9999] p-4 bg-opacity-80 backdrop-blur-[2px]">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full mx-4 p-8 relative transform transition-all duration-300 scale-100">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors duration-200"
              aria-label="Close popup"
            >
              <X size={24} />
            </button>

            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl" role="img" aria-label="sparkles">✨</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Semangat Rohani</h2>
              </div>
              
              <div className="text-lg text-gray-700 leading-relaxed italic">
                "Hendaknya pedang Roh, yaitu firman Allah, diam berlimpah-limpah dalam mulut dan hatimu, dan segala sesuatu yang harus kamu lakukan, lakukanlah itu dalam Sabda Tuhan."
              </div>

              <div className="mt-8">
                <button
                  onClick={closePopup}
                  className="px-6 py-2 text-white rounded-lg font-medium transition-colors duration-200"
                  style={buttonStyle}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#2a3441';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#1E2939';
                  }}
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}