// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggle.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// ==================== 3D MOUSE TRACKING ====================
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.tip-card, .resource-card, .stat-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const cardCenterY = rect.top + rect.height / 2;

        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;

        const rotateX = (mouseY / rect.height) * 5;
        const rotateY = (mouseX / rect.width) * 5;

        if (card.matches('.tip-card:hover, .resource-card:hover, .stat-card:hover')) {
            card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
    });

    // 3D parallax effect on hero
    const hero = document.querySelector('.hero-content');
    const heroRect = document.querySelector('.hero').getBoundingClientRect();
    if (heroRect.top < window.innerHeight) {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;
        hero.style.transform = `translateZ(100px) rotateX(${y}deg) rotateY(${x}deg)`;
    }
});

// ==================== RESET 3D TRANSFORMS ====================
document.addEventListener('mouseleave', () => {
    const cards = document.querySelectorAll('.tip-card, .resource-card, .stat-card');
    cards.forEach(card => {
        card.style.transform = '';
    });
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = 'translateZ(100px)';
    }
});

// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href) {
            e.preventDefault();
            const targetId = href.substring(1);
            const element = document.getElementById(targetId);
            if (element) {
                // Smooth scroll with fallback
                if (typeof element.scrollIntoView === 'function') {
                    element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                } else {
                    // Fallback for older browsers
                    window.scrollTo(0, element.offsetTop);
                }
            }
        }
    });
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `slideInUp 0.6s ease forwards`;
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.tip-card, .resource-card, .stat-card').forEach(el => {
    observer.observe(el);
});

// Filter Tips
const filterBtns = document.querySelectorAll('.filter-btn');
const tipCards = document.querySelectorAll('.tip-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        tipCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                card.style.animation = 'slideInUp 0.5s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Carbon Footprint Calculator
function calculateFootprint() {
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const distance = parseFloat(document.getElementById('distance').value) || 0;
    const flights = parseFloat(document.getElementById('flights').value) || 0;
    const diet = document.getElementById('diet').value;

    // Conversion factors
    const elecFactor = 0.385; // kg CO2 per kWh
    const gasFactor = 5.3; // kg CO2 per therm
    const transFactor = 0.411; // kg CO2 per mile (average car)
    const flightFactor = 0.25; // metric tons per hour

    // Calculate annual footprints
    let elecCO2 = (electricity * elecFactor * 12) / 1000; // Convert to metric tons
    let gasCO2 = (gas * gasFactor * 12) / 1000;
    let transCO2 = (distance * transFactor * 12) / 1000;
    let flightCO2 = flights * flightFactor;

    // Diet calculations (annual)
    let dietCO2 = 0;
    switch (diet) {
        case 'vegan':
            dietCO2 = 1.5;
            break;
        case 'vegetarian':
            dietCO2 = 1.7;
            break;
        case 'pescatarian':
            dietCO2 = 1.9;
            break;
        case 'regular':
            dietCO2 = 2.5;
            break;
        case 'heavy':
            dietCO2 = 3.2;
            break;
    }

    // Total
    let totalCO2 = elecCO2 + gasCO2 + transCO2 + flightCO2 + dietCO2;

    // Display results
    document.getElementById('result').style.display = 'block';
    animateCounter('totalCO2', totalCO2, 2);
    document.getElementById('elecCO2').textContent = elecCO2.toFixed(2) + ' tons';
    document.getElementById('gasCO2').textContent = gasCO2.toFixed(2) + ' tons';
    document.getElementById('transCO2').textContent = transCO2.toFixed(2) + ' tons';
    document.getElementById('flightCO2').textContent = flightCO2.toFixed(2) + ' tons';
    document.getElementById('dietCO2').textContent = dietCO2.toFixed(2) + ' tons';

    // Comparison
    const usAverage = 16; // US average
    const globalAverage = 4; // Global average
    let comparisonText = '';

    if (totalCO2 > usAverage) {
        comparisonText = `⚠️ Your carbon footprint is ${(totalCO2 - usAverage).toFixed(2)} tons above the US average.`;
    } else if (totalCO2 > globalAverage) {
        comparisonText = `✓ Your carbon footprint is below the US average but above global average.`;
    } else {
        comparisonText = `✅ Excellent! Your carbon footprint is below the global average!`;
    }

    document.getElementById('comparisonText').innerHTML = comparisonText;

    // Recommendations
    const recommendations = [];
    if (electricity > 400) {
        recommendations.push('Switch to renewable energy or buy green energy credits');
    }
    if (gas > 40) {
        recommendations.push('Improve home insulation and use a programmable thermostat');
    }
    if (distance > 800) {
        recommendations.push('Consider carpooling, public transit, or an electric vehicle');
    }
    if (flights > 0) {
        recommendations.push('Offset flight emissions or choose train travel when possible');
    }
    if (diet === 'heavy') {
        recommendations.push('Reduce meat consumption, especially beef and lamb');
    }

    const recList = document.getElementById('recommendationsList');
    recList.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recList.appendChild(li);
    });

    // Scroll to results
    setTimeout(() => {
        document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

// Counter Animation
function animateCounter(elementId, endValue, decimals) {
    const element = document.getElementById(elementId);
    const startValue = 0;
    const duration = 1500;
    const startTime = Date.now();

    const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = startValue + (endValue - startValue) * easeOutQuad(progress);

        element.textContent = currentValue.toFixed(decimals);

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };

    animate();
}

function easeOutQuad(t) {
    return t * (2 - t);
}

// Impact Counter Animation
function animateImpactCounters() {
    const impactNumbers = document.querySelectorAll('.impact-number');
    
    const impactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target.id, target, 0);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });

    impactNumbers.forEach(num => {
        impactObserver.observe(num);
    });
}

