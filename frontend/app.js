  // =====================================
// AI JOB APPLICATION TRACKER - APP.JS
// =====================================

const API_URL = "/api/jobs";

// =====================================
// DOM ELEMENTS
// =====================================

const jobForm = document.getElementById("jobForm");
const jobList = document.getElementById("jobList");

const companyInput = document.getElementById("company");
const positionInput = document.getElementById("position");
const deadlineInput = document.getElementById("deadline");
const statusInput = document.getElementById("status");
const descriptionInput = document.getElementById("description");

const submitButton = jobForm.querySelector(
  'button[type="submit"]'
);

const analyzeBtn = document.getElementById("analyzeBtn");
const analysisResult = document.getElementById("analysisResult");

const totalJobs = document.getElementById("totalJobs");
const appliedJobs = document.getElementById("appliedJobs");
const interviewJobs = document.getElementById("interviewJobs");
const offerJobs = document.getElementById("offerJobs");

const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userAvatar = document.getElementById("userAvatar");

// Search + Filter + Sort
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const sortSelect = document.getElementById("sortSelect");

// =====================================
// APP STATE
// =====================================

let editingJobId = null;
let allApplications = [];


// =====================================
// AUTH HEADERS
// =====================================

async function getAuthHeaders() {
  const user = auth.currentUser;

  if (!user) {
    window.location.href = "login.html";
    throw new Error("User is not authenticated");
  }

  const token = await user.getIdToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  };
}


// =====================================
// AUTH GUARD
// =====================================

auth.onAuthStateChanged(async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const name =
    user.displayName ||
    user.email?.split("@")[0] ||
    "User";

  if (userName) {
    userName.textContent = name;
  }

  if (userEmail) {
    userEmail.textContent = user.email || "";
  }

  if (userAvatar) {
    userAvatar.textContent =
      name.charAt(0).toUpperCase();
  }

  await loadApplications();
});


// =====================================
// LOGOUT
// =====================================

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    const confirmed = confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) return;

    try {
      await auth.signOut();
      window.location.href = "login.html";

    } catch (error) {
      console.error("Logout error:", error);
      alert("Failed to logout.");
    }
  });
}


// =====================================
// LOAD APPLICATIONS
// =====================================

async function loadApplications() {
  try {
    if (jobList) {
      jobList.innerHTML = `
        <p class="empty">Loading applications...</p>
      `;
    }

    const response = await fetch(API_URL, {
      headers: await getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
        "Failed to load applications"
      );
    }

    allApplications = data.jobs || [];

    updateDashboard(allApplications);

    applyFiltersAndSort();

  } catch (error) {
    console.error("Load error:", error);

    if (jobList) {
      jobList.innerHTML = `
        <p class="empty">
          Unable to load applications.
          Please try again.
        </p>
      `;
    }
  }
}


// =====================================
// ADD OR UPDATE APPLICATION
// =====================================

if (jobForm) {
  jobForm.addEventListener(
    "submit",
    async (event) => {
      event.preventDefault();

      const jobData = {
        company: companyInput.value.trim(),
        position: positionInput.value.trim(),
        deadline: deadlineInput.value,
        status: statusInput.value,
        description: descriptionInput.value.trim()
      };

      if (!jobData.company || !jobData.position) {
        alert(
          "Company name and job position are required."
        );
        return;
      }

      const isEditing = Boolean(editingJobId);

      try {
        submitButton.disabled = true;

        submitButton.textContent = isEditing
          ? "Saving Changes..."
          : "Saving Application...";

        const url = isEditing
          ? `${API_URL}/${editingJobId}`
          : API_URL;

        const method = isEditing
          ? "PUT"
          : "POST";

        const response = await fetch(url, {
          method,
          headers: await getAuthHeaders(),
          body: JSON.stringify(jobData)
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ||
            "Failed to save application"
          );
        }

        alert(
          isEditing
            ? "Application updated successfully!"
            : "Application added successfully!"
        );

        resetForm();
        await loadApplications();

      } catch (error) {
        console.error("Save error:", error);

        alert(
          error.message ||
          "Failed to save application."
        );

      } finally {
        submitButton.disabled = false;

        if (!editingJobId) {
          submitButton.textContent =
            "Save Application";
        }
      }
    }
  );
}


