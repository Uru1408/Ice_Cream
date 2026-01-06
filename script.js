// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true
});

// Custom cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.syle.top = e.clientY + 'px';
    
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// Hover effect for interactive elements
const interactiveElements = document.querySelectorAll('button, a, input, textarea');

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(0.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Text animation for hero section
const animateText = document.querySelector('.animate-text');
const text = animateText.textContent;
animateText.textContent = '';

for (let i = 0; i < text.length; i++) {
    const span = document.createElement('span');
    span.textContent = text[i];
    span.style.animationDelay = `${i * 0.1}s`;
    animateText.appendChild(span);
}

// Parallax effect for special offers section
const specialOffers = document.querySelector('#special-offers');

window.addEventListener('scroll', () => {
    const scrolled = window.pageXOffset;
    const rate = scrolled * 0.1;
    
    if (specialOffers) {
        specialOffers.style.backgroundPosition = `center ${rate}px`;
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.textContent = 'Message sent successfully!';
        successMessage.style.cssText = `
            color: #4ecdc4;
            padding: 1rem;
            margin-top: 1rem;
            text-align: center;
            animation: fadeIn 0.5s ease;
        `;
        
        contactForm.appendChild(successMessage);
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 3 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 3000);
    });
}

// Flavor card hover effect
const flavorCards = document.querySelectorAll('.flavor-card');

flavorCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Add to cart animation
const orderButtons = document.querySelectorAll('.order-btn, .cta-button');

orderButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create and animate cart icon
        const cartIcon = document.createElement('div');
        cartIcon.innerHTML = '<i class="fas fa-shopping-cart"></i>';
        cartIcon.className = 'floating-cart';
        cartIcon.style.cssText = `
            position: fixed;
            z-index: 1000;
            color: var(--primary-color);
            font-size: 1.5rem;
        `;
        
        // Position the cart icon at button's location
        const buttonRect = button.getBoundingClientRect();
        cartIcon.style.left = buttonRect.left + 'px';
        cartIcon.style.top = buttonRect.top + 'px';
        
        document.body.appendChild(cartIcon);
        
        // Animate to top-right corner
        setTimeout(() => {
            cartIcon.style.transform = 'translate(calc(100vw - 4rem), -2rem) scale(0)';
            cartIcon.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }, 100);
        
        // Remove the element after animation
        setTimeout(() => {
            cartIcon.remove();
        }, 1100);
        
        // Show success message
        const message = document.createElement('div');
        message.className = 'add-to-cart-message';
        message.textContent = 'Added to cart!';
        message.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: var(--primary-color);
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            animation: slideIn 0.5s ease forwards;
            z-index: 1000;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOut 0.5s ease forwards';
            setTimeout(() => message.remove(), 500);
        }, 2000);
    });
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .animate-text span {
        display: inline-block;
        opacity: 0;
        transform: translateY(20px);
        animation: fadeInUp 0.5s ease forwards;
    }
`;

document.head.appendChild(style); 