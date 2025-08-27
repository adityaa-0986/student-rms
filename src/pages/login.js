// src/pages/login.js
import { auth, db } from "../firebase/config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore";

const form = document.getElementById("login-form");
const toggleLink = document.getElementById("toggle-mode");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");

let isSignup = false;

toggleLink.addEventListener("click", (e) => {
  e.preventDefault();
  isSignup = !isSignup;
  formTitle.textContent = isSignup ? "Create an account" : "Welcome back";
  submitBtn.textContent = isSignup ? "Sign up" : "Sign in";
  toggleLink.textContent = isSignup
    ? "Already have an account? Sign in"
    : "Create an account";
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = form.email.value;
  const password = form.password.value;

  try {
    if (isSignup) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: "student",
        createdAt: serverTimestamp(),
      });

      alert("Signup successful! Please login.");
      isSignup = false;
      formTitle.textContent = "Welcome back";
      submitBtn.textContent = "Sign in";
      toggleLink.textContent = "Create an account";
      form.reset();
    } else {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const user = cred.user;

      const snap = await getDoc(doc(db, "users", user.uid));
      const role = snap.exists() ? (snap.data().role || "student") : "student";

      if (role === "admin") {
        window.location.href = "/src/pages/admin-dashboard.html";
      } else {
        window.location.href = "/src/pages/student-dashboard.html";
      }
    }
  } catch (err) {
    alert(err.message);
    console.error(err);
  }
});