// src/app/lagu-misa/hooks/useLaguMisa.js
import { useState, useEffect } from 'react';
import { collection, getDocs, query } from 'firebase/firestore';
import { db } from '@/config/firebase';

// Hook untuk mengambil semua lagu misa
export const useAllLagu = () => {
  const [lagu, setLagu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLagu = async () => {
      try {
        setLoading(true);
        const laguCollection = collection(db, 'lagu-misa');
        const laguSnapshot = await getDocs(laguCollection);
        
        const laguList = laguSnapshot.docs.map(doc => ({
          ...doc.data(),
          nomorLagu: doc.id
        }));
        
        // Urutkan berdasarkan nomor lagu
        laguList.sort((a, b) => parseInt(a.nomorLagu) - parseInt(b.nomorLagu));
        
        setLagu(laguList);
      } catch (err) {
        console.error('Error mengambil data lagu:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLagu();
  }, []);

  return { lagu, loading, error };
};

// Hook untuk mengambil lagu berdasarkan ID
export const useLaguById = (id) => {
  const [lagu, setLagu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchLagu = async () => {
      try {
        setLoading(true);
        
        // Cari berdasarkan id (string) bukan nomorLagu
        const laguCollection = collection(db, 'lagu-misa');
        const q = query(laguCollection);
        const querySnapshot = await getDocs(q);
        
        let foundLagu = null;
        querySnapshot.forEach((doc) => {
          const laguData = doc.data();
          if (laguData.id === id) {
            foundLagu = {
              ...laguData,
              nomorLagu: doc.id
            };
          }
        });
        
        setLagu(foundLagu);
      } catch (err) {
        console.error('Error mengambil data lagu:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLagu();
  }, [id]);

  return { lagu, loading, error };
};

// Hook untuk mencari lagu berdasarkan kriteria
export const useSearchLagu = (searchTerm = '', kategori = '', favoriteLagu = [], showFavorites = false) => {
  const { lagu: allLagu, loading, error } = useAllLagu();
  const [filteredLagu, setFilteredLagu] = useState([]);

  useEffect(() => {
    if (loading) return;

    let result = [...allLagu];
    
    // Filter favorit
    if (showFavorites && favoriteLagu.length > 0) {
      result = result.filter(lagu => favoriteLagu.includes(lagu.id));
    }
    
    // Filter pencarian
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(lagu => 
        lagu.judul.toLowerCase().includes(searchLower) ||
        lagu.lirik.toLowerCase().includes(searchLower) ||
        `PS ${lagu.nomorLagu}`.toLowerCase().includes(searchLower) ||
        lagu.nomorLagu.includes(searchTerm)
      );
    }
    
    // Filter kategori
    if (kategori) {
      result = result.filter(lagu => lagu.kategori === kategori);
    }
    
    setFilteredLagu(result);
  }, [allLagu, searchTerm, kategori, favoriteLagu, showFavorites, loading]);

  return { filteredLagu, loading, error };
};

// Hook untuk mengambil semua kategori
export const useCategories = () => {
  const { lagu, loading, error } = useAllLagu();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (loading) return;
    
    // Ekstrak kategori unik dari data lagu
    const uniqueCategories = [...new Set(lagu.map(item => item.kategori))];
    setCategories(uniqueCategories);
  }, [lagu, loading]);

  return { categories, loading, error };
};

// Hook untuk mengambil lagu terkait (lagu dengan kategori yang sama)
export const useRelatedLagu = (currentLagu, limit = 0) => {
  const { lagu: allLagu, loading, error } = useAllLagu();
  const [relatedLagu, setRelatedLagu] = useState([]);

  useEffect(() => {
    if (loading || !currentLagu) return;
    
    // Filter lagu dengan kategori yang sama tapi bukan lagu saat ini
    const related = allLagu.filter(
      lagu => lagu.kategori === currentLagu.kategori && lagu.id !== currentLagu.id
    );
    
    // Batasi jumlah lagu jika limit lebih dari 0
    const limitedRelated = limit > 0 ? related.slice(0, limit) : related;
    
    setRelatedLagu(limitedRelated);
  }, [allLagu, currentLagu, limit, loading]);

  return { relatedLagu, loading, error };
};