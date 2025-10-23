# MGNREGA Bihar Dashboard - Technical Architecture

## 🏗️ System Architecture Overview

This document outlines the technical architecture decisions and implementation details for the production-ready MGNREGA Bihar Dashboard.

## Architecture Diagram

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Users         │    │   Load Balancer  │    │   CDN           │
│   (Rural Bihar) │◄──►│   (Nginx)        │◄──►│   (Static       │
│                 │    │                  │    │    Assets)      │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │   Reverse Proxy  │
                       │   (Nginx)        │
                       │   - Rate Limiting│
                       │   - SSL/TLS      │
                       │   - Compression  │
                       └──────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │   Application    │
                       │   (Node.js +     │
                       │    Express)      │
                       │   - API Server   │
                       │   - Static Files │
                       └──────────────────┘
                                │
                                ▼
                       ┌──────────────────┐    ┌─────────────────┐
                       │   Local Database │    │   External API  │
                       │   (SQLite)       │◄──►│   (data.gov.in) │
                       │   - Cached Data  │    │   - Live Data   │
                       │   - Fast Queries │    │   - Sync Source │
                       └──────────────────┘    └─────────────────┘
```

## Technology Stack

### Frontend
- **React 18**: Modern UI library with hooks
- **Chart.js**: Data visualization
- **CSS3**: Custom styling with responsive design
- **Service Worker**: Offline capabilities

### Backend
- **Node.js 18**: Runtime environment
- **Express.js**: Web framework
- **SQLite**: Local database for caching
- **Axios**: HTTP client for API calls

### Infrastructure
- **Docker**: Containerization
- **Nginx**: Reverse proxy and load balancer
- **Docker Compose**: Multi-container orchestration

### External Services
- **Government API**: data.gov.in MGNREGA dataset
- **Geolocation API**: BigDataCloud for location detection

## Design Principles

### 1. Accessibility First
- **WCAG 2.1 AA Compliance**: Screen reader support, keyboard navigation
- **High Contrast**: Colors optimized for visibility
- **Large Touch Targets**: Mobile-friendly interface
- **Bilingual Support**: Hindi and English with proper fonts

### 2. Performance Optimization
- **Caching Strategy**: Multi-level caching (Browser, Nginx, Application)
- **Code Splitting**: React lazy loading
- **Asset Optimization**: Minification, compression
- **Database Indexing**: Optimized queries

### 3. Resilience and Reliability
- **Offline Capability**: Local data caching
- **Graceful Degradation**: Fallback mechanisms
- **Error Boundaries**: React error handling
- **Health Checks**: Automated monitoring

### 4. Security
- **Rate Limiting**: API protection
- **Input Validation**: SQL injection prevention
- **CORS Configuration**: Cross-origin security
- **Security Headers**: XSS, clickjacking protection

## Data Architecture

### Data Flow

```
Government API → Data Sync Service → Local SQLite → API Layer → Frontend
     ↓              ↓                    ↓            ↓          ↓
  Live Data    Scheduled Sync      Cached Data   REST API   React UI
```

### Database Schema

```sql
-- Main MGNREGA data table
CREATE TABLE mgnrega_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fin_year TEXT,
    month TEXT,
    state_code TEXT,
    state_name TEXT,
    district_code TEXT,
    district_name TEXT,
    -- Employment metrics
    approved_labour_budget INTEGER,
    avg_wage_rate REAL,
    avg_days_employment REAL,
    total_households_worked INTEGER,
    total_individuals_worked INTEGER,
    active_job_cards INTEGER,
    active_workers INTEGER,
    -- Work metrics
    completed_works INTEGER,
    ongoing_works INTEGER,
    works_takenup INTEGER,
    -- Financial metrics
    total_exp REAL,
    wages REAL,
    material_skilled_wages REAL,
    total_adm_expenditure REAL,
    -- Social inclusion metrics
    women_persondays INTEGER,
    sc_persondays INTEGER,
    st_persondays INTEGER,
    differently_abled_worked INTEGER,
    -- Performance metrics
    payments_within_15_days_percent REAL,
    category_b_works_percent INTEGER,
    agriculture_exp_percent REAL,
    nrm_exp_percent REAL,
    -- Metadata
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(fin_year, month, district_code)
);

