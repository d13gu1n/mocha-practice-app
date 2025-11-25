const mongoose = require("mongoose");

exports.Student = mongoose.model("Student", new mongoose.Schema({
    name: { type: String, required: true }
}));