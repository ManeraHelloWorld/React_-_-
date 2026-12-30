from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import FRONTEND_URL
from routers.auth import router as auth_router
from routers.hotels import router as hotels_router
from routers.tasks import router as tasks_router

app = FastAPI(
    title="Бронирование отелей",
    description="Каталог отелей, создание и отмена бронирований"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL] if FRONTEND_URL else [],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(hotels_router)
app.include_router(auth_router)
app.include_router(tasks_router)
