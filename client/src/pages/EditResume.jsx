
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditResume() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("modern");

  const [formData, setFormData] = useState({
    title: "",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    skills: "",
    company: "",
    position: "",
    duration: "",
    description: "",
  });

  const [otherExperience, setOtherExperience] = useState([]);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const response = await api.get(`/resumes/${id}`);
        const resume = response.data.resume || response.data;

        setFormData({
          title: resume.title || "",
          fullName: resume.personalInfo?.fullName || "",
          email: resume.personalInfo?.email || "",
          phone: resume.personalInfo?.phone || "",
          address: resume.personalInfo?.address || "",
          summary: resume.summary || "",
          skills: (resume.skills || []).join(", "),
          company: resume.experience?.[0]?.company || "",
          position: resume.experience?.[0]?.position || "",
          duration: resume.experience?.[0]?.duration || "",
          description: resume.experience?.[0]?.description || "",
        });

        setSelectedTemplate(resume.template || "modern");
        setOtherExperience(resume.experience?.slice(1) || []);
      } catch (error) {
        console.error(error);
        alert("Unable to load resume.");
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const experience = [];

      if (
        formData.company ||
        formData.position ||
        formData.duration ||
        formData.description
      ) {
        experience.push({
          company: formData.company,
          position: formData.position,
          duration: formData.duration,
          description: formData.description,
        });
      }

      await api.put(`/resumes/${id}`, {
        title: formData.title,
        template: selectedTemplate,
        personalInfo: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        },
        summary: formData.summary,
        skills: formData.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        experience: [...experience, ...otherExperience],
      });

      alert("Resume updated successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Unable to update resume.");
    } finally {
      setSaving(false);
    }
  };

  const skills = formData.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const experiences = [
    ...(formData.company || formData.position || formData.description
      ? [{
          company: formData.company,
          position: formData.position,
          duration: formData.duration,
          description: formData.description,
        }]
      : []),
    ...otherExperience,
  ];

  const templates = [
    { id: "modern", name: "Modern", description: "Contemporary style" },
    { id: "professional", name: "Professional", description: "Classic style" },
    { id: "minimalist", name: "Minimalist", description: "Simple and elegant" },
  ];

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="loading-page">
          <div className="spinner"></div>
          <p>Preparing your resume editor...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="resume-editor-page">
        <header className="topbar">
          <div className="brand">
            <div className="brand-logo">R</div>
            <div>
              <h2>ResumeCraft</h2>
              <span>Resume Builder</span>
            </div>
          </div>

          <div className="top-actions">
            <button
              type="button"
              className="back-btn"
              onClick={() => navigate("/dashboard")}
            >
              ← Dashboard
            </button>
            <button
              type="submit"
              form="resume-form"
              className="save-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </header>

        <main className="main-content">
          <div className="page-heading">
            <div>
              <span className="eyebrow">RESUME WORKSPACE</span>
              <h1>Edit your resume</h1>
              <p>Make changes and see your resume update instantly.</p>
            </div>
            <div className="live-label">
              <span className="live-dot"></span>
              Live Preview
            </div>
          </div>

          <div className="editor-layout">
            <section className="editor-panel">
              <form id="resume-form" onSubmit={handleSubmit}>
                <div className="editor-card">
                  <div className="section-heading">
                    <span className="section-number">01</span>
                    <div>
                      <h2>Choose your template</h2>
                      <p>Select a style for your resume.</p>
                    </div>
                  </div>

                  <div className="template-grid">
                    {templates.map((template) => (
                      <button
                        type="button"
                        key={template.id}
                        className={`template-option ${
                          selectedTemplate === template.id ? "active" : ""
                        }`}
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <div className={`mini-resume ${template.id}`}>
                          <div className="mini-header"></div>
                          <div className="mini-line"></div>
                          <div className="mini-line short"></div>
                          <div className="mini-heading"></div>
                          <div className="mini-line"></div>
                          <div className="mini-line short"></div>
                        </div>
                        <strong>{template.name}</strong>
                        <small>{template.description}</small>
                        {selectedTemplate === template.id && (
                          <span className="selected">✓ Selected</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="editor-card">
                  <div className="section-heading">
                    <span className="section-number">02</span>
                    <div>
                      <h2>Personal Information</h2>
                      <p>Let employers know who you are.</p>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="field full">
                      <label>Resume Title</label>
                      <input name="title" value={formData.title} onChange={handleChange} placeholder="Software Developer Resume" required />
                    </div>
                    <div className="field full">
                      <label>Full Name</label>
                      <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Your full name" />
                    </div>
                    <div className="field">
                      <label>Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                    </div>
                    <div className="field">
                      <label>Phone Number</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                    </div>
                    <div className="field full">
                      <label>Location</label>
                      <input name="address" value={formData.address} onChange={handleChange} placeholder="City, Country" />
                    </div>
                  </div>
                </div>

                <div className="editor-card">
                  <div className="section-heading">
                    <span className="section-number">03</span>
                    <div>
                      <h2>Professional Summary</h2>
                      <p>Introduce yourself professionally.</p>
                    </div>
                  </div>
                  <div className="field">
                    <label>About You</label>
                    <textarea name="summary" rows="5" value={formData.summary} onChange={handleChange} placeholder="Write a short professional summary..." />
                  </div>
                </div>

                <div className="editor-card">
                  <div className="section-heading">
                    <span className="section-number">04</span>
                    <div>
                      <h2>Skills</h2>
                      <p>Highlight your strongest abilities.</p>
                    </div>
                  </div>
                  <div className="field">
                    <label>Your Skills</label>
                    <input name="skills" value={formData.skills} onChange={handleChange} placeholder="React, JavaScript, Node.js, MongoDB" />
                    <small>Separate each skill with a comma.</small>
                  </div>
                </div>

                <div className="editor-card">
                  <div className="section-heading">
                    <span className="section-number">05</span>
                    <div>
                      <h2>Work Experience</h2>
                      <p>Showcase your professional journey.</p>
                    </div>
                  </div>

                  <div className="form-grid">
                    <div className="field">
                      <label>Job Title</label>
                      <input name="position" value={formData.position} onChange={handleChange} placeholder="Software Developer" />
                    </div>
                    <div className="field">
                      <label>Company</label>
                      <input name="company" value={formData.company} onChange={handleChange} placeholder="Company name" />
                    </div>
                    <div className="field full">
                      <label>Duration</label>
                      <input name="duration" value={formData.duration} onChange={handleChange} placeholder="Jan 2024 - Present" />
                    </div>
                    <div className="field full">
                      <label>Description</label>
                      <textarea name="description" rows="4" value={formData.description} onChange={handleChange} placeholder="Describe your responsibilities and achievements..." />
                    </div>
                  </div>

                  {otherExperience.map((item, index) => (
                    <div className="extra-experience" key={index}>
                      <div className="extra-heading">
                        <strong>{item.position} · {item.company}</strong>
                        <button
                          type="button"
                          onClick={() => setOtherExperience((previous) => previous.filter((_, i) => i !== index))}
                        >
                          Remove
                        </button>
                      </div>
                      <small>{item.duration}</small>
                      <p>{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="form-footer">
                  <button type="button" className="cancel-btn" onClick={() => navigate("/dashboard")}>
                    Cancel
                  </button>
                  <button type="submit" className="save-btn" disabled={saving}>
                    {saving ? "Saving..." : "Save Resume →"}
                  </button>
                </div>
              </form>
            </section>

            <aside className="preview-panel">
              <div className="preview-heading">
                <div>
                  <h2>Live Preview</h2>
                  <p>Your resume at a glance</p>
                </div>
                <span>A4</span>
              </div>

              <div className={`resume-paper ${selectedTemplate}`}>
                <div className="resume-person">
                  <h1>{formData.fullName || "Your Name"}</h1>
                  <p>{formData.position || "Your Professional Title"}</p>
                  <div className="contact-info">
                    {formData.email && <span>{formData.email}</span>}
                    {formData.phone && <span>{formData.phone}</span>}
                    {formData.address && <span>{formData.address}</span>}
                  </div>
                </div>

                {formData.summary && (
                  <div className="resume-section">
                    <h3>PROFILE</h3>
                    <p>{formData.summary}</p>
                  </div>
                )}

                {skills.length > 0 && (
                  <div className="resume-section">
                    <h3>SKILLS</h3>
                    <div className="skill-tags">
                      {skills.map((skill, index) => <span key={index}>{skill}</span>)}
                    </div>
                  </div>
                )}

                {experiences.length > 0 && (
                  <div className="resume-section">
                    <h3>EXPERIENCE</h3>
                    {experiences.map((item, index) => (
                      <div className="experience-preview" key={index}>
                        <strong>{item.position || "Job Title"}</strong>
                        <p>{item.company}</p>
                        <small>{item.duration}</small>
                        <p>{item.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {!formData.summary && !skills.length && !experiences.length && (
                  <div className="empty-preview">
                    Your resume preview will appear here as you fill in your details.
                  </div>
                )}
              </div>

              <div className="preview-tip">
                <span>✦</span>
                <p>Keep your resume clear, concise and relevant to the job you're applying for.</p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </>
  );
}

const styles = `
* { box-sizing: border-box; }

.resume-editor-page {
  min-height: 100vh;
  background: #f5f6fb;
  color: #20243a;
  font-family: Inter, Arial, sans-serif;
}

.topbar {
  min-height: 76px;
  padding: 12px 5%;
  background: white;
  border-bottom: 1px solid #e9eaf1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.brand { display: flex; align-items: center; gap: 12px; }
.brand-logo {
  width: 42px; height: 42px; border-radius: 12px;
  background: #635bff; color: white;
  display: grid; place-items: center;
  font-size: 23px; font-weight: 800;
}
.brand h2 { margin: 0; font-size: 18px; }
.brand span { color: #9295a5; font-size: 12px; }
.top-actions { display: flex; gap: 12px; }

.back-btn, .cancel-btn {
  border: 1px solid #e2e4ed; background: white;
  color: #555b70; border-radius: 9px;
  padding: 11px 17px; cursor: pointer; font-weight: 600;
}
.save-btn {
  border: none; background: #635bff; color: white;
  border-radius: 9px; padding: 12px 21px;
  cursor: pointer; font-weight: 700; transition: .2s;
}
.save-btn:hover { background: #5148e5; transform: translateY(-1px); }
.save-btn:disabled { opacity: .65; cursor: not-allowed; }

.main-content { max-width: 1450px; margin: auto; padding: 38px 5%; }
.page-heading {
  display: flex; justify-content: space-between;
  align-items: center; gap: 20px; margin-bottom: 30px;
}
.eyebrow { color: #635bff; font-size: 11px; font-weight: 800; letter-spacing: 1.8px; }
.page-heading h1 { margin: 8px 0; font-size: 32px; letter-spacing: -1px; }
.page-heading p, .preview-heading p { color: #8a8fa1; margin: 0; font-size: 14px; }
.live-label {
  background: white; border: 1px solid #e8e9f0;
  padding: 10px 15px; border-radius: 30px;
  color: #62677a; font-size: 12px; font-weight: 600;
}
.live-dot { display: inline-block; width: 8px; height: 8px; background: #25b982; border-radius: 50%; margin-right: 7px; }

.editor-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(340px, .85fr);
  align-items: start; gap: 28px;
}
.editor-panel { min-width: 0; }
.editor-card {
  background: white; border: 1px solid #ebecf2;
  border-radius: 15px; padding: 25px; margin-bottom: 20px;
  box-shadow: 0 5px 20px rgba(35,38,70,.025);
}
.section-heading { display: flex; align-items: center; gap: 13px; margin-bottom: 24px; }
.section-number {
  width: 38px; height: 38px; display: grid; place-items: center;
  border-radius: 10px; color: #635bff; background: #f0efff;
  font-weight: 800; font-size: 13px;
}
.section-heading h2 { font-size: 17px; margin: 0 0 5px; }
.section-heading p { font-size: 12px; color: #9699a9; margin: 0; }

.template-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; }
.template-option {
  min-width: 0; text-align: left; border: 1px solid #e7e8ef;
  border-radius: 11px; padding: 10px; background: white;
  cursor: pointer; transition: .2s; color: #303449;
}
.template-option:hover { border-color: #aaa5ff; transform: translateY(-2px); }
.template-option.active { border: 2px solid #635bff; background: #f8f7ff; padding: 9px; }
.template-option strong, .template-option small, .template-option .selected { display: block; }
.template-option strong { font-size: 13px; margin: 10px 0 4px; }
.template-option small { font-size: 10px; color: #9699a9; }
.template-option .selected { color: #635bff; font-weight: 700; margin-top: 9px; font-size: 10px; }
.mini-resume {
  height: 100px; padding: 13px; background: #f7f8fb;
  border: 1px solid #e8e9ef; border-radius: 5px;
}
.mini-header { height: 10px; width: 55%; background: #635bff; margin-bottom: 10px; }
.mini-line { height: 4px; width: 90%; background: #cdd0da; margin-bottom: 6px; }
.mini-line.short { width: 60%; }
.mini-heading { height: 4px; width: 45%; background: #9398a8; margin: 10px 0 7px; }
.mini-resume.professional .mini-header { width: 75%; background: #263b59; }
.mini-resume.minimalist .mini-header { width: 40%; background: #64748b; }

.form-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 18px; }
.field { min-width: 0; margin-bottom: 17px; }
.field.full { grid-column: 1 / -1; }
.field label { display: block; font-size: 12px; color: #555b70; font-weight: 700; margin-bottom: 8px; }
.field input, .field textarea {
  display: block; width: 100%; border: 1px solid #e3e5ed;
  border-radius: 9px; background: #fcfcfe; color: #25283b;
  padding: 12px 14px; font-family: inherit; font-size: 13px;
  outline: none; transition: .2s;
}
.field input:focus, .field textarea:focus {
  border-color: #827aff; background: white;
  box-shadow: 0 0 0 3px rgba(99,91,255,.09);
}
.field textarea { resize: vertical; line-height: 1.6; }
.field small { display: block; color: #999cac; font-size: 11px; margin-top: 7px; }

.extra-experience { border: 1px solid #e8e9f0; border-radius: 10px; padding: 15px; margin-top: 15px; color: #686d80; font-size: 12px; }
.extra-heading { display: flex; justify-content: space-between; gap: 10px; }
.extra-heading button { border: none; background: none; color: #e15d70; cursor: pointer; font-size: 12px; }
.form-footer { display: flex; justify-content: flex-end; gap: 12px; padding: 5px 0 35px; }

.preview-panel { position: sticky; top: 20px; min-width: 0; }
.preview-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.preview-heading h2 { margin: 0 0 5px; font-size: 18px; }
.preview-heading > span { border: 1px solid #e3e5ed; border-radius: 6px; padding: 6px 10px; font-size: 11px; color: #777c8d; background: white; }

.resume-paper {
  background: white; min-height: 580px; padding: 36px 30px;
  box-shadow: 0 8px 30px rgba(30,35,70,.09);
  border: 1px solid #e9eaf0; overflow-wrap: anywhere; color: #33384a;
}
.resume-person { padding-bottom: 20px; border-bottom: 2px solid #635bff; margin-bottom: 22px; }
.resume-person h1 { font-size: 25px; margin: 0 0 7px; color: #20243a; }
.resume-person > p { color: #635bff; font-size: 13px; font-weight: 600; margin: 0 0 12px; }
.contact-info { display: flex; flex-wrap: wrap; gap: 7px 12px; color: #7b8090; font-size: 10px; }
.resume-section { margin-bottom: 23px; }
.resume-section h3 { font-size: 11px; letter-spacing: 1.5px; color: #635bff; border-bottom: 1px solid #e7e8ef; padding-bottom: 7px; margin: 0 0 12px; }
.resume-section > p, .experience-preview > p { font-size: 11px; line-height: 1.7; color: #626779; white-space: pre-wrap; }
.skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
.skill-tags span { background: #f0efff; color: #554bd6; border-radius: 4px; padding: 5px 8px; font-size: 10px; }
.experience-preview { margin-bottom: 15px; }
.experience-preview strong { font-size: 12px; color: #303449; }
.experience-preview > p { margin: 5px 0; }
.experience-preview small { color: #9699a9; font-size: 10px; }
.empty-preview { padding: 40px 15px; color: #a0a3b0; text-align: center; font-size: 12px; line-height: 1.7; border: 1px dashed #dedfea; }

.resume-paper.professional .resume-person { text-align: center; border-color: #263b59; }
.resume-paper.professional .resume-person > p, .resume-paper.professional .resume-section h3 { color: #263b59; }
.resume-paper.professional .resume-section h3 { border-color: #cbd1da; }
.resume-paper.minimalist .resume-person { border-color: #aeb7c5; }
.resume-paper.minimalist .resume-person > p, .resume-paper.minimalist .resume-section h3 { color: #64748b; }
.resume-paper.minimalist .skill-tags span { background: #f1f3f6; color: #4d596b; }

.preview-tip { display: flex; gap: 12px; padding: 15px; background: #f0efff; border-radius: 10px; margin-top: 17px; color: #5e56d8; }
.preview-tip span { font-size: 19px; }
.preview-tip p { font-size: 11px; line-height: 1.6; margin: 0; }

.loading-page { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #777c8d; gap: 14px; }
.spinner { height: 36px; width: 36px; border: 3px solid #e6e5ff; border-top-color: #635bff; border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

@media(max-width:950px) {
  .editor-layout { grid-template-columns: 1fr; }
  .preview-panel { position: static; }
  .resume-paper { max-width: 650px; margin: auto; }
}
@media(max-width:600px) {
  .topbar { padding: 12px 4%; }
  .brand h2 { font-size: 15px; }
  .back-btn { display: none; }
  .main-content { padding: 25px 4%; }
  .page-heading { align-items: flex-start; }
  .page-heading h1 { font-size: 25px; }
  .live-label { font-size: 10px; white-space: nowrap; }
  .editor-card { padding: 18px; }
  .template-grid { grid-template-columns: 1fr; }
  .template-option { display: grid; grid-template-columns: 75px 1fr; column-gap: 12px; align-items: center; }
  .mini-resume { grid-row: span 3; height: 85px; }
  .form-grid { grid-template-columns: 1fr; gap: 0; }
  .field.full { grid-column: auto; }
  .resume-paper { padding: 25px 20px; }
  .form-footer { padding-bottom: 20px; }
}
`;

export default EditResume;
