import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./BottomNav.css";

export default function BottomNav() {
  const loc = useLocation();
  return (
    <nav
      className="bottom-nav"
      role="navigation"
      aria-label="bottom navigation"
    >
      <Link
        to="/"
        className={`nav-item ${loc.pathname === "/" ? "active" : ""}`}
      >
        {/* home SVG */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"></path>
        </svg>
        <span className="nav-label">home</span>
      </Link>

      <Link
        to="/saved"
        className={`nav-item ${loc.pathname === "/saved" ? "active" : ""}`}
      >
        {/* bookmark SVG */}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        <span className="nav-label">saved</span>
      </Link>
    </nav>
  );
}
