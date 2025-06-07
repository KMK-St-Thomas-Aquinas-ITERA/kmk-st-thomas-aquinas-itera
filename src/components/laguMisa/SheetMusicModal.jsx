"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Download, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import Image from "next/image";

const SheetMusicModal = ({ isOpen, onClose, imageUrl, title }) => {
  const modalContentRef = useRef(null);
  const imageRef = useRef(null);
  
  // State baru untuk zoom dan pan
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  // Fungsi untuk handle zoom
  const handleZoom = (direction) => {
    const zoomStep = 0.2;
    setZoom(prevZoom => {
        const newZoom = direction === 'in' ? prevZoom + zoomStep : prevZoom - zoomStep;
        // Batasi zoom antara 50% hingga 300%
        return Math.max(0.5, Math.min(newZoom, 3));
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  // Fungsi untuk handle panning/dragging
  const handleMouseDown = (e) => {
    if (zoom > 1) {
      e.preventDefault();
      setIsDragging(true);
      setStartPos({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      e.preventDefault();
      setPosition({
        x: e.clientX - startPos.x,
        y: e.clientY - startPos.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
  
  // Reset zoom dan posisi saat gambar berubah
  useEffect(() => {
    handleReset();
  }, [imageUrl]);

  // Efek untuk menutup modal dan reset state
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
        // Reset state saat modal ditutup
        setTimeout(() => {
            handleReset();
        }, 200); // Beri sedikit jeda untuk animasi keluar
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
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fadeIn" 
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onClick={onClose}
    >
      <div 
        ref={modalContentRef} 
        className="bg-white rounded-lg shadow-2xl w-full max-w-5xl h-full max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-3 border-b bg-gray-50 rounded-t-lg flex-shrink-0">
          <h3 className="font-semibold text-gray-800 truncate pl-2">{title || "Partitur Lagu"}</h3>
          <div className="flex items-center gap-1">
            {/* Tombol Kontrol Zoom */}
            <button onClick={() => handleZoom('out')} title="Zoom Out" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full disabled:opacity-50" disabled={zoom <= 0.5}>
              <ZoomOut size={20} />
            </button>
            <span className="text-sm font-medium text-gray-700 w-12 text-center">{(zoom * 100).toFixed(0)}%</span>
            <button onClick={() => handleZoom('in')} title="Zoom In" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full disabled:opacity-50" disabled={zoom >= 3}>
              <ZoomIn size={20} />
            </button>
             <button onClick={handleReset} title="Reset Zoom" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full">
              <RotateCcw size={18} />
            </button>
            <div className="border-l h-6 mx-2"></div>
            <button onClick={handleDownload} title="Download" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full">
              <Download size={20} />
            </button>
            <button onClick={onClose} title="Tutup" className="p-2 text-gray-600 hover:bg-gray-200 rounded-full">
              <X size={20} />
            </button>
          </div>
        </header>
        <main className="flex-1 overflow-hidden p-2 bg-gray-200 flex items-center justify-center relative">
          <div
            ref={imageRef}
            className="relative transition-transform duration-100 ease-out"
            style={{ 
                width: '100%', 
                height: '100%',
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                cursor: isDragging ? 'grabbing' : (zoom > 1 ? 'grab' : 'default')
            }}
            onMouseDown={handleMouseDown}
          >
            <Image 
              src={imageUrl} 
              alt={`Partitur untuk ${title}`} 
              fill
              style={{ objectFit: 'contain' }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1000px"
              draggable="false"
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SheetMusicModal;