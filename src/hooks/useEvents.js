// src/hooks/useEvents.js

import { useState, useEffect, useCallback } from "react";
import { collection, getDocs, doc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "@/config/firebase";

// Hook untuk mengambil SEMUA event
export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const eventsCollection = collection(db, "events");
      // Mengurutkan event berdasarkan tanggal pembuatan (terbaru dulu)
      const q = query(eventsCollection, orderBy("createdAt", "desc"));
      const eventsSnapshot = await getDocs(q);
      const eventsList = eventsSnapshot.docs.map(doc => ({
        id: doc.id, // Menyimpan ID unik dari Firestore
        ...doc.data()
      }));
      setEvents(eventsList);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Kembalikan juga fungsi `refetch` jika ingin memuat ulang data dari luar
  return { events, loading, error, refetch: fetchEvents };
};

// Hook untuk mengambil SATU event berdasarkan ID-nya
export const useEventById = (id) => {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const docRef = doc(db, "events", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setEvent({ id: docSnap.id, ...docSnap.data() });
        } else {
          setEvent(null); // Event tidak ditemukan
          console.log("No such document!");
        }
      } catch (err) {
        console.error("Error fetching single event:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvent();
  }, [id]);

  return { event, loading, error };
};