"use client";

import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/config/firebase";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { db } from "@/config/firebase";
import {
  collection,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
  query,
  getDoc,
} from "firebase/firestore";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  UploadCloud,
  ImageIcon,
  BookText,
  CalendarHeart,
  Music,
  GanttChartSquare,
  X,
  Search,
  ExternalLink,
  MessageSquareQuote,
  LogOut,
  ChevronDown,
} from "lucide-react";

//================================================================//
// FORM UNTUK TESTIMONI (BARU)
//================================================================//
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
      const response = await fetch("/api/upload-sheet-music", {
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

//================================================================//
// KOMPONEN MANAJEMEN TESTIMONI (BARU)
//================================================================//
const TestimonialManagement = () => {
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
};

//================================================================//
// FORM UNTUK EVENT
//================================================================//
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

//================================================================//
// FORM UNTUK LAGU MISA
//================================================================//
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
      const response = await fetch("/api/upload-sheet-music", {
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
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700">
            Nomor Lagu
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

//================================================================//
// KOMPONEN UNTUK MANAJEMEN LAGU MISA
//================================================================//
const LaguMisaManagement = () => {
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

      {/* Komponen Pagination */}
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
            {/* Di sini bisa ditambahkan logika untuk menampilkan nomor halaman */}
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
};

//================================================================//
// KOMPONEN UNTUK MANAJEMEN EVENT
//================================================================//
const EventManagement = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  // State untuk Search, Sort, dan Pagination
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "createdAt",
    direction: "descending",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10); // 10 event per halaman

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    const q = query(collection(db, "events"));
    const snapshot = await getDocs(q);
    setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const sortedAndFilteredItems = useMemo(() => {
    let filterableItems = [...events];

    // 1. Filter berdasarkan searchTerm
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

    // 2. Lakukan Sorting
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

  // Logika untuk Pagination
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
    const dataToSave = { ...data, updatedAt: serverTimestamp() };
    try {
      if (id) {
        await updateDoc(doc(db, "events", id), dataToSave);
      } else {
        await addDoc(collection(db, "events"), {
          ...dataToSave,
          createdAt: serverTimestamp(),
        });
      }
      setShowForm(false);
      setEditingEvent(null);
      fetchData();
    } catch (error) {
      console.error("Error saving event:", error);
      alert("Gagal menyimpan event.");
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin ingin menghapus event ini?")) {
      await deleteDoc(doc(db, "events", id));
      fetchData();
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
          className="px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 flex items-center gap-2 w-full md:w-auto justify-center"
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
};

//================================================================//
// KOMPONEN UTAMA DASHBOARD
//================================================================//
export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("lagu");
  const [stats, setStats] = useState({ laguCount: 0, eventCount: 0 });
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const { user } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Gagal logout:", error);
      alert("Gagal untuk logout.");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      const laguSnapshot = await getDocs(collection(db, "lagu-misa"));
      const eventSnapshot = await getDocs(collection(db, "events"));
      const testimonialSnapshot = await getDocs(collection(db, "testimonials"));
      setStats({
        laguCount: laguSnapshot.size,
        eventCount: eventSnapshot.size,
        testimonialCount: testimonialSnapshot.size,
      });
    };
    fetchStats();
  }, [activeTab]);

  return (
    <div className="bg-yellow-20 min-h-screen">
      <header className="bg-gradient-to-r from-[#FCEDC6] to-[#FCEDC6]/90 shadow-md sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <Image
                src="/logokmk.png"
                width={56}
                height={56}
                alt="Logo KMK"
                className="w-12 h-12 sm:w-14 sm:h-14"
              />
              <div className="h-10 sm:h-12 w-0.5 bg-gradient-to-b from-[#FC696D]/80 via-[#FC696D] to-[#FC696D]/60 rounded-full"></div>
              <div>
                <p className="font-rubik text-sm sm:text-base md:text-lg font-bold text-[#261A00]">
                  KMK St. Thomas Aquinas
                </p>
                <div className="h-0.5 w-20 sm:w-24 bg-[#FC696D] rounded-full my-0.5"></div>
                <p className="font-rubik text-xs sm:text-sm font-medium text-[#261A00]/90">
                  Institut Teknologi Sumatera
                </p>
              </div>
              <div className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-md ml-4 hidden lg:block">
                ADMIN DASHBOARD
              </div>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-sm font-medium text-[#261A00] bg-white/50 rounded-lg hover:bg-white/80 transition-colors flex items-center gap-2 shadow-sm border border-black/5"
              >
                <ExternalLink size={16} />
                <span className="hidden sm:inline">Lihat Situs</span>
              </a>

              {/* Dropdown Profil Pengguna */}
              {user && (
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="relative w-10 h-10">
                      <Image
                        src="/logokmk.png"
                        fill
                        className="rounded-full object-cover"
                        alt="Admin Avatar"
                      />
                    </div>
                    <div className="text-left hidden md:block">
                      <p className="font-semibold text-sm text-gray-800">
                        {user.displayName || user.email}
                      </p>
                      <p className="text-xs text-gray-500">Administrator</p>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-gray-500 transition-transform ${
                        isProfileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Menu Dropdown */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-xl py-1 z-40 border animate-fadeIn">
                      <div className="px-4 py-3">
                        <p className="text-sm font-semibold">
                          {user?.displayName || "Admin"}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {user?.email}
                        </p>
                      </div>
                      <div className="border-t border-gray-100"></div>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {/* ============================================== */}

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {/* Kartu Statistik dengan Desain Baru */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#FC696D] flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Lagu Misa
              </p>
              <p className="text-3xl font-bold text-[#261A00]">
                {stats.laguCount}
              </p>
            </div>
            <Music size={32} className="text-[#FC696D]/50" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Event</p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.eventCount}
              </p>
            </div>
            <CalendarHeart size={32} className="text-blue-500/50" />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500 flex items-center justify-between hover:-translate-y-1 transition-transform">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Testimoni
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {stats.testimonialCount}
              </p>
            </div>
            <MessageSquareQuote size={32} className="text-green-500/50" />
          </div>
        </div>

        {/* Navigasi Tab */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex -mb-px" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("lagu")}
              className={`flex items-center gap-2 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm ${
                activeTab === "lagu"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <BookText size={16} />
              Manajemen Lagu Misa
            </button>
            <button
              onClick={() => setActiveTab("event")}
              className={`flex items-center gap-2 ml-8 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm ${
                activeTab === "event"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <GanttChartSquare size={16} />
              Manajemen Event
            </button>
            <button
              onClick={() => setActiveTab("testimonial")}
              className={`flex items-center gap-2 ml-8 whitespace-nowrap py-4 px-1 border-b-2 font-semibold text-sm ${
                activeTab === "testimonial"
                  ? "border-[#FC696D] text-[#261A00]"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <MessageSquareQuote size={16} />
              Manajemen Testimoni
            </button>
          </nav>
        </div>

        {/* Konten Tab */}
        <div className="mt-8">
          {activeTab === "lagu" && <LaguMisaManagement />}
          {activeTab === "event" && <EventManagement />}
          {activeTab === "testimonial" && <TestimonialManagement />}
        </div>
      </main>
    </div>
  );
}
