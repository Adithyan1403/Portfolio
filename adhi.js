var typed = new Typed(".text", {
    strings: ["Full Stack Developer", "Aspiring Software Engineer", "Java Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Contact form -> backend API -> SQL database
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            name: contactForm.name.value,
            email: contactForm.email.value,
            phone: contactForm.phone.value,
            subject: contactForm.subject.value,
            message: contactForm.message.value
        };

        formStatus.textContent = "Sending...";
        formStatus.style.color = "#0ef";

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });

            if (!response.ok) throw new Error("Request failed");

            formStatus.textContent = "Thanks! Your message has been sent.";
            formStatus.style.color = "#0ef";
            contactForm.reset();
        } catch (err) {
            formStatus.textContent = "Something went wrong. Please try again or email me directly.";
            formStatus.style.color = "#ff6666";
        }
    });
}

