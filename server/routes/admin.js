const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const roleMiddleware = require('../middleware/roleMiddleware');

// All admin routes require admin role
router.use(roleMiddleware('admin'));

// Statistics
router.get('/statistics', adminController.getStatistics);

// User Management
router.get('/users', adminController.getAllUsers);
router.get('/users/:id', adminController.getUserById);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);
router.patch('/users/:id/deactivate', adminController.deactivateUser);

// Reports
router.get('/reports/loans', adminController.getLoansReport);
router.get('/reports/fines', adminController.getFinesReport);
router.get('/reports/members', adminController.getMembersReport);

// Fine Management
router.get('/fines', adminController.getAllFines);
router.patch('/fines/:fineId/waive', adminController.waiveFine);

module.exports = router;
