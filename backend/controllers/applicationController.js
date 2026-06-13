// Import Application model
const Application = require("../models/Application");

// Import Job model
const Job = require("../models/Job");

// APPLY FOR A JOB
const applyForJob = async (req, res) => {
  try {
    const { jobId, message } = req.body;

    if (!jobId || !message) {
      return res.status(400).json({
        message: "Please provide jobId and message"
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.status !== "open") {
      return res.status(400).json({
        message: "You can only apply to open bookings"
      });
    }

    if (job.customer?.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: "You cannot apply to your own booking"
      });
    }

    const existingApplication = await Application.findOne({
      job: jobId,
      artisan: req.user._id
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied to this booking"
      });
    }

    const application = await Application.create({
      job: jobId,
      artisan: req.user._id,
      message
    });

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET APPLICATIONS FOR ONE JOB
const getApplicationsForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    const isCustomer = job.customer?.toString() === req.user._id.toString();
    const isAssignedArtisan = job.artisan?.toString() === req.user._id.toString();

    if (!isCustomer && !isAssignedArtisan) {
      return res.status(403).json({
        message: "You are not allowed to view these applications"
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate("artisan", "name email role")
      .populate("job", "title category location budget status");

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET APPLICATIONS SENT BY LOGGED-IN ARTISAN
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      artisan: req.user._id
    })
      .populate("job", "title category location budget status customer createdAt")
      .sort({ createdAt: -1 });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ACCEPT AN ARTISAN APPLICATION
const acceptApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    const job = await Job.findById(application.job);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.customer?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to accept applications for this booking"
      });
    }

    if (job.status !== "open") {
      return res.status(400).json({
        message: "Only open bookings can accept applications"
      });
    }

    job.artisan = application.artisan;
    job.status = "assigned";

    await job.save();

    const assignedJob = await Job.findById(job._id)
      .populate("customer", "name email")
      .populate("artisan", "name email");

    res.status(200).json({
      message: "Artisan accepted successfully",
      job: assignedJob
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getApplicationsForJob,
  acceptApplication
};
