require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');

// Auth requirements
var passport = require('passport');
var LocalStrategy = require('passport-local').Strategy;

// 1. DATABASE CONNECTION
const connectionString = process.env.MONGO_CON || 'mongodb://127.0.0.1:27017/costumeApp';
mongoose.connect(connectionString);
var db = mongoose.connection;

db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', function() {
  console.log("Connection to MongoDB succeeded");
});

// 2. ROUTERS
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var forestsRouter = require('./routes/forests'); // MATCHES forests.js
var resourceRouter = require('./routes/resource'); // MATCHES resource.js

// 3. MODEL FOR AUTH
var Account = require('./models/account');

var app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// 4. PASSPORT & SESSION CONFIGURATION
app.use(require('express-session')({
  secret: 'keyboard cat', 
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

app.use(express.static(path.join(__dirname, 'public')));

// 5. PASSPORT STRATEGY SETUP
passport.use(new LocalStrategy(Account.authenticate()));
passport.serializeUser(Account.serializeUser());
passport.deserializeUser(Account.deserializeUser());

// 6. ROUTES REGISTRATION
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/forests', forestsRouter); // Updated endpoint to /forests
app.use('/resource', resourceRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;