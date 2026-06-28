import React from 'react';
import { FiCheckSquare, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = ({ isDarkMode, toggleTheme }) => {
  return (
    <nav className="navbar" id="main-navbar">
      <a href="/" className="navbar-brand" id="navbar-brand">
        <span className="navbar-brand-icon">
          <FiCheckSquare />
        </span>
        Task Tracker
      </a>
      <div className="navbar-links">
        <a href="/" className="navbar-link active" id="nav-dashboard">
          Dashboard
        </a>
        <button
          onClick={toggleTheme}
          className="navbar-link"
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            fontSize: '1rem'
          }}
          id="btn-theme-toggle"
          title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
        >
          {isDarkMode ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
