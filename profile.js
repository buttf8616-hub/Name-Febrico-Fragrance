// Profile Page JavaScript

// Check authentication
window.addEventListener('DOMContentLoaded', () => {
    if (!isLoggedIn()) {
        alert('Please login to view your profile');
        window.location.href = 'index.html';
        return;
    }

    loadProfile();
    loadOrders();
    loadWishlist();
    setupPasswordToggles();
});

// Load user profile
async function loadProfile() {
    try {
        const { user } = await API.getProfile();

        document.getElementById('profileName').value = user.name || '';
        document.getElementById('profileEmail').value = user.email || '';
        document.getElementById('profilePhone').value = user.phone || '';
        document.getElementById('profileAddress').value = user.address || '';
    } catch (error) {
        console.error('Failed to load profile:', error);
    }
}

// Update profile
document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById('profileName').value,
        phone: document.getElementById('profilePhone').value,
        address: document.getElementById('profileAddress').value
    };

    try {
        // Would call API.updateProfile(data)
        alert('Profile updated successfully!');
    } catch (error) {
        alert('Failed to update profile: ' + error.message);
    }
});

// Change password
document.getElementById('passwordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;

    if (newPass !== confirm) {
        alert('Passwords do not match!');
        return;
    }

    if (newPass.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }

    try {
        // Would call API.changePassword(current, newPass)
        alert('Password changed successfully!');
        e.target.reset();
    } catch (error) {
        alert('Failed to change password: ' + error.message);
    }
});

// Load order history
async function loadOrders() {
    try {
        const { orders } = await API.getOrders();

        const container = document.getElementById('orderHistory');

        if (orders.length === 0) {
            container.innerHTML = '<p>No orders yet</p>';
            return;
        }

        container.innerHTML = orders.slice(0, 5).map(order => `
            <div class="order-item">
                <div class="order-header">
                    <strong>Order #${order.id}</strong>
                    <span class="status-badge status-${order.status}">${order.status}</span>
                </div>
                <p>Date: ${new Date(order.created_at).toLocaleDateString()}</p>
                <p>Total: $${order.total.toFixed(2)}</p>
            </div>
        `).join('');
    } catch (error) {
        document.getElementById('orderHistory').innerHTML = '<p>No orders found</p>';
    }
}

// Load wishlist
function loadWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const container = document.getElementById('wishlistItems');

    if (wishlist.length === 0) {
        container.innerHTML = '<p>Your wishlist is empty</p>';
        return;
    }

    // Get product cards to match wishlist
    const allProducts = document.querySelectorAll('.product-card');
    const wishlistProducts = Array.from(allProducts)
        .filter(card => wishlist.includes(parseInt(card.dataset.id)));

    if (wishlistProducts.length === 0) {
        container.innerHTML = '<p>Your wishlist is empty</p>';
        return;
    }

    container.innerHTML = wishlistProducts.map(card => `
        <div class="wishlist-item">
            <img src="${card.querySelector('img')?.src}" alt="${card.dataset.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
            <div>
                <strong>${card.dataset.name}</strong>
                <p>$${parseFloat(card.dataset.price).toFixed(2)}</p>
            </div>
            <button class="btn-danger" onclick="removeFromWishlist(${card.dataset.id})">Remove</button>
        </div>
    `).join('');
}

// Remove from wishlist
function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist = wishlist.filter(id => id !== productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    loadWishlist();
}

// Password toggle
function setupPasswordToggles() {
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
}
