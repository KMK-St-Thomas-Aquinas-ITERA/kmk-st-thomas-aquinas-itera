"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
import Image from "next/image";
import { fetchWithAuth, fetchPublic } from "@/lib/apiClient";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  UploadCloud,
  ImageIcon,
  X,
  Search,
} from "lucide-react";

const EventForm = ({ currentEvent, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    location: "",
    participants: 0,
    description: "",
    imageUrl: "",
    galleryImageUrls: [],
    gdriveUrl: "",
  });
  const [isUploadingMain, setIsUploadingMain] = useState(false);
  const [isUploadingGallery, setIsUploadingGallery] = useState(false);
  const mainImageInputRef = useRef(null);
  const galleryImageInputRef = useRef(null);

  useEffect(() => {
    if (currentEvent) {
      setFormData({
        title: currentEvent.title || "",
        category: currentEvent.category || "",
        date: currentEvent.date || "",
        location: currentEvent.location || "",
        participants: currentEvent.participants || 0,
        description: currentEvent.description || "",
        imageUrl: currentEvent.imageUrl || "",
        galleryImageUrls: currentEvent.galleryImageUrls || [],
        gdriveUrl: currentEvent.gdriveUrl || "",
      });
    } else {
      setFormData({
        title: "",
        category: "",
        date: "",
        location: "",
        participants: 0,
        description: "",
        imageUrl: "",
        galleryImageUrls: [],
        gdriveUrl: "",
      });
    }
  }, [currentEvent]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const handleFileUpload = async (file) => {
    const formDataApi = new FormData();
    formDataApi.append("file", file);
    const response = await fetch("/api/upload-sheet-music", {
      method: "POST",
      body: formDataApi,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Gagal upload.");
    return result.url;
  };

  const handleMainImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsUploadingMain(true);
    try {
      const url = await handleFileUpload(file);
      setFormData((prev) => ({ ...prev, imageUrl: url }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsUploadingMain(false);
    }
  };

  const handleGalleryImagesChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    setIsUploadingGallery(true);
    try {
      const uploadPromises = files.map((file) => handleFileUpload(file));
      const urls = await Promise.all(uploadPromises);
      setFormData((prev) => ({
        ...prev,
        galleryImageUrls: [...prev.galleryImageUrls, ...urls],
      }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsUploadingGallery(false);
    }
  };

  const removeGalleryImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      galleryImageUrls: prev.galleryImageUrls.filter(
        (_, index) => index !== indexToRemove
      ),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.date || !formData.imageUrl) {
      alert("Judul, Tanggal, dan Gambar Utama wajib diisi.");
      return;
    }
    onSave(formData, currentEvent ? currentEvent.id : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border space-y-6 mb-8 animate-fadeIn"
    >
      <h3 className="text-xl font-semibold text-gray-800 border-b pb-4">
        {currentEvent ? "Edit Event" : "Tambah Event Baru"}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Judul Event
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Kategori
          </label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
            required
            placeholder="cth: Perayaan, Pembinaan"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tanggal
          </label>
          <input
            type="text"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
            placeholder="cth: 17 April 2024"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Lokasi
          </label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Jumlah Peserta
          </label>
          <input
            type="number"
            name="participants"
            value={formData.participants}
            onChange={handleChange}
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Deskripsi
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Gambar Utama (Thumbnail) <span className="text-red-500">*</span>
        </label>
        <div className="mt-2 flex items-center gap-4">
          {formData.imageUrl ? (
            <Image
              src={formData.imageUrl}
              alt="Preview"
              width={80}
              height={80}
              className="h-20 w-20 rounded-md object-cover"
            />
          ) : (
            <div className="h-20 w-20 bg-gray-200 rounded-md flex items-center justify-center">
              <ImageIcon className="w-10 h-10 text-gray-400" />
            </div>
          )}
          <input
            type="file"
            ref={mainImageInputRef}
            onChange={handleMainImageChange}
            className="hidden"
            accept="image/*"
          />
          <button
            type="button"
            onClick={() => mainImageInputRef.current.click()}
            disabled={isUploadingMain}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center disabled:bg-gray-400"
          >
            {isUploadingMain ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <UploadCloud size={16} className="mr-2" />
            )}
            {isUploadingMain ? "Uploading..." : "Pilih Gambar"}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Galeri Gambar
        </label>
        <div className="mt-2">
          <input
            type="file"
            ref={galleryImageInputRef}
            onChange={handleGalleryImagesChange}
            className="hidden"
            accept="image/*"
            multiple
          />
          <button
            type="button"
            onClick={() => galleryImageInputRef.current.click()}
            disabled={isUploadingGallery}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center disabled:bg-blue-400"
          >
            {isUploadingGallery ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <PlusCircle size={16} className="mr-2" />
            )}
            {isUploadingGallery ? "Uploading..." : "Tambah ke Galeri"}
          </button>
        </div>
        {formData.galleryImageUrls.length > 0 && (
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {formData.galleryImageUrls.map((url, index) => (
              <div key={index} className="relative group">
                <Image
                  src={url}
                  alt={`Gallery image ${index + 1}`}
                  width={100}
                  height={100}
                  className="w-full h-24 object-cover rounded-md"
                />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(index)}
                  className="absolute top-1 right-1 bg-red-600/70 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Link Google Drive Dokumentasi
        </label>
        <input
          type="url"
          name="gdriveUrl"
          value={formData.gdriveUrl}
          onChange={handleChange}
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2"
          placeholder="https://drive.google.com/..."
        />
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

export default function EventManagement() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch dari API Route (publik, tidak perlu auth)
      const response = await fetchPublic("/api/events?limit=100&orderBy=createdAt&order=desc");
      setEvents(response.data || []);
    } catch (error) {
      console.error("Error fetching events:", error);
      alert("Gagal mengambil data events: " + error.message);
      setEvents([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sortedAndFilteredItems = useMemo(() => {
    let filterableItems = [...events];

    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      filterableItems = filterableItems.filter(
        (item) =>
          (item.title && item.title.toLowerCase().includes(lowercasedFilter)) ||
          (item.category &&
            item.category.toLowerCase().includes(lowercasedFilter)) ||
          (item.description &&
            item.description.toLowerCase().includes(lowercasedFilter))
      );
    }

    if (sortConfig.key) {
      filterableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;

        if (aValue < bValue)
          return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
      });
    }

    return filterableItems;
  }, [events, searchTerm, sortConfig]);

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
    try {
      // Pastikan participants adalah number
      const payload = {
        ...data,
        participants: Number(data.participants) || 0,
        // Pastikan gdriveUrl null jika kosong
        gdriveUrl: data.gdriveUrl || null,
      };

      if (id) {
        // UPDATE - PUT /api/events/[id]
        const response = await fetchWithAuth(`/api/events/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        
        if (response.success) {
          alert("Event berhasil diupdate!");
        }
      } else {
        // CREATE - POST /api/events
        const response = await fetchWithAuth("/api/events", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        
        if (response.success) {
          alert("Event berhasil dibuat!");
        }
      }
      
      setShowForm(false);
      setEditingEvent(null);
      fetchData();
    } catch (error) {
      console.error("Error saving event:", error);
      alert(`Gagal menyimpan event: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus event ini?")) {
      return;
    }

    try {
      // DELETE /api/events/[id]
      const response = await fetchWithAuth(`/api/events/${id}`, {
        method: "DELETE",
      });
      
      if (response.success) {
        alert("Event berhasil dihapus!");
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      alert(`Gagal menghapus event: ${error.message}`);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            placeholder="Cari Judul, Kategori, Deskripsi..."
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
            setEditingEvent(null);
          }}
          className="px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2"
          //px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2 ---> className terbaru dengan maksud menyeragamkannya dengan tombol lain
          //px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 flex items-center gap-2 w-full md:w-auto justify-center ---> className sebelumnya
        >
          <PlusCircle size={18} />{" "}
          {showForm && !editingEvent ? "Tutup Form" : "Tambah Event"}
        </button>
      </div>

      {showForm && (
        <EventForm
          currentEvent={editingEvent}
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
                  className="p-3 text-left text-sm font-semibold text-gray-600 cursor-pointer"
                  onClick={() => requestSort("title")}
                >
                  Judul
                </th>
                <th
                  className="p-3 text-left text-sm font-semibold text-gray-600 cursor-pointer"
                  onClick={() => requestSort("category")}
                >
                  Kategori
                </th>
                <th className="p-3 text-left text-sm font-semibold text-gray-600">
                  Deskripsi
                </th>
                <th
                  className="p-3 text-left text-sm font-semibold text-gray-600 cursor-pointer"
                  onClick={() => requestSort("date")}
                >
                  Tanggal
                </th>
                <th className="p-3 text-right text-sm font-semibold text-gray-600">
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
                currentItems.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="p-3 font-medium text-gray-900">
                      {event.title}
                    </td>
                    <td className="p-3 text-gray-600">{event.category}</td>
                    <td className="p-3 text-gray-600 max-w-sm truncate">
                      {event.description}
                    </td>
                    <td className="p-3 text-gray-600">{event.date}</td>
                    <td className="p-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(event)}
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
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
                      ? `Tidak ada event yang cocok dengan "${searchTerm}".`
                      : "Tidak ada data event."}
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
