
/* =========================================================
   PRODUCER GYFRED EPORTFOLIO
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   1. GLOBAL SETTINGS
========================================================= */

const WHATSAPP_NUMBER = "254714164624";


/* =========================================================
   2. MOBILE NAVIGATION
========================================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    const icon = menuToggle.querySelector("i");

    if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

}

function openMobileMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation menu");

    const icon = menuToggle.querySelector("i");

    if (icon) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }

}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.contains("active");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

    // Close menu with Escape key

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    // Close menu when clicking outside navigation

    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("active") &&
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });

}


/* =========================================================
   3. HERO BACKGROUND SLIDER
========================================================= */

const heroImages =
    document.querySelectorAll(".hero-background img");

const heroSlideButtons =
    document.querySelectorAll(".hero-slide-controls button");

if (heroImages.length && heroSlideButtons.length) {

    let activeHeroSlide = 0;
    let heroSlideTimer = null;

    const slideCount = Math.min(
        heroImages.length,
        heroSlideButtons.length
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    function showHeroSlide(index) {

        if (index < 0 || index >= slideCount) return;

        activeHeroSlide = index;

        heroImages.forEach((image, imageIndex) => {

            image.classList.toggle(
                "is-active",
                imageIndex === activeHeroSlide
            );

        });

        heroSlideButtons.forEach((button, buttonIndex) => {

            const isActive =
                buttonIndex === activeHeroSlide;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }

    function stopHeroSlideTimer() {

        if (heroSlideTimer !== null) {

            clearInterval(heroSlideTimer);

            heroSlideTimer = null;

        }

    }

    function startHeroSlideTimer() {

        stopHeroSlideTimer();

        if (reducedMotion.matches) return;

        heroSlideTimer = setInterval(() => {

            showHeroSlide(
                (activeHeroSlide + 1) % slideCount
            );

        }, 5000);

    }

    heroSlideButtons.forEach((button, index) => {

        button.addEventListener("click", () => {

            showHeroSlide(index);

            startHeroSlideTimer();

        });

    });

    // Stop automatic transitions when reduced motion is requested

    reducedMotion.addEventListener("change", () => {

        if (reducedMotion.matches) {
            stopHeroSlideTimer();
        } else {
            startHeroSlideTimer();
        }

    });

    showHeroSlide(0);

    startHeroSlideTimer();

}


/* =========================================================
   4. BOOKING DATA
========================================================= */

const bookingData = {

    // ICT TRAINING

    ict: {

        basic: {
            name: "Basic Computer Skills",
            price: "$40",
            requirements:
                "Smartphone or laptop recommended."
        },

        design: {
            name: "Graphic Design Training",
            price: "$25",
            requirements:
                "Basic computer knowledge."
        },

        web: {
            name: "Web Development Training",
            price: "$79",
            requirements:
                "Laptop recommended."
        },

        coaching: {
            name: "Private Coaching",
            price: "$7.50 / hour",
            requirements:
                "Notebook and device recommended."
        }

    },


    // WEB DEVELOPMENT

    web: {

        portfolio: {
            name: "Portfolio Website",
            price: "From $155.99",
            requirements:
                "Bio, photos, content and contact details."
        },

        business: {
            name: "Business Website",
            price: "From $350",
            requirements:
                "Company information, logo, services and contact details."
        },

        school: {
            name: "Institution Website",
            price: "From $620.50",
            requirements:
                "Institution information, departments and contact details."
        },

        ecommerce: {
            name: "E-commerce Website",
            price: "From $760.99",
            requirements:
                "Products, prices, images, payment and delivery information."
        },

        maintenance: {
            name: "Website Maintenance",
            price: "From $40 / month",
            requirements:
                "Existing website access and maintenance requirements."
        }

    },


    // GRAPHIC DESIGN

    design: {

        logo: {
            name: "Logo Design",
            price: "From $35.50",
            requirements:
                "Brand name, preferred colors and design ideas."
        },

        poster: {
            name: "Poster / Flyer Design",
            price: "From $10",
            requirements:
                "Text, images and event/business information."
        },

        card: {
            name: "Business Card Design",
            price: "From $12",
            requirements:
                "Business name, contact details and preferred design."
        },

        social: {
            name: "Social Media Design",
            price: "From $5",
            requirements:
                "Text, images and social media dimensions."
        },

        banner: {
            name: "Banner Design",
            price: "From $35.50",
            requirements:
                "Text, images, dimensions and branding."
        }

    }

};


/* =========================================================
   5. WHATSAPP MESSAGE GENERATOR
========================================================= */

function createWhatsAppLink(serviceTitle, service) {

    const message = `Hello Producer Gyfred,

I would like to make a booking.

SERVICE:
${serviceTitle}

PACKAGE / SERVICE:
${service.name}

COST:
${service.price}

REQUIREMENTS:
${service.requirements}

Please let me know the next steps.

Thank you.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

}


/* =========================================================
   6. BOOKING DISPLAY FUNCTION
========================================================= */

function updateBooking(type, value, boxId, buttonId) {

    const box = document.getElementById(boxId);
    const bookButton = document.getElementById(buttonId);

    if (!box) return;

    // Reset when no package is selected

    if (!value) {

        box.innerHTML = `
            <p>
                Select an option to view
                <strong>price</strong> and
                <strong>requirements</strong>.
            </p>
        `;

        if (bookButton) {

            bookButton.href = "#";
            bookButton.setAttribute("aria-disabled", "true");

        }

        return;

    }

    // Retrieve selected service

    const service = bookingData[type]?.[value];

    if (!service) {

        box.textContent = "Service information unavailable.";

        if (bookButton) {

            bookButton.href = "#";
            bookButton.setAttribute("aria-disabled", "true");

        }

        return;

    }

    // Display booking information

    box.innerHTML = `

        <div class="booking-details">

            <p>
                <strong>Service:</strong>
                ${service.name}
            </p>

            <p>
                <strong>Cost:</strong>

                <span class="booking-price">
                    ${service.price}
                </span>
            </p>

            <p>
                <strong>Requirements:</strong>
                ${service.requirements}
            </p>

        </div>

    `;

    // Generate WhatsApp booking link immediately

    if (bookButton) {

        const serviceTitle =
            bookButton.closest(".booking-card")
                ?.querySelector("h3")
                ?.textContent.trim() || "Service";

        bookButton.href = createWhatsAppLink(
            serviceTitle,
            service
        );

        bookButton.setAttribute("aria-disabled", "false");

    }

}


/* =========================================================
   7. BOOKING SELECTORS
========================================================= */

// ICT Training

const ictPackage =
    document.getElementById("ict-package");

if (ictPackage) {

    ictPackage.addEventListener("change", function () {

        updateBooking(
            "ict",
            this.value,
            "ict-info",
            "ict-book"
        );

    });

}


// Web Development

const webPackage =
    document.getElementById("web-package");

if (webPackage) {

    webPackage.addEventListener("change", function () {

        updateBooking(
            "web",
            this.value,
            "web-info",
            "web-book"
        );

    });

}


// Graphic Design

const designPackage =
    document.getElementById("design-package");

if (designPackage) {

    designPackage.addEventListener("change", function () {

        updateBooking(
            "design",
            this.value,
            "design-info",
            "design-book"
        );

    });

}


/* =========================================================
   8. WHATSAPP BOOKING BUTTONS
========================================================= */

document.querySelectorAll(".whatsapp-book").forEach(button => {

    // Prevent booking before selecting a package

    button.setAttribute("aria-disabled", "true");

    button.addEventListener("click", function (event) {

        if (
            this.getAttribute("aria-disabled") === "true" ||
            this.getAttribute("href") === "#"
        ) {

            event.preventDefault();

            alert(
                "Please select a service or package before booking."
            );

        }

    });

});


/* =========================================================
   9. BOOKING CARD VISUAL FEEDBACK
========================================================= */

document.querySelectorAll(
    ".booking-card select"
).forEach(select => {

    select.addEventListener("change", function () {

        const card = this.closest(".booking-card");

        if (!card) return;

        card.classList.toggle(
            "selected",
            Boolean(this.value)
        );

    });

});


/* =========================================================
   10. CURRENT COPYRIGHT YEAR
========================================================= */

const yearElement =
    document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* =========================================================
   11. CONTACT FORM
========================================================= */

const contactForm =
    document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function () {

        // Browser validates required fields before submit event

        const submitButton =
            contactForm.querySelector('button[type="submit"]');

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.innerHTML = `
                Sending...
                <i class="fas fa-spinner fa-spin"
                   aria-hidden="true"></i>
            `;

        }

    });

}


/* =========================================================
   12. ACCESSIBLE SMOOTH SCROLLING
========================================================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId =
            this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.getElementById(
            targetId.substring(1)
        );

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({

            behavior: prefersReducedMotion.matches
                ? "auto"
                : "smooth",

            block: "start"

        });

    });

});


/* =========================================================
   DARK / LIGHT MODE FUNCTIONALITY
========================================================= */

const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle?.querySelector("i");

const savedTheme = localStorage.getItem("gyfred-theme");

const systemPrefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

const initialTheme =
    savedTheme || (systemPrefersDark ? "dark" : "light");


/* APPLY THEME */

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem("gyfred-theme", theme);

    if (themeIcon) {

        themeIcon.classList.toggle(
            "fa-moon",
            theme === "light"
        );

        themeIcon.classList.toggle(
            "fa-sun",
            theme === "dark"
        );

    }

    if (themeToggle) {

        themeToggle.setAttribute(
            "aria-pressed",
            String(theme === "dark")
        );

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

    }

}


/* INITIALIZE THEME */

applyTheme(initialTheme);


/* TOGGLE THEME */

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

    });

}

/* =========================================================
   END OF PRODUCER GYFRED JAVASCRIPT
========================================================= */
