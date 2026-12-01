
import Navbar from "../components/Navbar";

function Profile() {
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const name = user?.name || "User";
  const email = user?.email || "N/A";
  const initial = name.charAt(0).toUpperCase();

  return (
    <>
      <style>{`
        .profile-page {
          min-height: calc(100vh - 60px);
          background: #f5f6fc;
          padding: 45px 22px;
          font-family: Inter, Arial, sans-serif;
          color: #18213b;
        }
        .profile-container {
          max-width: 1000px;
          margin: auto;
        }
        .profile-header { margin-bottom: 30px; }
        .profile-header h1 {
          font-size: 30px;
          letter-spacing: -1px;
          margin: 0 0 8px;
        }
        .profile-header p {
          color: #858ba0;
          margin: 0;
          font-size: 14px;
        }
        .profile-layout {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 23px;
          align-items: start;
        }
        .profile-card {
          background: white;
          border: 1px solid #eaecf3;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(30,35,70,.035);
          overflow: hidden;
        }
        .profile-cover {
          height: 105px;
          background: linear-gradient(120deg, #252052, #7665dc);
        }
        .profile-avatar-wrap {
          display: flex;
          justify-content: center;
          margin-top: -45px;
          position: relative;
        }
        .profile-avatar {
          width: 88px;
          height: 88px;
          display: grid;
          place-items: center;
          border: 5px solid white;
          border-radius: 50%;
          color: white;
          background: linear-gradient(140deg, #7565df, #9c8af2);
          font-size: 32px;
          font-weight: 800;
        }
        .profile-summary {
          padding: 13px 22px 25px;
          text-align: center;
        }
        .profile-summary h2 {
          font-size: 19px;
          margin: 0 0 7px;
        }
        .profile-summary p {
          color: #858ba0;
          font-size: 13px;
          margin: 0;
          word-break: break-word;
        }
        .profile-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 7px 11px;
          border-radius: 20px;
          background: #eefaf3;
          color: #248452;
          font-size: 11px;
          font-weight: 700;
          margin-top: 17px;
        }
        .profile-status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2eaf70;
        }
        .profile-details { padding: 25px; }
        .profile-details h3 {
          font-size: 17px;
          margin: 0 0 22px;
        }
        .profile-info {
          display: flex;
          gap: 14px;
          align-items: center;
          padding: 17px 0;
          border-bottom: 1px solid #eff0f5;
        }
        .profile-info:last-child { border-bottom: none; }
        .profile-info-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          background: #f1efff;
          color: #6959d4;
          font-size: 17px;
        }
        .profile-info-label {
          color: #9298aa;
          font-size: 11px;
          margin-bottom: 5px;
        }
        .profile-info-value {
          color: #29334f;
          font-size: 14px;
          font-weight: 600;
          word-break: break-word;
        }
        .profile-note {
          margin-top: 23px;
          padding: 21px;
          border-radius: 13px;
          background: linear-gradient(120deg, #f0eeff, #f7f5ff);
          border: 1px solid #e7e3ff;
        }
        .profile-note h3 {
          margin: 0 0 8px;
          font-size: 14px;
          color: #443c91;
        }
        .profile-note p {
          margin: 0;
          color: #77739d;
          font-size: 12px;
          line-height: 1.7;
        }
        @media(max-width: 700px) {
          .profile-layout { grid-template-columns: 1fr; }
          .profile-page { padding: 30px 16px; }
          .profile-header h1 { font-size: 26px; }
        }
      `}</style>

      <Navbar />

      <main className="profile-page">
        <div className="profile-container">
          <div className="profile-header">
            <h1>My Profile</h1>
            <p>View your account information and personal details.</p>
          </div>

          <div className="profile-layout">
            <section className="profile-card">
              <div className="profile-cover"></div>

              <div className="profile-avatar-wrap">
                <div className="profile-avatar">{initial}</div>
              </div>

              <div className="profile-summary">
                <h2>{name}</h2>
                <p>{email}</p>

                <div className="profile-status">
                  <span className="profile-status-dot"></span>
                  Account active
                </div>
              </div>
            </section>

            <div>
              <section className="profile-card profile-details">
                <h3>Personal information</h3>

                <div className="profile-info">
                  <div className="profile-info-icon">♙</div>
                  <div>
                    <div className="profile-info-label">FULL NAME</div>
                    <div className="profile-info-value">{name}</div>
                  </div>
                </div>

                <div className="profile-info">
                  <div className="profile-info-icon">✉</div>
                  <div>
                    <div className="profile-info-label">EMAIL ADDRESS</div>
                    <div className="profile-info-value">{email}</div>
                  </div>
                </div>
              </section>

              <div className="profile-note">
                <h3>✦ Your career journey starts here</h3>
                <p>
                  Keep your profile information up to date and use ResumeAI
                  to create professional resumes that showcase your skills
                  and experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Profile;
