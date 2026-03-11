const express = require("express");
const router = express.Router();
const Student = require("../models/student");

// Add student entry
router.post("/add", async (req, res) => {
  const student = new Student(req.body);

  await student.save();

  res.json(student);
});

// Get all students
router.get("/", async (req, res) => {
  const students = await Student.find();

  res.json(students);
});

router.put("/exit/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { exitTime: new Date().toLocaleTimeString() },
      { new: true },
    );
    res.json(student);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;
