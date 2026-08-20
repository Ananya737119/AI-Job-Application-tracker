// =====================================
// AI JOB APPLICATION TRACKER - SERVER
// backend/server.js
// =====================================

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const { admin, db } = require("./firebase");
const {
  analyzeJobDescription
} = require("./gemini");

const app = express();

const PORT = process.env.PORT || 5000;


// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());

app.use(express.json({
  limit: "1mb"
}));


// =====================================
// FIREBASE AUTH MIDDLEWARE
// =====================================

async function authMiddleware(req, res, next) {
  try {
    const authHeader =
      req.headers.authorization || "";

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Token is required."
      });
    }

    const token =
      authHeader.split("Bearer ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token."
      });
    }

    const decodedToken =
      await admin.auth().verifyIdToken(token);

    req.user = decodedToken;

    next();

  } catch (error) {
    console.error(
      "Authentication error:",
      error.message
    );

    return res.status(401).json({
      success: false,
      message: "Authentication failed."
    });
  }
}


// =====================================
// HELPER: JOB COLLECTION
// =====================================

function getJobsCollection(uid) {
  return db
    .collection("users")
    .doc(uid)
    .collection("jobs");
}


// =====================================
// HEALTH CHECK
// =====================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Job Tracker API is running."
  });
});


// =====================================
// CREATE JOB APPLICATION
// POST /api/jobs
// =====================================

app.post(
  "/api/jobs",
  authMiddleware,
  async (req, res) => {

    try {
      const {
        company,
        position,
        deadline,
        status,
        description
      } = req.body;

      if (!company || !position) {
        return res.status(400).json({
          success: false,
          message:
            "Company and position are required."
        });
      }

      const jobData = {
        company: String(company).trim(),
        position: String(position).trim(),

        deadline: deadline || "",

        status: status || "Saved",

        description: description || "",

        userId: req.user.uid,

        createdAt:
          admin.firestore.FieldValue.serverTimestamp(),

        updatedAt:
          admin.firestore.FieldValue.serverTimestamp()
      };

      const jobRef =
        await getJobsCollection(req.user.uid)
          .add(jobData);

      const savedJob =
        await jobRef.get();

      res.status(201).json({
        success: true,
        message:
          "Job application created successfully.",

        job: {
          id: savedJob.id,
          ...savedJob.data()
        }
      });

    } catch (error) {
      console.error(
        "Create job error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to create job application."
      });
    }
  }
);


// =====================================
// GET ALL JOB APPLICATIONS
// GET /api/jobs
// =====================================

app.get(
  "/api/jobs",
  authMiddleware,
  async (req, res) => {

    try {
      const snapshot =
        await getJobsCollection(req.user.uid)
          .get();

      const jobs =
        snapshot.docs.map((doc) => {
          const data = doc.data();

          return {
            id: doc.id,
            ...data,

            createdAt:
              data.createdAt?.toDate
                ? data.createdAt.toDate().toISOString()
                : null,

            updatedAt:
              data.updatedAt?.toDate
                ? data.updatedAt.toDate().toISOString()
                : null
          };
        });

      // Sort newest first
      jobs.sort((a, b) => {
        const dateA =
          a.createdAt
            ? new Date(a.createdAt).getTime()
            : 0;

        const dateB =
          b.createdAt
            ? new Date(b.createdAt).getTime()
            : 0;

        return dateB - dateA;
      });

      res.status(200).json({
        success: true,
        count: jobs.length,
        jobs
      });

    } catch (error) {
      console.error(
        "Get jobs error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to load job applications."
      });
    }
  }
);


// =====================================
// GET SINGLE JOB
// GET /api/jobs/:id
// =====================================

