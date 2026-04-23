const Service = require('../models/Service');
const Booking = require('../models/Booking');

exports.getDashboard = async (req, res) => {
    const services = await Service.find({ provider: req.session.user._id });
    const bookings = await Booking.find({ provider: req.session.user._id }).populate('service customer');
    res.render('provider/dashboard', { services, bookings });
};

exports.addService = async (req, res) => {
    const newService = new Service({
        ...req.body,
        provider: req.session.user._id
    });
    await newService.save();
    res.redirect('/provider/dashboard');
};

exports.updateBookingStatus = async (req, res) => {
    await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status });
    res.redirect('/provider/dashboard');
};
