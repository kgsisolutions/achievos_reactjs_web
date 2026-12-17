import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Student = {
  name: string;
  email: string;
  registerId: string;
};

type Section =
  | "Dashboard"
  | "live-sessions"
  | "practices"
  | "spar"
  | "updates"
  | "training-sessions"
  | "results"
  | "profile"
  | "settings";

const studentKeys = [
  "student",
  "studentData",
  "loggedInStudent",
  "currentStudent",
  "user",
  "studentDetails",
];

export default function Dashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student>({
    name: "Student",
    email: "Not added",
    registerId: "Not added",
  });
  const [activeSection, setActiveSection] = useState<Section>("Dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    for (const key of studentKeys) {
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
          email: data.email || data.email_id || data.emailId || "Not added",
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
        console.error(`Unable to read student details from "${key}".`);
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
    if (!window.confirm("Are you sure you want to logout?")) return;
    studentKeys.forEach((key) => localStorage.removeItem(key));
    window.location.href = "/login";
  };

  const menuItems: { id: Section; icon: string; label: string }[] = [
    { id: "Dashboard", icon: "⌂", label: "Dashboard" },
    { id: "live-sessions", icon: "◉", label: "Live Sessions" },
    { id: "practices", icon: "▤", label: "Practice Exams" },
    { id: "spar", icon: "▥", label: "SPAR" },
    { id: "updates", icon: "✧", label: "Updates" },
    { id: "training-sessions", icon: "▣", label: "Training Sessions" },
    { id: "results", icon: "◷", label: "My Results" },
  ];

  const accountItems: { id: Section; icon: string; label: string }[] = [
    { id: "profile", icon: "◎", label: "My Profile" },
    { id: "settings", icon: "⚙", label: "Settings" },
  ];

  const titles: Record<Section, string> = {
    Dashboard: "Dashboard",
    "live-sessions": "Live Sessions",
    practices: "Practice Exams",
    spar: "SPAR",
    updates: "Updates",
    "training-sessions": "Training Sessions",
    results: "My Results",
    profile: "My Profile",
    settings: "Settings",
  };

  const exams = [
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
  ];

  return (
    <div className={darkMode ? "achievo dark" : "achievo"}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .achievo, .achievo button {
          font-family: Inter, "Segoe UI", Arial, sans-serif;
        }
        .achievo {
          --page: #f7f4ff;
          --surface: #ffffff;
          --sidebar: #eee5ff;
          --topbar: #fcfaff;
          --text: #241443;
          --muted: #817795;
          --border: #e6dcf7;
          --primary: #7540d9;
          --primary-hover: #5f2fbd;
          --soft: #f0e7ff;
          min-height: 100vh;
          background: var(--page);
          color: var(--text);
          transition: background .25s, color .25s;
        }
        .achievo.dark {
          --page: #07152f;
          --surface: #102247;
          --sidebar: #0d1b37;
          --topbar: #0b1935;
          --text: #f2f7ff;
          --muted: #9bb3d5;
          --border: #204879;
          --primary: #087dff;
          --primary-hover: #00aaff;
          --soft: #163966;
          background: var(--page);
          color: var(--text);
        }
        .topbar {
          height: 72px; position: sticky; top: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          gap: 14px; padding: 0 25px; background: var(--topbar);
          border-bottom: 1px solid var(--border);
          box-shadow: 0 2px 12px rgba(50,35,100,.06);
        }
        .brand {
          display: flex; align-items: center; gap: 10px;
          color: var(--text); text-decoration: none;
          font-size: 22px; font-weight: 800;
        }
        .brand-mark {
          width: 38px; height: 38px; border-radius: 11px;
          display: grid; place-items: center;
          background: linear-gradient(135deg,#5c2db0,#a06af0);
          box-shadow: 0 4px 13px #8050d633;
        }
        .brand-mark svg { width: 23px; height: 23px; }
        .brand-accent { color: var(--primary); }
        .brand small {
          display: block; margin-top: 3px; color: var(--muted);
          font-size: 9px; letter-spacing: 2px;
        }
        .dark .brand-mark {
          background: linear-gradient(135deg,#f4bb36,#ffdf70);
          box-shadow: 0 0 16px #ffce4755;
        }
        .dark .brand-mark svg path { fill: #10264a; }
        .top-actions { display: flex; align-items: center; gap: 12px; }
        button { font-family: inherit; }
        .icon-button {
          width: 38px; height: 38px; border: 1px solid var(--border);
          border-radius: 10px; background: var(--soft);
          color: var(--primary); font-size: 19px; cursor: pointer;
          transition: .2s;
        }
        .icon-button:hover { transform: translateY(-2px); }
        .notification-wrap { position: relative; }
        .notification-button { position: relative; }
        .notification-button i {
          position: absolute; top: 6px; right: 6px; width: 8px; height: 8px;
          border-radius: 50%; background: #ef4444; border: 1px solid white;
        }
        .notification-popover {
          position: absolute; right: 0; top: 48px; z-index: 200;
          width: 280px; padding: 17px; border-radius: 13px;
          background: var(--surface); color: var(--text);
          border: 1px solid var(--border); box-shadow: 0 8px 30px #0002;
        }
        .notification-popover strong { display: block; margin-bottom: 12px; }
        .notification-popover p {
          margin-top: 10px; color: var(--muted); font-size: 13px; line-height: 1.5;
        }
        .top-profile {
          display: flex; align-items: center; gap: 9px; border: 0;
          background: transparent; color: var(--text); cursor: pointer;
          font-weight: 650;
        }
        .mini-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          display: grid; place-items: center; flex-shrink: 0;
          background: #eadfff; color: #6332b8; font-weight: 800;
        }
        .dark .mini-avatar {
          background: linear-gradient(135deg,#ed45a6,#9847e9); color: white;
        }
        .logout-button {
          border: 0; padding: 10px 15px; border-radius: 8px;
          background: #fff0f2; color: #d83d62; cursor: pointer; font-weight: 700;
        }
        .dark .logout-button {
          background: #381d38; color: #ff9ab5; border: 1px solid #793b64;
        }
        .mobile-menu {
          display: none; border: 0; background: transparent;
          color: var(--primary); font-size: 25px; cursor: pointer;
        }
        .app-shell { display: flex; min-height: calc(100vh - 72px); align-items: flex-start; }
        .sidebar {
          width: 220px; min-width: 220px; height: calc(100vh - 72px);
          position: sticky; top: 72px; overflow-y: auto; flex-shrink: 0;
          display: flex; flex-direction: column; padding: 20px 12px;
          background: var(--sidebar); border-right: 1px solid var(--border);
        }
        .sidebar::-webkit-scrollbar { width: 5px; }
        .sidebar::-webkit-scrollbar-thumb { background: #c9b9ed; border-radius: 10px; }
        .dark .sidebar::-webkit-scrollbar-thumb { background: #31517e; }
        .sidebar-label {
          margin: 8px 10px 12px; color: var(--muted);
          font-size: 10px; font-weight: 800; letter-spacing: 1.4px;
        }
        .sidebar-label-bottom { margin-top: 28px; }
        .nav-item {
          width: 100%; display: flex; align-items: center; gap: 10px;
          padding: 11px; margin-bottom: 4px; border: 0; border-radius: 9px;
          background: transparent; color: var(--text); text-align: left;
          cursor: pointer; font-size: 13px; transition: .2s;
        }
        .nav-item:hover, .nav-item.active {
          background: linear-gradient(100deg,#ddc9ff,#eee4ff);
          color: #54259f; font-weight: 700;
        }
        .dark .nav-item { color: #b5ccef; }
        .dark .nav-item:hover, .dark .nav-item.active {
          background: linear-gradient(100deg,#087dff,#1263d8);
          color: white; box-shadow: 0 0 17px #078aff66;
        }
        .nav-icon { width: 20px; text-align: center; font-size: 18px; }
        .sidebar-help {
          margin-top: auto; padding: 14px; border-radius: 11px;
          background: #dfceff; color: #54299b;
        }
        .dark .sidebar-help { background: #122b52; color: #70cfff; border: 1px solid #20538c; }
        .help-icon {
          width: 27px; height: 27px; display: grid; place-items: center;
          margin-bottom: 10px; border-radius: 50%; background: #cbb5fa; font-weight: bold;
        }
        .sidebar-help strong { font-size: 12px; }
        .sidebar-help p { margin-top: 7px; color: #745a9e; font-size: 11px; line-height: 1.5; }
        .dark .sidebar-help p { color: #a4c5eb; }
        .sidebar-user {
          display: flex; align-items: center; gap: 10px; margin-top: 14px;
          padding: 13px 5px 0; border: 0; border-top: 1px solid var(--border);
          background: transparent; color: var(--text); text-align: left; cursor: pointer;
        }
        .sidebar-user strong, .sidebar-user small { display: block; }
        .sidebar-user strong { font-size: 12px; }
        .sidebar-user small { margin-top: 4px; color: var(--muted); font-size: 10px; }
        .main-content { flex: 1; min-width: 0; padding: 25px 30px; }
        .breadcrumb {
          display: flex; align-items: center; gap: 10px; margin-bottom: 22px;
          color: var(--muted); font-size: 12px;
        }
        .breadcrumb strong { color: var(--primary); }
        .welcome-banner {
          min-height: 190px; position: relative; overflow: hidden;
          display: flex; align-items: center; padding: 30px;
          border-radius: 17px; color: white;
          background: linear-gradient(110deg,#e8c6ff,#d9b4f5 48%,#c6b4ff);
          box-shadow: 0 5px 17px #9c75d52b;
        }
        .dark .welcome-banner {
          background: radial-gradient(ellipse at 85% 50%,#075fc9 0%,transparent 42%),
            linear-gradient(110deg,#102a68,#092254 65%,#063c91);
          border: 1px solid #1554a0; box-shadow: 0 0 22px #087cff2a;
        }
        .welcome-copy { position: relative; z-index: 2; max-width: 600px; }
        .eyebrow { color: #704d9e; font-size: 10px; font-weight: 800; letter-spacing: 1.4px; }
        .dark .eyebrow { color: #53c8ff; }
        .light-eyebrow { color: #61408b; }
        .dark .light-eyebrow { color: #8acbff; }
        .welcome-banner h1 { margin: 13px 0; color: #28134e; font-size: 28px; }
        .dark .welcome-banner h1 { color: white; }
        .welcome-banner h1 span { color: #7435cb; }
        .dark .welcome-banner h1 span { color: #38c5ff; }
        .welcome-banner p { color: #49326b; font-size: 13px; line-height: 1.7; }
        .dark .welcome-banner p { color: #c2dfff; }
        .banner-button {
          margin-top: 18px; padding: 11px 16px; border: 0; border-radius: 8px;
          background: white; color: #642cb6; cursor: pointer; font-weight: 700;
        }
        .dark .banner-button { background: #087dff; color: white; box-shadow: 0 0 14px #087dff66; }
        .welcome-art { position: absolute; top: 0; right: 8%; width: 230px; height: 100%; }
        .art-circle { position: absolute; border: 1px solid #ffffff65; border-radius: 50%; }
        .circle-one { width: 190px; height: 190px; top: 0; right: 0; }
        .circle-two { width: 135px; height: 135px; top: 28px; right: 28px; }
        .dark .art-circle { border-color: #39c4ff66; }
        .art-card {
          position: absolute; top: 28px; right: 35px; width: 120px; height: 140px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          border-radius: 15px; background: linear-gradient(145deg,#fff,#eadbff);
          color: #51249a; transform: rotate(7deg); box-shadow: 0 15px 30px #31217c55;
        }
        .dark .art-card { background: linear-gradient(145deg,#e9f5ff,#a8d7ff); color: #09265c; box-shadow: 0 0 30px #009dff88; }
        .art-card span { color: #ffbd50; font-size: 32px; }
        .art-card strong { margin-top: 8px; font-size: 18px; }
        .art-card small { margin-top: 5px; font-size: 9px; }
        .art-star { position: absolute; color: #ffe08c; font-size: 24px; }
        .star-one { top: 20px; right: 175px; }
        .star-two { bottom: 20px; right: 15px; }
        .dark .art-star { color: #50d8ff; text-shadow: 0 0 12px #00aaff; }
        .home-account-strip {
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 15px; margin-top: 18px; padding: 17px 20px;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 12px; box-shadow: 0 3px 12px #4632780e;
        }
        .home-account-heading strong { display: block; margin-top: 7px; }
        .home-account-detail span { display: block; margin-bottom: 6px; color: var(--muted); font-size: 11px; }
        .home-account-detail strong { font-size: 12px; overflow-wrap: anywhere; }
        .stats-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 15px; margin-top: 20px; }
        .metric-card, .panel {
          min-width: 0; padding: 18px; border: 1px solid var(--border);
          border-radius: 12px; background: var(--surface);
          box-shadow: 0 3px 12px rgba(70,50,120,.055);
        }
        .dark .metric-card, .dark .panel, .dark .home-account-strip {
          background: linear-gradient(145deg,#11254a,#0b1b39);
          border-color: #204b82; box-shadow: 0 4px 18px #00000030;
        }
        .metric-top { display: flex; justify-content: space-between; align-items: center; }
        .metric-icon {
          width: 35px; height: 35px; display: grid; place-items: center;
          border-radius: 10px; font-size: 17px;
        }
        .purple { background: #eee3ff; color: #6530c1; }
        .green { background: #e1f8e9; color: #169b57; }
        .blue { background: #e7f2ff; color: #4288df; }
        .metric-trend { color: var(--muted); font-size: 10px; }
        .metric-card > strong { display: block; margin-top: 16px; color: var(--text); font-size: 26px; font-weight: 700; }
        .metric-card p { margin-top: 6px; color: var(--muted); font-size: 12px; line-height: 1.5; }
        .dark .metric-card:nth-child(1) { border-color: #1677e8; }
        .dark .metric-card:nth-child(2) { border-color: #0eaa99; }
        .dark .metric-card:nth-child(3) { border-color: #8749c9; }
        .dark .metric-card:nth-child(4) { border-color: #187ddf; }
        .dark .metric-card:nth-child(1) .metric-icon { background: #0d4d9d; color: #55caff; }
        .dark .metric-card:nth-child(2) .metric-icon { background: #07594e; color: #48e5ad; }
        .dark .metric-card:nth-child(3) .metric-icon { background: #633b19; color: #ffb95b; }
        .dark .metric-card:nth-child(4) .metric-icon { background: #4d237d; color: #d39aff; }
        .result-metric-card { cursor: pointer; }
        .result-metric-card:hover { border-color: var(--primary); }
        .section-heading {
          display: flex; justify-content: space-between; align-items: center;
          gap: 15px; margin: 30px 0 17px;
        }
        .section-heading h2 { margin-top: 7px; color: var(--text); font-size: 20px; }
        .section-heading p { margin-top: 7px; color: var(--muted); font-size: 12px; }
        .text-link { border: 0; background: transparent; color: var(--primary); font-size: 12px; font-weight: 700; cursor: pointer; }
        .exam-card-grid { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 15px; }
        .exam-card { transition: transform .2s, box-shadow .2s; }
        .exam-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px #00000012; }
        .dark .exam-card:hover, .dark .metric-card:hover { border-color: #19a9ff; box-shadow: 0 0 18px #078aff35; }
        .exam-icon { width: 42px; height: 42px; display: grid; place-items: center; margin-bottom: 14px; border-radius: 11px; background: var(--soft); font-size: 21px; }
        .exam-card h3 { margin-bottom: 8px; color: var(--text); font-size: 14px; }
        .exam-card p { color: var(--muted); font-size: 11px; line-height: 1.6; }
        .exam-meta { display: flex; justify-content: space-between; gap: 8px; margin: 16px 0; color: var(--muted); font-size: 10px; }
        .primary-button {
          width: 100%; padding: 11px 13px; border: 0; border-radius: 8px;
          background: linear-gradient(100deg,#7040ce,#9660e8);
          color: white; font-size: 12px; font-weight: 700; cursor: pointer;
        }
        .primary-button:hover { background: var(--primary-hover); }
        .dark .primary-button { background: linear-gradient(100deg,#087dff,#00a9ed); box-shadow: 0 0 12px #008cff35; }
        .home-overview-grid, .home-bottom-grid {
          display: grid; grid-template-columns: repeat(2,minmax(0,1fr));
          gap: 18px; margin-top: 22px;
        }
        .panel-heading { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .panel-heading h3 { margin-top: 7px; color: var(--text); font-size: 15px; }
        .home-dashboard-list { list-style: none; }
        .home-dashboard-list li {
          display: flex; align-items: flex-start; gap: 12px; padding: 12px 0;
          border-bottom: 1px solid var(--border); font-size: 12px; line-height: 1.5;
        }
        .list-icon { width: 30px; height: 30px; flex-shrink: 0; display: grid; place-items: center; border-radius: 8px; background: var(--soft); }
        .list-text strong { display: block; color: var(--text); font-size: 12px; }
        .list-text small { display: block; margin-top: 5px; color: var(--muted); }
        .home-shortcut-actions { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 16px; }
        .progress-ring-label { color: var(--primary); font-size: 20px; font-weight: 800; }
        .progress-track { height: 9px; overflow: hidden; margin: 20px 0 12px; border-radius: 20px; background: var(--soft); }
        .progress-track span { display: block; height: 100%; border-radius: 20px; background: linear-gradient(90deg,#7843d4,#bb87ff); }
        .dark .progress-track span { background: linear-gradient(90deg,#087dff,#29d4ff); box-shadow: 0 0 12px #00aaff; }
        .progress-panel > p { margin-bottom: 16px; color: var(--muted); font-size: 12px; line-height: 1.6; }
        .placeholder-section { min-height: 250px; padding: 35px; border: 1px solid var(--border); border-radius: 15px; background: var(--surface); }
        .placeholder-section h2 { margin: 12px 0; color: var(--text); }
        .placeholder-section p { color: var(--muted); font-size: 13px; line-height: 1.7; }
        .page-footer { padding: 28px 0 10px; color: var(--muted); text-align: center; font-size: 11px; }

        @media(max-width:1100px) {
          .stats-grid, .exam-card-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .welcome-art { right: 2%; }
        }
        @media(max-width:750px) {
          .topbar { padding: 0 14px; gap: 9px; }
          .mobile-menu { display: block; }
          .top-profile-name { display: none; }
          .top-actions { gap: 7px; }
          .logout-button { padding: 9px; font-size: 11px; }
          .sidebar {
            position: fixed; top: 72px; bottom: 0; left: 0; z-index: 90;
            width: 240px; min-width: 240px; height: auto;
            transform: translateX(-105%); transition: transform .25s ease;
          }
          .sidebar.mobile-open { transform: translateX(0); }
          .dark .sidebar.mobile-open { box-shadow: 10px 0 30px #0008; }
          .main-content { padding: 20px 14px; }
          .welcome-banner { min-height: 180px; padding: 23px 19px; }
          .welcome-banner h1 { font-size: 22px; }
          .welcome-art { opacity: .25; right: -30px; }
          .home-overview-grid, .home-bottom-grid { grid-template-columns: 1fr; }
          .home-account-strip { align-items: flex-start; flex-direction: column; }
        }
        @media(max-width:480px) {
          .stats-grid, .exam-card-grid { grid-template-columns: 1fr; }
          .section-heading { align-items: flex-start; flex-direction: column; }
          .brand { font-size: 18px; }
          .brand-mark { width: 32px; height: 32px; }
          .icon-button { width: 33px; height: 33px; }
          .welcome-banner { min-height: 170px; }
          .welcome-art { opacity: .13; }
          .main-content { padding: 18px 12px; }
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
          onClick={(event) => {
            event.preventDefault();
            switchSection("Dashboard");
          }}
        >
          <span className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3.2L3.8 20.5H7.7L9.5 16.4H14.5L16.3 20.5H20.2L12 3.2ZM10.7 13.4L12 10.2L13.3 13.4H10.7Z" fill="white" />
              <path d="M8.4 14.5L15.8 11.2" stroke="#C7BFFF" strokeWidth="1.6" strokeLinecap="round" />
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
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Change theme"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <div className="notification-wrap">
            <button
              className="icon-button notification-button"
              onClick={() => setShowNotifications(!showNotifications)}
              title="Notifications"
              aria-label="Notifications"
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

          <button className="top-profile" onClick={() => switchSection("profile")}>
            <span className="mini-avatar">{student.name.charAt(0).toUpperCase()}</span>
            <span className="top-profile-name">{student.name}</span>
            <span>⌄</span>
          </button>

          <button className="logout-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <div className="app-shell">
        <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>
          <div className="sidebar-label">WORKSPACE</div>
          <nav>
            {menuItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeSection === item.id ? "active" : ""}`}
                onClick={() => switchSection(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="sidebar-label sidebar-label-bottom">ACCOUNT</div>
          <nav>
            {accountItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeSection === item.id ? "active" : ""}`}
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

          <button className="sidebar-user" onClick={() => switchSection("profile")}>
            <span className="mini-avatar">{student.name.charAt(0).toUpperCase()}</span>
            <span>
              <strong>{student.name}</strong>
              <small>Student account</small>
            </span>
          </button>
        </aside>

        <main className="main-content">
          <div className="breadcrumb">
            <span>Workspace</span><b>/</b><strong>{titles[activeSection]}</strong>
          </div>

          {activeSection === "Dashboard" ? (
            <section>
              <div className="welcome-banner">
                <div className="welcome-copy">
                  <span className="eyebrow light-eyebrow">YOUR LEARNING JOURNEY STARTS HERE</span>
                  <h1>Welcome back, {student.name}! <span>✦</span></h1>
                  <p>Build confidence with practice tests and get ready for your NSDC assessment.</p>
                  <button className="banner-button" onClick={() => switchSection("practices")}>
                    Explore Practice Exams →
                  </button>
                </div>
                <div className="welcome-art" aria-hidden="true">
                  <div className="art-circle circle-one" />
                  <div className="art-circle circle-two" />
                  <div className="art-card">
                    <span>🎓</span><strong>READY</strong><small>SET · ACHIEVE</small>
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
                  <span>Email ID</span><strong>{student.email}</strong>
                </div>
                <div className="home-account-detail">
                  <span>Register ID</span><strong>{student.registerId}</strong>
                </div>
              </section>

              <div className="stats-grid">
                <article className="metric-card">
                  <div className="metric-top"><span className="metric-icon purple">▤</span><span className="metric-trend">Practice</span></div>
                  <strong>0</strong><p>Practice attempts</p>
                </article>
                <article className="metric-card">
                  <div className="metric-top"><span className="metric-icon green">✓</span><span className="metric-trend">Completed</span></div>
                  <strong>0</strong><p>Completed exams</p>
                </article>
                <article className="metric-card">
                  <div className="metric-top"><span className="metric-icon blue">⚑</span><span className="metric-trend">Keep going</span></div>
                  <strong>4</strong><p>Practice categories</p>
                </article>
                <article
                  className="metric-card result-metric-card"
                  onClick={() => switchSection("results")}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") switchSection("results");
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div className="metric-top"><span className="metric-icon purple">▣</span><span className="metric-trend">View history →</span></div>
                  <strong>0</strong><p>Available results</p>
                </article>
              </div>

              <div className="section-heading">
                <div>
                  <span className="eyebrow">START WITHOUT TRAINING</span>
                  <h2>Choose your assessment</h2>
                  <p>Go directly to a practice test. No lessons or training are required.</p>
                </div>
                <button className="text-link" onClick={() => switchSection("practices")}>View all practice exams →</button>
              </div>

              <div className="exam-card-grid">
                {exams.map((exam) => (
                  <article className="panel exam-card" key={exam.title}>
                    <div className="exam-icon">{exam.icon}</div>
                    <h3>{exam.title}</h3>
                    <p>{exam.description}</p>
                    <div className="exam-meta">
                      <span>{exam.questions} Questions</span><span>{exam.duration}</span>
                    </div>
                    <button className="primary-button" onClick={() => switchSection("practices")}>Start Practice</button>
                  </article>
                ))}
              </div>

              <div className="home-overview-grid">
                <article className="panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">WHAT'S NEXT</span><h3>Upcoming exams & classes</h3></div>
                  </div>
                  <ul className="home-dashboard-list">
                    <li><span className="list-icon">📝</span><span className="list-text"><strong>Practice Exams</strong><small>Check available practice exams.</small></span></li>
                    <li><span className="list-icon">📅</span><span className="list-text"><strong>Live Sessions</strong><small>Check your live exam schedule.</small></span></li>
                  </ul>
                  <div className="home-shortcut-actions">
                    <button className="text-link" onClick={() => switchSection("live-sessions")}>View Live Exams →</button>
                    <button className="text-link" onClick={() => switchSection("training-sessions")}>View Classes →</button>
                  </div>
                </article>

                <article className="panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">RECENT ACTIVITY</span><h3>Recent results</h3></div>
                  </div>
                  <ul className="home-dashboard-list">
                    <li><span className="list-icon">🏆</span><span className="list-text"><strong>No exam results yet</strong><small>Complete a practice exam to see results.</small></span></li>
                  </ul>
                  <button className="text-link" onClick={() => switchSection("results")}>View all results →</button>
                </article>
              </div>

              <div className="home-bottom-grid">
                <article className="panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">YOUR ACTIVITY</span><h3>Exam progress</h3></div>
                    <span className="progress-ring-label">0%</span>
                  </div>
                  <div className="progress-track"><span style={{ width: "0%" }} /></div>
                  <p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.6, marginBottom: 15 }}>
                    Complete a practice exam to start tracking your progress.
                  </p>
                  <button className="text-link" onClick={() => switchSection("results")}>See results →</button>
                </article>

                <article className="panel">
                  <div className="panel-heading">
                    <div><span className="eyebrow">STAY UP TO DATE</span><h3>Latest updates</h3></div>
                  </div>
                  <ul className="home-dashboard-list">
                    <li><span className="list-icon">🔔</span><span className="list-text"><strong>Welcome to AchievOs</strong><small>Start your learning journey today.</small></span></li>
                  </ul>
                  <div className="home-shortcut-actions">
                    <button className="text-link" onClick={() => switchSection("updates")}>View all updates →</button>
                    <button className="text-link" onClick={() => switchSection("spar")}>Open SPAR →</button>
                  </div>
                </article>
              </div>
            </section>
          ) : (
            <section className="placeholder-section">
              <span className="eyebrow">ACHIEVOS STUDENT PORTAL</span>
              <h2>{titles[activeSection]}</h2>
              <p>This section is ready for its ReactJS implementation. Its original HTML content and JavaScript functionality were not included in the supplied code.</p>
              {activeSection === "profile" && (
                <p style={{ marginTop: 15 }}>
                  Student: {student.name}<br />
                  Email: {student.email}<br />
                  Register ID: {student.registerId}
                </p>
              )}
            </section>
          )}

          <footer className="page-footer">© 2026 AchievOs · Practice. Perform. Achieve.</footer>
        </main>
      </div>
    </div>
  );
}
