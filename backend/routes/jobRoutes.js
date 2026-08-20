const express = require("express");

const router = express.Router();

/*
  Temporary in-memory storage.

  Later, we can replace this with
  MongoDB / Firebase Firestore.
*/

let jobs = [];


/* =========================================
   GET ALL JOBS
   GET /api/jobs?userId=USER_ID
========================================= */

router.get("/", (req, res) => {

  try {

    const { userId } = req.query;


    if (!userId) {

      return res.status(400).json({
        success: false,
        message: "userId is required"
      });

    }


    const userJobs = jobs.filter(
      job => job.userId === userId
    );


    return res.status(200).json({

      success: true,

      count: userJobs.length,

      jobs: userJobs

    });

  } catch (error) {

    console.error(
      "Get jobs error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to fetch job applications"

    });

  }

});


/* =========================================
   GET SINGLE JOB
   GET /api/jobs/:id
========================================= */

router.get("/:id", (req, res) => {

  try {

    const job =
      jobs.find(
        item =>
          item._id === req.params.id
      );


    if (!job) {

      return res.status(404).json({

        success: false,

        message:
          "Job application not found"

      });

    }


    return res.status(200).json({

      success: true,

      job

    });

  } catch (error) {

    console.error(
      "Get single job error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to fetch application"

    });

  }

});


/* =========================================
   CREATE JOB
   POST /api/jobs
========================================= */

router.post("/", (req, res) => {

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
      notes

    } = req.body;


    /* -----------------------------
       VALIDATION
    ----------------------------- */

    if (!userId) {

      return res.status(400).json({

        success: false,

        message:
          "User ID is required"

      });

    }


    if (!company) {

      return res.status(400).json({

        success: false,

        message:
          "Company name is required"

      });

    }


    if (!position) {

      return res.status(400).json({

        success: false,

        message:
          "Job position is required"

      });

    }


    /* -----------------------------
       CREATE APPLICATION
    ----------------------------- */

    const newJob = {

      _id:
        Date.now().toString(),

      userId,

      company:
        company.trim(),

      position:
        position.trim(),

      location:
        location?.trim() || "",

      jobType:
        jobType || "Full-time",

      status:
        status || "Applied",

      applicationDate:
        applicationDate ||
        new Date()
          .toISOString()
          .split("T")[0],

      jobUrl:
        jobUrl?.trim() || "",

      notes:
        notes?.trim() || "",

      createdAt:
        new Date().toISOString(),

      updatedAt:
        new Date().toISOString()

    };


    jobs.push(newJob);


    console.log(
      "✅ New application:",
      newJob.company
    );


    return res.status(201).json({

      success: true,

      message:
        "Job application added successfully",

      job: newJob

    });

  } catch (error) {

    console.error(
      "Create job error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to create job application"

    });

  }

});


/* =========================================
   UPDATE JOB
   PUT /api/jobs/:id
========================================= */

router.put("/:id", (req, res) => {

  try {

    const index =
      jobs.findIndex(
        job =>
          job._id === req.params.id
      );


    if (index === -1) {

      return res.status(404).json({

        success: false,

        message:
          "Job application not found"

      });

    }


    const existingJob =
      jobs[index];


    const updatedJob = {

      ...existingJob,

      ...req.body,

      _id:
        existingJob._id,

      userId:
        existingJob.userId,

      updatedAt:
        new Date().toISOString()

    };


    jobs[index] =
      updatedJob;


    return res.status(200).json({

      success: true,

      message:
        "Job application updated successfully",

      job: updatedJob

    });

  } catch (error) {

    console.error(
      "Update job error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to update application"

    });

  }

});


/* =========================================
   DELETE JOB
   DELETE /api/jobs/:id
========================================= */

router.delete("/:id", (req, res) => {

  try {

    const index =
      jobs.findIndex(
        job =>
          job._id === req.params.id
      );


    if (index === -1) {

      return res.status(404).json({

        success: false,

        message:
          "Job application not found"

      });

    }


    const deletedJob =
      jobs[index];


    jobs.splice(
      index,
      1
    );


    console.log(
      "🗑️ Deleted application:",
      deletedJob.company
    );


    return res.status(200).json({

      success: true,

      message:
        "Job application deleted successfully"

    });

  } catch (error) {

    console.error(
      "Delete job error:",
      error
    );

    return res.status(500).json({

      success: false,

      message:
        "Failed to delete application"

    });

  }

});


/* =========================================
   EXPORT ROUTER
========================================= */

module.exports = router;