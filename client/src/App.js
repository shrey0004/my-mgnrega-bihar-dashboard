import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import DistrictSelector from './components/DistrictSelector';
import Dashboard from './components/Dashboard';
import LocationDetector from './components/LocationDetector';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import Footer from './components/Footer';
import './App.css';
import './components/MobileOptimizations.css';

function App() {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [selectedYear, setSelectedYear] = useState('2024-25');

  useEffect(() => {
    fetchDistricts();
  }, []);

  const fetchDistricts = async () => {
    try {
      const response = await fetch('/api/districts');
      if (!response.ok) throw new Error('Failed to fetch districts');
      const data = await response.json();
      setDistricts(data);
    } catch (err) {
      setError('जिलों की जानकारी लोड नहीं हो सकी। कृपया बाद में पुनः प्रयास करें।');
      console.error('Error fetching districts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDistrictSelect = (district) => {
    setSelectedDistrict(district);
  };

  const handleLocationDetected = (location) => {
    setUserLocation(location);
    // Auto-select district based on location if available
    if (location && location.district && districts.length > 0) {
      const matchedDistrict = districts.find(d => 
        d.district_name.toLowerCase().includes(location.district.toLowerCase())
      );
      if (matchedDistrict) {
        setSelectedDistrict(matchedDistrict);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner message="डेटा लोड हो रहा है..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>त्रुटि</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            पुनः प्रयास करें
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <Router>
          <div className="App">
            <div className="background-animation"></div>
            <Header 
              selectedYear={selectedYear}
              selectedDistrict={selectedDistrict}
            />
            <main className="main-content">
              <Routes>
                <Route path="/" element={
                  <>
                    <LocationDetector onLocationDetected={handleLocationDetected} />
                    {!selectedDistrict ? (
                      <DistrictSelector 
                        districts={districts}
                        onDistrictSelect={handleDistrictSelect}
                        userLocation={userLocation}
                      />
                    ) : (
                      <Dashboard 
                        district={selectedDistrict}
                        onBack={() => setSelectedDistrict(null)}
                        onYearChange={setSelectedYear}
                      />
                    )}
                  </>
                } />
                <Route path="/district/:districtCode" element={
                  <Dashboard 
                    district={selectedDistrict}
                    onBack={() => setSelectedDistrict(null)}
                    onYearChange={setSelectedYear}
                  />
                } />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;