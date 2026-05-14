import { useState, useEffect, useCallback } from "react";
import { fetchPublic } from "@/lib/apiClient";

export const useEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch dari API Route
      const response = await fetchPublic("/api/events?limit=100&orderBy=createdAt&order=desc");
      setEvents(response.data || []);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError(err);
      setEvents([]);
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
        // Fetch dari API Route
        const response = await fetchPublic(`/api/events/${id}`);
        setEvent(response.data || null);
      } catch (err) {
        console.error("Error fetching single event:", err);
        setError(err);
        setEvent(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvent();
  }, [id]);

  return { event, loading, error };
};