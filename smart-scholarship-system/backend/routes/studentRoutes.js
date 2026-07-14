const express = require("express");
const router = express.Router();

const {
  createStudentProfile,
  getStudentProfile,
  getStudentByUserId,
  getAllStudents,
  updateStudentProfile,
  deleteStudentProfile,
} = require("../controllers/studentController");

// Create Student Profile
router.post("/create", createStudentProfile);

router.get("/user/:userId", getStudentByUserId);
// Get All Students
router.get("/:id", getStudentProfile);

router.get("/", getAllStudents);

// Get Student Profile by ID

// Update Student Profile
router.put("/:id", updateStudentProfile);

// Delete Student Profile
router.delete("/:id", deleteStudentProfile);

module.exports = router;
