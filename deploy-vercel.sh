#!/bin/bash

# MGNREGA Bihar Dashboard - Vercel Deployment Script

echo "🚀 Deploying MGNREGA Bihar Dashboard to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📦 Installing Vercel CLI..."
    npm install -g vercel
fi

# Build the client
echo "🔨 Building React client..."
cd client && npm install && npm run build && cd ..

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment completed!"
echo ""
echo "🌟 Your MGNREGA Bihar Dashboard is now live on Vercel!"
echo "📊 Check your Vercel dashboard for the live URL"
echo "🔗 The URL will be something like: https://mgnrega-bihar-dashboard.vercel.app"