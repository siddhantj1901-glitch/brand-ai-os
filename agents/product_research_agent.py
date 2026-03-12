import json
from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response
from utils.data_sources import fetch_google_trends, fetch_reddit_posts
from config import BRAND_CONTEXT

logger = get_logger("product_research_agent")

SAMPLE_MARKET_DATA = [
    {"name": "Crocs Classic Clog", "price": 3495, "rating": 4.5, "reviews": 12000,
     "pain_points": ["too bulky", "limited style", "sweaty in summer"],
     "positives": ["comfortable", "easy to clean", "durable"]},
    {"name": "Bata Comfort Sandal", "price": 799, "rating": 3.8, "reviews": 4500,
     "pain_points": ["strap breaks quickly", "poor arch support", "not stylish"],
     "positives": ["affordable", "widely available", "lightweight"]},
    {"name": "Puma Drifter Sandal", "price": 1599, "rating": 4.1, "reviews": 3200,
     "pain_points": ["slippery sole", "sizes run small", "not office-appropriate"],
     "positives": ["trendy", "good grip", "breathable"]},
    {"name": "Relaxo Sparx", "price": 599, "rating": 3.5, "reviews": 8000,
     "pain_points": ["no arch support", "looks cheap", "uncomfortable after 2 hrs"],
     "positives": ["very cheap", "available everywhere", "lightweight"]},
    {"name": "Campus Outing Sandal", "price": 1299, "rating": 3.9, "reviews": 2100,
     "pain_points": ["poor cushioning", "strap chafing", "not versatile"],
     "positives": ["colorful options", "affordable", "ok build quality"]},
]

def run() -> dict:
    logger.info("Running Product Research Agent (with live data)...")

    # Fetch live data
    trends_data = fetch_google_trends(
        ["comfort sandals", "sandals india", "arch support sandals", "casual sandals"],
        geo="IN"
    )
    reddit_data = fetch_reddit_posts("sandals india comfort", limit=20)

    # Process sample competitor data
    pain_points = {}
    positives = {}
    price_points = []

    for product in SAMPLE_MARKET_DATA:
        price_points.append(product["price"])
        for p in product["pain_points"]:
            pain_points[p] = pain_points.get(p, 0) + 1
        for p in product["positives"]:
            positives[p] = positives.get(p, 0) + 1

    # Merge Reddit pain points
    for rp in reddit_data.get("pain_points", []):
        pain_points[rp] = pain_points.get(rp, 0) + 2  # Weight reddit higher

    avg_price = sum(price_points) / len(price_points)
    top_pain_points = sorted(pain_points.items(), key=lambda x: x[1], reverse=True)[:6]
    top_positives = sorted(positives.items(), key=lambda x: x[1], reverse=True)[:5]

    gap_analysis = [
        "No product combines style + comfort at mid-price ₹999–₹1499",
        "Arch support is consistently missing across budget-mid segment",
        "Breathable material sandals are underserved",
        "Office-to-casual versatility gap in ₹999–₹1799 range",
        "Premium feel at accessible price is absent"
    ]

    # Add trending queries as market signals
    trending_searches = [r["query"] for r in trends_data.get("related_rising", [])[:3]]

    recommended_product = {
        "concept": "Everyday Comfort Sandal — arch-supported, breathable, office-to-casual",
        "key_features": [
            "Contoured EVA footbed with arch support",
            "Adjustable premium-feel straps",
            "Anti-slip rubber outsole",
            "Breathable upper material",
            "Lightweight (under 300g per pair)"
        ],
        "target_price": 1299,
        "materials": "EVA midsole, TPU straps, rubber outsole, mesh lining",
    }

    price_band_analysis = {
        "under_799": "budget, low quality, no arch support",
        "800_to_1299": "mid-range opportunity — our sweet spot entry",
        "1300_to_1999": "aspirational comfort — our premium SKU",
        "above_2000": "brand names like Crocs, Nike — hard to compete initially"
    }

    row = {
        "name": recommended_product["concept"],
        "category": "comfort sandal",
        "description": "Arch-supported everyday sandal for urban professionals",
        "features": json.dumps(recommended_product["key_features"]),
        "target_price_min": BRAND_CONTEXT["price_band"]["min"],
        "target_price_max": BRAND_CONTEXT["price_band"]["max"],
        "recommended_price": recommended_product["target_price"],
        "key_materials": recommended_product["materials"],
        "competitor_gap": json.dumps(gap_analysis),
        "customer_pain_points": json.dumps([p for p, _ in top_pain_points]),
    }
    insert_row("products", row)

    output = {
        "recommended_product": recommended_product,
        "price_band_analysis": price_band_analysis,
        "top_customer_pain_points": top_pain_points,
        "top_positives": top_positives,
        "market_gap": gap_analysis,
        "avg_competitor_price": round(avg_price, 0),
        "products_analyzed": len(SAMPLE_MARKET_DATA),
        "live_data": {
            "google_trends": trends_data,
            "reddit": reddit_data,
            "trending_searches": trending_searches,
            "data_sources_status": {
                "google_trends": trends_data.get("status", "unknown"),
                "reddit": reddit_data.get("status", "unknown")
            }
        }
    }

    logger.info("Product Research Agent completed.")
    return build_agent_response("product_research", "success", output)
