const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file path
const DB_PATH = path.join(__dirname, 'database.db');

// Create and initialize database
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('✅ Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database schema
function initializeDatabase() {
    db.serialize(() => {
        // Users table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                name TEXT NOT NULL,
                phone TEXT,
                address TEXT,
                is_admin BOOLEAN DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Products table
        db.run(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                category TEXT,
                image_url TEXT,
                stock INTEGER DEFAULT 100,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Orders table
        db.run(`
            CREATE TABLE IF NOT EXISTS orders (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                total REAL NOT NULL,
                status TEXT DEFAULT 'pending',
                payment_id TEXT,
                shipping_address TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            )
        `);

        // Order items table
        db.run(`
            CREATE TABLE IF NOT EXISTS order_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                order_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                price REAL NOT NULL,
                FOREIGN KEY (order_id) REFERENCES orders(id),
                FOREIGN KEY (product_id) REFERENCES products(id)
            )
        `);

        // Cart items table
        db.run(`
            CREATE TABLE IF NOT EXISTS cart_items (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER NOT NULL,
                product_id INTEGER NOT NULL,
                quantity INTEGER NOT NULL,
                FOREIGN KEY (user_id) REFERENCES users(id),
                FOREIGN KEY (product_id) REFERENCES products(id)
            )
        `);

        console.log('✅ Database tables initialized');

        // Seed initial products
        seedProducts();
    });
}

// Seed initial products
function seedProducts() {
    const products = [
        { id: 1, name: 'Spiced Amber', description: 'A warm and inviting scent with notes of amber, cinnamon, and a hint of sandalwood.', price: 49.99, category: 'men', image_url: 'images/spiced_amber.png' },
        { id: 2, name: 'Nordic Pine', description: 'A crisp, clean scent of a forest with notes of pine needles, cedarwood, and a touch of eucalyptus.', price: 39.99, category: 'men', image_url: 'images/nordic_pine.png' },
        { id: 3, name: 'Leather & Oak', description: 'A bold and sophisticated aroma blending rich leather with earthy oak and a hint of tobacco.', price: 64.99, category: 'men', image_url: 'images/leather_oak.png' },
        { id: 4, name: 'Aqua Marine', description: 'A sharp and refreshing aquatic scent with notes of bergamot, neroli, and green tangerine.', price: 44.99, category: 'men', image_url: 'images/aqua_marine.png' },
        { id: 5, name: 'Midnight Rose', description: 'A deep, romantic fragrance with a heart of black rose, oud, and a hint of vanilla.', price: 69.99, category: 'women', image_url: 'images/midnight_rose.png' },
        { id: 6, name: 'Wild Berry', description: 'A sweet and fruity aroma with notes of raspberry, blackberry, and a hint of musk.', price: 34.99, category: 'women', image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80' },
        { id: 7, name: 'Velvet Peach', description: 'A soft, luscious scent combining juicy peach, white florals, and a touch of sweet musk.', price: 39.99, category: 'women', image_url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80' },
        { id: 8, name: 'Jasmine Bloom', description: 'An elegant and timeless floral fragrance dominated by fresh jasmine and a hint of tuberose.', price: 49.99, category: 'women', image_url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80' },
        { id: 9, name: 'Ocean Breeze', description: 'A fresh, invigorating scent with notes of sea salt, jasmine, and driftwood.', price: 44.99, category: 'unisex', image_url: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80' },
        { id: 10, name: 'Citrus Grove', description: 'A vibrant, energetic aroma bursting with lemon, mandarin, and a touch of basil.', price: 29.99, category: 'unisex', image_url: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80' },
        { id: 11, name: 'Lavender Fields', description: 'A calming and relaxing fragrance with a heart of lavender, chamomile, and a touch of vanilla.', price: 34.99, category: 'unisex', image_url: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&q=80' },
        { id: 12, name: 'Green Tea & Fig', description: 'A soothing, earthy scent combining green tea leaves with sweet fig and a hint of cedar.', price: 39.99, category: 'unisex', image_url: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80' }
    ];

    const stmt = db.prepare('INSERT OR IGNORE INTO products (id, name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?, ?)');

    products.forEach(product => {
        stmt.run(product.id, product.name, product.description, product.price, product.category, product.image_url);
    });

    stmt.finalize(() => {
        console.log('✅ Products seeded into database');
    });
}

module.exports = db;