-- Indexes for performance
CREATE INDEX idx_district_year ON mgnrega_data(district_code, fin_year);
CREATE INDEX idx_state_year ON mgnrega_data(state_name, fin_year);
CREATE INDEX idx_created_at ON mgnrega_data(created_at);
```

### Data Synchronization

```javascript
// Sync strategy
const syncStrategy = {
    frequency: '0 */6 * * *', // Every 6 hours
    batchSize: 100,
    retryAttempts: 3,
    backoffDelay: 1000, // 1 second
    
    // Handles API rate limiting
    rateLimiting: {
        requestsPerSecond: 1,
        burstLimit: 5
    }
};
```

## API Design

### RESTful Endpoints

```
GET /api/districts
- Returns list of all Bihar districts
- Response: [{ district_code, district_name }]

GET /api/district/:districtCode
- Returns district data with optional filters
- Query params: year, month
- Response: [{ ...district_data }]

GET /api/district/:districtCode/summary
- Returns aggregated district statistics
- Response: { total_records, latest_data, averages }

GET /api/comparison/:districtCode
- Returns district vs state comparison
- Response: [{ district_metrics, state_averages }]
```

### Error Handling

```javascript
// Standardized error responses
{
    "error": {
        "code": "DISTRICT_NOT_FOUND",
        "message": "जिला नहीं मिला",
        "details": "District code 0599 does not exist"
    }
}
```

## Frontend Architecture

### Component Structure

```
src/
├── components/
│   ├── Header/              # Application header
│   ├── DistrictSelector/    # District selection interface
│   ├── Dashboard/           # Main dashboard
│   ├── Charts/              # Data visualization components
│   ├── LoadingSpinner/      # Loading states
│   ├── ErrorBoundary/       # Error handling
│   └── LocationDetector/    # GPS-based location detection
├── hooks/                   # Custom React hooks
├── utils/                   # Utility functions
├── services/               # API service layer
└── styles/                 # CSS modules
```

### State Management

```javascript
// Context-based state management
const AppContext = {
    selectedDistrict: null,
    districts: [],
    loading: false,
    error: null,
    userLocation: null
};
```

### Responsive Design

```css
/* Mobile-first approach */
.container {
    width: 100%;
    padding: 1rem;
}

