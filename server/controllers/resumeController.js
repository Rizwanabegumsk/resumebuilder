
const Resume = require("../models/Resume");

// @desc    Create a new resume
// @route   POST /api/resumes
// @access  Private
const createResume = async (req, res) => {
  try {
    const {
      title,
      template,
      personalInfo,
      summary,
      education,
      experience,
      internships,
      skills,
      projects,
      certifications,
      achievements,
      languages,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Resume title is required",
      });
    }

    const resume = await Resume.create({
      user: req.user._id,
      title: title.trim(),
      template: template || "modern",
      personalInfo: personalInfo || {},
      summary: summary || "",
      education: education || [],
      experience: experience || [],
      internships: internships || [],
      skills: skills || [],
      projects: projects || [],
      certifications: certifications || [],
      achievements: achievements || [],
      languages: languages || [],
    });

    return res.status(201).json({
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    console.error("Create Resume Error:", error.message);

    return res.status(500).json({
      message: "Failed to create resume",
    });
  }
};

// @desc    Get all resumes of logged-in user
// @route   GET /api/resumes
// @access  Private
const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json(resumes);
  } catch (error) {
    console.error("Get Resumes Error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch resumes",
    });
  }
};

// @desc    Get a single resume
// @route   GET /api/resumes/:id
// @access  Private
const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    return res.status(200).json(resume);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid resume ID",
      });
    }

    console.error("Get Resume Error:", error.message);

    return res.status(500).json({
      message: "Failed to fetch resume",
    });
  }
};

// @desc    Update an existing resume
// @route   PUT /api/resumes/:id
// @access  Private
const updateResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    const allowedFields = [
      "title",
      "template",
      "personalInfo",
      "summary",
      "education",
      "experience",
      "internships",
      "skills",
      "projects",
      "certifications",
      "achievements",
      "languages",
    ];

    allowedFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        resume[field] = req.body[field];
      }
    });

    await resume.save();

    return res.status(200).json({
      message: "Resume updated successfully",
      resume,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid resume ID",
      });
    }

    console.error("Update Resume Error:", error.message);

    return res.status(500).json({
      message: "Failed to update resume",
    });
  }
};

// @desc    Delete a resume
// @route   DELETE /api/resumes/:id
// @access  Private
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      message: "Resume deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid resume ID",
      });
    }

    console.error("Delete Resume Error:", error.message);

    return res.status(500).json({
      message: "Failed to delete resume",
    });
  }
};

module.exports = {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume,
};
