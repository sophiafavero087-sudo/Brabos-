import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore, collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCKnR89jHZWlZ2CPIti_-ZrHU6b1tC6-Fg",
  authDomain: "distribuidora-5b6df.firebaseapp.com",
  projectId: "distribuidora-5b6df",
  storageBucket: "distribuidora-5b6df.firebasestorage.app",
  messagingSenderId: "695867138654",
  appId: "1:695867138654:web:99fb10a5fa414cf9418acf"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

window.brabosFirebase = {
  auth,
  db,
  login: (email, senha) => signInWithEmailAndPassword(auth, email, senha),
  logout: () => signOut(auth),
  observarLogin: (callback) => onAuthStateChanged(auth, callback),
  listarProdutos: async () => {
    const snap = await getDocs(collection(db, "produtos"));
    return snap.docs.map(d => ({id:d.id,...d.data()}));
  },
  adicionarProduto: dados => addDoc(collection(db, "produtos"), dados),
  atualizarProduto: (id,dados) => updateDoc(doc(db,"produtos",id),dados),
  excluirProduto: id => deleteDoc(doc(db,"produtos",id))
};
