const express = require('express');
const router = express.Router();
const providerController = require('../controllers/providerController');

const isProvider = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'provider') return next();
    res.redirect('/login');
};

router.get('/dashboard', isProvider, providerController.getDashboard);
router.post('/services', isProvider, providerController.addService);
router.post('/bookings/:id/status', isProvider, providerController.updateBookingStatus);

module.exports = router;
