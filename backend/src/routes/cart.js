const express = require('express');
const { body } = require('express-validator');
const cartController = require('../controllers/cartController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', cartController.getCart);
router.post(
  '/items',
  [body('product_id').isInt(), body('quantity').isInt({ min: 1 })],
  cartController.addItem
);
router.put('/items/:id', [body('quantity').isInt({ min: 1 })], cartController.updateItem);
router.delete('/items/:id', cartController.removeItem);
router.delete('/', cartController.clearCart);

module.exports = router;
