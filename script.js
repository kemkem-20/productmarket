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

// ===== CART SYSTEM — Add to Cart =====
let cart = JSON.parse(localStorage.getItem('lagunaCart')) || [];

function saveCart() {
    localStorage.setItem('lagunaCart', JSON.stringify(cart));
}

document.addEventListener('DOMContentLoaded', function() {
    const addCartButtons = document.querySelectorAll('.add-cart-btn');
    addCartButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            const img = this.getAttribute('data-img');
            
            console.log('Adding to cart:', { name, price, img }); // ✅ Debug message
            
            cart.push({ 
                name: name, 
                price: price, 
                image: img 
            });
            
            saveCart();
            console.log('Cart now:', cart); // ✅ See what's saved
            
            showNotification(name + ' added to cart! ✅');
        });
    });
});

function showNotification(message) {
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <span style="background: #20603D; color: white; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:bold;">✓</span>
        <span style="flex:1; font-size:0.95rem;">${message}</span>
        <a href="cart.html" style="color:#20603D; font-size:0.85rem; font-weight:bold; text-decoration:none; white-space:nowrap;">View Cart</a>
    `;
    notification.style.cssText = 'position:fixed; top:20px; right:20px; background:white; padding:1rem 1.25rem; border-left:4px solid #20603D; border-radius:4px; box-shadow:0 4px 16px rgba(0,0,0,0.15); z-index:9999; display:flex; gap:0.75rem; align-items:center; max-width:340px;';
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 4000);
}
