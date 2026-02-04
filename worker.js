// ====== SIGNUP FORM ======
const signupForm = document.getElementById("signupForm");
const signupResult = document.getElementById("signupResult");

if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(signupForm);
        const workerObj = Object.fromEntries(formData.entries());

        // Save to localStorage
        let workers = JSON.parse(localStorage.getItem("workers") || "[]");
        workers.push(workerObj);
        localStorage.setItem("workers", JSON.stringify(workers));
        localStorage.setItem("currentWorker", JSON.stringify(workerObj));

        // Send via Web3Forms
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            signupResult.innerText = "Signup successful! Email sent!";
            signupForm.reset();
            setTimeout(() => {
                window.location.href = "worker-login.html";
            }, 1200);
        } else {
            signupResult.innerText = "Something went wrong. Try again!";
        }
    });
}

// ====== LOGIN FORM ======
const loginForm = document.getElementById("loginForm");
const loginResult = document.getElementById("loginResult");

if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = loginForm.username.value.trim();
        const password = loginForm.password.value.trim();

        let workers = JSON.parse(localStorage.getItem("workers") || "[]");
        let worker = workers.find(w => w.email === username && w.password === password);

        if (worker) {
            localStorage.setItem("currentWorker", JSON.stringify(worker));
            loginResult.innerText = "Login successful!";
            setTimeout(() => {
                window.location.href = "worker-dashboard.html";
            }, 1000);
        } else {
            loginResult.innerText = "Invalid email or password. Signup first!";
        }
    });
}

// ====== DASHBOARD ======
const workerName = document.getElementById("workerName");
const workerEmail = document.getElementById("workerEmail");
const workerPhone = document.getElementById("workerPhone");
const workerAddress = document.getElementById("workerAddress");
const workerSkill = document.getElementById("workerSkill");
const workerExperience = document.getElementById("workerExperience");
const workerDetails = document.getElementById("workerDetails");
const logoutBtn = document.getElementById("logoutBtn");

if (workerName) {
    const currentWorker = JSON.parse(localStorage.getItem("currentWorker"));
    if (currentWorker) {
        workerName.innerText = currentWorker.name;
        workerEmail.innerText = currentWorker.email;
        workerPhone.innerText = currentWorker.phone;
        workerAddress.innerText = currentWorker.address;
        workerSkill.innerText = currentWorker.skill;
        workerExperience.innerText = currentWorker.experience;
        workerDetails.innerText = currentWorker.details;
    } else {
        window.location.href = "worker-login.html";
    }
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("currentWorker");
        window.location.href = "worker-login.html";
    });
}
