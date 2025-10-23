import React, { useState, useMemo } from 'react';
import './DistrictSelector.css';

const DistrictSelector = ({ districts, onDistrictSelect, userLocation }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDistricts = useMemo(() => {
    if (!searchTerm) return districts;
    return districts.filter(district =>
      district.district_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      district.district_name.includes(searchTerm)
    );
  }, [districts, searchTerm]);

  const handleDistrictClick = (district) => {
    // Directly navigate to district dashboard
    onDistrictSelect(district);
  };

  const popularDistricts = [
    'PATNA', 'GAYA', 'MUZAFFARPUR', 'BHAGALPUR', 'PURNIA', 'DARBHANGA'
  ];

  const getPopularDistricts = () => {
    return districts.filter(d => 
      popularDistricts.includes(d.district_name.toUpperCase())
    );
  };

  return (
    <div className="district-selector">
      <div className="container">
        <div className="selector-content">
          <div className="selector-header">
            <h2 className="selector-title">
              <span className="title-hindi">अपना जिला चुनें</span>
              <span className="title-english">Select Your District</span>
            </h2>
            <p className="selector-description">
              अपने जिले का मनरेगा प्रदर्शन देखने के लिए नीचे से अपना जिला पर क्लिक करें
            </p>
            {userLocation && (
              <div className="location-info">
                <span className="location-icon">📍</span>
                <span>आपका स्थान: {userLocation.district || userLocation.city || 'पता लगाया जा रहा है...'}</span>
              </div>
            )}
          </div>

          <div className="search-section">
            <div className="search-container">
              <input
                type="text"
                placeholder="जिले का नाम खोजें / Search district name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                aria-label="जिला खोजें"
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          {!searchTerm && (
            <div className="popular-districts">
              <h3 className="section-title">लोकप्रिय जिले</h3>
              <div className="districts-grid">
                {getPopularDistricts().map((district) => (
                  <button
                    key={district.district_code}
                    onClick={() => handleDistrictClick(district)}
                    className="district-card"
                  >
                    <span className="district-name">{district.district_name}</span>
                    <span className="district-code">कोड: {district.district_code}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="all-districts">
            <h3 className="section-title">
              {searchTerm ? `खोज परिणाम (${filteredDistricts.length})` : 'सभी जिले'}
            </h3>
            <div className="districts-list">
              {filteredDistricts.length > 0 ? (
                filteredDistricts.map((district) => (
                  <button
                    key={district.district_code}
                    onClick={() => handleDistrictClick(district)}
                    className="district-item"
                  >
                    <div className="district-info">
                      <span className="district-name">{district.district_name}</span>
                      <span className="district-code">जिला कोड: {district.district_code}</span>
                    </div>
                    <span className="select-arrow">→</span>
                  </button>
                ))
              ) : (
                <div className="no-results">
                  <p>कोई जिला नहीं मिला। कृपया अलग नाम से खोजें।</p>
                </div>
              )}
            </div>
          </div>


        </div>
      </div>
    </div>
  );
};

export default DistrictSelector;