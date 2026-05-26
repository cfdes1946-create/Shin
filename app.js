import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getDatabase, ref, onValue, set } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";

// Configuration from your APK file
const firebaseConfig = {
  apiKey: "AIzaSyATn6LDSqEYPCyY-yMKDhzVBO263WmYOqY",
  authDomain: "tryagainnew-58f1a.firebaseapp.com",
  databaseURL: "https://tryagainnew-58f1a-default-rtdb.firebaseio.com",
  projectId: "tryagainnew-58f1a",
  storageBucket: "tryagainnew-58f1a.firebasestorage.app",
  messagingSenderId: "121397945405",
  appId: "1:121397945405:android:6486019c547c0503ff7654"
};

// Initialize application
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Example: Check connection status
const statusRef = ref(database, '.info/connected');
onValue(statusRef, (snapshot) => {
  if (snapshot.val() === true) {
    document.getElementById('db-status').innerText = "Connected to Firebase";
  } else {
    document.getElementById('db-status').innerText = "Disconnected";
  }
});

// Example: Handle a button click to write data
document.getElementById('action-btn').addEventListener('click', () => {
  // Replace 'admin_controls' with the actual path your APK uses to read/write settings
  set(ref(database, 'admin_controls/last_trigger'), {
    timestamp: Date.now(),
    status: "active"
  });
});
