const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    provider: {
      type: String,
      required: true,
    },
    amount: {
      type: String,
      required: true,
    },
    degree: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    incomeLimit: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    cgpa: {
      type: Number,
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    website: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Scholarship", scholarshipSchema);
