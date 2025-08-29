# Deployment Guide

This guide covers deploying both the backend and frontend applications to production environments.

## Backend Deployment (Render)

### Prerequisites
- GitHub repository with your code
- Render account (free tier available)

### Steps

1. **Prepare Environment Variables**
   Create a `.env` file with production values:
   ```env
   MONGODB_URI=your_production_mongodb_uri
   JWT_SECRET=your_production_jwt_secret
   PORT=10000
   NODE_ENV=production
   CORS_ORIGIN=https://your-frontend-domain.com
   ```

2. **Deploy to Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Name**: `hotel-booking-backend`
     - **Root Directory**: `backend`
     - **Runtime**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Environment Variables**: Add all from your `.env` file

3. **Database Setup**
   - Use MongoDB Atlas for production database
   - Create a cluster and get connection string
   - Update `MONGODB_URI` in Render environment variables

4. **Domain Configuration**
   - Render will provide a URL like: `https://your-app.onrender.com`
   - Update your frontend environment variables with this URL

## Frontend Deployment (Vercel)

### Prerequisites
- GitHub repository with your code
- Vercel account (free tier available)

### Steps

1. **Prepare Environment Variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend-url.onrender.com/api
   ```

2. **Deploy to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository
   - Configure the project:
     - **Framework Preset**: Next.js
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `.next`
     - **Install Command**: `npm install`

3. **Environment Variables**
   - Add `NEXT_PUBLIC_API_URL` in Vercel project settings
   - Set it to your backend URL

4. **Custom Domain (Optional)**
   - Add your custom domain in Vercel project settings
   - Configure DNS records as instructed

## Alternative Deployment Options

### Backend Alternatives

#### Heroku
```bash
# Install Heroku CLI
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
git push heroku main
```

#### Railway
- Similar to Render, very easy deployment
- Good for Node.js applications

#### AWS EC2
- More control but complex setup
- Good for production workloads

### Frontend Alternatives

#### Netlify
- Similar to Vercel
- Good for static sites and React apps

#### AWS S3 + CloudFront
- Static hosting with CDN
- Cost-effective for high traffic

## Production Checklist

### Backend
- [ ] Environment variables configured
- [ ] Database connection secured
- [ ] CORS origins restricted
- [ ] Rate limiting enabled
- [ ] Logging configured
- [ ] Error handling production-ready
- [ ] SSL/TLS enabled
- [ ] Health check endpoint working

### Frontend
- [ ] API URL configured
- [ ] Build process working
- [ ] Environment variables set
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking (if needed)
- [ ] Error boundaries implemented
- [ ] Loading states handled

### Security
- [ ] JWT secrets are strong and unique
- [ ] Database credentials secured
- [ ] API endpoints protected
- [ ] CORS properly configured
- [ ] Input validation working
- [ ] Rate limiting active

## Monitoring & Maintenance

### Backend Monitoring
- Use Render's built-in monitoring
- Set up alerts for errors
- Monitor response times
- Track API usage

### Frontend Monitoring
- Vercel Analytics
- Error tracking (Sentry, LogRocket)
- Performance monitoring
- User behavior analytics

### Database Monitoring
- MongoDB Atlas monitoring
- Connection pool monitoring
- Query performance
- Storage usage

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check `CORS_ORIGIN` in backend
   - Ensure frontend URL is included

2. **Database Connection Issues**
   - Verify MongoDB URI
   - Check network access
   - Ensure database is running

3. **Build Failures**
   - Check Node.js version compatibility
   - Verify all dependencies in package.json
   - Check build scripts

4. **Environment Variables**
   - Ensure all required variables are set
   - Check variable names match exactly
   - Restart services after changes

### Support Resources
- [Render Documentation](https://render.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

## Cost Estimation

### Free Tier (Development)
- **Backend**: Render free tier (sleeps after inactivity)
- **Frontend**: Vercel free tier (unlimited)
- **Database**: MongoDB Atlas free tier (512MB)

### Production (Low Traffic)
- **Backend**: Render $7/month
- **Frontend**: Vercel $20/month
- **Database**: MongoDB Atlas $9/month
- **Total**: ~$36/month

### Production (High Traffic)
- **Backend**: Render $25/month
- **Frontend**: Vercel Pro $20/month
- **Database**: MongoDB Atlas $57/month
- **Total**: ~$102/month

## Performance Optimization

### Backend
- Enable compression
- Implement caching
- Use database indexes
- Optimize database queries

### Frontend
- Enable Next.js optimizations
- Implement lazy loading
- Use image optimization
- Enable service workers

### Database
- Proper indexing
- Connection pooling
- Query optimization
- Regular maintenance
