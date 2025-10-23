#!/bin/bash

# MGNREGA Bihar Dashboard Deployment Script
# This script sets up the production environment

set -e

echo "🚀 Starting MGNREGA Bihar Dashboard Deployment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p data
mkdir -p ssl
mkdir -p logs

# Set proper permissions
chmod 755 data
chmod 755 ssl
chmod 755 logs

# Build and start services
echo "🔨 Building and starting services..."
docker-compose down --remove-orphans
docker-compose build --no-cache
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 30

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo "✅ Services are running successfully!"
    
    # Display service status
    echo "📊 Service Status:"
    docker-compose ps
    
    echo ""
    echo "🌐 Application URLs:"
    echo "   Main Application: http://localhost"
    echo "   API Health Check: http://localhost/api/districts"
    echo ""
    echo "📝 Logs:"
    echo "   View logs: docker-compose logs -f"
    echo "   View app logs: docker-compose logs -f mgnrega-app"
    echo "   View nginx logs: docker-compose logs -f nginx"
    echo ""
    echo "🛠️  Management Commands:"
    echo "   Stop services: docker-compose down"
    echo "   Restart services: docker-compose restart"
    echo "   Update application: ./deploy.sh"
    echo ""
    echo "✨ Deployment completed successfully!"
    
else
    echo "❌ Some services failed to start. Check logs:"
    docker-compose logs
    exit 1
fi