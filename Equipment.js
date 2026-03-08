const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    image: String
});

module.exports = mongoose.model("Equipment", equipmentSchema);