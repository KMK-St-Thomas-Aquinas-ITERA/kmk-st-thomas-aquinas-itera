"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Download, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import Image from "next/image";

const SheetMusicModal = ({ isOpen, onClose, imageUrl, title }) => {
  const modalContentRef = useRef(null);
  const imageRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDownload = () => {
    fetch(imageUrl)
      .then(response => response.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        // Beri nama file yang lebih baik
        const fileName = title ? `${title.replace(/\s+/g, '_')}_partitur.jpg` : 'partitur.jpg';
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();
      })
      .catch(() => alert('Gagal mengunduh gambar.'));
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" 
      onClick={onClose}
    >
      <div 
        ref={modalContentRef} 
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b bg-gray-50 rounded-t-lg">
          <h3 className="font-semibold text-gray-800 truncate">{title || "Partitur Lagu"}</h3>
          <div className="flex items-center gap-2">
            <button onClick={handleDownload} title="Download" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full">
              <Download size={20} />
            </button>
            <button onClick={onClose} title="Tutup" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full">
              <X size={20} />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 flex items-center justify-center">
          <div ref={imageRef} className="relative w-full h-full">
            <Image 
              src={imageUrl} 
              alt={`Partitur untuk ${title}`} 
              fill
              style={{ objectFit: 'contain' }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1000px"
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SheetMusicModal;