import { initializeApp } from "https://www.gstatic.com/firebasejs/10.3.1/firebase-app.js";
import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/10.3.1/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyALqbpI-FEzKriru-bL7mtC4bxqfSyIrO8",
  authDomain: "jamat-cdi.firebaseapp.com",
  databaseURL: "https://jamat-cdi-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "jamat-cdi",
  storageBucket: "jamat-cdi.firebasestorage.app",
  messagingSenderId: "278349469758",
  appId: "1:278349469758:web:68fe7303987cfad85b996f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Elements
const button = document.getElementById("jamatBtn");
const count = document.getElementById("count");

// Database reference
const counterRef = ref(db, "counter/value");

// Listen for realtime updates
onValue(counterRef, (snapshot) => {
  const val = snapshot.val() || 0;
  count.textContent = val;
});

// Function to safely increment using transaction
function increaseCount() {
  runTransaction(counterRef, (currentValue) => {
    return (currentValue || 0) + 1;
  });
}

// Button click
button.addEventListener("click", increaseCount);

// Space key hold
let spaceInterval = null;
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    if (!spaceInterval) {
      spaceInterval = setInterval(increaseCount, 100);
    }
  }
});
document.addEventListener("keyup", (e) => {
  if (e.code === "Space") {
    clearInterval(spaceInterval);
    spaceInterval = null;
  }
});
