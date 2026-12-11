
// =============================================
// MEDICARE PLUS
// COMPLETE WEBSITE JAVASCRIPT
// =============================================

document.addEventListener("DOMContentLoaded", () => {

    // =============================================
    // 1. PRELOADER
    // =============================================

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        if (preloader) {
            preloader.style.opacity = "0";

            setTimeout(() => {
                preloader.style.display = "none";
            }, 500);
        }
    });

    // Fallback in case the load event already happened
    if (document.readyState === "complete" && preloader) {
        preloader.style.display = "none";
    }


    // =============================================
    // 2. MOBILE NAVIGATION
    // =============================================

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    const navLinks = document.querySelectorAll(".nav-links a");

    function closeMenu() {
        if (!navbar || !menuToggle) return;

        navbar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

        document.body.classList.remove("menu-open");
    }

    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navbar.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

            document.body.classList.toggle("menu-open", isOpen);

        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (event) => {

            const clickedInside =
                navbar.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInside) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

    }


    // =============================================
    // 3. MOBILE DROPDOWN
    // =============================================

    const dropdowns = document.querySelectorAll(".dropdown");

    dropdowns.forEach(dropdown => {

        const dropdownLink = dropdown.querySelector(":scope > a");

        if (!dropdownLink) return;

        dropdownLink.addEventListener("click", (event) => {

            if (window.innerWidth <= 768) {

                event.preventDefault();

                const isOpen = dropdown.classList.toggle("dropdown-open");

                dropdownLink.setAttribute("aria-expanded", isOpen);

                const menu = dropdown.querySelector(".dropdown-menu");

                if (menu) {
                    menu.style.display = isOpen ? "block" : "none";
                }

            }

        });

    });


    // =============================================
    // 4. STICKY HEADER
    // =============================================

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // =============================================
    // 5. ACTIVE NAVIGATION LINKS
    // =============================================

    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const target = link.getAttribute("href");

            if (target === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);


    // =============================================
    // 6. BACK TO TOP BUTTON
    // =============================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =============================================
    // 7. APPOINTMENT DATE RESTRICTION
    // =============================================

    const appointmentDate = document.getElementById("appointmentDate");

    if (appointmentDate) {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        const minimumDate = `${year}-${month}-${day}`;

        appointmentDate.min = minimumDate;

    }


    // =============================================
    // 8. APPOINTMENT FORM VALIDATION
    // =============================================

    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!appointmentForm.checkValidity()) {
                appointmentForm.reportValidity();
                return;
            }

            const formData = new FormData(appointmentForm);

            const patientName = formData.get("name");
            const patientEmail = formData.get("email");

            const selectedDate = formData.get("date");

            if (selectedDate < appointmentDate.min) {
                alert("Please select a valid appointment date.");
                return;
            }

            alert(
                `Thank you, ${patientName}!\n\n` +
                `Your appointment request has been validated.\n` +
                `Email: ${patientEmail}\n\n` +
                `Please note: This is a frontend demonstration. ` +
                `Your request has not been sent to the hospital.`
            );

            appointmentForm.reset();

        });

    }


    // =============================================
    // 9. CONTACT FORM
    // =============================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const name = document.getElementById("contactName").value.trim();

            alert(
                `Thank you, ${name}!\n\n` +
                `Your message has passed frontend validation.\n\n` +
                `Note: No email has been sent. A backend email service ` +
                `must be connected to deliver your message.`
            );

            contactForm.reset();

        });

    }


    // =============================================
    // 10. NEWSLETTER FORM
    // =============================================

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }

            const email = document.getElementById("newsletterEmail").value;

            alert(
                `Thank you for subscribing!\n\n` +
                `Email: ${email}\n\n` +
                `This is a frontend demonstration. ` +
                `Your subscription has not been saved.`
            );

            newsletterForm.reset();

        });

    }


    // =============================================
    // 11. SCROLL REVEAL ANIMATIONS
    // =============================================

    const revealElements = document.querySelectorAll(
        ".quick-card, " +
        ".department-card, " +
        ".doctor-card, " +
        ".service-card, " +
        ".why-card, " +
        ".testimonial-card, " +
        ".package-card, " +
        ".blog-card, " +
        ".gallery-item"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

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

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }


    // =============================================
    // 12. IMAGE LOADING FALLBACK
    // =============================================

    const images = document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            image.alt = "Image unavailable";

        });

    });


    // =============================================
    // 13. FAQ ACCORDION
    // =============================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        item.addEventListener("toggle", () => {

            if (item.open) {

                faqItems.forEach(otherItem => {

                    if (otherItem !== item) {
                        otherItem.open = false;
                    }

                });

            }

        });

    });


    // =============================================
    // 14. SMOOTH INTERNAL NAVIGATION
    // =============================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);

            }

        });

    });


    // =============================================
    // 15. FORM INPUT INTERACTIONS
    // =============================================

    const formInputs = document.querySelectorAll(
        ".form-group input, " +
        ".form-group textarea, " +
        ".form-group select"
    );

    formInputs.forEach(input => {

        input.addEventListener("focus", () => {
            input.parentElement.classList.add("focused");
        });

        input.addEventListener("blur", () => {
            input.parentElement.classList.remove("focused");
        });

    });


    // =============================================
    // 16. FOOTER COPYRIGHT YEAR
    // =============================================

    const copyright = document.querySelector(".footer-bottom p");

    if (copyright) {

        copyright.innerHTML =
            `&copy; ${new Date().getFullYear()} MediCare Plus. All Rights Reserved.`;

    }


    // =============================================
    // 17. PAGE INITIALIZATION
    // =============================================

    updateHeader();
    updateActiveNavigation();

    console.log("MediCare Plus website initialized successfully.");

});