"use client";

import { useState, useEffect } from 'react';
import { db } from '@/config/firebase';
import { normalizeTitleCase } from '@/lib/utils/seoHelpers';
import { collection, getDocs, query, orderBy, limit, startAfter, where, doc, getDoc } from 'firebase/firestore';

export const useLaguMisa = (pageSize = 1000) => {
  const [laguMisa, setLaguMisa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchLaguMisa = async (loadMore = false) => {
    try {
      setLoading(true);
      
      // Simplified query tanpa multiple orderBy untuk menghindari composite index
      let q = query(
        collection(db, 'lagu-misa'),
        limit(pageSize)
      );

      if (loadMore && lastDoc) {
        q = query(
          collection(db, 'lagu-misa'),
          startAfter(lastDoc),
          limit(pageSize)
        );
      }

      const snapshot = await getDocs(q);
      let newLagu = snapshot.docs.map(doc => {
        const raw = doc.data();
        return {
          id: doc.id,
          ...raw,
          judul: normalizeTitleCase(raw.judul || ''),
        };
      });

      // Client-side sorting untuk menghindari composite index
      newLagu.sort((a, b) => {
        // Sort by tipe first, then by nomorLagu
        if (a.tipe !== b.tipe) {
          return a.tipe.localeCompare(b.tipe);
        }
        
        // Convert nomorLagu to number for proper sorting
        const aNum = parseInt(a.nomorLagu) || 0;
        const bNum = parseInt(b.nomorLagu) || 0;
        return aNum - bNum;
      });

      if (loadMore) {
        setLaguMisa(prev => [...prev, ...newLagu]);
      } else {
        setLaguMisa(newLagu);
      }

      setLastDoc(snapshot.docs[snapshot.docs.length - 1]);
      setHasMore(snapshot.docs.length === pageSize);
      
    } catch (err) {
      console.error('Error fetching lagu misa:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      fetchLaguMisa(true);
    }
  };

  const refresh = () => {
    setLastDoc(null);
    setHasMore(true);
    fetchLaguMisa(false);
  };

  useEffect(() => {
    fetchLaguMisa();
  }, []);

  return {
    laguMisa,
    loading,
    error,
    hasMore,
    loadMore,
    refresh
  };
};

// Hook untuk mengambil lagu terkait berdasarkan kategori
export const useRelatedLagu = (currentLagu, maxResults = 6) => {
  const [relatedLagu, setRelatedLagu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRelatedLagu = async () => {
      if (!currentLagu || !currentLagu.kategori) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // Simplified query untuk related lagu
        const q = query(
          collection(db, 'lagu-misa'),
          where('kategori', '==', currentLagu.kategori),
          limit(maxResults + 3) // Get extra untuk filter current lagu
        );

        const snapshot = await getDocs(q);
        let allLagu = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Filter out lagu saat ini
        allLagu = allLagu.filter(lagu => lagu.id !== currentLagu.id);
        
        // Client-side sorting
        allLagu.sort((a, b) => {
          const aNum = parseInt(a.nomorLagu) || 0;
          const bNum = parseInt(b.nomorLagu) || 0;
          return aNum - bNum;
        });
        
        // Ambil hanya sejumlah maxResults
        setRelatedLagu(allLagu.slice(0, maxResults));
        
      } catch (err) {
        console.error('Error fetching related lagu:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedLagu();
  }, [currentLagu, maxResults]);

  return {
    relatedLagu,
    loading,
    error
  };
};

// Hook untuk mengambil lagu berdasarkan ID
export const useLaguById = (id) => {
  const [lagu, setLagu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLagu = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const docRef = doc(db, 'lagu-misa', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setLagu({
            id: docSnap.id,
            ...data
          });
        } else {
          setError('Lagu tidak ditemukan');
        }
      } catch (err) {
        console.error('Error fetching lagu by ID:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLagu();
  }, [id]);

  return {
    lagu,
    loading,
    error
  };
};

// Hook untuk mencari lagu
export const useSearchLagu = (searchTerm, category = null) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const searchLagu = async () => {
      if (!searchTerm || searchTerm.length < 2) {
        setResults([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        
        // Simplified query tanpa multiple conditions
        let q;
        if (category) {
          q = query(
            collection(db, 'lagu-misa'),
            where('kategori', '==', category),
            limit(50)
          );
        } else {
          q = query(
            collection(db, 'lagu-misa'),
            limit(50)
          );
        }

        const snapshot = await getDocs(q);
        const allLagu = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // Client-side filtering untuk search
        const searchLower = searchTerm.toLowerCase();
        const filteredResults = allLagu.filter(lagu => 
          lagu.judul?.toLowerCase().includes(searchLower) ||
          lagu.lirik?.toLowerCase().includes(searchLower) ||
          lagu.nomorLagu?.toString().includes(searchTerm) ||
          `${lagu.tipe} ${lagu.nomorLagu}`.toLowerCase().includes(searchLower)
        );

        // Client-side sorting
        filteredResults.sort((a, b) => {
          if (a.tipe !== b.tipe) {
            return a.tipe.localeCompare(b.tipe);
          }
          const aNum = parseInt(a.nomorLagu) || 0;
          const bNum = parseInt(b.nomorLagu) || 0;
          return aNum - bNum;
        });

        setResults(filteredResults);
        
      } catch (err) {
        console.error('Error searching lagu:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchLagu, 300); // Debounce 300ms
    
    return () => clearTimeout(debounceTimer);
  }, [searchTerm, category]);

  return {
    results,
    loading,
    error
  };
};

// Hook untuk mengambil kategori yang tersedia
export const useKategoriLagu = () => {
  const [kategori, setKategori] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchKategori = async () => {
      try {
        setLoading(true);
        
        // Simplified query untuk kategori
        const q = query(collection(db, 'lagu-misa'));
        const snapshot = await getDocs(q);
        const kategoriSet = new Set();

        snapshot.docs.forEach(doc => {
          const data = doc.data();
          if (data.kategori) {
            kategoriSet.add(data.kategori);
          }
        });

        const sortedKategori = Array.from(kategoriSet).sort();
        setKategori(sortedKategori);
        
      } catch (err) {
        console.error('Error fetching kategori:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchKategori();
  }, []);

  return {
    kategori,
    loading,
    error
  };
};

// Export default untuk backward compatibility
export default useLaguMisa;