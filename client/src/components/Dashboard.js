import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import LoadingSpinner from './LoadingSpinner';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = ({ district, onBack, onYearChange }) => {
  const [districtData, setDistrictData] = useState([]);
  // const [summary, setSummary] = useState(null);
  // const [comparison, setComparison] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState('2024-2025');

  useEffect(() => {
    if (district) {
      fetchDistrictData();
      // fetchSummary();
      // fetchComparison();
    }
  }, [district, selectedYear]);

  const fetchDistrictData = async () => {
    try {
      const response = await fetch(`/api/district/${district.district_code}?year=${selectedYear}`);
      if (!response.ok) throw new Error('Failed to fetch district data');
      const data = await response.json();
      setDistrictData(data);
      setLoading(false);
    } catch (err) {
      setError('जिले का डेटा लोड नहीं हो सका');
      console.error('Error fetching district data:', err);
      setLoading(false);
    }
  };

  // const fetchSummary = async () => {
  //   try {
  //     const response = await fetch(`/api/district/${district.district_code}/summary`);
  //     if (!response.ok) throw new Error('Failed to fetch summary');
  //     const data = await response.json();
  //     setSummary(data);
  //   } catch (err) {
  //     console.error('Error fetching summary:', err);
  //   }
  // };

  // const fetchComparison = async () => {
  //   try {
  //     const response = await fetch(`/api/comparison/${district.district_code}`);
  //     if (!response.ok) throw new Error('Failed to fetch comparison');
  //     const data = await response.json();
  //     setComparison(data);
  //     setLoading(false);
  //   } catch (err) {
  //     console.error('Error fetching comparison:', err);
  //     setLoading(false);
  //   }
  // };

  const formatCurrency = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)} करोड़`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)} लाख`;
    if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)} हजार`;
    return `₹${amount}`;
  };

  const formatNumber = (num) => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)} करोड़`;
    if (num >= 100000) return `${(num / 100000).toFixed(1)} लाख`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)} हजार`;
    return num?.toString();
  };

  const getLatestData = () => {
    return districtData.length > 0 ? districtData[0] : null;
  };

  const getPerformanceColor = (value, benchmark) => {
    if (value >= benchmark * 1.1) return '#10b981'; // Green - Excellent
    if (value >= benchmark * 0.9) return '#f59e0b'; // Yellow - Good
    return '#ef4444'; // Red - Needs improvement
  };

  const getPerformanceText = (value, benchmark) => {
    if (value >= benchmark * 1.1) return 'उत्कृष्ट';
    if (value >= benchmark * 0.9) return 'अच्छा';
    return 'सुधार की आवश्यकता';
  };

  if (loading) {
    return <LoadingSpinner message="जिले का डेटा लोड हो रहा है..." />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h2>त्रुटि</h2>
          <p>{error}</p>
          <button onClick={onBack} className="back-button">
            वापस जाएं
          </button>
        </div>
      </div>
    );
  }

  const latestData = getLatestData();

  if (!latestData) {
    return (
      <div className="no-data-container">
        <div className="no-data-message">
          <h2>डेटा उपलब्ध नहीं</h2>
          <p>{district.district_name} जिले के लिए कोई डेटा उपलब्ध नहीं है।</p>
          <button onClick={onBack} className="back-button">
            वापस जाएं
          </button>
        </div>
      </div>
    );
  }

  // Chart data
  const monthlyTrendData = {
    labels: districtData.slice(0, 6).reverse().map(d => `${d.month} ${d.fin_year.split('-')[0]}`),
    datasets: [
      {
        label: 'कुल व्यय (लाख में)',
        data: districtData.slice(0, 6).reverse().map(d => (d.total_exp / 100000).toFixed(1)),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
      {
        label: 'मजदूरी (लाख में)',
        data: districtData.slice(0, 6).reverse().map(d => (d.wages / 100000).toFixed(1)),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
      }
    ]
  };

  const workStatusData = {
    labels: ['पूर्ण कार्य', 'चालू कार्य'],
    datasets: [{
      data: [latestData.completed_works, latestData.ongoing_works],
      backgroundColor: ['#10b981', '#f59e0b'],
      borderWidth: 0,
    }]
  };

  const employmentData = {
    labels: districtData.slice(0, 6).reverse().map(d => `${d.month}`),
    datasets: [
      {
        label: 'कुल परिवार',
        data: districtData.slice(0, 6).reverse().map(d => d.total_households_worked),
        backgroundColor: '#3b82f6',
      },
      {
        label: 'महिला श्रमिक दिन',
        data: districtData.slice(0, 6).reverse().map(d => d.women_persondays),
        backgroundColor: '#ec4899',
      }
    ]
  };

  return (
    <div className="dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard-header">
          <button onClick={onBack} className="back-button" aria-label="वापस जाएं">
            ← वापस
          </button>
          <div className="district-info">
            <h1 className="district-title">{district.district_name}</h1>
            <p className="district-subtitle">मनरेगा प्रदर्शन डैशबोर्ड</p>
          </div>
          <div className="year-selector">
            <select 
              value={selectedYear} 
              onChange={(e) => {
                setSelectedYear(e.target.value);
                if (onYearChange) {
                  onYearChange(e.target.value === '2024-2025' ? '2024-25' : 
                              e.target.value === '2023-2024' ? '2023-24' : '2022-23');
                }
              }}
              className="year-select"
            >
              <option value="2024-2025">2024-25</option>
              <option value="2023-2024">2023-24</option>
              <option value="2022-2023">2022-23</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card highlight">
            <div className="metric-icon money-icon" translate="no"></div>
            <div className="metric-content">
              <h3>कुल व्यय</h3>
              <p className="metric-value">{formatCurrency(latestData.total_exp * 100000)}</p>
              <span className="metric-period">{latestData.month} {latestData.fin_year}</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon people-icon" translate="no"></div>
            <div className="metric-content">
              <h3>कार्यरत परिवार</h3>
              <p className="metric-value">{formatNumber(latestData.total_households_worked)}</p>
              <span className="metric-period">इस महीने</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon work-icon" translate="no"></div>
            <div className="metric-content">
              <h3>पूर्ण कार्य</h3>
              <p className="metric-value">{formatNumber(latestData.completed_works)}</p>
              <span className="metric-period">कुल</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon wage-icon" translate="no"></div>
            <div className="metric-content">
              <h3>औसत मजदूरी</h3>
              <p className="metric-value">₹{Math.round(latestData.avg_wage_rate)}</p>
              <span className="metric-period">प्रति दिन</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon calendar-icon" translate="no"></div>
            <div className="metric-content">
              <h3>औसत रोजगार दिन</h3>
              <p className="metric-value">{Math.round(latestData.avg_days_employment)}</p>
              <span className="metric-period">प्रति परिवार</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon efficiency-icon" translate="no"></div>
            <div className="metric-content">
              <h3>भुगतान दक्षता</h3>
              <p className="metric-value">{latestData.payments_within_15_days_percent?.toFixed(1)}%</p>
              <span className="metric-period">15 दिन में</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="charts-section">
          <div className="chart-container">
            <h3 className="chart-title">मासिक व्यय रुझान</h3>
            <div className="chart-wrapper">
              <Line 
                data={monthlyTrendData} 
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'top',
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      title: {
                        display: true,
                        text: 'राशि (लाख में)'
                      }
                    }
                  }
                }}
              />
            </div>
          </div>

          <div className="chart-container">
            <h3 className="chart-title">कार्य स्थिति</h3>
            <div className="chart-wrapper">
              <Doughnut 
                data={workStatusData}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  aspectRatio: 1,
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        padding: 20,
                        usePointStyle: true,
                      }
                    },
                  },
                  layout: {
                    padding: {
                      top: 10,
                      bottom: 10,
                      left: 10,
                      right: 10
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>

        <div className="chart-container full-width">
          <h3 className="chart-title">रोजगार डेटा</h3>
          <div className="chart-wrapper">
            <Bar 
              data={employmentData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Performance Indicators */}
        <div className="performance-section">
          <h3 className="section-title">प्रदर्शन संकेतक</h3>
          <div className="performance-grid">
            <div className="performance-card">
              <h4>महिला भागीदारी</h4>
              <div className="performance-bar">
                <div 
                  className="performance-fill" 
                  style={{ 
                    width: `${(latestData.women_persondays / (latestData.persondays_central_liability || 1)) * 100}%`,
                    backgroundColor: '#ec4899'
                  }}
                ></div>
              </div>
              <p>{((latestData.women_persondays / (latestData.persondays_central_liability || 1)) * 100).toFixed(1)}%</p>
            </div>

            <div className="performance-card">
              <h4>SC श्रमिक भागीदारी</h4>
              <div className="performance-bar">
                <div 
                  className="performance-fill" 
                  style={{ 
                    width: `${(latestData.sc_persondays / (latestData.persondays_central_liability || 1)) * 100}%`,
                    backgroundColor: '#8b5cf6'
                  }}
                ></div>
              </div>
              <p>{((latestData.sc_persondays / (latestData.persondays_central_liability || 1)) * 100).toFixed(1)}%</p>
            </div>

            <div className="performance-card">
              <h4>ST श्रमिक भागीदारी</h4>
              <div className="performance-bar">
                <div 
                  className="performance-fill" 
                  style={{ 
                    width: `${(latestData.st_persondays / (latestData.persondays_central_liability || 1)) * 100}%`,
                    backgroundColor: '#06b6d4'
                  }}
                ></div>
              </div>
              <p>{((latestData.st_persondays / (latestData.persondays_central_liability || 1)) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="details-section">
          <h3 className="section-title">विस्तृत जानकारी</h3>
          <div className="details-grid">
            <div className="detail-card">
              <h4>रोजगार आंकड़े</h4>
              <ul>
                <li>सक्रिय जॉब कार्ड: <strong>{formatNumber(latestData.active_job_cards)}</strong></li>
                <li>सक्रिय श्रमिक: <strong>{formatNumber(latestData.active_workers)}</strong></li>
                <li>100 दिन पूरे करने वाले परिवार: <strong>{formatNumber(latestData.hhs_completed_100_days)}</strong></li>
                <li>दिव्यांग श्रमिक: <strong>{formatNumber(latestData.differently_abled_worked)}</strong></li>
              </ul>
            </div>

            <div className="detail-card">
              <h4>कार्य विवरण</h4>
              <ul>
                <li>शुरू किए गए कार्य: <strong>{formatNumber(latestData.works_takenup)}</strong></li>
                <li>चालू कार्य: <strong>{formatNumber(latestData.ongoing_works)}</strong></li>
                <li>पूर्ण कार्य: <strong>{formatNumber(latestData.completed_works)}</strong></li>
                <li>श्रेणी B कार्य: <strong>{latestData.category_b_works_percent}%</strong></li>
              </ul>
            </div>

            <div className="detail-card">
              <h4>व्यय विवरण</h4>
              <ul>
                <li>कुल मजदूरी: <strong>{formatCurrency(latestData.wages * 100000)}</strong></li>
                <li>सामग्री व्यय: <strong>{formatCurrency(latestData.material_skilled_wages * 100000)}</strong></li>
                <li>प्रशासनिक व्यय: <strong>{formatCurrency(latestData.total_adm_expenditure * 100000)}</strong></li>
                <li>कृषि कार्य व्यय: <strong>{latestData.agriculture_exp_percent?.toFixed(1)}%</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;