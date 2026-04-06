var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// --- DATABASE CONNECTION SETUP START ---
require('dotenv').config();
const mongoose = require('mongoose');
const connectionString = process.env.MONGO_CON;

// Connect to MongoDB Atlas
mongoose.connect(connectionString);

// Get the default connection
var db = mongoose.connection;

// Bind connection to error/success events
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once("open", function () {
    console.log("Connection to DB succeeded");
});

// Import the Forest model
const Forest = require("./models/forest");

// Seeding function to populate the database
async function recreateDB() {
    // Delete everything existing in the collection
    await Forest.deleteMany();

    let instance1 = new Forest({ forest_type: "Rainforest", location: "Amazon", area_sq_km: 5500000 });
    let instance2 = new Forest({ forest_type: "Taiga", location: "Siberia", area_sq_km: 12000000 });
    let instance3 = new Forest({ forest_type: "Deciduous", location: "Appalachia", area_sq_km: 250000 });

    instance1.save().then(doc => {
        console.log("First forest object saved");
    }).catch(err => {
        console.error(err);
    });

    instance2.save().then(doc => {
        console.log("Second forest object saved");
    }).catch(err => {
        console.error(err);
    });

    instance3.save().then(doc => {
        console.log("Third forest object saved");
    }).catch(err => {
        console.error(err);
    });
}

// Reseed the database on server start
let reseed = true;
if (reseed) { recreateDB(); }
// --- DATABASE CONNECTION SETUP END ---

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var electronicsRouter = require('./routes/electronics');
var gridRouter = require('./routes/grid');
var pickRouter = require('./routes/pick');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/electronics', electronicsRouter);
app.use('/users', usersRouter);
app.use('/grid', gridRouter);
app.use('/selector', pickRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;