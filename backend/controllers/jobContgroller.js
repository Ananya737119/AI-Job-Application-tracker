import Job from "../models/Job.js";

// GET all jobs for a user
export const getJobs = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required"
      });
    }

    const jobs = await Job.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error("Get jobs error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs"
    });
  }
};

// GET single job
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch job"
    });
  }
};

// CREATE a new job application
export const createJob = async (req, res) => {
  try {
    const {
      userId,
      company,
      position,
      location,
      jobType,
      status,
      applicationDate,
      jobUrl,
      jobDescription,
      notes
    } = req.body;

    if (!userId || !company || !position) {
      return res.status(400).json({
        success: false,
        message: "User ID, company, and position are required"
      });
    }

    const job = await Job.create({
      userId,
      company,
      position,
      location,
      jobType,
      status,
      applicationDate,
      jobUrl,
      jobDescription,
      notes
    });

    res.status(201).json({
      success: true,
      message: "Job application created successfully",
      job
    });
  } catch (error) {
    console.error("Create job error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create job application"
    });
  }
};

// UPDATE a job application
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application updated successfully",
      job
    });
  } catch (error) {
    console.error("Update job error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update job application"
    });
  }
};

// DELETE a job application
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job application deleted successfully"
    });
  } catch (error) {
    console.error("Delete job error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete job application"
    });
  }
};