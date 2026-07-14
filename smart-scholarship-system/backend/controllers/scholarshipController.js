const Scholarship = require("../models/Scholarship");

// ==========================
// Add Scholarship
// ==========================
const addScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.create(req.body);

    res.status(201).json({
      success: true,
      message: "Scholarship added successfully",
      scholarship,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get All Scholarships
// ==========================
const getAllScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.find();

    res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Get Scholarship By ID
// ==========================
const getScholarshipById = async (req, res) => {
  try {
    const scholarship = await Scholarship.findById(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      scholarship,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Update Scholarship
// ==========================
const updateScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scholarship updated successfully",
      scholarship,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Delete Scholarship
// ==========================
const deleteScholarship = async (req, res) => {
  try {
    const scholarship = await Scholarship.findByIdAndDelete(req.params.id);

    if (!scholarship) {
      return res.status(404).json({
        success: false,
        message: "Scholarship not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Scholarship deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Search Scholarships
// ==========================
const searchScholarships = async (req, res) => {
  try {
    const keyword = req.query.keyword;

    const scholarships = await Scholarship.find({
      title: {
        $regex: keyword,
        $options: "i",
      },
    });

    res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================
// Filter Scholarships
// ==========================
const filterScholarships = async (req, res) => {
  try {
    const { state, degree, category } = req.query;

    let filter = {};

    if (state) filter.state = state;
    if (degree) filter.degree = degree;
    if (category) filter.category = category;

    const scholarships = await Scholarship.find(filter);

    res.status(200).json({
      success: true,
      count: scholarships.length,
      scholarships,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addScholarship,
  getAllScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
  searchScholarships,
  filterScholarships,
};
