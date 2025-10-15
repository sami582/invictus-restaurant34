// INVICTUS RESTAURANT - Main JavaScript File
// All interactive functionality and animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initAnimations();
    initCarousels();
    initCounters();
    initScrollReveal();
    initTypewriter();
    
    // Page-specific initializations
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'menu':
            initMenuSystem();
            break;
        case 'reservation':
            initReservationForm();
            break;
        case 'gallery':
            initGallery();
            break;
        case 'contact':
            initContactForm();
            break;
    }
});

// Utility Functions
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('menu.html')) return 'menu';
    if (path.includes('reservation.html')) return 'reservation';
    if (path.includes('gallery.html')) return 'gallery';
    if (path.includes('contact.html')) return 'contact';
    if (path.includes('about.html')) return 'about';
    return 'home';
}

// Navigation System
function initNavigation() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Active page highlighting
    highlightActivePage();
}

function highlightActivePage() {
    const currentPage = getCurrentPage();
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `${currentPage}.html` || (currentPage === 'home' && href === 'home.html')) {
            link.classList.add('active', 'text-orange-600');
            link.classList.remove('text-gray-600');
        }
    });
}

// Typewriter Effect
function initTypewriter() {
    const typedElement = document.getElementById('typed-text');
    if (typedElement && typeof Typed !== 'undefined') {
        new Typed('#typed-text', {
            strings: [
                'Mediterranean Excellence',
                'Culinary Artistry',
                'Unforgettable Dining',
                'Chef Karim\'s Masterpiece'
            ],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Counter Animations
function initCounters() {
    const counters = [
        { id: 'counter-dishes', target: 24, suffix: '' },
        { id: 'counter-years', target: 8, suffix: '' },
        { id: 'counter-happy', target: 15000, suffix: '+' }
    ];
    
    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        if (element) {
            animateCounter(element, counter.target, counter.suffix);
        }
    });
}

function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format number with commas for large numbers
        const formatted = Math.floor(current).toLocaleString();
        element.textContent = formatted + suffix;
    }, 30);
}

// Scroll Reveal Animation
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Carousel Initialization
function initCarousels() {
    // Dishes carousel
    const dishesCarousel = document.getElementById('dishes-carousel');
    if (dishesCarousel && typeof Splide !== 'undefined') {
        new Splide('#dishes-carousel', {
            type: 'loop',
            perPage: 3,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 4000,
            pauseOnHover: true,
            breakpoints: {
                1024: { perPage: 2 },
                768: { perPage: 1 }
            }
        }).mount();
    }
}

// General Animations
function initAnimations() {
    // Animate floating elements
    if (typeof anime !== 'undefined') {
        anime({
            targets: '.floating',
            translateY: [-20, 20],
            duration: 3000,
            easing: 'easeInOutSine',
            direction: 'alternate',
            loop: true
        });
    }
}

