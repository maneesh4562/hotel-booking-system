'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { Calendar, MapPin, Users, DollarSign, ArrowLeft, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import axios from 'axios'
import { format, addDays, differenceInDays } from 'date-fns'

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

interface BookingForm {
  checkIn: string
  checkOut: string
  guestName: string
  guestEmail: string
  specialRequests: string
}

export default function BookingPage() {
  const [room, setRoom] = useState<Room | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [totalPrice, setTotalPrice] = useState(0)
  const [duration, setDuration] = useState(0)
  const router = useRouter()
  const params = useParams()
  const roomId = params.roomId as string

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<BookingForm>()

  const checkIn = watch('checkIn')
  const checkOut = watch('checkOut')

  useEffect(() => {
    fetchRoom()
  }, [roomId])

  useEffect(() => {
    if (checkIn && checkOut && room) {
      const checkInDate = new Date(checkIn)
      const checkOutDate = new Date(checkOut)
      const days = differenceInDays(checkOutDate, checkInDate)
      setDuration(days)
      setTotalPrice(days * room.price)
    }
  }, [checkIn, checkOut, room])

  const fetchRoom = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/rooms/${roomId}`)
      setRoom(response.data.data.room)
    } catch (error) {
      console.error('Error fetching room:', error)
      toast.error('Failed to fetch room details')
      router.push('/')
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (data: BookingForm) => {
    // Check if user is logged in
    const token = localStorage.getItem('token')
    if (!token) {
      toast.error('Please log in to book a room')
      router.push('/login')
      return
    }

    setSubmitting(true)
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/bookings`, {
        roomId,
        ...data
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (response.data.success) {
        toast.success('Booking created successfully!')
        router.push('/dashboard')
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to create booking'
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  const getMinDate = () => {
    const tomorrow = addDays(new Date(), 1)
    return format(tomorrow, 'yyyy-MM-dd')
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      case 'tv':
        return <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
      case 'ac':
        return <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
      case 'mini fridge':
        return <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Room not found</p>
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
        </div>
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
            <Link
              href="/"
              className="btn-secondary flex items-center space-x-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Rooms</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Room Details */}
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Room Details</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">Room {room.number}</h3>
                    <p className="text-primary-600 font-medium">{room.type}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    room.status === 'available' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {room.status}
                  </span>
                </div>

                <p className="text-gray-600">{room.description}</p>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">{room.capacity} guest{room.capacity > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600">${room.price} per night</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Amenities:</h4>
                  <div className="flex flex-wrap gap-2">
                    {room.amenities.map((amenity, index) => (
                      <span key={index} className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                        {getAmenityIcon(amenity)}
                        <span>{amenity}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Summary */}
            {duration > 0 && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room rate per night:</span>
                    <span className="font-medium">${room.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium">{duration} night{duration > 1 ? 's' : ''}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Price:</span>
                      <span className="text-primary-600">${totalPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Book This Room</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label htmlFor="checkIn" className="form-label">
                    Check-in Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="checkIn"
                      type="date"
                      {...register('checkIn', {
                        required: 'Check-in date is required'
                      })}
                      min={getMinDate()}
                      className="input pl-10"
                    />
                  </div>
                  {errors.checkIn && (
                    <p className="form-error">{errors.checkIn.message}</p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="checkOut" className="form-label">
                    Check-out Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      id="checkOut"
                      type="date"
                      {...register('checkOut', {
                        required: 'Check-out date is required',
                        validate: value => {
                          if (!checkIn) return 'Please select check-in date first'
                          return new Date(value) > new Date(checkIn) || 'Check-out must be after check-in'
                        }
                      })}
                      min={checkIn ? addDays(new Date(checkIn), 1).toISOString().split('T')[0] : undefined}
                      className="input pl-10"
                    />
                  </div>
                  {errors.checkOut && (
                    <p className="form-error">{errors.checkOut.message}</p>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="guestName" className="form-label">
                  Guest Name
                </label>
                <input
                  id="guestName"
                  type="text"
                  {...register('guestName', {
                    required: 'Guest name is required',
                    minLength: {
                      value: 2,
                      message: 'Name must be at least 2 characters'
                    }
                  })}
                  className="input"
                  placeholder="Enter guest name"
                />
                {errors.guestName && (
                  <p className="form-error">{errors.guestName.message}</p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="guestEmail" className="form-label">
                  Guest Email
                </label>
                <input
                  id="guestEmail"
                  type="email"
                  {...register('guestEmail', {
                    required: 'Guest email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="input"
                  placeholder="Enter guest email"
                />
                {errors.guestEmail && (
                  <p className="form-error">{errors.guestEmail.message}</p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests" className="form-label">
                  Special Requests (Optional)
                </label>
                <textarea
                  id="specialRequests"
                  rows={3}
                  {...register('specialRequests')}
                  className="input"
                  placeholder="Any special requests or preferences?"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || room.status !== 'available'}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Creating Booking...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <CheckCircle className="w-5 h-5" />
                    <span>Confirm Booking</span>
                  </div>
                )}
              </button>

              {room.status !== 'available' && (
                <p className="text-red-600 text-sm text-center">
                  This room is not available for booking
                </p>
              )}
            </form>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Important Information:</p>
                  <ul className="mt-2 space-y-1">
                    <li>• Check-in time: 3:00 PM</li>
                    <li>• Check-out time: 11:00 AM</li>
                    <li>• Cancellation policy: Free cancellation up to 24 hours before check-in</li>
                    <li>• Payment will be processed upon arrival</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
