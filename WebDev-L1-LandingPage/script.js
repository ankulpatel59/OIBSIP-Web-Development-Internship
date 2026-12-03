// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Add to Cart Alert
function addToCart(itemName) {
  alert(itemName + " added to cart! ☕");
}

// Newsletter Form
const form = document.getElementById("emailForm");
form.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  document.getElementById("msg").innerText = "Thank you! Your coupon code FRESH20 sent to " + email;
  form.reset();
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    navLinks.classList.remove("active");
  });
});