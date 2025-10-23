# MGNREGA Bihar Dashboard

**हमारी आवाज, हमारे अधिकार** - A production-ready web application for visualizing MGNREGA performance data for Bihar districts.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](http://your-domain.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)

![MGNREGA Bihar Dashboard](https://via.placeholder.com/800x400/1e40af/ffffff?text=MGNREGA+Bihar+Dashboard)

## 🎯 Project Overview

This application provides an accessible, user-friendly interface for rural citizens of Bihar to understand their district's performance in the MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) program. The dashboard presents complex government data in simple, visual formats suitable for low-literacy populations.

## ✨ Key Features

### 🌟 User Experience
- **Bilingual Interface**: Hindi and English support with Devanagari fonts
- **Low-Literacy Design**: Visual indicators, icons, and simple language
- **Mobile-First**: Responsive design optimized for mobile devices
- **Accessibility**: WCAG 2.1 compliant with screen reader support
- **Auto Location Detection**: Automatically detects user's district using GPS

### 📊 Data Visualization
- **Real-time Metrics**: Employment, wages, works completion status
- **Interactive Charts**: Monthly trends, comparisons, performance indicators
- **Historical Data**: Multi-year data analysis and trends
- **Performance Benchmarking**: District vs state average comparisons

### 🏗️ Technical Architecture
- **Production Ready**: Docker containerization with Nginx reverse proxy
- **Data Resilience**: Local SQLite caching with scheduled API sync
- **Rate Limiting**: API protection against abuse
- **Security**: Helmet.js, CORS, input validation
- **Performance**: Compression, caching, optimized queries
- **Monitoring**: Health checks and error logging

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- Docker & Docker Compose
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mgnrega-bihar-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Production deployment**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

## 🏭 Production Deployment

### Using Docker (Recommended)

```bash
# Build and deploy
./deploy.sh

# The application will be available at:
# http://localhost (main app)
# http://localhost/api/districts (API)
```

### Manual Deployment

```bash
# Install dependencies
npm install
cd client && npm install && npm run build && cd ..

# Start production server
NODE_ENV=production npm start
```

### VPS Deployment

1. **Server Setup** (Ubuntu/CentOS)
   ```bash
   # Install Docker
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   
   # Install Docker Compose
   sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   ```

2. **Deploy Application**
   ```bash
   git clone <repository-url>
   cd mgnrega-bihar-dashboard
   ./deploy.sh
   ```

3. **Configure Domain** (Optional)
   ```bash
   # Update nginx.conf with your domain
   # Add SSL certificates to ./ssl/ directory
   # Restart services
   docker-compose restart nginx
   ```

## 📁 Project Structure

```
mgnrega-bihar-dashboard/
├── server.js                 # Express.js backend server
├── package.json              # Backend dependencies
├── client/                   # React frontend
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   └── package.json         # Frontend dependencies
├── Dockerfile               # Container configuration
├── docker-compose.yml       # Multi-service orchestration
├── nginx.conf              # Reverse proxy configuration
├── deploy.sh               # Deployment script
└── README.md               # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
PORT=5000
NODE_ENV=production
API_KEY=579b464db66ec23bdd0000010cc1581e2f6b4f014c05f3dbc3afd428
```

### API Configuration

The application uses the Government of India's Open Data API:
- **Endpoint**: `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722`
- **Data**: District-wise MGNREGA performance metrics
- **Update Frequency**: Every 6 hours (configurable)

## 📊 Data Sources

- **Primary**: Government of India Open Data Portal
- **Backup**: Local SQLite database with cached data
- **Location**: BigDataCloud Geocoding API (free tier)

## 🎨 Design Principles

### Accessibility First
- High contrast colors for better visibility
- Large touch targets for mobile users
- Screen reader compatible
- Keyboard navigation support
- Reduced motion support

### Rural User Focus
- Simple, icon-based navigation
- Bilingual content (Hindi/English)
- Offline-capable design
- Low bandwidth optimization
- Clear visual hierarchy

## 🔒 Security Features

- **Rate Limiting**: API endpoint protection
- **Input Validation**: SQL injection prevention  
- **CORS Configuration**: Cross-origin request control
- **Security Headers**: XSS, clickjacking protection
- **Data Sanitization**: User input cleaning

## 📈 Performance Optimizations

- **Caching Strategy**: Multi-level caching (Nginx, Application, Browser)
- **Database Optimization**: Indexed queries, connection pooling
- **Asset Optimization**: Gzip compression, minification
- **CDN Ready**: Static asset optimization
- **Lazy Loading**: Component-based code splitting

## 🔍 Monitoring & Logging

- **Health Checks**: Automated service monitoring
- **Error Tracking**: Comprehensive error logging
- **Performance Metrics**: Response time monitoring
- **Usage Analytics**: User interaction tracking

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Government of India Open Data Initiative
- Ministry of Rural Development
- Bihar State Government
- Open source community

## 📞 Support

For technical support or questions:
- Create an issue on GitHub
- Email: [your-email@domain.com]

---

**Built with ❤️ for the people of Bihar**

*Empowering rural communities through transparent data access*