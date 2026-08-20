/* =========================================
   AI JOB APPLICATION TRACKER
   Dashboard JavaScript
========================================= */

import {
  auth,
  watchAuthState,
  logoutUser
} from "./firebase-config.js";


/* =========================================
   CONFIGURATION
========================================= */

const API_BASE_URL =
  "http://localhost:5000/api";


/* =========================================
   DOM ELEMENTS
========================================= */

const userNameElement =
  document.getElementById("userName");

const logoutButton =
  document.getElementById("logoutBtn");

const jobForm =
  document.getElementById("jobForm");

const applicationsBody =
  document.getElementById("applicationsBody");

const emptyState =
  document.getElementById("emptyState");

const totalApplications =
  document.getElementById("totalApplications");

const appliedCount =
  document.getElementById("appliedCount");

const interviewCount =
  document.getElementById("interviewCount");

const offerCount =
  document.getElementById("offerCount");

const jobDescription =
  document.getElementById("jobDescription");

const analyzeButton =
  document.getElementById("analyzeBtn");

const aiResult =
  document.getElementById("aiResult");

const aiStatus =
  document.getElementById("aiStatus");

const dashboardMessage =
  document.getElementById("dashboardMessage");


/* =========================================
   CURRENT USER
========================================= */

let currentUser = null;


/* =========================================
   AUTHENTICATION
========================================= */

watchAuthState(async (user) => {

  if (!user) {

    window.location.href =
      "login.html";

    return;

  }


  currentUser = user;


  if (userNameElement) {

    userNameElement.textContent =
      user.displayName ||
      user.email ||
      "User";

  }


  await loadApplications();

});


/* =========================================
   LOGOUT
========================================= */

if (logoutButton) {

  logoutButton.addEventListener(
    "click",
    async () => {

      await logoutUser();

    }
  );

}


/* =========================================
   ADD JOB APPLICATION
========================================= */

if (jobForm) {

  jobForm.addEventListener(
    "submit",
    async (event) => {

      event.preventDefault();


      if (!currentUser) {

        showMessage(
          "Please login first.",
          "error"
        );

        return;

      }


      const formData =
        new FormData(jobForm);


      const jobData = {

        userId:
          currentUser.uid,

        company:
          formData.get("company")?.trim(),

        position:
          formData.get("position")?.trim(),

        location:
          formData.get("location")?.trim(),

        jobType:
          formData.get("jobType") ||
          "Full-time",

        status:
          formData.get("status") ||
          "Applied",

        applicationDate:
          formData.get("applicationDate"),

        jobUrl:
          formData.get("jobUrl")?.trim(),

        notes:
          formData.get("notes")?.trim()

      };


      try {

        setButtonLoading(
          jobForm.querySelector(
            'button[type="submit"]'
          ),
          true,
          "Adding..."
        );


        const response =
          await fetch(
            `${API_BASE_URL}/jobs`,
            {

              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body:
                JSON.stringify(jobData)

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to add application"
          );

        }


        showMessage(
          "Job application added successfully!",
          "success"
        );


        jobForm.reset();


        await loadApplications();

      } catch (error) {

        console.error(
          "Add application error:",
          error
        );


        showMessage(
          error.message ||
          "Failed to add application.",
          "error"
        );

      } finally {

        setButtonLoading(
          jobForm.querySelector(
            'button[type="submit"]'
          ),
          false,
          "Add Application"
        );

      }

    }
  );

}


/* =========================================
   LOAD APPLICATIONS
========================================= */

async function loadApplications() {

  if (!currentUser) {
    return;
  }


  try {

    const response =
      await fetch(
        `${API_BASE_URL}/jobs?userId=${encodeURIComponent(
          currentUser.uid
        )}`
      );


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Failed to load applications"
      );

    }


    const jobs =
      data.jobs || [];


    renderApplications(jobs);

    updateStatistics(jobs);

  } catch (error) {

    console.error(
      "Load applications error:",
      error
    );


    if (applicationsBody) {

      applicationsBody.innerHTML = `
        <tr>
          <td colspan="7">
            <div class="empty-state">
              <div>⚠️</div>
              <h3>Unable to load applications</h3>
              <p>
                Make sure the backend server is running.
              </p>
            </div>
          </td>
        </tr>
      `;

    }

  }

}


/* =========================================
   RENDER APPLICATIONS
========================================= */

