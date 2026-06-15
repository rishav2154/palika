/* ==========================================
   AOS INITIALIZATION
========================================== */

AOS.init({
  duration: 1000,
  once: true,
  offset: 100
});

/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("loader-hide");

      setTimeout(() => {
        loader.style.display = "none";
      }, 600);

    }, 800);
  }
});

/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

window.addEventListener("scroll", () => {

  const winScroll =
    document.documentElement.scrollTop ||
    document.body.scrollTop;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrolled =
    (winScroll / height) * 100;

  const progressBar =
    document.getElementById("progress-bar");

  if (progressBar) {
    progressBar.style.width = scrolled + "%";
  }

});

/* ==========================================
   STICKY NAVBAR
========================================== */

const navbar =
  document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (!navbar) return;

  if (window.scrollY > 80) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }

});

/* ==========================================
   MOBILE MENU
========================================== */

const hamburger =
  document.querySelector(".hamburger");

const navLinks =
  document.querySelector(".nav-links");

if (hamburger && navLinks) {

  hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon =
      hamburger.querySelector("i");

    if (icon) {

      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }

    }

  });

}

/* ==========================================
   MOBILE DROPDOWN
========================================== */

const dropdowns =
  document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {

  dropdown.addEventListener("click", () => {

    if (window.innerWidth <= 991) {
      dropdown.classList.toggle("active");
    }

  });

});

/* ==========================================
   SMOOTH SCROLL
========================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    const targetId =
      this.getAttribute("href");

    if (targetId === "#") return;

    const target =
      document.querySelector(targetId);

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

      if (navLinks) {
        navLinks.classList.remove("active");
      }

    }

  });

});

/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters =
  document.querySelectorAll(".counter");

const startCounter = () => {

  counters.forEach(counter => {

    const target =
      +counter.dataset.target;

    let count = 0;

    const increment =
      target / 150;

    const updateCounter = () => {

      if (count < target) {

        count += increment;

        counter.innerText =
          Math.ceil(count);

        requestAnimationFrame(updateCounter);

      } else {

        counter.innerText =
          target.toLocaleString();

      }

    };

    updateCounter();

  });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

  const counterSection =
    document.querySelector(".counter-section");

  if (!counterSection) return;

  const sectionTop =
    counterSection.offsetTop;

  const trigger =
    window.innerHeight + window.scrollY;

  if (
    trigger > sectionTop &&
    !counterStarted
  ) {

    counterStarted = true;
    startCounter();

  }

});

/* ==========================================
   PRODUCT SEARCH FILTER
========================================== */

const searchInput =
  document.getElementById("searchInput");

if (searchInput) {

  searchInput.addEventListener("keyup", () => {

    const value =
      searchInput.value.toLowerCase();

    document
      .querySelectorAll(".product-card")
      .forEach(card => {

        const title =
          card.querySelector("h3")
          .innerText
          .toLowerCase();

        card.style.display =
          title.includes(value)
            ? "block"
            : "none";

      });

  });

}

/* ==========================================
   PRODUCT CATEGORY FILTER
========================================== */

const filterButtons =
  document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const filter =
      button.dataset.filter;

    document
      .querySelectorAll(".product-card")
      .forEach(card => {

        if (
          filter === "all" ||
          card.dataset.category === filter
        ) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }

      });

  });

});

/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

const testimonials =
  document.querySelectorAll(".testimonial");

let testimonialIndex = 0;

function showTestimonial(index) {

  testimonials.forEach(item =>
    item.classList.remove("active")
  );

  testimonials[index]
    .classList.add("active");

}

if (testimonials.length > 0) {

  setInterval(() => {

    testimonialIndex++;

    if (
      testimonialIndex >=
      testimonials.length
    ) {
      testimonialIndex = 0;
    }

    showTestimonial(testimonialIndex);

  }, 5000);

}

/* ==========================================
   FEATURED MACHINERY SLIDER
========================================== */

const slidesContainer =
  document.querySelector(".slides");

const prevBtn =
  document.querySelector(".prev");

const nextBtn =
  document.querySelector(".next");

if (
  slidesContainer &&
  prevBtn &&
  nextBtn
) {

  nextBtn.addEventListener(
    "click",
    () => {

      slidesContainer.scrollBy({
        left: 400,
        behavior: "smooth"
      });

    }
  );

  prevBtn.addEventListener(
    "click",
    () => {

      slidesContainer.scrollBy({
        left: -400,
        behavior: "smooth"
      });

    }
  );

  setInterval(() => {

    slidesContainer.scrollBy({
      left: 380,
      behavior: "smooth"
    });

  }, 4000);

}

/* ==========================================
   NEWSLETTER POPUP
========================================== */

const newsletterPopup =
  document.getElementById(
    "newsletter-popup"
  );

const closePopup =
  document.getElementById(
    "closePopup"
  );

if (newsletterPopup) {

  setTimeout(() => {

    newsletterPopup.style.display =
      "block";

  }, 6000);

}

if (closePopup) {

  closePopup.addEventListener(
    "click",
    () => {

      newsletterPopup.style.display =
        "none";

    }
  );

}

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

const topBtn =
  document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if (!topBtn) return;

  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

});

if (topBtn) {

  topBtn.addEventListener(
    "click",
    () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }
  );

}

/* ==========================================
   GSAP HERO ANIMATION
========================================== */

if (typeof gsap !== "undefined") {

  gsap.from(".tagline", {
    y: 50,
    opacity: 0,
    duration: 1
  });

  gsap.from(".hero-content h1", {
    y: 80,
    opacity: 0,
    duration: 1.4,
    delay: 0.3
  });

  gsap.from(".hero-content p", {
    y: 80,
    opacity: 0,
    duration: 1.4,
    delay: 0.6
  });

  gsap.from(".hero-buttons", {
    y: 80,
    opacity: 0,
    duration: 1.4,
    delay: 0.9
  });

}

/* ==========================================
   REVEAL ANIMATION
========================================== */

const reveals =
  document.querySelectorAll(".reveal");

function revealElements() {

  reveals.forEach(element => {

    const windowHeight =
      window.innerHeight;

    const top =
      element.getBoundingClientRect().top;

    const revealPoint = 150;

    if (top < windowHeight - revealPoint) {
      element.classList.add("show");
    }

  });

}

window.addEventListener(
  "scroll",
  revealElements
);

revealElements();

/* ==========================================
   PARTICLES.JS
========================================== */

if (
  typeof particlesJS !== "undefined"
) {

  particlesJS("particles-js", {

    particles: {

      number: {
        value: 50
      },

      color: {
        value: "#0A84FF"
      },

      shape: {
        type: "circle"
      },

      opacity: {
        value: 0.3
      },

      size: {
        value: 3
      },

      move: {
        enable: true,
        speed: 2
      }

    },

    interactivity: {

      events: {

        onhover: {
          enable: true,
          mode: "repulse"
        }

      }

    }

  });

}

/* ==========================================
   CURRENT YEAR
========================================== */

const year =
  document.getElementById("year");

if (year) {
  year.innerText =
    new Date().getFullYear();
}

/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log(
  "Industrial Engineering Website Loaded Successfully"
);