const SavedScholarship = require("../models/SavedScholarship");
const Student = require("../models/Student");
const Scholarship = require("../models/Scholarship");

// ==========================
// Save Scholarship
// ==========================
const saveScholarship = async (req, res) => {
  try {
    const { studentId, scholarshipId } = req.body;

    // Check Student
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    // Check Scholarship
    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    // Check Already Saved
    const alreadySaved = await SavedScholarship.findOne({
      student: studentId,
      scholarship: scholarshipId,
    });

    if (alreadySaved) {
      return res.status(400).json({
        success: false,
        message: "Scholarship already saved",
      });
    }

    // Save Scholarship
    const saved = await SavedScholarship.create({
      student: studentId,
      scholarship: scholarshipId,
    });

    res.status(201).json({
      success: true,
      message: "Scholarship saved successfully",
      saved,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ==========================
// Get Saved Scholarships
// ==========================
const getSavedScholarships = async (req, res) => {
  try {
    const savedScholarships = await SavedScholarship.find({
      student: req.params.studentId,
    }).populate("scholarship");

    res.status(200).json({
      success: true,
      count: savedScholarships.length,
      savedScholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  saveScholarship,
  getSavedScholarships,
};
