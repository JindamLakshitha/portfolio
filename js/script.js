// =========================
// MOBILE NAVIGATION TOGGLE
// =========================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

// =========================
// STICKY NAVBAR SHADOW ON SCROLL
// =========================
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
        navbar.style.padding = "12px 0";
    } else {
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
        navbar.style.padding = "15px 0";
    }
});

// =========================
// SMOOTH SCROLL FOR NAV LINKS
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// =========================
// TYPING EFFECT FOR HERO TEXT
// =========================
const typingText = document.getElementById("typing-text");

const roles = [
    "Engineering Student",
    "Web Developer",
    "Frontend Designer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 70 : 120);
}

// Start typing effect
document.addEventListener("DOMContentLoaded", typeEffect);

// =========================
// ACTIVE NAV LINK ON SCROLL
// =========================
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");

        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active-link");
        }
    });
});

// =========================
// CONTACT FORM FRONTEND ALERT
// =========================
const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = contactForm.querySelector('input[type="text"]').value.trim();
    const email = contactForm.querySelector('input[type="email"]').value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields before submitting.");
        return;
    }

    // Simple success alert (frontend only)
    alert(`Thank you, ${name}! Your message has been received.`);

    // Reset form
    contactForm.reset();
});

// =========================
// SCROLL REVEAL ANIMATION
// =========================
const revealElements = document.querySelectorAll(
    ".section-title, .about-text, .info-box, .skill-card, .project-card, .contact-item, .contact-form"
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

// Initial hidden state
revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.6s ease";
});

// Trigger on scroll
window.addEventListener("scroll", revealOnScroll);

// Trigger on page load
window.addEventListener("load", revealOnScroll);