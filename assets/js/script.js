// Silkora Custom Scripts

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartEmptyState = document.getElementById('cart-empty-state');
const cartFooter = document.getElementById('cart-footer');
const cartTotalEl = document.getElementById('cart-total');

// State
let cart = [];

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('py-2', 'shadow-md');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.add('py-4');
        navbar.classList.remove('py-2', 'shadow-md');
    }
});

// Initialize navbar padding
if (window.scrollY <= 50) {
    navbar.classList.add('py-4');
} else {
    navbar.classList.add('py-2', 'shadow-md');
}

// --- Mobile Menu Toggle ---
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        } else {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    });
}

// --- Cart Functionality ---
function toggleCart() {
    if (cartSidebar.classList.contains('translate-x-full')) {
        // Open
        cartSidebar.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    } else {
        // Close
        cartSidebar.classList.add('translate-x-full');
        cartOverlay.classList.add('hidden');
        // Restore body scroll
        document.body.style.overflow = '';
    }
}

function addToCart(name, price, image) {
    // Check if item exists
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name,
            price,
            image,
            quantity: 1,
            id: Date.now().toString()
        });
    }

    updateCartUI();
    toggleCart(); // Automatically open cart when item added
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Pulse animation on count
    cartCount.classList.add('animate-ping', 'duration-300');
    setTimeout(() => {
         cartCount.classList.remove('animate-ping', 'duration-300');
    }, 300);

    // Update conditional rendering
    if (cart.length === 0) {
        cartEmptyState.classList.remove('hidden');
        cartItemsContainer.classList.add('hidden');
        cartFooter.classList.add('hidden');
    } else {
        cartEmptyState.classList.add('hidden');
        cartItemsContainer.classList.remove('hidden');
        cartFooter.classList.remove('hidden');

        // Render items
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-100 last:border-0 last:mb-0 last:pb-0">
                <div class="w-20 h-20 flex-shrink-0 bg-silk-bg rounded-lg overflow-hidden relative">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-serif font-bold text-silk-dark truncate">${item.name}</h4>
                    <p class="text-silk-gold font-medium mt-1">$${item.price.toFixed(2)}</p>
                    <div class="flex items-center mt-3 border border-gray-200 rounded-md w-24">
                        <button onclick="updateQuantity('${item.id}', -1)" class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-silk-dark transition-colors">-</button>
                        <span class="flex-1 text-center text-sm">${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)" class="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-silk-dark transition-colors">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart('${item.id}')" class="text-gray-400 hover:text-red-500 transition-colors p-2">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `).join('');

        // Calculate total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalEl.innerText = `$${total.toFixed(2)}`;
    }
}

// Initial render
updateCartUI();
