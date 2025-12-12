import React, { useState, useEffect } from "react";
import { db } from "@/config/firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

export default function KumpulanDoaManagement() {
  const [prayers, setPrayers] = useState([]);
  const [form, setForm] = useState({ id: null, title: "", content: "" });
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const collectionRef = collection(db, "prayers");

  // Real-time sync with Firestore
  useEffect(() => {
    const q = query(collectionRef, orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setPrayers(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    setIsLoading(true);
    try {
      if (editId) {
        await updateDoc(doc(db, "prayers", editId), {
          title: form.title,
          content: form.content,
          updatedAt: serverTimestamp(),
        });
        setEditId(null);
      } else {
        await addDoc(collectionRef, {
          title: form.title,
          content: form.content,
          createdAt: serverTimestamp(),
        });
      }
      setForm({ id: null, title: "", content: "" });
    } catch (err) {
      alert("Gagal menyimpan doa.");
    }
    setIsLoading(false);
  };

  const handleEdit = (doa) => {
    setForm({ title: doa.title, content: doa.content });
    setEditId(doa.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus doa ini?")) return;
    setIsLoading(true);
    try {
      await deleteDoc(doc(db, "prayers", id));
      if (editId === id) {
        setEditId(null);
        setForm({ id: null, title: "", content: "" });
      }
    } catch (err) {
      alert("Gagal menghapus doa.");
    }
    setIsLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-[#8B2E2F]">Manajemen Kumpulan Doa</h2>
      <form onSubmit={handleSubmit} className="mb-8 space-y-4">
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Judul Doa"
          className="w-full border rounded px-3 py-2"
          disabled={isLoading}
        />
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Isi Doa"
          rows={3}
          className="w-full border rounded px-3 py-2"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-[#E2B732] text-[#7A1818] px-4 py-2 rounded font-semibold"
          disabled={isLoading}
        >
          {editId ? "Update" : "Tambah"} Doa
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({ id: null, title: "", content: "" });
            }}
            className="ml-2 px-4 py-2 rounded bg-gray-200 text-gray-700"
            disabled={isLoading}
          >
            Batal
          </button>
        )}
      </form>
      <div className="space-y-4">
        {isLoading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : prayers.length === 0 ? (
          <div className="text-gray-500 text-center">Belum ada doa.</div>
        ) : (
          prayers.map((doa) => (
            <div
              key={doa.id}
              className="border rounded-lg p-4 bg-yellow-50 flex flex-col sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="font-semibold text-[#AD7E2D]">{doa.title}</div>
                <div className="text-gray-700 text-sm">{doa.content}</div>
              </div>
              <div className="flex gap-2 mt-2 sm:mt-0">
                <button
                  onClick={() => handleEdit(doa)}
                  className="px-3 py-1 rounded bg-blue-100 text-blue-700 text-sm"
                  disabled={isLoading}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(doa.id)}
                  className="px-3 py-1 rounded bg-red-100 text-red-700 text-sm"
                  disabled={isLoading}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
     