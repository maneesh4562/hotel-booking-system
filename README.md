# Mini Hotel Booking & Management System

A full-stack web application for hotel room booking and management with user and admin roles.

## Features

### User Features
- Browse available hotel rooms
- Book rooms with check-in/check-out dates
- View and manage personal bookings
- Cancel existing bookings

### Admin Features
- Manage hotel rooms (add, update, remove)
- View all bookings across the system
- Basic analytics dashboard

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Node.js, Express.js, JWT authentication
- **Database**: MongoDB with Mongoose ODM
- **Deployment**: Vercel (Frontend), Render (Backend)

## Project Structure

```
Hotel_Booking/
├── frontend/          # Next.js React application
├── backend/           # Express.js Node.js server
├── docs/             # API documentation
└── README.md         # This file
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB database (local or MongoDB Atlas)
- Git

### Local Development
1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd hotel-booking-system
   ```

2. **Start the application**
   ```bash
   chmod +x start.sh
   ./start.sh
   ```

### Production Deployment
For production deployment, see the complete guide in [docs/DEPLOYMENT_COMPLETE.md](docs/DEPLOYMENT_COMPLETE.md)

**Quick Deployment Steps:**
1. **GitHub**: Push code to repository
2. **Vercel**: Deploy frontend (free tier)
3. **Render**: Deploy backend (free tier)
4. **MongoDB Atlas**: Set up cloud database (free tier)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Rooms
- `GET /api/rooms` - Get all available rooms
- `POST /api/rooms` - Add new room (Admin only)
- `PUT /api/rooms/:id` - Update room (Admin only)
- `DELETE /api/rooms/:id` - Delete room (Admin only)

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/user/:userId` - Get user's bookings
- `DELETE /api/bookings/:id` - Cancel booking

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## 🚀 Deployment

### Quick Deploy
This project is designed for easy deployment to popular platforms:

- **Frontend**: Deploy to Vercel with one click
- **Backend**: Deploy to Render with automatic deployments
- **Database**: Use MongoDB Atlas for cloud database

### Deployment Guides
- [Complete Deployment Guide](docs/DEPLOYMENT_COMPLETE.md)
- [MongoDB Atlas Setup](docs/MONGODB_ATLAS_SETUP.md)
- [Local Development Setup](docs/SETUP.md)

### Live Demo
Once deployed, your app will be available at:
- Frontend: `https://your-project.vercel.app`
- Backend: `https://your-service.onrender.com`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License
