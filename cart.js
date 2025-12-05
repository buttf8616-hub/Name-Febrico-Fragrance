// Backend-Integrated Shopping Cart Functionality
let cart = [];
let cartSyncing = false;

// Initialize cart
async function initializeCart() {
    if (isLoggedIn()) {
        // If logged in, fetch cart from backend
        await syncCartFromBackend();
    } else {
        // If not logged in, use localStorage
        cart = JSON.parse(localStorage.getItem('cart')) || [];
    }
    updateCart();
}

// Sync cart from backend
async function syncCartFromBackend() {
    try {
        const { cartItems, total } = await API.getCart();
        cart = cartItems.map(item => ({
            id: item.id,
            productId: item.product_id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image_url: item.image_url
        }));
        cartSyncing = true;
    } catch (error) {
        console.error('Failed to sync cart:', error);
        // Fallback to localStorage
        cart = JSON.parse(localStorage.getItem('cart')) || [];
    }
}

// Update cart display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '$0.00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.productId || item.id}, ${item.quantity - 1})">-</button>
                    <span class="qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.productId || item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');

        // Calculate total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    // Save to localStorage if not using backend
    if (!isLoggedIn()) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
}

// Add to cart
async function addToCart(productId, name, price) {
    if (isLoggedIn()) {
        // Backend cart
        try {
            await API.addToCart(productId, 1);
            await syncCartFromBackend();
            updateCart();
            showNotification(`${name} added to cart!`);
        } catch (error) {
            showNotification(`Error: ${error.message}`, 'error');
        }
    } else {
        // LocalStorage cart (guest users)
        const existingItem = cart.find(item => item.productId === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id: Date.now(), productId, name, price, quantity: 1 });
        }

        updateCart();
        showNotification(`${name} added to cart!`);
    }
}

// Change quantity
async function changeQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        const item = cart.find(i => (i.productId || i.product_id) === productId);
        if (item) {
            removeFromCart(item.id);
        }
        return;
    }

    if (isLoggedIn()) {
        // Backend cart
        try {
            const item = cart.find(i => (i.productId || i.product_id) === productId);
            if (item) {
                await API.updateCartItem(item.id, newQuantity);
                await syncCartFromBackend();
                updateCart();
            }
        } catch (error) {
            console.error('Failed to update quantity:', error);
        }
    } else {
        // LocalStorage cart
        const item = cart.find(i => i.productId === productId);
        if (item) {
            item.quantity = newQuantity;
            updateCart();
        }
    }
}

// Remove from cart
async function removeFromCart(cartItemId) {
    if (isLoggedIn()) {
        // Backend cart
        try {
            await API.removeFromCart(cartItemId);
            await syncCartFromBackend();
            updateCart();
        } catch (error) {
            console.error('Failed to remove item:', error);
        }
    } else {
        // LocalStorage cart
        cart = cart.filter(item => item.id !== cartItemId);
        updateCart();
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
        notification.style.color = '#fff';
    }
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Cart sidebar toggle
const cartIcon = document.getElementById('cartIcon');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');

cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('open');
});

cartClose.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

// Close cart when clicking outside
cartSidebar.addEventListener('click', (e) => {
    if (e.target === cartSidebar) {
        cartSidebar.classList.remove('open');
    }
});

// Add to cart buttons
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        const id = parseInt(card.dataset.id);
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);

        addToCart(id, name, price);
    });
});

// Checkout button
document.querySelector('.checkout-btn').addEventListener('click', async () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    if (!isLoggedIn()) {
        alert('Please login to checkout');
        showAuthModal('login');
        return;
    }

    // Simple checkout flow
    const address = prompt('Enter shipping address:');

    if (!address) {
        return;
    }

    try {
        const { order } = await API.createOrder(address);
        alert(`Order placed successfully! Order ID: ${order.id}\nTotal: $${order.total.toFixed(2)}`);

        // Clear cart
        cart = [];
        updateCart();
        cartSidebar.classList.remove('open');
    } catch (error) {
        alert(`Checkout failed: ${error.message}`);
    }
});

// Image modal functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const captionText = document.getElementById('caption');
const closeBtn = document.getElementsByClassName('close')[0];

const productImages = document.querySelectorAll('.product-card img');
productImages.forEach(img => {
    img.style.cursor = 'pointer';
    img.onclick = function () {
        modal.style.display = 'block';
        modalImg.src = this.src;
        captionText.innerHTML = this.alt;
    }
});

closeBtn.onclick = function () {
    modal.style.display = 'none';
}

modal.onclick = function (event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        modal.style.display = 'none';
    }
});

// Initialize cart on page load
window.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for auth to initialize
    setTimeout(initializeCart, 500);
});

// Newsletter subscription
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail')?.value;

    if (!email) {
        alert('Please enter your email');
        return;
    }

    if (!email.includes('@')) {
        alert('Please enter a valid email');
        return;
    }

    // Would send to backend API
    alert(`✅ Thank you for subscribing!\n\nYou'll receive exclusive offers at:\n${email}`);
    document.getElementById('newsletterEmail').value = '';
}

