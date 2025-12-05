const express = require('express');
const router = express.Router();
const db = require('../database');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Get all products
router.get('/', (req, res) => {
    const { category } = req.query;

    let query = 'SELECT * FROM products';
    let params = [];

    if (category) {
        query += ' WHERE category = ?';
        params.push(category);
    }

    db.all(query, params, (err, products) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json({ products });
    });
});

// Get single product
router.get('/:id', (req, res) => {
    db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, product) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json({ product });
    });
});

// Create product (admin only)
router.post('/', authenticateToken, isAdmin, (req, res) => {
    const { name, description, price, category, image_url, stock } = req.body;

    if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required' });
    }

    db.run(
        'INSERT INTO products (name, description, price, category, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)',
        [name, description, price, category, image_url, stock || 100],
        function (err) {
            if (err) {
                return res.status(500).json({ error: 'Failed to create product' });
            }

            res.status(201).json({
                message: 'Product created successfully',
                product: { id: this.lastID, name, price, category }
            });
        }
    );
});

// Update product (admin only)
router.put('/:id', authenticateToken, isAdmin, (req, res) => {
    const { name, description, price, category, image_url, stock } = req.body;

    db.run(
        'UPDATE products SET name = ?, description = ?, price = ?, category = ?, image_url = ?, stock = ? WHERE id = ?',
        [name, description, price, category, image_url, stock, req.params.id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: 'Failed to update product' });
            }

            if (this.changes === 0) {
                return res.status(404).json({ error: 'Product not found' });
            }

            res.json({ message: 'Product updated successfully' });
        }
    );
});

// Delete product (admin only)
router.delete('/:id', authenticateToken, isAdmin, (req, res) => {
    db.run('DELETE FROM products WHERE id = ?', [req.params.id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Failed to delete product' });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json({ message: 'Product deleted successfully' });
    });
});

module.exports = router;
