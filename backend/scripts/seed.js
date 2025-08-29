const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Room = require('../models/Room');

// Sample rooms data
const sampleRooms = [
  {
    number: '101',
    type: 'Single',
    price: 80,
    capacity: 1,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom'],
    description: 'Comfortable single room with modern amenities'
  },
  {
    number: '102',
    type: 'Single',
    price: 80,
    capacity: 1,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom'],
    description: 'Cozy single room with city view'
  },
  {
    number: '201',
    type: 'Double',
    price: 120,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom', 'Mini Fridge'],
    description: 'Spacious double room perfect for couples'
  },
  {
    number: '202',
    type: 'Double',
    price: 120,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom', 'Mini Fridge'],
    description: 'Modern double room with balcony'
  },
  {
    number: '301',
    type: 'Suite',
    price: 200,
    capacity: 4,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom', 'Mini Fridge', 'Kitchen', 'Living Room'],
    description: 'Luxury suite with separate living area and kitchen'
  },
  {
    number: '302',
    type: 'Suite',
    price: 200,
    capacity: 4,
    amenities: ['WiFi', 'TV', 'AC', 'Private Bathroom', 'Mini Fridge', 'Kitchen', 'Living Room', 'Balcony'],
    description: 'Premium suite with panoramic city views'
  }
];

// Admin user data
const adminUser = {
  name: 'Admin User',
  email: 'admin@hotel.com',
  password: 'admin123',
  role: 'admin'
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Room.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash(adminUser.password, 12);
    const admin = await User.create({
      ...adminUser,
      password: hashedPassword
    });
    console.log('Admin user created:', admin.email);

    // Create sample rooms
    const rooms = await Room.create(sampleRooms);
    console.log(`${rooms.length} sample rooms created`);

    // Create a regular user for testing
    const regularUser = await User.create({
      name: 'John Doe',
      email: 'user@example.com',
      password: await bcrypt.hash('user123', 12),
      role: 'user'
    });
    console.log('Regular user created:', regularUser.email);

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('Admin:', adminUser.email, '/', adminUser.password);
    console.log('User:', regularUser.email, '/ user123');
    console.log('\n🏨 Sample rooms created with various types and prices');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seed function
seedDatabase();
