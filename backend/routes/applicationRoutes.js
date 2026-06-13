const express = require("express");

const {
  applyForJob,
  getMyApplications,
  getApplicationsForJob,
  acceptApplication
} = require("../controllers/applicationController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const router = express.Router();

// Only artisans can apply
router.post(
  "/apply",
  protect,
  authorizeRoles("artisan"),
  applyForJob
);

router.get(
  "/my-applications",
  protect,
  authorizeRoles("artisan"),
  getMyApplications
);

// Any logged in user can view applications for now
router.get(
  "/job/:jobId",
  protect,
  getApplicationsForJob
);

// Only customers can accept artisans
router.put(
  "/accept/:applicationId",
  protect,
  authorizeRoles("customer"),
  acceptApplication
);

module.exports = router;
