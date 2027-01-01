require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Course = require("./models/Course");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/courses", async (req, res) => {
  try {
    res.json(await Course.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.post("/api/courses", async (req, res) => {
  try {
    const { title, category, lessons } = req.body;
    const course = await Course.create({ title, category, lessons });
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
app.delete("/api/courses/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => console.log("Server running"));
  })
  .catch((err) => console.error(err.message));