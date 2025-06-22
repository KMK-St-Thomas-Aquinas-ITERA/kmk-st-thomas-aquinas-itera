"use client";

import { useEffect } from 'react';
import Head from 'next/head';

// Base configuration
const BASE_URL = 'https://kmk-st-thomas-aquinas-itera.vercel.app';
const SITE_NAME = 'KMK St. Thomas Aquinas ITERA';
const DEFAULT_TITLE = 'KMK St. Thomas Aquinas ITERA | Komunitas Mahasiswa Katolik Institut Teknologi Sumatera';
const DEFAULT_DESCRIPTION = 'Komunitas mahasiswa Katolik yang bersatu dalam iman, bertumbuh dalam pengetahuan, dan berbagi dalam pelayanan di Institut Teknologi Sumatera.';
const DEFAULT_IMAGE = '/og-image.jpg';

export default function AdvancedSEO({
  title,
  description,
  canonical,
  image,
  imageAlt,
  type = 'website',
  schemaType = 'WebPage',
  article,
  event,
  song,
  breadcrumbs,
  noindex = false,
  nofollow = false,
  keywords,
  author,
  publishedTime,
  modifiedTime,
  section,
  tags,
  locale = 'id_ID',
  alternates,
  faq,
  organization,
  review
}) {
  
  // Generate structured data (hanya yang diperlukan untuk client-side)
  const generateStructuredData = () => {
    const schemas = [];
    
    // Base webpage schema
    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": schemaType,
      "@id": `${canonical || BASE_URL}#webpage`,
      "url": canonical || BASE_URL,
      "name": title || DEFAULT_TITLE,
      "description": description || DEFAULT_DESCRIPTION,
      "inLanguage": locale,
      "isPartOf": {
        "@type": "WebSite",
        "@id": `${BASE_URL}#website`,
        "url": BASE_URL,
        "name": SITE_NAME
      },
      "datePublished": publishedTime,
      "dateModified": modifiedTime || new Date().toISOString(),
      "author": author || {
        "@type": "Organization",
        "name": "KMK St. Thomas Aquinas ITERA"
      }
    };
    
    if (image) {
      webPageSchema.primaryImageOfPage = {
        "@type": "ImageObject",
        "url": image.startsWith('http') ? image : `${BASE_URL}${image}`,
        "width": 1200,
        "height": 630,
        "caption": imageAlt || title
      };
    }
    
    schemas.push(webPageSchema);
    
    return schemas;
  };
  
  // Robots meta content
  const robotsContent = () => {
    const robots = [];
    if (noindex) robots.push('noindex');
    else robots.push('index');
    
    if (nofollow) robots.push('nofollow');
    else robots.push('follow');
    
    robots.push('max-image-preview:large');
    robots.push('max-snippet:-1');
    robots.push('max-video-preview:-1');
    
    return robots.join(', ');
  };
  
  // Generate meta tags for social media
  const socialImageUrl = image 
    ? (image.startsWith('http') ? image : `${BASE_URL}${image}`)
    : `${BASE_URL}${DEFAULT_IMAGE}`;
  
  // Structured data injection (hanya untuk client-side schemas)
  useEffect(() => {
    const schemas = generateStructuredData();
    
    // Remove existing schema scripts
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"][data-advanced-seo]');
    existingSchemas.forEach(script => script.remove());
    
    // Add new schemas
    schemas.forEach((schema, index) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-advanced-seo', 'true');
      script.setAttribute('data-schema-index', index.toString());
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
    
    // Cleanup on unmount
    return () => {
      const allSchemas = document.querySelectorAll('script[type="application/ld+json"][data-advanced-seo]');
      allSchemas.forEach(script => script.remove());
    };
  }, [title, description, canonical, image, type, schemaType]);
  
  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{title || DEFAULT_TITLE}</title>
      <meta name="description" content={description || DEFAULT_DESCRIPTION} />
      <meta name="robots" content={robotsContent()} />
      
      {/* Keywords */}
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Author */}
      {author && <meta name="author" content={author} />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonical || BASE_URL} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title || DEFAULT_TITLE} />
      <meta property="og:description" content={description || DEFAULT_DESCRIPTION} />
      <meta property="og:url" content={canonical || BASE_URL} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={locale} />
      <meta property="og:image" content={socialImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt || title || DEFAULT_TITLE} />
      
      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || DEFAULT_TITLE} />
      <meta name="twitter:description" content={description || DEFAULT_DESCRIPTION} />
      <meta name="twitter:image" content={socialImageUrl} />
      <meta name="twitter:image:alt" content={imageAlt || title || DEFAULT_TITLE} />
      <meta name="twitter:site" content="@kmkitera" />
      <meta name="twitter:creator" content="@kmkitera" />
      
      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#FC696D" />
      <meta name="msapplication-TileColor" content="#FC696D" />
      <meta name="application-name" content={SITE_NAME} />
      <meta name="apple-mobile-web-app-title" content={SITE_NAME} />
      
      {/* Language alternates */}
      {alternates && alternates.map(alt => (
        <link key={alt.hreflang} rel="alternate" hrefLang={alt.hreflang} href={alt.href} />
      ))}
      
      {/* Preload critical resources */}
      <link rel="preload" href="/logokmk.png" as="image" />
      <link rel="preload" href={socialImageUrl} as="image" />
      
      {/* DNS Prefetch for external resources */}
      <link rel="dns-prefetch" href="//fonts.googleapis.com" />
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//res.cloudinary.com" />
      
      {/* Preconnect for critical external resources */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    </Head>
  );
}