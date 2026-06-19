const quotes = [
  {
    quote: 'The only way to do great work is to love what you do',
    author: 'Steve Jobs',
  },
  {
    quote: 'Innovation distinguishes between a leader and a follower',
    author: 'Steve Jobs',
  },
  {
    quote: "Your time is limited, so don't waste it living someone else's life",
    author: 'Steve Jobs',
  },
  {
    quote: 'Be yourself; everyone else is already taken',
    author: 'Oscar Wilde',
  },
  {
    quote:
      'Success is not final, failure is not fatal: it is the courage to continue that counts',
    author: 'Winston Churchill',
  },
  {
    quote: 'In the middle of difficulty lies opportunity',
    author: 'Albert Einstein',
  },
  {
    quote: 'The future depends on what you do today',
    author: 'Mahatma Gandhi',
  },
  {
    quote: 'It always seems impossible until it is done',
    author: 'Nelson Mandela',
  },
  {
    quote: 'The best way to predict the future is to create it',
    author: 'Peter Drucker',
  },
  {
    quote: 'Believe you can and you are halfway there',
    author: 'Theodore Roosevelt',
  },
];

const quoteElement = document.getElementById('quote');
const authorElement = document.getElementById('author');
const generateBtn = document.getElementById('generate-btn');

function generateRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote.quote;
  authorElement.textContent = randomQuote.author;
}

generateBtn.addEventListener('click', generateRandomQuote);

// Generate a random quote when the page loads
generateRandomQuote();