@media (min-width: 768px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
    }
}
```

## Security Architecture

### Authentication & Authorization
- No user authentication required (public data)
- Rate limiting based on IP address
- API key protection for government data source

### Data Protection
```javascript
// Input sanitization
const sanitizeInput = (input) => {
    return input.replace(/[<>\"']/g, '');
};

// SQL injection prevention
const safeQuery = db.prepare('SELECT * FROM mgnrega_data WHERE district_code = ?');
```

### Security Headers
```nginx
# Nginx security configuration
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self';" always;
```

## Performance Architecture

### Caching Strategy

```
Browser Cache (1 day)
    ↓
Nginx Cache (1 hour)
    ↓
Application Cache (30 minutes)
    ↓
Database Query
```

### Database Optimization

```javascript
// Connection pooling
const dbPool = {
    maxConnections: 10,
    idleTimeout: 30000,
    acquireTimeout: 60000
};

// Query optimization
const optimizedQueries = {
    // Use indexes
    getDistrictData: 'SELECT * FROM mgnrega_data WHERE district_code = ? ORDER BY fin_year DESC, month DESC',
    
    // Limit results
    getRecentData: 'SELECT * FROM mgnrega_data WHERE district_code = ? ORDER BY created_at DESC LIMIT 12'
};
```

### Asset Optimization

```javascript
// Webpack configuration for production
module.exports = {
    optimization: {
        splitChunks: {
            chunks: 'all',
            cacheGroups: {
                vendor: {
                    test: /[\\/]node_modules[\\/]/,
                    name: 'vendors',
                    chunks: 'all',
                }
            }
        }
    }
};
```

## Monitoring and Observability

### Health Checks

```javascript
// Application health endpoint
app.get('/health', (req, res) => {
    const health = {
        status: 'healthy',
        timestamp: new Date().toISOString(),
        database: checkDatabaseConnection(),
        externalAPI: checkExternalAPIStatus(),
        memoryUsage: process.memoryUsage()
    };
    res.json(health);
});
```

### Logging Strategy

```javascript
// Structured logging
const logger = {
    info: (message, metadata) => console.log(JSON.stringify({ level: 'info', message, metadata, timestamp: new Date() })),
    error: (message, error) => console.error(JSON.stringify({ level: 'error', message, error: error.stack, timestamp: new Date() })),
    warn: (message, metadata) => console.warn(JSON.stringify({ level: 'warn', message, metadata, timestamp: new Date() }))
};
```

### Metrics Collection

```javascript
// Performance metrics
const metrics = {
    apiResponseTime: new Map(),
    databaseQueryTime: new Map(),
    errorCount: 0,
    requestCount: 0
};
```

## Deployment Architecture

### Container Strategy

```dockerfile
# Multi-stage build for optimization
FROM node:18-alpine AS builder
# Build stage

FROM node:18-alpine AS production
# Production stage with minimal footprint
```

### Environment Configuration

```yaml
# Docker Compose for production
version: '3.8'
services:
  app:
    build: .
    environment:
      - NODE_ENV=production
      - PORT=5000
    volumes:
      - ./data:/app/data
    restart: unless-stopped
    
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    depends_on:
      - app
    restart: unless-stopped
```

## Scalability Considerations

### Horizontal Scaling

```yaml
# Load balanced deployment
services:
  app:
    deploy:
      replicas: 3
      update_config:
        parallelism: 1
        delay: 10s
      restart_policy:
        condition: on-failure
```

### Database Scaling

```javascript
// Read replica strategy
const dbConfig = {
    master: 'sqlite://data/mgnrega_master.db',
    replicas: [
        'sqlite://data/mgnrega_replica1.db',
        'sqlite://data/mgnrega_replica2.db'
    ]
};
```

### CDN Integration

```nginx
# Static asset optimization
location /static/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header Vary "Accept-Encoding";
}
```

## Disaster Recovery

### Backup Strategy

```bash
#!/bin/bash
# Automated backup script
BACKUP_DIR="/backups"
DB_FILE="/app/data/mgnrega_data.db"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# Create backup
cp $DB_FILE $BACKUP_DIR/mgnrega_data_$TIMESTAMP.db

# Compress old backups
find $BACKUP_DIR -name "*.db" -mtime +7 -exec gzip {} \;

# Remove old compressed backups
find $BACKUP_DIR -name "*.gz" -mtime +30 -delete
```

### Recovery Procedures

```bash
# Database recovery
docker-compose down
cp /backups/latest_backup.db /app/data/mgnrega_data.db
docker-compose up -d
```

## Future Enhancements

### Planned Improvements

1. **Real-time Updates**: WebSocket integration for live data
2. **Advanced Analytics**: Machine learning for trend prediction
3. **Mobile App**: React Native implementation
4. **Multi-language**: Support for more regional languages
5. **Offline Mode**: Progressive Web App capabilities

### Technical Debt

1. **Database Migration**: Consider PostgreSQL for better performance
2. **Microservices**: Split into smaller, focused services
3. **API Versioning**: Implement versioned API endpoints
4. **Testing**: Increase test coverage to 90%+

---

This architecture is designed to serve millions of users while maintaining high performance, security, and accessibility standards required for a government data platform serving rural populations.