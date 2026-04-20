const quotes = [
    { text: "Quiet the mind, and the soul will speak.", author: "Ma Jaya Sati Bhagavati" },
    { text: "Move and the way will open.", author: "Zen Proverb" },
    { text: "Adopt the pace of nature: her secret is patience.", author: "Ralph Waldo Emerson" }
];

function generateZen() {
    const quoteEl = document.getElementById('quote');
    const authorEl = document.getElementById('author');
    
    // Pick a random quote
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selected = quotes[randomIndex];
    
    // Add a simple fade effect via classes if you want
    quoteEl.innerText = `"${selected.text}"`;
    authorEl.innerText = `- ${selected.author}`;
}

function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-toggle');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        icon.className = 'fas fa-moon';
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.className = 'fas fa-sun';
    }
}

async function copyQuote() {
    const text = document.getElementById('quote').innerText;
    try {
        await navigator.clipboard.writeText(text);
        alert("Quote copied to clipboard!");
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
}