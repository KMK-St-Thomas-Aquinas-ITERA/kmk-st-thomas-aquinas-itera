// /config/firebaseAdmin.js - Untuk server-side
import admin from 'firebase-admin';

// Inisialisasi Firebase Admin hanya jika belum ada app yang terinisialisasi
function getFirebaseAdmin() {
  if (!admin.apps.length) {
    const base64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;
    
    if (!base64) {
      throw new Error("FIREBASE_SERVICE_ACCOUNT_BASE64 is not set");
    }
    
    const jsonString = Buffer.from(base64, "base64").toString("utf-8");
    const serviceAccount = JSON.parse(jsonString);
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
  
  return admin;
}

// Ekspor dbAdmin
const dbAdmin = getFirebaseAdmin().firestore();

export { dbAdmin, getFirebaseAdmin };