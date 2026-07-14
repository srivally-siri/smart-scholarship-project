const express = require("express");
const router = express.Router();

const {
  addScholarship,
  getAllScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
  searchScholarships,
  filterScholarships,
} = require("../controllers/scholarshipController");

// Add Scholarship
router.post("/add", addScholarship);

// Get All Scholarships
router.get("/", getAllScholarships);

// Search Scholarships
router.get("/search", searchScholarships);

// Filter Scholarships
router.get("/filter", filterScholarships);

// Get Scholarship By ID
router.get("/:id", getScholarshipById);

// Update Scholarship
router.put("/:id", updateScholarship);

// Delete Scholarship
router.delete("/:id", deleteScholarship);

module.exports = router;
