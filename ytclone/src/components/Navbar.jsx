import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/nav.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearchSubmit(e);
    }
  };

  return (
    <>
      {/* Top Navbar */}
      <nav className="navbar navbar-dark sticky-top">
        <div className="container-fluid">
          <div className="navbar-content">
            {/* Left: Hamburger + Logo */}
            <div className="navbar-left">
              {/* Hamburger Button */}
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasNavbar"
                aria-controls="offcanvasNavbar"
                aria-label="Toggle navigation"
              >
                <div className="nav-button">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </button>

              {/* Logo */}
              <Link
                className="navbar-brand fw-bold m-0 d-flex align-items-center"
                to="/"
              >
                <img src="/PhaniTube.svg" alt="Logo" className="logo-img" />
                <span className="brand-text">
                  PhaniTube <sup className="brand-sup">IN</sup>
                </span>
              </Link>
            </div>

            {/* Right: Mobile Search Icon */}
            <div className="navbar-right-mobile">
              <button
                className="nav-icon-button mobile-search-icon"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasNavbar"
                aria-label="Search"
              >
                <span className="material-icons">search</span>
              </button>
            </div>

            {/* Search and Navigation Buttons */}
            <div className="navbar-center">
              <div className="nav-buttons-group">
                {/* Refresh Button */}
                <button
                  className="nav-icon-button"
                  onClick={() => location.reload()}
                  aria-label="Refresh page"
                >
                  <span className="material-icons">refresh</span>
                </button>
                {/* Back Button */}
                <button
                  className="nav-icon-button"
                  onClick={() => navigate(-1)}
                  aria-label="Go back"
                >
                  <span className="material-icons">arrow_back</span>
                </button>
              </div>

              {/* Search */}
              <div className="search-container">
                <div className="search-wrapper">
                  <input
                    type="text"
                    className="search-bar"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleSearchKeyPress}
                  />
                  <button
                    className="search-button"
                    onClick={handleSearchSubmit}
                    aria-label="Search"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                  </button>
                </div>
                <button
                  type="button"
                  className="mic-button"
                  aria-label="Search with your voice"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 14a4 4 0 0 0 4-4V6a4 4 0 1 0-8 0v4a4 4 0 0 0 4 4z"></path>
                    <path d="M19 10a7 7 0 0 1-14 0"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Offcanvas Sidebar */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
        style={{ backgroundColor: "#121212" }}
      >
        <div className="offcanvas-header border-bottom border-secondary">
          <h5
            className="offcanvas-title fw-bold text-white d-flex align-items-center"
            id="offcanvasNavbarLabel"
          >
            <img
              src="/PhaniTube.svg"
              alt="Logo"
              width="30"
              height="30"
              className="d-inline-block align-text-top me-2"
            />
            PhaniTube
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body">
          {/* Mobile Search Bar */}
          <div className="mobile-search-section">
            <div className="search-wrapper">
              <input
                type="text"
                className="search-bar"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearchKeyPress}
              />
              <button
                className="search-button"
                onClick={handleSearchSubmit}
                aria-label="Search"
                data-bs-dismiss="offcanvas"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>
            </div>
          </div>

          <ul className="navbar-nav justify-content-end flex-grow-1">
            {/* Navigation Links */}
            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/"
              >
                <span className="material-icons me-2">home</span> Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/shorts"
              >
                <span className="material-icons me-2">smart_display</span>{" "}
                Shorts
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/music"
              >
                <span className="material-icons me-2">music_note</span> Music
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/library"
              >
                <span className="material-icons me-2">video_library</span> Study
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/settings"
              >
                <span className="material-icons me-2">settings</span> Settings
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link text-white d-flex align-items-center"
                to="/profile"
              >
                <span className="material-icons me-2">account_circle</span>{" "}
                Profile
              </Link>
            </li>

            <hr />
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
