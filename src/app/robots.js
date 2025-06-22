export default function robots() {
  const baseUrl = 'https://kmk-st-thomas-aquinas-itera.vercel.app';
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/*',
          '/api/*',
          '/login',
          '/_next/*',
          '/private/*',
          '*.json',
        ],
      },
      {
        userAgent: 'GPTBot',
        allow: [
          '/',
          '/profil',
          '/lagu-misa',
          '/jadwal-misa',
          '/event',
          '/berita',
          '/kumpulan-doa',
        ],
        disallow: [
          '/admin/*',
          '/api/*',
          '/login',
        ],
      },
      {
        userAgent: 'ChatGPT-User',
        allow: [
          '/',
          '/profil',
          '/lagu-misa',
          '/jadwal-misa',
          '/event',
          '/berita',
          '/kumpulan-doa',
        ],
        disallow: [
          '/admin/*',
          '/api/*',
          '/login',
        ],
      },
      {
        userAgent: 'CCBot',
        allow: [
          '/',
          '/profil',
          '/lagu-misa',
          '/jadwal-misa',
          '/event',
          '/berita',
        ],
        disallow: [
          '/admin/*',
          '/api/*',
          '/login',
          '/kumpulan-doa',
        ],
      },
      {
        userAgent: 'FacebookBot',
        allow: '/',
        crawlDelay: 1,
      },
      {
        userAgent: 'Twitterbot',
        allow: '/',
        crawlDelay: 1,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}