/* ==========================================================================
   PORTFOLIO JAVASCRIPT

   1. Smooth scrolling
   2. Active navigation link
   3. Scroll reveal
   4. Gallery lightbox
   5. Automatic footer year

   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ==========================================================================
     1. SMOOTH SCROLL
     ========================================================================== */

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const header = document.querySelector(".site-header");

  const navigationLinks = document.querySelectorAll(".nav-links a");

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        12;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });

      if (history.replaceState) {
        history.replaceState(null, "", targetId);
      }

      // Immediately show the underline on the clicked navigation link.
      if (link.matches(".nav-links a")) {
        updateActiveLink(targetId.substring(1));
      }

    });

  });


  /* ==========================================================================
     2. ACTIVE NAVIGATION LINK
     ========================================================================== */

  const sections = document.querySelectorAll("main section[id]");

  function updateActiveLink(sectionId) {

    navigationLinks.forEach(function (link) {

      const isActive =
        link.getAttribute("href") === "#" + sectionId;

      link.classList.toggle("active-link", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

    });

  }


  // Detect the section currently visible on the screen.
  if ("IntersectionObserver" in window && sections.length > 0) {

    const sectionObserver = new IntersectionObserver(

      function (entries) {

        const visibleSections = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });

        if (visibleSections.length > 0) {
          updateActiveLink(visibleSections[0].target.id);
        }

      },

      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0, 0.1, 0.25, 0.5]
      }

    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });

  }


  // Set the correct active link when the page first loads.
  function setInitialActiveLink() {

    const headerHeight = header ? header.offsetHeight : 0;

    const currentPosition = window.scrollY + headerHeight + 40;

    let currentSection = sections[0];

    sections.forEach(function (section) {

      if (section.offsetTop <= currentPosition) {
        currentSection = section;
      }

    });

    if (currentSection) {
      updateActiveLink(currentSection.id);
    }

  }

  setInitialActiveLink();


  /* ==========================================================================
     3. SCROLL REVEAL
     ========================================================================== */

  const revealItems = document.querySelectorAll(
    ".card, .tech-item-card, .gallery-card"
  );

  if (
    !prefersReducedMotion &&
    "IntersectionObserver" in window &&
    revealItems.length > 0
  ) {

    revealItems.forEach(function (item) {
      item.classList.add("reveal-ready");
    });

    const revealObserver = new IntersectionObserver(

      function (entries, observer) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("reveal-visible");

            observer.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12
      }

    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

  }


  /* ==========================================================================
     4. GALLERY LIGHTBOX
     ========================================================================== */

  const lightbox = document.getElementById("imageLightbox");

  const lightboxImage = document.getElementById("lightboxImage");

  const lightboxCaption = document.getElementById("lightboxCaption");

  const lightboxClose = document.getElementById("lightboxClose");

  const galleryButtons = document.querySelectorAll(
    ".gallery-image-button"
  );


  function closeLightbox() {

    if (!lightbox) return;

    if (
      lightbox.open &&
      typeof lightbox.close === "function"
    ) {

      lightbox.close();

    } else {

      lightbox.removeAttribute("open");

    }

  }


  if (lightbox && lightboxImage) {

    galleryButtons.forEach(function (button) {

      button.addEventListener("click", function () {

        const image = button.querySelector("img");

        const caption =
          button.parentElement.querySelector(".gallery-info h4");

        if (!image) return;

        lightboxImage.src = image.currentSrc || image.src;

        lightboxImage.alt = image.alt;

        if (lightboxCaption) {

          lightboxCaption.textContent = caption
            ? caption.textContent
            : image.alt;

        }

        if (typeof lightbox.showModal === "function") {

          lightbox.showModal();

        } else {

          lightbox.setAttribute("open", "");

        }

      });

    });


    // Close button
    if (lightboxClose) {

      lightboxClose.addEventListener("click", function () {

        closeLightbox();

      });

    }


    // Close when clicking outside the image.
    lightbox.addEventListener("click", function (event) {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });


    // Clear the image after closing.
    lightbox.addEventListener("close", function () {

      lightboxImage.removeAttribute("src");

    });

  }


  /* ==========================================================================
     5. AUTOMATIC FOOTER YEAR
     ========================================================================== */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

  }

});

