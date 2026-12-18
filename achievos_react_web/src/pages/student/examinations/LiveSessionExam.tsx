// export default LiveSessionExam;
import React, { useCallback, useEffect, useRef, useState } from "react";

type ExamType = "weekday-exam" | "grand-test";

const LIVE_DONE_KEY = "achievos_live_done";

const getLocalDateKey = (date: Date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const hasCompletedWeekdayExam = (dateKey: string) => {
  try {
    const completed = JSON.parse(localStorage.getItem(LIVE_DONE_KEY) || "[]");
    return Array.isArray(completed) && completed.includes(`weekday-exam:${dateKey}`);
  } catch {
    return false;
  }
};

const markWeekdayExamCompleted = (dateKey: string) => {
  try {
    const completed = JSON.parse(localStorage.getItem(LIVE_DONE_KEY) || "[]");
    const list: string[] = Array.isArray(completed) ? completed : [];
    const entry = `weekday-exam:${dateKey}`;
    if (!list.includes(entry)) list.push(entry);
    localStorage.setItem(LIVE_DONE_KEY, JSON.stringify(list));
  } catch {
    console.error("Unable to save exam completion.");
  }
};

const LiveSessionExam: React.FC = () => {
  const [today, setToday] = useState(new Date());
  const [activeExam, setActiveExam] = useState<ExamType | null>(null);
  const [examStarted, setExamStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showGuard, setShowGuard] = useState(false);
  const [violations, setViolations] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 *  60);
  const [completedToday, setCompletedToday] = useState(false);

  const violationRef = useRef(0);
  const guardRef = useRef(false);
  const submittedRef = useRef(false);
  const lastViolationRef = useRef(0);

  const isSunday = today.getDay() === 0;
  const dateKey = getLocalDateKey(today);
  // Sessions are enabled from 10:00 AM until 10:59 PM (local time).
  const isExamTime = today.getHours() >= 10 && today.getHours() < 23;

  useEffect(() => {
    const interval = window.setInterval(() => setToday(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setCompletedToday(hasCompletedWeekdayExam(dateKey));
  }, [dateKey]);

  const submitExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    if (activeExam === "weekday-exam") {
      markWeekdayExamCompleted(getLocalDateKey());
      setCompletedToday(true);
    }

    setSubmitted(true);
    setExamStarted(false);
    setShowGuard(false);
    guardRef.current = false;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    }
  }, [activeExam]);

  useEffect(() => {
    if (!examStarted || submitted) return;
    const timer = window.setInterval(() => {
      setTimeLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(timer);
          submitExam();
          return 0;
        }
        return previous - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examStarted, submitted, submitExam]);

  const handleViolation = useCallback(() => {
    if (!examStarted || submittedRef.current || guardRef.current) return;
    const now = Date.now();
    if (now - lastViolationRef.current < 1500) return;
    lastViolationRef.current = now;

    if (violationRef.current >= 1) {
      submitExam();
      return;
    }
    violationRef.current += 1;
    guardRef.current = true;
    setViolations(violationRef.current);
    setShowGuard(true);
  }, [examStarted, submitExam]);

  useEffect(() => {
    if (!examStarted || submitted) return;
    const handleFullscreen = () => {
      if (!document.fullscreenElement) handleViolation();
    };
    const handleVisibility = () => {
      if (document.hidden) handleViolation();
    };
    document.addEventListener("fullscreenchange", handleFullscreen);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [examStarted, submitted, handleViolation]);

  const canStart = isExamTime && !examStarted && !submitted;

  const startExam = async (type: ExamType) => {
    if (!canStart) return;
    if (type === "weekday-exam" && (isSunday || completedToday)) return;
    if (type === "grand-test" && !isSunday) return;

    try {
      await document.documentElement.requestFullscreen();
      violationRef.current = 0;
      guardRef.current = false;
      submittedRef.current = false;
      lastViolationRef.current = 0;
      setViolations(0);
      setShowGuard(false);
      setSubmitted(false);
      setActiveExam(type);
      setTimeLeft(60 * 60);
      setExamStarted(true);
    } catch {
      window.alert("Please allow fullscreen mode to start the exam.");
    }
  };

  const reenterExamFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      guardRef.current = false;
      setShowGuard(false);
    } catch {
      window.alert("Fullscreen permission is required to continue.");
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="live-session-page">
      <style>{`
        .live-session-page {
          --live-accent: #6650c8;
          --live-accent-dark: #503bb2;
          --live-text: #172238;
          --live-muted: #788195;
          --live-card: #ffffff;
          --live-border: #e5e7ef;
          --live-page: #f5f6fa;
          width: 100%;
          min-height: 100%;
          box-sizing: border-box;
          padding: 34px 38px;
          color: var(--live-text);
          background: var(--live-page);
          font-family: inherit;
        }
        .live-session-page * { box-sizing: border-box; }
        .live-page-heading { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 38px; }
        .live-eyebrow { display: block; color: var(--live-accent); font-size: 13px; font-weight: 800; letter-spacing: 2px; line-height: 1.5; }
        .live-page-heading h1, .live-active-exam h1 { margin: 12px 0 0; color: var(--live-text); font-size: 34px; line-height: 1.2; font-weight: 800; }
        .live-page-heading p { margin: 12px 0 0; color: var(--live-muted); font-size: 15px; }
        .live-session-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; }
        .live-info-card { min-height: 260px; padding: 32px 34px; display: flex; flex-direction: column; align-items: flex-start; background: var(--live-card); border: 1px solid var(--live-border); border-radius: 25px; box-shadow: 0 8px 24px rgba(27, 31, 55, .035); }
        .live-info-icon { width: 68px; height: 68px; display: grid; place-items: center; margin-bottom: 20px; border-radius: 22px; background: #f0ebff; font-size: 30px; }
        .live-info-card h3 { margin: 18px 0 12px; color: var(--live-text); font-size: 25px; line-height: 1.3; font-weight: 750; }
        .live-info-card p { margin: 5px 0 0; color: var(--live-muted); font-size: 14px; line-height: 1.6; }
        .live-exam-meta { display: flex; flex-wrap: wrap; gap: 10px 22px; margin: 5px 0 22px; color: var(--live-muted); font-size: 14px; }
        .live-primary-button { display: inline-flex; justify-content: center; align-items: center; min-height: 48px; padding: 12px 20px; border: 0; border-radius: 12px; background: var(--live-accent); color: #fff; font: inherit; font-size: 14px; font-weight: 750; cursor: pointer; transition: background .2s ease, transform .2s ease; }
        .live-primary-button:hover:not(:disabled) { background: var(--live-accent-dark); transform: translateY(-1px); }
        .live-primary-button:disabled { cursor: not-allowed; opacity: .48; }
        .live-card-unavailable { opacity: .72; }
        .live-submitted { margin-top: 24px; padding: 17px 20px; border: 1px solid #a7dfbd; border-radius: 14px; background: #effbf3; color: #187344; font-weight: 700; }
        .live-active-exam { max-width: 1000px; margin: 0 auto; padding: 36px; border: 1px solid var(--live-border); border-radius: 24px; background: var(--live-card); text-align: center; }
        .live-timer { display: inline-block; margin: 24px 0 8px; padding: 14px 28px; border-radius: 14px; background: #f0ebff; color: var(--live-accent); font-size: 32px; font-weight: 850; font-variant-numeric: tabular-nums; }
        .live-active-exam > p { color: var(--live-muted); }
        .live-exam-subjects { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin: 28px 0; }
        .live-exam-subjects div { padding: 20px 12px; border: 1px solid var(--live-border); border-radius: 14px; background: var(--live-page); font-weight: 700; }
        .fullscreen-guard-modal { position: fixed; z-index: 99999; inset: 0; display: grid; place-items: center; padding: 20px; background: rgba(12, 12, 25, .78); }
        .fullscreen-guard-card { width: min(100%, 520px); padding: 34px; border-radius: 22px; background: #fff; color: #172238; text-align: center; box-shadow: 0 20px 70px rgba(0,0,0,.25); }
        .fullscreen-guard-card h2 { margin: 14px 0; font-size: 25px; }
        .fullscreen-guard-card p { color: #697386; line-height: 1.6; }
        .fullscreen-guard-count { font-weight: 750; color: #bd4b54 !important; }
        @media (max-width: 900px) {
          .live-session-page { padding: 26px 22px; }
          .live-session-grid { gap: 18px; }
          .live-info-card { min-height: 235px; padding: 26px; }
          .live-info-card h3 { font-size: 21px; }
        }
        @media (max-width: 640px) {
          .live-session-page { padding: 22px 15px; }
          .live-page-heading { margin-bottom: 25px; }
          .live-page-heading h1, .live-active-exam h1 { font-size: 28px; }
          .live-session-grid { grid-template-columns: 1fr; gap: 16px; }
          .live-info-card { min-height: 0; padding: 24px; }
          .live-exam-subjects { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .live-active-exam { padding: 24px 16px; }
        }
        @media (prefers-color-scheme: dark) {
          .live-session-page { --live-text: #f0efff; --live-muted: #aaa8c0; --live-card: #19172b; --live-border: #343047; --live-page: #111020; }
          .live-session-page .live-info-icon, .live-session-page .live-timer { background: #302650; }
          .live-session-page .live-exam-subjects div { background: #211e35; }
        }
      `}</style>

      {!examStarted ? (
        <>
          <div className="live-page-heading">
            <div>
              <span className="live-eyebrow">WEEKLY ONLINE ASSESSMENT</span>
              <h1>Live Sessions</h1>
              <p>Check your exam schedule and availability.</p>
            </div>
          </div>

          <div className="live-session-grid">
            <article className="live-info-card">
              <span className="live-info-icon">📅</span>
              <span className="live-eyebrow">TODAY'S DATE</span>
              <h3>{formattedDate}</h3>
              <p>Your current examination date.</p>
            </article>

            <article className="live-info-card">
              <span className="live-info-icon">📚</span>
              <span className="live-eyebrow">EXAM SUBJECT</span>
              <h3>All Four Sections</h3>
              <p>General Aptitude · English · Reasoning · Domain Fundamentals</p>
            </article>

            <article className={`live-info-card ${isSunday || completedToday ? "live-card-unavailable" : ""}`}>
              <span className="live-info-icon">📝</span>
              <span className="live-eyebrow">MONDAY – SATURDAY</span>
              <h3>Weekday Live Exam</h3>
              <div className="live-exam-meta">
                <span>10:00 AM – 11:00 PM</span>
                <span>60 Questions · 60 Minutes</span>
              </div>
              <button
                className="live-primary-button"
                type="button"
                disabled={!canStart || isSunday || completedToday}
                onClick={() => startExam("weekday-exam")}
              >
                {isSunday
                  ? "Available Monday – Saturday"
                  : completedToday
                    ? "Completed Today · No Reattempt"
                    : !isExamTime
                      ? "Exam Currently Disabled"
                      : "Start Weekday Exam →"}
              </button>
              {completedToday && !isSunday && <p>You have already completed today's exam.</p>}
            </article>

            <article className={`live-info-card ${!isSunday ? "live-card-unavailable" : ""}`}>
              <span className="live-info-icon">🏆</span>
              <span className="live-eyebrow">SUNDAY ONLY</span>
              <h3>Sunday Grand Test</h3>
              <div className="live-exam-meta">
                <span>Sunday</span>
                <span>60 Questions · 60 Minutes</span>
              </div>
              <button
                className="live-primary-button"
                type="button"
                disabled={!canStart || !isSunday}
                onClick={() => startExam("grand-test")}
              >
                {!isSunday
                  ? "Available on Sunday"
                  : !isExamTime
                    ? "Exam Currently Disabled"
                    : "Start Grand Test →"}
              </button>
            </article>
          </div>

          {submitted && <div className="live-submitted">Exam submitted successfully!</div>}
        </>
      ) : (
        <div className="live-active-exam">
          <span className="live-eyebrow">EXAM IN PROGRESS</span>
          <h1>{activeExam === "grand-test" ? "Sunday Grand Test" : "Weekday Live Exam"}</h1>
          <div className="live-timer">⏱ {formatTime(timeLeft)}</div>
          <p>60 Questions · 60 Minutes</p>
          <div className="live-exam-subjects">
            <div>General Aptitude</div>
            <div>English</div>
            <div>Reasoning</div>
            <div>Domain Fundamentals</div>
          </div>
          <p>Your exam session has started. Connect your question bank here to display the 60 questions.</p>
          <button
            className="live-primary-button"
            type="button"
            onClick={() => {
              if (window.confirm("Are you sure you want to submit the exam?")) submitExam();
            }}
          >
            Submit Exam
          </button>
        </div>
      )}

      {showGuard && examStarted && (
        <div className="fullscreen-guard-modal">
          <div className="fullscreen-guard-card">
            <span className="live-eyebrow">EXAM SECURITY LOCK</span>
            <h2>Fullscreen Mode Required</h2>
            <p>You exited fullscreen or switched away during an active exam. Return to fullscreen to continue.</p>
            <p className="fullscreen-guard-count">
              Warning {violations} of 1 · Next violation auto-submits the exam.
            </p>
            <button className="live-primary-button" type="button" onClick={reenterExamFullscreen}>
              Re-enter Fullscreen &amp; Continue Exam
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveSessionExam;
