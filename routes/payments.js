// Payment Routes - Stripe Integration
const express = require('express');
const router = express.Router();
const db = require('../database');
const { authenticateToken } = require('../middleware/auth');

// In production, use Stripe from environment
// const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Demo payment - Create payment intent
router.post('/create-payment-intent', authenticateToken, async (req, res) => {
    try {
        const { amount, currency = 'usd' } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ error: 'Invalid amount' });
        }

        // In production, create real Stripe payment intent:
        // const paymentIntent = await stripe.paymentIntents.create({
        //     amount: Math.round(amount * 100), // Convert to cents
        //     currency: currency,
        //     metadata: { userId: req.user.userId }
        // });

        // Demo response for development
        const demoPaymentIntent = {
            id: 'pi_demo_' + Date.now(),
            client_secret: 'demo_secret_' + Math.random().toString(36).substring(7),
            amount: amount,
            currency: currency,
            status: 'requires_payment_method'
        };

        res.json({
            clientSecret: demoPaymentIntent.client_secret,
            paymentIntentId: demoPaymentIntent.id
        });
    } catch (error) {
        console.error('Payment intent creation failed:', error);
        res.status(500).json({ error: 'Failed to create payment intent' });
    }
});

// Confirm payment
router.post('/confirm-payment', authenticateToken, async (req, res) => {
    try {
        const { paymentIntentId, orderId } = req.body;

        if (!paymentIntentId || !orderId) {
            return res.status(400).json({ error: 'Missing payment details' });
        }

        // In production, verify payment with Stripe:
        // const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
        // if (paymentIntent.status !== 'succeeded') {
        //     return res.status(400).json({ error: 'Payment not completed' });
        // }

        // Update order status to paid
        db.run(
            'UPDATE orders SET status = ?, payment_id = ? WHERE id = ? AND user_id = ?',
            ['paid', paymentIntentId, orderId, req.user.userId],
            function (err) {
                if (err) {
                    return res.status(500).json({ error: 'Failed to update order' });
                }

                if (this.changes === 0) {
                    return res.status(404).json({ error: 'Order not found' });
                }

                res.json({
                    success: true,
                    message: 'Payment confirmed successfully',
                    orderId: orderId
                });
            }
        );
    } catch (error) {
        console.error('Payment confirmation failed:', error);
        res.status(500).json({ error: 'Failed to confirm payment' });
    }
});

// Get payment status
router.get('/payment-status/:paymentId', authenticateToken, (req, res) => {
    const { paymentId } = req.params;

    // In production, check with Stripe:
    // const paymentIntent = await stripe.paymentIntents.retrieve(paymentId);

    // Demo response
    res.json({
        paymentId: paymentId,
        status: 'succeeded',
        amount: 99.99,
        currency: 'usd',
        created: Date.now()
    });
});

// Stripe webhook handler (for production)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];

    try {
        // In production, verify webhook signature:
        // const event = stripe.webhooks.constructEvent(
        //     req.body,
        //     sig,
        //     process.env.STRIPE_WEBHOOK_SECRET
        // );

        // Handle different event types
        // switch (event.type) {
        //     case 'payment_intent.succeeded':
        //         // Payment succeeded
        //         break;
        //     case 'payment_intent.payment_failed':
        //         // Payment failed
        //         break;
        // }

        res.json({ received: true });
    } catch (error) {
        console.error('Webhook error:', error);
        res.status(400).send(`Webhook Error: ${error.message}`);
    }
});

// Process refund
router.post('/refund', authenticateToken, async (req, res) => {
    try {
        const { paymentId, amount, reason } = req.body;

        // In production, create refund with Stripe:
        // const refund = await stripe.refunds.create({
        //     payment_intent: paymentId,
        //     amount: amount ? Math.round(amount * 100) : undefined,
        //     reason: reason || 'requested_by_customer'
        // });

        res.json({
            success: true,
            message: 'Refund processed successfully',
            refundId: 'ref_demo_' + Date.now()
        });
    } catch (error) {
        console.error('Refund failed:', error);
        res.status(500).json({ error: 'Failed to process refund' });
    }
});

module.exports = router;