// Wait for DOM to load all elements
document.addEventListener('DOMContentLoaded', animateImpactCounters);

// Newsletter Subscription
function subscribeNewsletter() {
    const email = document.getElementById('email-signup').value;
    const message = document.getElementById('signup-message');

    if (!email) {
        message.textContent = '❌ Please enter a valid email';
        message.style.color = '#e74c3c';
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        message.textContent = '❌ Please enter a valid email address';
        message.style.color = '#e74c3c';
        return;
    }

    // Success message
    message.textContent = '✅ Thank you! Check your email for confirmation.';
    message.style.color = '#2ecc71';
    document.getElementById('email-signup').value = '';

    // Clear message after 5 seconds
    setTimeout(() => {
        message.textContent = '';
    }, 5000);
}

// Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const formInputs = document.querySelectorAll('#contact-form input, #contact-form textarea');
    let allFilled = true;

    formInputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.borderColor = '#e74c3c';
        } else {
            input.style.borderColor = '';
        }
    });

    if (!allFilled) {
        alert('Please fill in all fields');
        return;
    }

    // Simulate form submission
    const submitBtn = document.querySelector('#contact-form button');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert('Thank you! Your message has been sent successfully.');
        document.getElementById('contact-form').reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = 'var(--shadow)';
    }
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (window.scrollY < window.innerHeight) {
        hero.style.backgroundPosition = `center ${window.scrollY * 0.5}px`;
    }
});