app.get(
  "/api/jobs/:id",
  authMiddleware,
  async (req, res) => {

    try {
      const jobRef =
        getJobsCollection(req.user.uid)
          .doc(req.params.id);

      const jobDoc =
        await jobRef.get();

      if (!jobDoc.exists) {
        return res.status(404).json({
          success: false,
          message:
            "Job application not found."
        });
      }

      const data = jobDoc.data();

      res.status(200).json({
        success: true,

        job: {
          id: jobDoc.id,
          ...data,

          createdAt:
            data.createdAt?.toDate
              ? data.createdAt.toDate().toISOString()
              : null,

          updatedAt:
            data.updatedAt?.toDate
              ? data.updatedAt.toDate().toISOString()
              : null
        }
      });

    } catch (error) {
      console.error(
        "Get job error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to load job application."
      });
    }
  }
);


// =====================================
// UPDATE JOB APPLICATION
// PUT /api/jobs/:id
// =====================================

app.put(
  "/api/jobs/:id",
  authMiddleware,
  async (req, res) => {

    try {
      const {
        company,
        position,
        deadline,
        status,
        description
      } = req.body;

      const jobRef =
        getJobsCollection(req.user.uid)
          .doc(req.params.id);

      const jobDoc =
        await jobRef.get();

      if (!jobDoc.exists) {
        return res.status(404).json({
          success: false,
          message:
            "Job application not found."
        });
      }

      if (!company || !position) {
        return res.status(400).json({
          success: false,
          message:
            "Company and position are required."
        });
      }

      const updatedJob = {
        company: String(company).trim(),
        position: String(position).trim(),
        deadline: deadline || "",
        status: status || "Saved",
        description: description || "",

        updatedAt:
          admin.firestore.FieldValue.serverTimestamp()
      };

      await jobRef.update(updatedJob);

      const updatedDoc =
        await jobRef.get();

      const data = updatedDoc.data();

      res.status(200).json({
        success: true,
        message:
          "Job application updated successfully.",

        job: {
          id: updatedDoc.id,
          ...data,

          createdAt:
            data.createdAt?.toDate
              ? data.createdAt.toDate().toISOString()
              : null,

          updatedAt:
            data.updatedAt?.toDate
              ? data.updatedAt.toDate().toISOString()
              : null
        }
      });

    } catch (error) {
      console.error(
        "Update job error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to update job application."
      });
    }
  }
);


// =====================================
// DELETE JOB APPLICATION
// DELETE /api/jobs/:id
// =====================================

app.delete(
  "/api/jobs/:id",
  authMiddleware,
  async (req, res) => {

    try {
      const jobRef =
        getJobsCollection(req.user.uid)
          .doc(req.params.id);

      const jobDoc =
        await jobRef.get();

      if (!jobDoc.exists) {
        return res.status(404).json({
          success: false,
          message:
            "Job application not found."
        });
      }

      await jobRef.delete();

      res.status(200).json({
        success: true,
        message:
          "Job application deleted successfully."
      });

    } catch (error) {
      console.error(
        "Delete job error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to delete job application."
      });
    }
  }
);


// =====================================
// GEMINI AI JOB ANALYSIS
// POST /api/analyze-job
// =====================================

app.post(
  "/api/analyze-job",
  authMiddleware,
  async (req, res) => {

    try {
      const { description } = req.body;

      if (
        !description ||
        typeof description !== "string"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "A valid job description is required."
        });
      }

      const analysis =
        await analyzeJobDescription(
          description
        );

      res.status(200).json({
        success: true,
        analysis
      });

    } catch (error) {
      console.error(
        "Gemini analysis API error:",
        error.message
      );

      res.status(500).json({
        success: false,
        message:
          error.message ||
          "Failed to analyze job description."
      });
    }
  }
);


// =====================================
// SERVE FRONTEND
// =====================================

app.use(
  express.static(
    path.join(__dirname, "../frontend")
  )
);

app.get("*", (req, res) => {
  res.sendFile(
    path.join(
      __dirname,
      "../frontend",
      "index.html"
    )
  );
});


// =====================================
// START SERVER
// =====================================

app.listen(PORT, () => {
  console.log(
    `🚀 Server running at http://localhost:${PORT}`
  );
});