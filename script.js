// Romantic quotes about health and wealth for the new year
const quotes = [
    "May this new year bloom like a beautiful rose garden, bringing you abundant health that fills your days with energy and prosperity that blossoms like flowers in spring. May love and joy surround you like a fragrant bouquet.",
    
    "Wishing you a year filled with the sweetness of roses and the warmth of love. May vibrant health keep you strong and active, while financial abundance opens doors to all your heart's desires. May 2025 be your most romantic and fulfilling year yet!",
    
    "As we welcome the new year, may you be blessed with excellent health that allows you to enjoy every precious moment, and wealth that brings you freedom and security. May your life be as beautiful and fragrant as a garden of roses.",
    
    "Here's to a new year filled with robust health that empowers you to achieve greatness, and prosperity that flows abundantly like petals in the wind. May you thrive in mind, body, and spirit, surrounded by love and beauty.",
    
    "May 2025 shower you with perfect health that keeps you vibrant and energetic, and financial success that enables you to live your dreams. May this year be a beautiful journey of growth, happiness, and endless love.",
    
    "Wishing you a year where your health flourishes like a blooming garden, giving you the energy to pursue your passions, and wealth that multiplies like roses in full bloom, bringing you peace, comfort, and endless opportunities.",
    
    "As the new year dawns, may you be blessed with exceptional health that sustains you through all adventures, and wealth that not only enriches your life but also allows you to spread love, kindness, and joy like beautiful flowers to others.",
    
    "Here's to a magnificent year ahead! May you enjoy perfect health that keeps you strong and resilient, and abundant wealth that brings you the freedom to create the life you've always envisioned, filled with love, romance, and beautiful moments."
];

// DOM Elements
const nameForm = document.getElementById('nameForm');
const nameInput = document.getElementById('name');
const messageDiv = document.getElementById('message');

// Handle form submission
nameForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent form from submitting and reloading the page
    
    const name = nameInput.value.trim();
    
    if (name === '') {
        // Add shake animation if name is empty
        nameInput.style.animation = 'shake 0.5s';
        setTimeout(() => {
            nameInput.style.animation = '';
        }, 500);
        nameInput.focus();
        return;
    }
    
    // Hide the form
    nameForm.style.display = 'none';
    
    // Select a random quote
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    // Create personalized message with name and quote
    const greetingHTML = `
        <h2>${name}! 💕</h2>
        <div class="quote">
            <p>${randomQuote}</p>
        </div>
        <div class="celebration">
            <span class="emoji">🌹</span>
            <span class="emoji">💖</span>
            <span class="emoji">🌷</span>
            <span class="emoji">💝</span>
            <span class="emoji">🌸</span>
            <span class="emoji">🌺</span>
            <span class="emoji">💗</span>
        </div>
    `;
    
    // Display the message
    messageDiv.innerHTML = greetingHTML;
    messageDiv.classList.remove('hidden');
    
    // Create confetti effect
    createConfetti();
});

// Create confetti effect
function createConfetti() {
    // Remove existing confetti container if any
    let confettiContainer = document.querySelector('.confetti-container');
    if (!confettiContainer) {
        confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        document.body.appendChild(confettiContainer);
    }
    
    const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#ff69b4', '#dc143c', '#ff1493', '#ff69b4', '#ffb6c1', '#ffc0cb', '#ff69b4'];
    
    const roseEmojis = ['🌹', '🌸', '🌺', '🌷', '💖', '💕', '💗', '💝'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = Math.random() * 15 + 10 + 'px';
        confetti.style.height = confetti.style.width;
        confetti.style.animationDuration = Math.random() * 4 + 3 + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.opacity = Math.random() * 0.7 + 0.3;
        confetti.style.borderRadius = '50%';
        confetti.textContent = roseEmojis[Math.floor(Math.random() * roseEmojis.length)];
        confetti.style.fontSize = (Math.random() * 10 + 15) + 'px';
        confetti.style.display = 'flex';
        confetti.style.alignItems = 'center';
        confetti.style.justifyContent = 'center';
        confettiContainer.appendChild(confetti);
    }
}

// Focus on input when page loads
window.addEventListener('load', () => {
    nameInput.focus();
});

// Add shake animation for empty input
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