// Add ripple effect to buttons
document.querySelectorAll('.btn, button').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Add ripple styles if not already present
        if (!document.querySelector('style[data-ripple]')) {
            const style = document.createElement('style');
            style.setAttribute('data-ripple', 'true');
            style.innerHTML = `
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    transform: scale(0);
                    animation: ripple-animation 0.6s ease-out;
                    pointer-events: none;
                }
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
    });
});

// Lazy Loading for Images (if any)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Close menu on Escape
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.remove('active');
    }
});

// Utility: Get current theme
function getCurrentTheme() {
    return document.body.classList.contains('dark-mode') ? 'dark' : 'light';
}

// Accessibility: Announce important changes to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
}

// Performance: Debounce function for scroll and resize events
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Add data attributes for analytics (optional)
document.querySelectorAll('[data-track]').forEach(el => {
    el.addEventListener('click', (e) => {
        const trackData = el.getAttribute('data-track');
        console.log(`User interaction tracked: ${trackData}`);
    });
});

// Enhance form inputs with focus effects
document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('focus', function () {
        this.parentElement.style.transform = 'scale(1.01)';
    });

    input.addEventListener('blur', function () {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Initialize all interactive elements on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌱 EcoLife website loaded successfully!');
    console.log('Current theme:', getCurrentTheme());
    
    // Initialize 3D scene
    init3DAnimations();

    // Add any additional initialization code here
});

// ==================== 3D ANIMATIONS INITIALIZATION ====================
function init3DAnimations() {
    // Add 3D class to elements for styling
    document.querySelectorAll('.tip-card, .resource-card').forEach(el => {
        el.classList.add('has-3d-effect');
    });

    // Create floating 3D elements
    createFloating3DElements();

    // Add 3D depth to sections
    add3DDepthEffect();
}

// Create additional floating 3D elements
function createFloating3DElements() {
    const heroAnimation = document.querySelector('.hero-animation');
    if (!heroAnimation) return;

    const particles = 5;
    for (let i = 0; i < particles; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle-3d';
        particle.innerHTML = '<i class="fas fa-circle-notch"></i>';
        particle.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            opacity: 0.2;
            animation: float3DParticle ${6 + i}s ease-in-out infinite;
            animation-delay: ${i * 0.5}s;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            z-index: 0;
            color: white;
            font-size: 1rem;
        `;
        heroAnimation.appendChild(particle);
    }

    // Add keyframe animation for 3D particles
    if (!document.querySelector('style[data-3d-particles]')) {
        const style = document.createElement('style');
        style.setAttribute('data-3d-particles', 'true');
        style.innerHTML = `
            @keyframes float3DParticle {
                0%, 100% {
                    transform: translateY(0) translateZ(0) rotateX(0deg) rotateY(0deg);
                }
                33% {
                    transform: translateY(-40px) translateZ(20px) rotateX(180deg) rotateY(90deg);
                }
                66% {
                    transform: translateY(-20px) translateZ(-20px) rotateX(360deg) rotateY(-90deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add 3D depth effect to sections
function add3DDepthEffect() {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (section.id !== 'home') {
            section.style.perspective = '1000px';
            section.style.transformStyle = 'preserve-3d';
        }
    });
}

// Enhanced intersection observer for 3D animations
function observeElementsFor3D() {
    const observe3DOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer3D = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view-3d');
                entry.target.style.animation = `slideInUp 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`;
            }
        });
    }, observe3DOptions);

    document.querySelectorAll('.tip-card, .resource-card').forEach(el => {
        observer3D.observe(el);
    });
}

// Call 3D observer on page load
document.addEventListener('DOMContentLoaded', observeElementsFor3D);

// ==================== BACK TO TOP BUTTON ====================
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backToTopBtn);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Smooth scroll to top
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== ANIMATED COUNTER ====================
function animateCounter(element, target, duration = 2000) {
    const increment = target / (duration / 16);
    let current = 0;

    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Observe impact numbers and animate them
const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.impact-number').forEach(el => {
    impactObserver.observe(el);
});

// ==================== NEWSLETTER SUBSCRIPTION ====================
function subscribeNewsletter() {
    const emailInput = document.getElementById('email-signup');
    const signupMessage = document.getElementById('signup-message');
    const email = emailInput.value.trim();

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        signupMessage.textContent = '❌ Please enter your email';
        signupMessage.style.color = '#e74c3c';
        return;
    }

    if (!emailRegex.test(email)) {
        signupMessage.textContent = '❌ Please enter a valid email';
        signupMessage.style.color = '#e74c3c';
        return;
    }

    // Success message
    signupMessage.textContent = '✅ Thank you! Check your email for confirmation.';
    signupMessage.style.color = '#2ecc71';
    emailInput.value = '';

    // Save to localStorage
    localStorage.setItem('subscribedEmail', email);

    // Clear message after 3 seconds
    setTimeout(() => {
        signupMessage.textContent = '';
    }, 3000);
}

// ==================== CONTACT FORM VALIDATION ====================
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = this.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e74c3c';
            } else {
                input.style.borderColor = '';
            }
        });

        if (isValid) {
            // Show success message
            const successMsg = document.createElement('div');
            successMsg.textContent = '✅ Message sent successfully!';
            successMsg.style.cssText = 'color: #2ecc71; padding: 10px; margin-top: 10px; text-align: center; font-weight: bold;';
            this.appendChild(successMsg);

            // Reset form
            this.reset();

            // Remove success message after 3 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
        }
    });
}

// ==================== CALCULATOR ENHANCEMENTS ====================
function calculateFootprint() {
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;
    const gas = parseFloat(document.getElementById('gas').value) || 0;
    const distance = parseFloat(document.getElementById('distance').value) || 0;
    const flights = parseFloat(document.getElementById('flights').value) || 0;
    const diet = document.getElementById('diet').value;

    // Calculation factors
    const elecFactor = 0.385; // kg CO2 per kWh
    const gasFactor = 5.3; // kg CO2 per therm
    const transFactor = 0.41; // kg CO2 per mile
    const flightFactor = 0.25; // tons per hour

    let elecCO2 = (electricity * 12 * elecFactor) / 1000; // yearly tons
    let gasCO2 = (gas * 12 * gasFactor) / 1000;
    let transCO2 = (distance * 12 * transFactor) / 1000;
    let flightCO2 = flights * flightFactor;

    let dietCO2 = 0;
    switch(diet) {
        case 'vegan': dietCO2 = 1.5; break;
        case 'vegetarian': dietCO2 = 2.0; break;
        case 'pescatarian': dietCO2 = 2.3; break;
        case 'regular': dietCO2 = 2.7; break;
        case 'heavy': dietCO2 = 3.3; break;
    }

    const totalCO2 = elecCO2 + gasCO2 + transCO2 + flightCO2 + dietCO2;

    // Display results
    document.getElementById('totalCO2').textContent = totalCO2.toFixed(2);
    document.getElementById('elecCO2').textContent = elecCO2.toFixed(2) + ' tons';
    document.getElementById('gasCO2').textContent = gasCO2.toFixed(2) + ' tons';
    document.getElementById('transCO2').textContent = transCO2.toFixed(2) + ' tons';
    document.getElementById('flightCO2').textContent = flightCO2.toFixed(2) + ' tons';
    document.getElementById('dietCO2').textContent = dietCO2.toFixed(2) + ' tons';

    // Comparison
    const average = 4.8;
    let comparison = '';
    if (totalCO2 < average) {
        comparison = `🌟 Great job! Your footprint (${totalCO2.toFixed(2)} tons) is below the US average of ${average} tons.`;
    } else if (totalCO2 > average) {
        comparison = `⚠️ Your footprint (${totalCO2.toFixed(2)} tons) is above the US average of ${average} tons. Try reducing energy usage or flying less!`;
    } else {
        comparison = `Average footprint at ${totalCO2.toFixed(2)} tons. Let's work together to reduce it!`;
    }
    document.getElementById('comparisonText').textContent = comparison;

    // Recommendations
    const recommendations = [];
    if (electricity > 400) recommendations.push('💡 Switch to renewable energy or reduce consumption');
    if (gas > 50) recommendations.push('🔥 Improve home insulation to reduce heating needs');
    if (distance > 1000) recommendations.push('🚗 Consider carpooling or using public transportation');
    if (flights > 5) recommendations.push('✈️ Try taking fewer flights or using virtual meetings');
    if (diet === 'heavy' || diet === 'regular') recommendations.push('🥗 Try Meatless Mondays or reduce meat consumption');

    const recList = document.getElementById('recommendationsList');
    recList.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recList.appendChild(li);
    });

    document.getElementById('result').style.display = 'block';
    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Export functions for testing (if needed)
window.sustainableWebsite = {
    calculateFootprint,
    subscribeNewsletter,
    getCurrentTheme,
    announceToScreenReader
};
