const Student = require("../models/Student");
const Scholarship = require("../models/Scholarship");

// ==========================
// Check Eligible Scholarships
// ==========================
const checkEligibility = async (req, res) => {
  try {
    // Get student profile
    const student = await Student.findById(req.params.studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    // Get all scholarships
    const scholarships = await Scholarship.find();

    // Filter eligible scholarships
    const eligibleScholarships = scholarships.filter((scholarship) => {
      return (
        scholarship.degree
          .toLowerCase()
          .replace(/\./g, "")
          .replace(/\s/g, "") ===
          student.degree.toLowerCase().replace(/\./g, "").replace(/\s/g, "") &&
        scholarship.cgpa <= student.cgpa &&
        scholarship.incomeLimit >= student.familyIncome &&
        scholarship.state.toLowerCase() === student.state.toLowerCase() &&
        scholarship.category.toLowerCase() === student.category.toLowerCase()
      );
    });

    res.status(200).json({
      success: true,
      totalEligible: eligibleScholarships.length,
      eligibleScholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  checkEligibility,
};
