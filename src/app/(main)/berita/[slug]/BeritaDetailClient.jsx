"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  User,
  Clock,
  ArrowLeft,
  Share2,
  Copy,
  Link as LinkIcon,
  Tag,
} from "lucide-react";
import { useParams, notFound } from "next/navigation";
import { useArticleBySlug } from "@/hooks/useArticles";

export default function DetailBeritaPage({
  initialArticle = null,
  relatedArticles = [],
}) {
  const params = useParams();
  const slug = params?.slug || "";
  const { article: fetchedArticle, loading: hookLoading } = useArticleBySlug(slug);
  const article = fetchedArticle || initialArticle;
  const loading = !article && hookLoading;

  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("article-content");
      if (!el) return;
      const total = el.scrollHeight - window.innerHeight;
      const current = Math.min(window.scrollY, total);
      const p = total > 0 ? Math.round((current / total) * 100) : 0;
      setProgress(Math.max(0, Math.min(100, p)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const readingTime = useMemo(() => {
    if (!article?.content) return 1;
    const text = article.content.replace(/<[^>]*>/g, " ");
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }, [article?.content]);

  const handleShare = useCallback(async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";
      if (navigator.share) {
        await navigator.share({
          title: article?.title,
          text: article?.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert("Tautan disalin ke papan klip");
      }
    } catch (e) {
      // noop
    }
  }, [article?.title]);

  if (loading) {
    return (
      <div className="bg-yellow-50 py-12 md:py-16">
        <div className="container mx-auto max-w-4xl">
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-yellow-100 mb-6">
            <div className="h-full w-1/3 animate-[progress_1.2s_infinite_linear] bg-[#FC696D]" />
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12 border border-gray-100">
            <div className="flex items-center gap-2 text-[#795900] mb-6">
              <ArrowLeft className="h-4 w-4" />
              <div className="h-4 w-40 bg-gray-200 rounded-full animate-pulse" />
            </div>
            <div className="h-8 sm:h-10 md:h-12 w-11/12 bg-gray-200 rounded-lg animate-pulse mb-3" />
            <div className="h-8 sm:h-10 md:h-12 w-8/12 bg-gray-200 rounded-lg animate-pulse mb-6" />
            <div className="flex gap-4 mb-6">
              <div className="h-4 w-32 bg-gray-200 rounded-full animate-pulse" />
              <div className="h-4 w-28 bg-gray-200 rounded-full animate-pulse" />
              <div className="h-4 w-24 bg-gray-200 rounded-full animate-pulse" />
            </div>
            <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8 bg-gray-100">
              <div className="absolute inset-0 animate-pulse bg-gray-200" />
            </div>
            <div className="space-y-3">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 w-full bg-gray-200 rounded animate-pulse"
                />
              ))}
            </div>
          </div>
        </div>
        <style jsx global>{`
          @keyframes progress {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(300%);
            }
          }
        `}</style>
      </div>
    );
  }

  if (!article) {
    notFound();
  }

  const allTags = Array.isArray(article?.tags)
    ? article.tags.filter(Boolean)
    : [];

  return (
    <div className="bg-yellow-50/60">
      <div className="fixed left-0 right-0 top-0 z-30">
        <div className="h-0.5 w-full bg-yellow-100">
          <div
            className="h-0.5 bg-[#FC696D] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <article className="container mx-auto max-w-4xl px-4 py-10 md:py-16">
        <div className="mb-4">
          <Link
            href="/berita/"
            className="inline-flex items-center gap-2 text-[#795900] hover:text-[#4d3d00] text-sm font-medium"
            aria-label="Kembali ke daftar berita"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Berita & Artikel
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100">
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {allTags.map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-100"
                >
                  <Tag className="h-3.5 w-3.5" />
                  {t}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5 mb-7 text-sm text-gray-600 border-y border-gray-100 py-4">
            <div className="flex items-center gap-2">
              <User size={18} className="text-red-700" />
              <span>
                Oleh:{" "}
                <strong className="text-gray-800">{article.author}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-red-700" />
              <span>Diterbitkan: {article.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-red-700" />
              <span>{readingTime} menit baca</span>
            </div>
          </div>

          {article.imageUrl && (
            <figure className="relative w-full aspect-video min-h-[220px] sm:min-h-[300px] md:min-h-[420px] rounded-xl overflow-hidden mb-8 shadow-md bg-gray-100">
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10" />
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover object-[50%_22%]"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
                unoptimized
              />
            </figure>
          )}

          <div
            id="article-content"
            className="prose lg:prose-lg max-w-none prose-headings:font-bold prose-headings:text-gray-800 prose-p:text-gray-800 prose-a:text-red-600 hover:prose-a:text-red-700 prose-blockquote:border-l-4 prose-blockquote:border-red-200 prose-blockquote:bg-red-50 prose-blockquote:p-4 prose-blockquote:rounded-md prose-img:rounded-lg prose-hr:border-gray-200"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              href="/berita/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
            >
              <ArrowLeft className="h-4 w-4" /> Semua Berita
            </Link>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>Bagikan:</span>
              <button
                onClick={handleShare}
                className="px-3 py-1.5 rounded-lg bg-[#FCEDC6] text-[#795900] hover:bg-[#f2dca3] transition-colors"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl sm:text-2xl font-bold text-[#261A00] mb-5">
              Artikel & Renungan Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/berita/${item.slug}/`}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all p-4 flex flex-col justify-between group"
                >
                  <div>
                    {item.date && (
                      <p className="text-xs text-gray-500 mb-1.5">{item.date}</p>
                    )}
                    <h3 className="font-semibold text-gray-800 group-hover:text-[#FC696D] transition-colors line-clamp-2 text-sm sm:text-base">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-3 text-xs font-semibold text-[#795900]">
                    Baca Artikel →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
