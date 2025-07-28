// src/config/firebase.js

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore'; // Untuk Firestore
import { getAuth } from 'firebase/auth'; // Untuk Authentication
// import { getAnalytics } from 'firebase/analytics'; // Jangan import langsung di sini

// Konfigurasi Firebase Anda yang baru
const firebaseConfig = {
  apiKey: "AIzaSyCeYIRKPSLAEpQ5nLCrvf5Mi4xqa0MvmrE",
  authDomain: "kmkprojek.firebaseapp.com",
  projectId: "kmkprojek",
  storageBucket: "kmkprojek.firebasestorage.app",
  messagingSenderId: "102076854143",
  appId: "1:102076854143:web:2973ec8f69bf85bd23344a",
  measurementId: "G-MRP53KJB9C" // Measurement ID untuk Analytics
};

// Inisialisasi aplikasi Firebase hanya sekali.
// Ini mencegah error jika app diimpor berkali-kali di server.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Inisialisasi Firestore
const db = getFirestore(app);

// Inisialisasi Auth
const auth = getAuth(app); 

// Inisialisasi Analytics secara kondisional (hanya di browser/client-side).
// Ini mencegah error "window is not defined" di server-side rendering (SSR) atau API routes.
let analytics = null; // Inisialisasi dengan null
if (typeof window !== 'undefined' && firebaseConfig.measurementId) {
  // Dynamic import untuk getAnalytics. Ini memastikan kode analytics hanya dimuat saat di browser.
  import('firebase/analytics')
    .then(({ getAnalytics: getAnalyticsClient }) => {
      // Pastikan Measurement ID ada sebelum inisialisasi Analytics
      if (firebaseConfig.measurementId) {
        analytics = getAnalyticsClient(app);
      }
    })
    .catch(error => {
      console.warn("Firebase Analytics could not be initialized:", error);
    });
}

// Ekspor instance Firebase yang diinisialisasi
// Ini PENTING agar 'app', 'db', dan 'auth' bisa diimpor oleh komponen atau API routes lain.
export { app, db, auth, analytics };
