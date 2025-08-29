'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, MapPin, Star, Users, Wifi, Tv, Snowflake, Coffee } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import axios from 'axios'

interface Room {
  _id: string
  number: string
  type: string
  price: number
  status: string
  capacity: number
  amenities: string[]
  description: string
}

export default function HomePage() {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const router = useRouter()

  useEffect(() => {
    fetchRooms()
  }, [])

  const fetchRooms = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/rooms`)
      setRooms(response.data.data.rooms)
    } catch (error) {
      console.error('Error fetching rooms:', error)
      toast.error('Failed to fetch rooms')
    } finally {
      setLoading(false)
    }
  }

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         room.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = !selectedType || room.type === selectedType
    
    const matchesPrice = (!priceRange.min || room.price >= Number(priceRange.min)) &&
                        (!priceRange.max || room.price <= Number(priceRange.max))
    
    return matchesSearch && matchesType && matchesPrice
  })

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="w-4 h-4" />
      case 'tv':
        return <Tv className="w-4 h-4" />
      case 'ac':
        return <Snowflake className="w-4 h-4" />
      case 'mini fridge':
        return <Coffee className="w-4 h-4" />
      default:
        return <Star className="w-4 h-4" />
    }
  }

  const handleBookNow = (roomId: string) => {
    router.push(`/booking/${roomId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <MapPin className="w-8 h-8 text-primary-600" />
              <h1 className="ml-2 text-2xl font-bold text-gray-900">Hotel Booking</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/login')}
                className="btn-secondary"
              >
                Login
              </button>
              <button
                onClick={() => router.push('/register')}
                className="btn-primary"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Find Your Perfect Stay
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Discover comfortable rooms and exceptional service at competitive prices
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>

            {/* Room Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="input"
            >
              <option value="">All Types</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Suite">Suite</option>
            </select>

            {/* Price Range */}
            <div className="flex space-x-2">
              <input
                type="number"
                placeholder="Min Price"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                className="input"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                className="input"
              />
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedType('')
                setPriceRange({ min: '', max: '' })
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Available Rooms ({filteredRooms.length})
          </h3>
          
          {filteredRooms.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No rooms found matching your criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room) => (
                <div key={room._id} className="card hover:shadow-lg transition-shadow duration-200">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">Room {room.number}</h4>
                      <p className="text-primary-600 font-medium">{room.type}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      room.status === 'available' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {room.status}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{room.description}</p>

                  <div className="flex items-center mb-4">
                    <Users className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-600">{room.capacity} guest{room.capacity > 1 ? 's' : ''}</span>
                  </div>

                  <div className="mb-4">
                    <p className="text-2xl font-bold text-primary-600">${room.price}</p>
                    <p className="text-sm text-gray-500">per night</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
                    <div className="flex flex-wrap gap-2">
                      {room.amenities.slice(0, 4).map((amenity, index) => (
                        <span key={index} className="flex items-center text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                          {getAmenityIcon(amenity)}
                          <span className="ml-1">{amenity}</span>
                        </span>
                      ))}
                      {room.amenities.length > 4 && (
                        <span className="text-xs text-gray-500">+{room.amenities.length - 4} more</span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookNow(room._id)}
                    disabled={room.status !== 'available'}
                    className={`w-full btn ${
                      room.status === 'available'
                        ? 'btn-primary'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {room.status === 'available' ? 'Book Now' : 'Not Available'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
