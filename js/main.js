// Mobile navigation toggle (accessible: aria-expanded + Escape to close)
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
  menu.classList.toggle("flex", open);
}
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
menu.addEventListener("click", (e) => { if (e.target.closest("a") && window.innerWidth < 768) setMenu(false); });

// Contact form: client-side validation with accessible status message
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalid = [...form.elements].find((el) => el.willValidate && !el.checkValidity());
  if (invalid) {
    status.textContent = "Please complete all fields with a valid email address.";
    status.className = "min-h-6 text-sm font-medium text-red-700";
    invalid.focus();
    return;
  }
  status.textContent = "Thanks! Your message was received. We'll reply within one business day.";
  status.className = "min-h-6 text-sm font-medium text-green-800";
  form.reset();
});
