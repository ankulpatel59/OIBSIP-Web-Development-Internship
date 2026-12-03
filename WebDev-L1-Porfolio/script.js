// Typing Effect - Web Developer, Python Developer...
const words = ["Web Developer", "Python Developer", "OIBSIP Intern", "Full Stack Learner"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById("typing");

function typeEffect() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }
  typingEl.textContent = currentWord.substring(0, charIndex);

  let speed = isDeleting ? 50 : 100;
  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1500;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 300;
  }
  setTimeout(typeEffect, speed);
}
typeEffect();

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Download CV - Demo
function downloadCV() {
  alert("CV Download feature - Yaha apna actual CV ka PDF link daal dena!");
}

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  document.getElementById("contactMsg").innerText = "Thank you " + name + "! Your message has been sent. I will reply soon.";
  this.reset();
});

// Smooth Scroll + Close Menu
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove("active"));
});