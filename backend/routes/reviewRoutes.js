const express = require("express");

const {
  createReview,
  getMyReviewForJob,
  getArtisanReviews,
  getArtisanRatingSummary
} = require("../controllers/reviewController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Customer creates review
router.post(
  "/",
  protect,
  authorizeRoles("customer"),
  createReview
);

// Customer can view their review for a booking
router.get(
  "/job/:jobId",
  protect,
  authorizeRoles("customer"),
  getMyReviewForJob
);

// Anyone can view artisan rating summary
router.get(
  "/artisan/:artisanId/rating",
  getArtisanRatingSummary
);

// Anyone can view artisan reviews
router.get(
  "/artisan/:artisanId",
  getArtisanReviews
);

module.exports = router;
