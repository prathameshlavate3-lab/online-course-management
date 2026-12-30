const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  lessons: { type: Number, default: 0 },
});

module.exports = mongoose.model("Course", courseSchema);