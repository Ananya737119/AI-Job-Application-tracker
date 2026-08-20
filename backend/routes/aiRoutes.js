const express = require("express");

const router = express.Router();

const {
  analyzeJobDescription
} = require("../gemini");


/* =========================================
   POST /api/ai/analyze
   Analyze Job Description
========================================= */

router.post("/analyze", async (req, res) => {

  try {

    const {
      jobDescription
    } = req.body;


    /* -----------------------------
       VALIDATION
    ----------------------------- */

    if (
      !jobDescription ||
      typeof jobDescription !== "string"
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Job description is required"

      });

    }


    const cleanedDescription =
      jobDescription.trim();


    if (
      cleanedDescription.length < 20
    ) {

      return res.status(400).json({

        success: false,

        message:
          "Job description must contain at least 20 characters"

      });

    }


    /* -----------------------------
       AI ANALYSIS
    ----------------------------- */

    console.log(
      "🤖 Starting AI job analysis..."
    );


    const analysis =
      await analyzeJobDescription(
        cleanedDescription
      );


    /* -----------------------------
       RESPONSE
    ----------------------------- */

    return res.status(200).json({

      success: true,

      message:
        "Job description analyzed successfully",

      analysis

    });

  } catch (error) {

    console.error(
      "❌ AI route error:",
      error
    );


    return res.status(500).json({

      success: false,

      message:
        error.message ||
        "AI analysis failed"

    });

  }

});


/* =========================================
   AI HEALTH CHECK
   GET /api/ai/health
========================================= */

router.get("/health", (req, res) => {

  return res.status(200).json({

    success: true,

    service:
      "Gemini AI Job Analyzer",

    status:
      "available"

  });

});


module.exports = router;