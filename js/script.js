  document.body.classList.add("js-enabled");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navLinks.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 680) {
    setMenuOpen(false);
  }
});

const themeToggle = document.querySelector(".theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-label");

themeToggle.addEventListener("click", () => {
  const isDark = document.body.dataset.theme !== "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
});

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const formFields = [
  contactForm.elements.name,
  contactForm.elements.email,
  contactForm.elements.message,
];

formFields.forEach((field) => {
  field.addEventListener("input", () => {
    field.setCustomValidity("");
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";

  const emptyField = formFields.find((field) => !field.value.trim());
  if (emptyField) {
    emptyField.setCustomValidity("Please fill out this field.");
    emptyField.reportValidity();
    formStatus.textContent = "Please complete all fields before sending.";
    return;
  }

  const emailField = contactForm.elements.email;
  if (!emailField.validity.valid) {
    emailField.setCustomValidity("Please enter a valid email address.");
    emailField.reportValidity();
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = `Thanks, ${contactForm.elements.name.value.trim()}. This demo doesn't send messages yet.`;
}); 





