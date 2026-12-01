
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const initialForm = {
  title: "My Resume",
  template: "modern",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    website: "",
  },
  summary: "",
  education: [
    {
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      grade: "",
    },
  ],
  experience: [
    {
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ],
  internships: [],
  skills: "",
  projects: [
    { name: "", technologies: "", description: "", link: "" },
  ],
  certifications: [
    { name: "", organization: "", issueDate: "", credentialUrl: "" },
  ],
  achievements: "",
  languages: "",
};

const styles = `
* {
  box-sizing: border-box;
}

.create-page {
  min-height: 100vh;
  background: #f5f6fb;
  color: #24243a;
  font-family: Arial, sans-serif;
  padding-bottom: 40px;
}

.create-page button {
  appearance: none;
  -webkit-appearance: none;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  cursor: pointer;
  font-family: inherit;
  transition: background .2s ease, color .2s ease,
    border-color .2s ease, box-shadow .2s ease,
    transform .15s ease, filter .15s ease;
}

.create-page button:focus {
  outline: none;
}

.create-page button:focus:not(:focus-visible) {
  outline: none;
  box-shadow: none;
}

.create-page button:focus-visible {
  outline: 3px solid rgba(104, 82, 210, .35);
  outline-offset: 3px;
}

.create-page button:active {
  filter: brightness(.95);
  transform: translateY(1px);
}

.create-header {
  background: #fff;
  border-bottom: 1px solid #e8e8f0;
  padding: 17px 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  position: sticky;
  top: 0;
  z-index: 10;
}

.create-logo {
  font-size: 21px;
  font-weight: 800;
  color: #5744bd;
}

.create-header-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.create-container {
  max-width: 1450px;
  margin: 30px auto;
  padding: 0 24px;
}

.create-heading {
  margin-bottom: 25px;
}

.create-heading h1 {
  font-size: 29px;
  margin: 0 0 8px;
}

.create-heading p {
  color: #77788c;
  margin: 0;
  font-size: 14px;
}

.create-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(340px, .85fr);
  gap: 25px;
  align-items: start;
}

.create-form-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.create-section {
  background: #fff;
  border: 1px solid #e9e9f1;
  border-radius: 15px;
  padding: 24px;
  box-shadow: 0 4px 18px rgba(30, 25, 70, .035);
}

.create-section h2 {
  margin: 0 0 20px;
  font-size: 18px;
}

.create-section-subtitle {
  color: #858599;
  font-size: 13px;
  margin: -12px 0 18px;
}

.create-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.create-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 15px;
  min-width: 0;
}

.create-field.full {
  grid-column: 1 / -1;
}

.create-field label {
  font-size: 13px;
  font-weight: 700;
  color: #48485e;
}

.create-field input,
.create-field textarea,
.create-field select {
  width: 100%;
  border: 1px solid #dedee9;
  border-radius: 8px;
  padding: 11px 12px;
  background: #fff;
  color: #29293e;
  font-size: 14px;
  outline: none;
  font-family: inherit;
}

.create-field input:focus,
.create-field textarea:focus,
.create-field select:focus {
  border-color: #7662d2;
  box-shadow: 0 0 0 3px rgba(118, 98, 210, .10);
}

.create-field textarea {
  min-height: 95px;
  resize: vertical;
  line-height: 1.5;
}

.create-entry {
  border: 1px solid #e8e7f0;
  border-radius: 11px;
  padding: 17px;
  margin-bottom: 15px;
  background: #fcfcff;
}

.create-entry-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 15px;
}

.create-entry-top strong {
  font-size: 14px;
}

.create-button {
  border: 0;
  border-radius: 8px;
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 700;
}

.create-button-primary {
  background: #6551c7;
  color: #fff;
}

.create-button-primary:hover {
  background: #5140ad;
}

.create-button-light {
  background: #eeeafd;
  color: #5744bd;
}

.create-button-light:hover {
  background: #e2dcfb;
  color: #44349f;
}

.create-button-neutral {
  background: #f0f1f6;
  color: #4e5062;
  border: 1px solid #e2e3ec;
}

.create-button-neutral:hover {
  background: #e4e6ef;
  color: #34364a;
}

.create-button-danger {
  background: #fff0f0;
  color: #d34b58;
  padding: 7px 11px;
}

.create-button-danger:hover {
  background: #ffe1e3;
  color: #b92e3c;
}

.create-template-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.create-template {
  border: 2px solid #e6e5ee;
  border-radius: 10px;
  padding: 15px 8px;
  background: #fff;
  color: #505065;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
}

.create-template:hover {
  border-color: #a99be9;
  background: #faf9ff;
}

.create-template.active {
  border-color: #6551c7;
  background: #f1eeff;
  color: #5744bd;
}

.create-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.create-preview-column {
  position: sticky;
  top: 90px;
  min-width: 0;
}

.create-preview-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 13px;
}

.create-preview-heading h2 {
  font-size: 18px;
  margin: 0;
}

.resume-paper {
  background: #fff;
  min-height: 650px;
  padding: 35px 30px;
  border-radius: 5px;
  box-shadow: 0 5px 25px rgba(30, 25, 70, .10);
  overflow-wrap: anywhere;
  color: #252535;
}

.resume-paper.professional {
  border-top: 7px solid #283c61;
}

.resume-paper.minimalist {
  box-shadow: none;
  border: 1px solid #e8e8ed;
}

.resume-name {
  font-size: 25px;
  font-weight: 800;
  margin: 0 0 9px;
  color: #302b56;
}

.resume-contact {
  font-size: 11px;
  color: #707080;
  line-height: 1.8;
  margin-bottom: 23px;
}

.resume-preview-section {
  margin-top: 19px;
}

.resume-preview-section h3 {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 1px solid #dcdce5;
  padding-bottom: 6px;
  margin: 0 0 10px;
  color: #5143a0;
}

.resume-preview-section p {
  font-size: 11px;
  line-height: 1.6;
  color: #555568;
  margin: 4px 0;
  white-space: pre-wrap;
}

.resume-preview-item {
  margin-bottom: 12px;
}

.resume-preview-item strong {
  display: block;
  font-size: 12px;
  margin-bottom: 3px;
}

.resume-preview-item small {
  display: block;
  color: #77778a;
  font-size: 10px;
  margin-bottom: 4px;
}

.resume-empty {
  color: #aaa;
  font-size: 12px;
  font-style: italic;
}

.create-notice {
  padding: 12px;
  border-radius: 8px;
  background: #f0edff;
  color: #5140a9;
  font-size: 13px;
  margin-bottom: 15px;
}

@media (max-width: 950px) {
  .create-layout {
    grid-template-columns: 1fr;
  }

  .create-preview-column {
    position: static;
  }
}

@media (max-width: 600px) {
  .create-header {
    padding: 14px;
  }

  .create-container {
    padding: 0 13px;
    margin-top: 20px;
  }

  .create-section {
    padding: 17px;
  }

  .create-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .create-template-list {
    grid-template-columns: 1fr;
  }

  .create-heading h1 {
    font-size: 24px;
  }

  .resume-paper {
    padding: 25px 20px;
  }
}
`;

