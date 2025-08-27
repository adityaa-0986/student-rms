import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, getDocs, addDoc, doc, updateDoc, deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase config
import { firebaseConfig } from "../firebase/config.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let editStudentId = null;

// Sidebar navigation
window.showSection = function (sectionId) {
  document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';

  if (sectionId === "dashboard") {
    loadDashboardTable();
  } else if (sectionId === "manageStudents") {
    loadStudentsTable();
  }
};

// Load Dashboard Table
async function loadDashboardTable() {
  const tableBody = document.querySelector("#dashboardTable tbody");
  tableBody.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "students"));
  document.getElementById("studentCount").textContent = `${querySnapshot.size} students`;

  querySnapshot.forEach(docSnap => {
    const s = docSnap.data();
    tableBody.innerHTML += `<tr>
      <td class="py-2 px-4 border-b border-gray-600">${s.name}</td>
      <td class="py-2 px-4 border-b border-gray-600">${s.email}</td>
      <td class="py-2 px-4 border-b border-gray-600">${s.course}</td>
      <td class="py-2 px-4 border-b border-gray-600">${s.year}</td>
    </tr>`;
  });
}

// Load Manage Students Table
async function loadStudentsTable() {
  const tableBody = document.querySelector("#studentsTable tbody");
  tableBody.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "students"));
  querySnapshot.forEach(docSnap => {
    const s = docSnap.data();
    tableBody.innerHTML += `<tr>
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${s.course}</td>
      <td>${s.year}</td>
      <td>
        <button class="action-btn edit-btn" onclick="openEditModal('${docSnap.id}','${s.name}','${s.email}','${s.course}','${s.year}')">Edit</button>
        <span class="px-1">|</span>
        <button class="action-btn delete-btn" onclick="deleteStudent('${docSnap.id}')">Delete</button>
      </td>
    </tr>`;
  });
}

// Modal Controls using 'show' class
window.openAddModal = function () {
  editStudentId = null;
  document.getElementById("modalTitle").textContent = "Add Student";
  document.getElementById("studentName").value = "";
  document.getElementById("studentEmail").value = "";
  document.getElementById("studentCourse").value = "";
  document.getElementById("studentYear").value = "";
  document.getElementById("studentModal").classList.add("show");
};

window.openEditModal = function (id, name, email, course, year) {
  editStudentId = id;
  document.getElementById("modalTitle").textContent = "Edit Student";
  document.getElementById("studentName").value = name;
  document.getElementById("studentEmail").value = email;
  document.getElementById("studentCourse").value = course;
  document.getElementById("studentYear").value = year;
  document.getElementById("studentModal").classList.add("show");
};

window.closeModal = function () {
  document.getElementById("studentModal").classList.remove("show");
};

// Save Student
window.saveStudent = async function () {
  const name = document.getElementById("studentName").value;
  const email = document.getElementById("studentEmail").value;
  const course = document.getElementById("studentCourse").value;
  const year = document.getElementById("studentYear").value;

  if (!name || !email || !course || !year) { alert("All fields are required!"); return; }

  if (editStudentId) {
    const studentRef = doc(db, "students", editStudentId);
    await updateDoc(studentRef, { name, email, course, year });
    alert("Student updated!");
  } else {
    await addDoc(collection(db, "students"), { name, email, course, year });
    alert("Student added!");
  }

  closeModal();
  loadStudentsTable();
  loadDashboardTable();
};

// Delete Student
window.deleteStudent = async function (id) {
  if (confirm("Are you sure you want to delete this student?")) {
    await deleteDoc(doc(db, "students", id));
    alert("Student deleted!");
    loadStudentsTable();
    loadDashboardTable();
  }
};

// Logout functionality
document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("You have been logged out successfully!");
  window.location.href = "/index.html"; // redirect to home page
});

// Load dashboard initially
loadDashboardTable();
