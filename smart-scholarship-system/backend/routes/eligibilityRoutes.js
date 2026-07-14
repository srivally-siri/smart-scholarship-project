const express = require("express");
const router = express.Router();

const {
  checkEligibility,
} = require("../controllers/eligibilityController");

// Check Eligible Scholarships
router.get("/:studentId", checkEligibility);

module.exports = router;