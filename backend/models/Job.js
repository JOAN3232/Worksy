const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    budget: {
      type: Number,
      required: true
    },

    contactName: {
      type: String,
      trim: true
    },

    contactPhone: {
      type: String,
      trim: true
    },

    contactEmail: {
      type: String,
      trim: true
    },

    contactPreference: {
      type: String,
      enum: ["phone", "email", "whatsapp"],
      default: "phone"
    },

    status: {
      type: String,
      enum: ["open", "assigned", "completed"],
      default: "open"
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    artisan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Job", jobSchema);
