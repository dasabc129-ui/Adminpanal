// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJb5ni-sg_yvJhczl40AlvrNkCp6C6t1A",
  authDomain: "app-store-11a98.firebaseapp.com",
  databaseURL: "https://app-store-11a98-default-rtdb.firebaseio.com",
  projectId: "app-store-11a98",
  storageBucket: "app-store-11a98.firebasestorage.app",
  messagingSenderId: "775026847782",
  appId: "1:775026847782:web:66249f7a6a52f1991a36e7",
  measurementId: "G-TGXYKZQKW5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };