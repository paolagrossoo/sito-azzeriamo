document.addEventListener("DOMContentLoaded", () => {
    // 1. Evidenzia automaticamente nel menu la pagina corrente
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // 2. Gestione menu hamburger responsive
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.toggle("open");
            menuToggle.classList.toggle("is-active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                menuToggle.classList.remove("is-active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", (e) => {
            if (!e.target.closest(".site-header") && navMenu.classList.contains("open")) {
                navMenu.classList.remove("open");
                menuToggle.classList.remove("is-active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 860 && navMenu.classList.contains("open")) {
                navMenu.classList.remove("open");
                menuToggle.classList.remove("is-active");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }
});