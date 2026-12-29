/* =========================================================
   ELEVATE DIGITAL — VANILLA JAVASCRIPT
   Simple interactions for the Navbar
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".custom-navbar .nav-link");
  const navbarCollapse = document.getElementById("navbarContent");

  // 1. Add shadow to the sticky navbar when scrolling down
  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Highlight active link & close mobile menu after clicking a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      // Update active class
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      // Collapse mobile hamburger menu if it is currently open
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });
});
