import { analyzeJobDescription } from "../gemini.js";

export const analyzeJob = async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid job description."
      });
    }

    const analysis = await analyzeJobDescription(jobDescription);

    return res.status(200).json({
      success: true,
      message: "Job description analyzed successfully",
      analysis
    });
  } catch (error) {
    console.error("AI Controller Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "AI analysis failed. Please try again."
    });
  }
};