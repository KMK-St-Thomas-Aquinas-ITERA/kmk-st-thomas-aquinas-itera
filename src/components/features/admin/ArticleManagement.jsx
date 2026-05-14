"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { fetchWithAuth, fetchPublic } from "@/lib/apiClient";
import {
  PlusCircle,
  Edit3,
  Trash2,
  RefreshCw,
  UploadCloud,
  ImageIcon,
} from "lucide-react";

const ArticleForm = ({ currentArticle, onSave, onCancel, isLoading }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    date: "",
    tags: "",
    content: "",
    imageUrl: "",
  });
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (currentArticle) {
      setFormData({
        ...currentArticle,
        tags: Array.isArray(currentArticle.tags)
          ? currentArticle.tags.join(", ")
          : "",
      });
    } else {
      setFormData({
        title: "",
        author: "",
        date: "",
        tags: "",
        content: "",
        imageUrl: "",
      });
    }
  }, [currentArticle]);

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
      if (!response.ok) throw new Error(result.error);
      setFormData((prev) => ({ ...prev, imageUrl: result.url }));
    } catch (error) {
      alert(error.message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Konversi tags dari string ke array
    const tagsArray = formData.tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);
    
    const finalData = {
      title: formData.title,
      content: formData.content,
      author: formData.author,
      date: formData.date,
      tags: tagsArray,
      imageUrl: formData.imageUrl || null,
      // Slug akan di-generate otomatis di backend, tidak perlu dikirim
    };
    
    onSave(finalData, currentArticle ? currentArticle.id : null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-lg border space-y-4 mb-8"
    >
      <h3 className="text-xl font-semibold">
        {currentArticle ? "Edit Artikel" : "Tambah Artikel Baru"}
      </h3>
      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Judul Artikel"
        className="w-full p-2 border rounded"
        required
      />
      <textarea
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Isi konten di sini (bisa menggunakan tag HTML seperti <p> atau <h3>)"
        rows="10"
        className="w-full p-2 border rounded font-mono text-sm"
      ></textarea>
      <div className="grid md:grid-cols-3 gap-4">
        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Penulis"
          className="w-full p-2 border rounded"
        />
        <input
          name="date"
          value={formData.date}
          onChange={handleChange}
          placeholder="Tanggal (cth: 15 Juni 2025)"
          className="w-full p-2 border rounded"
        />
        <input
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="Tags (pisahkan dengan koma)"
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Gambar Utama</label>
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
              <RefreshCw className="animate-spin" />
            ) : (
              <UploadCloud />
            )}{" "}
            {isUploading ? "Uploading..." : "Pilih Gambar"}
          </button>
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-200 rounded-md"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-red-700 text-white rounded-md"
        >
          {isLoading ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </form>
  );
};

export default function ArticleManagement() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      // Fetch dari API Route (publik, tidak perlu auth)
      const response = await fetchPublic("/api/articles?limit=100");
      setArticles(response.data || []);
    } catch (error) {
      console.error("Error fetching articles:", error);
      alert("Gagal mengambil data artikel: " + error.message);
      setArticles([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async (data, id) => {
    setIsLoading(true);
    try {
      if (id) {
        // UPDATE - PUT /api/articles/[id]
        const response = await fetchWithAuth(`/api/articles/${id}`, {
          method: "PUT",
          body: JSON.stringify(data),
        });
        
        if (response.success) {
          alert("Artikel berhasil diupdate!");
        }
      } else {
        // CREATE - POST /api/articles
        const response = await fetchWithAuth("/api/articles", {
          method: "POST",
          body: JSON.stringify(data),
        });
        
        if (response.success) {
          alert("Artikel berhasil dibuat!");
        }
      }
      
      setShowForm(false);
      setEditingArticle(null);
      fetchData();
    } catch (error) {
      console.error("Error saving article:", error);
      alert(`Gagal menyimpan artikel: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus artikel ini?")) {
      return;
    }

    try {
      // DELETE /api/articles/[id]
      const response = await fetchWithAuth(`/api/articles/${id}`, {
        method: "DELETE",
      });
      
      if (response.success) {
        alert("Artikel berhasil dihapus!");
        fetchData();
      }
    } catch (error) {
      console.error("Error deleting article:", error);
      alert(`Gagal menghapus artikel: ${error.message}`);
    }
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setShowForm(true);
  };

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-end mb-4">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditingArticle(null);
          }}
          className="px-4 py-2 bg-[#FC696D] text-white rounded-lg hover:bg-red-500 flex items-center gap-2"
        >
          <PlusCircle size={18} />{" "}
          {showForm && !editingArticle ? "Tutup Form" : "Tambah Artikel"}
        </button>
      </div>
      {showForm && (
        <ArticleForm
          currentArticle={editingArticle}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
          isLoading={isLoading}
        />
      )}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto border">
        <table className="w-full">
          <thead className="bg-yellow-50">
            <tr>
              <th className="p-3 text-left">Judul</th>
              <th className="p-3 text-left">Penulis</th>
              <th className="p-3 text-left">Tanggal</th>
              <th className="p-3 text-right">Aksi</th>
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
              articles.map((article) => (
                <tr key={article.id}>
                  <td className="p-3 font-medium">{article.title}</td>
                  <td className="p-3">{article.author}</td>
                  <td className="p-3">{article.date}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(article)}
                      className="p-2 text-blue-600 ..."
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(article.id)}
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