// =====================================
// START EDIT
// =====================================

async function startEdit(id) {
  try {
    const response = await fetch(
      `${API_URL}/${id}`,
      {
        headers: await getAuthHeaders()
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
        "Failed to load application"
      );
    }

    const job = data.job;

    editingJobId = job.id;

    companyInput.value = job.company || "";
    positionInput.value = job.position || "";
    deadlineInput.value = job.deadline || "";
    statusInput.value = job.status || "Saved";
    descriptionInput.value =
      job.description || "";

    submitButton.textContent = "Save Changes";

    addCancelButton();

    const formSection =
      document.getElementById("add-job");

    if (formSection) {
      formSection.scrollIntoView({
        behavior: "smooth"
      });
    }

  } catch (error) {
    console.error("Edit error:", error);

    alert(
      error.message ||
      "Failed to load job application."
    );
  }
}


// =====================================
// ADD CANCEL EDIT BUTTON
// =====================================

function addCancelButton() {
  const existingButton =
    document.getElementById("cancelEditBtn");

  if (existingButton) return;

  const cancelButton =
    document.createElement("button");

  cancelButton.type = "button";
  cancelButton.id = "cancelEditBtn";
  cancelButton.className = "cancel-edit-btn";
  cancelButton.textContent = "Cancel";

  cancelButton.addEventListener(
    "click",
    resetForm
  );

  const formActions =
    document.querySelector(".form-actions");

  if (formActions) {
    formActions.appendChild(cancelButton);
  } else {
    submitButton.parentElement.appendChild(
      cancelButton
    );
  }
}


// =====================================
// RESET FORM
// =====================================

function resetForm() {
  if (jobForm) {
    jobForm.reset();
  }

  editingJobId = null;

  if (submitButton) {
    submitButton.textContent =
      "Save Application";
  }

  const cancelButton =
    document.getElementById("cancelEditBtn");

  if (cancelButton) {
    cancelButton.remove();
  }
}


// =====================================
// DELETE APPLICATION
// =====================================

async function deleteApplication(id) {
  const confirmed = confirm(
    "Are you sure you want to delete this application?"
  );

  if (!confirmed) return;

  try {
    const response = await fetch(
      `${API_URL}/${id}`,
      {
        method: "DELETE",
        headers: await getAuthHeaders()
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
        "Failed to delete application"
      );
    }

    if (editingJobId === id) {
      resetForm();
    }

    await loadApplications();

    alert(
      "Job application deleted successfully!"
    );

  } catch (error) {
    console.error("Delete error:", error);

    alert(
      error.message ||
      "Failed to delete application."
    );
  }
}


// =====================================
// SEARCH + FILTER + SORT
// =====================================

function applyFiltersAndSort() {
  let applications = [...allApplications];

  const searchTerm =
    searchInput?.value
      .trim()
      .toLowerCase() || "";

  const selectedStatus =
    statusFilter?.value || "All";

  const sortValue =
    sortSelect?.value || "newest";


  // SEARCH
  if (searchTerm) {
    applications = applications.filter((job) => {
      const company =
        (job.company || "").toLowerCase();

      const position =
        (job.position || "").toLowerCase();

      return (
        company.includes(searchTerm) ||
        position.includes(searchTerm)
      );
    });
  }


  // STATUS FILTER
  if (selectedStatus !== "All") {
    applications = applications.filter(
      (job) =>
        job.status === selectedStatus
    );
  }


  // SORT
  applications.sort((a, b) => {

    if (sortValue === "newest") {
      return getDateValue(b.createdAt) -
        getDateValue(a.createdAt);
    }

    if (sortValue === "oldest") {
      return getDateValue(a.createdAt) -
        getDateValue(b.createdAt);
    }

    if (sortValue === "deadline") {
      return getDeadlineValue(a.deadline) -
        getDeadlineValue(b.deadline);
    }

    if (sortValue === "company") {
      return (a.company || "").localeCompare(
        b.company || ""
      );
    }

    return 0;
  });

  renderApplications(applications);
}


