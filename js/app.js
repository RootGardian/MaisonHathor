/* Core Logic for Maison Hathor */

document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.querySelector('i').classList.toggle('fa-bars');
            mobileMenuBtn.querySelector('i').classList.toggle('fa-times');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            });
        });
    }

    // Initialize Cart Count
    updateCartCount();

    // Fade-in elements on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.glass').forEach(el => observer.observe(el));

    // Handle Category Filter from URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('cat');
    if (category && window.location.pathname.includes('shop.html')) {
        filterByCategory(category);
    }
});

// Product Image Switcher
function changeProductImage(src, element) {
    const mainImg = document.getElementById('main-product-img');
    if (mainImg) {
        mainImg.style.opacity = '0';
        setTimeout(() => {
            mainImg.src = src;
            mainImg.style.opacity = '1';
        }, 300);
    }
    
    // Highlight active thumbnail
    const thumbs = element.parentElement.querySelectorAll('div');
    thumbs.forEach(t => t.style.borderColor = 'transparent');
    element.style.borderColor = 'var(--primary-gold)';
}

// Simple Search Overlay
function toggleSearch() {
    let searchOverlay = document.getElementById('search-overlay');
    if (!searchOverlay) {
        searchOverlay = document.createElement('div');
        searchOverlay.id = 'search-overlay';
        searchOverlay.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(10, 10, 10, 0.95); z-index: 3000;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
            opacity: 0; transition: opacity 0.3s; pointer-events: none;
        `;
        searchOverlay.innerHTML = `
            <div style="width: 80%; max-width: 600px; position: relative;">
                <input type="text" placeholder="Rechercher une pièce..." style="width: 100%; background: transparent; border: none; border-bottom: 2px solid var(--primary-gold); font-size: 2rem; color: white; padding: 10px; outline: none;">
                <i class="fas fa-times" onclick="toggleSearch()" style="position: absolute; right: 0; top: 10px; font-size: 1.5rem; color: var(--text-grey); cursor: pointer;"></i>
            </div>
            <p style="margin-top: 2rem; color: var(--text-grey);">Appuyez sur Entrée pour rechercher</p>
        `;
        document.body.appendChild(searchOverlay);
    }

    const isOpen = searchOverlay.style.opacity === '1';
    searchOverlay.style.opacity = isOpen ? '0' : '1';
    searchOverlay.style.pointerEvents = isOpen ? 'none' : 'auto';
    if (!isOpen) searchOverlay.querySelector('input').focus();
}

// Category Filtering logic (Simulated)
function filterByCategory(category) {
    console.log("Filtering by:", category);
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        const desc = card.querySelector('p').innerText.toLowerCase();
        if (category === 'toutes' || title.includes(category.slice(0, -1)) || desc.includes(category.slice(0, -1))) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Cart Functions
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('hathor_cart')) || [];
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('hathor_cart')) || [];
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('hathor_cart', JSON.stringify(cart));
    updateCartCount();
    
    // Simple feedback
    showToast(`${product.name} ajouté au panier`);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: var(--primary-gold);
        color: var(--bg-black);
        padding: 1rem 2rem;
        border-radius: 5px;
        font-weight: 600;
        z-index: 2000;
        animation: fadeIn 0.3s ease-out;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}
