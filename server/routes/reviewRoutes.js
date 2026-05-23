const express = require("express");
const {
  createReview,
  getReviewsByCompany,
  likeReview,
} = require("../controllers/reviewController");

const router = express.Router();

router.post("/", createReview);
router.get("/:companyId", getReviewsByCompany);
router.patch("/like/:id", likeReview);

module.exports = router;
