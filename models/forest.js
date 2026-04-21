const mongoose = require("mongoose");

const forestSchema = mongoose.Schema({
    forest_name: {
        type: String,
        required: [true, "Forest name is required"],
        minlength: [3, "Forest name must be at least 3 characters long"],
        maxlength: [50, "Forest name cannot exceed 50 characters"]
    },
    forest_type: String,
    location: String,
    area_sq_km: Number
});

// "Forest" becomes the "forests" collection in Atlas
module.exports = mongoose.model("Forest", forestSchema);