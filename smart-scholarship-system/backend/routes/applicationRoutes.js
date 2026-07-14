const express = require("express");
const router = express.Router();

const {
  applyScholarship,
  getApplications,
  getAllApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

// Student applies
router.post("/apply", applyScholarship);

// Admin - Get all applications
router.get("/", getAllApplications);

// Student - Get own applications
router.get("/:studentId", getApplications);

// Admin - Update status
router.put("/:id/status", updateApplicationStatus);

module.exports = router;