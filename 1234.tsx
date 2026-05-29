import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDaryqgS2veWyBr1h8WMZ1qfUy_JjXWSCs",
  authDomain: "project-8073166417966662170.firebaseapp.com",
  projectId: "project-8073166417966662170",
  storageBucket: "project-8073166417966662170.firebasestorage.app",
  messagingSenderId: "685668407368",
  appId: "1:685668407368:web:f4f4670fed20eb2471607d",
  measurementId: "G-KGGVFSZ81R"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)