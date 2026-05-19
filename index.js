document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelector("nav ul");
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll("nav ul li a");

    // Smooth scroll active state
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach((a) => {
            a.classList.remove("active");
            if (a.getAttribute("href").includes(current)) {
                a.classList.add("active");
            }
        });
    });

    // Handle smooth internal links
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            const href = item.getAttribute("href");
            if (href.startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                }
                // Close mobile menu if open
                navLinks.classList.remove("show");
            }
        });
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById("mobile-menu-btn");
    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }
});