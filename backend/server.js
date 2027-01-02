require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Course = require("./models/Course");
const requireAdmin = require("./middleware/requireAdmin");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Anyone can see courses
app.get("/api/courses", async (req, res) => {
  try {
    res.json(await Course.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Only admin can add
app.post("/api/courses", requireAdmin, async (req, res) => {
  try {
    const { title, category, lessons } = req.body;
    const course = await Course.create({ title, category, lessons });
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Only admin can delete
app.delete("/api/courses/:id", requireAdmin, async (req, res) => {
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