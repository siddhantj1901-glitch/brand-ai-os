import os
from dotenv import load_dotenv

load_dotenv()

ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY", "")
DATABASE_URL = os.getenv("DATABASE_URL", "/tmp/brand_os.db" if os.getenv("RAILWAY_ENVIRONMENT") else "./database/brand_os.db")
APP_HOST = os.getenv("APP_HOST", "0.0.0.0")
APP_PORT = int(os.getenv("APP_PORT", "8000"))

GOOGLE_SHEET_ID = os.getenv("GOOGLE_SHEET_ID", "")
REDDIT_USER_AGENT = os.getenv("REDDIT_USER_AGENT", "BrandAIOS/1.0 (sandal brand intelligence tool)")
TRENDS_GEO = os.getenv("TRENDS_GEO", "IN")

BRAND_CONTEXT = {
    "category": "comfort sandals",
    "market": "India",
    "channel": "D2C",
    "price_band": {"min": 799, "max": 1999},
    "target_audience": "urban professionals aged 20-35",
    "positioning": "comfort-first lifestyle sandals with modern aesthetic",
    "competitors": ["Crocs India", "Bata", "Relaxo", "Campus", "Puma Slides"],
    "currency": "INR"
}
