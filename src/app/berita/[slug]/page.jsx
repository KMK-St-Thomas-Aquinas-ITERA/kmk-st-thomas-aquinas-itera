"use client";

import React from "react";
import Image from "next/image";
import { Calendar, User, Share2 } from "lucide-react";
import { useParams, notFound } from "next/navigation";
import { useArticleBySlug } from "@/hooks/useArticles";

export default function DetailBeritaPage() {
  const params = useParams();
  const slug = params?.slug || "";
  const { article, loading } = useArticleBySlug(slug);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-center">
          <p>Memuat artikel...</p>
        </div>
      </div>
    );
  }
  if (!article) {
    notFound();
  }

  return (
    <div className="bg-yellow-50 py-12 md:py-16">
      <article className="container mx-auto max-w-4xl bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12">
        <div className="mb-4">
          <span className="px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full tracking-wide">
            {article.tags && article.tags[0]}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 my-6 text-sm text-gray-600 border-y border-gray-200 py-4">
          <div className="flex items-center gap-2">
            <User size={16} className="text-red-700" />
            <span>
              Oleh: <strong>{article.author}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-red-700" />
            <span>Diterbitkan: {article.date}</span>
          </div>
        </div>

        <div className="relative w-full aspect-w-16 aspect-h-9 rounded-xl overflow-hidden mb-8 shadow-md">
                {article.imageUrl && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8 shadow-md bg-gray-100">
                        <Image
                            src={article.imageUrl}
                            alt={article.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 896px"
                            priority
                        />
                    </div>
                )}
        </div>

        <div
          className="prose lg:prose-lg max-w-none prose-headings:font-bold prose-headings:text-gray-800 prose-p:text-gray-700 prose-a:text-red-600 hover:prose-a:text-red-800"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </div>
  );
}
