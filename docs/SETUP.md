# Setup Guide

This guide will help you set up the Hotel Booking System locally for development.

## Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**
- **npm** or **yarn**

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd Hotel_Booking
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp env.example .env

# Edit .env file with your configuration
# MONGODB_URI=mongodb://localhost:27017/hotel_booking
# JWT_SECRET=your_super_secret_jwt_key_here
# PORT=5000
# NODE_ENV=development

# Seed the database with sample data
npm run seed

# Start the development server
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# Start the development server
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## Detailed Setup

### Backend Configuration

#### Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/hotel_booking

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Server Configuration
PORT=5000
NODE_ENV=development

# Optional: For production
# CORS_ORIGIN=https://yourdomain.com
```

#### Database Setup

**Option 1: Local MongoDB**

1. Install MongoDB locally
2. Start MongoDB service
3. Create database: `hotel_booking`

**Option 2: MongoDB Atlas (Recommended for production)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

#### Seed Data

The seed script creates:
- Admin user: `admin@hotel.com` / `admin123`
- Regular user: `user@example.com` / `user123`
- 6 sample rooms (Single, Double, Suite)

```bash
cd backend
npm run seed
```

### Frontend Configuration

#### Environment Variables

Create a `.env.local` file in the `frontend` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

#### Build Configuration

The frontend is configured with:
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- React Hook Form
- Axios for API calls
- Lucide React for icons

### API Endpoints

#### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

#### Rooms
- `GET /api/rooms` - Get all rooms (with filtering)
- `GET /api/rooms/:id` - Get single room
- `POST /api/rooms` - Create room (Admin only)
- `PUT /api/rooms/:id` - Update room (Admin only)
- `DELETE /api/rooms/:id` - Delete room (Admin only)

#### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/:userId` - Get user's bookings
- `GET /api/bookings` - Get all bookings (Admin only)
- `GET /api/bookings/:id` - Get single booking
- `DELETE /api/bookings/:id` - Cancel booking
- `GET /api/bookings/analytics/overview` - Analytics (Admin only)

## Development Workflow

### 1. Start Both Services

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 2. Database Changes

If you modify the database schema:

```bash
cd backend
npm run seed  # This will clear and recreate data
```

### 3. API Testing

Use the provided Postman collection:
- Import `docs/Hotel_Booking_API.postman_collection.json`
- Set `base_url` variable to `http://localhost:5000/api`
- Use the authentication endpoints to get a token
- Set `auth_token` variable with the received token

### 4. Frontend Development

The frontend includes:
- Responsive design with Tailwind CSS
- Form validation with React Hook Form
- Toast notifications with react-hot-toast
- Protected routes for authenticated users
- Role-based access control (User vs Admin)

## Testing

### Backend Tests

```bash
cd backend
npm test
```

Tests cover:
- User registration
- User login
- Authentication middleware
- API endpoints

### Frontend Testing

```bash
cd frontend
npm run build  # Check for build errors
npm run lint   # Check for linting errors
```

## Project Structure

```
Hotel_Booking/
├── backend/                 # Express.js API server
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API route handlers
│   ├── middleware/         # Authentication & validation
│   ├── scripts/            # Database seeding
│   ├── tests/              # Unit tests
│   └── server.js           # Main server file
├── frontend/               # Next.js React application
│   ├── app/                # App Router pages
│   ├── components/         # Reusable components
│   └── globals.css         # Global styles
├── docs/                   # Documentation
│   ├── API collection
│   ├── Setup guide
│   └── Deployment guide
└── README.md               # Project overview
```

## Common Issues & Solutions

### 1. MongoDB Connection Error

**Error**: `MongoDB connection error: ECONNREFUSED`

**Solution**:
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB port (default: 27017)

### 2. Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
- Change PORT in `.env` file
- Kill process using the port: `lsof -ti:5000 | xargs kill -9`

### 3. Frontend Build Errors

**Error**: TypeScript compilation errors

**Solution**:
- Check TypeScript version compatibility
- Ensure all dependencies are installed
- Run `npm run lint` to identify issues

### 4. CORS Errors

**Error**: `Access to fetch at 'http://localhost:5000/api' from origin 'http://localhost:3000' has been blocked by CORS policy`

**Solution**:
- Backend CORS is configured for development
- Check if backend is running
- Verify API URL in frontend `.env.local`

### 5. JWT Token Issues

**Error**: `Not authorized to access this route`

**Solution**:
- Ensure user is logged in
- Check token in localStorage
- Verify token hasn't expired
- Check user role permissions

## Performance Tips

### Backend
- Use database indexes for frequently queried fields
- Implement pagination for large datasets
- Add request rate limiting
- Use compression middleware

### Frontend
- Implement lazy loading for components
- Use React.memo for expensive components
- Optimize images and assets
- Enable Next.js optimizations

## Security Considerations

### Development
- Use strong JWT secrets
- Validate all input data
- Implement proper error handling
- Use HTTPS in production

### Production
- Set `NODE_ENV=production`
- Use environment variables for secrets
- Implement rate limiting
- Add security headers
- Regular dependency updates

## Next Steps

After setting up locally:

1. **Customize the application**
   - Modify room types and amenities
   - Add new features
   - Customize the UI design

2. **Add more features**
   - Payment integration
   - Email notifications
   - Room images
   - User reviews

3. **Deploy to production**
   - Follow the deployment guide
   - Set up monitoring
   - Configure CI/CD

4. **Contribute to the project**
   - Report issues
   - Submit pull requests
   - Improve documentation

## Support

If you encounter issues:

1. Check this setup guide
2. Review the error logs
3. Check the troubleshooting section
4. Open an issue on GitHub
5. Check the deployment guide for production issues

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hook Form Documentation](https://react-hook-form.com/)
