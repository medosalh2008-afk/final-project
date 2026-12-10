const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const cartCount = document.querySelector("#cart-count");
const cartMessage = document.querySelector("#cart-message");
const bookingForm = document.querySelector("#booking-form");
const formMessage = document.querySelector("#form-message");

// Show and hide the navigation menu on smaller screens.
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});

// Close the mobile menu after choosing a section.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Update the cart count when a menu item is added.
let itemsInCart = 0;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    itemsInCart += 1;
    cartCount.textContent = itemsInCart;
    const itemName = button.closest(".menu-card").querySelector("h3").textContent;
    cartMessage.textContent = `${itemName} added. Your cart has ${itemsInCart} ${itemsInCart === 1 ? "item" : "items"}.`;
  });
});

// Show an on-page confirmation; this demo form does not send data to a server.
bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const guestName = document.querySelector("#guest-name").value.trim();
  formMessage.textContent = `Thanks, ${guestName}! Your table request is ready.`;
  bookingForm.reset();
});

// Keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();