// =====================================
// RENDER APPLICATIONS
// =====================================

function renderApplications(applications) {
  if (!jobList) return;

  if (!applications.length) {
    jobList.innerHTML = `
      <p class="empty">
        No matching job applications found.
      </p>
    `;

    return;
  }

  jobList.innerHTML = applications
    .map((job) => `
      <div class="job-card">

        <div class="job-info">

          <h3>
            ${escapeHTML(job.position)}
          </h3>

          <p class="company-name">
            ${escapeHTML(job.company)}
          </p>

          ${
            job.deadline
              ? `
                <p class="job-deadline">
                  📅 Deadline:
                  ${formatDate(job.deadline)}
                </p>
              `
              : `
                <p class="job-deadline">
                  📅 No deadline
                </p>
              `
          }

        </div>


        <div class="job-actions">

          <span class="status">
            ${escapeHTML(job.status || "Saved")}
          </span>

          <button
            type="button"
            class="edit-btn"
            onclick="startEdit('${job.id}')"
          >
            ✏️ Edit
          </button>

          <button
            type="button"
            class="delete-btn"
            onclick="deleteApplication('${job.id}')"
          >
            🗑️ Delete
          </button>

        </div>

      </div>
    `)
    .join("");
}


// =====================================
// SEARCH / FILTER / SORT EVENTS
// =====================================

if (searchInput) {
  searchInput.addEventListener(
    "input",
    applyFiltersAndSort
  );
}

if (statusFilter) {
  statusFilter.addEventListener(
    "change",
    applyFiltersAndSort
  );
}

if (sortSelect) {
  sortSelect.addEventListener(
    "change",
    applyFiltersAndSort
  );
}


// =====================================
// GEMINI AI ANALYSIS
// =====================================

if (analyzeBtn) {
  analyzeBtn.addEventListener(
    "click",
    async () => {
      const description =
        descriptionInput.value.trim();

      if (!description) {
        alert(
          "Please enter a job description first."
        );

        descriptionInput.focus();
        return;
      }

      try {
        analyzeBtn.disabled = true;

        analyzeBtn.textContent =
          "🤖 Analyzing...";

        if (analysisResult) {
          analysisResult.style.display =
            "block";

          analysisResult.innerHTML = `
            <p>
              🤖 AI is analyzing the job description...
            </p>
          `;
        }

        const response = await fetch(
          "/api/analyze-job",
          {
            method: "POST",
            headers: await getAuthHeaders(),
            body: JSON.stringify({
              description
            })
          }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ||
            "AI analysis failed"
          );
        }

        displayAnalysis(data.analysis);

      } catch (error) {
        console.error("AI error:", error);

        if (analysisResult) {
          analysisResult.innerHTML = `
            <p class="analysis-error">
              ${escapeHTML(
                error.message ||
                "AI analysis failed. Please try again."
              )}
            </p>
          `;
        }

      } finally {
        analyzeBtn.disabled = false;

        analyzeBtn.textContent =
          "🤖 Analyze with AI";
      }
    }
  );
}


// =====================================
// DISPLAY AI ANALYSIS
// =====================================

