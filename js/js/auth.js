import { auth } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ====== SIGNUP ======
const signupForm = document.getElementById("signupForm");
const signupResult = document.getElementById("signupResult");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = signupForm.email.value;
    const password = signupForm.password.value;
    const name = signupForm.name.value;
    const phone = signupForm.phone.value;
    const address = signupForm.address.value;
    const skill = signupForm.skill.value;
    const experience = signupForm.experience.value;
    const details = signupForm.details.value;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const workerData = { name, email, phone, address, skill, experience, details };
      localStorage.setItem("currentWorker", JSON.stringify(workerData));
      signupResult.style.color = "#27ae60";
      signupResult.innerText = "Signup successful! Redirecting...";
      signupForm.reset();
      setTimeout(() => window.location.href = "worker-dashboard.html", 1200);
    } catch (error) {
      signupResult.style.color = "#e74c3c";
      signupResult.innerText = error.message;
    }
  });
}

// ====== LOGIN ======
const loginForm = document.getElementById("loginForm");
const loginResult = document.getElementById("loginResult");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const workerData = { email };
      localStorage.setItem("currentWorker", JSON.stringify(workerData));
      loginResult.style.color = "#27ae60";
      loginResult.innerText = "Login successful! Redirecting...";
      setTimeout(() => window.location.href = "worker-dashboard.html", 1000);
    } catch (error) {
      loginResult.style.color = "#e74c3c";
      loginResult.innerText = error.message;
    }
  });
}

// ====== DASHBOARD LOGIC ======
const logoutBtn = document.getElementById("logoutBtn");
const workerName = document.getElementById("workerName");
const workerEmail = document.getElementById("workerEmail");
const workerPhone = document.getElementById("workerPhone");
const workerAddress = document.getElementById("workerAddress");
const workerSkill = document.getElementById("workerSkill");
const workerExperience = document.getElementById("workerExperience");
const workerDetails = document.getElementById("workerDetails");

if (workerName) {
  const currentWorker = JSON.parse(localStorage.getItem("currentWorker"));
  if (!currentWorker) window.location.href = "worker-login.html";

  workerName.innerText = currentWorker.name || "";
  workerEmail.innerText = currentWorker.email || "";
  workerPhone.innerText = currentWorker.phone || "";
  workerAddress.innerText = currentWorker.address || "";
  workerSkill.innerText = currentWorker.skill || "";
  workerExperience.innerText = currentWorker.experience || "";
  workerDetails.innerText = currentWorker.details || "";
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    localStorage.removeItem("currentWorker");
    window.location.href = "worker-login.html";
  });
}
