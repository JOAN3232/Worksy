const User = require("../models/User");
const Review = require("../models/Review");
const Job = require("../models/Job");

// GET LOGGED-IN USER PROFILE
const getProfile = async (req, res) => {
  res.status(200).json({
    user: req.user
  });
};

// GET PUBLIC ARTISAN DIRECTORY
const getArtisans = async (req, res) => {
  try {
    const artisans = await User.find({ role: "artisan" })
      .select("name email createdAt")
      .sort({ createdAt: -1 });

    const artisanIds = artisans.map((artisan) => artisan._id);

    const [ratingStats, completedStats] = await Promise.all([
      Review.aggregate([
        { $match: { artisan: { $in: artisanIds } } },
        {
          $group: {
            _id: "$artisan",
            averageRating: { $avg: "$rating" },
            totalReviews: { $sum: 1 }
          }
        }
      ]),
      Job.aggregate([
        {
          $match: {
            artisan: { $in: artisanIds },
            status: "completed"
          }
        },
        {
          $group: {
            _id: "$artisan",
            completedJobs: { $sum: 1 }
          }
        }
      ])
    ]);

    const ratingsByArtisan = ratingStats.reduce((summary, item) => {
      summary[item._id.toString()] = {
        averageRating: Number(item.averageRating.toFixed(1)),
        totalReviews: item.totalReviews
      };

      return summary;
    }, {});

    const completedByArtisan = completedStats.reduce((summary, item) => {
      summary[item._id.toString()] = item.completedJobs;
      return summary;
    }, {});

    const directory = artisans.map((artisan) => {
      const id = artisan._id.toString();
      const rating = ratingsByArtisan[id] || {
        averageRating: 0,
        totalReviews: 0
      };

      return {
        _id: artisan._id,
        name: artisan.name,
        email: artisan.email,
        averageRating: rating.averageRating,
        totalReviews: rating.totalReviews,
        completedJobs: completedByArtisan[id] || 0
      };
    });

    res.status(200).json(directory);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getProfile,
  getArtisans
};
