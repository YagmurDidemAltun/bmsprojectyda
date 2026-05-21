import { db } from './firebaseConfig.js';
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

async function addProduct() {
  try {
    const docRef = await addDoc(collection(db, "products"), {
      name: "Airpods",
      category: "Electronics",
      price: 2000,
      stock: 30
    });
    console.log("Document added with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
  }
}

// Çağırmak için
addProduct();