// Menu System (for menu.html)
function initMenuSystem() {
    const menuItems = [
        {
            id: 1,
            name: 'Grilled Sea Bass',
            category: 'mains',
            price: 45,
            description: 'Fresh Mediterranean sea bass with seasonal vegetables and herb oil',
            image: 'resources/food-seabass.jpg',
            dietary: ['gluten-free'],
            popular: true
        },
        {
            id: 2,
            name: 'Mediterranean Pasta',
            category: 'mains',
            price: 32,
            description: 'Fresh tagliatelle with sun-dried tomatoes and basil pesto',
            image: 'resources/food-pasta.jpg',
            dietary: ['vegetarian'],
            popular: true
        },
        {
            id: 3,
            name: 'Signature Tiramisu',
            category: 'desserts',
            price: 18,
            description: 'Classic Italian dessert with our special Mediterranean twist',
            image: 'resources/food-dessert.jpg',
            dietary: ['vegetarian'],
            popular: true
        },
        {
            id: 4,
            name: 'Mediterranean Mezze',
            category: 'starters',
            price: 28,
            description: 'Selection of hummus, baba ganoush, and olives with warm pita',
            image: 'resources/interior-1.jpg',
            dietary: ['vegetarian', 'vegan'],
            popular: false
        },
        {
            id: 5,
            name: 'Lamb Tagine',
            category: 'mains',
            price: 42,
            description: 'Slow-cooked lamb with apricots, almonds, and Moroccan spices',
            image: 'resources/interior-2.jpg',
            dietary: ['gluten-free'],
            popular: true
        },
        {
            id: 6,
            name: 'Tunisian Brik',
            category: 'starters',
            price: 22,
            description: 'Traditional crispy pastry filled with egg, tuna, and capers',
            image: 'resources/chef-portrait.jpg',
            dietary: [],
            popular: false
        }
    ];
    
    const menuContainer = document.getElementById('menu-grid');
    const searchInput = document.getElementById('menu-search');
    const categoryFilters = document.querySelectorAll('.category-filter');
    const dietaryFilters = document.querySelectorAll('.dietary-filter');
    
    let filteredItems = [...menuItems];
    
    function renderMenu(items) {
        if (!menuContainer) return;
        
        menuContainer.innerHTML = items.map(item => `
            <div class="card-hover bg-white rounded-2xl shadow-lg overflow-hidden menu-item" data-category="${item.category}" data-dietary="${item.dietary.join(' ')}">
                <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="font-display text-xl font-semibold">${item.name}</h3>
                        ${item.popular ? '<span class="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">Popular</span>' : ''}
                    </div>
                    <p class="text-gray-600 mb-4 text-sm">${item.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-orange-600">${item.price} TND</span>
                        <div class="flex space-x-1">
                            ${item.dietary.map(diet => `
                                <span class="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">${diet}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add animation to new items
        if (typeof anime !== 'undefined') {
            anime({
                targets: '.menu-item',
                opacity: [0, 1],
                translateY: [30, 0],
                delay: anime.stagger(100),
                duration: 600,
                easing: 'easeOutQuart'
            });
        }
    }
    
    function filterMenu() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const activeCategory = document.querySelector('.category-filter.active')?.dataset.category || 'all';
        const activeDietary = Array.from(document.querySelectorAll('.dietary-filter:checked')).map(cb => cb.value);
        
        filteredItems = menuItems.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                                item.description.toLowerCase().includes(searchTerm);
            const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
            const matchesDietary = activeDietary.length === 0 || 
                                 activeDietary.every(diet => item.dietary.includes(diet));
            
            return matchesSearch && matchesCategory && matchesDietary;
        });
        
        renderMenu(filteredItems);
    }
    
    // Event listeners
    if (searchInput) {
        searchInput.addEventListener('input', debounce(filterMenu, 300));
    }
    
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            categoryFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            filterMenu();
        });
    });
    
    dietaryFilters.forEach(filter => {
        filter.addEventListener('change', filterMenu);
    });
    
    // Initial render
    renderMenu(menuItems);
}

