
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [resumes, setResumes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchResumes = useCallback(async () => {
    try {
      setError("");
      const response = await api.get("/resumes");
      const data = response.data;
      setResumes(Array.isArray(data) ? data : data.resumes || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Unable to load resumes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResumes();
  }, [fetchResumes]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resume?")) return;

    try {
      await api.delete(`/resumes/${id}`);
      setResumes((previous) =>
        previous.filter((resume) => resume._id !== id)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed.");
    }
  };

  const filteredResumes = useMemo(() => {
    return resumes.filter((resume) =>
      (resume.title || "").toLowerCase().includes(search.toLowerCase())
    );
  }, [resumes, search]);

  const latestResume = [...resumes].sort(
    (a, b) =>
      new Date(b.updatedAt || b.createdAt || 0) -
      new Date(a.updatedAt || a.createdAt || 0)
  )[0];

  return (
    <div className="dashboard-layout">
      <style>{`
        * { box-sizing: border-box; }

        .dashboard-layout {
          min-height: 100vh;
          background: #f5f6fc;
          color: #20243a;
          font-family: Inter, Arial, sans-serif;
        }

        /* Consistent button behavior: no default blue active state */
        .dashboard-layout button {
          -webkit-tap-highlight-color: transparent;
          outline: none;
          transition: background 0.2s ease, color 0.2s ease,
                      transform 0.2s ease, box-shadow 0.2s ease;
        }

        .dashboard-layout button:focus:not(:focus-visible) {
          outline: none;
          box-shadow: none;
        }

        .dashboard-layout button:focus-visible {
          outline: 3px solid #b8a8fa;
          outline-offset: 3px;
        }

        .dashboard-layout button:active {
          transform: scale(0.98);
        }

        .sidebar {
          width: 255px;
          height: 100vh;
          position: fixed;
          left: 0;
          top: 0;
          background: #17172e;
          color: white;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          z-index: 10;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 10px 35px;
          font-size: 19px;
          font-weight: 800;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #8b5cf6, #5b4bdb);
          display: grid;
          place-items: center;
          font-size: 21px;
        }

        .menu-label {
          color: #8585a7;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          padding: 10px 13px;
          margin-bottom: 8px;
        }

        .side-link {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 13px 14px;
          margin-bottom: 7px;
          border: none;
          border-radius: 10px;
          background: transparent;
          color: #b9b9d0;
          font-size: 14px;
          text-align: left;
          cursor: pointer;
        }

        .side-link:hover {
          background: #292947;
          color: white;
        }

        .side-link.active {
          background: linear-gradient(100deg, #6849df, #8260ef);
          color: white;
          box-shadow: 0 5px 16px rgba(104, 73, 223, 0.3);
        }

        .side-icon {
          font-size: 18px;
          width: 22px;
          text-align: center;
        }

        .sidebar-bottom {
          margin-top: auto;
          border-top: 1px solid #34344f;
          padding-top: 18px;
        }

        .main-content {
          margin-left: 255px;
          padding: 30px 38px 45px;
          max-width: 1700px;
        }

        .topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 28px;
        }

        .topbar h2 {
          margin: 0;
          font-size: 23px;
          color: #22233b;
        }

        .topbar p {
          color: #85879b;
          margin: 6px 0 0;
          font-size: 13px;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: white;
          font-weight: 700;
          background: linear-gradient(135deg, #7658e8, #a78bfa);
        }

        .hero {
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          padding: 34px;
          color: white;
          background: linear-gradient(115deg, #4933a8, #7655e8 65%, #9678f4);
          margin-bottom: 27px;
          box-shadow: 0 12px 28px rgba(91, 66, 190, 0.16);
        }

        .hero::after {
          content: "";
          position: absolute;
          width: 240px;
          height: 240px;
          right: 30px;
          top: -110px;
          border: 1px solid rgba(255,255,255,0.16);
          border-radius: 50%;
          box-shadow: 0 0 0 30px rgba(255,255,255,0.04),
                      0 0 0 65px rgba(255,255,255,0.03);
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 570px;
        }

        .hero-tag {
          display: inline-block;
          padding: 7px 12px;
          border-radius: 30px;
          background: rgba(255,255,255,0.15);
          font-size: 11px;
          letter-spacing: 1px;
          margin-bottom: 15px;
        }

        .hero h1 {
          font-size: clamp(25px, 3vw, 34px);
          margin: 0 0 12px;
          line-height: 1.2;
        }

        .hero p {
          color: #e6ddff;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 23px;
        }

        .primary-button {
          background: white;
          color: #563dbd;
          border: none;
          padding: 13px 19px;
          border-radius: 9px;
          font-weight: 700;
          cursor: pointer;
        }

        .primary-button:hover {
          background: #f0ebff;
          color: #4933a8;
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.15);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 28px;
        }

        .stat-card {
          background: white;
          padding: 21px;
          border-radius: 15px;
          border: 1px solid #ececf4;
          box-shadow: 0 4px 15px rgba(28, 29, 65, 0.035);
        }

        .stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 17px;
        }

        .stat-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          font-size: 20px;
        }

        .stat-card h3 {
          margin: 0;
          font-size: 27px;
          color: #24243d;
        }

        .stat-card p {
          margin: 6px 0 0;
          color: #898ba0;
          font-size: 13px;
        }

        .section-panel {
          background: white;
          padding: 25px;
          border-radius: 17px;
          border: 1px solid #ececf4;
          box-shadow: 0 4px 15px rgba(28, 29, 65, 0.035);
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .section-heading h2 {
          margin: 0;
          font-size: 19px;
        }

        .section-heading p {
          margin: 6px 0 0;
          color: #9293a5;
          font-size: 13px;
        }

        .search-input {
          width: 100%;
          max-width: 310px;
          padding: 12px 15px;
          border: 1px solid #e5e5ef;
          background: #fafaff;
          border-radius: 9px;
          outline: none;
          font-size: 13px;
        }

        .search-input:focus {
          border-color: #8467e8;
          box-shadow: 0 0 0 3px rgba(132, 103, 232, 0.1);
        }

        .resume-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
          gap: 18px;
        }

        .resume-card {
          border: 1px solid #ececf4;
          background: #fff;
          border-radius: 14px;
          padding: 19px;
          transition: 0.2s;
        }

        .resume-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 24px rgba(40, 35, 90, 0.08);
          border-color: #d8cdfd;
        }

        .resume-card h3 {
          color: #37305e;
          margin: 0 0 10px;
          font-size: 16px;
        }

        .resume-card p {
          color: #85869a;
          font-size: 13px;
          line-height: 1.6;
        }

        .card-actions {
          display: flex;
          gap: 9px;
          margin-top: 17px;
        }

        .card-actions button {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .edit-button {
          background: #eeeaff;
          color: #5c43c4;
        }

        .edit-button:hover {
          background: #ded6ff;
          color: #4933a8;
        }

        .delete-button {
          background: #fff0f0;
          color: #d14b59;
        }

        .delete-button:hover {
          background: #ffe0e0;
          color: #b92f40;
        }

        .empty-state {
          text-align: center;
          background: #fafaff;
          border: 1px dashed #dcd9ee;
          border-radius: 13px;
          padding: 42px 15px;
          color: #85869a;
        }

        .empty-state-icon {
          font-size: 38px;
          margin-bottom: 10px;
        }

        .refresh-button {
          background: #f1efff;
          border: none;
          color: #6146c7;
          padding: 10px 15px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

        .refresh-button:hover {
          background: #e3dcff;
          color: #4933a8;
        }

        @media (max-width: 850px) {
          .sidebar {
            width: 75px;
            padding: 22px 10px;
            align-items: center;
          }

          .brand {
            padding: 0 0 30px;
          }

          .brand-name, .menu-label, .link-text {
            display: none;
          }

          .side-link {
            justify-content: center;
            padding: 14px 5px;
          }

          .main-content {
            margin-left: 75px;
            padding: 24px 18px;
          }
        }

        @media (max-width: 600px) {
          .main-content {
            padding: 18px 12px;
          }

          .topbar h2 {
            font-size: 19px;
          }

          .hero {
            padding: 25px 21px;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .section-panel {
            padding: 17px;
          }

          .search-input {
            max-width: 100%;
          }
        }
      `}</style>

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <span className="brand-name">ResumeAI</span>
        </div>

        <div className="menu-label">WORKSPACE</div>

        <button
          className="side-link active"
          onClick={() => navigate("/dashboard")}
          title="Dashboard"
        >
          <span className="side-icon">⌂</span>
          <span className="link-text">Dashboard</span>
        </button>

        <button
          className="side-link"
          onClick={() => navigate("/create-resume")}
          title="Create Resume"
        >
          <span className="side-icon">＋</span>
          <span className="link-text">Create Resume</span>
        </button>

        <div className="sidebar-bottom">
          <button className="side-link" onClick={handleLogout} title="Logout">
            <span className="side-icon">↪</span>
            <span className="link-text">Logout</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Manage your career documents and progress</p>
          </div>
          <div className="top-actions">
            <div className="avatar">AI</div>
          </div>
        </header>

        <section className="hero">
          <div className="hero-content">
            <span className="hero-tag">✦ YOUR CAREER STARTS HERE</span>
            <h1>Build a Resume That Opens Doors.</h1>
            <p>
              Create a professional resume, highlight your strengths,
              and take the next step in your career with confidence.
            </p>
            <button
              className="primary-button"
              onClick={() => navigate("/create-resume")}
            >
              + Create New Resume
            </button>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span style={{ color: "#77798c", fontSize: 13 }}>Your Documents</span>
              <span className="stat-icon" style={{ background: "#eeeaff", color: "#684bd1" }}>▤</span>
            </div>
            <h3>{resumes.length}</h3>
            <p>Total resumes created</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span style={{ color: "#77798c", fontSize: 13 }}>Design Choices</span>
              <span className="stat-icon" style={{ background: "#e6f7f1", color: "#239b75" }}>◈</span>
            </div>
            <h3>3</h3>
            <p>Available resume templates</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span style={{ color: "#77798c", fontSize: 13 }}>Recent Activity</span>
              <span className="stat-icon" style={{ background: "#fff1e5", color: "#df8739" }}>◷</span>
            </div>
            <h3 style={{ fontSize: 19 }}>
              {latestResume
                ? new Date(latestResume.updatedAt || latestResume.createdAt).toLocaleDateString()
                : "No activity"}
            </h3>
            <p>Last resume update</p>
          </div>
        </section>

        <section className="section-panel">
          <div className="section-heading">
            <div>
              <h2>My Resumes</h2>
              <p>Your saved professional resumes</p>
            </div>
            <button className="refresh-button" onClick={fetchResumes}>
              ↻ Refresh
            </button>
          </div>

          <input
            className="search-input"
            type="text"
            placeholder="⌕  Search your resumes..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <div style={{ marginTop: 22 }}>
            {loading ? (
              <div className="empty-state">Loading your resumes...</div>
            ) : error ? (
              <div className="empty-state">
                <p>{error}</p>
                <button className="refresh-button" onClick={fetchResumes}>
                  Try Again
                </button>
              </div>
            ) : filteredResumes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📄</div>
                <h3>{search ? "No matching resumes" : "Your workspace is empty"}</h3>
                <p>
                  {search
                    ? "Try another search term."
                    : "Create your first resume and start building your career."}
                </p>
                {!search && (
                  <button
                    className="primary-button"
                    style={{ background: "#684bd1", color: "white" }}
                    onClick={() => navigate("/create-resume")}
                  >
                    Create Your First Resume
                  </button>
                )}
              </div>
            ) : (
              <div className="resume-grid">
                {filteredResumes.map((resume) => (
                  <article className="resume-card" key={resume._id}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                      <span style={{ fontSize: 25, color: "#7559d8" }}>▤</span>
                      <span style={{
                        background: "#f0edff",
                        color: "#684bd1",
                        padding: "5px 9px",
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 700,
                      }}>
                        {resume.template || "MODERN"}
                      </span>
                    </div>

                    <h3>{resume.title || "Untitled Resume"}</h3>
                    <p>
                      {resume.summary
                        ? resume.summary.length > 110
                          ? `${resume.summary.slice(0, 110)}...`
                          : resume.summary
                        : "Add a professional summary to introduce yourself."}
                    </p>
                    <p style={{ fontSize: 11 }}>
                      Updated:{" "}
                      {new Date(resume.updatedAt || resume.createdAt).toLocaleDateString()}
                    </p>

                    <div className="card-actions">
                      <button
                        className="edit-button"
                        onClick={() => navigate(`/edit-resume/${resume._id}`)}
                      >
                        Edit Resume
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(resume._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
