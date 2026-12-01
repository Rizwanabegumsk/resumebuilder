
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import api from "../services/api";

const initialResume = {
  title: "",
  template: "modern",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    linkedIn: "",
    portfolio: "",
  },
  summary: "",
  education: [],
  experience: [],
  internships: [],
  skills: [],
  projects: [],
  certifications: [],
  achievements: [],
  languages: [],
};

const styles = `
  * {
    box-sizing: border-box;
  }

  .edit-page {
    min-height: 100vh;
    background: #f4f6fb;
    color: #172033;
    font-family: Inter, Arial, sans-serif;
    padding: 28px;
  }

  .edit-container {
    max-width: 1500px;
    margin: auto;
  }

  .edit-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 18px;
    margin-bottom: 26px;
  }

  .edit-header h1 {
    margin: 0;
    font-size: 28px;
    letter-spacing: -0.7px;
  }

  .edit-header p {
    color: #718096;
    margin: 7px 0 0;
    font-size: 14px;
  }

  .header-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .edit-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(400px, 0.95fr);
    gap: 24px;
    align-items: start;
  }

  .editor-column {
    min-width: 0;
  }

  .editor-card {
    background: white;
    border: 1px solid #e5e9f2;
    border-radius: 15px;
    padding: 23px;
    margin-bottom: 17px;
    box-shadow: 0 4px 15px rgba(20, 35, 70, 0.035);
  }

  .editor-card h2 {
    font-size: 17px;
    margin: 0 0 5px;
    color: #172033;
  }

  .card-description {
    font-size: 12px;
    color: #8a94a6;
    margin: 0 0 18px;
  }

  .field-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 13px;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-bottom: 13px;
  }

  .field.full {
    grid-column: 1 / -1;
  }

  .field label {
    font-size: 12px;
    color: #465268;
    font-weight: 700;
  }

  .field input,
  .field textarea,
  .field select {
    width: 100%;
    border: 1px solid #dce2ec;
    border-radius: 8px;
    padding: 11px 12px;
    outline: none;
    color: #243047;
    background: #fff;
    font-size: 13px;
    font-family: inherit;
    transition: 0.2s;
  }

  .field input:focus,
  .field textarea:focus,
  .field select:focus {
    border-color: #635bdb;
    box-shadow: 0 0 0 3px rgba(99, 91, 219, 0.1);
  }

  .field textarea {
    min-height: 90px;
    resize: vertical;
    line-height: 1.6;
  }

  .entry-card {
    border: 1px solid #e7eaf1;
    border-radius: 11px;
    padding: 16px;
    margin-bottom: 14px;
    background: #fbfcff;
  }

  .entry-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 10px;
    font-size: 13px;
    font-weight: 700;
  }

  .primary-btn,
  .secondary-btn,
  .add-btn,
  .remove-btn {
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 700;
    transition: 0.2s;
    font-family: inherit;
  }

  .primary-btn {
    background: #5146d8;
    color: white;
    padding: 12px 18px;
  }

  .primary-btn:hover {
    background: #4035bd;
  }

  .secondary-btn {
    background: white;
    color: #344054;
    border: 1px solid #dce2ec;
    padding: 11px 15px;
  }

  .add-btn {
    background: #eeedff;
    color: #5146d8;
    padding: 10px 14px;
    font-size: 12px;
  }

  .remove-btn {
    background: #fff0f0;
    color: #d14343;
    padding: 8px 11px;
    font-size: 11px;
  }

  .template-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }

  .template-option {
    background: white;
    border: 2px solid #e5e7eb;
    border-radius: 10px;
    padding: 10px;
    cursor: pointer;
    text-align: left;
    color: #344054;
  }

  .template-option.selected {
    border-color: #5146d8;
    background: #f6f5ff;
  }

  .template-option strong {
    display: block;
    font-size: 12px;
    margin-top: 8px;
  }

  .template-option small {
    color: #8992a4;
    font-size: 10px;
  }

  .template-sample {
    height: 65px;
    border: 1px solid #e1e5ed;
    background: white;
    padding: 8px;
    border-radius: 5px;
  }

  .sample-line {
    height: 4px;
    background: #dce1ec;
    margin: 5px 0;
    border-radius: 5px;
  }

  .sample-modern {
    border-top: 5px solid #5146d8;
  }

  .sample-professional {
    border-left: 6px solid #243b64;
  }

  .sample-minimalist {
    border-top: 1px solid #cbd5d1;
  }

  .preview-panel {
    position: sticky;
    top: 15px;
    min-width: 0;
  }

  .preview-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 13px;
  }

  .preview-top h2 {
    margin: 0;
    font-size: 17px;
  }

  .preview-top span {
    font-size: 11px;
    color: #788397;
  }

  .preview-scroll {
    max-height: calc(100vh - 110px);
    overflow: auto;
    padding: 15px;
    background: #e4e8f0;
    border-radius: 13px;
  }

  .resume-paper {
    width: 100%;
    min-height: 900px;
    padding: 38px;
    margin: auto;
    background: white;
    color: #303846;
    box-shadow: 0 5px 25px rgba(0,0,0,0.08);
    overflow-wrap: anywhere;
  }

  .resume-paper h1 {
    font-size: 27px;
    margin: 0 0 9px;
  }

  .resume-paper h3 {
    font-size: 12px;
    letter-spacing: 1px;
    margin: 22px 0 9px;
    padding-bottom: 6px;
  }

  .resume-paper p {
    font-size: 11px;
    line-height: 1.65;
    white-space: pre-wrap;
    margin: 5px 0;
  }

  .resume-contact {
    font-size: 10px;
    line-height: 1.9;
    color: #64748b;
  }

  .resume-entry {
    margin-bottom: 12px;
    font-size: 11px;
    line-height: 1.55;
  }

  .resume-entry strong {
    font-size: 12px;
  }

  .resume-entry small {
    color: #778195;
    display: block;
    font-size: 10px;
  }

  .resume-modern .resume-top {
    border-bottom: 3px solid #5146d8;
    padding-bottom: 18px;
  }

  .resume-modern h1 {
    color: #29215f;
  }

  .resume-modern h3 {
    color: #5146d8;
    border-bottom: 1px solid #d9d5ff;
  }

  .resume-professional {
    font-family: Georgia, serif;
    border-top: 9px solid #243b64;
  }

  .resume-professional .resume-top {
    text-align: center;
    border-bottom: 1px solid #aab3c2;
    padding-bottom: 18px;
  }

  .resume-professional h1 {
    color: #243b64;
    font-size: 29px;
  }

  .resume-professional h3 {
    color: #243b64;
    border-bottom: 1px solid #b8c2d1;
  }

  .resume-minimalist {
    font-family: Arial, sans-serif;
    padding: 48px;
  }

  .resume-minimalist .resume-top {
    padding-bottom: 20px;
  }

  .resume-minimalist h1 {
    color: #172c27;
    font-size: 30px;
    font-weight: 400;
  }

  .resume-minimalist h3 {
    color: #34745e;
    border-bottom: 1px solid #d6e2dc;
    letter-spacing: 2px;
  }

  .loading-screen {
    min-height: 100vh;
    display: grid;
    place-items: center;
    color: #5146d8;
    font-size: 16px;
    font-weight: 700;
  }

  .error-message {
    color: #c03939;
    background: #fff0f0;
    padding: 12px;
    border-radius: 8px;
    font-size: 13px;
    margin-bottom: 15px;
  }

  @media(max-width: 1000px) {
    .edit-layout {
      grid-template-columns: 1fr;
    }

    .preview-panel {
      position: static;
    }

    .preview-scroll {
      max-height: 750px;
    }
  }

  @media(max-width: 600px) {
    .edit-page {
      padding: 14px;
    }

    .edit-header h1 {
      font-size: 23px;
    }

    .field-grid {
      grid-template-columns: 1fr;
    }

    .template-grid {
      grid-template-columns: 1fr;
    }

    .editor-card {
      padding: 17px;
    }

    .resume-paper {
      padding: 23px;
    }

    .header-actions {
      width: 100%;
    }

    .header-actions button {
      flex: 1;
    }
  }
`;

