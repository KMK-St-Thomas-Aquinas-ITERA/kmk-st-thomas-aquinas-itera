import { useState, useEffect, useCallback } from "react";
import { collection, getDocs, doc, getDoc, query, orderBy } from "firebase/firestore";
import { db } from "@/config/firebase";

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const eventsCollection = collection(db, "events");
      const q = query(eventsCollection, orderBy("createdAt", "desc"));
      const eventsSnapshot = await getDocs(q);
      const eventsList = eventsSnapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toMillis
            ? data.createdAt.toMillis()
            : data.createdAt || 0,
        };
      });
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

  return { events, loading, error, refetch: fetchEvents };
};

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
          const data = docSnap.data();
          setEvent({
            id: docSnap.id,
            ...data,
            createdAt: data.createdAt?.toMillis
              ? data.createdAt.toMillis()
              : data.createdAt || 0,
          });
        } else {
          setEvent(null);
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