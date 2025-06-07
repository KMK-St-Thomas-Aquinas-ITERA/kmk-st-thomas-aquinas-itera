"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { db } from "@/config/firebase";
import {
  collection,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  Search,
  XCircle,
  Save,
  Ban,
  AlertTriangle,
  UploadCloud,
  LinkIcon,
} from "lucide-react";
import { formatNomorLagu } from "@/utils/laguMisaHelpers";

// --- Komponen LaguMisaForm ---
const LaguMisaForm = ({
  currentLagu,
  onSave,
  onCancel,
  isLoading,
  serverError,
}) => {
  const [formData, setFormData] = useState({
    tipe: "PS",
    nomorLagu: "",
    judul: "",
    kategori: "",
    lirik: "",
    lirikPreview: "",
    sheetMusicUrl: "",
  });
  const [formError, setFormError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (currentLagu) {
      setFormData({
        tipe: currentLagu.tipe || "PS",
        nomorLagu: currentLagu.nomorLagu || "",
        judul: currentLagu.judul || "",
        kategori: currentLagu.kategori || "",
        lirik: currentLagu.lirik
          ? String(currentLagu.lirik).replace(/\\n/g, "\n")
          : "",
        lirikPreview: currentLagu.lirikPreview || "",
        sheetMusicUrl: currentLagu.sheetMusicUrl || "",
      });
    } else {
      setFormData({
        tipe: "PS",
        nomorLagu: "",
        judul: "",
        kategori: "",
        lirik: "",
        lirikPreview: "",
        sheetMusicUrl: "",
      });
    }
    setFormError("");
  }, [currentLagu]);

  useEffect(() => {
    if (serverError) {
      setFormError(serverError);
    }
  }, [serverError]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setFormError("");
    const formDataApi = new FormData();
    formDataApi.append("file", file);

    try {
      const response = await fetch("/api/upload-sheet-music", {
        method: "POST",
        body: formDataApi,
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Gagal mengunggah file.");
      }

      setFormData((prev) => ({ ...prev, sheetMusicUrl: result.url }));
      alert("Upload partitur berhasil!");
    } catch (error) {
      console.error("Upload error:", error);
      setFormError(error.message);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const generateLirikPreview = (lirikLengkap, lines = 2) => {
    if (!lirikLengkap) return "";
    const allLines = lirikLengkap.split("\n");
    const preview = allLines.slice(0, lines).join("\n");
    return preview + (allLines.length > lines ? "..." : "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    if (
      !formData.nomorLagu ||
      !formData.judul ||
      !formData.kategori ||
      !formData.lirik
    ) {
      setFormError("Nomor Lagu, Judul, Kategori, dan Lirik wajib diisi.");
      return;
    }
    if (isNaN(parseInt(formData.nomorLagu))) {
      setFormError("Nomor Lagu harus berupa angka.");
      return;
    }
    if (parseInt(formData.nomorLagu) <= 0) {
      setFormError("Nomor Lagu harus positif.");
      return;
    }

    let dataToSubmit = { ...formData };
    dataToSubmit.lirik = dataToSubmit.lirik.replace(/\n/g, "\\n");

    if (!dataToSubmit.lirikPreview && formData.lirik) {
      dataToSubmit.lirikPreview = generateLirikPreview(formData.lirik);
    }

    if (dataToSubmit.lirikPreview === "") {
      delete dataToSubmit.lirikPreview;
    }

    await onSave(dataToSubmit, currentLagu ? currentLagu.firestoreId : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-xl space-y-4 mb-8 border border-gray-200"
    >
      <h2 className="text-2xl font-semibold text-gray-800 border-b pb-3 mb-6">
        {currentLagu ? "Edit Lagu Misa" : "Tambah Lagu Misa Baru"}
      </h2>

      {formError && (
        <div
          className="bg-red-100 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded relative mb-4"
          role="alert"
        >
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <div>
              <p className="font-bold">Error</p>
              <p className="text-sm">{formError}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label
            htmlFor="tipe"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Tipe Lagu <span className="text-red-500">*</span>
          </label>
          <select
            name="tipe"
            id="tipe"
            value={formData.tipe}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg ..."
            required
            disabled={isLoading || !!currentLagu} // Nonaktifkan jika edit
          >
            <option value="PS">PS (Puji Syukur)</option>
            <option value="MB">MB (Madah Bakti)</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label
            htmlFor="nomorLagu"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nomor Lagu (cth: 321) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="nomorLagu"
            id="nomorLagu"
            value={formData.nomorLagu}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg ..."
            required
            disabled={isLoading || !!currentLagu}
            placeholder="Masukkan nomor lagu"
          />
          {currentLagu && (
            <p className="text-xs text-gray-500 mt-1">
              Nomor lagu tidak dapat diubah saat edit.
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="kategori"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Kategori <span className="text-red-500">*</span>
          </label>
          <select
            name="kategori"
            id="kategori"
            value={formData.kategori}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
            required
            disabled={isLoading}
          >
            <option value="">Pilih Kategori</option>
            <option value="Pembuka">Pembuka</option>
            <option value="Kyrie">Kyrie</option>
            <option value="Gloria">Gloria</option>
            <option value="Mazmur">Mazmur</option>
            <option value="Alleluia">Alleluia</option>
            <option value="Persembahan">Persembahan</option>
            <option value="Kudus">Kudus</option>
            <option value="Bapa Kami">Bapa Kami</option>
            <option value="Anak Domba Allah">Anak Domba Allah</option>
            <option value="Komuni">Komuni</option>
            <option value="Penutup">Penutup</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
      </div>
      <div>
        <label
          htmlFor="judul"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Judul Lagu <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="judul"
          id="judul"
          value={formData.judul}
          onChange={handleChange}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
          required
          disabled={isLoading}
          placeholder="Masukkan judul lagu"
        />
      </div>
      <div>
        <label
          htmlFor="lirik"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Lirik (Gunakan baris baru untuk ganti baris, dan dua baris baru untuk
          ganti bait) <span className="text-red-500">*</span>
        </label>
        <textarea
          name="lirik"
          id="lirik"
          rows="10"
          value={formData.lirik} // Ini sudah otomatis dengan newline biasa
          onChange={handleChange}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors font-mono text-sm"
          required
          disabled={isLoading}
          placeholder="Masukkan lirik lagu di sini..."
        ></textarea>
      </div>
      <div>
        <label
          htmlFor="lirikPreview"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Preview Lirik (opsional, jika kosong akan digenerate dari 2 baris
          pertama lirik)
        </label>
        <textarea
          name="lirikPreview"
          id="lirikPreview"
          rows="3"
          value={formData.lirikPreview}
          onChange={handleChange}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors font-mono text-sm"
          disabled={isLoading}
          placeholder="Preview singkat lirik (otomatis jika dikosongkan)"
        ></textarea>
      </div>

      <div>
        <label
          htmlFor="sheetMusicUrl"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          URL Partitur (dari Cloudinary)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            name="sheetMusicUrl"
            id="sheetMusicUrl"
            value={formData.sheetMusicUrl}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-50"
            placeholder="URL akan terisi otomatis setelah upload"
            readOnly={isUploading}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
            disabled={isUploading}
            className="px-4 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center transition-colors text-sm disabled:bg-gray-400"
          >
            {isUploading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <UploadCloud size={16} className="mr-2" />
            )}
            <span className="ml-2">
              {isUploading ? "Uploading..." : "Upload"}
            </span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp, application/pdf"
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Upload gambar partitur di sini. URL akan otomatis terisi.
        </p>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t mt-6">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-colors flex items-center"
          disabled={isLoading}
        >
          <Ban size={16} className="mr-2" />
          Batal
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 text-sm font-medium text-white bg-red-700 rounded-lg hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:bg-red-400 flex items-center transition-colors"
          disabled={isLoading}
        >
          {isLoading ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Save size={16} className="mr-2" />
          )}
          {isLoading
            ? "Menyimpan..."
            : currentLagu
            ? "Simpan Perubahan"
            : "Tambah Lagu"}
        </button>
      </div>
    </form>
  );
};

// --- Komponen Utama Halaman Admin ---
export default function AdminLaguMisaPage() {
  const [laguMisaList, setLaguMisaList] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null); // Error untuk fetching data
  const [formServerError, setFormServerError] = useState(""); // Error spesifik untuk form
  const [showForm, setShowForm] = useState(false);
  const [editingLagu, setEditingLagu] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const laguMisaCollectionRef = collection(db, "lagu-misa");

  const fetchLaguMisa = useCallback(async () => {
    setIsLoadingData(true);
    setError(null);
    try {
      const data = await getDocs(laguMisaCollectionRef); // Selalu ambil semua, filter di client
      let formattedData = data.docs.map((doc) => ({
        ...doc.data(),
        firestoreId: doc.id,
      }));

      if (searchTerm) {
        const lowerSearchTerm = searchTerm.toLowerCase();
        formattedData = formattedData.filter(
          (lagu) =>
            String(lagu.nomorLagu).toLowerCase().includes(lowerSearchTerm) ||
            lagu.judul.toLowerCase().includes(lowerSearchTerm) ||
            lagu.kategori.toLowerCase().includes(lowerSearchTerm)
        );
      }

      formattedData.sort((a, b) => {
        const numA = parseInt(String(a.nomorLagu).replace(/\D/g, ""), 10) || 0;
        const numB = parseInt(String(b.nomorLagu).replace(/\D/g, ""), 10) || 0;
        return numA - numB;
      });
      setLaguMisaList(formattedData);
    } catch (err) {
      console.error("Error fetching lagu misa:", err);
      setError("Gagal memuat data lagu misa. Coba muat ulang halaman.");
    } finally {
      setIsLoadingData(false);
    }
  }, [searchTerm]); // searchTerm jadi dependency fetchLaguMisa

  useEffect(() => {
    fetchLaguMisa();
  }, [fetchLaguMisa]);

  const handleSaveLagu = async (laguDataFromForm, firestoreId) => {
    setIsSubmitting(true);
    setFormServerError("");
    try {
      const nomorLaguStr = String(laguDataFromForm.nomorLagu).trim();
      const documentId = `${laguDataFromForm.tipe}-${nomorLaguStr}`;
      const dataToFirestore = {
        ...laguDataFromForm,
        id: documentId,
        nomorLagu: nomorLaguStr,
        tipe: laguDataFromForm.tipe,
        updatedAt: new Date().toISOString(),
      };
      delete dataToFirestore.lirikPreview;
      if (!dataToFirestore.lirikPreview && dataToFirestore.lirik) {
        const lirikAsli = dataToFirestore.lirik.replace(/\\n/g, "\n");
        dataToFirestore.lirikPreview =
          lirikAsli.split("\n").slice(0, 2).join("\n") +
          (lirikAsli.split("\n").length > 2 ? "..." : "");
      }

      dataToFirestore.lirik = dataToFirestore.lirik.replace(/\n/g, "\\n");
      if (firestoreId) {
        const laguDocRef = doc(db, "lagu-misa", firestoreId);
        await updateDoc(laguDocRef, dataToFirestore);
        alert("Lagu berhasil diperbarui!");
      } else {
        const newLaguDocRef = doc(laguMisaCollectionRef, documentId);
        const docSnap = await getDoc(newLaguDocRef);
        if (docSnap.exists()) {
          throw new Error(
            `Lagu ${dataToFirestore.tipe} ${nomorLaguStr} sudah terdaftar.`
          );
        }
        await setDoc(newLaguDocRef, dataToFirestore);
        alert("Lagu berhasil ditambahkan!");
      }
      setShowForm(false);
      setEditingLagu(null);
      fetchLaguMisa(); // Refresh list setelah save
      return Promise.resolve(); // Mengindikasikan sukses
    } catch (err) {
      console.error("Error saving song:", err);
      setFormServerError(
        err.message || "Terjadi kesalahan saat menyimpan lagu."
      );
      // Tidak perlu alert di sini karena sudah dihandle di form
      // setIsSubmitting akan di-handle di finally
      return Promise.reject(err); // Mengindikasikan gagal
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (lagu) => {
    setEditingLagu(lagu);
    setShowForm(true);
    setFormServerError(""); // Reset error form saat membuka untuk edit
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (firestoreId, judulLagu, nomorLagu) => {
    if (
      window.confirm(
        `Apakah Anda yakin ingin menghapus lagu "${judulLagu}" (PS ${nomorLagu})? Operasi ini tidak dapat dibatalkan.`
      )
    ) {
      setIsLoadingData(true);
      try {
        const laguDoc = doc(db, "lagu-misa", firestoreId);
        await deleteDoc(laguDoc);
        alert("Lagu berhasil dihapus!");
        fetchLaguMisa(); // Refresh list
      } catch (err) {
        console.error("Error deleting song:", err);
        alert("Gagal menghapus lagu.");
        // setError("Gagal menghapus lagu."); // Bisa juga set error global
      } finally {
        setIsLoadingData(false);
      }
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Tombol pencarian tidak lagi diperlukan jika pencarian dilakukan on-the-fly atau saat searchTerm berubah
  // const handleSearchSubmit = (e) => {
  //   e.preventDefault();
  //   fetchLaguMisa();
  // };

  const clearSearch = () => {
    setSearchTerm("");
    // fetchLaguMisa akan dipanggil oleh useEffect karena searchTerm berubah
  };

  // Fungsi untuk mendapatkan warna kategori (ambil dari utils jika sudah ada)
  const getCategoryColorStyle = (kategori) => {
    const colors = {
      Pembuka: "#D97706", // amber-600
      Persembahan: "#DC2626", // red-600
      Komuni: "#F59E0B", // amber-500
      Penutup: "#B91C1C", // red-700
      Mazmur: "#CA8A04", // yellow-600
      Kyrie: "#EF4444", // red-500
      Gloria: "#16A34A", // green-600
      Alleluia: "#2563EB", // blue-600
      Kudus: "#7C3AED", // purple-600
      "Bapa Kami": "#EAB308", // yellow-500
      "Anak Domba Allah": "#991B1B", // red-800
      Lainnya: "#6B7280", // gray-500
    };
    return { backgroundColor: colors[kategori] || colors["Lainnya"] };
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="container mx-auto max-w-7xl bg-white rounded-xl shadow-2xl p-6 sm:p-8">
        <div className="mb-8 pb-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
              Admin Lagu Misa
            </h1>
            <button
              onClick={() => {
                setEditingLagu(null);
                setShowForm(!showForm);
                setFormServerError(""); // Reset error form saat toggle
                if (!showForm) {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="px-5 py-2.5 bg-red-700 text-white rounded-lg hover:bg-red-800 flex items-center transition-colors shadow-md hover:shadow-lg text-sm font-medium"
            >
              <PlusCircle size={18} className="mr-2" />
              {showForm && !editingLagu
                ? "Tutup Form"
                : editingLagu && showForm
                ? "Tutup Form Edit"
                : "Tambah Lagu"}
            </button>
          </div>
        </div>

        {showForm && (
          <LaguMisaForm
            currentLagu={editingLagu}
            onSave={handleSaveLagu}
            onCancel={() => {
              setShowForm(false);
              setEditingLagu(null);
              setFormServerError(""); // Reset error form
            }}
            isLoading={isSubmitting}
            serverError={formServerError} // Kirim error server ke form
          />
        )}

        <div className="mb-6 flex flex-col sm:flex-row gap-2 items-center">
          <div className="relative flex-grow w-full sm:w-auto">
            <input
              type="text"
              placeholder="Cari No, Judul, Kategori..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 p-1"
                aria-label="Clear search"
              >
                <XCircle size={18} />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={fetchLaguMisa} // Tombol refresh akan selalu fetch semua data (searchTerm akan tetap berlaku jika ada)
            disabled={isLoadingData}
            className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 flex-shrink-0 w-full sm:w-auto flex items-center justify-center"
            title="Muat Ulang Data"
          >
            <RefreshCw
              size={18}
              className={isLoadingData ? "animate-spin" : ""}
            />
            <span className="ml-2 sm:hidden">Muat Ulang</span>
          </button>
        </div>

        {isLoadingData && (
          <div className="text-center py-12">
            <RefreshCw className="w-10 h-10 mx-auto text-red-600 animate-spin" />
            <p className="mt-3 text-gray-600 font-medium">
              Memuat data lagu misa...
            </p>
          </div>
        )}
        {error && !isLoadingData && (
          <p className="text-red-600 bg-red-100 p-4 rounded-lg text-center shadow">
            {error}
          </p>
        )}

        {!isLoadingData && !error && (
          <>
            <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-md">
              <table className="w-full min-w-[1000px] text-sm text-left text-gray-700">
                <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                  <tr>
                    <th scope="col" className="px-6 py-4">
                      No. Lagu
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Judul
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Partitur
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Kategori
                    </th>
                    <th scope="col" className="px-6 py-4">
                      Update Terakhir
                    </th>
                    <th scope="col" className="px-6 py-4 text-center">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {laguMisaList.length === 0 ? (
                    <tr>
                      <td
                        colSpan="6"
                        className="text-center py-10 text-gray-500 italic"
                      >
                        {searchTerm
                          ? `Tidak ada lagu yang cocok dengan "${searchTerm}".`
                          : "Belum ada data lagu misa."}
                      </td>
                    </tr>
                  ) : (
                    laguMisaList.map((lagu) => (
                      <tr
                        key={lagu.firestoreId}
                        className="bg-white hover:bg-red-50/30 transition-colors duration-150"
                      >
                        <td className="px-6 py-4 font-semibold text-red-700 whitespace-nowrap">
                          {formatNomorLagu(lagu.nomorLagu, lagu.tipe)}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          {lagu.judul}
                        </td>
                        <td className="px-6 py-4">
                          {lagu.sheetMusicUrl ? (
                            <a
                              href={lagu.sheetMusicUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline flex items-center"
                            >
                              <LinkIcon size={14} className="mr-1" />
                              Lihat
                            </a>
                          ) : (
                            <span className="text-gray-400 italic">Kosong</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className="px-3 py-1 text-xs font-semibold text-white rounded-full capitalize"
                            style={getCategoryColorStyle(lagu.kategori)}
                          >
                            {lagu.kategori}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-md truncate text-gray-600 italic">
                          {lagu.lirikPreview ||
                            (lagu.lirik &&
                              String(lagu.lirik)
                                .replace(/\\n/g, " ")
                                .substring(0, 70) + "...")}
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs whitespace-nowrap">
                          {lagu.updatedAt
                            ? new Date(lagu.updatedAt).toLocaleDateString(
                                "id-ID",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )
                            : "-"}
                        </td>
                        <td className="px-6 py-4 text-center whitespace-nowrap">
                          <button
                            onClick={() => handleEdit(lagu)}
                            className="font-medium text-blue-600 hover:text-blue-800 p-2 rounded-md hover:bg-blue-100 transition-colors"
                            aria-label={`Edit ${lagu.judul}`}
                            title="Edit Lagu"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                lagu.firestoreId,
                                lagu.judul,
                                lagu.nomorLagu
                              )
                            }
                            className="font-medium text-red-600 hover:text-red-800 p-2 rounded-md hover:bg-red-100 transition-colors ml-1"
                            aria-label={`Hapus ${lagu.judul}`}
                            title="Hapus Lagu"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {!isLoadingData && !error && laguMisaList.length > 0 && (
              <div className="mt-6 text-sm text-gray-600 flex justify-between items-center">
                <span>Menampilkan {laguMisaList.length} lagu.</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
