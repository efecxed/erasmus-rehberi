import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'; // Bunu en üste ekle

// Senin Firebase sitesinden kopyaladığın %100 doğru konfigürasyon:
const firebaseConfig = {
  apiKey: "AIzaSyAU0PwvaGceXDdQpqXAoO1Fi1R_ZD-GuGE",
  authDomain: "erasmus-hub-c08fb.firebaseapp.com",
  projectId: "erasmus-hub-c08fb",
  storageBucket: "erasmus-hub-c08fb.firebasestorage.app",
  messagingSenderId: "539154916382",
  appId: "1:539154916382:web:abdb04028eec3f3dafba0f",
  measurementId: "G-M807ZT3B9E"
};

// Firebase'i başlatıyoruz
const app = initializeApp(firebaseConfig);

// login.tsx sayfasının ve diğer sayfaların bu sistemi kullanabilmesi için dışa aktarıyoruz
export const auth = getAuth(app);
export const db = getFirestore(app);
// ...
export const storage = getStorage(app); // Bunu da en alta ekle