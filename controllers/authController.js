const User = require('../models/User');

exports.renderIndex = (req, res) => res.render('index');

exports.renderLogin = (req, res) => res.render('login', { error: null });

exports.handleLogin = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username, password });
        if (user) {
            req.session.user = user;
            if (user.role === 'provider') res.redirect('/provider/dashboard');
            else if (user.role === 'customer') res.redirect('/customer/dashboard');
            else res.redirect('/');
        } else {
            res.render('login', { error: 'Invalid username or password', username });
        }
    } catch (err) {
        console.log("Login Error:", err);
        res.render('login', { error: 'An error occurred. Please try again.', username: req.body.username });
    }
};

exports.renderRegister = (req, res) => res.render('register', { error: null });

exports.handleRegister = async (req, res) => {
    try {
        const { username, password, role, name } = req.body;
        
        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.render('register', { error: 'Username already exists', name, username, role });
        }

        const newUser = new User({ 
            username, 
            password, 
            role, 
            name 
        });
        await newUser.save();
        req.session.user = newUser;
        if (newUser.role === 'provider') res.redirect('/provider/dashboard');
        else res.redirect('/customer/dashboard');
    } catch (err) {
        console.log("Registration Error:", err);
        res.render('register', { error: 'An error occurred during registration. Please try again.', ...req.body });
    }
};

exports.handleLogout = (req, res) => {
    req.session.destroy((err) => {
        if (err) console.log(err);
        res.redirect('/');
    });
};
