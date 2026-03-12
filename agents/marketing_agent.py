import json
from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response
from utils.data_sources import fetch_google_trends, fetch_reddit_posts

logger = get_logger("marketing_agent")

MARKETING_STRATEGIES = [
    {
        "campaign_name": "Feet First Launch",
        "target_segment": "Urban working women 22–32, metro cities",
        "channel": "Instagram Reels + Meta Ads",
        "ad_copy_hook": "Your office shoes hurt. Your chappals look bad. There's a third option.",
        "campaign_concept": "Day-in-the-life content showing sandals going from morning coffee to office to evening hangout. Real people, real scenarios.",
        "influencer_strategy": "Micro-influencers (10K–100K followers) in lifestyle, fashion, working-women categories. 15 influencers @ ₹8,000–₹25,000 per post.",
        "content_themes": json.dumps(["comfort moments", "OOTD with sandals", "honest reviews", "before-after foot pain"]),
        "estimated_budget": 80000,
        "estimated_reach": 500000
    },
    {
        "campaign_name": "The 8-Hour Comfort Challenge",
        "target_segment": "Male professionals 25–35, IT/startup employees",
        "channel": "YouTube Shorts + LinkedIn + Instagram",
        "ad_copy_hook": "Wore these to work for 8 hours. Here's what happened.",
        "campaign_concept": "Challenge format: influencers wear sandals for a full workday and report back. Authenticity-driven UGC campaign.",
        "influencer_strategy": "Tech/lifestyle YouTubers and LinkedIn creators. 8 creators @ ₹15,000–₹40,000 per video.",
        "content_themes": json.dumps(["work-from-anywhere", "comfort engineering", "style meets function", "8-hour test"]),
        "estimated_budget": 120000,
        "estimated_reach": 750000
    },
    {
        "campaign_name": "Monsoon Ready",
        "target_segment": "All urban adults, seasonal trigger",
        "channel": "Google Shopping + Meta Retargeting",
        "ad_copy_hook": "Monsoon-proof. Slip-proof. Style-proof.",
        "campaign_concept": "Seasonal campaign targeting monsoon footwear search intent. Highlight waterproof materials and anti-slip sole.",
        "influencer_strategy": "City-based lifestyle creators in Mumbai, Pune, Bengaluru — cities with heavy monsoons. 10 creators.",
        "content_themes": json.dumps(["monsoon style", "waterproof sandals", "puddle-ready", "rainy day OOTD"]),
        "estimated_budget": 60000,
        "estimated_reach": 400000
    },
    {
        "campaign_name": "Referral Loop",
        "target_segment": "Existing customers",
        "channel": "WhatsApp + Email + SMS",
        "ad_copy_hook": "Love your pair? Your friend will too. Give ₹100, get ₹100.",
        "campaign_concept": "Post-purchase referral program with dual-sided incentive. Targets word-of-mouth in urban friend groups.",
        "influencer_strategy": "No influencers — pure community referral. Seed with first 100 customers.",
        "content_themes": json.dumps(["referral rewards", "friend gift", "share and earn", "community"]),
        "estimated_budget": 30000,
        "estimated_reach": 200000
    }
]

SEGMENTS = [
    {"name": "Urban Working Women", "size": "18M", "insight": "Prioritize versatility and comfort, active Instagram users"},
    {"name": "Male IT/Startup Professionals", "size": "12M", "insight": "Value function over fashion, influenced by peers"},
    {"name": "College Students (Final Year+)", "size": "22M", "insight": "Trend-driven, price-sensitive, high social media usage"},
    {"name": "Work-From-Home Professionals", "size": "15M", "insight": "Comfort-maximizers, shop online heavily"},
]

def run() -> dict:
    logger.info("Running Marketing Agent (with live trends)...")

    trends_data = fetch_google_trends(
        ["sandals india", "comfort footwear", "lifestyle sandals", "work sandals"],
        geo="IN"
    )
    reddit_data = fetch_reddit_posts("fashion india sandals", subreddit="india", limit=15)

    for strategy in MARKETING_STRATEGIES:
        insert_row("marketing_strategies", strategy)

    # Build trend-informed content ideas
    rising_queries = trends_data.get("related_rising", [])
    trend_content_ideas = [r["query"] for r in rising_queries[:5]] if rising_queries else [
        "best sandals for office india",
        "comfortable sandals under 1500",
        "arch support sandals india"
    ]

    top_regions = trends_data.get("top_regions", [])
    target_cities = [r["region"] for r in top_regions[:3]] if top_regions else ["Maharashtra", "Karnataka", "Delhi"]

    launch_plan = {
        "phase_1_pre_launch": {
            "duration": "4 weeks before launch",
            "activities": [
                "Build Instagram page — post 12 content pieces before launch",
                "Run teaser reels with 'coming soon' hooks",
                "Build email waitlist with ₹100 launch discount as hook",
                "Identify and brief 5 micro-influencers for launch day posts"
            ]
        },
        "phase_2_launch": {
            "duration": "Launch week",
            "activities": [
                "Go live on D2C website + Flipkart/Amazon simultaneously",
                "All 5 influencers post on Day 1",
                "Run Meta ads targeting lookalike audience from email list",
                "Launch 'Feet First' campaign reels",
                "PR outreach to 5 fashion/lifestyle editors"
            ]
        },
        "phase_3_growth": {
            "duration": "Month 2–3",
            "activities": [
                "Scale winning ad sets 2x budget",
                "Launch referral program",
                "8-Hour Comfort Challenge activation",
                "First repeat purchase email flow",
                "Seasonal Monsoon campaign prep"
            ]
        }
    }

    output = {
        "target_segments": SEGMENTS,
        "campaigns": MARKETING_STRATEGIES,
        "launch_plan": launch_plan,
        "channel_priority": ["Instagram Reels", "Meta Ads", "Google Shopping", "WhatsApp Referral"],
        "live_data": {
            "trending_content_ideas": trend_content_ideas,
            "high_demand_regions": target_cities,
            "google_trends_status": trends_data.get("status"),
            "reddit_insights": reddit_data.get("positives", [])[:3],
            "interest_scores": trends_data.get("interest_over_time", {})
        },
        "kpis": {
            "month_1_target": {"orders": 200, "revenue_inr": 300000, "cac_target": 200},
            "month_3_target": {"orders": 800, "revenue_inr": 1200000, "cac_target": 160}
        }
    }

    logger.info("Marketing Agent completed.")
    return build_agent_response("marketing", "success", output)
