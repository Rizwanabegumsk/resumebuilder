
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchResumes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/resumes");

      const data = Array.isArray(response.data)
        ? response.data
        : response.data.resumes ||
          response.data.data ||
          [];

      setResumes(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load resumes."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this resume?")) {
      return;
    }

    try {
      await api.delete(`/resumes/${id}`);
      setResumes((prev) => prev.filter((resume) => resume._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete resume.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredResumes = resumes.filter((resume) =>
    (resume.title || "").toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "Recently created";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      background: "#f4f6fb",
      color: "#1e293b",
      fontFamily: "Arial, sans-serif",
    },
    sidebar: {
      width: "250px",
      minHeight: "100vh",
      background: "#172554",
      color: "white",
      padding: "30px 20px",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    },
    logo: {
      fontSize: "25px",
      fontWeight: "bold",
      marginBottom: "50px",
    },
    menuTitle: {
      fontSize: "11px",
      color: "#93a4c7",
      letterSpacing: "2px",
      marginBottom: "15px",
    },
    menuButton: {
      width: "100%",
      padding: "14px",
      marginBottom: "10px",
      border: "none",
      borderRadius: "10px",
      background: "transparent",
      color: "#dbeafe",
      textAlign: "left",
      fontSize: "15px",
      cursor: "pointer",
    },
    activeMenu: {
      background: "#4338ca",
      color: "white",
    },
    main: {
      flex: 1,
      minWidth: 0,
      padding: "35px",
    },
    hero: {
      padding: "35px",
      borderRadius: "18px",
      color: "white",
      background: "linear-gradient(120deg, #4338ca, #7c3aed)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "20px",
      marginBottom: "30px",
    },
    heroTitle: {
      fontSize: "30px",
      margin: "0 0 10px",
    },
    heroText: {
      margin: 0,
      color: "#e0e7ff",
      fontSize: "14px",
    },
    createButton: {
      background: "white",
      color: "#4338ca",
      padding: "14px 20px",
      border: "none",
      borderRadius: "9px",
      fontWeight: "bold",
      cursor: "pointer",
      fontSize: "14px",
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "20px",
      marginBottom: "35px",
    },
    statCard: {
      background: "white",
      padding: "23px",
      borderRadius: "14px",
      border: "1px solid #e5e7eb",
    },
    statIcon: {
      fontSize: "25px",
      marginBottom: "15px",
    },
    statValue: {
      fontSize: "30px",
      fontWeight: "bold",
      marginBottom: "5px",
    },
    statLabel: {
      fontSize: "13px",
      color: "#64748b",
    },
    section: {
      background: "white",
      borderRadius: "15px",
      padding: "25px",
      border: "1px solid #e5e7eb",
    },
    sectionHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "15px",
      marginBottom: "25px",
    },
    sectionTitle: {
      margin: 0,
      fontSize: "21px",
    },
    search: {
      padding: "12px 15px",
      border: "1px solid #cbd5e1",
      borderRadius: "9px",
      width: "240px",
      maxWidth: "100%",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
      gap: "20px",
    },
    resumeCard: {
      border: "1px solid #e2e8f0",
      borderRadius: "12px",
      padding: "20px",
      background: "#fff",
    },
    resumeIcon: {
      width: "55px",
      height: "65px",
      background: "#eef2ff",
      borderRadius: "9px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "28px",
      marginBottom: "18px",
    },
    resumeTitle: {
      fontSize: "17px",
      fontWeight: "bold",
      overflowWrap: "anywhere",
      margin: "0 0 8px",
    },
    date: {
      color: "#64748b",
      fontSize: "12px",
      marginBottom: "15px",
    },
    tag: {
      display: "inline-block",
      background: "#dcfce7",
      color: "#15803d",
      padding: "6px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      textTransform: "capitalize",
      marginBottom: "15px",
    },
    actions: {
      display: "flex",
      gap: "10px",
      marginTop: "10px",
    },
    editButton: {
      flex: 1,
      background: "#eef2ff",
      color: "#4338ca",
      border: "none",
      padding: "11px",
      borderRadius: "7px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    deleteButton: {
      background: "#fee2e2",
      color: "#dc2626",
      border: "none",
      padding: "10px 13px",
      borderRadius: "7px",
      cursor: "pointer",
      fontWeight: "bold",
    },
    empty: {
      textAlign: "center",
      padding: "55px 15px",
      color: "#64748b",
    },
    retryButton: {
      background: "#4338ca",
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "12px 18px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <style>{`
        * { box-sizing: border-box; }
        button { transition: 0.2s ease; }
        button:hover { opacity: 0.85; }
        .resume-item:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 22px rgba(0,0,0,0.07);
        }
        @media (max-width: 750px) {
          .dashboard-sidebar {
            width: 70px !important;
            padding: 20px 8px !important;
          }
          .dashboard-logo { font-size: 16px !important; }
          .menu-text, .menu-title { display: none !important; }
          .menu-button {
            text-align: center !important;
            padding: 12px 5px !important;
          }
          .dashboard-main { padding: 15px !important; }
        }
      `}</style>

      <aside className="dashboard-sidebar" style={styles.sidebar}>
        <div className="dashboard-logo" style={styles.logo}>
          <span style={{ color: "#a5b4fc" }}>AI</span> Resume
        </div>

        <p className="menu-title" style={styles.menuTitle}>MAIN MENU</p>

        <button
          className="menu-button"
          style={{ ...styles.menuButton, ...styles.activeMenu }}
        >
          ▦ <span className="menu-text">Dashboard</span>
        </button>

        <button
          className="menu-button"
          style={styles.menuButton}
          onClick={() => navigate("/create-resume")}
        >
          ＋ <span className="menu-text">Create Resume</span>
        </button>

        <div style={{ flex: 1 }} />

        <p className="menu-title" style={styles.menuTitle}>ACCOUNT</p>

        <button
          className="menu-button"
          style={styles.menuButton}
          onClick={() => navigate("/profile")}
        >
          ♙ <span className="menu-text">My Profile</span>
        </button>

        <button
          className="menu-button"
          style={styles.menuButton}
          onClick={handleLogout}
        >
          ↪ <span className="menu-text">Logout</span>
        </button>
      </aside>

      <main className="dashboard-main" style={styles.main}>
        <section style={styles.hero}>
          <div>
            <h1 style={styles.heroTitle}>Welcome to Your Dashboard!</h1>
            <p style={styles.heroText}>
              Create, manage, and improve your professional resumes with AI.
            </p>
          </div>

          <button
            style={styles.createButton}
            onClick={() => navigate("/create-resume")}
          >
            + Create New Resume
          </button>
        </section>

        <section style={styles.stats}>
          <div style={styles.statCard}>
            <div style={styles.statIcon}>📄</div>
            <div style={styles.statValue}>{resumes.length}</div>
            <div style={styles.statLabel}>Total Resumes</div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>✨</div>
            <div style={styles.statValue}>
              {resumes.filter((r) => r.template === "modern").length}
            </div>
            <div style={styles.statLabel}>Modern Templates</div>
          </div>

          <div style={styles.statCard}>
            <div style={styles.statIcon}>📝</div>
            <div style={styles.statValue}>
              {resumes.filter((r) => r.template === "professional").length}
            </div>
            <div style={styles.statLabel}>Professional Templates</div>
          </div>
        </section>

        <section style={styles.section}>
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>My Resumes</h2>
              <p style={{ color: "#64748b", fontSize: "13px" }}>
                All your saved resumes in one place.
              </p>
            </div>

            <input
              style={styles.search}
              type="text"
              placeholder="Search your resumes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div style={styles.empty}>Loading your resumes...</div>
          ) : error ? (
            <div style={styles.empty}>
              <h3>Unable to load resumes</h3>
              <p>{error}</p>
              <button style={styles.retryButton} onClick={fetchResumes}>
                Try Again
              </button>
            </div>
          ) : filteredResumes.length === 0 ? (
            <div style={styles.empty}>
              <div style={{ fontSize: "50px" }}>📄</div>
              <h3>
                {search ? "No matching resumes" : "No resumes created yet"}
              </h3>
              <p>
                {search
                  ? "Try another search term."
                  : "Start by creating your first professional resume."}
              </p>

              {!search && (
                <button
                  style={styles.retryButton}
                  onClick={() => navigate("/create-resume")}
                >
                  Create Your First Resume
                </button>
              )}
            </div>
          ) : (
            <div style={styles.grid}>
              {filteredResumes.map((resume) => (
                <article
                  className="resume-item"
                  key={resume._id}
                  style={styles.resumeCard}
                >
                  <div style={styles.resumeIcon}>📄</div>

                  <h3 style={styles.resumeTitle}>
                    {resume.title || "Untitled Resume"}
                  </h3>

                  <p style={styles.date}>
                    Last updated:{" "}
                    {formatDate(resume.updatedAt || resume.createdAt)}
                  </p>

                  <span style={styles.tag}>
                    {resume.template || "modern"} template
                  </span>

                  <div style={styles.actions}>
                    <button
                      style={styles.editButton}
                      onClick={() => navigate(`/edit-resume/${resume._id}`)}
                    >
                      ✏️ Edit Resume
                    </button>

                    <button
                      style={styles.deleteButton}
                      onClick={() => handleDelete(resume._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
