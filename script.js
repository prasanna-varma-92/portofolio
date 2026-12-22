/* =====================================
   THEME TOGGLE
===================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme or default light theme

if (savedTheme === "dark") {

    root.setAttribute("data-theme", "dark");

    themeIcon.textContent = "☀";

} else {

    root.removeAttribute("data-theme");

    themeIcon.textContent = "☾";

}


// Toggle between light and dark

themeToggle.addEventListener("click", () => {

    const isDark =
        root.getAttribute("data-theme") === "dark";


    if (isDark) {

        root.removeAttribute("data-theme");

        themeIcon.textContent = "☾";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        root.setAttribute("data-theme", "dark");

        themeIcon.textContent = "☀";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after clicking a navigation link

const navigationItems =
    document.querySelectorAll(".nav-links a");


navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close mobile menu with Escape

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.focus();

    }

});


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;


if (prefersReducedMotion) {

    // Show everything immediately when reduced motion is enabled

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    // Reveal elements when they enter the viewport

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* =====================================
   SMOOTH NAVIGATION
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: prefersReducedMotion ? "auto" : "smooth",

                block: "start"

            });

        }

    });

});