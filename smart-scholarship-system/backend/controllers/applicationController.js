const Application = require("../models/Application");
const Student = require("../models/Student");
const Scholarship = require("../models/Scholarship");

// ==========================
// Apply for Scholarship
// ==========================
const applyScholarship = async (req, res) => {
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

    // Check if already applied
    const alreadyApplied = await Application.findOne({
      student: studentId,
      scholarship: scholarshipId,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "Already applied for this scholarship",
      });
    }

    // Create Application
    const application = await Application.create({
      student: studentId,
      scholarship: scholarshipId,
    });

    res.status(201).json({
      success: true,
      message: "Scholarship application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Applied Scholarships
// ==========================
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      student: req.params.studentId,
    }).populate("scholarship");

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Applications (Admin)
// ==========================
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("student")
      .populate("scholarship");

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Application Status (Admin)
// ==========================
const updateApplicationStatus = async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  applyScholarship,
  getApplications,
  getAllApplications,
  updateApplicationStatus,
};