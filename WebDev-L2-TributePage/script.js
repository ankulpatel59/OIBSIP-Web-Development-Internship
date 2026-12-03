const quotes = [
  { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", author: "- Dr. APJ Abdul Kalam" },
  { text: "You have to dream before your dreams can come true.", author: "- Dr. APJ Abdul Kalam" },
  { text: "If you want to shine like a sun, first burn like a sun.", author: "- Dr. APJ Abdul Kalam" },
  { text: "Don't take rest after your first victory because if you fail in second, more lips are waiting to say that your first victory was just luck.", author: "- Dr. APJ Abdul Kalam" },
  { text: "Failure will never overtake me if my determination to succeed is strong enough.", author: "- Dr. APJ Abdul Kalam" },
  { text: "All of us do not have equal talent. But, all of us have an equal opportunity to develop our talents.", author: "- Dr. APJ Abdul Kalam" }
];

let current = 0;
function nextQuote() {
  current = (current + 1) % quotes.length;
  document.getElementById("quoteText").innerText = '"' + quotes[current].text + '"';
  document.getElementById("quoteAuthor").innerText = quotes[current].author;
}

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});