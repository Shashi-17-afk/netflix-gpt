import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAH8KZAO6ZnXx21Gxx4Bwe3lAL8pkkj5Tk",
  authDomain: "netflixgpt-cb5fe.firebaseapp.com",
  projectId: "netflixgpt-cb5fe",
  storageBucket: "netflixgpt-cb5fe.firebasestorage.app",
  messagingSenderId: "372223254612",
  appId: "1:372223254612:web:a265be4bbe565e24418dc1",
  measurementId: "G-L0HTK79JW1"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();