function normalizeResume(resume) {
  return {
    ...initialResume,
    ...resume,
    personalInfo: {
      ...initialResume.personalInfo,
      ...(resume.personalInfo || {}),
    },
    education: Array.isArray(resume.education) ? resume.education : [],
    experience: Array.isArray(resume.experience) ? resume.experience : [],
    internships: Array.isArray(resume.internships) ? resume.internships : [],
    projects: Array.isArray(resume.projects)
      ? resume.projects.map((item) => ({
          ...item,
          technologies: Array.isArray(item.technologies)
            ? item.technologies
            : [],
        }))
      : [],
    certifications: Array.isArray(resume.certifications)
      ? resume.certifications
      : [],
    skills: Array.isArray(resume.skills) ? resume.skills : [],
    achievements: Array.isArray(resume.achievements)
      ? resume.achievements
      : [],
    languages: Array.isArray(resume.languages) ? resume.languages : [],
  };
}

function Field({ label, value, onChange, placeholder = "", multiline = false, full = false }) {
  return (
    <div className={`field ${full ? "full" : ""}`}>
      <label>{label}</label>
      {multiline ? (
        <textarea
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </div>
  );
}

function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialResume);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    const fetchResume = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/resumes/${id}`);
        const resume =
          response.data.resume ||
          response.data.data ||
          response.data;

        if (active) {
          setFormData(normalizeResume(resume));
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Could not load this resume."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchResume();

    return () => {
      active = false;
    };
  }, [id]);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setSuccess("");
  };

  const updatePersonal = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
    setSuccess("");
  };

  const updateItem = (section, index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
    setSuccess("");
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

  const updateStringArray = (section, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].map((item, i) =>
        i === index ? value : item
      ),
    }));
  };

  const addString = (section) => {
    setFormData((prev) => ({
      ...prev,
      [section]: [...prev[section], ""],
    }));
  };

  const saveResume = async () => {
    if (!formData.title.trim()) {
      setError("Please enter a resume title.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        title: formData.title,
        template: formData.template,
        personalInfo: formData.personalInfo,
        summary: formData.summary,
        education: formData.education,
        experience: formData.experience,
        internships: formData.internships,
        skills: formData.skills.filter((item) => item.trim()),
        projects: formData.projects,
        certifications: formData.certifications,
        achievements: formData.achievements.filter((item) => item.trim()),
        languages: formData.languages.filter((item) => item.trim()),
      };

      await api.put(`/resumes/${id}`, payload);
      setSuccess("Your resume has been saved successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save your resume. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const downloadPDF = async () => {
    const element = document.getElementById("resume-paper");
    if (!element) return;

    try {
      setDownloading(true);
      setError("");

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageHeight = (canvas.height * pageWidth) / canvas.width;

      let remaining = imageHeight;
      let position = 0;

      pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
      remaining -= pageHeight;

      while (remaining > 0) {
        position = remaining - imageHeight;
        pdf.addPage();
        pdf.addImage(image, "PNG", 0, position, pageWidth, imageHeight);
        remaining -= pageHeight;
      }

      pdf.save(`${formData.title || "My Resume"}.pdf`);
    } catch (err) {
      console.error(err);
      setError("Unable to create PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return <div className="loading-screen">Loading your resume...</div>;
  }

  if (error && !formData.title) {
    return (
      <div className="loading-screen" style={{ display: "block", padding: 40 }}>
        <p>{error}</p>
        <button className="primary-btn" onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  const pi = formData.personalInfo;
  const template = formData.template;

  const renderSection = (title, children) => (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );

  return (
    <div className="edit-page">
      <style>{styles}</style>

      <div className="edit-container">
        <header className="edit-header">
          <div>
            <h1>NEW EDIT RESUME PAGE TEST</h1>
            <p>Make changes, choose a design, and preview your resume live.</p>
          </div>

          <div className="header-actions">
            <button
              className="secondary-btn"
              onClick={() => navigate("/dashboard")}
            >
              ← Dashboard
            </button>

            <button
              className="secondary-btn"
              onClick={downloadPDF}
              disabled={downloading}
            >
              {downloading ? "Preparing..." : "↓ Download PDF"}
            </button>

            <button
              className="primary-btn"
              onClick={saveResume}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </header>

        {error && <div className="error-message">{error}</div>}
        {success && (
          <div style={{
            background: "#e9f9ef",
            color: "#167343",
            padding: 12,
            borderRadius: 8,
            marginBottom: 15,
            fontSize: 13,
          }}>
            {success}
          </div>
        )}

        <div className="edit-layout">
          <div className="editor-column">
            <section className="editor-card">
              <h2>Resume settings</h2>
              <p className="card-description">
                Give your resume a title and choose its appearance.
              </p>

              <Field
                label="Resume title"
                value={formData.title}
                onChange={(value) => updateField("title", value)}
                placeholder="e.g. Full Stack Developer Resume"
                full
              />

              <div className="field">
                <label>Choose a template</label>
                <div className="template-grid">
                  {[
                    {
                      id: "modern",
                      name: "Modern",
                      description: "Bold and creative",
                      sample: "sample-modern",
                    },
                    {
                      id: "professional",
                      name: "Professional",
                      description: "Classic and formal",
                      sample: "sample-professional",
                    },
                    {
                      id: "minimalist",
                      name: "Minimalist",
                      description: "Clean and simple",
                      sample: "sample-minimalist",
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`template-option ${
                        template === item.id ? "selected" : ""
                      }`}
                      onClick={() => updateField("template", item.id)}
                    >
                      <div className={`template-sample ${item.sample}`}>
                        <div className="sample-line" style={{ width: "65%" }} />
                        <div className="sample-line" style={{ width: "90%" }} />
                        <div className="sample-line" style={{ width: "75%" }} />
                        <div className="sample-line" style={{ width: "50%" }} />
                      </div>
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                      {template === item.id && (
                        <small style={{ display: "block", color: "#5146d8" }}>
                          ✓ Selected
                        </small>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="editor-card">
              <h2>Personal information</h2>
              <p className="card-description">
                Add the contact details employers need.
              </p>

              <div className="field-grid">
                <Field
                  label="Full name"
                  value={pi.fullName}
                  onChange={(v) => updatePersonal("fullName", v)}
                />
                <Field
                  label="Email address"
                  value={pi.email}
                  onChange={(v) => updatePersonal("email", v)}
                />
                <Field
                  label="Phone number"
                  value={pi.phone}
                  onChange={(v) => updatePersonal("phone", v)}
                />
                <Field
                  label="Location / Address"
                  value={pi.address}
                  onChange={(v) => updatePersonal("address", v)}
                />
                <Field
                  label="LinkedIn URL"
                  value={pi.linkedIn}
                  onChange={(v) => updatePersonal("linkedIn", v)}
                />
                <Field
                  label="Portfolio URL"
                  value={pi.portfolio}
                  onChange={(v) => updatePersonal("portfolio", v)}
                />
              </div>
            </section>

            <section className="editor-card">
              <h2>Professional summary</h2>
              <p className="card-description">
                Briefly introduce your professional background.
              </p>
              <Field
                label="About you"
                value={formData.summary}
                onChange={(v) => updateField("summary", v)}
                multiline
                full
                placeholder="Write a short professional summary..."
              />
            </section>

            <section className="editor-card">
              <h2>Education</h2>
              <p className="card-description">
                Add your academic qualifications.
              </p>

              {formData.education.map((item, index) => (
                <div className="entry-card" key={index}>
                  <div className="entry-heading">
                    Education {index + 1}
                    <button
                      className="remove-btn"
                      onClick={() => removeItem("education", index)}
                    >
                      Remove
                    </button>
                  </div>
                  <div className="field-grid">
                    <Field label="Institution" value={item.institution} onChange={(v) => updateItem("education", index, "institution", v)} />
                    <Field label="Degree" value={item.degree} onChange={(v) => updateItem("education", index, "degree", v)} />
                    <Field label="Field of study" value={item.fieldOfStudy} onChange={(v) => updateItem("education", index, "fieldOfStudy", v)} />
                    <Field label="Grade / CGPA" value={item.grade} onChange={(v) => updateItem("education", index, "grade", v)} />
                    <Field label="Start year" value={item.startYear} onChange={(v) => updateItem("education", index, "startYear", v)} />
                    <Field label="End year" value={item.endYear} onChange={(v) => updateItem("education", index, "endYear", v)} />
                  </div>
                </div>
              ))}

              <button
                className="add-btn"
                onClick={() => addItem("education", {
                  institution: "",
                  degree: "",
                  fieldOfStudy: "",
                  startYear: "",
                  endYear: "",
                  grade: "",
                })}
              >
                + Add education
              </button>
            </section>

            <section className="editor-card">
              <h2>Work experience</h2>
              <p className="card-description">
                Include your previous jobs and responsibilities.
              </p>

              {formData.experience.map((item, index) => (
                <div className="entry-card" key={index}>
                  <div className="entry-heading">
                    Experience {index + 1}
                    <button className="remove-btn" onClick={() => removeItem("experience", index)}>Remove</button>
                  </div>
                  <div className="field-grid">
                    <Field label="Position" value={item.position} onChange={(v) => updateItem("experience", index, "position", v)} />
                    <Field label="Company" value={item.company} onChange={(v) => updateItem("experience", index, "company", v)} />
                    <Field label="Duration" value={item.duration} onChange={(v) => updateItem("experience", index, "duration", v)} full />
                    <Field label="Description" value={item.description} onChange={(v) => updateItem("experience", index, "description", v)} multiline full />
                  </div>
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("experience", {
                position: "",
                company: "",
                duration: "",
                description: "",
              })}>
                + Add experience
              </button>
            </section>

            <section className="editor-card">
              <h2>Internships</h2>
              <p className="card-description">
                Include internships and training experience.
              </p>

              {formData.internships.map((item, index) => (
                <div className="entry-card" key={index}>
                  <div className="entry-heading">
                    Internship {index + 1}
                    <button className="remove-btn" onClick={() => removeItem("internships", index)}>Remove</button>
                  </div>
                  <div className="field-grid">
                    <Field label="Position" value={item.position} onChange={(v) => updateItem("internships", index, "position", v)} />
                    <Field label="Company" value={item.company} onChange={(v) => updateItem("internships", index, "company", v)} />
                    <Field label="Duration" value={item.duration} onChange={(v) => updateItem("internships", index, "duration", v)} full />
                    <Field label="Description" value={item.description} onChange={(v) => updateItem("internships", index, "description", v)} multiline full />
                  </div>
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("internships", {
                position: "",
                company: "",
                duration: "",
                description: "",
              })}>
                + Add internship
              </button>
            </section>

            <section className="editor-card">
              <h2>Projects</h2>
              <p className="card-description">
                Showcase projects you have built.
              </p>

              {formData.projects.map((item, index) => (
                <div className="entry-card" key={index}>
                  <div className="entry-heading">
                    Project {index + 1}
                    <button className="remove-btn" onClick={() => removeItem("projects", index)}>Remove</button>
                  </div>
                  <Field label="Project name" value={item.name} onChange={(v) => updateItem("projects", index, "name", v)} />
                  <Field label="Description" value={item.description} onChange={(v) => updateItem("projects", index, "description", v)} multiline full />
                  <Field
                    label="Technologies (comma separated)"
                    value={item.technologies.join(", ")}
                    onChange={(v) => updateItem("projects", index, "technologies", v.split(",").map((x) => x.trim()).filter(Boolean))}
                    full
                  />
                  <Field label="Project link" value={item.projectLink} onChange={(v) => updateItem("projects", index, "projectLink", v)} full />
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("projects", {
                name: "",
                description: "",
                technologies: [],
                projectLink: "",
              })}>
                + Add project
              </button>
            </section>

            <section className="editor-card">
              <h2>Certifications</h2>
              <p className="card-description">
                Add professional certificates and courses.
              </p>

              {formData.certifications.map((item, index) => (
                <div className="entry-card" key={index}>
                  <div className="entry-heading">
                    Certification {index + 1}
                    <button className="remove-btn" onClick={() => removeItem("certifications", index)}>Remove</button>
                  </div>
                  <div className="field-grid">
                    <Field label="Certificate name" value={item.name} onChange={(v) => updateItem("certifications", index, "name", v)} />
                    <Field label="Organization" value={item.organization} onChange={(v) => updateItem("certifications", index, "organization", v)} />
                    <Field label="Issue date" value={item.issueDate} onChange={(v) => updateItem("certifications", index, "issueDate", v)} />
                    <Field label="Credential URL" value={item.credentialUrl} onChange={(v) => updateItem("certifications", index, "credentialUrl", v)} />
                  </div>
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("certifications", {
                name: "",
                organization: "",
                issueDate: "",
                credentialUrl: "",
              })}>
                + Add certification
              </button>
            </section>

            {[
              { key: "skills", title: "Skills", description: "Add technical and professional skills.", placeholder: "e.g. React.js" },
              { key: "achievements", title: "Achievements", description: "Add awards and accomplishments.", placeholder: "e.g. Won first prize in coding competition" },
              { key: "languages", title: "Languages", description: "Add languages you speak.", placeholder: "e.g. English" },
            ].map((section) => (
              <section className="editor-card" key={section.key}>
                <h2>{section.title}</h2>
                <p className="card-description">{section.description}</p>

                {formData[section.key].map((item, index) => (
                  <div
                    key={index}
                    style={{ display: "flex", gap: 8, marginBottom: 9 }}
                  >
                    <input
                      value={item}
                      placeholder={section.placeholder}
                      onChange={(e) => updateStringArray(section.key, index, e.target.value)}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        border: "1px solid #dce2ec",
                        borderRadius: 8,
                        padding: 11,
                      }}
                    />
                    <button
                      className="remove-btn"
                      onClick={() => removeItem(section.key, index)}
                    >
                      ×
                    </button>
                  </div>
                ))}

                <button className="add-btn" onClick={() => addString(section.key)}>
                  + Add {section.title.toLowerCase()}
                </button>
              </section>
            ))}

            <button
              className="primary-btn"
              style={{ width: "100%", padding: 15 }}
              onClick={saveResume}
              disabled={saving}
            >
              {saving ? "Saving your resume..." : "Save All Changes"}
            </button>
          </div>

          <div className="preview-panel">
            <div className="preview-top">
              <h2>Live Resume Preview</h2>
              <span>{template} template</span>
            </div>

            <div className="preview-scroll">
              <div
                id="resume-paper"
                className={`resume-paper resume-${template}`}
              >
                <div className="resume-top">
                  <h1>{pi.fullName || "Your Name"}</h1>
                  <div className="resume-contact">
                    {[pi.email, pi.phone, pi.address, pi.linkedIn, pi.portfolio]
                      .filter(Boolean)
                      .join("  |  ") || "Email | Phone | Location"}
                  </div>
                </div>

                {formData.summary &&
                  renderSection("PROFILE", <p>{formData.summary}</p>)}

                {formData.experience.length > 0 &&
                  renderSection("WORK EXPERIENCE", formData.experience.map((item, i) => (
                    <div className="resume-entry" key={i}>
                      <strong>{item.position || "Position"}</strong>
                      <div>{item.company}</div>
                      <small>{item.duration}</small>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  )))}

                {formData.education.length > 0 &&
                  renderSection("EDUCATION", formData.education.map((item, i) => (
                    <div className="resume-entry" key={i}>
                      <strong>{item.degree || "Degree"}</strong>
                      <div>{item.institution}</div>
                      <small>
                        {[item.fieldOfStudy, item.startYear, item.endYear, item.grade]
                          .filter(Boolean)
                          .join(" | ")}
                      </small>
                    </div>
                  )))}

                {formData.internships.length > 0 &&
                  renderSection("INTERNSHIPS", formData.internships.map((item, i) => (
                    <div className="resume-entry" key={i}>
                      <strong>{item.position || "Internship"}</strong>
                      <div>{item.company}</div>
                      <small>{item.duration}</small>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  )))}

                {formData.projects.length > 0 &&
                  renderSection("PROJECTS", formData.projects.map((item, i) => (
                    <div className="resume-entry" key={i}>
                      <strong>{item.name || "Project"}</strong>
                      {item.description && <p>{item.description}</p>}
                      {item.technologies.length > 0 && (
                        <small>Technologies: {item.technologies.join(", ")}</small>
                      )}
                      {item.projectLink && <small>{item.projectLink}</small>}
                    </div>
                  )))}

                {formData.skills.some((item) => item.trim()) &&
                  renderSection("SKILLS", <p>{formData.skills.filter(Boolean).join("  •  ")}</p>)}

                {formData.certifications.length > 0 &&
                  renderSection("CERTIFICATIONS", formData.certifications.map((item, i) => (
                    <div className="resume-entry" key={i}>
                      <strong>{item.name}</strong>
                      <div>{item.organization}</div>
                      <small>{item.issueDate}</small>
                      {item.credentialUrl && <small>{item.credentialUrl}</small>}
                    </div>
                  )))}

                {formData.achievements.some((item) => item.trim()) &&
                  renderSection("ACHIEVEMENTS", <p>{formData.achievements.filter(Boolean).join("\n")}</p>)}

                {formData.languages.some((item) => item.trim()) &&
                  renderSection("LANGUAGES", <p>{formData.languages.filter(Boolean).join("  •  ")}</p>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditResume;
