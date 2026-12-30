require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Course = require("./models/Course");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => console.log("Server running"));
  })
  .catch((err) => console.error(err.message));

  app.get("/api/courses", async (req, res) => {
  try {
    let courses = await Course.find();
    if (courses.length === 0) {
      courses = await Course.insertMany([
        { title: "React Basics", category: "Web", lessons: 12 },
        { title: "Node.js and Express", category: "Web", lessons: 10 },
        { title: "DSA in Java", category: "Programming", lessons: 20 },
      ]);
    }
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
 });