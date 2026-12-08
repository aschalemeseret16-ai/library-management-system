const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

// Member profile
router.get('/profile', memberController.getProfile);
router.put('/profile', memberController.updateProfile);

// Loans
router.get('/loans', memberController.getMyLoans);
router.get('/loans/:loanId', memberController.getLoanDetails);

// Fines
router.get('/fines', memberController.getMyFines);
router.post('/fines/:fineId/pay', memberController.payFine);

// Books/Catalog
router.get('/books/search', memberController.searchBooks);
router.get('/books/:bookId', memberController.getBookDetails);
router.get('/catalog', memberController.getCatalog);

module.exports = router;
