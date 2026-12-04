(function () {
    var header = document.querySelector(".site-header");
    var nav = document.getElementById("main-nav");
    var toggle = document.querySelector(".menu-toggle");
    var navLinks = nav.querySelectorAll("a");

    // ----- Header background after scrolling -----
    function onScroll() {
        header.classList.toggle("is-scrolled", window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // ----- Mobile menu -----
    function setMenu(open) {
        nav.classList.toggle("is-open", open);
        header.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
        setMenu(!nav.classList.contains("is-open"));
    });
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });

    // ----- Reveal on scroll + skill bars -----
    var revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
        revealItems.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealItems.forEach(function (el) { el.classList.add("is-visible"); });
    }

    // ----- Highlight the nav link for the section in view -----
    var sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        sections.forEach(function (s) { sectionObserver.observe(s); });
    }

    // ----- Footer year -----
    document.getElementById("year").textContent = new Date().getFullYear();
})();
