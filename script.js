// ===== LOGIN =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Welcome! Redirecting...');
        window.location.href = 'dashboard.html';
    });
}

// ===== SIGNUP =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Account created!');
        window.location.href = 'index.html';
    });
}

// ===== ACCOUNT DROPDOWN MENU — WORKS ON ALL PAGES =====
document.addEventListener('DOMContentLoaded', function() {
    const accountBtn = document.getElementById('accountBtn');
    const accountMenu = document.getElementById('accountMenu');

    // Only run if both elements exist on the page
    if (accountBtn && accountMenu) {
        // Toggle when clicking the button
        accountBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            accountMenu.classList.toggle('show');
        });

        // Close when clicking anywhere else
        document.addEventListener('click', function(e) {
            if (!accountBtn.contains(e.target) && !accountMenu.contains(e.target)) {
                accountMenu.classList.remove('show');
            }
        });

        // Stop menu from closing when clicking inside it
        accountMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

});
// ===== SHOW / HIDE PASSWORD TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const showPassBtn = document.getElementById('showPassBtn');
    const passwordInput = document.getElementById('password');

    if (showPassBtn && passwordInput) {
        showPassBtn.addEventListener('click', function() {
            // Toggle password visibility
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            // Update button text
            this.textContent = type === 'password' ? '👁️ Show' : '🙈 Hide';
        });
    }
});

// ===== CART SYSTEM =====

// Get cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem('lagunaCart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('lagunaCart', JSON.stringify(cart));
}

// Add product to cart
document.addEventListener('DOMContentLoaded', function() {
    const addCartButtons = document.querySelectorAll('.add-cart-btn');
    
    addCartButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            const img = this.getAttribute('data-img');
            
            // Add item to cart array
            cart.push({
                name: name,
                price: price,
                image: img,
                quantity: 1
            });
            
            saveCart();
            
            // Show notification
            showNotification(name + ' added to cart! ✅');
        });
    });
});

// Show toast notification
function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <span class="check-icon">✓</span>
        <span class="notification-text">${message}</span>
        <a href="cart.html" class="view-cart-link">View Cart</a>
    `;
    document.body.appendChild(notification);
    
    // Auto hide after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}
