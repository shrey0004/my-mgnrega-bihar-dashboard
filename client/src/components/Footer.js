import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer glass-card" role="contentinfo">
      <div className="container">
        <div className="footer-content">
          {/* Data Source Section */}
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="footer-icon chart-icon" translate="no"></span>
              डेटा स्रोत / Data Source
            </h3>
            <div className="data-source">
              <p className="source-text">
                यह डेटा भारत सरकार के ओपन डेटा पोर्टल से प्राप्त किया गया है
              </p>
              <p className="source-text-en">
                This data is sourced from Government of India's Open Data Portal
              </p>
              <div className="source-links">
                <a 
                  href="https://data.gov.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="source-link"
                >
                  <span className="link-icon link-chain-icon" translate="no"></span>
                  data.gov.in
                </a>
                <a 
                  href="https://nrega.nic.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="source-link"
                >
                  <span className="link-icon building-icon" translate="no"></span>
                  MGNREGA Portal
                </a>
              </div>
            </div>
          </div>

          {/* Government Attribution */}
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="footer-icon building-icon" translate="no"></span>
              सरकारी विभाग / Government Departments
            </h3>
            <div className="govt-attribution">
              <p className="dept-name">ग्रामीण विकास मंत्रालय</p>
              <p className="dept-name-en">Ministry of Rural Development</p>
              <p className="dept-name">भूमि संसाधन विभाग</p>
              <p className="dept-name-en">Department of Land Resources</p>
              <p className="govt-name">भारत सरकार / Government of India</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="footer-icon warning-icon" translate="no"></span>
              अस्वीकरण / Disclaimer
            </h3>
            <div className="disclaimer">
              <p className="disclaimer-text">
                यह एक स्वतंत्र परियोजना है। आधिकारिक जानकारी के लिए कृपया सरकारी वेबसाइट देखें।
              </p>
              <p className="disclaimer-text-en">
                This is an independent project. For official information, please visit government websites.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="copyright-bar">
          <div className="copyright-content">
            <div className="copyright-left">
              <p className="copyright-text">
                © {currentYear} MGNREGA Bihar Dashboard
              </p>
              <p className="copyright-subtext">
                हमारी आवाज, हमारे अधिकार
              </p>
            </div>
            
            <div className="copyright-center">
              <div className="data-badge">
                <span className="badge-icon refresh-icon" translate="no"></span>
                <span className="badge-text">
                  डेटा अपडेट: हर 6 घंटे में
                </span>
              </div>
            </div>

            <div className="copyright-right">
              <p className="made-with">
                Made with <span className="heart heart-icon" translate="no"></span> for Bihar
              </p>
              <p className="tech-stack">
                React • Node.js • Government Open Data
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="additional-info">
          <div className="info-grid">
            <div className="info-item">
              <span className="info-icon mobile-icon" translate="no"></span>
              <span className="info-text">Mobile Friendly</span>
            </div>
            <div className="info-item">
              <span className="info-icon accessibility-icon" translate="no"></span>
              <span className="info-text">Accessible Design</span>
            </div>
            <div className="info-item">
              <span className="info-icon globe-icon" translate="no"></span>
              <span className="info-text">Bilingual Support</span>
            </div>
            <div className="info-item">
              <span className="info-icon lock-icon" translate="no"></span>
              <span className="info-text">Secure & Private</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;