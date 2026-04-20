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

router.post('/register', function(req, res) {
    Account.register(new Account({ username: req.body.username }), req.body.password, function(err, user) {
        if (err) {
            console.log("Registration error: " + err);
            res.render('register', { 
                title: 'Registration', 
                message: err.message, 
                account: req.body.username 
            });
        } else {
            passport.authenticate('local')(req, res, function() {
                res.redirect('/');
            });
        }
    });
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