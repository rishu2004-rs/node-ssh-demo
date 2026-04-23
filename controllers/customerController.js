const Service = require('../models/Service');
const Booking = require('../models/Booking');

exports.getDashboard = async (req, res) => {
    const services = await Service.find().populate('provider');
    const bookings = await Booking.find({ customer: req.session.user._id }).populate('service provider');
    res.render('customer/dashboard', { services, bookings });
};

exports.getBookingPage = async (req, res) => {
    const service = await Service.findById(req.params.serviceId).populate('provider');
    res.render('customer/book', { service });
};

exports.createBooking = async (req, res) => {
    const service = await Service.findById(req.params.serviceId);
    const newBooking = new Booking({
        service: service._id,
        customer: req.session.user._id,
        provider: service.provider,
        date: req.body.date,
        status: 'pending'
    });
    await newBooking.save();
    res.redirect('/customer/dashboard');
};
