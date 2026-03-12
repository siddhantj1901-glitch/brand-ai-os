import sqlite3
import os
from database.schema import CREATE_TABLES_SQL
from config import DATABASE_URL
from utils.logger import get_logger

logger = get_logger("database")


def get_connection() -> sqlite3.Connection:
    os.makedirs(os.path.dirname(DATABASE_URL) if os.path.dirname(DATABASE_URL) else ".", exist_ok=True)
    conn = sqlite3.connect(DATABASE_URL)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    logger.info("Initializing database...")
    conn = get_connection()
    try:
        for statement in CREATE_TABLES_SQL.strip().split(";"):
            stmt = statement.strip()
            if stmt:
                conn.execute(stmt)
        conn.commit()
        logger.info("Database initialized successfully.")
    finally:
        conn.close()


def insert_row(table: str, data: dict) -> int:
    conn = get_connection()
    try:
        cols = ", ".join(data.keys())
        placeholders = ", ".join(["?" for _ in data])
        sql = f"INSERT INTO {table} ({cols}) VALUES ({placeholders})"
        cur = conn.execute(sql, list(data.values()))
        conn.commit()
        return cur.lastrowid
    finally:
        conn.close()


def fetch_all(table: str) -> list:
    conn = get_connection()
    try:
        cur = conn.execute(f"SELECT * FROM {table} ORDER BY id DESC")
        return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def fetch_latest(table: str, limit: int = 1) -> list:
    conn = get_connection()
    try:
        cur = conn.execute(f"SELECT * FROM {table} ORDER BY created_at DESC LIMIT ?", (limit,))
        return [dict(row) for row in cur.fetchall()]
    finally:
        conn.close()


def clear_table(table: str):
    conn = get_connection()
    try:
        conn.execute(f"DELETE FROM {table}")
        conn.commit()
    finally:
        conn.close()
