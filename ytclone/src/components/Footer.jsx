import React from "react";
import { useLocation } from "react-router-dom";
import "../css/footer.css";

function Footer() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <footer className="fixed-bottom bg-dark border-top border-secondary py-2">
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <nav className="d-flex justify-content-around align-items-center">
              {/* Home */}
              <a
                href="/"
                className={`footer-link text-center text-decoration-none d-flex flex-column align-items-center ${
                  isActive("/") ? "active-link" : ""
                }`}
              >
                <span className="material-icons footer-icon">home</span>
                <small className="footer-label d-none d-sm-block">Home</small>
              </a>

              {/* Shorts */}
              <a
                href="/shorts"
                className={`footer-link text-center text-decoration-none d-flex flex-column align-items-center ${
                  isActive("/shorts") ? "active-link" : ""
                }`}
              >
                <svg
                  className="footer-icon"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="currentColor"
                >
                  <path d="M10 14.65v-5.3L15 12l-5 2.65zm7.77-4.33c-.77-.32-1.2-.5-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25zm-.23 5.86l-8.5 4.5c-1.34.71-3.01.2-3.72-1.14-.71-1.34-.2-3.01 1.14-3.72l2.04-1.08v-1.21l-.69-.28-1.11-.46c-.99-.41-1.65-1.35-1.7-2.41-.05-1.06.52-2.06 1.46-2.56l8.5-4.5c1.34-.71 3.01-.2 3.72 1.14.71 1.34.2 3.01-1.14 3.72L15.5 9.26v1.21l1.8.74c.99.41 1.65 1.35 1.7 2.41.05 1.06-.52 2.06-1.46 2.56z" />
                </svg>
                <small className="footer-label d-none d-sm-block">Shorts</small>
              </a>

              {/* Music */}
              <a
                href="/music"
                className={`footer-link text-center text-decoration-none d-flex flex-column align-items-center ${
                  isActive("/music") ? "active-link" : ""
                }`}
              >
                <span className="material-icons footer-icon">music_note</span>
                <small className="footer-label d-none d-sm-block">Music</small>
              </a>

              {/* Library */}
              <a
                href="/library"
                className={`footer-link text-center text-decoration-none d-flex flex-column align-items-center ${
                  isActive("/library") ? "active-link" : ""
                }`}
              >
                <span className="material-icons footer-icon">
                  video_library
                </span>
                <small className="footer-label d-none d-sm-block">
                  Library
                </small>
              </a>

              {/* Profile */}
              <a
                href="/profile"
                className={`footer-link text-center text-decoration-none d-flex flex-column align-items-center ${
                  isActive("/profile") ? "active-link" : ""
                }`}
              >
                <span className="material-icons footer-icon">
                  account_circle
                </span>
                <small className="footer-label d-none d-sm-block">
                  Profile
                </small>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
