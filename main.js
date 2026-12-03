/* =========================================================
   PORTFOLIO JAVASCRIPT
   1. Active navigation
   2. Scroll reveal

   Smooth scrolling, spacing, hover effects, and transitions
   are handled by CSS.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active-link", active);

      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length) setActiveLink(visible[0].target.id);
    }, {
      rootMargin: "-22% 0px -58% 0px",
      threshold: [0, 0.1, 0.25, 0.5]
    });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Set the active navigation item when the page first loads.
  const currentSection = [...sections]
    .filter((section) => section.getBoundingClientRect().top <= 120)
    .pop() || sections[0];

  if (currentSection) setActiveLink(currentSection.id);

  // 2. SCROLL REVEAL
  const revealItems = document.querySelectorAll(
    ".card, .tech-item-card, .gallery-card"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => {
      item.classList.add("reveal-ready");
      revealObserver.observe(item);
    });
  }
});