// Admin Dashboard JavaScript

// Check if user is admin on page load
window.addEventListener('DOMContentLoaded', () => {
    const user = getCurrentUser();

    if (!user || !user.isAdmin) {
        alert('Admin access required!');
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('adminName').textContent = user.name;

    initAdmin();
});

// Initialize admin panel
function initAdmin() {
    loadDashboard();
    setupNavigation();
    setupProductModal();
    setupLogout();
}

// Setup navigation
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item[data-section]');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            const section = item.dataset.section;

            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show section
            document.querySelectorAll('.content-section').forEach(sec => {
                sec.classList.remove('active');
            });
            document.getElementById(section).classList.add('active');

            // Update page title
            const titles = {
                dashboard: 'Dashboard',
                products: 'Products',
                orders: 'Orders',
                users: 'Users'
            };
            document.getElementById('pageTitle').textContent = titles[section];

            // Load section data
            if (section === 'dashboard') loadDashboard();
            if (section === 'products') loadProducts();
            if (section === 'orders') loadOrders();
            if (section === 'users') loadUsers();
        });
    });
}

// Load Dashboard
async function loadDashboard() {
    try {
        // This would call admin-specific endpoints
        // For now, using placeholder data
        document.getElementById('totalProducts').textContent = '12';
        document.getElementById('totalOrders').textContent = '0';
        document.getElementById('totalUsers').textContent = '0';
        document.getElementById('totalRevenue').textContent = '$0.00';

        // Load recent orders (would use admin API)
        document.getElementById('recentOrders').innerHTML = `
            <p style="padding: 2rem; text-align: center; color: #888;">
                No recent orders
            </p>
        `;
    } catch (error) {
        console.error('Failed to load dashboard:', error);
    }
}

// Load Products
async function loadProducts() {
    try {
        const { products } = await API.getProducts();

        const html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(product => `
                        <tr>
                            <td>${product.id}</td>
                            <td>${product.name}</td>
                            <td>${product.category}</td>
                            <td>$${product.price.toFixed(2)}</td>
                            <td>${product.stock || 100}</td>
                            <td class="action-buttons">
                                <button class="btn-primary btn-small" onclick="editProduct(${product.id})">Edit</button>
                                <button class="btn-danger btn-small" onclick="deleteProduct(${product.id})">Delete</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        document.getElementById('productsList').innerHTML = html;
    } catch (error) {
        document.getElementById('productsList').innerHTML = '<p style="padding: 2rem;">Failed to load products</p>';
    }
}

// Load Orders (Admin view)
async function loadOrders() {
    try {
        // This would use admin order API
        const { orders } = await API.getOrders();

        if (orders.length === 0) {
            document.getElementById('ordersList').innerHTML = '<p style="padding: 2rem; text-align: center;">No orders yet</p>';
            return;
        }

        const html = `
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(order => `
                        <tr>
                            <td>#${order.id}</td>
                            <td>${new Date(order.created_at).toLocaleDateString()}</td>
                            <td>$${order.total.toFixed(2)}</td>
                            <td><span class="status-badge status-${order.status}">${order.status}</span></td>
                            <td class="action-buttons">
                                <button class="btn-primary btn-small" onclick="viewOrder(${order.id})">View</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        document.getElementById('ordersList').innerHTML = html;
    } catch (error) {
        document.getElementById('ordersList').innerHTML = '<p style="padding: 2rem;">Failed to load orders</p>';
    }
}

// Load Users
async function loadUsers() {
    document.getElementById('usersList').innerHTML = `
        <p style="padding: 2rem; text-align: center; color: #888;">
            User management coming soon!
        </p>
    `;
}

// Setup Product Modal
function setupProductModal() {
    const modal = document.getElementById('productModal');
    const closeBtn = modal.querySelector('.modal-close');
    const cancelBtn = document.getElementById('cancelProduct');
    const addBtn = document.getElementById('addProductBtn');
    const form = document.getElementById('productForm');

    addBtn.addEventListener('click', () => {
        openProductModal();
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    cancelBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    form.addEventListener('submit', handleProductSubmit);
}

// Open Product Modal
function openProductModal(product = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('modalTitle');

    if (product) {
        title.textContent = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock || 100;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productImage').value = product.image_url;
    } else {
        title.textContent = 'Add Product';
        document.getElementById('productForm').reset();
        document.getElementById('productId').value = '';
    }

    modal.style.display = 'block';
}

// Handle Product Submit
async function handleProductSubmit(e) {
    e.preventDefault();

    const productData = {
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        category: document.getElementById('productCategory').value,
        image_url: document.getElementById('productImage').value
    };

    const productId = document.getElementById('productId').value;

    try {
        if (productId) {
            // Update product (would use admin API)
            alert('Product updated! (API integration needed)');
        } else {
            // Create product (would use admin API)
            alert('Product created! (API integration needed)');
        }

        document.getElementById('productModal').style.display = 'none';
        loadProducts();
    } catch (error) {
        alert('Failed to save product: ' + error.message);
    }
}

// Edit Product
async function editProduct(id) {
    try {
        const { product } = await API.getProduct(id);
        openProductModal(product);
    } catch (error) {
        alert('Failed to load product');
    }
}

// Delete Product
async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    try {
        // Would use admin delete API
        alert('Product deleted! (API integration needed)');
        loadProducts();
    } catch (error) {
        alert('Failed to delete product: ' + error.message);
    }
}

// View Order
function viewOrder(id) {
    alert(`Viewing order #${id} (Full view coming soon!)`);
}

// Setup Logout
function setupLogout() {
    document.getElementById('adminLogout').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
}
