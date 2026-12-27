"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { db } from "@/config/firebase";
import { apiUrl } from "@/lib/api";
import {
  collection,
  getDocs,
  setDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  getDoc,
} from "firebase/firestore";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  Search,
  UploadCloud,
} from "lucide-react";

const LaguMisaForm = ({ currentLagu, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    tipe: "PS",
    nomorLagu: "",
    judul: "",
    kategori: "Pembuka",
    lirik: "",
    sheetMusicUrl: "",
  });
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (currentLagu) {
      setFormData({
        tipe: currentLagu.tipe || "PS",
        nomorLagu: currentLagu.nomorLagu || "",
        judul: currentLagu.judul || "",
        kategori: currentLagu.kategori || "Lainnya",
        lirik: currentLagu.lirik
          ? String(currentLagu.lirik).replace(/\\n/g, "\n")
          : "",
        sheetMusicUrl: currentLagu.sheetMusicUrl || "",
      });
    } else {
      setFormData({
        tipe: "PS",
        nomorLagu: "",
        judul: "",
        kategori: "Pembuka",
        lirik: "",
        sheetMusicUrl: "",
      });
    }
  }, [currentLagu]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploading(true);
    const formDataApi = new FormData();
    formDataApi.append("file", file);
    try {
      const response = await fetch(apiUrl("/api/upload-sheet-music"), {
        method: "POST",
        body: formDataApi,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Gagal upload.");
      setFormData((prev) => ({ ...prev, sheetMusicUrl: result.url }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, currentLagu ? currentLagu.id : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border space-y-6 mb-8 animate-fadeIn"
    >
      <h3 className="text-xl font-semibold text-gray-800 border-b pb-4">
        {currentLagu ? "Edit Lagu Misa" : "Tambah Lagu Misa Baru"}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tipe
          </label>
          <select
            name="tipe"
            value={formData.tipe}
            onChange={handleChange}
            disabled={!!currentLagu}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          >
            <option value="PS">PS</option>
            <option value="MB">MB</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Nomor Lagu (Jika tipe "Lainnya", isilah nomor lagu berikut dengan judul lagu)
          </label>
          <input
            type="text"
            name="nomorLagu"
            value={formData.nomorLagu}
            onChange={handleChange}
            disabled={!!currentLagu}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Judul</label>
        <input
          type="text"
          name="judul"
          value={formData.judul}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Kategori
        </label>
        <select
          name="kategori"
          value={formData.kategori}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
        >
          <option value="Pembuka">Pembuka</option>
          <option value="Kyrie">Kyrie</option>
          <option value="Gloria">Gloria</option>
          <option value="Pujian Sabda">Pujian Sabda</option>
          <option value="Mazmur">Mazmur</option>
          <option value="Alleluia">Alleluia</option>
          <option value="Persiapan Persembahan"> Persiapan Persembahan</option>
          <option value="Kudus">Kudus</option>
          <option value="Bapa Kami">Bapa Kami</option>
          <option value="Anak Domba Allah">Pemecahan Roti</option>
          <option value="Komuni">Komuni</option>
          <option value="Masa Adven">Masa Adven</option>
          <option value="Masa Natal">Masa Natal</option>
          <option value="Masa Prapaskah">Masa Prapaskah</option>
          <option value="Minggu Palma">Minggu Palma</option>
          <option value="Kamis Putih">Kamis Putih</option>
          <option value="Jumat Agung">Jumat Agung</option>
          <option value="Masa Paskah">Masa Paskah</option>
          <option value="Allah Bapa">Allah Bapa</option>
          <option value="Yesus Kristus">Yesus Kristus</option>
          <option value="Roh Kudus">Roh Kudus</option>
          <option value="Tritunggal">Tritunggal</option>
          <option value="Baptis">Baptis</option>
          <option value="Rekonsiliasi">Rekonsiliasi</option>
          <option value="Perkawinan">Perkawinan</option>
          <option value="Persekutuan Jemaat">Persekutuan Jemaat</option>
          <option value="Maria">Maria</option>
          <option value="Orang Kudus">Orang Kudus</option>
          <option value="Iman">Iman</option>
          <option value="Kasih">Kasih</option>
          <option value="Pujian dan Syukur">Pujian dan Syukur</option>
          <option value="Panggilan, Perutusan, Pelayanan">Panggilan, Perutusan, Pelayanan</option>
          <option value="Nusa Bangsa">Nusa Bangsa</option>
          <option value="Kematian">Kematian</option>
          <option value="Akhir Zaman">Akhir Zaman</option>
          <option value="Penutup">Penutup</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Lirik (Gunakan baris baru untuk ganti baris, dan dua baris baru untuk
          ganti bait)
        </label>
        <textarea
          name="lirik"
          value={formData.lirik}
          onChange={handleChange}
          rows="5"
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
        ></textarea>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Partitur Lagu
        </label>
        <div className="mt-2 flex items-center gap-4">
          <input
            type="text"
            name="sheetMusicUrl"
            value={formData.sheetMusicUrl}
            onChange={handleChange}
            placeholder="URL Partitur"
            className="flex-grow border-gray-300 rounded-md shadow-sm p-2 bg-gray-100"
            readOnly
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*,application/pdf"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            disabled={isUploading}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center disabled:bg-gray-400"
          >
            {isUploading ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <UploadCloud size={16} className="mr-2" />
            )}
            {isUploading ? "Uploading..." : "Upload Partitur"}
          </button>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm bg-gray-200 rounded-md hover:bg-gray-300"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 text-sm bg-red-700 text-white rounded-md hover:bg-red-800 disabled:bg-red-400"
        >
          {isLoading ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </form>
  );
};

export default function LaguMisaManagement() {
  const [laguList, setLaguList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingLagu, setEditingLagu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({
    key: "tipe",
    direction: "ascending",
  });

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const q = query(collection(db, "lagu-misa"));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setLaguList(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sortedAndFilteredItems = useMemo(() => {
    let filterableItems = [...laguList];

    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      filterableItems = filterableItems.filter((item) => {
        const fullNomor = `${item.tipe || "PS"}-${
          item.nomorLagu
        }`.toLowerCase();
        return (
          (item.judul && item.judul.toLowerCase().includes(lowercasedFilter)) ||
          fullNomor.includes(lowercasedFilter) ||
          (item.nomorLagu &&
            item.nomorLagu.toLowerCase().includes(lowercasedFilter)) ||
          (item.kategori &&
            item.kategori.toLowerCase().includes(lowercasedFilter))
        );
      });
    }

    if (sortConfig.key) {
      filterableItems.sort((a, b) => {
        let aValue = a[sortConfig.key];
        let bValue = b[sortConfig.key];

        if (sortConfig.key === "nomorLagu") {
          aValue = parseInt(aValue, 10);
          bValue = parseInt(bValue, 10);
        }

        if (aValue < bValue) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }

    return filterableItems;
  }, [laguList, searchTerm, sortConfig]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedAndFilteredItems.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(sortedAndFilteredItems.length / itemsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const handleSave = async (data, id) => {
    setIsLoading(true);
    const docId = id || `${data.tipe}-${data.nomorLagu}`;
    const docRef = doc(db, "lagu-misa", docId);

    const lirikAsli = data.lirik;
    const generateLirikPreview = (lirikLengkap, lines = 2) => {
      if (!lirikLengkap) return "";
      const allLines = lirikLengkap
        .split("\n")
        .filter((line) => line.trim() !== "");
      const preview = allLines.slice(0, lines).join("\n");
      return preview + (allLines.length > lines ? "..." : "");
    };

    const dataToSave = {
      ...data,
      id: docId,
      lirik: lirikAsli.replace(/\n/g, "\\n"),
      lirikPreview: generateLirikPreview(lirikAsli),
      updatedAt: serverTimestamp(),
    };

    if (!id) {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        alert(`Error: Lagu ${data.tipe} ${data.nomorLagu} sudah ada.`);
        setIsLoading(false);
        return;
      }
    }

    await setDoc(docRef, dataToSave, { merge: true });
    setShowForm(false);
    setEditingLagu(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus lagu ini?")) {
      await deleteDoc(doc(db, "lagu-misa", id));
      fetchData();
    }
  };

  const handleEdit = (lagu) => {
    setEditingLagu(lagu);
    setShowForm(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            placeholder="Cari lagu..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-red-500 focus:border-red-500"
          />
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
        </div>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingLagu(null);
          }}
          className="px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2 w-full md:w-auto justify-center shadow-md hover:shadow-lg transition-all"
        >
          <PlusCircle size={18} />{" "}
          {showForm && !editingLagu ? "Tutup Form" : "Tambah Lagu"}
        </button>
      </div>

      {showForm && (
        <LaguMisaForm
          currentLagu={editingLagu}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}

      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-yellow-50 border-b-2 border-yellow-200">
              <tr>
                <th
                  className="p-4 text-left text-sm font-bold text-[#261A00] tracking-wider cursor-pointer"
                  onClick={() => requestSort("tipe")}
                >
                  Tipe
                </th>
                <th
                  className="p-4 text-left text-sm font-bold text-[#261A00] tracking-wider cursor-pointer"
                  onClick={() => requestSort("nomorLagu")}
                >
                  No. Lagu
                </th>
                <th
                  className="p-4 text-left text-sm font-bold text-[#261A00] tracking-wider cursor-pointer"
                  onClick={() => requestSort("judul")}
                >
                  Judul
                </th>
                <th
                  className="p-4 text-left text-sm font-bold text-[#261A00] tracking-wider cursor-pointer"
                  onClick={() => requestSort("kategori")}
                >
                  Kategori
                </th>
                <th className="p-4 text-right text-sm font-bold text-[#261A00] tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="p-4 text-center">
                    Memuat data...
                  </td>
                </tr>
              ) : (
                currentItems.map((lagu) => (
                  <tr key={lagu.id} className="hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-500">
                      {lagu.tipe}
                    </td>
                    <td className="p-3 font-medium text-red-700">
                      {lagu.nomorLagu}
                    </td>
                    <td className="p-3">{lagu.judul}</td>
                    <td className="p-3 text-gray-600">{lagu.kategori}</td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(lagu)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(lagu.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-full"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
              {!isLoading && currentItems.length === 0 && (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500">
                    {searchTerm
                      ? `Tidak ada lagu yang cocok dengan "${searchTerm}".`
                      : "Tidak ada data lagu."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-700">
            Halaman {currentPage} dari {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm bg-white border rounded-md disabled:opacity-50"
            >
              Prev
            </button>
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm bg-white border rounded-md disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
