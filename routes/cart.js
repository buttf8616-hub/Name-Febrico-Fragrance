const express = require('express');
const router = express.Router();
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

// Get user's cart
router.get('/', authenticateToken, (req, res) => {
    const query = `
        SELECT ci.id, ci.quantity, p.id as product_id, p.name, p.price, p.image_url
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.user_id = ?
    `;

    db.all(query, [req.user.id], (err, cartItems) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        res.json({ cartItems, total });
    });
});

// Add item to cart
router.post('/', authenticateToken, (req, res) => {
    const { product_id, quantity } = req.body;

    if (!product_id || !quantity) {
        return res.status(400).json({ error: 'Product ID and quantity are required' });
    }

    // Check if item already in cart
    db.get(
        'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?',
        [req.user.id, product_id],
        (err, existingItem) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }

            if (existingItem) {
                // Update quantity
                db.run(
                    'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
                    [quantity, existingItem.id],
                    function (err) {
                        if (err) {
                            return res.status(500).json({ error: 'Failed to update cart' });
                        }
                        res.json({ message: 'Cart updated successfully' });
                    }
                );
            } else {
                // Add new item
                db.run(
                    'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
                    [req.user.id, product_id, quantity],
                    function (err) {
                        if (err) {
                            return res.status(500).json({ error: 'Failed to add to cart' });
                        }
                        res.status(201).json({ message: 'Added to cart successfully', id: this.lastID });
                    }
                );
            }
        }
    );
});

// Update cart item quantity
router.put('/:id', authenticateToken, (req, res) => {
    const { quantity } = req.body;

    if (!quantity || quantity < 1) {
        return res.status(400).json({ error: 'Valid quantity required' });
    }

    db.run(
        'UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?',
        [quantity, req.params.id, req.user.id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: 'Failed to update cart' });
            }

            if (this.changes === 0) {
                return res.status(404).json({ error: 'Cart item not found' });
            }

            res.json({ message: 'Cart updated successfully' });
        }
    );
});

// Remove item from cart
router.delete('/:id', authenticateToken, (req, res) => {
    db.run(
        'DELETE FROM cart_items WHERE id = ? AND user_id = ?',
        [req.params.id, req.user.id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: 'Failed to remove from cart' });
            }

            if (this.changes === 0) {
                return res.status(404).json({ error: 'Cart item not found' });
            }

            res.json({ message: 'Removed from cart successfully' });
        }
    );
});

// Clear cart
router.delete('/', authenticateToken, (req, res) => {
    db.run('DELETE FROM cart_items WHERE user_id = ?', [req.user.id], function (err) {
        if (err) {
            return res.status(500).json({ error: 'Failed to clear cart' });
        }

        res.json({ message: 'Cart cleared successfully' });
    });
});

module.exports = router;
