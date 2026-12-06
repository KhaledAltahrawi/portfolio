import initScrollReveal from "./scripts/scrollReveal";
import initTiltEffect from "./scripts/tiltAnimation";
import { targetElements, defaultProps } from "./data/scrollRevealConfig";

initScrollReveal(targetElements, defaultProps);
initTiltEffect();

// Mobile Navigation Toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.querySelector(".nav-menu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-active");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    const icon = navToggle.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", !isOpen);
      icon.classList.toggle("fa-xmark", isOpen);
    }
  });

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-active");
      navToggle.setAttribute("aria-expanded", "false");
      const icon = navToggle.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    });
  });
}

// Contact Form Handler
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML =
      'Sending... <i class="fa-solid fa-spinner fa-spin ms-2"></i>';

    const action = contactForm.getAttribute("action");
    if (action && action.includes("formspree.io")) {
      e.preventDefault();
      const formData = new FormData(contactForm);
      fetch(action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })
        .then((response) => {
          if (response.ok) {
            btn.innerHTML =
              'Message Sent! <i class="fa-solid fa-check ms-2"></i>';
            contactForm.reset();
            setTimeout(() => {
              btn.disabled = false;
              btn.innerHTML = originalText;
            }, 4000);
          } else {
            throw new Error("Form error");
          }
        })
        .catch(() => {
          const name = contactForm.elements["name"]?.value || "";
          const email = contactForm.elements["email"]?.value || "";
          const message = contactForm.elements["message"]?.value || "";
          window.location.href = `mailto:Khaled.tahrawi16@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
            name
          )}&body=${encodeURIComponent(
            message + "\n\nContact Email: " + email
          )}`;
          btn.disabled = false;
          btn.innerHTML = originalText;
        });
    }
  });
}
