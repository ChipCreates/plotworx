(() => {
  const footerYear = document.getElementById("footer-year");
  const mobileMenuButton = document.querySelector("[data-mobile-menu-toggle]");
  const mobileNav = document.getElementById("mobile-section-menu");
  const returnTopButton = document.querySelector("[data-return-top]");
  const mobileQuery = window.matchMedia("(max-width: 768px)");
  const toc = document.querySelector(".story-page .toc");
  let mobileTocButton = null;
  let mobileTocCloseButton = null;
  let mobileTocBackdrop = null;

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  if (toc) {
    if (!toc.id) {
      toc.id = "story-table-of-contents";
    }

    const headerInner = document.querySelector("header .header-inner");
    const mobileHomeLink = headerInner?.querySelector(".mobile-home-link");

    if (headerInner && mobileHomeLink) {
      mobileTocButton = document.createElement("button");
      mobileTocButton.type = "button";
      mobileTocButton.className = "mobile-toc-toggle";
      mobileTocButton.setAttribute("aria-controls", toc.id);
      mobileTocButton.setAttribute("aria-expanded", "false");
      mobileTocButton.setAttribute("aria-label", "Open contents");
      mobileTocButton.title = "Contents";
      mobileTocButton.innerHTML = '<span class="mobile-toc-icon" aria-hidden="true"><span class="toc-dot"></span><span class="toc-line"></span><span class="toc-dot"></span><span class="toc-line"></span><span class="toc-dot"></span><span class="toc-line"></span></span>';
      headerInner.insertBefore(mobileTocButton, mobileHomeLink);
    }

    mobileTocCloseButton = document.createElement("button");
    mobileTocCloseButton.type = "button";
    mobileTocCloseButton.className = "mobile-toc-close";
    mobileTocCloseButton.setAttribute("aria-label", "Close contents");
    mobileTocCloseButton.innerHTML = "&times;";
    toc.prepend(mobileTocCloseButton);

    mobileTocBackdrop = document.createElement("button");
    mobileTocBackdrop.type = "button";
    mobileTocBackdrop.className = "mobile-toc-backdrop";
    mobileTocBackdrop.setAttribute("aria-hidden", "true");
    mobileTocBackdrop.tabIndex = -1;
    document.body.appendChild(mobileTocBackdrop);
  }

  const setMenuOpen = (isOpen) => {
    if (!mobileMenuButton || !mobileNav) return;

    mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    mobileMenuButton.setAttribute("aria-label", isOpen ? "Close section menu" : "Open section menu");
    mobileNav.classList.toggle("is-open", isOpen);
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  };

  const setTocOpen = (isOpen) => {
    if (!toc || !mobileTocButton || !mobileTocBackdrop) return;

    const shouldOpen = isOpen && mobileQuery.matches;
    mobileTocButton.setAttribute("aria-expanded", String(shouldOpen));
    mobileTocButton.setAttribute("aria-label", shouldOpen ? "Close contents" : "Open contents");
    toc.classList.toggle("is-open", shouldOpen);
    document.body.classList.toggle("is-toc-open", shouldOpen);
    mobileTocBackdrop.classList.toggle("is-open", shouldOpen);

    if (mobileQuery.matches) {
      toc.setAttribute("aria-hidden", String(!shouldOpen));
    } else {
      toc.removeAttribute("aria-hidden");
    }
  };

  const updateReturnTop = () => {
    if (!returnTopButton) return;

    const isVisible = mobileQuery.matches && window.scrollY > 120;
    returnTopButton.classList.toggle("is-visible", isVisible);
    returnTopButton.setAttribute("aria-hidden", String(!isVisible));
    returnTopButton.tabIndex = isVisible ? 0 : -1;
  };

  if (mobileMenuButton && mobileNav) {
    mobileMenuButton.addEventListener("click", () => {
      const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      const header = mobileMenuButton.closest("header");
      if (!header || header.contains(event.target)) return;
      setMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  if (toc && mobileTocButton && mobileTocBackdrop) {
    mobileTocButton.addEventListener("click", () => {
      const isOpen = mobileTocButton.getAttribute("aria-expanded") === "true";
      setMenuOpen(false);
      setTocOpen(!isOpen);
    });

    mobileTocCloseButton?.addEventListener("click", () => setTocOpen(false));
    mobileTocBackdrop.addEventListener("click", () => setTocOpen(false));

    toc.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setTocOpen(false));
    });
  }

  if (returnTopButton) {
    returnTopButton.addEventListener("click", () => {
      setMenuOpen(false);
      setTocOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const handleViewportChange = () => {
    setMenuOpen(false);
    setTocOpen(false);
    updateReturnTop();
  };

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setTocOpen(false);
    }
  });

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", handleViewportChange);
  } else {
    mobileQuery.addListener(handleViewportChange);
  }

  window.addEventListener("scroll", updateReturnTop, { passive: true });
  setTocOpen(false);
  updateReturnTop();
})();
