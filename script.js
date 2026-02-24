// Smooth scrolling untuk navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validate form
    if (!name || !email || !subject || !message) {
        showNotification('Silakan isi semua field', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Email tidak valid', 'error');
        return;
    }
    
    // Here you would typically send the form data to a server
    // For now, we'll just show a success message
    showNotification('Pesan berhasil dikirim! Terima kasih telah menghubungi saya.', 'success');
    
    // Reset form
    contactForm.reset();
    
    // In a real application, you would send this data to your backend:
    /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, subject, message })
    })
    .then(response => response.json())
    .then(data => {
        showNotification('Pesan berhasil dikirim!', 'success');
        contactForm.reset();
    })
    .catch(error => {
        showNotification('Terjadi kesalahan. Coba lagi nanti.', 'error');
        console.error('Error:', error);
    });
    */
});

// Notification function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer untuk animasi saat scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Observe skill categories
document.querySelectorAll('.skill-category').forEach(category => {
    category.style.opacity = '0';
    observer.observe(category);
});

// Add fade in up animation
const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInStyle);

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 30px rgba(99, 102, 241, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Scroll to top button functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #6366f1, #3b82f6);
    border: none;
    color: white;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 10px 25px rgba(99, 102, 241, 0.4);
    font-size: 1.2rem;
`;

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', scrollToTop);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// Hover effect untuk scroll to top button
scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
});

// Counter animation untuk stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
}

// Observe stat elements
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const h3 = entry.target.querySelector('h3');
            if (h3) {
                const targetText = h3.textContent.replace('+', '').replace(/,/g, '');
                const targetNumber = parseInt(targetText);
                if (!isNaN(targetNumber)) {
                    animateCounter(h3, targetNumber);
                }
            }
            statObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.stat').forEach(stat => {
    statObserver.observe(stat);
});

// Typing effect untuk hero title (optional)
const heroTitle = document.querySelector('.hero h2');
if (heroTitle) {
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let index = 0;
    const typeText = () => {
        if (index < originalText.length) {
            heroTitle.textContent += originalText[index];
            index++;
            setTimeout(typeText, 30);
        }
    };
    
    // Start typing after page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', typeText);
    } else {
        typeText();
    }
}

// Parallax effect untuk hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollY = window.pageYOffset;
    
    if (scrollY < window.innerHeight) {
        hero.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
    }
});

// Preload images untuk performa
window.addEventListener('load', () => {
    document.querySelectorAll('img').forEach(img => {
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Parallax effect untuk hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollY = window.pageYOffset;
    
    if (scrollY < window.innerHeight) {
        hero.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
    }
});

// Preload images untuk performa
window.addEventListener('load', () => {
    document.querySelectorAll('img').forEach(img => {
        img.style.opacity = '1';
        img.style.transition = 'opacity 0.3s ease';
    });
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

// Update theme toggle icon
function updateThemeIcon() {
    const theme = htmlElement.getAttribute('data-theme');
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        themeToggle.title = 'Switch to Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        themeToggle.title = 'Switch to Dark Mode';
    }
}

updateThemeIcon();

themeToggle.addEventListener('click', () => {
    const theme = htmlElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});

// Light mode CSS
const lightModeStyle = document.createElement('style');
lightModeStyle.textContent = `
    [data-theme="light"] {
        --primary-color: #6366f1;
        --secondary-color: #3b82f6;
        --accent-color: #ec4899;
        --dark-bg: #f3f4f6;
        --light-bg: #ffffff;
        --card-bg: #e5e7eb;
        --text-primary: #1f2937;
        --text-secondary: #4b5563;
        --border-color: #d1d5db;
    }
    
    [data-theme="light"] .navbar {
        background: rgba(255, 255, 255, 0.95);
    }
    
    [data-theme="light"] body {
        background-color: var(--dark-bg);
    }
`;
document.head.appendChild(lightModeStyle);

// Cookie Notice
const cookieNotice = document.getElementById('cookieNotice');
const cookieAcceptBtn = document.querySelector('.btn-cookie-accept');

// Check if user has accepted cookies
if (!localStorage.getItem('cookieAccepted')) {
    cookieNotice.classList.add('show');
}

cookieAcceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieAccepted', 'true');
    cookieNotice.classList.remove('show');
});

// Close cookie notice after 7 seconds if not interacted
setTimeout(() => {
    if (!localStorage.getItem('cookieAccepted')) {
        cookieNotice.classList.remove('show');
    }
}, 7000);

// Smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Filter and search functionality
const searchInput = document.createElement('input');
searchInput.type = 'text';
searchInput.placeholder = 'Search projects...';
searchInput.style.cssText = `
    padding: 10px 15px;
    border-radius: 8px;
    border: 1px solid var(--border-color);
    background: rgba(99, 102, 241, 0.1);
    color: var(--text-primary);
    margin-bottom: 20px;
    display: none;
`;

// Add blur effect when scrolling
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollTop = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-parallax') || 0.5;
                element.style.transform = `translateY(${scrollTop * speed}px)`;
            });
            
            ticking = false;
        });
        ticking = true;
    }
});

// Lazy loading for images
const lazyImages = document.querySelectorAll('img[data-lazy]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.getAttribute('data-lazy');
            img.removeAttribute('data-lazy');
            observer.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Reading time calculation for blog
function calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
}

document.querySelectorAll('.blog-card').forEach(card => {
    const content = card.querySelector('.blog-content p').textContent;
    const readTime = calculateReadingTime(content);
    const timeElement = card.querySelector('.blog-time');
    if (timeElement) {
        timeElement.textContent = `${readTime} min read`;
    }
});

// Animate skill progress bars
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
            skillObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-category').forEach(category => {
    skillObserver.observe(category);
});

// Add animation to timeline
const timelineSteps = document.querySelectorAll('.process-step');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.animation = `fadeInUp 0.6s ease-out forwards`;
            }, index * 100);
            timelineObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

timelineSteps.forEach(step => {
    step.style.opacity = '0';
    timelineObserver.observe(step);
});

// Add bounce animation for pricing cards
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.animation = 'bounce 0.6s ease';
    });
});

const bounceStyle = document.createElement('style');
bounceStyle.textContent = `
    @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
`;
document.head.appendChild(bounceStyle);

// Print page functionality
function printPage() {
    window.print();
}

// Export data functionality
function exportData() {
    const data = {
        name: 'Your Name',
        projects: document.querySelectorAll('.project-card').length,
        skills: document.querySelectorAll('.skill-item').length,
        exported: new Date().toLocaleString()
    };
    
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-data.json';
    a.click();
}

// Testimonial carousel (if multiple testimonials)
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.style.display = i === index ? 'block' : 'none';
    });
}

// Auto-rotate testimonials every 5 seconds
if (testimonialCards.length > 1) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Press 'h' to go home
    if (e.key === 'h' || e.key === 'H') {
        document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
    }
    // Press 't' to toggle theme
    if (e.key === 't' || e.key === 'T') {
        themeToggle.click();
    }
    // Press 'c' to scroll to contact
    if (e.key === 'c' || e.key === 'C') {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// Performance monitoring
const perfData = window.performance.timing;
const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
console.log(`Page loaded in ${pageLoadTime}ms`);

// Add offline detection
window.addEventListener('offline', () => {
    showNotification('You are offline. Some features may not work.', 'error');
});

window.addEventListener('online', () => {
    showNotification('You are back online!', 'success');
});

// Accessibility: Add focus visible styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    *:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// Add smooth page transitions
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// FAQ Accordion Functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current item
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});

// Portfolio Filter Functionality
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        const projects = document.querySelectorAll('.project-card');
        
        projects.forEach(project => {
            if (filter === 'all' || project.getAttribute('data-category') === filter) {
                project.style.display = 'block';
                project.style.animation = 'fadeInUp 0.6s ease-out';
            } else {
                project.style.display = 'none';
            }
        });
    });
});

// Counter Animation
function countUp(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.stat-number').forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                countUp(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsSection = document.getElementById('stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Testimonial Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    if (slides[currentSlide]) {
        slides[currentSlide].classList.add('active');
    }
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide--;
        showSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
        currentSlide++;
        showSlide(currentSlide);
    });
    
    // Auto-advance slides every 5 seconds
    setInterval(() => {
        currentSlide++;
        showSlide(currentSlide);
    }, 5000);
    
    showSlide(currentSlide);
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification(`Terima kasih! Email ${email} telah didaftarkan.`, 'success');
            newsletterForm.reset();
        }
    });
}

// Search Functionality
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');
const searchResults = document.getElementById('searchResults');

// Open search with keyboard shortcut (Ctrl/Cmd + K)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchModal.classList.add('show');
        searchInput.focus();
    }
});

if (searchClose) {
    searchClose.addEventListener('click', () => {
        searchModal.classList.remove('show');
    });
}

// Close search modal on ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchModal.classList.remove('show');
    }
});

// Search functionality
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }
        
        const searchableItems = [
            ...document.querySelectorAll('.project-card h3'),
            ...document.querySelectorAll('.blog-card h3'),
            ...document.querySelectorAll('.service-card h3')
        ];
        
        const results = searchableItems.filter(item => 
            item.textContent.toLowerCase().includes(query)
        );
        
        searchResults.innerHTML = '';
        results.slice(0, 5).forEach(item => {
            const resultDiv = document.createElement('div');
            resultDiv.className = 'search-result-item';
            resultDiv.textContent = item.textContent;
            resultDiv.addEventListener('click', () => {
                item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                searchModal.classList.remove('show');
            });
            searchResults.appendChild(resultDiv);
        });
    });
}

// Timeline animation
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            }, index * 150);
            timelineObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

timelineItems.forEach(item => {
    item.style.opacity = '0';
    timelineObserver.observe(item);
});

// Service cards animation
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                    entry.target.style.opacity = '1';
                }, index * 100);
                serviceObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    serviceObserver.observe(card);
});

// Add keyboard shortcut help
console.log('%c⌨️ Keyboard Shortcuts:', 'font-size: 14px; color: #6366f1; font-weight: bold;');
console.log('%cH - Go to Home', 'color: #cbd5e1;');
console.log('%cT - Toggle Theme', 'color: #cbd5e1;');
console.log('%cC - Go to Contact', 'color: #cbd5e1;');
console.log('%cCtrl/Cmd + K - Open Search', 'color: #cbd5e1;');

// Smooth scroll polyfill check
if (!('scrollBehavior' in document.documentElement.style)) {
    console.warn('Smooth scroll not supported in this browser');
}

// Performance optimization - Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Page visibility API - pause animations when tab is not active
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.body.style.opacity = '0.5';
    } else {
        document.body.style.opacity = '1';
    }
});

// Add smooth transitions to page
window.addEventListener('beforeunload', () => {
    document.body.style.opacity = '0.5';
});

console.log('Portfolio website loaded successfully with all advanced features! 🚀');


