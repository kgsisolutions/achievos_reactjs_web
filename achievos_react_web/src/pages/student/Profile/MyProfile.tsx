import React, { useEffect, useRef, useState } from "react";

type Profile = {
  firstName: string;
  lastName: string;
  email: string;
  registerId: string;
  phone: string;
  gender: string;
  dob: string;
  district: string;
  state: string;
  zipCode: string;
  university: string;
  college: string;
  address: string;
  photo: string;
};

const emptyProfile: Profile = {
  firstName: "",
  lastName: "",
  email: "",
  registerId: "",
  phone: "",
  gender: "",
  dob: "",
  district: "",
  state: "",
  zipCode: "",
  university: "",
  college: "",
  address: "",
  photo: "",
};

const storageKeys = [
  "student",
  "studentData",
  "loggedInStudent",
  "currentStudent",
  "user",
  "studentDetails",
];

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [originalProfile, setOriginalProfile] =
    useState<Profile>(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] =
    useState<"success" | "error">("success");
  const [darkMode, setDarkMode] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeStorageKey = useRef<string>("studentProfile");

  useEffect(() => {
    loadProfile();

    const savedTheme = localStorage.getItem("achievoTheme");
    setDarkMode(savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      localStorage.setItem("achievoTheme", next ? "dark" : "light");
      return next;
    });
  };

  const loadProfile = () => {
    let savedData: any = null;

    for (const key of storageKeys) {
      const stored = localStorage.getItem(key);
      if (!stored) continue;

      try {
        savedData = JSON.parse(stored);

        if (savedData) {
          activeStorageKey.current = key;
          break;
        }
      } catch {
        console.error("Unable to read saved student information.");
      }
    }

    const savedProfile = localStorage.getItem("studentProfile");
    let additionalData: any = {};

    if (savedProfile) {
      try {
        additionalData = JSON.parse(savedProfile);
      } catch {
        additionalData = {};
      }
    }

    const data = { ...(savedData || {}), ...additionalData };

    const fullName =
      data.full_name ||
      data.fullName ||
      data.student_name ||
      data.name ||
      data.username ||
      "";

    const nameParts = fullName.split(" ");

    const loaded: Profile = {
      firstName:
        data.firstName || data.first_name || nameParts[0] || "",
      lastName:
        data.lastName ||
        data.last_name ||
        nameParts.slice(1).join(" ") ||
        "",
      email: data.email || data.email_id || data.emailId || "",
      registerId:
        data.registerId ||
        data.register_id ||
        data.registration_number ||
        data.roll_number ||
        data.rollNumber ||
        "",
      phone:
        data.phone ||
        data.mobile ||
        data.mobile_number ||
        data.phone_number ||
        "",
      gender: data.gender || "",
      dob: data.dob || data.date_of_birth || "",
      district: data.district || "",
      state: data.state || "",
      zipCode: data.zipCode || data.zip_code || data.pincode || "",
      university: data.university || data.university_name || "",
      college: data.college || data.college_name || "",
      address: data.address || data.residential_address || "",
      photo:
        data.photo || data.profilePhoto || data.profile_photo || "",
    };

    setProfile(loaded);
    setOriginalProfile(loaded);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const enableProfileEdit = () => {
    setOriginalProfile({ ...profile });
    setIsEditing(true);
    setMessage("");
  };

  const updateProfileDetails = () => {
    if (!profile.firstName.trim()) {
      setMessageType("error");
      setMessage("Please enter your first name.");
      return;
    }

    if (!profile.email.trim()) {
      setMessageType("error");
      setMessage("Please enter your email address.");
      return;
    }

    const updatedProfile = {
      ...profile,
      full_name: `${profile.firstName} ${profile.lastName}`.trim(),
      fullName: `${profile.firstName} ${profile.lastName}`.trim(),
      email: profile.email,
      register_id: profile.registerId,
      phone: profile.phone,
      gender: profile.gender,
      dob: profile.dob,
      district: profile.district,
      state: profile.state,
      zipCode: profile.zipCode,
      university: profile.university,
      college: profile.college,
      address: profile.address,
      photo: profile.photo,
    };

    try {
      localStorage.setItem(
        "studentProfile",
        JSON.stringify(updatedProfile)
      );

      const existingKey = activeStorageKey.current;
      const existingValue = localStorage.getItem(existingKey);

      if (existingValue && existingKey !== "studentProfile") {
        try {
          const existingData = JSON.parse(existingValue);

          localStorage.setItem(
            existingKey,
            JSON.stringify({
              ...existingData,
              ...updatedProfile,
            })
          );
        } catch {
          // Separately saved studentProfile remains available.
        }
      }

      setOriginalProfile({ ...profile });
      setIsEditing(false);
      setMessageType("success");
      setMessage("Profile details updated successfully!");
    } catch {
      setMessageType("error");
      setMessage("Unable to save profile. Please try again.");
    }
  };

  const cancelProfileEdit = () => {
    setProfile({ ...originalProfile });
    setIsEditing(false);
    setMessage("");
  };

  const handlePhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessageType("error");
      setMessage("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessageType("error");
      setMessage("Please select an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const photo = reader.result as string;

      setProfile((prev) => ({
        ...prev,
        photo,
      }));

      setMessage(
        "Photo selected. Click Update Details to save it."
      );
      setMessageType("success");
    };

    reader.readAsDataURL(file);
  };

  const removeProfilePic = () => {
    setProfile((prev) => ({
      ...prev,
      photo: "",
    }));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setMessage("Photo removed. Click Update Details to save changes.");
    setMessageType("success");
  };

  const displayName =
    `${profile.firstName} ${profile.lastName}`.trim() ||
    "Student Profile";

  const inputClass = "form-control";

  return (
    <div className={`profile-page ${darkMode ? "dark" : ""}`}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .profile-page {
          --page-bg: #f5f6fb;
          --surface: #ffffff;
          --surface-soft: #f8f7ff;
          --header-bg: #f0edff;
          --text-main: #20243a;
          --text-muted: #85849b;
          --border: #e9e5f5;
          --accent: #6953df;
          --accent-hover: #5740c5;
          --accent-soft: #f0edff;

          min-height: 100vh;
          padding: 30px;
          background: var(--page-bg);
          color: var(--text-main);
          font-family: Arial, sans-serif;
          transition: background .25s ease, color .25s ease;
        }

        /* DARK NEON THEME */

        .profile-page.dark {
          --page-bg: #111827;
          --surface: #1f2937;
          --surface-soft: #263449;
          --header-bg: #1b2940;
          --text-main: #f9fafb;
          --text-muted: #a5b4c8;
          --border: #374151;
          --accent: #a78bfa;
          --accent-hover: #c4b5fd;
          --accent-soft: #302b50;

          background:
            radial-gradient(
              circle at 80% 5%,
              rgba(124, 58, 237, .17),
              transparent 32%
            ),
            radial-gradient(
              circle at 10% 90%,
              rgba(34, 211, 238, .08),
              transparent 30%
            ),
            #111827;
        }

        .profile-top-actions {
          max-width: 1150px;
          margin: 0 auto 14px;
          display: flex;
          justify-content: flex-end;
        }

        .theme-toggle {
          border: 1px solid var(--border);
          background: var(--surface);
          color: var(--accent);
          border-radius: 9px;
          padding: 10px 16px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
          box-shadow: 0 4px 14px rgba(60,40,120,.07);
        }

        .theme-toggle:hover {
          border-color: var(--accent);
          transform: translateY(-1px);
        }

        .dark .theme-toggle {
          background: #263449;
          border-color: #55418a;
          color: #c4b5fd;
          box-shadow: 0 0 12px rgba(167,139,250,.12);
        }

        .profile-card {
          max-width: 1150px;
          margin: 0 auto;
          background: var(--surface);
          padding: 30px;
          border: 1px solid var(--border);
          border-radius: 16px;
          box-shadow: 0 8px 28px rgba(77,46,145,.07);
          transition: background .22s ease, border-color .22s ease;
        }

        .dark .profile-card {
          background: linear-gradient(145deg, #1f2937, #182438);
          border-color: #39445d;
          box-shadow: 0 8px 30px rgba(0,0,0,.24);
        }

        .profile-title-row {
          margin-bottom: 28px;
        }

        .eyebrow {
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .profile-title-row h1 {
          font-size: 27px;
          margin: 10px 0 7px;
        }

        .profile-title-row p {
          color: var(--text-muted);
          font-size: 13px;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 23px;
          padding: 24px;
          background: var(--surface-soft);
          border: 1px solid var(--border);
          border-radius: 13px;
          margin-bottom: 30px;
        }

        .dark .profile-header {
          background: linear-gradient(110deg, #263449, #292449);
          border-color: #51416e;
          box-shadow: inset 0 0 18px rgba(167,139,250,.04);
        }

        .avatar-upload-wrapper {
          width: 105px;
          height: 105px;
          flex-shrink: 0;
          border: 0;
          background: transparent;
          position: relative;
          cursor: pointer;
        }

        .profile-avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #e8e2ff;
          color: #6953df;
          font-size: 37px;
          font-weight: 800;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          border: 4px solid var(--surface);
          box-shadow: 0 2px 10px #00000012;
        }

        .dark .profile-avatar {
          background: #302b50;
          color: #c4b5fd;
          border-color: #55418a;
          box-shadow: 0 0 15px rgba(167,139,250,.2);
        }

        .avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .camera-badge {
          position: absolute;
          right: 0;
          bottom: 0;
          width: 33px;
          height: 33px;
          background: var(--accent);
          color: white;
          border-radius: 50%;
          border: 3px solid var(--surface);
          display: grid;
          place-items: center;
          font-size: 14px;
        }

        .profile-identity h3 {
          font-size: 19px;
          margin-bottom: 7px;
        }

        .profile-identity p {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 6px;
          overflow-wrap: anywhere;
        }

        .photo-actions {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .photo-actions small {
          font-size: 11px;
          color: var(--text-muted);
        }

        .small-button {
          border: 0;
          padding: 7px 11px;
          border-radius: 6px;
          font-size: 11px;
          cursor: pointer;
        }

        .danger-button {
          color: #d83d49;
          background: #fff0f0;
        }

        .profile-section-heading {
          font-size: 16px;
          margin-bottom: 20px;
        }

        .profile-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .form-group label {
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 9px;
          color: var(--text-muted);
        }

        .form-control {
          width: 100%;
          min-height: 43px;
          padding: 11px 13px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--surface);
          color: var(--text-main);
          font-size: 13px;
          outline: none;
          transition: border .2s, box-shadow .2s, background .2s;
        }

        .form-control:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(105,83,223,.13);
        }

        .dark .form-control:focus {
          box-shadow: 0 0 0 3px rgba(167,139,250,.17);
        }

        .form-control:disabled {
          background: var(--surface-soft);
          color: var(--text-muted);
          cursor: not-allowed;
          opacity: .9;
        }

        .form-control::placeholder {
          color: var(--text-muted);
          opacity: .75;
        }

        .form-control option {
          background: var(--surface);
          color: var(--text-main);
        }

        textarea.form-control {
          resize: vertical;
          min-height: 90px;
        }

        .full-width {
          grid-column: 1 / -1;
        }

        .profile-actions {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          margin-top: 30px;
          padding-top: 22px;
          border-top: 1px solid var(--border);
          flex-wrap: wrap;
        }

        .primary-button,
        .secondary-button {
          border: 0;
          padding: 12px 20px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .primary-button {
          background: linear-gradient(100deg, #6953df, #9279ed);
          color: white;
          box-shadow: 0 5px 12px rgba(105,83,223,.2);
        }

        .primary-button:hover {
          background: var(--accent-hover);
          transform: translateY(-1px);
        }

        .dark .primary-button {
          background: linear-gradient(100deg, #7048df, #a855f7);
          color: white;
          box-shadow: 0 0 15px rgba(168,85,247,.25);
        }

        .dark .primary-button:hover {
          box-shadow: 0 0 22px rgba(168,85,247,.4);
        }

        .secondary-button {
          background: var(--accent-soft);
          color: var(--accent);
        }

        .secondary-button:hover {
          filter: brightness(.96);
          transform: translateY(-1px);
        }

        .dark .secondary-button {
          border: 1px solid #55418a;
          background: #302b50;
          color: #c4b5fd;
        }

        .save-message {
          margin-top: 15px;
          font-size: 12px;
          text-align: right;
        }

        .success-message {
          color: #15965b;
        }

        .error-message {
          color: #dc4545;
        }

        .hidden {
          display: none !important;
        }

        .page-footer {
          text-align: center;
          padding: 25px 0 5px;
          color: var(--text-muted);
          font-size: 11px;
        }

        @media(max-width:650px) {
          .profile-page {
            padding: 15px 10px;
          }

          .profile-card {
            padding: 20px 15px;
          }

          .profile-header {
            padding: 17px;
            align-items: flex-start;
            flex-direction: column;
          }

          .profile-grid {
            grid-template-columns: 1fr;
            gap: 17px;
          }

          .full-width {
            grid-column: auto;
          }

          .profile-title-row h1 {
            font-size: 23px;
          }

          .profile-actions {
            justify-content: stretch;
          }

          .profile-actions button {
            flex: 1;
          }

          .save-message {
            text-align: left;
          }
        }
      `}</style>

      <div className="profile-top-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {darkMode ? "☀ Light Mode" : "☾ Dark Mode"}
        </button>
      </div>

      <div className="profile-card">
        <div className="profile-title-row">
          <span className="eyebrow">STUDENT ACCOUNT</span>
          <h1>My Profile</h1>
          <p>Your personal and education details.</p>
        </div>

        <div className="profile-header">
          <button
            type="button"
            className="avatar-upload-wrapper"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Change profile photo"
          >
            <div className="profile-avatar">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  className="avatar-img"
                  alt="Student profile"
                />
              ) : (
                displayName.charAt(0).toUpperCase()
              )}
            </div>

            <span className="camera-badge">📷</span>
          </button>

          <div className="profile-identity">
            <h3>{displayName}</h3>
            <p>{profile.email || "student@example.com"}</p>
            <p>
              Register ID: {profile.registerId || "Not added"}
            </p>

            <div className="photo-actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoUpload}
              />

              {profile.photo && (
                <button
                  type="button"
                  className="small-button danger-button"
                  onClick={removeProfilePic}
                >
                  Remove Photo
                </button>
              )}

              <small>Click the photo to change it</small>
            </div>
          </div>
        </div>

        <h3 className="profile-section-heading">
          Personal Information
        </h3>

        <div className="profile-grid">
          <div className="form-group">
            <label htmlFor="input-first-name">First Name</label>
            <input
              id="input-first-name"
              className={inputClass}
              name="firstName"
              type="text"
              placeholder="Enter first name"
              value={profile.firstName}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-last-name">Last Name</label>
            <input
              id="input-last-name"
              className={inputClass}
              name="lastName"
              type="text"
              placeholder="Enter last name"
              value={profile.lastName}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-email">Email Address</label>
            <input
              id="input-email"
              className={inputClass}
              name="email"
              type="email"
              placeholder="Enter email"
              value={profile.email}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-register-id">Register ID</label>
            <input
              id="input-register-id"
              className={inputClass}
              name="registerId"
              value={profile.registerId}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-phone">Mobile Number</label>
            <input
              id="input-phone"
              className={inputClass}
              name="phone"
              type="tel"
              placeholder="Enter mobile number"
              value={profile.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-gender">Gender</label>
            <select
              id="input-gender"
              className={inputClass}
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="input-dob">Date of Birth</label>
            <input
              id="input-dob"
              className={inputClass}
              name="dob"
              type="date"
              value={profile.dob}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-district">District</label>
            <input
              id="input-district"
              className={inputClass}
              name="district"
              placeholder="Enter district"
              value={profile.district}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-state">State</label>
            <select
              id="input-state"
              className={inputClass}
              name="state"
              value={profile.state}
              onChange={handleChange}
              disabled={!isEditing}
            >
              <option value="">Select State</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Telangana">Telangana</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="input-zip-code">ZIP / PIN Code</label>
            <input
              id="input-zip-code"
              className={inputClass}
              name="zipCode"
              type="text"
              inputMode="numeric"
              maxLength={10}
              placeholder="Enter ZIP / PIN code"
              value={profile.zipCode}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-university">University Name</label>
            <input
              id="input-university"
              className={inputClass}
              name="university"
              placeholder="Enter university name"
              value={profile.university}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group">
            <label htmlFor="input-college">College Name</label>
            <input
              id="input-college"
              className={inputClass}
              name="college"
              placeholder="Enter college name"
              value={profile.college}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="input-address">Residential Address</label>
            <textarea
              id="input-address"
              className="form-control"
              name="address"
              rows={3}
              placeholder="Enter address"
              value={profile.address}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>

        <div className="profile-actions">
          {!isEditing ? (
            <button
              type="button"
              className="secondary-button"
              onClick={enableProfileEdit}
            >
              Edit Profile
            </button>
          ) : (
            <>
              <button
                type="button"
                className="primary-button"
                onClick={updateProfileDetails}
              >
                Update Details
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={cancelProfileEdit}
              >
                Cancel
              </button>
            </>
          )}
        </div>

        {message && (
          <p
            className={`save-message ${
              messageType === "success"
                ? "success-message"
                : "error-message"
            }`}
            role="status"
          >
            {message}
          </p>
        )}
      </div>

      <footer className="page-footer">
        © 2026 AchievOs · Practice. Perform. Achieve.
      </footer>
    </div>
  );
}