function renderApplications(jobs) {

  if (!applicationsBody) {
    return;
  }


  if (!jobs.length) {

    applicationsBody.innerHTML = "";

    if (emptyState) {
      emptyState.style.display =
        "block";
    }

    return;

  }


  if (emptyState) {
    emptyState.style.display =
      "none";
  }


  applicationsBody.innerHTML =
    jobs.map((job) => {

      const statusClass =
        normalizeStatus(
          job.status
        );


      return `

        <tr>

          <td>
            <strong>
              ${escapeHTML(
                job.company || "-"
              )}
            </strong>
          </td>

          <td>
            ${escapeHTML(
              job.position || "-"
            )}
          </td>

          <td>
            ${escapeHTML(
              job.location || "-"
            )}
          </td>

          <td>
            ${escapeHTML(
              job.applicationDate || "-"
            )}
          </td>

          <td>

            <span class="status ${statusClass}">
              ${escapeHTML(
                job.status || "Applied"
              )}
            </span>

          </td>

          <td>

            <div class="table-actions">

              ${
                job.jobUrl
                  ? `
                    <a
                      href="${escapeAttribute(
                        job.jobUrl
                      )}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="view-btn"
                    >
                      View
                    </a>
                  `
                  : ""
              }

              <button
                class="delete-btn"
                data-id="${escapeAttribute(
                  job._id
                )}"
              >
                Delete
              </button>

            </div>

          </td>

        </tr>

      `;

    }).join("");


  document
    .querySelectorAll(".delete-btn")
    .forEach((button) => {

      button.addEventListener(
        "click",
        () => {

          deleteApplication(
            button.dataset.id
          );

        }
      );

    });

}


/* =========================================
   DELETE APPLICATION
========================================= */

async function deleteApplication(
  jobId
) {

  if (!jobId) {
    return;
  }


  const confirmed =
    window.confirm(
      "Are you sure you want to delete this application?"
    );


  if (!confirmed) {
    return;
  }


  try {

    const response =
      await fetch(
        `${API_BASE_URL}/jobs/${encodeURIComponent(
          jobId
        )}`,
        {
          method: "DELETE"
        }
      );


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "Failed to delete application"
      );

    }


    showMessage(
      "Application deleted successfully.",
      "success"
    );


    await loadApplications();

  } catch (error) {

    console.error(
      "Delete application error:",
      error
    );


    showMessage(
      error.message ||
      "Failed to delete application.",
      "error"
    );

  }

}


/* =========================================
   UPDATE STATISTICS
========================================= */

function updateStatistics(jobs) {

  const total =
    jobs.length;


  const applied =
    jobs.filter(
      job =>
        normalizeStatus(
          job.status
        ) === "applied"
    ).length;


  const interviews =
    jobs.filter(
      job =>
        normalizeStatus(
          job.status
        ) === "interview"
    ).length;


  const offers =
    jobs.filter(
      job =>
        normalizeStatus(
          job.status
        ) === "offer"
    ).length;


  if (totalApplications) {
    totalApplications.textContent =
      total;
  }


  if (appliedCount) {
    appliedCount.textContent =
      applied;
  }


  if (interviewCount) {
    interviewCount.textContent =
      interviews;
  }


  if (offerCount) {
    offerCount.textContent =
      offers;
  }

}


/* =========================================
   GEMINI AI ANALYSIS
========================================= */

if (analyzeButton) {

  analyzeButton.addEventListener(
    "click",
    analyzeJobDescription
  );

}


async function analyzeJobDescription() {

  const description =
    jobDescription?.value.trim();


  if (!description) {

    setAIStatus(
      "Please enter a job description.",
      "error"
    );

    return;

  }


  if (description.length < 20) {

    setAIStatus(
      "Please enter a more detailed job description.",
      "error"
    );

    return;

  }


  try {

    setButtonLoading(
      analyzeButton,
      true,
      "Analyzing..."
    );


    setAIStatus(
      "Gemini AI is analyzing the job description...",
      ""
    );


    const response =
      await fetch(
        `${API_BASE_URL}/ai/analyze`,
        {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify({
              jobDescription:
                description
            })

        }
      );


    const data =
      await response.json();


    if (!response.ok) {

      throw new Error(
        data.message ||
        "AI analysis failed"
      );

    }


    renderAIResult(
      data.analysis
    );


    setAIStatus(
      "Analysis completed successfully.",
      "success"
    );

  } catch (error) {

    console.error(
      "AI analysis error:",
      error
    );


    setAIStatus(
      error.message ||
      "Unable to analyze job description.",
      "error"
    );

  } finally {

    setButtonLoading(
      analyzeButton,
      false,
      "Analyze with AI"
    );

  }

}


/* =========================================
   RENDER AI RESULT
========================================= */

