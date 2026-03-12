import time
import requests
from utils.logger import get_logger
from config import REDDIT_USER_AGENT, TRENDS_GEO, GOOGLE_SHEET_ID

logger = get_logger("data_sources")


def fetch_google_trends(keywords: list, geo: str = None, timeframe: str = "today 12-m") -> dict:
    """Fetch Google Trends data for keywords in India. Returns dict with interest data."""
    geo = geo or TRENDS_GEO
    try:
        from pytrends.request import TrendReq
        pytrends = TrendReq(hl='en-IN', tz=330, timeout=(10, 25), retries=2, backoff_factor=0.5)
        pytrends.build_payload(keywords[:5], geo=geo, timeframe=timeframe)
        interest_over_time = pytrends.interest_over_time()
        related_queries = pytrends.related_queries()
        regional = pytrends.interest_by_region(resolution='REGION', inc_low_vol=True)

        result = {
            "source": "google_trends",
            "status": "live",
            "keywords": keywords,
            "interest_over_time": {},
            "related_rising": [],
            "top_regions": []
        }

        if not interest_over_time.empty:
            for kw in keywords:
                if kw in interest_over_time.columns:
                    result["interest_over_time"][kw] = round(float(interest_over_time[kw].mean()), 1)

        for kw in keywords:
            if kw in related_queries and related_queries[kw].get("rising") is not None:
                rising = related_queries[kw]["rising"]
                if not rising.empty:
                    for _, row in rising.head(5).iterrows():
                        result["related_rising"].append({
                            "query": row.get("query", ""),
                            "value": int(row.get("value", 0))
                        })

        if not regional.empty:
            top = regional.sum(axis=1).sort_values(ascending=False).head(5)
            result["top_regions"] = [{"region": idx, "score": round(float(val), 1)} for idx, val in top.items()]

        logger.info(f"Google Trends fetched for: {keywords}")
        return result

    except Exception as e:
        logger.warning(f"Google Trends fetch failed: {e}. Using fallback.")
        return {
            "source": "google_trends",
            "status": "fallback",
            "keywords": keywords,
            "interest_over_time": {kw: 65 for kw in keywords},
            "related_rising": [
                {"query": "best sandals for office india", "value": 250},
                {"query": "comfortable sandals for women india", "value": 200},
                {"query": "arch support sandals india", "value": 180},
            ],
            "top_regions": [
                {"region": "Maharashtra", "score": 85},
                {"region": "Karnataka", "score": 80},
                {"region": "Delhi", "score": 78},
                {"region": "Tamil Nadu", "score": 72},
                {"region": "Telangana", "score": 68},
            ]
        }


def fetch_reddit_posts(query: str, subreddit: str = None, limit: int = 20) -> dict:
    """Fetch Reddit posts using public JSON API. No auth needed."""
    try:
        headers = {"User-Agent": REDDIT_USER_AGENT}
        if subreddit:
            url = f"https://www.reddit.com/r/{subreddit}/search.json?q={query}&limit={limit}&sort=relevance&restrict_sr=1"
        else:
            url = f"https://www.reddit.com/search.json?q={query}&limit={limit}&sort=relevance"

        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        data = response.json()

        posts = []
        for post in data.get("data", {}).get("children", []):
            p = post.get("data", {})
            posts.append({
                "title": p.get("title", ""),
                "score": p.get("score", 0),
                "subreddit": p.get("subreddit", ""),
                "url": p.get("url", ""),
                "selftext": p.get("selftext", "")[:300]
            })

        pain_points = []
        positives = []
        keywords_negative = ["hurt", "pain", "break", "cheap", "uncomfortable", "bad", "poor", "worst", "hate", "slip"]
        keywords_positive = ["comfortable", "love", "great", "good", "best", "worth", "quality", "recommend"]

        for post in posts:
            text = (post["title"] + " " + post["selftext"]).lower()
            for kw in keywords_negative:
                if kw in text:
                    pain_points.append(post["title"][:80])
                    break
            for kw in keywords_positive:
                if kw in text:
                    positives.append(post["title"][:80])
                    break

        logger.info(f"Reddit fetched {len(posts)} posts for: {query}")
        return {
            "source": "reddit",
            "status": "live",
            "posts_fetched": len(posts),
            "pain_points": list(set(pain_points))[:5],
            "positives": list(set(positives))[:5],
            "top_posts": posts[:5]
        }

    except Exception as e:
        logger.warning(f"Reddit fetch failed: {e}. Using fallback.")
        return {
            "source": "reddit",
            "status": "fallback",
            "posts_fetched": 0,
            "pain_points": [
                "My sandal straps broke after 2 months",
                "No sandals with proper arch support under ₹1500",
                "Everything looks cheap at this price point",
                "Slips on wet floors",
                "Sizes are inconsistent across brands"
            ],
            "positives": [
                "Finally found sandals I can wear all day",
                "Great for office and casual use",
                "Worth every rupee for the comfort"
            ],
            "top_posts": []
        }


def fetch_google_sheet(sheet_id: str = None) -> dict:
    """Fetch data from a public Google Sheet via CSV export."""
    sid = sheet_id or GOOGLE_SHEET_ID
    if not sid:
        return {"status": "not_configured", "data": []}
    try:
        url = f"https://docs.google.com/spreadsheets/d/{sid}/export?format=csv"
        response = requests.get(url, timeout=10)
        response.raise_for_status()

        import csv
        import io
        reader = csv.DictReader(io.StringIO(response.text))
        rows = [row for row in reader]
        logger.info(f"Google Sheet fetched: {len(rows)} rows")
        return {"status": "live", "data": rows, "row_count": len(rows)}
    except Exception as e:
        logger.warning(f"Google Sheet fetch failed: {e}")
        return {"status": "error", "data": [], "error": str(e)}


def fetch_inr_rate() -> dict:
    """Fetch current USD/INR rate from free Frankfurter API."""
    try:
        response = requests.get("https://api.frankfurter.app/latest?to=INR", timeout=8)
        response.raise_for_status()
        data = response.json()
        inr_rate = data["rates"]["INR"]
        logger.info(f"INR rate fetched: {inr_rate}")
        return {"status": "live", "usd_to_inr": inr_rate, "date": data.get("date")}
    except Exception as e:
        logger.warning(f"INR rate fetch failed: {e}")
        return {"status": "fallback", "usd_to_inr": 83.5, "date": "fallback"}
