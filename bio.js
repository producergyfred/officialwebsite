
document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // ELEMENTS
    // =====================================================

    const body = document.body;

    const menuToggle = document.getElementById("menuToggle");
    const mainMenu = document.getElementById("mainMenu");

    const header = document.querySelector(".site-header");

    const progressBar = document.getElementById("progressBar");

    const year = document.getElementById("year");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // =====================================================
    // CURRENT YEAR
    // =====================================================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================================
    // MOBILE NAVIGATION
    // =====================================================

    if (menuToggle && mainMenu) {

        const closeMenu = () => {

            mainMenu.classList.remove("open");

            body.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        };


        const openMenu = () => {

            mainMenu.classList.add("open");

            body.classList.add("menu-open");

            menuToggle.setAttribute("aria-expanded", "true");

            menuToggle.setAttribute(
                "aria-label",
                "Close navigation"
            );

        };


        menuToggle.addEventListener("click", () => {

            const isOpen =
                menuToggle.getAttribute("aria-expanded") === "true";

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking a navigation link.

        mainMenu.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", closeMenu);

        });


        // Close menu when Escape is pressed.

        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                menuToggle.getAttribute("aria-expanded") === "true"
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });


        // Close menu when clicking outside it.

        document.addEventListener("click", (event) => {

            const clickedInsideMenu =
                mainMenu.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (
                !clickedInsideMenu &&
                !clickedToggle &&
                menuToggle.getAttribute("aria-expanded") === "true"
            ) {
                closeMenu();
            }

        });


        // Close menu when switching to desktop width.

        const desktopQuery = window.matchMedia("(min-width: 769px)");

        desktopQuery.addEventListener("change", (event) => {

            if (event.matches) {
                closeMenu();
            }

        });

    }


    // =====================================================
    // READING PROGRESS AND HEADER
    // =====================================================

    const updateScrollUI = () => {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? Math.min(
                100,
                Math.max(0, (scrollTop / documentHeight) * 100)
            )
            : 0;


        // Reading progress bar.

        if (progressBar) {

            progressBar.style.width = `${progress}%`;

        }


        // Header scroll effect.

        if (header) {

            header.classList.toggle(
                "scrolled",
                scrollTop > 20
            );

        }

    };


    updateScrollUI();

    window.addEventListener(
        "scroll",
        updateScrollUI,
        { passive: true }
    );


    // =====================================================
    // REVEAL ANIMATIONS
    // =====================================================

    const revealItems =
        document.querySelectorAll(".reveal");


    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealItems.forEach((item) => {

            item.classList.add("visible");

        });

    } else {

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealItems.forEach((item) => {

            revealObserver.observe(item);

        });

    }


    // =====================================================
    // TIMELINE ANIMATIONS
    // =====================================================

    const timelineItems =
        document.querySelectorAll(".timeline-item");


    if (
        "IntersectionObserver" in window &&
        !reduceMotion
    ) {

        const timelineObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "timeline-active"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.35
            }

        );


        timelineItems.forEach((item) => {

            timelineObserver.observe(item);

        });

    } else {

        timelineItems.forEach((item) => {

            item.classList.add("timeline-active");

        });

    }


    // =====================================================
    // SMOOTH SCROLLING
    // =====================================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");


            if (!targetId || targetId === "#") {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: reduceMotion ? "auto" : "smooth",

                    block: "start"

                });

                // Update browser URL.

                history.replaceState(null, "", targetId);

            }

        });

    });


});