function displayAnalysis(analysis = {}) {
  if (!analysisResult) return;

  analysisResult.style.display = "block";

  analysisResult.innerHTML = `
    <div class="analysis-header">

      <span>🤖</span>

      <div>
        <h3>AI Job Analysis</h3>

        <p>
          Gemini analyzed this job description
        </p>
      </div>

    </div>


    <div class="analysis-section">
      <h4>Job Summary</h4>

      <p>
        ${escapeHTML(
          analysis.summary || "Not specified"
        )}
      </p>
    </div>


    <div class="analysis-grid">

      <div class="analysis-section">
        <h4>Required Skills</h4>

        ${createSkillList(
          analysis.requiredSkills
        )}
      </div>


      <div class="analysis-section">
        <h4>Preferred Skills</h4>

        ${createSkillList(
          analysis.preferredSkills
        )}
      </div>

    </div>


    <div class="analysis-grid">

      <div class="analysis-section">
        <h4>Experience</h4>

        <p>
          ${escapeHTML(
            analysis.experience || "Not specified"
          )}
        </p>
      </div>


      <div class="analysis-section">
        <h4>Education</h4>

        <p>
          ${escapeHTML(
            analysis.education || "Not specified"
          )}
        </p>
      </div>

    </div>


    <div class="analysis-section">
      <h4>Important Keywords</h4>

      ${createSkillList(analysis.keywords)}
    </div>


    <div class="analysis-section">
      <h4>Recommendations</h4>

      ${createRecommendationList(
        analysis.recommendations
      )}
    </div>
  `;
}


// =====================================
// CREATE SKILL TAGS
// =====================================

function createSkillList(skills = []) {
  if (!Array.isArray(skills) || !skills.length) {
    return "<p>Not specified</p>";
  }

  return `
    <div class="skill-list">
      ${skills
        .map(
          (skill) => `
            <span class="skill-tag">
              ${escapeHTML(skill)}
            </span>
          `
        )
        .join("")}
    </div>
  `;
}


// =====================================
// CREATE RECOMMENDATION LIST
// =====================================

function createRecommendationList(items = []) {
  if (!Array.isArray(items) || !items.length) {
    return "<p>No recommendations available.</p>";
  }

  return `
    <ul class="recommendation-list">
      ${items
        .map(
          (item) => `
            <li>
              ${escapeHTML(item)}
            </li>
          `
        )
        .join("")}
    </ul>
  `;
}


// =====================================
// UPDATE DASHBOARD STATISTICS
// =====================================

function updateDashboard(applications) {
  if (totalJobs) {
    totalJobs.textContent =
      applications.length;
  }

  if (appliedJobs) {
    appliedJobs.textContent =
      applications.filter(
        (job) => job.status === "Applied"
      ).length;
  }

  if (interviewJobs) {
    interviewJobs.textContent =
      applications.filter(
        (job) => job.status === "Interview"
      ).length;
  }

  if (offerJobs) {
    offerJobs.textContent =
      applications.filter(
        (job) => job.status === "Offer"
      ).length;
  }
}


// =====================================
// DATE HELPERS
// =====================================

function getDateValue(dateValue) {
  if (!dateValue) return 0;

  // Firestore Timestamp support
  if (dateValue.seconds) {
    return dateValue.seconds * 1000;
  }

  const date = new Date(dateValue);
  const time = date.getTime();

  return Number.isNaN(time) ? 0 : time;
}


function getDeadlineValue(deadline) {
  if (!deadline) {
    return new Date("9999-12-31").getTime();
  }

  const date = new Date(
    `${deadline}T00:00:00`
  );

  const time = date.getTime();

  return Number.isNaN(time)
    ? new Date("9999-12-31").getTime()
    : time;
}


function formatDate(dateString) {
  if (!dateString) return "";

  const date = new Date(
    `${dateString}T00:00:00`
  );

  if (Number.isNaN(date.getTime())) {
    return String(dateString);
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "short",
      year: "numeric"
    }
  );
}


// =====================================
// SECURITY - ESCAPE HTML
// =====================================

function escapeHTML(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


// =====================================
// MAKE FUNCTIONS AVAILABLE TO HTML
// =====================================

window.startEdit = startEdit;
window.deleteApplication = deleteApplication;