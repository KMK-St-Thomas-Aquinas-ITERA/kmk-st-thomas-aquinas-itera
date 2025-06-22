export default function manifest() {
  return {
    name: 'KMK St. Thomas Aquinas ITERA',
    short_name: 'KMK ITERA',
    description: 'Komunitas Mahasiswa Katolik St. Thomas Aquinas Institut Teknologi Sumatera - Bersatu dalam iman, bertumbuh dalam pengetahuan, berbagi dalam pelayanan.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FEFCE8',
    theme_color: '#FC696D',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'id',
    categories: ['education', 'lifestyle', 'social'],
    screenshots: [
      {
        src: '/screenshots/mobile-1.png',
        sizes: '640x1136',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'Halaman Beranda KMK ITERA'
      },
      {
        src: '/screenshots/desktop-1.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'Dashboard KMK ITERA'
      }
    ],
    icons: [
      {
        src: '/logokmk.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/logokmk.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: '/logokmk.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'apple-touch-icon'
      }
    ],
    shortcuts: [
      {
        name: 'Lagu Misa',
        short_name: 'Lagu',
        description: 'Koleksi lagu misa dan liturgi',
        url: '/lagu-misa',
        icons: [{ src: '/icon-lagu.png', sizes: '96x96' }]
      },
      {
        name: 'Jadwal Misa',
        short_name: 'Jadwal',
        description: 'Jadwal perayaan misa dan kegiatan rohani',
        url: '/jadwal-misa',
        icons: [{ src: '/icon-jadwal.png', sizes: '96x96' }]
      },
      {
        name: 'Galeri',
        short_name: 'Galeri',
        description: 'Dokumentasi kegiatan KMK',
        url: '/event',
        icons: [{ src: '/icon-galeri.png', sizes: '96x96' }]
      }
    ],
    related_applications: [
      {
        platform: 'web',
        url: 'https://kmk-st-thomas-aquinas-itera.vercel.app',
        id: 'kmk-itera-web'
      }
    ],
    prefer_related_applications: false
  };
}