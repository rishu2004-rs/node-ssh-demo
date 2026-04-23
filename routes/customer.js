const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

const isCustomer = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'customer') return next();
    res.redirect('/login');
};

router.get('/dashboard', isCustomer, customerController.getDashboard);
router.get('/book/:serviceId', isCustomer, customerController.getBookingPage);
router.post('/book/:serviceId', isCustomer, customerController.createBooking);

module.exports = router;
 