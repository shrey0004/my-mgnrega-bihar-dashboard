# MGNREGA Bihar Dashboard - Deployment Guide

## 🚀 Production Deployment Instructions

This guide will help you deploy the MGNREGA Bihar Dashboard on a VPS/VM for production use.

### Prerequisites

- Ubuntu 20.04+ or CentOS 8+ server
- Minimum 2GB RAM, 20GB storage
- Root or sudo access
- Domain name (optional)

### Step 1: Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y curl wget git ufw

# Configure firewall
sudo ufw allow ssh
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### Step 2: Install Docker

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Add user to docker group
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version
```

### Step 3: Deploy Application

```bash
# Clone repository
git clone https://github.com/your-username/mgnrega-bihar-dashboard.git
cd mgnrega-bihar-dashboard

# Make deployment script executable
chmod +x deploy.sh

# Deploy application
./deploy.sh
```

### Step 4: Configure Domain (Optional)

If you have a domain name:

1. **Update DNS Records**
   ```
   A Record: your-domain.com -> Your Server IP
   CNAME: www.your-domain.com -> your-domain.com
   ```

2. **Update Nginx Configuration**
   ```bash
   # Edit nginx.conf
   nano nginx.conf
   
   # Replace 'server_name _;' with 'server_name your-domain.com www.your-domain.com;'
   ```

3. **Install SSL Certificate (Let's Encrypt)**
   ```bash
   # Install certbot
   sudo apt install certbot python3-certbot-nginx
   
   # Get SSL certificate
   sudo certbot --nginx -d your-domain.com -d www.your-domain.com
   
   # Restart services
   docker-compose restart nginx
   ```

### Step 5: Monitoring and Maintenance

#### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f mgnrega-app
docker-compose logs -f nginx
```

#### Update Application
```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
./deploy.sh
```

#### Backup Database
```bash
# Create backup
cp data/mgnrega_data.db backups/mgnrega_data_$(date +%Y%m%d_%H%M%S).db

# Automated backup (add to crontab)
0 2 * * * /path/to/backup_script.sh
```

#### Monitor Resources
```bash
# Check container status
docker-compose ps

# Check resource usage
docker stats

# Check disk usage
df -h
```

### Step 6: Performance Optimization

#### Enable Gzip Compression
Already configured in nginx.conf

#### Database Optimization
```bash
# Vacuum SQLite database monthly
sqlite3 data/mgnrega_data.db "VACUUM;"
```

#### Log Rotation
```bash
# Configure logrotate
sudo nano /etc/logrotate.d/mgnrega-dashboard

# Add configuration:
/var/lib/docker/containers/*/*-json.log {
    daily
    rotate 7
    compress
    delaycompress
    missingok
    notifempty
    create 0644 root root
}
```

### Troubleshooting

#### Common Issues

1. **Port 80/443 already in use**
   ```bash
   sudo netstat -tulpn | grep :80
   sudo systemctl stop apache2  # or nginx
   ```

2. **Docker permission denied**
   ```bash
   sudo usermod -aG docker $USER
   # Logout and login again
   ```

3. **Database connection issues**
   ```bash
   # Check database file permissions
   ls -la data/
   sudo chown -R 1001:1001 data/
   ```

4. **API rate limiting**
   ```bash
   # Check API response
   curl -I https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722
   ```

#### Health Checks

```bash
# Application health
curl http://localhost/api/districts

# Nginx status
curl http://localhost/health

# Database check
sqlite3 data/mgnrega_data.db "SELECT COUNT(*) FROM mgnrega_data;"
```

### Security Considerations

1. **Regular Updates**
   ```bash
   # Update system packages
   sudo apt update && sudo apt upgrade

   # Update Docker images
   docker-compose pull
   docker-compose up -d
   ```

2. **Firewall Configuration**
   ```bash
   # Only allow necessary ports
   sudo ufw status
   ```

3. **SSL/TLS Configuration**
   - Use strong SSL ciphers
   - Enable HSTS headers
   - Regular certificate renewal

4. **Database Security**
   - Regular backups
   - File permissions
   - Access logging

### Performance Monitoring

#### Key Metrics to Monitor

1. **Application Performance**
   - Response times
   - Error rates
   - API call success rates

2. **System Resources**
   - CPU usage
   - Memory usage
   - Disk space
   - Network I/O

3. **Database Performance**
   - Query execution times
   - Database size
   - Connection counts

#### Monitoring Tools

```bash
# Install monitoring tools
sudo apt install htop iotop nethogs

# Monitor in real-time
htop
docker stats
```

### Scaling Considerations

For high traffic scenarios:

1. **Load Balancing**
   - Multiple application instances
   - Nginx upstream configuration

2. **Database Optimization**
   - Read replicas
   - Connection pooling
   - Query optimization

3. **Caching**
   - Redis for API responses
   - CDN for static assets

4. **Monitoring**
   - Application performance monitoring
   - Log aggregation
   - Alerting systems

### Support and Maintenance

#### Regular Maintenance Tasks

1. **Daily**
   - Check application logs
   - Monitor resource usage

2. **Weekly**
   - Review error logs
   - Check database size
   - Verify backups

3. **Monthly**
   - Update system packages
   - Rotate logs
   - Performance review

#### Emergency Procedures

1. **Application Down**
   ```bash
   docker-compose restart
   ```

2. **Database Corruption**
   ```bash
   # Restore from backup
   cp backups/latest_backup.db data/mgnrega_data.db
   docker-compose restart mgnrega-app
   ```

3. **High CPU/Memory Usage**
   ```bash
   # Check processes
   docker stats
   # Restart if necessary
   docker-compose restart
   ```

---

## 📞 Support

For technical support:
- Check logs: `docker-compose logs`
- Review this guide
- Create GitHub issue
- Contact: [your-email@domain.com]

**Remember**: This application serves millions of rural Indians. Ensure high availability and performance!