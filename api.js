// API Base URL
const API_URL = 'http://localhost:3000/api';

// Get auth token
function getToken() {
    return localStorage.getItem('token');
}

// Set auth token
function setToken(token) {
    localStorage.setItem('token', token);
}

// Remove auth token
function removeToken() {
    localStorage.removeItem('token');
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Set current user
function setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

// API Helper Functions
const API = {
    // Authentication
    async register(email, password, name) {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });
        return handleResponse(response);
    },

    async login(email, password) {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        return handleResponse(response);
    },

    async getProfile() {
        const response = await fetch(`${API_URL}/auth/me`, {
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    },

    // Products
    async getProducts() {
        const response = await fetch(`${API_URL}/products`);
        return handleResponse(response);
    },

    async getProduct(id) {
        const response = await fetch(`${API_URL}/products/${id}`);
        return handleResponse(response);
    },

    // Cart
    async getCart() {
        const response = await fetch(`${API_URL}/cart`, {
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    },

    async addToCart(productId, quantity = 1) {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ product_id: productId, quantity })
        });
        return handleResponse(response);
    },

    async updateCartItem(id, quantity) {
        const response = await fetch(`${API_URL}/cart/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ quantity })
        });
        return handleResponse(response);
    },

    async removeFromCart(id) {
        const response = await fetch(`${API_URL}/cart/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    },

    async clearCart() {
        const response = await fetch(`${API_URL}/cart`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    },

    // Orders
    async createOrder(shippingAddress) {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ shipping_address: shippingAddress })
        });
        return handleResponse(response);
    },

    async getOrders() {
        const response = await fetch(`${API_URL}/orders`, {
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    },

    async getOrder(id) {
        const response = await fetch(`${API_URL}/orders/${id}`, {
            headers: { 'Authorization': `Bearer ${getToken()}` }
        });
        return handleResponse(response);
    }
};

// Handle API responses
async function handleResponse(response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'API request failed');
    }

    return data;
}

// Check if user is logged in
function isLoggedIn() {
    return !!getToken();
}

// Logout
function logout() {
    removeToken();
    localStorage.removeItem('user');
    localStorage.removeItem('cart'); // Clear old localStorage cart
    window.location.reload();
}
