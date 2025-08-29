# 🚀 Deployment Checklist

## ✅ Pre-Deployment Checklist

- [ ] Code is working locally
- [ ] All tests pass
- [ ] Environment variables are configured
- [ ] Git repository is set up
- [ ] Code is committed and pushed to GitHub

## 🌐 GitHub Setup

- [ ] Create new repository on GitHub
- [ ] Repository name: `hotel-booking-system`
- [ ] Make repository public
- [ ] Add remote origin: `git remote add origin https://github.com/YOUR_USERNAME/hotel-booking-system.git`
- [ ] Push code: `git push -u origin main`

## 🗄️ MongoDB Atlas Setup

- [ ] Create MongoDB Atlas account
- [ ] Create free M0 cluster
- [ ] Set up database user (username + password)
- [ ] Configure network access (allow from anywhere for now)
- [ ] Get connection string
- [ ] Test connection string locally

## ⚙️ Render Backend Deployment

- [ ] Sign up for Render with GitHub
- [ ] Create new Web Service
- [ ] Connect to your GitHub repository
- [ ] Configure settings:
  - [ ] Name: `hotel-booking-backend`
  - [ ] Root Directory: `backend`
  - [ ] Build Command: `npm install`
  - [ ] Start Command: `npm start`
- [ ] Add environment variables:
  - [ ] `NODE_ENV=production`
  - [ ] `PORT=10000`
  - [ ] `MONGODB_URI=your_mongodb_atlas_connection_string`
  - [ ] `JWT_SECRET=your_super_secret_jwt_key`
  - [ ] `JWT_EXPIRE=30d`
- [ ] Deploy and wait for success
- [ ] Copy the backend URL (e.g., `https://your-service.onrender.com`)

## 🌐 Vercel Frontend Deployment

- [ ] Sign up for Vercel with GitHub
- [ ] Import your GitHub repository
- [ ] Configure settings:
  - [ ] Framework Preset: Next.js
  - [ ] Root Directory: `frontend`
  - [ ] Build Command: `npm run build` (auto-detected)
  - [ ] Output Directory: `.next` (auto-detected)
- [ ] Add environment variable:
  - [ ] `NEXT_PUBLIC_API_URL=https://your-backend-name.onrender.com/api`
- [ ] Deploy and wait for success
- [ ] Copy the frontend URL (e.g., `https://your-project.vercel.app`)

## 🧪 Post-Deployment Testing

- [ ] Frontend loads without errors
- [ ] User registration works
- [ ] User login works
- [ ] Room listing displays
- [ ] Room booking works
- [ ] User dashboard shows bookings
- [ ] Admin dashboard works (if admin user exists)
- [ ] Backend health check: `/health`
- [ ] API endpoints respond correctly

## 🔒 Security Checklist

- [ ] JWT secret is strong and unique
- [ ] MongoDB password is strong
- [ ] Environment variables are not exposed
- [ ] CORS is properly configured
- [ ] Input validation is working
- [ ] Authentication middleware is active

## 📊 Monitoring Setup

- [ ] Vercel Analytics enabled (optional)
- [ ] Render monitoring active
- [ ] MongoDB Atlas alerts configured
- [ ] Error logging is working

## 🎯 Final Steps

- [ ] Update README with live URLs
- [ ] Test all user flows
- [ ] Share the application with others
- [ ] Monitor for any issues
- [ ] Set up regular backups (if needed)

## 🆘 Troubleshooting

If you encounter issues:

1. **Check deployment logs** in Vercel and Render dashboards
2. **Verify environment variables** are set correctly
3. **Test endpoints individually** using Postman or curl
4. **Check MongoDB Atlas** connection and permissions
5. **Review the detailed deployment guide**: `docs/DEPLOYMENT_COMPLETE.md`

## 🔗 Useful Commands

```bash
# Check deployment status
git status
git log --oneline -5

# Test backend locally
cd backend && npm start

# Test frontend locally
cd frontend && npm run dev

# Run deployment script
./deploy.sh
```

## 📞 Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)

---

**🎉 Congratulations!** Once you complete this checklist, your Hotel Booking System will be live on the internet!
