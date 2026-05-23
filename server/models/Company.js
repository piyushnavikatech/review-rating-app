const mongoose = require("mongoose");

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      minlength: [2, "Company name must be at least 2 characters"],
      maxlength: [120, "Company name cannot exceed 120 characters"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      maxlength: [220, "Location cannot exceed 220 characters"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      maxlength: [80, "City cannot exceed 80 characters"],
    },
    foundedOn: {
      type: Date,
      required: [true, "Founded date is required"],
    },
    logo: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

companySchema.virtual("createdAtOnly").get(function () {
  return this.createdAt;
});

module.exports = mongoose.model("Company", companySchema);
