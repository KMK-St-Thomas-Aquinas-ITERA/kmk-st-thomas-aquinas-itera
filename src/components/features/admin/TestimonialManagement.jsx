"use client";

import React, { useState, useEffect, useCallback, useRef, useMemo } from "react";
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
  X,
} from "lucide-react";

const TestimonialForm = ({
  currentTestimonial,
  onSave,
  onCancel,
  isLoading,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    department: "",
    batch: "",
    content: "",
    rating: 5,
    imageUrl: "",
  });
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (currentTestimonial) {
      setFormData(currentTestimonial);
    } else {
      setFormData({
        name: "",
        department: "",
        batch: "",
        content: "",
        rating: 5,
        imageUrl: "",
      });
    }
  }, [currentTestimonial]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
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
    onSave(formData, currentTestimonial ? currentTestimonial.id : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border space-y-4 mb-8 animate-fadeIn"
    >
      <h3 className="text-xl font-semibold text-gray-800">
        {currentTestimonial ? "Edit Testimoni" : "Tambah Testimoni Baru"}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Nama</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Rating (1-5)</label>
          <input
            type="number"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            min="1"
            max="5"
            className="mt-1 w-full p-2 border rounded-md"
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Jurusan</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Angkatan</label>
          <input
            type="text"
            name="batch"
            value={formData.batch}
            onChange={handleChange}
            className="mt-1 w-full p-2 border rounded-md"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Isi Testimoni</label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          rows="4"
          className="mt-1 w-full p-2 border rounded-md"
          required
        ></textarea>
      </div>
      <div>
        <label className="block text-sm font-medium">Foto Profil</label>
        <div className="mt-2 flex items-center gap-4">
          {formData.imageUrl && (
            <Image
              src={formData.imageUrl}
              alt="Preview"
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover"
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
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center disabled:bg-gray-400"
          >
            {isUploading ? (
              <RefreshCw className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <UploadCloud size={16} className="mr-2" />
            )}
            {isUploading ? "Uploading..." : "Pilih Foto"}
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

export default function TestimonialManagement() {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const q = query(
      collection(db, "testimonials"),
      orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);
    setTestimonials(
      snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
    );
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async (data, id) => {
    setIsLoading(true);
    const dataToSave = { ...data, updatedAt: serverTimestamp() };
    try {
      if (id) {
        await updateDoc(doc(db, "testimonials", id), dataToSave);
      } else {
        await addDoc(collection(db, "testimonials"), {
          ...dataToSave,
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan testimoni.");
    } finally {
      setShowForm(false);
      setEditingTestimonial(null);
      fetchData();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus testimoni ini?")) {
      await deleteDoc(doc(db, "testimonials", id));
      fetchData();
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setShowForm(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingTestimonial(null);
          }}
          className="px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2"
        >
          <PlusCircle size={18} />{" "}
          {showForm && !editingTestimonial ? "Tutup Form" : "Tambah Testimoni"}
        </button>
      </div>
      {showForm && (
        <TestimonialForm
          currentTestimonial={editingTestimonial}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto border">
        <table className="w-full min-w-[600px]">
          <thead className="bg-yellow-50">
            <tr>
              <th className="p-3 text-left text-sm font-semibold">Nama</th>
              <th className="p-3 text-left text-sm font-semibold">
                Isi Testimoni
              </th>
              <th className="p-3 text-center text-sm font-semibold">Rating</th>
              <th className="p-3 text-right text-sm font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {isLoading ? (
              <tr>
                <td colSpan="4" className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : (
              testimonials.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="p-3 font-medium flex items-center gap-3">
                    <Image
                      src={t.imageUrl || "/default-avatar.png"}
                      width={40}
                      height={40}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <span>{t.name}</span>
                  </td>
                  <td className="p-3 text-gray-600 max-w-md truncate">
                    {t.content}
                  </td>
                  <td className="p-3 text-center text-yellow-500 font-bold">
                    {t.rating} ★
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(t)}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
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
  );
}
