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

