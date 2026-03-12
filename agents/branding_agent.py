import json
from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response

logger = get_logger("branding_agent")

BRAND_CONCEPTS = [
    {
        "brand_name": "Aaram",
        "tagline": "Walk Like You Mean It",
        "positioning_statement": "For urban Indians who refuse to choose between comfort and style — Aaram is the sandal that fits your life, not just your foot.",
        "brand_voice": "Confident, warm, relatable. Speaks like a trusted friend who gives honest advice.",
        "target_audience": "Urban professionals 22–35, lifestyle-conscious, value-seeking",
        "color_palette": "Earthy terracotta, warm beige, muted olive, off-white",
        "packaging_concept": "Recycled kraft box with minimal branding, tissue paper, thank-you card",
        "brand_archetype": "The Everyman — accessible, genuine, dependable",
        "score": 8.5
    },
    {
        "brand_name": "Paav",
        "tagline": "Every Step, Elevated",
        "positioning_statement": "Paav brings professional-grade comfort engineering to everyday sandals — because your feet carry everything.",
        "brand_voice": "Clean, precise, aspirational. Speaks about craft and function.",
        "target_audience": "Working professionals 25–35 who value quality and subtle status",
        "color_palette": "Deep navy, slate grey, chalk white, bronze accent",
        "packaging_concept": "Matte black slim box, embossed logo, no-plastic commitment badge",
        "brand_archetype": "The Creator — craftsmanship, detail-oriented, purposeful",
        "score": 8.8
    },
    {
        "brand_name": "Sole Story",
        "tagline": "Comfort Is a Lifestyle",
        "positioning_statement": "Sole Story is the sandal brand for people who believe the best days happen when your feet don't hurt.",
        "brand_voice": "Fun, expressive, community-driven. Celebrates real life and real people.",
        "target_audience": "Young urban adults 20–30, social media savvy, lifestyle brand followers",
        "color_palette": "Bright coral, aqua, mustard yellow, clean white",
        "packaging_concept": "Colorful illustrated box, collectible stickers, lifestyle insert card",
        "brand_archetype": "The Jester — playful, free-spirited, optimistic",
        "score": 7.9
    },
    {
        "brand_name": "Tera",
        "tagline": "Made for the Miles Ahead",
        "positioning_statement": "Tera sandals are engineered for the Indian urban lifestyle — from the morning commute to weekend getaways.",
        "brand_voice": "Active, forward-moving, aspirational. Celebrates ambition and movement.",
        "target_audience": "Active urban professionals 22–35, fitness-adjacent, travel-loving",
        "color_palette": "Forest green, burnt orange, light grey, cream",
        "packaging_concept": "Sustainable hemp fabric pouch, recycled tissue, seed paper tag",
        "brand_archetype": "The Explorer — adventurous, purposeful, environmentally aware",
        "score": 8.2
    }
]

def run() -> dict:
    logger.info("Running Branding Agent...")

    for concept in BRAND_CONCEPTS:
        insert_row("brand_concepts", concept)

    top_pick = max(BRAND_CONCEPTS, key=lambda x: x["score"])

    brand_guidelines = {
        "recommended_brand": top_pick["brand_name"],
        "tone_of_voice_rules": [
            "Never use jargon or tech-speak",
            "Always speak to the person, not the product",
            "Use Hindi phrases sparingly for warmth (e.g., 'bilkul sahi choice')",
            "Celebrate the everyday — commutes, errands, small joys",
            "Avoid luxury signaling — this is aspirational comfort, not elitism"
        ],
        "naming_notes": [
            "Short, 1-2 syllable names work best for recall",
            "Hindi/Sanskrit roots add cultural authenticity",
            "Avoid names that are hard to spell phonetically",
            "Check trademark availability before finalizing"
        ]
    }

    output = {
        "brand_concepts": BRAND_CONCEPTS,
        "top_pick": top_pick,
        "brand_guidelines": brand_guidelines,
        "next_steps": [
            "Trademark search for top 2 names on IP India portal",
            "Commission logo design for Paav and Aaram",
            "Test brand names with 20-person target audience survey",
            "Register .in and .com domain names",
            "Create Instagram handle and reserve brand across platforms"
        ]
    }

    logger.info("Branding Agent completed.")
    return build_agent_response("branding", "success", output)
