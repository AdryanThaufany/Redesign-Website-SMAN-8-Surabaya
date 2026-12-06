document.addEventListener("DOMContentLoaded", () => {
  // Mobile Drawer Toggle
  const hamburger = document.getElementById("hamburgerBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (hamburger && drawer) {
    hamburger.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(open));
      hamburger.textContent = open ? "✕" : "☰";
    });
  }

  // Contact Form Handler
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("formStatus");
  if (form && statusBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      statusBox.style.display = "block";
      statusBox.textContent =
        "Terima kasih! Pesan Anda telah tercatat untuk layanan informasi SMA Negeri 8 Surabaya.";
      form.reset();
    });
  }

  initScrollReveal();
});

/**
 * Adds two-way scroll-triggered fade-in reveal (scroll down & scroll up)
 * and replays the animation whenever an element re-enters the viewport.
 */
function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  const revealSelectors = [
    ".stats-bar",
    ".section-header",
    ".split-grid > *",
    ".section-dark > .container",
    ".card-program",
    ".card-feature",
    ".card-berita",
    ".card-apresiasi",
    ".card-prestasi",
    ".card-misi",
    ".info-card",
    ".form-card",
    ".cta-banner > .container",
    ".footer > .container",
  ];

  const targets = Array.from(
    document.querySelectorAll(revealSelectors.join(", "))
  );
  if (targets.length === 0) {
    return;
  }

  let lastScrollY = window.scrollY;
  let scrollDirection = "down";

  const updateScrollDirection = () => {
    const currentY = window.scrollY;
    if (currentY > lastScrollY) {
      scrollDirection = "down";
    } else if (currentY < lastScrollY) {
      scrollDirection = "up";
    }
    lastScrollY = Math.max(currentY, 0);
  };

  const applyDirectionClass = (el) => {
    if (scrollDirection === "up") {
      el.classList.add("from-top");
    } else {
      el.classList.remove("from-top");
    }
  };

  const showElement = (el, delayMs = 0) => {
    applyDirectionClass(el);
    el.style.setProperty("--reveal-delay", `${delayMs}ms`);
    requestAnimationFrame(() => {
      el.classList.add("is-visible");
    });
  };

  const hideElement = (el) => {
    el.classList.remove("is-visible");
    applyDirectionClass(el);
  };

  targets.forEach((el) => {
    el.classList.add("scroll-reveal");
    const rect = el.getBoundingClientRect();
    const alreadyInView =
      rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
    if (alreadyInView) {
      el.classList.add("is-visible");
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      updateScrollDirection();
      let batchIndex = 0;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delayMs = Math.min(batchIndex * 65, 260);
          batchIndex += 1;
          showElement(entry.target, delayMs);
        } else {
          hideElement(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -24px 0px",
    }
  );

  targets.forEach((el) => observer.observe(el));

  let scrollScheduled = false;
  window.addEventListener(
    "scroll",
    () => {
      updateScrollDirection();
      if (scrollScheduled) {
        return;
      }
      scrollScheduled = true;
      requestAnimationFrame(() => {
        scrollScheduled = false;
        targets.forEach((el) => {
          applyDirectionClass(el);
        });
      });
    },
    { passive: true }
  );

  window.addEventListener("hashchange", () => {
    updateScrollDirection();
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        showElement(el, 0);
      }
    });
  });

  document.addEventListener("focusin", (e) => {
    const hiddenAncestor = e.target.closest(".scroll-reveal:not(.is-visible)");
    if (hiddenAncestor) {
      showElement(hiddenAncestor, 0);
    }
  });
}