// ============================================
// MOBILE NAVBAR
// ============================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// ============================================
// CLOSE MOBILE MENU AFTER CLICKING LINK
// ============================================

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});


// ============================================
// SCROLL REVEAL
// ============================================

const revealElements = document.querySelectorAll(
    ".section-header, .about-content, .skill-card, .project-card, .timeline-item, .education-card, .contact-item"
);

const revealOnScroll = () => {

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
            element.classList.add("show");
        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

