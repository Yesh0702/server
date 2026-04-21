var express = require('express');
var passport = require('passport');
var router = express.Router();
var Account = require('../models/account');

/* GET home page. */
router.get('/', function (req, res) {
    res.render('index', { title: 'Forest App', user : req.user });
});

/* Registration Logic */
router.get('/register', function(req, res) {
    res.render('register', { title: 'Forest App Registration', message: ''});
});

router.post('/register', async function(req, res, next) {
    try {
        // 1. Create the account
        let user = await Account.register(new Account({ username: req.body.username }), req.body.password);
        
        // 2. Log the user in automatically
        req.login(user, (err) => {
            if (err) {
                console.log("Login error: " + err);
                return res.render('register', { 
                    title: 'Forest App Registration', 
                    message: 'Account created, but login failed. Please login manually.',
                    account: req.body.username 
                });
            }
            // 3. Success! Redirect to home
            res.redirect('/');
        });
    } catch (err) {
        // 4. If registration fails (e.g. user already exists)
        console.log("Registration error: " + err);
        res.render('register', { 
            title: 'Forest App Registration', 
            // We force a string here to prevent "next is not a function" rendering errors
            message: err.message || "An error occurred during registration. Please try again.", 
            account: req.body.username 
        });
    }
});

/* Login Logic */
router.get('/login', function(req, res) {
    res.render('login', { title: 'Forest App Login', message: '', user : req.user });
});

router.post('/login', passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/login',
    failureMessage: true
}));

/* Logout Logic */
router.get('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) { return next(err); }
        res.redirect('/');
    });
});

/* Ping for testing */
router.get('/ping', function(req, res){
    res.status(200).send("pong!");
});

module.exports = router;
