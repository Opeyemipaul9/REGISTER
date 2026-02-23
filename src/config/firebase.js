import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDRyw-0ay5TQYmCOXBSQZDdvtQ52r1bsgQ",
  authDomain: "register-c5f97.firebaseapp.com",
  projectId: "register-c5f97",
  storageBucket: "register-c5f97.firebasestorage.app",
  messagingSenderId: "12607351575",
  appId: "1:12607351575:web:7432b0ea1d95fe6c982552",
  measurementId: "G-LGCN68JYE6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
