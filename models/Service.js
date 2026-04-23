const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
    title: String,
    description: String,
    price: Number,
    duration: Number, // in minutes
    provider: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});

module.exports = mongoose.model('Service', ServiceSchema);
