irequire("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");


/* =========================================
   GEMINI CONFIGURATION
========================================= */

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn(
    "⚠️ GEMINI_API_KEY is missing from .env"
  );
}

const genAI = new GoogleGenerativeAI(
  apiKey || ""
);


/* =========================================
   GEMINI MODEL
========================================= */

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash"
});


/* =========================================
   ANALYZE JOB DESCRIPTION
========================================= */

async function analyzeJobDescription(
  jobDescription
) {

  if (!jobDescription) {
    throw new Error(
      "Job description is required"
    );
  }


  const prompt = `
You are an expert AI career assistant.

Analyze the following job description and
return ONLY valid JSON.

Do not use Markdown.
Do not use code fences.
Do not add explanations outside the JSON.

Return exactly this structure:

{
  "jobSummary": "Short summary of the role",
  "requiredSkills": [
    "skill 1",
    "skill 2"
  ],
  "preferredSkills": [
    "skill 1",
    "skill 2"
  ],
  "keywords": [
    "keyword 1",
    "keyword 2"
  ],
  "experience": "Required experience",
  "education": "Required education",
  "responsibilities": [
    "responsibility 1",
    "responsibility 2"
  ],
  "tips": [
    "career tip 1",
    "career tip 2"
  ]
}

Important:
- Keep the summary concise.
- Extract technical and soft skills.
- Identify important ATS keywords.
- Mention experience requirements.
- Mention education requirements.
- Extract major responsibilities.
- Give practical application/interview tips.
- If something is not specified, use "Not specified".
- Return valid JSON only.

JOB DESCRIPTION:

${jobDescription}
`;


  try {

    console.log(
      "🤖 Sending job description to Gemini..."
    );


    const result =
      await model.generateContent(
        prompt
      );


    const response =
      result.response;


    let text =
      response.text();


    /* -----------------------------
       CLEAN AI RESPONSE
    ----------------------------- */

    text = text
      .trim()
      .replace(/^```json/i, "")
      .replace(/^```/i, "")
      .replace(/```$/i, "")
      .trim();


    /* -----------------------------
       PARSE JSON
    ----------------------------- */

    let analysis;

    try {

      analysis =
        JSON.parse(text);

    } catch (parseError) {

      console.error(
        "❌ Gemini returned invalid JSON:"
      );

      console.error(text);

      throw new Error(
        "Gemini returned an invalid analysis format"
      );

    }


    /* -----------------------------
       NORMALIZE RESPONSE
    ----------------------------- */

    return {

      jobSummary:
        analysis.jobSummary ||
        "Not specified",

      requiredSkills:
        Array.isArray(
          analysis.requiredSkills
        )
          ? analysis.requiredSkills
          : [],

      preferredSkills:
        Array.isArray(
          analysis.preferredSkills
        )
          ? analysis.preferredSkills
          : [],

      keywords:
        Array.isArray(
          analysis.keywords
        )
          ? analysis.keywords
          : [],

      experience:
        analysis.experience ||
        "Not specified",

      education:
        analysis.education ||
        "Not specified",

      responsibilities:
        Array.isArray(
          analysis.responsibilities
        )
          ? analysis.responsibilities
          : [],

      tips:
        Array.isArray(
          analysis.tips
        )
          ? analysis.tips
          : []

    };

  } catch (error) {

    console.error(
      "❌ Gemini API Error:",
      error.message
    );

    throw new Error(
      "Unable to analyze the job description with Gemini AI"
    );

  }

}


/* =========================================
   EXPORT
========================================= */

module.exports = {
  analyzeJobDescription
};