#!/bin/bash

# Hotel Booking System Deployment Script
# This script helps you deploy your project to GitHub, Vercel, and Render

echo "🚀 Hotel Booking System Deployment Script"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if git is initialized
if [ ! -d ".git" ]; then
    print_error "Git repository not initialized. Please run 'git init' first."
    exit 1
fi

# Check if we have uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    print_warning "You have uncommitted changes. Please commit them first."
    echo "Current status:"
    git status --short
    echo ""
    read -p "Do you want to commit these changes? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter commit message: " commit_msg
        git add .
        git commit -m "$commit_msg"
        print_success "Changes committed successfully!"
    else
        print_error "Please commit your changes before deploying."
        exit 1
    fi
fi

# Step 1: GitHub Setup
echo ""
print_status "Step 1: GitHub Repository Setup"
echo "--------------------------------------"

# Check if remote origin is set
if ! git remote get-url origin > /dev/null 2>&1; then
    print_status "No remote origin found. Please set up your GitHub repository first."
    echo ""
    echo "To set up GitHub repository:"
    echo "1. Go to https://github.com and create a new repository"
    echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/hotel-booking-system.git"
    echo "3. Run this script again"
    echo ""
    exit 1
fi

# Get current remote URL
remote_url=$(git remote get-url origin)
print_status "Remote origin: $remote_url"

# Check if we're on main branch
current_branch=$(git branch --show-current)
if [ "$current_branch" != "main" ]; then
    print_warning "You're not on the main branch. Current branch: $current_branch"
    read -p "Do you want to switch to main branch? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git checkout main
        print_success "Switched to main branch"
    fi
fi

# Push to GitHub
print_status "Pushing to GitHub..."
if git push origin main; then
    print_success "Code pushed to GitHub successfully!"
else
    print_error "Failed to push to GitHub. Please check your credentials and try again."
    exit 1
fi

# Step 2: Environment Setup
echo ""
print_status "Step 2: Environment Setup"
echo "--------------------------------"

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    print_warning "Backend .env file not found. Creating from template..."
    if [ -f "backend/env.example" ]; then
        cp backend/env.example backend/.env
        print_success "Backend .env file created from template"
        print_warning "Please update backend/.env with your MongoDB URI and JWT secret"
    else
        print_error "Backend env.example not found. Please create backend/.env manually"
    fi
fi

if [ ! -f "frontend/.env.local" ]; then
    print_warning "Frontend .env.local file not found. Creating from template..."
    cat > frontend/.env.local << EOF
# Frontend Environment Variables
NEXT_PUBLIC_API_URL=http://localhost:5001/api
EOF
    print_success "Frontend .env.local file created"
    print_warning "Please update frontend/.env.local with your backend API URL"
fi

# Step 3: Deployment Instructions
echo ""
print_status "Step 3: Deployment Instructions"
echo "--------------------------------------"

echo ""
print_success "🎉 GitHub setup complete! Now follow these steps:"
echo ""

echo "🌐 Vercel Frontend Deployment:"
echo "1. Go to https://vercel.com and sign in with GitHub"
echo "2. Click 'New Project' and import your repository"
echo "3. Set Root Directory to: frontend"
echo "4. Add environment variable: NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api"
echo "5. Click 'Deploy'"
echo ""

echo "⚙️ Render Backend Deployment:"
echo "1. Go to https://render.com and sign up with GitHub"
echo "2. Click 'New +' → 'Web Service'"
echo "3. Connect your repository"
echo "4. Set Root Directory to: backend"
echo "5. Set Start Command to: npm start"
echo "6. Add environment variables:"
echo "   - NODE_ENV=production"
echo "   - PORT=10000"
echo "   - MONGODB_URI=your_mongodb_atlas_connection_string"
echo "   - JWT_SECRET=your_jwt_secret"
echo "   - JWT_EXPIRE=30d"
echo "7. Click 'Create Web Service'"
echo ""

echo "🗄️ MongoDB Atlas Setup:"
echo "1. Follow the guide in docs/MONGODB_ATLAS_SETUP.md"
echo "2. Create a free M0 cluster"
echo "3. Set up database user and network access"
echo "4. Get your connection string"
echo "5. Update the MONGODB_URI in Render"
echo ""

echo "🔗 Update Frontend API URL:"
echo "1. Once backend is deployed on Render, copy the URL"
echo "2. Update NEXT_PUBLIC_API_URL in Vercel"
echo "3. Redeploy frontend"
echo ""

echo "📚 For detailed instructions, see: docs/DEPLOYMENT_COMPLETE.md"
echo ""

print_success "Deployment script completed successfully!"
print_status "Your project is now ready for deployment to Vercel and Render!"
