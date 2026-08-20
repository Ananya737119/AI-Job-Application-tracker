import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    position: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Part-time", "Internship", "Contract", "Remote"],
      default: "Full-time"
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Offer", "Rejected", "Pending"],
      default: "Applied"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    jobUrl: {
      type: String,
      trim: true,
      default: ""
    },

    jobDescription: {
      type: String,
      trim: true,
      default: ""
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;