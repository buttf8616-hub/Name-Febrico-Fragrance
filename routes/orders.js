const express = require('express');
const router = express.Router();
const db = require('../database');
const { authenticateToken, isAdmin } = require('../middleware/auth');

// Get user's orders
router.get('/', authenticateToken, (req, res) => {
    const query = `
        SELECT o.*, 
               json_group_array(
                   json_object(
                       'product_id', oi.product_id,
                       'name', p.name,
                       'quantity', oi.quantity,
                       'price', oi.price
                   )
               ) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE o.user_id = ?
        GROUP BY o.id
        ORDER BY o.created_at DESC
    `;

    db.all(query, [req.user.id], (err, orders) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }

        // Parse JSON items
        orders = orders.map(order => ({
            ...order,
            items: JSON.parse(order.items)
        }));

        res.json({ orders });
    });
});

// Get single order
router.get('/:id', authenticateToken, (req, res) => {
    const query = `
        SELECT o.*, 
               json_group_array(
                   json_object(
                       'product_id', oi.product_id,
                       'name', p.name,
                       'quantity', oi.quantity,
                       'price', oi.price
                   )
               ) as items
        FROM orders o
        LEFT JOIN order_items oi ON o.id = oi.order_id
        LEFT JOIN products p ON oi.product_id = p.id
        WHERE o.id = ? AND o.user_id = ?
        GROUP BY o.id
    `;

    db.get(query, [req.params.id, req.user.id], (err, order) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        order.items = JSON.parse(order.items);
        res.json({ order });
    });
});

// Create order (checkout)
router.post('/', authenticateToken, (req, res) => {
    const { shipping_address } = req.body;

    if (!shipping_address) {
        return res.status(400).json({ error: 'Shipping address is required' });
    }

    // Get cart items
    const cartQuery = `
        SELECT ci.*, p.price
        FROM cart_items ci
        JOIN products p ON ci.product_id = p.id
        WHERE ci.user_id = ?
    `;

    db.all(cartQuery, [req.user.id], (err, cartItems) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        if (cartItems.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }

        // Calculate total
        const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Create order
        db.run(
            'INSERT INTO orders (user_id, total, shipping_address) VALUES (?, ?, ?)',
            [req.user.id, total, shipping_address],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: 'Failed to create order' });
                }

                const orderId = this.lastID;

                // Insert order items
                const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');

                cartItems.forEach(item => {
                    stmt.run(orderId, item.product_id, item.quantity, item.price);
                });

                stmt.finalize((err) => {
                    if (err) {
                        return res.status(500).json({ error: 'Failed to create order items' });
                    }

                    // Clear cart
                    db.run('DELETE FROM cart_items WHERE user_id = ?', [req.user.id], (err) => {
                        if (err) {
                            console.error('Failed to clear cart:', err);
                        }

                        res.status(201).json({
                            message: 'Order created successfully',
                            order: { id: orderId, total, status: 'pending' }
                        });
                    });
                });
            }
        );
    });
});

// Admin: Get all orders
router.get('/admin/all', authenticateToken, isAdmin, (req, res) => {
    const query = `
        SELECT o.*, u.email, u.name
        FROM orders o
        JOIN users u ON o.user_id = u.id
        ORDER BY o.created_at DESC
    `;

    db.all(query, [], (err, orders) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        res.json({ orders });
    });
});

// Admin: Update order status
router.put('/:id/status', authenticateToken, isAdmin, (req, res) => {
    const { status } = req.body;

    const validStatuses = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
    }

    db.run(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, req.params.id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: 'Failed to update order' });
            }

            if (this.changes === 0) {
                return res.status(404).json({ error: 'Order not found' });
            }

            res.json({ message: 'Order status updated successfully' });
        }
    );
});

module.exports = router;
