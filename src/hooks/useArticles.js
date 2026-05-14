"use client";

import { useState, useEffect, useCallback } from "react";
import { fetchPublic } from "@/lib/apiClient";

export const useArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch dari API Route
      const response = await fetchPublic("/api/articles?limit=100");
      setArticles(response.data || []);
    } catch (err) {
      console.error("Error fetching articles:", err);
      setError(err);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  return { articles, loading, error };
};

export const useArticleBySlug = (slug) => {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      setLoading(true);
      try {
        // Fetch dari API Route by slug
        const response = await fetchPublic(`/api/articles/slug/${slug}`);
        setArticle(response.data || null);
      } catch (err) {
        console.error("Error fetching article by slug:", err);
        setArticle(null);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  return { article, loading };
};