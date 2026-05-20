const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  createOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  markDelivered,
} = require('../controllers/orderController');

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/', protect, adminOnly, getOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/deliver', protect, adminOnly, markDelivered);

module.exports = router;

