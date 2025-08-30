import React, { useState } from "react";
import { Outlet, NavLink, useNavigation, useNavigate, useLocation } from "react-router-dom";
import LoadingPage from "./LoadingPage";
import "./App.css";

export default function Layout() {
  const navigation = useNavigation();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/home?search=${encodeURIComponent(searchTerm)}&type=${category}`);
    }
  };

  if (navigation.state === "loading") {
    return <LoadingPage />;
  }

  // Hide search bar on movie detail page
  const hideSearch = location.pathname.startsWith("/home/");

  return (
    <div className="layout">
      {/* Navbar */}
      <nav className="navbar">
        {/* Logo / App Name */}
        <div className="nav-brand">
          <h1 className="logo-text">🎬 MOVIE HUB</h1>
        </div>

        {/* Search and Category */}
        {!hideSearch && (
          <div className="search-section">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="category-select"
              >
                <option value="">All Categories</option>
                <option value="movie">Movies</option>
                <option value="series">Series</option>
                <option value="episode">Episodes</option>
              </select>
              <button type="submit" className="search-button">
                🔍 Search
              </button>
            </form>
          </div>
        )}

        {/* Links */}
        <div className="nav-links">
          <NavLink
            to="/home"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            🏠 Home
          </NavLink>

          <NavLink
            to="/"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            ℹ️ About
          </NavLink>

          <NavLink
            to="/form"
            className={({ isActive }) => 
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            📝 Form
          </NavLink>
        </div>
      </nav>

      {/* Main content */}
      <main className="main-content">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text"> Your Ultimate Movie Destination</p>
          <div className="footer-links">
            <span>Made by Prince Singh</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
