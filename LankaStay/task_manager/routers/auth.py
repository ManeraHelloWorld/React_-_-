import os
import secrets
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel

router = APIRouter(prefix="/auth", tags=["auth"])
bearer = HTTPBearer(auto_error=False)

USERNAME = "student"
PASSWORD = "123456"
SECRET = os.getenv("JWT_SECRET") or secrets.token_hex(32)


class LoginData(BaseModel):
    username: str
    password: str


class Token(BaseModel):
    access_token: str


class User(BaseModel):
    username: str


@router.post("/login")
def login(data: LoginData) -> Token:
    if data.username != USERNAME or data.password != PASSWORD:
        raise HTTPException(401, "Неверный логин или пароль")

    expires = datetime.now(timezone.utc) + timedelta(hours=1)
    token = jwt.encode({"sub": USERNAME, "exp": expires}, SECRET, algorithm="HS256")
    return Token(access_token=token)


def current_user(auth: HTTPAuthorizationCredentials | None = Depends(bearer)) -> User:
    if auth is None:
        raise HTTPException(401, "Сначала войдите")

    try:
        data = jwt.decode(auth.credentials, SECRET, algorithms=["HS256"],
                          options={"require": ["sub", "exp"]})
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Войдите заново")

    if data["sub"] != USERNAME:
        raise HTTPException(401, "Пользователь не найден")
    return User(username=USERNAME)


@router.get("/me")
def get_me(user: User = Depends(current_user)) -> User:
    return user
