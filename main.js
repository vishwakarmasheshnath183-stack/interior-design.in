/* ---------------------------------------
   Vishwakarma Onterior - main.js
----------------------------------------*/

// ======= Mobile Menu =======
const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}



// ======= Sticky Navbar =======
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 50);
});



// ======= Smooth Scroll =======
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
        navMenu.classList.remove("active"); 
    });
});



// ======= Scroll Animation =======
const animateElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    animateElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();



// ======= WhatsApp Chat Button =======
function openWhatsApp() {
    window.open("https://wa.me/91XXXXXXXXXX", "_blank");
}



// ======= Call Button =======
function callNow() {
    window.location.href = "tel:+91XXXXXXXXXX";
}



// ======= Email Button =======
function emailNow() {
    window.location.href = "mailto:YOUR_EMAIL@gmail.com";
}



// ======= Consultation Form Modal =======
const consultBtn = document.querySelector(".consult-btn");
const consultModal = document.querySelector(".consult-modal");
const consultClose = document.querySelector(".consult-close");

if (consultBtn) {
    consultBtn.addEventListener("click", () => {
        consultModal.classList.add("show");
    });
}

if (consultClose) {
    consultClose.addEventListener("click", () => {
        consultModal.classList.remove("show");
    });
}



// ======= Portfolio Filter =======
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category;

        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        portfolioItems.forEach(item => {
            if (category === "all" || item.classList.contains(category)) {
                item.style.display = "block";
                item.classList.add("fade-in");
            } else {
                item.style.display = "none";
            }
        });
    });
});



// ======= Basic Form Validation =======
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill out all fields.");
            e.preventDefault();
        }
    });
}
// REQUIREMENT FORM SUBMISSION
const reqForm = document.getElementById("reqForm");
const submitBtn = document.getElementById("submitBtn");

reqForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    submitBtn.innerText = "Sending...";
    submitBtn.classList.add("loading");

    const formData = new FormData(reqForm);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            reqForm.reset();
            submitBtn.innerText = "Submit Requirements";
            submitBtn.classList.remove("loading");

            // Show success popup
            document.getElementById("successPopup").style.display = "flex";

            // WhatsApp Auto Message
            let name = formData.get("name");
            let phone = formData.get("phone");
            let msg = formData.get("message");

            let whatsappURL =
                `https://wa.me/9819070276?text=New%20Project%20Requirement%0AName:%20${name}%0APhone:%20${phone}%0AMessage:%20${msg}`;

            window.open(whatsappURL, "_blank");
        } else {
            showErrorPopup();
        }

    } catch (err) {
        showErrorPopup();
    }
});

// POPUP FUNCTIONS
function closePopup() {
    document.getElementById("successPopup").style.display = "none";
}

function showErrorPopup() {
    submitBtn.innerText = "Submit Requirements";
    submitBtn.classList.remove("loading");
    document.getElementById("errorPopup").style.display = "flex";
}

function closeError() {
    document.getElementById("errorPopup").style.display = "none";
}

