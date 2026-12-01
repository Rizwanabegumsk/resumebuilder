
const model = require("../config/gemini");
const { generateSummaryPrompt } = require("../utils/prompts");

// Generate Resume Summary
const generateSummary = async (req, res) => {
  try {
    const {
      name,
      title,
      skills = [],
      experience = [],
      education = [],
    } = req.body;

    const candidateName = name || title || "Professional";

    const prompt = `
${generateSummaryPrompt(candidateName, skills, experience)}

Candidate Name:
${candidateName}

Education Details:
${JSON.stringify(education, null, 2)}

Instructions:
- Write a professional resume summary.
- Highlight relevant skills and experience.
- Use the education details where relevant.
- Keep it concise, clear, and suitable for a resume.
- Return only the summary, without headings or explanations.
`;

    const result = await model.generateContent(prompt);
    const summary = result.response.text();

    if (!summary) {
      return res.status(500).json({
        message: "Gemini returned an empty summary.",
      });
    }

    res.status(200).json({ summary });
  } catch (error) {
    console.error("Gemini Summary Error:", error);

    res.status(500).json({
      message: error.message || "Failed to generate resume summary.",
    });
  }
};

// Generate Skills Description
const generateSkills = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Job title is required.",
      });
    }

    const prompt = `
Generate 10 professional technical skills for a ${title}.
Return only the skills separated by commas.
`;

    const result = await model.generateContent(prompt);
    const skills = result.response.text();

    res.status(200).json({ skills });
  } catch (error) {
    console.error("Gemini Skills Error:", error);

    res.status(500).json({
      message: error.message || "Failed to generate skills.",
    });
  }
};

// Generate Cover Letter
const generateCoverLetter = async (req, res) => {
  try {
    const { title, company } = req.body;

    const prompt = `
Write a professional cover letter.

Job Title:
${title}

Company:
${company}

Length:
Around 250 words.
`;

    const result = await model.generateContent(prompt);
    const coverLetter = result.response.text();

    res.status(200).json({ coverLetter });
  } catch (error) {
    console.error("Gemini Cover Letter Error:", error);

    res.status(500).json({
      message: error.message || "Failed to generate cover letter.",
    });
  }
};

module.exports = {
  generateSummary,
  generateSkills,
  generateCoverLetter,
};
