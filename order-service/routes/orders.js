const express = require('express');
const router = express.Router();
const orderController = require('../controller/order');

router.get('/', orderController.getOrders);
router.get('/:id', orderController.getOrder);
router.post('/', orderController.createOrder);
router.put('/:id/status', orderController.updateStatus);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
