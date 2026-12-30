export interface LoginData {
  username: string
  password: string
}

export interface Token {
  access_token: string
}

export interface User {
  username: string
}

export interface Hotel {
  id: number
  name: string
  city: string
  country: string
  rating: number
  price: number
  image: string
  photos: string[]
  description: string
  amenities: string[]
  max_guests: number
}

export interface Trip {
  check_in: string
  check_out: string
  guests: number
}

export interface BookingCreate extends Trip {
  hotel_id: number
}

export interface Booking extends BookingCreate {
  id: number
  hotel: Hotel
  total: number
}
