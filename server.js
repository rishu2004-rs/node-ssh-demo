require('dotenv').config();
const dns = require('node:dns');
// Set DNS servers to Google/Cloudflare to resolve SRV record issues
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const mongoose = require('mongoose');

const session = require('express-session');

const app = express();

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'bookingbee-secret-key-12345',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }
}));

// DB config
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Middleware
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));
// app.use(express.static('public'));

// Global vars for templates
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/provider', require('./routes/provider'));
app.use('/customer', require('./routes/customer'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
