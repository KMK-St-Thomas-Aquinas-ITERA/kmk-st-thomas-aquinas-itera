"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { db } from "@/config/firebase";
import { apiUrl } from "@/lib/api";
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
} from "lucide-react";

const UpcomingEventForm = ({ currentEvent, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    imageUrl: "",
  });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (currentEvent) {
      setFormData(currentEvent);
    } else {
      setFormData({
        title: "",
        description: "",
        date: "",
        location: "",
        imageUrl: "",
      });
    }
  }, [currentEvent]);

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
      setFormData((prev) => ({ ...prev, imageUrl: result.url }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, currentEvent ? currentEvent.id : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border space-y-4 mb-8"
    >
      <h3 className="text-xl font-semibold">
        {currentEvent ? "Edit Acara" : "Tambah Acara Baru"}
      </h3>
      <div>
        <label className="block text-sm font-medium">Nama Acara</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="mt-1 w-full p-2 border rounded-md"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Deskripsi</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="mt-1 w-full p-2 border rounded-md"
        ></textarea>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Tanggal</label>
          <input
            type="text"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            placeholder="cth: 30 Mar 2025"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Lokasi</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Gambar Acara</label>
        <div className="mt-2 flex items-center gap-4">
          {formData.imageUrl && (
            <Image
              src={formData.imageUrl}
              alt="Preview"
              width={80}
              height={80}
              className="rounded-md object-cover"
            />
          )}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/*"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            disabled={isUploading}
            className="px-4 py-2 bg-gray-600 ..."
          >
            {isUploading ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <UploadCloud size={16} className="mr-2" />
            )}
            {isUploading ? "Uploading..." : "Pilih Gambar"}
          </button>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm bg-gray-200 rounded-md"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 text-sm bg-red-700 text-white rounded-md"
        >
          {isLoading ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </form>
  );
};

export default function UpcomingEventsManagement() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const collectionRef = collection(db, "upcomingEvents");

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const q = query(collectionRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async (data, id) => {
    setIsLoading(true);
    try {
      if (id) {
        await updateDoc(doc(db, "upcomingEvents", id), data);
      } else {
        await addDoc(collectionRef, { ...data, createdAt: serverTimestamp() });
      }
      setShowForm(false);
      setEditingEvent(null);
      fetchData();
    } catch (error) {
      console.error("Error saving upcoming event:", error);
      alert("Gagal menyimpan acara.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus acara ini?")) {
      await deleteDoc(doc(db, "upcomingEvents", id));
      fetchData();
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setShowForm(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingEvent(null);
          }}
          className="px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2"
        >
          <PlusCircle size={18} />{" "}
          {showForm && !editingEvent ? "Tutup Form" : "Tambah Acara"}
        </button>
      </div>
      {showForm && (
        <UpcomingEventForm
          currentEvent={editingEvent}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto border">
        <table className="w-full">
          <thead className="bg-yellow-50">
            <tr>
              <th className="p-3 text-left">Nama Acara</th>
              <th className="p-3 text-left">Tanggal</th>
              <th className="p-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr>
                <td colSpan="3" className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id}>
                  <td className="p-3 font-medium">{event.title}</td>
                  <td className="p-3">{event.date}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(event)}
                      className="p-2 text-blue-600 ..."
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="p-2 text-red-600 ..."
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
  );
}
