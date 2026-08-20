require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

/* =========================================
   CONFIGURATION
========================================= */

const PORT = process.env.PORT || 5000;


/* =========================================
   MIDDLEWARE
========================================= */

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));


/* =========================================
   HEALTH CHECK
========================================= */

app.get("/", (req, res) => {

  res.json({
    success: true,
    message: "🤖 AI Job Application Tracker API is running",
    version: "1.0.0"
  });

});


app.get("/api/health", (req, res) => {

  res.json({
    success: true,
    status: "OK",
    server: "AI Job Application Tracker",
    timestamp: new Date().toISOString()
  });

});


/* =========================================
   JOB ROUTES
========================================= */

try {

  const jobRoutes =
    require("./routes/jobRoutes");

  app.use(
    "/api/jobs",
    jobRoutes
  );

  console.log("✅ Job routes loaded");

} catch (error) {

  console.log(
    "⚠️ Job routes not loaded yet:",
    error.message
  );

}


/* =========================================
   AI ROUTES
========================================= */

try {

  const aiRoutes =
    require("./routes/aiRoutes");

  app.use(
    "/api/ai",
    aiRoutes
  );

  console.log("✅ AI routes loaded");

} catch (error) {

  console.log(
    "⚠️ AI routes not loaded yet:",
    error.message
  );

}


/* =========================================
   404 HANDLER
========================================= */

app.use((req, res) => {

  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });

});


/* =========================================
   GLOBAL ERROR HANDLER
========================================= */

app.use((err, req, res, next) => {

  console.error(
    "❌ Server Error:",
    err.stack || err
  );

  res.status(
    err.status || 500
  ).json({

    success: false,

    message:
      err.message ||
      "Internal server error"

  });

});


/* =========================================
   START SERVER
========================================= */

app.listen(PORT, () => {

  console.log("");
  console.log("======================================");
  console.log("🤖 AI JOB APPLICATION TRACKER");
  console.log("======================================");
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`❤️ Health: http://localhost:${PORT}/api/health`);
  console.log("======================================");
  console.log("");

});