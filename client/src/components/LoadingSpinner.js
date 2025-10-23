import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = 'लोड हो रहा है...' }) => {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p className="loading-message">{message}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;