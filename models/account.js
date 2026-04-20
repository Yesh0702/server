const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose');

const accountSchema = new mongoose.Schema({
    // The plugin will automatically add username and password fields.
    // You can add extra fields here if you want (e.g., email: String)
});

// Apply the passport-local-mongoose plugin to handle hashing
accountSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('Account', accountSchema);