
const generateSummaryPrompt = (title, skills, experience) => {
  const formattedSkills = Array.isArray(skills)
    ? skills.join(", ")
    : skills || "Not provided";

  const formattedExperience = Array.isArray(experience)
    ? experience
        .map((item) => {
          return `
Company: ${item.company || "Not provided"}
Position: ${item.position || "Not provided"}
Duration: ${item.duration || "Not provided"}
Description: ${item.description || "Not provided"}
`;
        })
        .join("\n")
    : experience || "Not provided";

  return `
You are an expert professional resume writer and career advisor.

Create a strong, professional resume summary using the following information.

Candidate / Job Title:
${title || "Not provided"}

Skills:
${formattedSkills}

Work Experience:
${formattedExperience}

Instructions:
1. Write 3 to 5 professional sentences.
2. Highlight relevant skills and experience.
3. Use clear, formal English.
4. Focus on the candidate's strengths and career value.
5. Do not invent experience, qualifications or achievements.
6. Do not use bullet points.
7. Return only the final resume summary.
`;
};

module.exports = {
  generateSummaryPrompt,
};
