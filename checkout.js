// Checkout Page JavaScript

let cart = [];
let selectedPayment = 'card';

// Load cart on page load
window.addEventListener('DOMContentLoaded', () => {
    if (!isLoggedIn()) {
        alert('Please login to checkout');
        window.location.href = 'index.html';
        return;
    }

    loadCart();
    setupPaymentSwitch();
    setupCardFormatting();
});

// Load cart
async function loadCart() {
    if (isLoggedIn()) {
        try {
            const { cartItems, total } = await API.getCart();
            cart = cartItems;
            displayOrderSummary();
        } catch (error) {
            cart = JSON.parse(localStorage.getItem('cart')) || [];
            displayOrderSummary();
        }
    } else {
        cart = JSON.parse(localStorage.getItem('cart')) || [];
        displayOrderSummary();
    }
}

// Display order summary
function displayOrderSummary() {
    const container = document.getElementById('orderSummary');

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('placeOrderBtn').disabled = true;
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;

    container.innerHTML = `
        <div class="summary-items">
            ${cart.map(item => `
                <div class="summary-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('')}
        </div>
        <hr style="border-color: var(--border-color); margin: 1rem 0;">
        <div class="summary-total">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row" style="font-size: 1.3rem; font-weight: bold; color: var(--primary-color);">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
        </div>
    `;
}

// Payment method switching
function setupPaymentSwitch() {
    const paymentOptions = document.querySelectorAll('input[name="payment"]');

    paymentOptions.forEach(option => {
        option.addEventListener('change', (e) => {
            selectedPayment = e.target.value;

            // Hide all payment forms
            document.getElementById('cardPayment').style.display = 'none';
            document.getElementById('paypalPayment').style.display = 'none';
            document.getElementById('codPayment').style.display = 'none';

            // Show selected payment form
            if (selectedPayment === 'card') {
                document.getElementById('cardPayment').style.display = 'block';
            } else if (selectedPayment === 'paypal') {
                document.getElementById('paypalPayment').style.display = 'block';
            } else if (selectedPayment === 'cod') {
                document.getElementById('codPayment').style.display = 'block';
            }
        });
    });
}

// Card number formatting
function setupCardFormatting() {
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');

    cardNumber?.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });

    cardExpiry?.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}

// Place order
document.getElementById('placeOrderBtn')?.addEventListener('click', async () => {
    // Validate shipping info
    const name = document.getElementById('shipName').value;
    const phone = document.getElementById('shipPhone').value;
    const address = document.getElementById('shipAddress').value;
    const city = document.getElementById('shipCity').value;
    const postal = document.getElementById('shipPostal').value;

    if (!name || !phone || !address || !city || !postal) {
        alert('Please fill in all shipping information');
        return;
    }

    // Validate payment info
    if (selectedPayment === 'card') {
        const cardNum = document.getElementById('cardNumber').value;
        const expiry = document.getElementById('cardExpiry').value;
        const cvv = document.getElementById('cardCVV').value;
        const cardName = document.getElementById('cardName').value;

        if (!cardNum || !expiry || !cvv || !cardName) {
            alert('Please fill in all card information');
            return;
        }
    }

    const shippingAddress = `${address}, ${city}, ${postal}`;

    try {
        const { order } = await API.createOrder(shippingAddress);

        alert(`🎉 Order Placed Successfully!\n\nOrder ID: #${order.id}\nTotal: $${order.total.toFixed(2)}\nPayment: ${selectedPayment.toUpperCase()}\n\nThank you for your purchase!`);

        // Clear cart and redirect
        localStorage.removeItem('cart');
        window.location.href = 'profile.html';
    } catch (error) {
        alert('Failed to place order: ' + error.message);
    }
});
