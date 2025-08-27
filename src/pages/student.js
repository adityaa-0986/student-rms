// src/pages/student.js
import { auth } from "../firebase/config.js";
import { onAuthStateChanged, signOut } from "firebase/auth";

const studentWelcome = document.getElementById("studentWelcome");
const logoutStudent = document.getElementById("logoutStudent");

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "/src/pages/login.html";
  } else {
    studentWelcome.textContent = `Welcome, ${user.email}`;
  }
});

logoutStudent.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "/src/pages/login.html";
});