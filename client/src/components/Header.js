import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import './Header.css';

const Header = ({ selectedYear = '2024-25', selectedDistrict = null }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <header className="header glass-card" role="banner">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="logo">
              <span className="logo-hindi">मनरेगा बिहार</span>
              <span className="logo-english">MGNREGA Bihar</span>
            </h1>
            <p className="tagline">हमारी आवाज, हमारे अधिकार</p>
          </div>
          
          <div className="header-controls">
            <div className="header-info">
              <div className="info-item">
                <span className="info-label">राज्य</span>
                <span className="info-value">बिहार</span>
              </div>
              {selectedDistrict && (
                <div className="info-item">
                  <span className="info-label">जिला</span>
                  <span className="info-value">{selectedDistrict.district_name}</span>
                </div>
              )}
              <div className="info-item">
                <span className="info-label">वित्तीय वर्ष</span>
                <span className="info-value">{selectedYear}</span>
              </div>
            </div>
            
            <button 
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            >
              <span className={`theme-icon ${isDarkMode ? 'sun-icon' : 'moon-icon'}`} translate="no">
              </span>
              <span className="theme-text">
                {isDarkMode ? 'Light' : 'Dark'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;