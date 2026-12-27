"use client";

import React, { useState } from "react";
import { RefreshCw, BookOpen } from "lucide-react";
import { apiUrl } from "@/lib/api";

export default function UpdateRenunganSection() {
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const handleUpdate = async () => {
    if (
      !window.confirm(
        "Proses ini akan mengambil data renungan terbaru untuk hari ini. Lanjutkan?"
      )
    ) {
      return;
    }

    setIsUpdating(true);
    setMessage("Sedang memperbarui data renungan, mohon tunggu...");
    setMessageType("info");

    try {
      const response = await fetch(apiUrl("/api/renunganData"));
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Terjadi kesalahan pada server saat update."
        );
      }

      const successMsg = `Update berhasil! Data renungan untuk tanggal ${result.tanggal} telah diperbarui.`;
      setMessage(successMsg);
      setMessageType("success");
      alert(successMsg);
    } catch (error) {
      console.error("Gagal mengupdate renungan:", error);
      const errorMsg = `Error: ${error.message}`;
      setMessage(errorMsg);
      setMessageType("error");
      alert(errorMsg);
    } finally {
      setIsUpdating(false);
      setTimeout(() => setMessage(""), 10000);
    }
  };

  const messageColor = {
    info: "text-blue-600",
    success: "text-green-600",
    error: "text-red-600",
  };

  return (
    <div className="p-6 bg-orange-50 rounded-xl shadow-lg border border-b-3 border-orange-200 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
      <div>
        <h4 className="font-bold text-lg text-gray-800">
          Update Renungan Harian
        </h4>
        <p className="text-sm text-gray-600 mt-1">
          Jalankan proses scraping untuk mengambil data renungan harian terbaru
          dari renunganpkarmcse.com.
        </p>
        {message && (
          <p
            className={`text-sm font-medium mt-2 ${messageColor[messageType]}`}
          >
            {message}
          </p>
        )}
      </div>
      <button
        onClick={handleUpdate}
        disabled={isUpdating}
        className="w-full sm:w-auto px-5 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center justify-center gap-2 disabled:bg-orange-400 disabled:cursor-wait transition-all duration-200 shadow-md hover:shadow-lg"
      >
        {isUpdating ? (
          <RefreshCw size={18} className="animate-spin" />
        ) : (
          <BookOpen size={18} />
        )}
        <span>{isUpdating ? "Sedang Memproses..." : "Update Renungan"}</span>
      </button>
    </div>
  );
}
