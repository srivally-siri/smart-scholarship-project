const Student = require("../models/Student");
const Scholarship = require("../models/Scholarship");
const Application = require("../models/Application");

const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const totalScholarships = await Scholarship.countDocuments();

    const totalApplications = await Application.countDocuments();

    const pendingApplications = await Application.countDocuments({
      status: "Under Review",
    });

    res.status(200).json({
      success: true,
      totalStudents,
      totalScholarships,
      totalApplications,
      pendingApplications,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};