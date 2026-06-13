const Job = require("../models/Job");
const Application = require("../models/Application");
const Review = require("../models/Review");

// CUSTOMER DASHBOARD STATS
const getCustomerStats = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({
      customer: req.user._id
    });

    const openJobs = await Job.countDocuments({
      customer: req.user._id,
      status: "open"
    });

    const assignedJobs = await Job.countDocuments({
      customer: req.user._id,
      status: "assigned"
    });

    const completedJobs = await Job.countDocuments({
      customer: req.user._id,
      status: "completed"
    });

    res.status(200).json({
      totalJobs,
      openJobs,
      assignedJobs,
      completedJobs
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ARTISAN DASHBOARD STATS
const getArtisanStats = async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments({
      artisan: req.user._id
    });

    const assignedJobs = await Job.countDocuments({
      artisan: req.user._id,
      status: "assigned"
    });

    const completedJobs = await Job.countDocuments({
      artisan: req.user._id,
      status: "completed"
    });

    const reviews = await Review.find({
      artisan: req.user._id
    });

    const totalReviews = reviews.length;

    const totalRating = reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );

    const averageRating =
      totalReviews > 0 ? totalRating / totalReviews : 0;

    res.status(200).json({
      totalApplications,
      assignedJobs,
      completedJobs,
      totalReviews,
      averageRating: Number(averageRating.toFixed(1))
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getCustomerStats,
  getArtisanStats
};