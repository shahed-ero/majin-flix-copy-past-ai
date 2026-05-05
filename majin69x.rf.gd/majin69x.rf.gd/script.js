// Boot titles array
const bootTitles = [
    "MAJIN.EXE",
    "Code The Future",
    "Turning on...",
    "Booting ...."
];

const mainTitle = document.getElementById("main-title");

// Type text character by character
function typeText(element, text, speed = 80, callback) {
    element.textContent = "";
    let i = 0;

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }

    type();
}

// Delete text character by character
function deleteText(element, speed = 50, callback) {
    let text = element.textContent;
    let i = text.length;

    function del() {
        if (i > 0) {
            element.textContent = text.substring(0, i - 1);
            i--;
            setTimeout(del, speed);
        } else if (callback) {
            callback();
        }
    }

    del();
}

// Loop through boot titles with type and delete animation
function loopBootTitles(index = 0) {
    typeText(mainTitle, bootTitles[index], 80, () => {
        setTimeout(() => {
            deleteText(mainTitle, 50, () => {
                loopBootTitles((index + 1) % bootTitles.length);
            });
        }, 1500);
    });
}

// ========== Matrix Rain Canvas ==========
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Resize canvas to fill window
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

// Matrix characters (US keyboard layout)
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?/'.split('');

// Font size and columns
let fontSize = 24;
let columns = Math.floor(canvas.width / fontSize);

// Drops array (y position of each column)
let drops = new Array(columns).fill(1);

// Draw matrix rain effect
function drawMatrix() {
    // Fade effect to create trailing effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
        // Pick a random character
        const text = letters[Math.floor(Math.random() * letters.length)];

        // Blue gradient color
        const gradient = ctx.createLinearGradient(0, 0, 0, fontSize);
        gradient.addColorStop(0, 'rgba(0, 200, 255, 0.2)');
        gradient.addColorStop(0.5, 'rgba(0, 200, 255, 1)');
        gradient.addColorStop(1, 'rgba(0, 200, 255, 0.2)');

        ctx.fillStyle = gradient;
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset to top randomly once it goes off screen
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        // Increment y-position for movement speed
        drops[i] += 0.3;
    }

    requestAnimationFrame(drawMatrix);
}

// Handle window resize
window.addEventListener('resize', () => {
    resizeCanvas();
    columns = Math.floor(canvas.width / fontSize);
    drops = new Array(columns).fill(1);
});

// ========== Start Everything on DOM Load ==========
window.addEventListener('DOMContentLoaded', () => {
    loopBootTitles();
    drawMatrix();
});