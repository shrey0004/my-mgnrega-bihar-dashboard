import React, { useEffect, useState } from 'react';
import './LocationDetector.css';

const LocationDetector = ({ onLocationDetected }) => {
  const [locationStatus, setLocationStatus] = useState('detecting');
  const [showPermissionRequest, setShowPermissionRequest] = useState(false);

  useEffect(() => {
    detectLocation();
  }, []);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('not_supported');
      return;
    }

    setLocationStatus('detecting');
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const locationData = await reverseGeocode(latitude, longitude);
          onLocationDetected(locationData);
          setLocationStatus('success');
        } catch (error) {
          console.error('Error getting location details:', error);
          setLocationStatus('error');
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus('permission_denied');
          setShowPermissionRequest(true);
        } else {
          setLocationStatus('error');
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  };

  const reverseGeocode = async (lat, lng) => {
    try {
      // Using a free geocoding service
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=hi`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding failed');
      }
      
      const data = await response.json();
      
      return {
        latitude: lat,
        longitude: lng,
        district: data.locality || data.city || data.principalSubdivision,
        city: data.city || data.locality,
        state: data.principalSubdivision,
        country: data.countryName
      };
    } catch (error) {
      // Fallback: try to match coordinates to Bihar districts
      return {
        latitude: lat,
        longitude: lng,
        district: getBiharDistrictFromCoords(lat, lng),
        city: 'Unknown',
        state: 'Bihar',
        country: 'India'
      };
    }
  };

  const getBiharDistrictFromCoords = (lat, lng) => {
    // Simple coordinate-based district detection for Bihar
    // This is a simplified approach - in production, you'd use a proper GIS service
    const biharDistricts = [
      { name: 'PATNA', lat: 25.5941, lng: 85.1376 },
      { name: 'GAYA', lat: 24.7914, lng: 85.0002 },
      { name: 'MUZAFFARPUR', lat: 26.1209, lng: 85.3647 },
      { name: 'BHAGALPUR', lat: 25.2425, lng: 86.9842 },
      { name: 'PURNIA', lat: 25.7771, lng: 87.4753 },
      { name: 'DARBHANGA', lat: 26.1542, lng: 85.8918 }
    ];

    let closestDistrict = biharDistricts[0];
    let minDistance = getDistance(lat, lng, closestDistrict.lat, closestDistrict.lng);

    biharDistricts.forEach(district => {
      const distance = getDistance(lat, lng, district.lat, district.lng);
      if (distance < minDistance) {
        minDistance = distance;
        closestDistrict = district;
      }
    });

    return closestDistrict.name;
  };

  const getDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const requestLocationPermission = () => {
    setShowPermissionRequest(false);
    detectLocation();
  };

  if (locationStatus === 'success' || locationStatus === 'not_supported') {
    return null;
  }

  return (
    <div className="location-detector">
      <div className="location-status">
        {locationStatus === 'detecting' && (
          <div className="location-detecting">
            <div className="location-spinner"></div>
            <p>आपका स्थान पता लगाया जा रहा है...</p>
          </div>
        )}
        
        {locationStatus === 'permission_denied' && showPermissionRequest && (
          <div className="location-permission">
            <div className="permission-content">
              <h3>स्थान की अनुमति चाहिए</h3>
              <p>आपके जिले को स्वचालित रूप से चुनने के लिए स्थान की अनुमति दें</p>
              <div className="permission-buttons">
                <button onClick={requestLocationPermission} className="allow-button">
                  अनुमति दें
                </button>
                <button onClick={() => setShowPermissionRequest(false)} className="skip-button">
                  छोड़ें
                </button>
              </div>
            </div>
          </div>
        )}
        
        {locationStatus === 'error' && (
          <div className="location-error">
            <p>स्थान पता नहीं लगाया जा सका। कृपया मैन्युअल रूप से जिला चुनें।</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationDetector;