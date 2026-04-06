const mongoose = require("mongoose");

const forestSchema = mongoose.Schema({
    forest_type: String,
    location: String,
    area_sq_km: Number
});

// "Forest" becomes the "forests" collection in Atlas
module.exports = mongoose.model("Forest", forestSchema);