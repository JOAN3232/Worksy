const Review = require("../models/Review");
const Job = require("../models/Job");

// CREATE REVIEW
const createReview = async (req, res) => {
  try {
    const { jobId, rating, comment } = req.body;

    if (!jobId || !rating || !comment) {
      return res.status(400).json({
        message: "Please provide jobId, rating and comment"
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.status !== "completed") {
      return res.status(400).json({
        message: "You can only review completed jobs"
      });
    }

    if (job.customer?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to review this booking"
      });
    }

    if (!job.artisan) {
      return res.status(400).json({
        message: "This booking has no assigned artisan to review"
      });
    }

    const existingReview = await Review.findOne({
      job: job._id,
      customer: req.user._id
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You have already reviewed this booking"
      });
    }

    const review = await Review.create({
      job: job._id,
      artisan: job.artisan,
      customer: req.user._id,
      rating,
      comment
    });

    res.status(201).json({
      message: "Review created successfully",
      review
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        message: "You have already reviewed this booking"
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};

// GET CUSTOMER REVIEW FOR ONE JOB
const getMyReviewForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const review = await Review.findOne({
      job: jobId,
      customer: req.user._id
    }).populate("artisan", "name email");

    res.status(200).json({
      review
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET REVIEWS FOR AN ARTISAN
const getArtisanReviews = async (req, res) => {
  try {
    const { artisanId } = req.params;

    const reviews = await Review.find({
      artisan: artisanId
    })
      .populate("customer", "name email")
      .populate("job", "title category")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET ARTISAN RATING SUMMARY
const getArtisanRatingSummary = async (req, res) => {
  try {
    const { artisanId } = req.params;

    const reviews = await Review.find({
      artisan: artisanId
    });

    const totalReviews = reviews.length;

    const totalRating = reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );

    const averageRating =
      totalReviews > 0
        ? totalRating / totalReviews
        : 0;

    res.status(200).json({
      artisanId,
      averageRating: Number(
        averageRating.toFixed(1)
      ),
      totalReviews
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createReview,
  getMyReviewForJob,
  getArtisanReviews,
  getArtisanRatingSummary
};
