const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');
const roleMiddleware = require('../middleware/roleMiddleware');

// All staff routes require staff or admin role
router.use(roleMiddleware('admin', 'staff'));

// Checkout/Return operations
router.post('/checkout', staffController.checkoutBook);
router.patch('/:loanId/return', staffController.returnBook);

// Member search
router.get('/members/search', staffController.searchMembers);

module.exports = router;
