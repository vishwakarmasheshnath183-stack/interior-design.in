<script>
const form = document.querySelector(".form-box");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    });

    const json = await response.json();

    if (json.success) {
        result.innerHTML = "Your message has been sent successfully!";
        form.reset();
    } else {
        result.innerHTML = "Something went wrong. Please try again!";
    }
});
</script>

/* CONTACT FORM SUBMISSION */
const contactForm = document.getElementById("contactForm");
const contactBtn = document.getElementById("contactBtn");

contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    contactBtn.innerText = "Sending...";
    contactBtn.classList.add("loading");

    const formData = new FormData(contactForm);

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {
            contactForm.reset();
            contactBtn.innerText = "Send Message";
            contactBtn.classList.remove("loading");

            // SUCCESS POPUP
            document.getElementById("successPopup").style.display = "flex";

            // WhatsApp Auto Message
            let name = formData.get("name");
            let phone = formData.get("phone");
            let msg = formData.get("message");

            let whatsappURL =
                `https://wa.me/9819070276?text=New%20Contact%20Message%0AName:%20${name}%0APhone:%20${phone}%0AMessage:%20${msg}`;

            window.open(whatsappURL, "_blank");
        } else {
            showErrorPopup();
        }

    } catch (err) {
        showErrorPopup();
    }
});





