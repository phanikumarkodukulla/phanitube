import React, { useState, useEffect } from "react";
import "../css/profile.css";

function Profile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    bio: "",
    joinDate: new Date().toLocaleDateString(),
    subscriptions: 0,
    subscribers: 0,
    likes: 0,
  });

  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState(user);

  // Load user data from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("phanitubeUser");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setFormData(parsedUser);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSaveProfile = () => {
    setUser(formData);
    localStorage.setItem("phanitubeUser", JSON.stringify(formData));
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const updateStats = (statName, value) => {
    const updated = { ...user, [statName]: value };
    setUser(updated);
    localStorage.setItem("phanitubeUser", JSON.stringify(updated));
  };

  return (
    <div className="profile-container">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          <i className="fas fa-user"></i>
        </div>
        <div className="profile-info">
          <h1 className="profile-name">{user.name || "User"}</h1>
          <p className="profile-email">
            <i className="fas fa-envelope"></i>{" "}
            {user.email || "user@phanItube.com"}
          </p>
          <p className="profile-bio">
            {user.bio || "Welcome to PhaniTube - Your favorite video platform"}
          </p>
          <p style={{ fontSize: "12px", color: "#606060", marginTop: "10px" }}>
            <i className="fas fa-calendar"></i> Member since: {user.joinDate}
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="profile-stats">
        <div className="stat-card">
          <i
            className="fas fa-heart"
            style={{ fontSize: "24px", color: "#1f7adb", marginBottom: "10px" }}
          ></i>
          <div className="stat-number">{user.subscriptions}</div>
          <div className="stat-label">Subscriptions</div>
        </div>
        <div className="stat-card">
          <i
            className="fas fa-users"
            style={{ fontSize: "24px", color: "#1f7adb", marginBottom: "10px" }}
          ></i>
          <div className="stat-number">{user.subscribers}</div>
          <div className="stat-label">Subscribers</div>
        </div>
        <div className="stat-card">
          <i
            className="fas fa-thumbs-up"
            style={{ fontSize: "24px", color: "#1f7adb", marginBottom: "10px" }}
          ></i>
          <div className="stat-number">{user.likes}</div>
          <div className="stat-label">Liked Videos</div>
        </div>
        <div className="stat-card">
          <i
            className="fas fa-eye"
            style={{ fontSize: "24px", color: "#1f7adb", marginBottom: "10px" }}
          ></i>
          <div className="stat-number">0</div>
          <div className="stat-label">Total Views</div>
        </div>
      </div>

      {/* Edit Profile Section */}
      <div className="profile-section">
        <div className="section-title">
          <i className="fas fa-edit"></i> Edit Profile
        </div>

        {showSuccess && (
          <div className="success-message">✓ Profile updated successfully!</div>
        )}

        {!isEditing ? (
          <button
            className="btn btn-primary"
            onClick={() => setIsEditing(true)}
          >
            <i className="fas fa-edit"></i> Edit Profile
          </button>
        ) : (
          <>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-user"></i> Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-envelope"></i> Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <i className="fas fa-pen"></i> Bio
              </label>
              <textarea
                className="form-control"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                placeholder="Tell us about yourself"
                rows="4"
                style={{ resize: "none" }}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Subscriptions</label>
                <input
                  type="number"
                  className="form-control"
                  name="subscriptions"
                  value={formData.subscriptions}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Subscribers</label>
                <input
                  type="number"
                  className="form-control"
                  name="subscribers"
                  value={formData.subscribers}
                  onChange={handleInputChange}
                  min="0"
                />
              </div>
            </div>

            <div className="button-group">
              <button className="btn btn-primary" onClick={handleSaveProfile}>
                <i className="fas fa-save"></i> Save Changes
              </button>
              <button className="btn btn-secondary" onClick={handleCancel}>
                <i className="fas fa-times"></i> Cancel
              </button>
            </div>
          </>
        )}
      </div>

      {/* Quick Stats Update Section */}
      <div className="profile-section">
        <div className="section-title">
          <i className="fas fa-bolt"></i> Quick Actions
        </div>
        <div className="preferences-grid">
          <button
            className="btn btn-small btn-primary"
            onClick={() => updateStats("subscriptions", user.subscriptions + 1)}
          >
            <i className="fas fa-plus"></i> Add Subscription
          </button>
          <button
            className="btn btn-small btn-primary"
            onClick={() => updateStats("subscribers", user.subscribers + 1)}
          >
            <i className="fas fa-user-plus"></i> Add Subscriber
          </button>
          <button
            className="btn btn-small btn-primary"
            onClick={() => updateStats("likes", user.likes + 1)}
          >
            <i className="fas fa-heart"></i> Add Like
          </button>
          <button
            className="btn btn-small btn-secondary"
            onClick={() =>
              localStorage.removeItem("phanitubeUser") ||
              window.location.reload()
            }
          >
            <i className="fas fa-redo"></i> Reset Profile
          </button>
        </div>
      </div>

      {/* Account Settings Section */}
      <div className="profile-section">
        <div className="section-title">
          <i className="fas fa-cog"></i> Account Settings
        </div>
        <div className="preferences-grid">
          <div className="preference-item">
            <input type="checkbox" id="notifications" defaultChecked />
            <label htmlFor="notifications">
              <i className="fas fa-bell"></i> Enable Notifications
            </label>
          </div>
          <div className="preference-item">
            <input type="checkbox" id="darkmode" defaultChecked />
            <label htmlFor="darkmode">
              <i className="fas fa-moon"></i> Dark Mode (Always On)
            </label>
          </div>
          <div className="preference-item">
            <input type="checkbox" id="autoplay" defaultChecked />
            <label htmlFor="autoplay">
              <i className="fas fa-play"></i> Autoplay Videos
            </label>
          </div>
          <div className="preference-item">
            <input type="checkbox" id="history" defaultChecked />
            <label htmlFor="history">
              <i className="fas fa-history"></i> Save Watch History
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
