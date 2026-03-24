const express = require('express');
const { body } = require('express-validator');
const categoryController = require('../controllers/categoryController');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', categoryController.getAll);
router.post(
  '/',
  authenticate,
  requireAdmin,
  [body('name').trim().notEmpty()],
  categoryController.create
);

module.exports = router;
