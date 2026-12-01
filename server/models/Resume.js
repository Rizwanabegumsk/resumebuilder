
const mongoose = require("mongoose");

// Education schema
const educationSchema = new mongoose.Schema({
  institution: {
    type: String,
    trim: true,
  },
  degree: {
    type: String,
    trim: true,
  },
  fieldOfStudy: {
    type: String,
    trim: true,
  },
  startYear: {
    type: String,
  },
  endYear: {
    type: String,
  },
  grade: {
    type: String,
    trim: true,
  },
});

// Work experience schema
const experienceSchema = new mongoose.Schema({
  company: {
    type: String,
    trim: true,
  },
  position: {
    type: String,
    trim: true,
  },
  duration: {
    type: String,
  },
  description: {
    type: String,
  },
});

// Internship schema
const internshipSchema = new mongoose.Schema({
  company: {
    type: String,
    trim: true,
  },
  position: {
    type: String,
    trim: true,
  },
  duration: {
    type: String,
  },
  description: {
    type: String,
  },
});

// Project schema
const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  description: {
    type: String,
  },
  technologies: {
    type: [String],
    default: [],
  },
  projectLink: {
    type: String,
    trim: true,
  },
});

// Certification schema
const certificationSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
  },
  organization: {
    type: String,
    trim: true,
  },
  issueDate: {
    type: String,
  },
  credentialUrl: {
    type: String,
    trim: true,
  },
});

// Personal information schema
const personalInfoSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    linkedIn: {
      type: String,
      trim: true,
    },
    portfolio: {
      type: String,
      trim: true,
    },
  },
  { _id: false }
);

// Main resume schema
const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    template: {
      type: String,
      enum: ["modern", "professional", "minimalist"],
      default: "modern",
    },

    personalInfo: {
      type: personalInfoSchema,
      default: () => ({}),
    },

    summary: {
      type: String,
      default: "",
    },

    education: {
      type: [educationSchema],
      default: [],
    },

    experience: {
      type: [experienceSchema],
      default: [],
    },

    internships: {
      type: [internshipSchema],
      default: [],
    },

    skills: {
      type: [String],
      default: [],
    },

    projects: {
      type: [projectSchema],
      default: [],
    },

    certifications: {
      type: [certificationSchema],
      default: [],
    },

    achievements: {
      type: [String],
      default: [],
    },

    languages: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Resume", resumeSchema);
