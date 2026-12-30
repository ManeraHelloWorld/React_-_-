from datetime import date

from pydantic import BaseModel, Field


class Hotel(BaseModel):
    id: int
    name: str
    city: str
    country: str
    rating: float
    price: int
    image: str
    photos: list[str]
    description: str
    amenities: list[str]
    max_guests: int


class BookingCreate(BaseModel):
    hotel_id: int = Field(strict=True)
    check_in: date
    check_out: date
    guests: int = Field(strict=True)


class Booking(BookingCreate):
    id: int
    hotel: Hotel
    total: int


class SavedBooking(Booking):
    username: str
