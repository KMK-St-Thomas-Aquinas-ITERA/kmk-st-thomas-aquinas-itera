import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/config/firebase';

const BASE_URL = 'https://kmk-st-thomas-aquinas-itera.vercel.app';

export default async function sitemap() {
  // Static routes dengan prioritas dan change frequency
  const staticRoutes = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/profil`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/lagu-misa`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/jadwal-misa`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/event`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/berita`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/kumpulan-doa`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  // Dynamic routes untuk lagu misa
  let laguMisaRoutes = [];
  try {
    const laguQuery = query(
      collection(db, 'lagu-misa'),
      orderBy('updatedAt', 'desc'),
      limit(1000) // Limit untuk performa
    );
    
    const laguSnapshot = await getDocs(laguQuery);
    
    laguMisaRoutes = laguSnapshot.docs.map((doc) => {
      const data = doc.data();
      let lastModified = new Date();
      
      // Safely handle Firestore Timestamp
      if (data.updatedAt) {
        try {
          if (typeof data.updatedAt.toDate === 'function') {
            lastModified = data.updatedAt.toDate();
          } else if (data.updatedAt.seconds) {
            lastModified = new Date(data.updatedAt.seconds * 1000);
          }
        } catch (error) {
          console.warn('Error parsing updatedAt for lagu:', doc.id);
          lastModified = new Date();
        }
      }

      return {
        url: `${BASE_URL}/lagu-misa/${doc.id}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
      };
    });
  } catch (error) {
    console.error('Error fetching lagu misa for sitemap:', error);
  }

  // Dynamic routes untuk events
  let eventRoutes = [];
  try {
    const eventsQuery = query(
      collection(db, 'events'),
      orderBy('createdAt', 'desc'),
      limit(500)
    );
    
    const eventsSnapshot = await getDocs(eventsQuery);
    
    eventRoutes = eventsSnapshot.docs.map((doc) => {
      const data = doc.data();
      let lastModified = new Date();
      
      // Safely handle Firestore Timestamp
      if (data.createdAt) {
        try {
          if (typeof data.createdAt.toDate === 'function') {
            lastModified = data.createdAt.toDate();
          } else if (data.createdAt.seconds) {
            lastModified = new Date(data.createdAt.seconds * 1000);
          }
        } catch (error) {
          console.warn('Error parsing createdAt for event:', doc.id);
          lastModified = new Date();
        }
      }

      return {
        url: `${BASE_URL}/event/${doc.id}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.6,
      };
    });
  } catch (error) {
    console.error('Error fetching events for sitemap:', error);
  }

  // Dynamic routes untuk berita (jika ada collection berita)
  let beritaRoutes = [];
  try {
    const beritaQuery = query(
      collection(db, 'berita'),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    
    const beritaSnapshot = await getDocs(beritaQuery);
    
    beritaRoutes = beritaSnapshot.docs.map((doc) => {
      const data = doc.data();
      let lastModified = new Date();
      
      if (data.createdAt) {
        try {
          if (typeof data.createdAt.toDate === 'function') {
            lastModified = data.createdAt.toDate();
          } else if (data.createdAt.seconds) {
            lastModified = new Date(data.createdAt.seconds * 1000);
          }
        } catch (error) {
          console.warn('Error parsing createdAt for berita:', doc.id);
          lastModified = new Date();
        }
      }

      return {
        url: `${BASE_URL}/berita/${doc.id}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.6,
      };
    });
  } catch (error) {
    console.warn('Berita collection not found or error:', error);
  }

  // Category-specific routes untuk lagu misa
  const laguCategories = [
    'Pembuka',
    'Kyrie',
    'Gloria',
    'Mazmur Tanggapan',
    'Alleluya',
    'Persiapan Persembahan',
    'Kudus',
    'Anamnesis',
    'Doksologi Agung',
    'Bapa Kami',
    'Damai Sejahtera',
    'Anak Domba Allah',
    'Komuni',
    'Syukur',
    'Penutup',
    'Madah Bakti',
    'Ordinarium',
    'Proprium',
    'Adven',
    'Natal',
    'Prapaskah',
    'Paskah',
    'Roh Kudus',
    'Hati Kudus Yesus',
    'Bunda Maria',
    'Malaikat',
    'Para Kudus',
    'Kasih',
    'Pujian dan Syukur',
    'Panggilan, Perutusan, Pelayanan',
    'Nusa Bangsa',
    'Kematian',
    'Akhir Zaman'
  ];

  const categoryRoutes = laguCategories.map(category => ({
    url: `${BASE_URL}/lagu-misa?kategori=${encodeURIComponent(category)}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.5,
  }));

  // Combine all routes
  const allRoutes = [
    ...staticRoutes,
    ...laguMisaRoutes,
    ...eventRoutes,
    ...beritaRoutes,
    ...categoryRoutes,
  ];

  console.log(`Generated sitemap with ${allRoutes.length} URLs`);
  
  return allRoutes;
}