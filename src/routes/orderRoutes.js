const express = require('express');
const { createOrder, getOrders, getOrder, createPaymentOrderController, verifyPaymentController } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *   get:
 *     summary: Get user order history
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 */
router.route('/').post(protect, createOrder).get(protect, getOrders);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 */
router.get('/:id', protect, getOrder);

/**
 * @swagger
 * /api/orders/payment/create:
 *   post:
 *     summary: Create payment order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 */
router.post('/payment/create', protect, createPaymentOrderController);

/**
 * @swagger
 * /api/orders/payment/verify:
 *   post:
 *     summary: Verify payment
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 */
router.post('/payment/verify', protect, verifyPaymentController);

module.exports = router;