import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";  
import { getFirestore, collection,addDoc,getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDQEkgj9lYfBIWkHulPuSng2Jfi-nXOYDM",
    authDomain: "step1-c8ad7.firebaseapp.com",
    projectId: "step1-c8ad7",
    storageBucket: "step1-c8ad7.firebasestorage.app",
    messagingSenderId: "592972642584",
    appId: "1:592972642584:web:bb2e94ad56e6e2a6b2c66d",
    measurementId: "G-27FPYWMJS8"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");


taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const task = taskInput.value;
  const date = dueDate.value;

  try {
    await addDoc(collection(db, "tasks"), {
      name: task,
      due: date,
      created: new Date()
    });

    taskInput.value = "";
    dueDate.value = "";
  } catch (error) {
     console.log(error.message)
  }
});