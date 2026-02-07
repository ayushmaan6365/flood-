// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// 🔑 Firebase config (YOUR project)
const firebaseConfig = {
  apiKey: "AIzaSyCxZ2Ml4ZyhCWSBy4M-OLe88cm1cVnZydw",
  authDomain: "flood-c459c.firebaseapp.com",
  projectId: "flood-c459c",
  storageBucket: "flood-c459c.firebasestorage.app",
  messagingSenderId: "200115781588",
  appId: "1:200115781588:web:cbebf312a2080d64202041",
  measurementId: "G-MWDHFF2SGC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ------------------- AUTH FUNCTIONS -------------------

// SIGN UP
window.signup = () => {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) return alert("Please fill all fields!");

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      localStorage.setItem("username", name);
      alert("Signup Successful 🎉");
      window.location.href = "index.html";
    })
    .catch(err => alert(err.message));
};

// LOGIN
window.login = () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) return alert("Please fill email and password!");

  signInWithEmailAndPassword(auth, email, password)
    .then(() => window.location.href = "dashboard.html")
    .catch(err => alert(err.message));
};

// LOGOUT
window.logout = () => {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
};

// FORGOT PASSWORD
window.forgotPassword = () => {
  const email = document.getElementById("email").value;
  if (!email) return alert("Please enter your email first!");
  sendPasswordResetEmail(auth, email)
    .then(() => alert("Password reset email sent! Check your inbox."))
    .catch(err => alert(err.message));
};

// ------------------- LANGUAGE SUPPORT -------------------
const translations = {
  en: {
    loginTitle: "Login",
    email: "Email",
    password: "Password",
    loginBtn: "Login",
    signupLink: "New user? Sign up",
    signupTitle: "Sign Up",
    name: "Full Name",
    signupBtn: "Create Account",
    loginLink: "Already have an account?",
    dashboardTitle: "Flood Risk Dashboard",
    logoutBtn: "Logout",
    forgotPasswordLink: "Forgot Password?"
  },
  hi: {
    loginTitle: "लॉगिन",
    email: "ईमेल",
    password: "पासवर्ड",
    loginBtn: "लॉगिन करें",
    signupLink: "नया उपयोगकर्ता? साइन अप करें",
    signupTitle: "साइन अप",
    name: "पूरा नाम",
    signupBtn: "खाता बनाएँ",
    loginLink: "पहले से खाता है?",
    dashboardTitle: "बाढ़ जोखिम डैशबोर्ड",
    logoutBtn: "लॉगआउट",
    forgotPasswordLink: "पासवर्ड भूल गए?"
  }
};

function setLanguage(lang) {
  const elements = {
    loginTitle: document.getElementById("login-title"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    loginBtn: document.getElementById("login-btn"),
    signupLink: document.getElementById("signup-link"),
    signupTitle: document.getElementById("signup-title"),
    name: document.getElementById("name"),
    signupBtn: document.getElementById("signup-btn"),
    loginLink: document.getElementById("login-link"),
    dashboardTitle: document.getElementById("dashboard-title"),
    logoutBtn: document.getElementById("logout-btn"),
    forgotPasswordLink: document.getElementById("forgot-password")
  };

  for (let key in elements) {
    if (!elements[key]) continue;
    if (elements[key].tagName === "INPUT") {
      elements[key].placeholder = translations[lang][key];
    } else {
      elements[key].innerText = translations[lang][key];
    }
  }
}

// Load language on page load
window.onload = () => {
  const lang = localStorage.getItem("lang") || "en";
  const selector = document.getElementById("language-select");
  if (selector) selector.value = lang;
  setLanguage(lang);

  selector?.addEventListener("change", function () {
    const lang = this.value;
    localStorage.setItem("lang", lang);
    setLanguage(lang);
  });
};