// Reservation Form (for reservation.html)
function initReservationForm() {
    const form = document.getElementById('reservation-form');
    const dateInput = document.getElementById('reservation-date');
    const timeSelect = document.getElementById('reservation-time');
    const guestCount = document.getElementById('guest-count');
    
    if (!form) return;
    
    // Set minimum date to today
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        
        dateInput.addEventListener('change', updateAvailableTimes);
    }
    
    function updateAvailableTimes() {
        if (!timeSelect || !dateInput) return;
        
        const selectedDate = new Date(dateInput.value);
        const today = new Date();
        const isToday = selectedDate.toDateString() === today.toDateString();
        
        // Generate time slots
        const timeSlots = [];
        const startHour = isToday ? Math.max(12, today.getHours() + 1) : 12;
        
        for (let hour = startHour; hour <= 22; hour++) {
            for (let minute of [0, 30]) {
                const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                timeSlots.push(time);
            }
        }
        
        timeSelect.innerHTML = timeSlots.map(time => 
            `<option value="${time}">${time}</option>`
        ).join('');
    }
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateReservationForm(data)) {
            showReservationSuccess(data);
        }
    });
    
    function validateReservationForm(data) {
        const required = ['name', 'email', 'phone', 'date', 'time', 'guests'];
        const errors = [];
        
        required.forEach(field => {
            if (!data[field] || data[field].trim() === '') {
                errors.push(`${field} is required`);
            }
        });
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (data.email && !emailRegex.test(data.email)) {
            errors.push('Please enter a valid email address');
        }
        
        // Phone validation
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (data.phone && !phoneRegex.test(data.phone.replace(/\s/g, ''))) {
            errors.push('Please enter a valid phone number');
        }
        
        if (errors.length > 0) {
            showFormErrors(errors);
            return false;
        }
        
        return true;
    }
    
    function showFormErrors(errors) {
        const errorContainer = document.getElementById('form-errors');
        if (errorContainer) {
            errorContainer.innerHTML = errors.map(error => 
                `<div class="text-red-600 text-sm">${error}</div>`
            ).join('');
            errorContainer.classList.remove('hidden');
        }
    }
    
    function showReservationSuccess(data) {
        const successModal = document.createElement('div');
        successModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        successModal.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold text-gray-800 mb-4">Reservation Confirmed!</h3>
                <p class="text-gray-600 mb-6">Thank you, ${data.name}! Your reservation for ${data.guests} guests on ${data.date} at ${data.time} has been confirmed.</p>
                <p class="text-sm text-gray-500 mb-6">Confirmation details have been sent to ${data.email}</p>
                <button onclick="this.parentElement.parentElement.remove()" class="btn-primary text-white px-6 py-3 rounded-full font-semibold">
                    Close
                </button>
            </div>
        `;
        
        document.body.appendChild(successModal);
        
        // Reset form
        form.reset();
    }
}

// Gallery System (for gallery.html)
function initGallery() {
    const galleryImages = [
        { src: 'resources/food-seabass.jpg', category: 'food', caption: 'Grilled Sea Bass' },
        { src: 'resources/food-pasta.jpg', category: 'food', caption: 'Mediterranean Pasta' },
        { src: 'resources/food-dessert.jpg', category: 'food', caption: 'Signature Tiramisu' },
        { src: 'resources/interior-1.jpg', category: 'interior', caption: 'Main Dining Room' },
        { src: 'resources/interior-2.jpg', category: 'interior', caption: 'Intimate Seating' },
        { src: 'resources/chef-portrait.jpg', category: 'team', caption: 'Chef Karim M\'halla' },
        { src: 'resources/hero-bg.jpg', category: 'interior', caption: 'Restaurant Ambiance' }
    ];
    
    const galleryContainer = document.getElementById('gallery-grid');
    const categoryFilters = document.querySelectorAll('.gallery-filter');
    
    let filteredImages = [...galleryImages];
    
    function renderGallery(images) {
        if (!galleryContainer) return;
        
        galleryContainer.innerHTML = images.map((image, index) => `
            <div class="gallery-item cursor-pointer group" data-category="${image.category}" onclick="openLightbox(${index})">
                <div class="relative overflow-hidden rounded-2xl">
                    <img src="${image.src}" alt="${image.caption}" class="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300">
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                        <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>
                <p class="mt-3 text-center text-gray-600">${image.caption}</p>
            </div>
        `).join('');
    }
    
    function filterGallery(category) {
        filteredImages = category === 'all' ? galleryImages : galleryImages.filter(img => img.category === category);
        renderGallery(filteredImages);
    }
    
    // Category filter event listeners
    categoryFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            categoryFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            filterGallery(this.dataset.category);
        });
    });
    
    // Lightbox functionality
    window.openLightbox = function(index) {
        const lightbox = document.createElement('div');
        lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50';
        lightbox.onclick = function(e) {
            if (e.target === lightbox) closeLightbox();
        };
        
        const image = filteredImages[index];
        lightbox.innerHTML = `
            <div class="relative max-w-4xl max-h-full p-4">
                <img src="${image.src}" alt="${image.caption}" class="max-w-full max-h-full object-contain rounded-lg">
                <button onclick="closeLightbox()" class="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <div class="absolute bottom-2 left-2 text-white bg-black bg-opacity-50 px-3 py-1 rounded">
                    ${image.caption}
                </div>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
    };
    
    window.closeLightbox = function() {
        const lightbox = document.querySelector('.fixed.inset-0.bg-black');
        if (lightbox) {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        }
    };
    
    // Initial render
    renderGallery(galleryImages);
}

// Contact Form (for contact.html)
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Simulate form submission
        showContactSuccess();
    });
    
    function showContactSuccess() {
        const successMessage = document.createElement('div');
        successMessage.className = 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4';
        successMessage.textContent = 'Thank you for your message! We will get back to you soon.';
        
        contactForm.insertBefore(successMessage, contactForm.firstChild);
        contactForm.reset();
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('Page loaded in', performance.now(), 'ms');
});