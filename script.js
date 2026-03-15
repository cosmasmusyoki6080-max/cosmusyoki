// JavaScript for smart animations and interactions

document.addEventListener('DOMContentLoaded', function() {
    // Animate messages and advice items with delay
    const messageItems = document.querySelectorAll('.message-item, .advice-item');
    messageItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.5}s`;
    });

    // Add click event to flowers for a fun effect
    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        flower.addEventListener('click', function() {
            this.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });

    // Add click event to hearts to create more hearts
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            createExtraHeart(this.textContent);
        });
    });

    // Mouse following hearts
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        hearts.forEach((heart, index) => {
            const delay = index * 100;
            setTimeout(() => {
                heart.style.left = mouseX + (Math.random() - 0.5) * 200 + 'px';
                heart.style.top = mouseY + (Math.random() - 0.5) * 200 + 'px';
            }, delay);
        });
    });

    // Create falling petals animation
    createFallingPetals();

    // Add typing effect to the main message
    typeWriterEffect();
});

function createExtraHeart(emoji) {
    const heart = document.createElement('div');
    heart.textContent = emoji;
    heart.className = 'extra-heart';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 3000);
}

function createFallingPetals() {
    const container = document.querySelector('.container');
    for (let i = 0; i < 20; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDelay = Math.random() * 10 + 's';
        petal.style.animationDuration = (Math.random() * 5 + 5) + 's';
        container.appendChild(petal);
    }
}

function typeWriterEffect() {
    const message = document.querySelector('.message p:first-of-type');
    const text = message.textContent;
    message.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            message.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, 50);
}

// Add bounce animation for flowers
const style = document.createElement('style');
style.textContent = `
@keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-10px); }
    60% { transform: translateY(-5px); }
}

.petal {
    position: absolute;
    top: -10px;
    width: 10px;
    height: 10px;
    background-color: #ff5722;
    border-radius: 50%;
    opacity: 0.7;
    animation: fall linear infinite;
    pointer-events: none;
}

@keyframes fall {
    to {
        transform: translateY(100vh);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});