const mongoose = require("mongoose");
const Company = require("../models/Company");
const Review = require("../models/Review");

const createReview = async (req, res, next) => {
  try {
    const { companyId, fullName, subject, reviewText, rating } = req.body;

    if (!mongoose.Types.ObjectId.isValid(companyId)) {
      return res.status(400).json({ message: "Invalid company id" });
    }

    const companyExists = await Company.exists({ _id: companyId });
    if (!companyExists) {
      return res.status(404).json({ message: "Company not found" });
    }

    const review = await Review.create({ companyId, fullName, subject, reviewText, rating });
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

const getReviewsByCompany = async (req, res, next) => {
  try {
    const { sort = "latest" } = req.query;
    const sortMap = {
      latest: { createdAt: -1 },
      highest: { rating: -1, createdAt: -1 },
    };

    const reviews = await Review.find({ companyId: req.params.companyId }).sort(
      sortMap[sort] || sortMap.latest
    );

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

const likeReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    res.json(review);
  } catch (error) {
    next(error);
  }
};

module.exports = { createReview, getReviewsByCompany, likeReview };
