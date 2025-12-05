// Authentication UI
let authModal = null;

// Initialize auth system
function initAuth() {
    createAuthModal();
    updateAuthUI();

    // Add event listeners
    document.getElementById('loginBtn')?.addEventListener('click', () => showAuthModal('login'));
    document.getElementById('signupBtn')?.addEventListener('click', () => showAuthModal('signup'));
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
}

// Create authentication modal
function createAuthModal() {
    const modalHTML = `
        <div id="authModal" class="auth-modal">
            <div class="auth-modal-content">
                <span class="auth-close">&times;</span>
                
                <!-- Login Form -->
                <div id="loginForm" class="auth-form">
                    <h2>Login to Your Account</h2>
                    <form id="loginFormElement">
                        <input type="email" id="loginEmail" placeholder="Email" required>
                        <div class="password-field">
                            <input type="password" id="loginPassword" placeholder="Password" required>
                            <span class="toggle-password" data-target="loginPassword">👁️</span>
                        </div>
                        <button type="submit" class="auth-btn">Login</button>
                    </form>
                    <p class="auth-switch">
                        Don't have an account? 
                        <a href="#" id="switchToSignup">Sign up</a>
                    </p>
                </div>

                <!-- Signup Form -->
                <div id="signupForm" class="auth-form" style="display: none;">
                    <h2>Create an Account</h2>
                    <form id="signupFormElement">
                        <input type="text" id="signupName" placeholder="Full Name" required>
                        <input type="email" id="signupEmail" placeholder="Email" required>
                        <div class="password-field">
                            <input type="password" id="signupPassword" placeholder="Password" required>
                            <span class="toggle-password" data-target="signupPassword">👁️</span>
                        </div>
                        <input type="tel" id="signupPhone" placeholder="Phone (optional)">
                        <textarea id="signupAddress" placeholder="Address (optional)" rows="2"></textarea>
                        <button type="submit" class="auth-btn">Sign Up</button>
                    </form>
                    <p class="auth-switch">
                        Already have an account? 
                        <a href="#" id="switchToLogin">Login</a>
                    </p>
                </div>

                <div id="authMessage" class="auth-message"></div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Get elements
    authModal = document.getElementById('authModal');
    const closeBtn = document.querySelector('.auth-close');
    const switchToSignup = document.getElementById('switchToSignup');
    const switchToLogin = document.getElementById('switchToLogin');

    // Event listeners
    closeBtn.onclick = hideAuthModal;
    authModal.onclick = (e) => {
        if (e.target === authModal) hideAuthModal();
    };

    switchToSignup.onclick = (e) => {
        e.preventDefault();
        switchAuthForm('signup');
    };

    switchToLogin.onclick = (e) => {
        e.preventDefault();
        switchAuthForm('login');
    };

    // Password toggle functionality
    document.querySelectorAll('.toggle-password').forEach(toggle => {
        toggle.onclick = function () {
            const targetId = this.dataset.target;
            const input = document.getElementById(targetId);

            if (input.type === 'password') {
                input.type = 'text';
                this.textContent = '🙈';
            } else {
                input.type = 'password';
                this.textContent = '👁️';
            }
        };
    });

    // Form submissions
    document.getElementById('loginFormElement').onsubmit = handleLogin;
    document.getElementById('signupFormElement').onsubmit = handleSignup;
}

// Show auth modal
function showAuthModal(type = 'login') {
    authModal.style.display = 'block';
    switchAuthForm(type);
    document.getElementById('authMessage').textContent = '';
}

// Hide auth modal
function hideAuthModal() {
    authModal.style.display = 'none';
}

// Switch between login and signup forms
function switchAuthForm(type) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    if (type === 'signup') {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    } else {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    }
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const messageEl = document.getElementById('authMessage');

    try {
        messageEl.textContent = 'Logging in...';
        messageEl.className = 'auth-message';

        const data = await API.login(email, password);

        setToken(data.token);
        setCurrentUser(data.user);

        messageEl.textContent = 'Login successful!';
        messageEl.className = 'auth-message success';

        setTimeout(() => {
            hideAuthModal();
            window.location.reload();
        }, 1000);

    } catch (error) {
        messageEl.textContent = error.message;
        messageEl.className = 'auth-message error';
    }
}

// Handle signup
async function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const phone = document.getElementById('signupPhone').value;
    const address = document.getElementById('signupAddress').value;
    const messageEl = document.getElementById('authMessage');

    try {
        messageEl.textContent = 'Creating account...';
        messageEl.className = 'auth-message';

        const data = await API.register(email, password, name, phone, address);

        setToken(data.token);
        setCurrentUser(data.user);

        messageEl.textContent = 'Account created successfully!';
        messageEl.className = 'auth-message success';

        setTimeout(() => {
            hideAuthModal();
            window.location.reload();
        }, 1000);

    } catch (error) {
        messageEl.textContent = error.message;
        messageEl.className = 'auth-message error';
    }
}

// Update UI based on login status
function updateAuthUI() {
    const user = getCurrentUser();
    const header = document.querySelector('.hero-content');

    if (!header) return;

    // Remove existing auth buttons
    const existingButtons = header.querySelector('.auth-buttons');
    if (existingButtons) existingButtons.remove();

    // Create auth buttons container
    const authButtons = document.createElement('div');
    authButtons.className = 'auth-buttons';

    if (user) {
        authButtons.innerHTML = `
            <span class="user-greeting">Hello, ${user.name}!</span>
            <button id="myProfileBtn" class="auth-link-btn">My Profile</button>
            <button id="myOrdersBtn" class="auth-link-btn">My Orders</button>
            <button id="logoutBtn" class="auth-link-btn">Logout</button>
        `;
    } else {
        authButtons.innerHTML = `
            <button id="loginBtn" class="auth-link-btn">Login</button>
            <button id="signupBtn" class="auth-link-btn">Sign Up</button>
        `;
    }

    // Insert before CTA button
    const ctaButton = header.querySelector('.cta-button');
    if (ctaButton) {
        header.insertBefore(authButtons, ctaButton);
    } else {
        header.appendChild(authButtons);
    }

    // Re-attach event listeners
    document.getElementById('loginBtn')?.addEventListener('click', () => showAuthModal('login'));
    document.getElementById('signupBtn')?.addEventListener('click', () => showAuthModal('signup'));
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    document.getElementById('myOrdersBtn')?.addEventListener('click', showOrderHistory);
    document.getElementById('myProfileBtn')?.addEventListener('click', () => {
        window.location.href = 'profile.html';
    });
}

// Show order history
async function showOrderHistory() {
    try {
        const { orders } = await API.getOrders();

        let orderHTML = '<div class="order-history"><h2>Your Orders</h2>';

        if (orders.length === 0) {
            orderHTML += '<p>No orders yet</p>';
        } else {
            orders.forEach(order => {
                orderHTML += `
                    <div class="order-item">
                        <p><strong>Order #${order.id}</strong></p>
                        <p>Total: $${order.total.toFixed(2)}</p>
                        <p>Status: ${order.status}</p>
                        <p>Date: ${new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                `;
            });
        }

        orderHTML += '</div>';

        alert(orderHTML); // Simple alert for now, could be a modal
    } catch (error) {
        alert('Please login to view orders');
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initAuth);
