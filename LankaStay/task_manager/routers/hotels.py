import json
from datetime import date
from itertools import count
from pathlib import Path

from fastapi import APIRouter, Depends, HTTPException

from models.hotel import Booking, BookingCreate, Hotel, SavedBooking
from routers.auth import User, current_user

router = APIRouter()

path = Path(__file__).resolve().parent.parent / "hotels.json"
hotels = [Hotel(**item) for item in json.loads(path.read_text(encoding="utf-8"))]
bookings: list[SavedBooking] = []
booking_ids = count(1)


def is_free(hotel_id: int, check_in: date, check_out: date) -> bool:
    for item in bookings:
        if item.hotel_id == hotel_id and check_in < item.check_out and check_out > item.check_in:
            return False
    return True


@router.get("/hotels/", tags=["Отели"])
async def get_hotels(check_in: date | None = None, check_out: date | None = None) -> list[Hotel]:
    if check_in is None and check_out is None:
        return hotels
    if not check_in or not check_out or check_in < date.today() or check_out <= check_in:
        raise HTTPException(422, "Проверьте даты заезда и выезда")
    return [hotel for hotel in hotels if is_free(hotel.id, check_in, check_out)]


@router.get("/hotels/{hotel_id}", tags=["Отели"])
def get_hotel(hotel_id: int) -> Hotel:
    for hotel in hotels:
        if hotel.id == hotel_id:
            return hotel
    raise HTTPException(404, "Отель не найден")


@router.get("/bookings/", tags=["Бронирования"])
async def get_bookings(user: User = Depends(current_user)) -> list[Booking]:
    return [item for item in bookings if item.username == user.username]


@router.post("/bookings/", status_code=201, tags=["Бронирования"])
async def create_booking(data: BookingCreate, user: User = Depends(current_user)) -> Booking:
    hotel = get_hotel(data.hotel_id)
    if data.check_in < date.today():
        raise HTTPException(422, "Дата заезда уже прошла")
    if data.check_out <= data.check_in:
        raise HTTPException(422, "Выезд должен быть позже заезда")
    if data.guests < 1 or data.guests > hotel.max_guests:
        raise HTTPException(422, f"Укажите число гостей от 1 до {hotel.max_guests}")

    if not is_free(hotel.id, data.check_in, data.check_out):
        raise HTTPException(409, "Номер на эти даты уже занят. Выберите другие даты.")

    nights = (data.check_out - data.check_in).days
    booking = SavedBooking(
        **data.model_dump(),
        id=next(booking_ids),
        username=user.username,
        hotel=hotel,
        total=hotel.price * nights,
    )
    bookings.append(booking)
    return booking


@router.delete("/bookings/{booking_id}", tags=["Бронирования"])
async def cancel_booking(booking_id: int, user: User = Depends(current_user)) -> Booking:
    for item in bookings:
        if item.id == booking_id and item.username == user.username:
            bookings.remove(item)
            return item
    raise HTTPException(404, "Бронирование не найдено")
