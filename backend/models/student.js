const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: String,
    entryTime: String,
    exitTime: String
});

module.exports = mongoose.model("Student", studentSchema);