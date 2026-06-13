const express = require("express");

const {
  getArtisans,
  getProfile
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.get("/artisans", getArtisans);

module.exports = router;
