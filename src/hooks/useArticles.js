"use client";

import { useState, useEffect, useCallback } from "react";
import { collection, getDocs, query, where, limit } from "firebase/firestore";
import { db } from "@/config/firebase";
import { sortArticlesNewestFirst } from "@/lib/utils/seoHelpers";

export const useArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const articlesCollection = collection(db, "articles");
      const snapshot = await getDocs(articlesCollection);
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        slug: doc.data().slug || doc.id,
        ...doc.data(),
      }));
      setArticles(sortArticlesNewestFirst(list));
    } catch (err) {
      console.error("Error fetching articles:", err);
      setError(err);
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
        const articlesCollection = collection(db, "articles");
        const q = query(articlesCollection, where("slug", "==", slug), limit(1));
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const doc = snapshot.docs[0];
          setArticle({ id: doc.id, ...doc.data() });
        } else {
          setArticle(null);
        }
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