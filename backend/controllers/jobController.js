// Import Job model
const Job = require("../models/Job");

// CREATE JOB
const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      budget,
      contactName,
      contactPhone,
      contactEmail,
      contactPreference
    } = req.body;

    if (!title || !description || !category || !location || !budget) {
      return res.status(400).json({
        message: "Please provide title, description, category, location and budget"
      });
    }

    const job = await Job.create({
      title,
      description,
      category,
      location,
      budget,
      contactName: contactName || req.user.name,
      contactPhone: contactPhone || "",
      contactEmail: contactEmail || req.user.email,
      contactPreference: contactPreference || "phone",
      customer: req.user._id
    });

    res.status(201).json({
      message: "Job created successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET ALL JOBS
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .select("-contactName -contactPhone -contactEmail -contactPreference")
      .populate("customer", "name email")
      .populate("artisan", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET JOBS CREATED BY LOGGED-IN CUSTOMER
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      customer: req.user._id
    })
      .populate("artisan", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET SINGLE JOB FOR LOGGED-IN USER
const getJobById = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId)
      .populate("customer", "name email")
      .populate("artisan", "name email");

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    const isCustomer = job.customer?._id?.toString() === req.user._id.toString();
    const isArtisan = job.artisan?._id?.toString() === req.user._id.toString();

    if (!isCustomer && !isArtisan) {
      return res.status(403).json({
        message: "You are not allowed to view this booking"
      });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// UPDATE CUSTOMER JOB
const updateJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const {
      title,
      description,
      category,
      location,
      budget,
      contactName,
      contactPhone,
      contactEmail,
      contactPreference
    } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.customer?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this booking"
      });
    }

    if (job.status !== "open") {
      return res.status(400).json({
        message: "Only open bookings can be updated"
      });
    }

    job.title = title || job.title;
    job.description = description || job.description;
    job.category = category || job.category;
    job.location = location || job.location;
    job.budget = budget || job.budget;
    job.contactName = contactName ?? job.contactName;
    job.contactPhone = contactPhone ?? job.contactPhone;
    job.contactEmail = contactEmail ?? job.contactEmail;
    job.contactPreference = contactPreference ?? job.contactPreference;

    await job.save();

    const updatedJob = await Job.findById(job._id)
      .populate("customer", "name email")
      .populate("artisan", "name email");

    res.status(200).json({
      message: "Booking updated successfully",
      job: updatedJob
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE CUSTOMER JOB
const deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.customer?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this booking"
      });
    }

    if (job.status !== "open") {
      return res.status(400).json({
        message: "Only open bookings can be deleted"
      });
    }

    await job.deleteOne();

    res.status(200).json({
      message: "Booking deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET JOBS ASSIGNED TO LOGGED-IN ARTISAN
const getAssignedJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      artisan: req.user._id
    })
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// COMPLETE ASSIGNED JOB
const completeJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (!job.artisan) {
      return res.status(400).json({
        message: "No artisan assigned to this job"
      });
    }

    if (job.artisan.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not assigned to this job"
      });
    }

    job.status = "completed";

    await job.save();

    res.status(200).json({
      message: "Job completed successfully",
      job
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// CUSTOMER MARKS ASSIGNED JOB AS COMPLETED
const completeCustomerJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.customer?.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to complete this booking"
      });
    }

    if (!job.artisan) {
      return res.status(400).json({
        message: "Assign an artisan before completing this booking"
      });
    }

    if (job.status !== "assigned") {
      return res.status(400).json({
        message: "Only assigned bookings can be completed"
      });
    }

    job.status = "completed";

    await job.save();

    const completedJob = await Job.findById(job._id)
      .populate("customer", "name email")
      .populate("artisan", "name email");

    res.status(200).json({
      message: "Booking completed successfully",
      job: completedJob
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  getMyJobs,
  getAssignedJobs,
  completeJob,
  completeCustomerJob
};
