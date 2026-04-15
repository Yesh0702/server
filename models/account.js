const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const accountSchema = new mongoose.Schema({
    username: String,
    password: String
});

// Apply the plugin
accountSchema.plugin(passportLocalMongoose);

// Create and export the model
module.exports = mongoose.model('Account', accountSchema);
