import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Student = {
  name: string;
  email: string;
  registerId: string;
};

type Section =
  | "home"
  | "live-sessions"
  | "practices"
  | "spar"
  | "updates"
  | "training-sessions"
  | "results"
  | "profile"
  | "settings";

export default function Dashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student>({
    name: "Student",
    email: "Not added",
    registerId: "Not added",
  });

  const [activeSection, setActiveSection] = useState<Section>("home");
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const keys = [
      "student",
      "studentData",
      "loggedInStudent",
      "currentStudent",
      "user",
      "studentDetails",
    ];

    for (const key of keys) {
      const stored = localStorage.getItem(key);

      if (!stored) continue;

      try {
        const data = JSON.parse(stored);

        setStudent({
          name:
            data.full_name ||
            data.fullName ||
            data.student_name ||
            data.name ||
            data.username ||
            "Student",
          email:
            data.email ||
            data.email_id ||
            data.emailId ||
            "Not added",
          registerId:
            data.register_id ||
            data.registerId ||
            data.registration_number ||
            data.roll_number ||
            data.rollNumber ||
            "Not added",
        });

        break;
      } catch {
        console.error("Unable to read student details.");
      }
    }
  }, []);

  const switchSection = (section: Section) => {
    if (section === "profile") {
      navigate("/student/profile");
      return;
    }

    setActiveSection(section);
    setMobileMenu(false);
    setShowNotifications(false);
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      [
        "student",
        "studentData",
        "loggedInStudent",
        "currentStudent",
        "user",
        "studentDetails",
      ].forEach((key) => localStorage.removeItem(key));

      window.location.href = "/login";
    }
  };

  const menuItems: { id: Section; icon: string; label: string }[] = [
    { id: "home", icon: "⌂", label: "Home" },
    { id: "live-sessions", icon: "●", label: "Live Sessions" },
    { id: "practices", icon: "▤", label: "Practice Exams" },
    { id: "spar", icon: "▥", label: "SPAR" },
    { id: "updates", icon: "◉", label: "Updates" },
    { id: "training-sessions", icon: "▣", label: "Training Sessions" },
    { id: "results", icon: "◷", label: "My Results" },
  ];

  const accountItems: { id: Section; icon: string; label: string }[] = [
    { id: "profile", icon: "◎", label: "My Profile" },
    { id: "settings", icon: "⚙", label: "Settings" },
  ];

  const titles: Record<Section, string> = {
    home: "Dashboard",
    "live-sessions": "Live Sessions",
    practices: "Practice Exams",
    spar: "SPAR",
    updates: "Updates",
    "training-sessions": "Training Sessions",
    results: "My Results",
    profile: "My Profile",
    settings: "Settings",
  };

  return (
    <div className={darkMode ? "achievo dark" : "achievo"}>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }

        body {
          margin: 0;
        }

        .achievo {
          min-height: 100vh;
          background: #f5f6fb;
          color: #20243a;
          transition: background .2s, color .2s;
        }

        .achievo.dark {
          background: #111827;
          color: #f9fafb;
        }

        .topbar {
          height: 72px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          border-bottom: 1px solid #e9eaf0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .dark .topbar,
        .dark .sidebar,
        .dark .panel,
        .dark .metric-card,
        .dark .home-account-strip {
          background: #1f2937;
          color: #f9fafb;
          border-color: #374151;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #24213c;
          text-decoration: none;
          font-size: 22px;
          font-weight: 800;
        }

        .brand-mark {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg,#6552df,#8b5cf6);
        }

        .brand-accent {
          color: #7156e8;
        }

        .brand small {
          display: block;
          font-size: 9px;
          letter-spacing: 2px;
          color: #85849b;
          margin-top: 3px;
        }

        .top-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        button {
          font-family: inherit;
        }

        .icon-button {
          border: 0;
          background: #f3f1ff;
          color: #6251ce;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          font-size: 20px;
          cursor: pointer;
        }

        .notification-wrap {
          position: relative;
        }

        .notification-button {
          position: relative;
        }

        .notification-button i {
          position: absolute;
          top: 7px;
          right: 7px;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ef4444;
        }

        .notification-popover {
          position: absolute;
          right: 0;
          top: 48px;
          width: 280px;
          padding: 17px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 30px #0002;
          z-index: 200;
        }

        .notification-popover strong {
          display: block;
          margin-bottom: 12px;
        }

        .notification-popover p {
          font-size: 13px;
          color: #64748b;
          margin-top: 10px;
          line-height: 1.5;
        }

        .top-profile {
          display: flex;
          align-items: center;
          gap: 9px;
          background: transparent;
          border: none;
          cursor: pointer;
          color: inherit;
          font-weight: 600;
        }

        .mini-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #eeeaff;
          color: #6651d9;
          display: grid;
          place-items: center;
          font-weight: 800;
        }

        .logout-button {
          border: 0;
          padding: 10px 16px;
          background: #fff0f0;
          color: #dc4545;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 700;
        }

        .mobile-menu {
          display: none;
          border: 0;
          background: transparent;
          font-size: 24px;
          cursor: pointer;
          color: inherit;
        }

        .app-shell {
          display: flex;
          min-height: calc(100vh - 72px);
        }

        .sidebar {
          width: 245px;
          background: white;
          padding: 25px 15px;
          border-right: 1px solid #e9eaf0;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }

        .sidebar-label {
          font-size: 10px;
          letter-spacing: 1.6px;
          color: #9a9aad;
          font-weight: 800;
          margin: 8px 12px 15px;
        }

        .sidebar-label-bottom {
          margin-top: 30px;
        }

        .nav-item {
          width: 100%;
          border: none;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 13px 14px;
          margin-bottom: 5px;
          background: transparent;
          border-radius: 9px;
          color: #686a7e;
          text-align: left;
          cursor: pointer;
          font-size: 14px;
        }

        .nav-item:hover,
        .nav-item.active {
          background: #f0edff;
          color: #6953df;
          font-weight: 700;
        }

        .nav-icon {
          font-size: 19px;
          width: 20px;
          text-align: center;
        }

        .sidebar-help {
          margin-top: auto;
          background: #f4f1ff;
          border-radius: 12px;
          padding: 16px;
          color: #5444b5;
        }

        .help-icon {
          width: 27px;
          height: 27px;
          background: #dcd5ff;
          border-radius: 50%;
          display: grid;
          place-items: center;
          margin-bottom: 12px;
          font-weight: bold;
        }

        .sidebar-help strong {
          font-size: 13px;
        }

        .sidebar-help p {
          font-size: 11px;
          margin-top: 7px;
          line-height: 1.6;
          color: #77709f;
        }

        .sidebar-user {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 0;
          background: transparent;
          text-align: left;
          padding: 15px 5px 0;
          margin-top: 18px;
          border-top: 1px solid #eee;
          cursor: pointer;
          color: inherit;
        }

        .sidebar-user strong,
        .sidebar-user small {
          display: block;
        }

        .sidebar-user strong {
          font-size: 12px;
        }

        .sidebar-user small {
          font-size: 10px;
          color: #9292a3;
          margin-top: 4px;
        }

        .main-content {
          flex: 1;
          min-width: 0;
          padding: 28px 32px;
        }

        .breadcrumb {
          display: flex;
          gap: 10px;
          align-items: center;
          color: #9999aa;
          font-size: 12px;
          margin-bottom: 25px;
        }

        .breadcrumb strong {
          color: #5d53a7;
        }

        .welcome-banner {
          min-height: 220px;
          background: linear-gradient(115deg,#5b49ce,#8874f0);
          border-radius: 18px;
          color: white;
          padding: 34px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
        }

        .welcome-copy {
          position: relative;
          z-index: 2;
          max-width: 600px;
        }

        .eyebrow {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          color: #8a7bd4;
        }

        .light-eyebrow {
          color: #ded8ff;
        }

        .welcome-banner h1 {
          font-size: 29px;
          margin: 14px 0;
        }

        .welcome-banner h1 span {
          color: #ffdc72;
        }

        .welcome-banner p {
          font-size: 13px;
          line-height: 1.7;
          color: #e8e5ff;
        }

        .banner-button {
          background: white;
          border: 0;
          color: #6250d2;
          border-radius: 8px;
          padding: 12px 17px;
          margin-top: 20px;
          cursor: pointer;
          font-weight: 700;
        }

        .banner-button span {
          margin-left: 10px;
        }

        .welcome-art {
          position: absolute;
          right: 10%;
          top: 0;
          width: 230px;
          height: 100%;
        }

        .art-circle {
          position: absolute;
          border: 1px solid #ffffff45;
          border-radius: 50%;
        }

        .circle-one {
          width: 200px;
          height: 200px;
          right: 0;
          top: 10px;
        }

        .circle-two {
          width: 140px;
          height: 140px;
          right: 30px;
          top: 40px;
        }

        .art-card {
          position: absolute;
          width: 125px;
          height: 145px;
          background: #ffffff;
          color: #6550d2;
          border-radius: 15px;
          right: 38px;
          top: 38px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transform: rotate(7deg);
          box-shadow: 0 15px 30px #31217c55;
        }

        .art-card span {
          font-size: 32px;
          color: #ffbd50;
        }

        .art-card strong {
          font-size: 18px;
          margin-top: 8px;
        }

        .art-card small {
          font-size: 9px;
          margin-top: 5px;
        }

        .art-star {
          position: absolute;
          color: #ffe08c;
          font-size: 25px;
        }

        .star-one {
          top: 25px;
          right: 180px;
        }

        .star-two {
          bottom: 25px;
          right: 20px;
        }

        .home-account-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          background: white;
          padding: 19px 22px;
          border: 1px solid #eeeef5;
          border-radius: 13px;
          margin-top: 20px;
          flex-wrap: wrap;
        }

        .home-account-heading strong {
          display: block;
          margin-top: 7px;
        }

        .home-account-detail span {
          display: block;
          font-size: 11px;
          color: #9999a9;
          margin-bottom: 6px;
        }

        .home-account-detail strong {
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 16px;
          margin-top: 22px;
        }

        .metric-card {
          background: white;
          border-radius: 13px;
          padding: 20px;
          border: 1px solid #eeeef5;
        }

        .metric-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .metric-icon {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          font-size: 17px;
        }

        .purple {
          background: #f0eaff;
          color: #7855e8;
        }

        .green {
          background: #e7f9ee;
          color: #2eaa69;
        }

        .blue {
          background: #e7f2ff;
          color: #4288df;
        }

        .metric-trend {
          font-size: 10px;
          color: #8d8d9f;
        }

        .metric-card > strong {
          display: block;
          font-size: 28px;
          margin-top: 18px;
        }

        .metric-card p {
          color: #9292a3;
          font-size: 12px;
          margin-top: 6px;
        }

        .result-metric-card {
          cursor: pointer;
        }

        .result-metric-card:hover {
          border-color: #8b78ed;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin: 34px 0 18px;
        }

        .section-heading h2 {
          font-size: 21px;
          margin-top: 8px;
        }

        .section-heading p {
          font-size: 12px;
          color: #9292a3;
          margin-top: 7px;
        }

        .text-link {
          border: none;
          background: transparent;
          color: #7059df;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .exam-card-grid {
          display: grid;
          grid-template-columns: repeat(4,minmax(0,1fr));
          gap: 16px;
        }

        .panel {
          background: white;
          border: 1px solid #eeeef5;
          border-radius: 13px;
          padding: 20px;
          min-width: 0;
        }

        .exam-card {
          transition: transform .2s, box-shadow .2s;
        }

        .exam-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px #0000000d;
        }

        .exam-icon {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          background: #f0edff;
          font-size: 21px;
          margin-bottom: 15px;
        }

        .exam-card h3 {
          font-size: 15px;
          margin-bottom: 9px;
        }

        .exam-card p {
          color: #9292a3;
          font-size: 11px;
          line-height: 1.6;
        }

        .exam-meta {
          display: flex;
          justify-content: space-between;
          margin: 17px 0;
          font-size: 10px;
          color: #858599;
        }

        .primary-button {
          width: 100%;
          background: #6b55dc;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .primary-button:hover {
          background: #5741c4;
        }

        .home-overview-grid,
        .home-bottom-grid {
          display: grid;
          grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 18px;
          margin-top: 24px;
        }

        .panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .panel-heading h3 {
          font-size: 16px;
          margin-top: 8px;
        }

        .home-dashboard-list {
          list-style: none;
        }

        .home-dashboard-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          border-bottom: 1px solid #f0f0f4;
          padding: 12px 0;
          font-size: 12px;
          line-height: 1.5;
        }

        .list-icon {
          width: 30px;
          height: 30px;
          flex-shrink: 0;
          background: #f0edff;
          color: #7157dc;
          border-radius: 8px;
          display: grid;
          place-items: center;
        }

        .list-text strong {
          display: block;
          font-size: 12px;
        }

        .list-text small {
          display: block;
          color: #9999a9;
          margin-top: 5px;
        }

        .home-shortcut-actions {
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
          margin-top: 17px;
        }

        .progress-ring-label {
          color: #6c55dc;
          font-size: 20px;
          font-weight: 800;
        }

        .progress-track {
          height: 9px;
          background: #eeeafa;
          border-radius: 20px;
          overflow: hidden;
          margin: 20px 0 12px;
        }

        .progress-track span {
          display: block;
          height: 100%;
          background: #725bdf;
          border-radius: 20px;
        }

        .progress-panel > p {
          color: #9999a9;
          font-size: 12px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .page-footer {
          text-align: center;
          color: #a0a0af;
          font-size: 11px;
          padding: 35px 0 10px;
        }

        .placeholder-section {
          background: white;
          border-radius: 15px;
          padding: 35px;
          min-height: 250px;
        }

        .dark .placeholder-section {
          background: #1f2937;
        }

        .placeholder-section h2 {
          margin-bottom: 12px;
        }

        .placeholder-section p {
          color: #9292a3;
          line-height: 1.7;
          font-size: 13px;
        }

        @media(max-width:1100px) {
          .stats-grid,
          .exam-card-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }

          .welcome-art {
            right: 3%;
          }
        }

        @media(max-width:750px) {
          .topbar {
            padding: 0 14px;
            gap: 10px;
          }

          .mobile-menu {
            display: block;
          }

          .top-profile-name {
            display: none;
          }

          .top-actions {
            gap: 7px;
          }

          .logout-button {
            padding: 9px;
            font-size: 11px;
          }

          .sidebar {
            position: fixed;
            top: 72px;
            bottom: 0;
            left: 0;
            width: 250px;
            z-index: 90;
            transform: translateX(-105%);
            transition: transform .25s;
            overflow-y: auto;
          }

          .sidebar.mobile-open {
            transform: translateX(0);
          }

          .main-content {
            padding: 20px 14px;
          }

          .welcome-banner {
            padding: 25px 20px;
          }

          .welcome-banner h1 {
            font-size: 22px;
          }

          .welcome-art {
            opacity: .2;
            right: -25px;
          }

          .home-overview-grid,
          .home-bottom-grid {
            grid-template-columns: 1fr;
          }

          .home-account-strip {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media(max-width:480px) {
          .stats-grid,
          .exam-card-grid {
            grid-template-columns: 1fr;
          }

          .section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .brand {
            font-size: 18px;
          }

          .brand-mark {
            width: 32px;
            height: 32px;
          }

          .icon-button {
            width: 33px;
            height: 33px;
          }
        }
      `}</style>

      <header className="topbar">
        <button
          className="mobile-menu"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Open navigation"
        >
          ☰
        </button>

        <a
          className="brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            switchSection("home");
          }}
        >
          <span className="brand-mark">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3.2L3.8 20.5H7.7L9.5 16.4H14.5L16.3 20.5H20.2L12 3.2ZM10.7 13.4L12 10.2L13.3 13.4H10.7Z"
                fill="white"
              />
              <path
                d="M8.4 14.5L15.8 11.2"
                stroke="#C7BFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>
            Achiev<span className="brand-accent">Os</span>
            <small>STUDENT PORTAL</small>
          </span>
        </a>

        <div className="top-actions">
          <button
            className="icon-button"
            onClick={() => setDarkMode(!darkMode)}
            title="Change theme"
          >
            ◐
          </button>

          <div className="notification-wrap">
            <button
              className="icon-button notification-button"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
            >
              ♧<i />
            </button>

            {showNotifications && (
              <div className="notification-popover">
                <strong>Notifications</strong>
                <p>Your practice exams are ready.</p>
                <p>Check your daily live and practice exam timings.</p>
              </div>
            )}
          </div>

          <button
            className="top-profile"
            onClick={() => switchSection("profile")}
          >
            <span className="mini-avatar">
              {student.name.charAt(0).toUpperCase()}
            </span>
            <span className="top-profile-name">{student.name}</span>
          </button>

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="app-shell">
        <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
          <div className="sidebar-label">WORKSPACE</div>

          <nav>
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => switchSection(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="sidebar-label sidebar-label-bottom">
            ACCOUNT
          </div>

          <nav>
            {accountItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${
                  activeSection === item.id ? "active" : ""
                }`}
                onClick={() => switchSection(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <strong>Need help?</strong>
            <p>Contact your exam coordinator for support.</p>
          </div>

          <button
            className="sidebar-user"
            onClick={() => switchSection("profile")}
          >
            <span className="mini-avatar">
              {student.name.charAt(0).toUpperCase()}
            </span>
            <span>
              <strong>{student.name}</strong>
              <small>Student account</small>
            </span>
          </button>
        </aside>

        <main className="main-content">
          <div className="breadcrumb">
            <span>Workspace</span>
            <b>/</b>
            <strong>{titles[activeSection]}</strong>
          </div>

          {activeSection === "home" && (
            <section>
              <div className="welcome-banner">
                <div className="welcome-copy">
                  <span className="eyebrow light-eyebrow">
                    YOUR LEARNING JOURNEY STARTS HERE
                  </span>

                  <h1>
                    Welcome back, {student.name}! <span>✦</span>
                  </h1>

                  <p>
                    Build confidence with practice tests and get ready for
                    your NSDC assessment.
                  </p>

                  <button
                    className="banner-button"
                    onClick={() => switchSection("practices")}
                  >
                    Explore Practice Exams →
                  </button>
                </div>

                <div className="welcome-art">
                  <div className="art-circle circle-one" />
                  <div className="art-circle circle-two" />
                  <div className="art-card">
                    <span>✦</span>
                    <strong>READY</strong>
                    <small>SET · ACHIEVE</small>
                  </div>
                  <div className="art-star star-one">✦</div>
                  <div className="art-star star-two">✧</div>
                </div>
              </div>

              <section className="home-account-strip">
                <div className="home-account-heading">
                  <span className="eyebrow">LOGGED-IN STUDENT</span>
                  <strong>{student.name}</strong>
                </div>

                <div className="home-account-detail">
                  <span>Email ID</span>
                  <strong>{student.email}</strong>
                </div>

                <div className="home-account-detail">
                  <span>Register ID</span>
                  <strong>{student.registerId}</strong>
                </div>
              </section>

              <div className="stats-grid">
                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon purple">▤</span>
                    <span className="metric-trend">Practice</span>
                  </div>
                  <strong>0</strong>
                  <p>Practice attempts</p>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon green">✓</span>
                    <span className="metric-trend">Completed</span>
                  </div>
                  <strong>0</strong>
                  <p>Completed exams</p>
                </article>

                <article className="metric-card">
                  <div className="metric-top">
                    <span className="metric-icon blue">⚑</span>
                    <span className="metric-trend">Keep going</span>
                  </div>
                  <strong>4</strong>
                  <p>Practice categories</p>
                </article>

                <article
                  className="metric-card result-metric-card"
                  onClick={() => switchSection("results")}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      switchSection("results");
                    }
                  }}
                >
                  <div className="metric-top">
                    <span className="metric-icon purple">▣</span>
                    <span className="metric-trend">View history →</span>
                  </div>
                  <strong>0</strong>
                  <p>Available results</p>
                </article>
              </div>

              <div className="section-heading">
                <div>
                  <span className="eyebrow">START WITHOUT TRAINING</span>
                  <h2>Choose your assessment</h2>
                  <p>
                    Go directly to a practice test. No lessons or training
                    are required.
                  </p>
                </div>

                <button
                  className="text-link"
                  onClick={() => switchSection("practices")}
                >
                  View all practice exams →
                </button>
              </div>

              <div className="exam-card-grid">
                {[
                  {
                    title: "General Aptitude",
                    icon: "🧠",
                    description: "Logical and analytical skills.",
                    questions: 30,
                    duration: "30 min",
                  },
                  {
                    title: "Technical Skills",
                    icon: "💻",
                    description: "Improve your technical knowledge.",
                    questions: 30,
                    duration: "30 min",
                  },
                  {
                    title: "Communication Skills",
                    icon: "💬",
                    description: "Evaluate communication abilities.",
                    questions: 25,
                    duration: "25 min",
                  },
                  {
                    title: "Problem Solving",
                    icon: "🎯",
                    description: "Practice problem-solving questions.",
                    questions: 20,
                    duration: "20 min",
                  },
                ].map((exam) => (
                  <article className="panel exam-card" key={exam.title}>
                    <div className="exam-icon">{exam.icon}</div>
                    <h3>{exam.title}</h3>
                    <p>{exam.description}</p>

                    <div className="exam-meta">
                      <span>{exam.questions} Questions</span>
                      <span>{exam.duration}</span>
                    </div>

                    <button
                      className="primary-button"
                      onClick={() => switchSection("practices")}
                    >
                      Start Practice
                    </button>
                  </article>
                ))}
              </div>

              <div className="home-overview-grid">
                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">WHAT'S NEXT</span>
                      <h3>Upcoming exams & classes</h3>
                    </div>
                  </div>

                  <ul className="home-dashboard-list">
                    <li>
                      <span className="list-icon">📝</span>
                      <span className="list-text">
                        <strong>Practice Exams</strong>
                        <small>Check available practice exams.</small>
                      </span>
                    </li>
                    <li>
                      <span className="list-icon">📅</span>
                      <span className="list-text">
                        <strong>Live Sessions</strong>
                        <small>Check your live exam schedule.</small>
                      </span>
                    </li>
                  </ul>

                  <div className="home-shortcut-actions">
                    <button
                      className="text-link"
                      onClick={() => switchSection("live-sessions")}
                    >
                      View Live Exams →
                    </button>
                    <button
                      className="text-link"
                      onClick={() => switchSection("training-sessions")}
                    >
                      View Classes →
                    </button>
                  </div>
                </article>

                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">RECENT ACTIVITY</span>
                      <h3>Recent results</h3>
                    </div>
                  </div>

                  <ul className="home-dashboard-list">
                    <li>
                      <span className="list-icon">🏆</span>
                      <span className="list-text">
                        <strong>No exam results yet</strong>
                        <small>Complete a practice exam to see results.</small>
                      </span>
                    </li>
                  </ul>

                  <button
                    className="text-link"
                    onClick={() => switchSection("results")}
                  >
                    View all results →
                  </button>
                </article>
              </div>

              <div className="home-bottom-grid">
                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">YOUR ACTIVITY</span>
                      <h3>Exam progress</h3>
                    </div>
                    <span className="progress-ring-label">0%</span>
                  </div>

                  <div className="progress-track">
                    <span style={{ width: "0%" }} />
                  </div>

                  <p className="muted">
                    Complete a practice exam to start tracking your progress.
                  </p>

                  <button
                    className="text-link"
                    onClick={() => switchSection("results")}
                  >
                    See results →
                  </button>
                </article>

                <article className="panel">
                  <div className="panel-heading">
                    <div>
                      <span className="eyebrow">STAY UP TO DATE</span>
                      <h3>Latest updates</h3>
                    </div>
                  </div>

                  <ul className="home-dashboard-list">
                    <li>
                      <span className="list-icon">🔔</span>
                      <span className="list-text">
                        <strong>Welcome to AchievOs</strong>
                        <small>Start your learning journey today.</small>
                      </span>
                    </li>
                  </ul>

                  <div className="home-shortcut-actions">
                    <button
                      className="text-link"
                      onClick={() => switchSection("updates")}
                    >
                      View all updates →
                    </button>
                    <button
                      className="text-link"
                      onClick={() => switchSection("spar")}
                    >
                      Open SPAR →
                    </button>
                  </div>
                </article>
              </div>
            </section>
          )}

          {activeSection !== "home" && (
            <section className="placeholder-section">
              <span className="eyebrow">ACHIEVOS STUDENT PORTAL</span>
              <h2>{titles[activeSection]}</h2>
              <p>
                This section is ready for its ReactJS implementation.
                Its original HTML content and JavaScript functionality
                were not included in the supplied code.
              </p>
              {activeSection === "profile" && (
                <p style={{ marginTop: 15 }}>
                  Student: {student.name}<br />
                  Email: {student.email}<br />
                  Register ID: {student.registerId}
                </p>
              )}
            </section>
          )}

          <footer className="page-footer">
            © 2026 AchievOs · Practice. Perform. Achieve.
          </footer>
        </main>
      </div>
    </div>
  );
}
