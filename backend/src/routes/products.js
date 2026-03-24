const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', productController.getAll);
router.get('/:slug', productController.getBySlug);

router.post(
  '/',
  authenticate,
  requireAdmin,
  [
    body('name').trim().notEmpty(),
    body('price').isFloat({ min: 0 }),
    body('stock_quantity').isInt({ min: 0 }),
  ],
  productController.create
);

router.put('/:id', authenticate, requireAdmin, productController.update);
router.delete('/:id', authenticate, requireAdmin, productController.remove);

module.exports = router;
