// Progressive enhancements. The page is complete without this file.
(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const systemDark = matchMedia("(prefers-color-scheme: dark)");

  // Light / dark toggle, remembered across visits.
  const toggle = document.querySelector(".theme-toggle");
  const currentTheme = () => root.dataset.theme || (systemDark.matches ? "dark" : "light");
  const syncToggle = () => {
    const dark = currentTheme() === "dark";
    toggle.textContent = dark ? "☀" : "☾";
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  if (toggle) {
    syncToggle();
    toggle.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* not persisted; still applies for this visit */
      }
      syncToggle();
    });
    systemDark.addEventListener("change", syncToggle);
  }

  const hasIO = "IntersectionObserver" in window;

  // Highlight the nav link for the section in the middle of the viewport.
  const navLinks = new Map(
    [...document.querySelectorAll('nav a[href^="#"]')].map((a) => [a.getAttribute("href").slice(1), a])
  );
  if (hasIO) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          navLinks.forEach((a) => a.removeAttribute("aria-current"));
          const link = navLinks.get(entry.target.id);
          if (!link) continue;
          link.setAttribute("aria-current", "location");
          // On narrow screens the nav scrolls sideways: keep the current link in view.
          const list = link.closest("ul");
          if (list.scrollWidth > list.clientWidth) {
            list.scrollTo({ left: link.offsetLeft - list.offsetLeft - 16, behavior: reduceMotion ? "auto" : "smooth" });
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  // Fade sections in as they enter the viewport.
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !hasIO) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const shower = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          obs.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach((el) => shower.observe(el));
  }

  // Type out the hero pitch. Screen readers get the full text from a hidden copy.
  const typed = document.querySelector("[data-typed]");
  if (typed && !reduceMotion) {
    const full = typed.textContent;
    typed.style.minHeight = typed.offsetHeight + "px";
    typed.textContent = "";
    let i = 0;
    const tick = () => {
      typed.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(tick, 24 + Math.random() * 36);
    };
    setTimeout(tick, 350);
  }
})();
