// Firebase modüllerini CDN üzerinden import ediyoruz
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-auth.js";

// Firebase yapılandırman (senin verdiğin doğru config)
const firebaseConfig = {
  apiKey: "AIzaSyDxsYzECyNwFMUdswfOaWr6fgoLUU3XcHw",
  authDomain: "bms-web1.firebaseapp.com",
  projectId: "bms-web1",
  storageBucket: "bms-web1.firebasestorage.app",
  messagingSenderId: "171231550950",
  appId: "1:171231550950:web:d1e641b76a94ab4c158a27",
  measurementId: "G-VY6X8ZSJ2E"
};

// Firebase'i başlat
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login formu submit olduğunda
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault(); // Sayfanın yeniden yüklenmesini engelle

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      // Başarılı giriş → dashboard.html sayfasına yönlendir
      window.location.href = "dashboard.html";
    })
    .catch((error) => {
      alert("Login failed: " + error.message);
      console.error("Firebase Auth Error:", error);
    });
});