function splitList(value) {
  return value
    .split(/,|\\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function Field({ label, value, onChange, placeholder = "", type = "text" }) {
  return (
    <div className="create-field">
      <label>{label}</label>
      <input
        type={type}
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function TextField({ label, value, onChange, placeholder = "" }) {
  return (
    <div className="create-field full">
      <label>{label}</label>
      <textarea
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function CreateResume() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState("");

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updatePersonalInfo = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const updateArrayItem = (section, index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = (section, item) => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], item],
    }));
  };

  const removeItem = (section, index) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const cleanObjects = (items, fields) =>
    items
      .filter((item) =>
        fields.some((field) => String(item[field] || "").trim())
      )
      .map((item) => {
        const cleaned = {};
        fields.forEach((field) => {
          cleaned[field] = String(item[field] || "").trim();
        });
        return cleaned;
      });

  const generateSummary = async () => {
    if (!formData.personalInfo.fullName && !formData.skills) {
      setMessage("Please enter your name and skills before generating a summary.");
      return;
    }

    try {
      setGenerating(true);
      setMessage("");

      const response = await api.post("/ai/summary", {
        name: formData.personalInfo.fullName,
        skills: splitList(formData.skills),
        experience: formData.experience,
        education: formData.education,
      });

      const generated =
        response.data.summary ||
        response.data.generatedSummary ||
        response.data.content;

      if (generated) {
        updateField("summary", generated);
        setMessage("Summary generated successfully.");
      } else {
        setMessage("The AI did not return a summary. Please try again.");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not generate summary."
      );
    } finally {
      setGenerating(false);
    }
  };

  const saveResume = async () => {
    if (!formData.personalInfo.fullName.trim()) {
      setMessage("Please enter your full name before saving.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const education = cleanObjects(formData.education, [
        "institution",
        "degree",
        "field",
        "startDate",
        "endDate",
        "grade",
      ]).map((item) => ({
        institution: item.institution,
        degree: item.degree,
        fieldOfStudy: item.field,
        startYear: item.startDate,
        endYear: item.endDate,
        grade: item.grade,
      }));

      const experience = cleanObjects(formData.experience, [
        "company",
        "position",
        "startDate",
        "endDate",
        "description",
      ]).map((item) => ({
        company: item.company,
        position: item.position,
        duration: [item.startDate, item.endDate].filter(Boolean).join(" - "),
        description: item.description,
      }));

      const internships = cleanObjects(formData.internships, [
        "company",
        "position",
        "startDate",
        "endDate",
        "description",
      ]).map((item) => ({
        company: item.company,
        position: item.position,
        duration: [item.startDate, item.endDate].filter(Boolean).join(" - "),
        description: item.description,
      }));

      const projects = cleanObjects(formData.projects, [
        "name",
        "technologies",
        "description",
        "link",
      ]).map((item) => ({
        name: item.name,
        technologies: splitList(item.technologies),
        description: item.description,
        projectLink: item.link,
      }));

      const certifications = cleanObjects(formData.certifications, [
        "name",
        "organization",
        "issueDate",
        "credentialUrl",
      ]);

      const payload = {
        title: formData.title.trim() || "My Resume",
        template: formData.template,
        personalInfo: {
          fullName: formData.personalInfo.fullName,
          email: formData.personalInfo.email,
          phone: formData.personalInfo.phone,
          address: formData.personalInfo.address,
          linkedIn: formData.personalInfo.linkedin,
          portfolio: formData.personalInfo.website,
        },
        summary: formData.summary,
        education,
        experience,
        internships,
        skills: splitList(formData.skills),
        projects,
        certifications,
        achievements: splitList(formData.achievements),
        languages: splitList(formData.languages),
      };

      await api.post("/resumes", payload);

      setMessage("Resume saved successfully!");
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not save your resume."
      );
      setSaving(false);
    }
  };

  const downloadPDF = async () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = 210;
      const pageHeight = 297;
      const imageHeight = (canvas.height * pageWidth) / canvas.width;

      let heightLeft = imageHeight;
      let position = 0;

      pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight;
        pdf.addPage();
        pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${formData.personalInfo.fullName || "resume"}.pdf`);
    } catch (error) {
      setMessage("Could not download the PDF. Please try again.");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const PreviewSection = ({ title, children }) => (
    <div className="resume-preview-section">
      <h3>{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="create-page">
      <style>{styles}</style>

      <header className="create-header">
        <div className="create-logo">ResumeBuilder</div>
        <div className="create-header-actions">
          <button
            type="button"
            className="create-button create-button-neutral"
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </button>
          <button
            type="button"
            className="create-button create-button-neutral"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="create-container">
        <div className="create-heading">
          <h1>Create Your Resume</h1>
          <p>Fill in your details and see your resume update instantly.</p>
        </div>

        {message && <div className="create-notice">{message}</div>}

        <div className="create-layout">
          <div className="create-form-column">
            <section className="create-section">
              <h2>Resume Details</h2>

              <Field
                label="Resume Title"
                value={formData.title}
                onChange={(value) => updateField("title", value)}
                placeholder="My Resume"
              />

              <div className="create-field">
                <label>Choose a Template</label>
                <div className="create-template-list">
                  {["modern", "professional", "minimalist"].map((template) => (
                    <button
                      type="button"
                      key={template}
                      className={`create-template ${
                        formData.template === template ? "active" : ""
                      }`}
                      onClick={() => updateField("template", template)}
                    >
                      {template.charAt(0).toUpperCase() + template.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="create-section">
              <h2>Personal Information</h2>
              <div className="create-grid">
                <Field
                  label="Full Name *"
                  value={formData.personalInfo.fullName}
                  onChange={(v) => updatePersonalInfo("fullName", v)}
                  placeholder="Your full name"
                />
                <Field
                  label="Email"
                  type="email"
                  value={formData.personalInfo.email}
                  onChange={(v) => updatePersonalInfo("email", v)}
                  placeholder="you@example.com"
                />
                <Field
                  label="Phone"
                  value={formData.personalInfo.phone}
                  onChange={(v) => updatePersonalInfo("phone", v)}
                  placeholder="Phone number"
                />
                <Field
                  label="Address"
                  value={formData.personalInfo.address}
                  onChange={(v) => updatePersonalInfo("address", v)}
                  placeholder="City, Country"
                />
                <Field
                  label="LinkedIn URL"
                  value={formData.personalInfo.linkedin}
                  onChange={(v) => updatePersonalInfo("linkedin", v)}
                  placeholder="LinkedIn profile URL"
                />
                <Field
                  label="Portfolio / Website"
                  value={formData.personalInfo.website}
                  onChange={(v) => updatePersonalInfo("website", v)}
                  placeholder="Your portfolio URL"
                />
              </div>
            </section>

            <section className="create-section">
              <h2>Professional Summary</h2>
              <TextField
                label="Summary"
                value={formData.summary}
                onChange={(v) => updateField("summary", v)}
                placeholder="Write a short professional introduction..."
              />
              {/* <button
                type="button"
                className="create-button create-button-light"
                onClick={generateSummary}
                disabled={generating}
              >
                {generating ? "Generating..." : "✨ Generate with AI"}
              </button> */}
            </section>

            <section className="create-section">
              <h2>Education</h2>
              {formData.education.map((item, index) => (
                <div className="create-entry" key={index}>
                  <div className="create-entry-top">
                    <strong>Education {index + 1}</strong>
                    <button
                      type="button"
                      className="create-button create-button-danger"
                      onClick={() => removeItem("education", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="create-grid">
                    <Field
                      label="Institution"
                      value={item.institution}
                      onChange={(v) =>
                        updateArrayItem("education", index, "institution", v)
                      }
                      placeholder="University / College"
                    />
                    <Field
                      label="Degree"
                      value={item.degree}
                      onChange={(v) =>
                        updateArrayItem("education", index, "degree", v)
                      }
                      placeholder="Bachelor's, Master's..."
                    />
                    <Field
                      label="Field of Study"
                      value={item.field}
                      onChange={(v) =>
                        updateArrayItem("education", index, "field", v)
                      }
                      placeholder="Computer Science"
                    />
                    <Field
                      label="Grade"
                      value={item.grade}
                      onChange={(v) =>
                        updateArrayItem("education", index, "grade", v)
                      }
                      placeholder="CGPA / Percentage"
                    />
                    <Field
                      label="Start Year"
                      value={item.startDate}
                      onChange={(v) =>
                        updateArrayItem("education", index, "startDate", v)
                      }
                      placeholder="2022"
                    />
                    <Field
                      label="End Year"
                      value={item.endDate}
                      onChange={(v) =>
                        updateArrayItem("education", index, "endDate", v)
                      }
                      placeholder="2026"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="create-button create-button-light"
                onClick={() =>
                  addItem("education", {
                    institution: "",
                    degree: "",
                    field: "",
                    startDate: "",
                    endDate: "",
                    grade: "",
                  })
                }
              >
                + Add Education
              </button>
            </section>

            <section className="create-section">
              <h2>Work Experience</h2>
              {formData.experience.map((item, index) => (
                <div className="create-entry" key={index}>
                  <div className="create-entry-top">
                    <strong>Experience {index + 1}</strong>
                    <button
                      type="button"
                      className="create-button create-button-danger"
                      onClick={() => removeItem("experience", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="create-grid">
                    <Field
                      label="Company"
                      value={item.company}
                      onChange={(v) =>
                        updateArrayItem("experience", index, "company", v)
                      }
                      placeholder="Company name"
                    />
                    <Field
                      label="Position"
                      value={item.position}
                      onChange={(v) =>
                        updateArrayItem("experience", index, "position", v)
                      }
                      placeholder="Job title"
                    />
                    <Field
                      label="Start Date"
                      value={item.startDate}
                      onChange={(v) =>
                        updateArrayItem("experience", index, "startDate", v)
                      }
                      placeholder="Jan 2024"
                    />
                    <Field
                      label="End Date"
                      value={item.endDate}
                      onChange={(v) =>
                        updateArrayItem("experience", index, "endDate", v)
                      }
                      placeholder="Present"
                    />
                    <TextField
                      label="Description"
                      value={item.description}
                      onChange={(v) =>
                        updateArrayItem("experience", index, "description", v)
                      }
                      placeholder="Describe your responsibilities and achievements..."
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="create-button create-button-light"
                onClick={() =>
                  addItem("experience", {
                    company: "",
                    position: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                  })
                }
              >
                + Add Experience
              </button>
            </section>

            <section className="create-section">
              <h2>Internships</h2>
              {formData.internships.map((item, index) => (
                <div className="create-entry" key={index}>
                  <div className="create-entry-top">
                    <strong>Internship {index + 1}</strong>
                    <button
                      type="button"
                      className="create-button create-button-danger"
                      onClick={() => removeItem("internships", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="create-grid">
                    <Field
                      label="Company"
                      value={item.company}
                      onChange={(v) =>
                        updateArrayItem("internships", index, "company", v)
                      }
                      placeholder="Company name"
                    />
                    <Field
                      label="Position"
                      value={item.position}
                      onChange={(v) =>
                        updateArrayItem("internships", index, "position", v)
                      }
                      placeholder="Internship role"
                    />
                    <Field
                      label="Start Date"
                      value={item.startDate}
                      onChange={(v) =>
                        updateArrayItem("internships", index, "startDate", v)
                      }
                      placeholder="Jan 2025"
                    />
                    <Field
                      label="End Date"
                      value={item.endDate}
                      onChange={(v) =>
                        updateArrayItem("internships", index, "endDate", v)
                      }
                      placeholder="Mar 2025"
                    />
                    <TextField
                      label="Description"
                      value={item.description}
                      onChange={(v) =>
                        updateArrayItem("internships", index, "description", v)
                      }
                      placeholder="What did you work on?"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="create-button create-button-light"
                onClick={() =>
                  addItem("internships", {
                    company: "",
                    position: "",
                    startDate: "",
                    endDate: "",
                    description: "",
                  })
                }
              >
                + Add Internship
              </button>
            </section>

            <section className="create-section">
              <h2>Skills</h2>
              <TextField
                label="Your Skills"
                value={formData.skills}
                onChange={(v) => updateField("skills", v)}
                placeholder="JavaScript, React, Node.js, MongoDB..."
              />
              <p className="create-section-subtitle">
                Separate skills with commas.
              </p>
            </section>

            <section className="create-section">
              <h2>Projects</h2>
              {formData.projects.map((item, index) => (
                <div className="create-entry" key={index}>
                  <div className="create-entry-top">
                    <strong>Project {index + 1}</strong>
                    <button
                      type="button"
                      className="create-button create-button-danger"
                      onClick={() => removeItem("projects", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="create-grid">
                    <Field
                      label="Project Name"
                      value={item.name}
                      onChange={(v) =>
                        updateArrayItem("projects", index, "name", v)
                      }
                      placeholder="Project name"
                    />
                    <Field
                      label="Technologies"
                      value={item.technologies}
                      onChange={(v) =>
                        updateArrayItem("projects", index, "technologies", v)
                      }
                      placeholder="React, Node.js..."
                    />
                    <Field
                      label="Project Link"
                      value={item.link}
                      onChange={(v) =>
                        updateArrayItem("projects", index, "link", v)
                      }
                      placeholder="GitHub / Live URL"
                    />
                    <TextField
                      label="Description"
                      value={item.description}
                      onChange={(v) =>
                        updateArrayItem("projects", index, "description", v)
                      }
                      placeholder="Describe your project..."
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="create-button create-button-light"
                onClick={() =>
                  addItem("projects", {
                    name: "",
                    technologies: "",
                    description: "",
                    link: "",
                  })
                }
              >
                + Add Project
              </button>
            </section>

            <section className="create-section">
              <h2>Certifications</h2>
              {formData.certifications.map((item, index) => (
                <div className="create-entry" key={index}>
                  <div className="create-entry-top">
                    <strong>Certification {index + 1}</strong>
                    <button
                      type="button"
                      className="create-button create-button-danger"
                      onClick={() => removeItem("certifications", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="create-grid">
                    <Field
                      label="Certification Name"
                      value={item.name}
                      onChange={(v) =>
                        updateArrayItem("certifications", index, "name", v)
                      }
                      placeholder="Certification name"
                    />
                    <Field
                      label="Organization"
                      value={item.organization}
                      onChange={(v) =>
                        updateArrayItem(
                          "certifications",
                          index,
                          "organization",
                          v
                        )
                      }
                      placeholder="Issuing organization"
                    />
                    <Field
                      label="Issue Date"
                      value={item.issueDate}
                      onChange={(v) =>
                        updateArrayItem(
                          "certifications",
                          index,
                          "issueDate",
                          v
                        )
                      }
                      placeholder="2025"
                    />
                    <Field
                      label="Credential URL"
                      value={item.credentialUrl}
                      onChange={(v) =>
                        updateArrayItem(
                          "certifications",
                          index,
                          "credentialUrl",
                          v
                        )
                      }
                      placeholder="Credential link"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                className="create-button create-button-light"
                onClick={() =>
                  addItem("certifications", {
                    name: "",
                    organization: "",
                    issueDate: "",
                    credentialUrl: "",
                  })
                }
              >
                + Add Certification
              </button>
            </section>

            <section className="create-section">
              <h2>Achievements</h2>
              <TextField
                label="Achievements"
                value={formData.achievements}
                onChange={(v) => updateField("achievements", v)}
                placeholder="Awards, accomplishments, competitions..."
              />
              <p className="create-section-subtitle">
                Separate achievements with commas or new lines.
              </p>
            </section>

            <section className="create-section">
              <h2>Languages</h2>
              <TextField
                label="Languages"
                value={formData.languages}
                onChange={(v) => updateField("languages", v)}
                placeholder="English, Hindi, Telugu..."
              />
              <p className="create-section-subtitle">
                Separate languages with commas.
              </p>

              <div className="create-actions">
                <button
                  type="button"
                  className="create-button create-button-neutral"
                  onClick={() => navigate("/dashboard")}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="create-button create-button-primary"
                  onClick={saveResume}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Resume"}
                </button>
              </div>
            </section>
          </div>

          <aside className="create-preview-column">
            <div className="create-preview-heading">
              <h2>Live Preview</h2>
              <button
                type="button"
                className="create-button create-button-light"
                onClick={downloadPDF}
              >
                Download PDF
              </button>
            </div>

            <div
              id="resume-preview"
              className={`resume-paper ${formData.template}`}
            >
              <h1 className="resume-name">
                {formData.personalInfo.fullName || "Your Name"}
              </h1>

              <div className="resume-contact">
                {[
                  formData.personalInfo.email,
                  formData.personalInfo.phone,
                  formData.personalInfo.address,
                  formData.personalInfo.linkedin,
                  formData.personalInfo.website,
                ]
                  .filter(Boolean)
                  .join(" | ") || "Your contact information"}
              </div>

              <PreviewSection title="Professional Summary">
                <p>
                  {formData.summary || (
                    <span className="resume-empty">
                      Your professional summary will appear here.
                    </span>
                  )}
                </p>
              </PreviewSection>

              <PreviewSection title="Work Experience">
                {formData.experience.some((item) =>
                  [item.company, item.position, item.description].some(Boolean)
                ) ? (
                  formData.experience.map((item, index) =>
                    item.company || item.position || item.description ? (
                      <div className="resume-preview-item" key={index}>
                        <strong>{item.position || "Position"}</strong>
                        <small>
                          {item.company}
                          {item.startDate || item.endDate
                            ? ` | ${[item.startDate, item.endDate]
                                .filter(Boolean)
                                .join(" - ")}`
                            : ""}
                        </small>
                        <p>{item.description}</p>
                      </div>
                    ) : null
                  )
                ) : (
                  <p className="resume-empty">Your experience will appear here.</p>
                )}
              </PreviewSection>

              <PreviewSection title="Education">
                {formData.education.some((item) =>
                  [item.institution, item.degree, item.field].some(Boolean)
                ) ? (
                  formData.education.map((item, index) =>
                    item.institution || item.degree || item.field ? (
                      <div className="resume-preview-item" key={index}>
                        <strong>{item.degree || "Degree"}</strong>
                        <small>
                          {item.institution}
                          {item.field ? ` | ${item.field}` : ""}
                        </small>
                        <p>
                          {[item.startDate, item.endDate]
                            .filter(Boolean)
                            .join(" - ")}
                          {item.grade ? ` | ${item.grade}` : ""}
                        </p>
                      </div>
                    ) : null
                  )
                ) : (
                  <p className="resume-empty">Your education will appear here.</p>
                )}
              </PreviewSection>

              {formData.internships.some((item) =>
                [item.company, item.position, item.description].some(Boolean)
              ) && (
                <PreviewSection title="Internships">
                  {formData.internships.map((item, index) =>
                    item.company || item.position || item.description ? (
                      <div className="resume-preview-item" key={index}>
                        <strong>{item.position}</strong>
                        <small>
                          {item.company}
                          {item.startDate || item.endDate
                            ? ` | ${[item.startDate, item.endDate]
                                .filter(Boolean)
                                .join(" - ")}`
                            : ""}
                        </small>
                        <p>{item.description}</p>
                      </div>
                    ) : null
                  )}
                </PreviewSection>
              )}

              {splitList(formData.skills).length > 0 && (
                <PreviewSection title="Skills">
                  <p>{splitList(formData.skills).join(" • ")}</p>
                </PreviewSection>
              )}

              {formData.projects.some((item) =>
                [item.name, item.description, item.technologies].some(Boolean)
              ) && (
                <PreviewSection title="Projects">
                  {formData.projects.map((item, index) =>
                    item.name || item.description || item.technologies ? (
                      <div className="resume-preview-item" key={index}>
                        <strong>{item.name}</strong>
                        <small>{item.technologies}</small>
                        <p>{item.description}</p>
                        {item.link && <p>{item.link}</p>}
                      </div>
                    ) : null
                  )}
                </PreviewSection>
              )}

              {formData.certifications.some((item) =>
                [item.name, item.organization].some(Boolean)
              ) && (
                <PreviewSection title="Certifications">
                  {formData.certifications.map((item, index) =>
                    item.name || item.organization ? (
                      <div className="resume-preview-item" key={index}>
                        <strong>{item.name}</strong>
                        <small>
                          {item.organization}
                          {item.issueDate ? ` | ${item.issueDate}` : ""}
                        </small>
                      </div>
                    ) : null
                  )}
                </PreviewSection>
              )}

              {splitList(formData.achievements).length > 0 && (
                <PreviewSection title="Achievements">
                  {splitList(formData.achievements).map((item, index) => (
                    <p key={index}>• {item}</p>
                  ))}
                </PreviewSection>
              )}

              {splitList(formData.languages).length > 0 && (
                <PreviewSection title="Languages">
                  <p>{splitList(formData.languages).join(" • ")}</p>
                </PreviewSection>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default CreateResume;
