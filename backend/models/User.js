// Import mongoose so we can create a MongoDB schema/model
const mongoose = require("mongoose");

// Create the structure/blueprint for every user in Worksy
const userSchema = new mongoose.Schema(
  {
    // User's full name
    name: {
      type: String,
      required: true
    },

    // User's email address, used for login
    email: {
      type: String,
      required: true,
      unique: true
    },

    // User's password, later we will hash/encrypt it with bcrypt
    password: {
      type: String,
      required: true
    },

    // User role decides what the person can access
    role: {
      type: String,
      enum: ["customer", "artisan", "admin"],
      default: "customer"
    }
  },
  {
    // Automatically creates createdAt and updatedAt fields
    timestamps: true
  }
);

// Convert the schema into a usable MongoDB model
const User = mongoose.model("User", userSchema);

// Export User so controllers/routes can use it
module.exports = User;