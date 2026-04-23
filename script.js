const chatInput = document.getElementById('chat-input');
const activeMessage = document.getElementById('active-message');
const activeMessageContainer = document.getElementById('active-message-container');
const historyContainer = document.getElementById('history-container');
const gifToggle = document.getElementById('gif-toggle');
const gifPicker = document.getElementById('gif-picker');
const gifResults = document.getElementById('gif-results');
const sendBtn = document.getElementById('send-btn');

// Curated high-quality GIFs for a reliable 'Simple' experience
const CURATED_GIFS = [
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5E9v77AQ/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5E9v77AQ/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKSjP7X2pU9869y/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKSjP7X2pU9869y/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/26gsjCZpPolPr3sBy/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/26gsjCZpPolPr3sBy/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l0MYEqEzwMWFCq87e/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l0MYEqEzwMWFCq87e/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxS6OCWv9C0/giphy.gif' },
    { url: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5E9v77AQ/giphy.gif', thumb: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHJtZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqZndueHdqJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/l41lTfuxV5E9v77AQ/giphy.gif' }
];

// Focus input on load
window.onload = () => {
    chatInput.focus();
};

// Handle sending message
function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Move current to history
    moveToHistory();

    // Reset active message
    activeMessage.innerHTML = '';
    activeMessage.className = '';
    
    // Check for emojis
    const emojis = extractEmojis(text);
    
    if (emojis && emojis.length > 0 && text.replace(/\s/g, '') === emojis.join('')) {
        // It's ONLY emojis
        activeMessage.classList.add('emoji');
        
        if (emojis.length > 1) {
            // Rainbow pattern for multiple emojis
            activeMessage.classList.add('rainbow');
            const total = emojis.length;
            emojis.forEach((emoji, i) => {
                const span = document.createElement('span');
                span.textContent = emoji;
                // Calculate arc: center is 0, edges go down
                const angle = (i / (total - 1) - 0.5) * 80; // -40 to 40 degrees
                const yOffset = Math.abs(angle) * 1.5; // Edges move down
                span.style.setProperty('--r', `${angle}deg`);
                span.style.setProperty('--y', `${yOffset}px`);
                activeMessage.appendChild(span);
            });
            
            // Vanish after 3 seconds
            setTimeout(() => {
                activeMessage.classList.add('vanish');
                setTimeout(() => {
                    activeMessage.innerHTML = 'Type something...';
                    activeMessage.className = '';
                }, 1000);
            }, 3000);
        } else {
            activeMessage.textContent = text;
        }
    } else {
        activeMessage.textContent = text;
    }

    chatInput.value = '';
    chatInput.focus();
}

function extractEmojis(str) {
    const emojiRegex = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
    return str.match(emojiRegex);
}

function sendEmoji(emoji) {
    moveToHistory();
    activeMessage.textContent = emoji;
    activeMessage.className = 'emoji';
    chatInput.focus();
}

function sendGif(url) {
    moveToHistory();
    
    // Clear text and set class
    activeMessage.textContent = '';
    activeMessage.className = 'gif';
    
    // Add image
    const img = document.createElement('img');
    img.src = url;
    img.className = 'active-gif';
    activeMessage.appendChild(img);
    
    toggleGifPicker();
    chatInput.focus();
}

function moveToHistory() {
    if (activeMessage.innerHTML === 'Type something...' || activeMessage.innerHTML === '') return;

    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    
    // Clone content (text or image)
    historyItem.innerHTML = activeMessage.innerHTML;
    
    // If it was a GIF, adjust size
    const gif = historyItem.querySelector('img');
    if (gif) gif.className = 'history-gif';

    historyContainer.prepend(historyItem);

    // Limit history items to keep performance
    if (historyContainer.children.length > 10) {
        historyContainer.removeChild(historyContainer.lastChild);
    }
}

// Event Listeners
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

sendBtn.addEventListener('click', sendMessage);

gifToggle.addEventListener('click', toggleGifPicker);

// Utility: Extract all emojis from a string
function extractEmojis(str) {
    const emojiRegex = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
    return str.match(emojiRegex);
}

// GIF Picker Logic
function toggleGifPicker() {
    gifPicker.classList.toggle('hidden');
    if (!gifPicker.classList.contains('hidden')) {
        loadCuratedGifs();
    }
}

function loadCuratedGifs() {
    gifResults.innerHTML = '';
    CURATED_GIFS.forEach(gif => {
        const img = document.createElement('img');
        img.src = gif.thumb;
        img.className = 'gif-item';
        img.onclick = () => sendGif(gif.url);
        gifResults.appendChild(img);
    });
}

// Close picker on outside click
gifPicker.addEventListener('click', (e) => {
    if (e.target === gifPicker) toggleGifPicker();
});
