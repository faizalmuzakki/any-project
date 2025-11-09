#!/bin/bash

# Deployment script for Cloudflare Expense Tracker
# This script deploys both the Worker API and Pages frontend

set -e  # Exit on error

echo "🚀 Starting deployment..."

# Check if wrangler is installed
if ! command -v wrangler &> /dev/null; then
    echo "❌ Wrangler CLI not found. Install it with: npm install -g wrangler"
    exit 1
fi

# Check if logged in to Cloudflare
if ! wrangler whoami &> /dev/null; then
    echo "❌ Not logged in to Cloudflare. Run: wrangler login"
    exit 1
fi

# Deploy Worker API
echo ""
echo "📦 Deploying Worker API..."
cd api
npm install
wrangler deploy
cd ..

# Get Worker URL
echo ""
echo "✅ Worker API deployed successfully!"

# Build and deploy Pages
echo ""
echo "📦 Building frontend..."
cd web
npm install
npm run build

echo ""
echo "📤 Deploying to Cloudflare Pages..."
wrangler pages deploy dist --project-name=expense-tracker

cd ..

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Next steps:"
echo "1. Update VITE_API_URL in your Pages project settings"
echo "2. Update CORS origins in api/src/index.ts with your Pages domain"
echo "3. Configure WhatsApp webhook if needed"
echo ""
echo "Run 'wrangler pages project list' to see your deployed Pages projects"
