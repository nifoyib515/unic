from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import secrets

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

USERS = {
    "admin": "admin123",
    "demo": "demo123",
    "user": "user123",
}

active_tokens: dict[str, str] = {}


class LoginRequest(BaseModel):
    username: str
    password: str


class LogoutRequest(BaseModel):
    token: str


@app.post("/api/login")
def login(body: LoginRequest):
    stored = USERS.get(body.username)
    if not stored or stored != body.password:
        raise HTTPException(status_code=401, detail="Неверный логин или пароль")
    token = secrets.token_hex(32)
    active_tokens[token] = body.username
    return {"token": token, "username": body.username}


@app.post("/api/logout")
def logout(body: LogoutRequest):
    active_tokens.pop(body.token, None)
    return {"ok": True}


@app.get("/api/me")
def me(token: str = ""):
    username = active_tokens.get(token)
    if not username:
        raise HTTPException(status_code=401, detail="Не авторизован")
    return {"username": username}


@app.get("/api/health")
def health():
    return {"ok": True}
