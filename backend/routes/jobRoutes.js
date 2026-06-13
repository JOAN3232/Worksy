const express = require("express");

const router = express.Router();

const {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  getAssignedJobs,
  completeJob,
  completeCustomerJob
} = require("../controllers/jobController");

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

// Customer dashboard: jobs created by logged-in customer
router.get(
  "/my-jobs",
  protect,
  authorizeRoles("customer"),
  getMyJobs
);

// Artisan dashboard: jobs assigned to logged-in artisan
router.get(
  "/assigned",
  protect,
  authorizeRoles("artisan"),
  getAssignedJobs
);

// Artisan marks assigned job as completed
router.put(
  "/complete/:jobId",
  protect,
  authorizeRoles("artisan"),
  completeJob
);

// Customer marks assigned booking as completed
router.put(
  "/customer-complete/:jobId",
  protect,
  authorizeRoles("customer"),
  completeCustomerJob
);

// Customer can update their own open booking
router.put(
  "/:jobId",
  protect,
  authorizeRoles("customer"),
  updateJob
);

// Customer can delete their own open booking
router.delete(
  "/:jobId",
  protect,
  authorizeRoles("customer"),
  deleteJob
);

// Logged-in customer/artisan can view a booking they own or are assigned to
router.get(
  "/:jobId",
  protect,
  getJobById
);

// Public route: anyone can view jobs
router.get("/", getJobs);

// Only customers can create jobs
router.post(
  "/",
  protect,
  authorizeRoles("customer"),
  createJob
);

module.exports = router;
