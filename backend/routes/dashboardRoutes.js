const express = require("express");

const {
  getCustomerStats,
  getArtisanStats
} = require("../controllers/dashboardController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
  "/customer",
  protect,
  authorizeRoles("customer"),
  getCustomerStats
);

router.get(
  "/artisan",
  protect,
  authorizeRoles("artisan"),
  getArtisanStats
);

module.exports = router;