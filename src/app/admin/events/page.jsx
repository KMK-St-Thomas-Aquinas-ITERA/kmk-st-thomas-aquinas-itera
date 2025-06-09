"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { db } from "@/config/firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
} from "firebase/firestore";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  UploadCloud,
  ImageIcon,
  X,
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
      if (mainImageInputRef.current) mainImageInputRef.current.value = "";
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
      if (galleryImageInputRef.current) galleryImageInputRef.current.value = "";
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
      className="bg-white p-6 rounded-lg shadow-xl border border-gray-200 space-y-4 mb-8"
    >
      <h2 className="text-2xl font-semibold text-gray-800 border-b pb-3">
        {currentEvent ? "Edit Event" : "Tambah Event Baru"}
      </h2>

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
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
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
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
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
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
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
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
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
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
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
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
        ></textarea>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Gambar Utama (Thumbnail) <span className="text-red-500">*</span>
        </label>
        <div className="mt-2 flex items-center gap-4">
          {formData.imageUrl && (
            <Image
              src={formData.imageUrl}
              alt="Preview"
              width={80}
              height={80}
              className="h-20 w-20 rounded-md object-cover"
            />
          )}
          {!formData.imageUrl && (
            <div className="h-20 w-20 bg-gray-100 rounded-md flex items-center justify-center">
              <ImageIcon className="w-10 h-10 text-gray-300" />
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
            {isUploadingMain ? "Uploading..." : "Pilih Gambar Utama"}
          </button>
        </div>
      </div>

      {/* --- Input Galeri Gambar --- */}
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
            {isUploadingGallery ? "Uploading..." : "Tambah Gambar ke Galeri"}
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
        <label
          htmlFor="gdriveUrl"
          className="block text-sm font-medium text-gray-700"
        >
          Link Google Drive Dokumentasi
        </label>
        <div className="mt-2">
          <input
            type="url"
            name="gdriveUrl"
            id="gdriveUrl"
            value={formData.gdriveUrl}
            onChange={handleChange}
            className="block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-red-500 focus:border-red-500"
            placeholder="https://drive.google.com/..."
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Opsional. Masukkan link ke folder Google Drive yang berisi semua foto.
        </p>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-white bg-red-700 rounded-md hover:bg-red-800 disabled:bg-red-400"
        >
          {isLoading ? "Menyimpan..." : "Simpan Event"}
        </button>
      </div>
    </form>
  );
};

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const eventsCollectionRef = collection(db, "events");

  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    try {
      const q = query(eventsCollectionRef, orderBy("createdAt", "desc"));
      const data = await getDocs(q);
      setEvents(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (err) {
      console.error("Error fetching events:", err);
      alert("Gagal memuat data event.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const handleSave = async (eventData, eventId) => {
    setIsProcessing(true);
    try {
      if (eventId) {
        const eventDoc = doc(db, "events", eventId);
        await updateDoc(eventDoc, eventData);
        alert("Event berhasil diperbarui!");
      } else {
        await addDoc(eventsCollectionRef, {
          ...eventData,
          createdAt: serverTimestamp(),
        });
        alert("Event berhasil ditambahkan!");
      }
      setShowForm(false);
      setEditingEvent(null);
      fetchEvents();
    } catch (err) {
      console.error("Error saving event:", err);
      alert("Gagal menyimpan event.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus event ini?")) {
      setIsProcessing(true);
      try {
        const eventDoc = doc(db, "events", id);
        await deleteDoc(eventDoc);
        alert("Event berhasil dihapus.");
        fetchEvents();
      } catch (err) {
        console.error("Error deleting event:", err);
        alert("Gagal menghapus event.");
      } finally {
        setIsProcessing(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="container mx-auto max-w-7xl bg-white rounded-xl shadow-lg p-6">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Admin Dashboard - Event
          </h1>
          <button
            onClick={() => {
              setShowForm(true);
              setEditingEvent(null);
            }}
            className="px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 flex items-center transition-colors shadow-md"
          >
            <PlusCircle size={18} className="mr-2" /> Tambah Event
          </button>
        </div>
        {showForm && (
          <EventForm
            currentEvent={editingEvent}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingEvent(null);
            }}
            isLoading={isProcessing}
          />
        )}

        <div className="bg-white shadow-md rounded-lg overflow-x-auto border">
          <table className="w-full min-w-[900px]">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gambar
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Judul
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Kategori
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tanggal
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan="5" className="text-center py-10">
                    <RefreshCw className="h-6 w-6 mx-auto animate-spin text-gray-400" />
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      {event.imageUrl ? (
                        <Image
                          src={event.imageUrl}
                          alt={event.title}
                          width={64}
                          height={64}
                          className="h-16 w-16 object-cover rounded-md"
                        />
                      ) : (
                        <div className="h-16 w-16 bg-gray-100 rounded-md flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-gray-300" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900 align-top">
                      {event.title}
                    </td>
                    <td className="px-6 py-4 text-gray-500 align-top">
                      {event.category}
                    </td>
                    <td className="px-6 py-4 text-gray-500 align-top">
                      {event.date}
                    </td>
                    <td className="px-6 py-4 text-right align-top space-x-2 whitespace-nowrap">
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
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
