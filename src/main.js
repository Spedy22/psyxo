// ==============================
// MOBILE MENU
// ==============================

const burger = document.querySelector(".header__button--burger");
const burgerClose = document.querySelector(".header__button--burger.close");
const modal = document.querySelector(".header--modal");

if (burger && burgerClose && modal) {
  const modalLinks = modal.querySelectorAll('a[href^="#"]');

  const ANIMATION_DURATION = 450;

  let closeTimeout = null;

  burger.addEventListener("click", onBurgerClick);
  burgerClose.addEventListener("click", offBurgerClick);

  modalLinks.forEach((link) => {
    link.addEventListener("click", offBurgerClick);
  });

  function onBurgerClick() {
    clearTimeout(closeTimeout);

    modal.classList.remove("visually-hidden");

    requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });

    document.body.classList.add("menu-open");

    document.addEventListener("click", onOutsideClick);
    document.addEventListener("keydown", onKeydown);
  }

  function offBurgerClick() {
    if (!modal.classList.contains("is-open")) return;

    modal.classList.remove("is-open");
    document.body.classList.remove("menu-open");

    document.removeEventListener("click", onOutsideClick);
    document.removeEventListener("keydown", onKeydown);

    clearTimeout(closeTimeout);

    closeTimeout = setTimeout(() => {
      modal.classList.add("visually-hidden");
    }, ANIMATION_DURATION);
  }

  function onOutsideClick(event) {
    if (!modal.contains(event.target) && !burger.contains(event.target)) {
      offBurgerClick();
    }
  }

  function onKeydown(event) {
    if (event.key === "Escape") {
      offBurgerClick();
    }
  }
}

// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

document.documentElement.classList.add("js");

const revealGroups = [
  {
    selector: ".home__title--wrapper",
    className: "reveal reveal--left",
  },
  {
    selector: ".home__buttons",
    className: "reveal",
  },
  {
    selector: ".home__time",
    className: "reveal",
  },
  {
    selector: ".home__pic--wrapper",
    className: "reveal reveal--right",
  },
  {
    selector: ".about__head, .certificates__head, .methods__head",
    className: "reveal",
  },
  {
    selector: ".about__main, .certificates__info, .methods__intro",
    className: "reveal reveal--left",
  },
  {
    selector: ".about__principles, .certificates__grid, .methods__list",
    className: "reveal reveal--right",
  },
  {
    selector: ".about__principle, .certificates__card, .methods__item",
    className: "reveal",
  },
  {
    selector: ".methods__conclusion",
    className: "reveal reveal--scale",
  },
  {
    selector: ".contact__content",
    className: "reveal reveal--left",
  },
];

const revealElements = [];

revealGroups.forEach(({ selector, className }) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    className.split(" ").forEach((classNameItem) => {
      element.classList.add(classNameItem);
    });

    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(index * 110, 440)}ms`,
    );

    revealElements.push(element);
  });
});

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px",
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}
