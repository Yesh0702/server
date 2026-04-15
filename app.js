// 1. LOAD ENVIRONMENT VARIABLES FIRST
require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');

var passport = require('passport');
var LocalStrategy = require('passport-local').Strategy;

// 2. IMPORT ROUTERS
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var electronicsRouter = require('./routes/electronics');
var gridRouter = require('./routes/grid');
var pickRouter = require('./routes/pick');
var resourceRouter = require('./routes/resource'); // Ensure this file exists in /routes
var forestsRouter = require('./routes/forests'); // Ensure the filename matches exactly

// 3. DATABASE CONNECTION SETUP
const connectionString = process.env.MONGO_CON;
if (!connectionString) {
    console.error("ERROR: MONGO_CON is not defined in the .env file.");
}

mongoose.connect(connectionString);

var db = mongoose.connection;

// Bind connection to error/success events
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once("open", function () {
    console.log("Connection to DB succeeded");
});

// 4. IMPORT MODEL AND SEEDING LOGIC
const Forest = require("./models/forest");

async function recreateDB() {
    try {
        // Delete everything existing in the collection
        await Forest.deleteMany();

        let instance1 = new Forest({ forest_type: "Rainforest", location: "Amazon", area_sq_km: 5500000 });
        let instance2 = new Forest({ forest_type: "Taiga", location: "Siberia", area_sq_km: 12000000 });
        let instance3 = new Forest({ forest_type: "Deciduous", location: "Appalachia", area_sq_km: 250000 });

        await instance1.save();
        console.log("First forest object saved");
        await instance2.save();
        console.log("Second forest object saved");
        await instance3.save();
        console.log("Third forest object saved");
    } catch (err) {
        console.error("Error seeding database:", err);
    }
}

// Reseed the database on server start
let reseed = true;
if (reseed) { recreateDB(); }

// 5. EXPRESS APP SETUP
var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(require('express-session')({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());
app.use(express.static(path.join(__dirname, 'public')));

// 6. ROUTE REGISTRATION
app.use('/', indexRouter);
app.use('/electronics', electronicsRouter);
app.use('/users', usersRouter);
app.use('/grid', gridRouter);
app.use('/selector', pickRouter);
app.use('/resource', resourceRouter); // This is your API endpoint
app.use('/forests', forestsRouter);

// 6.5 PASSPORT CONFIGURATION
// Use the existing connection
// The Account model
var Account = require('./models/account');
passport.use(new LocalStrategy(Account.authenticate()));
passport.serializeUser(Account.serializeUser());
passport.deserializeUser(Account.deserializeUser());

// 7. ERROR HANDLING
app.use(function(req, res, next) {
  next(createError(404));
});

app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;