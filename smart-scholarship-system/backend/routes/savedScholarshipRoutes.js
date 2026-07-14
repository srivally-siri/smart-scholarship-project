const express = require("express");
const router = express.Router();

const {
  saveScholarship,
  getSavedScholarships,
} = require("../controllers/savedScholarshipController");

// Save Scholarship
router.post("/save", saveScholarship);

// Get Saved Scholarships of a Student
router.get("/:studentId", getSavedScholarships);

module.exports = router;
