// =====================================
// GEMINI AI JOB DESCRIPTION ANALYSIS
// backend/gemini.js
// =====================================

const { GoogleGenerativeAI } = require(
  "@google/generative-ai"
);


// =====================================
// GEMINI CONFIGURATION
// =====================================

if (!process.env.GEMINI_API_KEY) {
  throw new Error(
    "GEMINI_API_KEY is missing in environment variables."
  );
}

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);


// =====================================
// GEMINI MODEL
// =====================================

// Change the model name here if needed.
const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash"
});


// =====================================
// CLEAN JSON RESPONSE
// =====================================

function cleanJsonResponse(text) {
  if (!text) {
    throw new Error("Empty response received from Gemini.");
  }

  let cleanedText = text.trim();

  // Remove Markdown code block if Gemini returns:
  // ```json
  // { ... }
  // ```
  cleanedText = cleanedText
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  return cleanedText;
}


// =====================================
// NORMALIZE AI RESPONSE
// =====================================

function normalizeAnalysis(data = {}) {
  return {
    summary:
      typeof data.summary === "string"
        ? data.summary
        : "Not specified",

    requiredSkills:
      Array.isArray(data.requiredSkills)
        ? data.requiredSkills
        : [],

    preferredSkills:
      Array.isArray(data.preferredSkills)
        ? data.preferredSkills
        : [],

    experience:
      typeof data.experience === "string"
        ? data.experience
        : "Not specified",

    education:
      typeof data.education === "string"
        ? data.education
        : "Not specified",

    keywords:
      Array.isArray(data.keywords)
        ? data.keywords
        : [],

    recommendations:
      Array.isArray(data.recommendations)
        ? data.recommendations
        : []
  };
}


// =====================================
// ANALYZE JOB DESCRIPTION
// =====================================

async function analyzeJobDescription(description) {

  if (
    !description ||
    typeof description !== "string" ||
    description.trim().length < 20
  ) {
    throw new Error(
      "Please provide a valid job description with at least 20 characters."
    );
  }

  const prompt = `
You are an expert career assistant and technical recruiter.

Analyze the following job description carefully.

JOB DESCRIPTION:
"""
${description.trim()}
"""

Return ONLY valid JSON.
Do not use Markdown.
Do not add explanations before or after the JSON.

Use exactly this structure:

{
  "summary": "Short professional summary of the role",
  "requiredSkills": [
    "skill 1",
    "skill 2"
  ],
  "preferredSkills": [
    "skill 1",
    "skill 2"
  ],
  "experience": "Required experience level or years",
  "education": "Education requirements",
  "keywords": [
    "keyword 1",
    "keyword 2"
  ],
  "recommendations": [
    "Recommendation for the applicant",
    "Another recommendation"
  ]
}

RULES:
1. Extract only information supported by the job description.
2. Keep skills short and specific.
3. Put mandatory skills in requiredSkills.
4. Put optional or nice-to-have skills in preferredSkills.
5. If information is unavailable, use:
   - "Not specified" for text fields.
   - [] for array fields.
6. Provide 3 to 6 useful recommendations when possible.
7. Ensure the response is valid JSON.
`;

  try {
    const result = await model.generateContent(
      prompt
    );

    const response = result.response;

    const text = response.text();

    const cleanedText = cleanJsonResponse(text);

    const parsedData = JSON.parse(
      cleanedText
    );

    return normalizeAnalysis(parsedData);

  } catch (error) {
    console.error(
      "Gemini analysis error:",
      error.message
    );

    // Give a clear error if AI returned invalid JSON
    if (error instanceof SyntaxError) {
      throw new Error(
        "Gemini returned an invalid analysis format. Please try again."
      );
    }

    throw error;
  }
}


// =====================================
// EXPORT
// =====================================

module.exports = {
  analyzeJobDescription
};