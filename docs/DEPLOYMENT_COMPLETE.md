# Complete Deployment Guide

## 🚀 Overview
This guide will help you deploy your Hotel Booking System to:
- **GitHub**: Source code repository
- **Vercel**: Frontend hosting
- **Render**: Backend hosting
- **MongoDB Atlas**: Database hosting

## 📁 1. GitHub Setup

### Step 1: Create GitHub Repository
1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon → "New repository"
3. Repository name: `hotel-booking-system`
4. Description: `Full-stack Hotel Booking & Management System`
5. Make it **Public** (for free Vercel deployment)
6. Don't initialize with README (we already have one)
7. Click "Create repository"

### Step 2: Push Code to GitHub
```bash
# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/hotel-booking-system.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 🌐 2. Vercel Frontend Deployment

### Step 1: Connect to Vercel
1. Go to [Vercel](https://vercel.com) and sign in with GitHub
2. Click "New Project"
3. Import your `hotel-booking-system` repository
4. Select the repository and click "Import"

### Step 2: Configure Frontend
1. **Framework Preset**: Next.js
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build` (auto-detected)
4. **Output Directory**: `.next` (auto-detected)
5. **Install Command**: `npm install` (auto-detected)

### Step 3: Environment Variables
Add these environment variables in Vercel:
```
NEXT_PUBLIC_API_URL=https://your-backend-name.onrender.com/api
```

### Step 4: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Your frontend will be available at: `https://your-project-name.vercel.app`

## ⚙️ 3. Render Backend Deployment

### Step 1: Create Render Account
1. Go to [Render](https://render.com) and sign up with GitHub
2. Click "New +" → "Web Service"

### Step 2: Connect Repository
1. Connect your GitHub account
2. Select the `hotel-booking-system` repository
3. Click "Connect"

### Step 3: Configure Backend Service
1. **Name**: `hotel-booking-backend` (or your preferred name)
2. **Environment**: `Node`
3. **Region**: Choose closest to your users
4. **Branch**: `main`
5. **Root Directory**: `backend`
6. **Build Command**: `npm install`
7. **Start Command**: `npm start`

### Step 4: Environment Variables
Add these environment variables in Render:
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel_booking?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=30d
```

### Step 5: Deploy
1. Click "Create Web Service"
2. Wait for deployment to complete
3. Your backend will be available at: `https://your-service-name.onrender.com`

## 🗄️ 4. MongoDB Atlas Setup

### Step 1: Create Cluster
1. Follow the guide in `MONGODB_ATLAS_SETUP.md`
2. Create a free M0 cluster
3. Set up database user and network access

### Step 2: Get Connection String
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` and `<dbname>`

### Step 3: Update Render Environment
1. Go back to Render dashboard
2. Update the `MONGODB_URI` environment variable
3. Redeploy if necessary

## 🔄 5. Update Frontend API URL

### Step 1: Update Vercel Environment
1. Go to Vercel dashboard
2. Update `NEXT_PUBLIC_API_URL` to your Render backend URL
3. Redeploy the frontend

### Step 2: Test the Connection
1. Visit your Vercel frontend URL
2. Try to register/login
3. Check if it connects to your Render backend

## 🧪 6. Testing Deployment

### Frontend Tests
- [ ] Landing page loads
- [ ] User registration works
- [ ] User login works
- [ ] Room listing displays
- [ ] Booking creation works
- [ ] Dashboard shows bookings

### Backend Tests
- [ ] Health check endpoint: `/health`
- [ ] Rooms endpoint: `/api/rooms`
- [ ] Auth endpoints: `/api/auth/*`
- [ ] Booking endpoints: `/api/bookings/*`

## 🚨 7. Troubleshooting

### Common Issues

#### Frontend Can't Connect to Backend
- Check `NEXT_PUBLIC_API_URL` in Vercel
- Verify backend is running on Render
- Check CORS settings in backend

#### Backend Database Connection Issues
- Verify MongoDB Atlas connection string
- Check network access settings
- Ensure database user has correct permissions

#### Build Failures
- Check package.json dependencies
- Verify Node.js version compatibility
- Check build logs for specific errors

### Debug Commands
```bash
# Check backend logs
# Go to Render dashboard → Logs

# Check frontend build logs
# Go to Vercel dashboard → Deployments → Build Logs

# Test backend locally
cd backend
npm start

# Test frontend locally
cd frontend
npm run dev
```

## 🔒 8. Security Considerations

### Environment Variables
- Never commit `.env` files
- Use strong JWT secrets
- Rotate database passwords regularly

### CORS Settings
- Restrict CORS origins in production
- Only allow necessary HTTP methods
- Validate request headers

### Database Security
- Use IP whitelisting for production
- Enable MongoDB Atlas security features
- Regular security audits

## 📊 9. Monitoring & Analytics

### Vercel Analytics
- Enable Vercel Analytics for frontend
- Monitor page performance
- Track user behavior

### Render Monitoring
- Monitor backend performance
- Set up alerts for downtime
- Track response times

### MongoDB Atlas
- Monitor database performance
- Set up alerts for connection issues
- Track query performance

## 🎉 10. Success Checklist

- [ ] Code pushed to GitHub
- [ ] Frontend deployed on Vercel
- [ ] Backend deployed on Render
- [ ] MongoDB Atlas connected
- [ ] Frontend connects to backend
- [ ] User registration works
- [ ] User login works
- [ ] Room booking works
- [ ] Dashboard displays correctly
- [ ] Admin functions work
- [ ] All tests pass

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review deployment logs
3. Verify environment variables
4. Test endpoints individually
5. Check network connectivity

## 🔗 Useful Links

- [GitHub](https://github.com)
- [Vercel](https://vercel.com)
- [Render](https://render.com)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
