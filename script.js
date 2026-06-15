const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});


/* ========= Contact Form ========= */

const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = document.querySelector(".submit-btn");

    submitBtn.textContent = "✓ Message Sent!";
    submitBtn.disabled = true;

    setTimeout(() => {
        contactForm.reset();

        submitBtn.textContent = "Send Message";
        submitBtn.disabled = false;
    }, 2500);
});


/* ========= Header Scroll Effect ========= */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.12)";
    } else {
        header.style.boxShadow = "none";
    }
});


/* ========= Scroll Reveal Animation ========= */

const revealElements = document.querySelectorAll(
    ".about-card, .project-card, .contact-card, .skills-container"
);

const revealOnScroll = () => {
    revealElements.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);

// Initial check
revealOnScroll();