const quotes = [
  {
    text: "Believe you can and you're halfway there.",
    image: "https://tanvi-motivation.s3.ap-south-1.amazonaws.com/road.jpg"
  },
  {
    text: "The only way to do great work is to love what you do.",
    image: "https://tanvi-motivation.s3.ap-south-1.amazonaws.com/only.jpg"
  },
  {
    text: "You are stronger than you think.",
    image: "https://tanvi-motivation.s3.ap-south-1.amazonaws.com/you-are.webp"
  },
  {
    text: "Dream big and dare to fail.",
    image: "https://tanvi-motivation.s3.ap-south-1.amazonaws.com/dream.jpg"
  }
];

function showQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quoteContainer = document.getElementById("quote-container");
  const quote = quotes[randomIndex];
  
  quoteContainer.style.backgroundImage = `url('${quote.image}')`;
  quoteContainer.textContent = quote.text;
}

// Load a quote on page load
window.onload = showQuote;
