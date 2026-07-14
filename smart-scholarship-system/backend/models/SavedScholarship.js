const mongoose = require("mongoose");

const savedScholarshipSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    scholarship: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scholarship",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("SavedScholarship", savedScholarshipSchema);
