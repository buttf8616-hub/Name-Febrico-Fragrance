// Search, Filter, and Wishlist Functionality

// Wishlist management
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Initialize Phase 8 features
function initPhase8Features() {
    setupSearch();
    setupFilters();
    setupPriceFilter();
    setupWishlist();
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');

    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        filterProducts(query, getCurrentCategory(), getCurrentPriceLimit());
    });
}

// Category filters
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.dataset.category;
            filterProducts(getSearchQuery(), category, getCurrentPriceLimit());
        });
    });
}

// Price filter
function setupPriceFilter() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    priceRange?.addEventListener('input', (e) => {
        const value = e.target.value;
        priceValue.textContent = `$0-$${value}`;
        filterProducts(getSearchQuery(), getCurrentCategory(), value);
    });
}

// Filter products based on search, category, and price
function filterProducts(searchQuery, category, maxPrice) {
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        const name = card.dataset.name.toLowerCase();
        const price = parseFloat(card.dataset.price);
        const productCategory = card.dataset.category;

        const matchesSearch = !searchQuery || name.includes(searchQuery);
        const matchesCategory = category === 'all' || productCategory === category;
        const matchesPrice = price <= maxPrice;

        if (matchesSearch && matchesCategory && matchesPrice) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s';
        } else {
            card.style.display = 'none';
        }
    });

    // Update category titles visibility
    updateCategoryVisibility();
}

// Update category title visibility
function updateCategoryVisibility() {
    const categories = ['men', 'women', 'unisex'];

    categories.forEach(cat => {
        const grid = document.querySelector(`.product-grid-${cat}`);
        const title = grid?.previousElementSibling;
        const visibleCards = grid?.querySelectorAll('.product-card[style*="display: block"], .product-card:not([style*="display: none"])');

        if (title && visibleCards) {
            title.style.display = visibleCards.length > 0 ? 'block' : 'none';
        }
    });
}

// Wishlist functionality
function setupWishlist() {
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');

    wishlistBtns.forEach(btn => {
        const productId = parseInt(btn.dataset.id);

        // Set initial state
        if (wishlist.includes(productId)) {
            btn.textContent = '❤️';
            btn.classList.add('active');
        }

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleWishlist(productId, btn);
        });
    });

    updateWishlistUI();
}

// Toggle wishlist
function toggleWishlist(productId, btn) {
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        btn.textContent = '♡';
        btn.classList.remove('active');
        showNotification('Removed from wishlist', 'error');
    } else {
        wishlist.push(productId);
        btn.textContent = '❤️';
        btn.classList.add('active');
        showNotification('Added to wishlist!');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
}

// Update wishlist UI
function updateWishlistUI() {
    // Could add wishlist count badge in header
    const wishlistCount = wishlist.length;
    console.log(`Wishlist items: ${wishlistCount}`);
}

// Helper functions
function getSearchQuery() {
    return document.getElementById('searchInput')?.value.toLowerCase() || '';
}

function getCurrentCategory() {
    return document.querySelector('.filter-btn.active')?.dataset.category || 'all';
}

function getCurrentPriceLimit() {
    return document.getElementById('priceRange')?.value || 100;
}

// View wishlist
function viewWishlist() {
    if (wishlist.length === 0) {
        alert('Your wishlist is empty!');
        return;
    }

    const wishlistProducts = Array.from(document.querySelectorAll('.product-card'))
        .filter(card => wishlist.includes(parseInt(card.dataset.id)))
        .map(card => `• ${card.dataset.name} - $${card.dataset.price}`)
        .join('\n');

    alert(`Your Wishlist (${wishlist.length} items):\n\n${wishlistProducts}`);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    // Wait for other scripts to load
    setTimeout(() => {
        initPhase8Features();
    }, 100);
});
