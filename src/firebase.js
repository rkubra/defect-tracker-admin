 
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyD1dy95TF-kmv9dN3A3DDuktbRi-oKmTH4",
  authDomain: "defect-tracker-bff6f.firebaseapp.com",
  projectId: "defect-tracker-bff6f",
  storageBucket: "defect-tracker-bff6f.firebasestorage.app",
  messagingSenderId: "513726726062",
  appId: "1:513726726062:web:85547aee0e5df700af123f",
  measurementId: "G-BE4WG9GV7K"
};



const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
    