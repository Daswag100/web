// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            const navLinks = document.getElementById('navLinks');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-content')) {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    }
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Active navigation link based on scroll position
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
});

// Search tabs functionality
const searchTabs = document.querySelectorAll('.search-tab');

searchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        searchTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// Property filter functionality
const filterBtns = document.querySelectorAll('.filter-btn');
const propertyCards = document.querySelectorAll('.property-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter properties with animation
        propertyCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                card.style.animation = 'fadeInUp 0.6s ease-out';
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.animation = '';
                }, 600);
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Property favorite toggle
const favoriteBtns = document.querySelectorAll('.property-favorite');

favoriteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const svg = btn.querySelector('svg');

        if (svg.style.fill === 'currentColor') {
            svg.style.fill = 'none';
            btn.style.background = 'white';
        } else {
            svg.style.fill = 'currentColor';
            svg.style.stroke = '#e74c3c';
            btn.style.background = '#fff5f5';
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out';
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe property cards
propertyCards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Observe feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Observe stat cards
const statCards = document.querySelectorAll('.stat-card');
statCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.animationDelay = `${index * 0.1}s`;
    observer.observe(card);
});

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    const isCurrency = element.textContent.includes('$');
    const suffix = isCurrency ? '' : '+';

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = isCurrency ? `$${formatNumber(target)}${suffix}` : `${Math.ceil(target)}${suffix}`;
            clearInterval(timer);
        } else {
            element.textContent = isCurrency ? `$${formatNumber(Math.ceil(current))}${suffix}` : `${Math.ceil(current)}${suffix}`;
        }
    }, 16);
};

const formatNumber = (num) => {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num;
};

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                let target;

                if (text.includes('$')) {
                    target = 2500000000;
                } else if (text.includes('1,200')) {
                    target = 1200;
                } else if (text.includes('850')) {
                    target = 850;
                } else if (text.includes('15')) {
                    target = 15;
                }

                if (target) {
                    stat.textContent = '0';
                    setTimeout(() => animateCounter(stat, target), 200);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Property card click handler
propertyCards.forEach(card => {
    const viewDetailsBtn = card.querySelector('.btn-property');

    viewDetailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const propertyTitle = card.querySelector('.property-title').textContent;
        showPropertyModal(card);
    });
});

// Property modal (simple alert for now - can be enhanced)
function showPropertyModal(card) {
    const title = card.querySelector('.property-title').textContent;
    const price = card.querySelector('.property-price').textContent;
    const location = card.querySelector('.property-location').textContent.trim();

    // In a real application, this would open a detailed modal
    console.log('Property Details:', { title, price, location });
    alert(`Property: ${title}\nPrice: ${price}\nLocation: ${location}\n\nThis would open a detailed property view in a production application.`);
}

// Form validation for search
const searchForm = document.querySelector('.search-form');
const searchBtn = document.querySelector('.btn-search');

searchBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const inputs = searchForm.querySelectorAll('.search-input');
    const values = Array.from(inputs).map(input => input.value);

    // Simple validation
    if (values.some(val => val && val !== 'Property Type' && val !== 'Price Range')) {
        console.log('Search values:', values);
        // In a real application, this would trigger a search
        showSearchResults(values);
    } else {
        alert('Please fill in at least one search field');
    }
});

function showSearchResults(values) {
    // Simulate search functionality
    console.log('Searching with criteria:', values);
    alert('Search functionality activated!\n\nIn a production application, this would filter properties based on your criteria.');
}

// CTA buttons
const ctaButtons = document.querySelectorAll('.cta-section .btn');
ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.textContent.includes('Get Started')) {
            alert('Welcome! In a production application, this would start the onboarding process.');
        } else if (btn.textContent.includes('Contact')) {
            // Scroll to contact section
            const contactSection = document.querySelector('#contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});

// Load more properties
const loadMoreBtn = document.querySelector('.load-more-section .btn');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        // Simulate loading more properties
        loadMoreBtn.textContent = 'Loading...';
        loadMoreBtn.disabled = true;

        setTimeout(() => {
            loadMoreBtn.textContent = 'Load More Properties';
            loadMoreBtn.disabled = false;
            alert('In a production application, this would load additional properties from the database.');
        }, 1000);
    });
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// Add smooth reveal animation to sections
const revealSections = document.querySelectorAll('.properties-section, .features-section, .cta-section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    revealObserver.observe(section);
});

// Enhanced hover effect for property cards
propertyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('.property-image img');
    images.forEach(img => imageObserver.observe(img));
}

// Add loading state
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Initialize all animations
    setTimeout(() => {
        document.querySelectorAll('[style*="opacity: 0"]').forEach(el => {
            el.style.transition = 'opacity 0.6s ease-out';
        });
    }, 100);
});

console.log('LuxeEstate - Real Estate Website initialized successfully!');
