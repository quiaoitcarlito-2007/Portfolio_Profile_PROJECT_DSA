/* =========================================================
   PORTFOLIO JAVASCRIPT
   1. Active navigation
   2. Scroll reveal
   3. Gallery lightbox
   4. Automatic footer year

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

  // 3. GALLERY LIGHTBOX
  const lightbox = document.getElementById("imageLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeButton = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    if (lightbox?.open) lightbox.close();
  };

  if (lightbox && lightboxImage) {
    document.querySelectorAll(".gallery-image-button").forEach((button) => {
      button.addEventListener("click", () => {
        const image = button.querySelector("img");
        const caption = button.parentElement.querySelector(".gallery-info h4");
        if (!image) return;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;

        if (lightboxCaption) {
          lightboxCaption.textContent = caption?.textContent || image.alt;
        }

        if (typeof lightbox.showModal === "function") lightbox.showModal();
        else lightbox.setAttribute("open", "");
      });
    });

    closeButton?.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
    });
  }

  // 4. AUTOMATIC FOOTER YEAR
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();
});