function renderAIResult(
  analysis
) {

  if (!aiResult) {
    return;
  }


  const skills =
    Array.isArray(
      analysis.requiredSkills
    )
      ? analysis.requiredSkills
      : [];


  const preferredSkills =
    Array.isArray(
      analysis.preferredSkills
    )
      ? analysis.preferredSkills
      : [];


  const keywords =
    Array.isArray(
      analysis.keywords
    )
      ? analysis.keywords
      : [];


  const responsibilities =
    Array.isArray(
      analysis.responsibilities
    )
      ? analysis.responsibilities
      : [];


  const tips =
    Array.isArray(
      analysis.tips
    )
      ? analysis.tips
      : [];


  aiResult.innerHTML = `

    <div class="ai-result-header">

      <div class="ai-result-icon">
        🤖
      </div>

      <div>
        <span>AI ANALYSIS</span>
        <h3>Job Insights</h3>
      </div>

    </div>


    <div class="ai-result-section">

      <span>JOB SUMMARY</span>

      <p>
        ${escapeHTML(
          analysis.jobSummary ||
          "Not specified"
        )}
      </p>

    </div>


    <div class="ai-result-section">

      <span>REQUIRED SKILLS</span>

      <div class="result-tags">

        ${
          skills.length
            ? skills
                .map(
                  skill =>
                    `<span class="result-tag">
                      ${escapeHTML(skill)}
                    </span>`
                )
                .join("")
            : "<span>Not specified</span>"
        }

      </div>

    </div>


    <div class="ai-result-section">

      <span>PREFERRED SKILLS</span>

      <div class="result-tags">

        ${
          preferredSkills.length
            ? preferredSkills
                .map(
                  skill =>
                    `<span class="result-tag">
                      ${escapeHTML(skill)}
                    </span>`
                )
                .join("")
            : "<span>Not specified</span>"
        }

      </div>

    </div>


    <div class="ai-result-section">

      <span>ATS KEYWORDS</span>

      <div class="result-tags">

        ${
          keywords.length
            ? keywords
                .map(
                  keyword =>
                    `<span class="result-tag">
                      ${escapeHTML(keyword)}
                    </span>`
                )
                .join("")
            : "<span>Not specified</span>"
        }

      </div>

    </div>


    <div class="ai-result-section">

      <span>EXPERIENCE</span>

      <p>
        ${escapeHTML(
          analysis.experience ||
          "Not specified"
        )}
      </p>

    </div>


    <div class="ai-result-section">

      <span>EDUCATION</span>

      <p>
        ${escapeHTML(
          analysis.education ||
          "Not specified"
        )}
      </p>

    </div>


    <div class="ai-result-section">

      <span>RESPONSIBILITIES</span>

      <ul>

        ${
          responsibilities.length
            ? responsibilities
                .map(
                  item =>
                    `<li>
                      ${escapeHTML(item)}
                    </li>`
                )
                .join("")
            : "<li>Not specified</li>"
        }

      </ul>

    </div>


    <div class="ai-result-section">

      <span>APPLICATION TIPS</span>

      <ul>

        ${
          tips.length
            ? tips
                .map(
                  tip =>
                    `<li>
                      ${escapeHTML(tip)}
                    </li>`
                )
                .join("")
            : "<li>No tips available</li>"
        }

      </ul>

    </div>

  `;

}


/* =========================================
   UI HELPERS
========================================= */

function showMessage(
  message,
  type = ""
) {

  if (!dashboardMessage) {
    return;
  }


  dashboardMessage.textContent =
    message;


  dashboardMessage.className =
    `dashboard-message ${type}`;


  setTimeout(() => {

    dashboardMessage.textContent =
      "";

    dashboardMessage.className =
      "dashboard-message";

  }, 4000);

}


function setAIStatus(
  message,
  type = ""
) {

  if (!aiStatus) {
    return;
  }


  aiStatus.textContent =
    message;


  aiStatus.className =
    `ai-status ${type}`;

}


function setButtonLoading(
  button,
  loading,
  loadingText
) {

  if (!button) {
    return;
  }


  if (loading) {

    button.dataset.originalText =
      button.textContent;

    button.textContent =
      loadingText;

    button.disabled = true;

  } else {

    button.textContent =
      button.dataset.originalText ||
      "Submit";

    button.disabled = false;

  }

}


/* =========================================
   SECURITY HELPERS
========================================= */

function escapeHTML(value) {

  return String(value ?? "")
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );

}


function escapeAttribute(value) {

  return escapeHTML(value);

}


/* =========================================
   STATUS NORMALIZER
========================================= */

function normalizeStatus(
  status
) {

  return String(
    status || "Applied"
  )
    .toLowerCase()
    .trim()
    .replace(
      /\s+/g,
      "-"
    );

}