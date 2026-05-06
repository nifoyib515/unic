import os, secrets, asyncio
import bcrypt
import psycopg2
from psycopg2.extras import RealDictCursor
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel

CLEANUP_INTERVAL = 3600  # каждый час

async def cleanup_loop():
    while True:
        await asyncio.sleep(CLEANUP_INTERVAL)
        try:
            with db() as conn, conn.cursor() as cur:
                cur.execute("DELETE FROM sessions WHERE expires_at <= now()")
                deleted = cur.rowcount
                conn.commit()
            if deleted:
                print(f"[cleanup] удалено {deleted} просроченных сессий")
        except Exception as e:
            print(f"[cleanup] ошибка: {e}")

@asynccontextmanager
async def lifespan(app):
    task = asyncio.create_task(cleanup_loop())
    yield
    task.cancel()

app = FastAPI(lifespan=lifespan)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])
bearer = HTTPBearer(auto_error=False)

def db():
    return psycopg2.connect(os.environ["DATABASE_URL"], cursor_factory=RealDictCursor)

def hash_pw(pw: str) -> str:
    return bcrypt.hashpw(pw.encode(), bcrypt.gensalt()).decode()

def check_pw(pw: str, hashed: str) -> bool:
    return bcrypt.checkpw(pw.encode(), hashed.encode())

def get_user(creds: HTTPAuthorizationCredentials = Depends(bearer)):
    if not creds:
        raise HTTPException(401, "Не авторизован")
    with db() as conn, conn.cursor() as cur:
        cur.execute(
            "SELECT user_id FROM sessions WHERE token=%s AND expires_at > now()",
            (creds.credentials,)
        )
        row = cur.fetchone()
    if not row:
        raise HTTPException(401, "Сессия истекла")
    return row["user_id"]


class AuthBody(BaseModel):
    username: str
    password: str


@app.post("/api/register")
def register(b: AuthBody):
    try:
        with db() as conn, conn.cursor() as cur:
            cur.execute(
                "INSERT INTO users (username, password_hash) VALUES (%s, %s) RETURNING id, username",
                (b.username.strip(), hash_pw(b.password))
            )
            user = cur.fetchone()
            token = secrets.token_hex(32)
            cur.execute(
                "INSERT INTO sessions (token, user_id, expires_at) VALUES (%s, %s, now() + INTERVAL '7 days')",
                (token, user["id"])
            )
            conn.commit()
        return {"token": token, "username": user["username"]}
    except psycopg2.errors.UniqueViolation:
        raise HTTPException(400, "Логин занят")


@app.post("/api/login")
def login(b: AuthBody):
    with db() as conn, conn.cursor() as cur:
        cur.execute("SELECT id, username, password_hash FROM users WHERE username=%s", (b.username.strip(),))
        user = cur.fetchone()
    if not user or not check_pw(b.password, user["password_hash"]):
        raise HTTPException(401, "Неверный логин или пароль")
    token = secrets.token_hex(32)
    with db() as conn, conn.cursor() as cur:
        cur.execute(
            "INSERT INTO sessions (token, user_id, expires_at) VALUES (%s, %s, now() + INTERVAL '7 days')",
            (token, user["id"])
        )
        conn.commit()
    return {"token": token, "username": user["username"]}


@app.post("/api/logout")
def logout(creds: HTTPAuthorizationCredentials = Depends(bearer)):
    if creds:
        with db() as conn, conn.cursor() as cur:
            cur.execute("DELETE FROM sessions WHERE token=%s", (creds.credentials,))
            conn.commit()
    return {"ok": True}


@app.get("/api/me")
def me(user_id: int = Depends(get_user)):
    with db() as conn, conn.cursor() as cur:
        cur.execute("SELECT username FROM users WHERE id=%s", (user_id,))
        return cur.fetchone()
