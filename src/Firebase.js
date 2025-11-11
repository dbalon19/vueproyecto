// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // 👈 Importa Firestore

const firebaseConfig = {
  apiKey: "AIzaSyCmQzdROduvRzfU_orNTs3TxhOsSNfhovE",
  authDomain: "vuetify-414aa.firebaseapp.com",
  projectId: "vuetify-414aa",
  storageBucket: "vuetify-414aa.firebasestorage.app",
  messagingSenderId: "511969004285",
  appId: "1:511969004285:web:63203227195ed641f48c94",
  measurementId: "G-LHB35GLV0N"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// 👇 Exportar Firestore para usarlo en Vue
const db = getFirestore(app);
export { db };
