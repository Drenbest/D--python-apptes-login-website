import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, connectAuthEmulator, onAuthStateChanged, signInWithPopup, signOut,
  GoogleAuthProvider, GithubAuthProvider } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Nilai olok-olok untuk emulator. Ganti dengan config Firebase Console sebelum publish.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "test-login-489a2.firebaseapp.com",
  projectId: "test-login-489a2",
  appId: "1:100001838649:web:54153f9b45d5a50ebe7fe8"
};

const auth = getAuth(initializeApp(firebaseConfig));
if (firebaseConfig.projectId.startsWith("demo-")) connectAuthEmulator(auth, "http://127.0.0.1:9099");

const login = document.getElementById("login");
const utama = document.querySelector("main");
const mesej = document.getElementById("mesej");

onAuthStateChanged(auth, user => {
  login.hidden = !!user;
  utama.hidden = !user;
  // Lukis semula angka 2027 selepas main kelihatan
  if (user) document.fonts.load('700 100px "Chakra Petch"').finally(() => dispatchEvent(new Event("resize")));
});

login.querySelectorAll("button").forEach(b => b.onclick = async () => {
  const google = b.dataset.p === "google";
  const provider = google ? new GoogleAuthProvider() : new GithubAuthProvider();
  if (google) provider.setCustomParameters({ prompt: "select_account" });
  mesej.textContent = "";
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    mesej.textContent = e.code === "auth/account-exists-with-different-credential"
      ? "E-mel ini sudah guna cara log masuk yang lain."
      : "Log masuk gagal: " + e.code;
  }
});

document.getElementById("keluar").onclick = () => signOut(auth);