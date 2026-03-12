import json
from database.db import insert_row
from utils.logger import get_logger
from utils.helpers import build_agent_response

logger = get_logger("supplier_sourcing_agent")

SUPPLIER_DATA = [
    {
        "supplier_name": "Agra Sole Works",
        "location": "Agra, Uttar Pradesh",
        "cluster": "Agra Footwear Cluster",
        "moq": 500,
        "estimated_price_per_unit": 280,
        "lead_time_days": 21,
        "materials": "Rubber outsole, EVA midsole, synthetic leather",
        "specialization": "Open sandals, chappals, casual footwear",
        "contact_info": "agrasole@example.com | +91-562-XXXXXX",
        "rating": 4.2,
        "notes": "Strong in volume manufacturing, good EVA quality"
    },
    {
        "supplier_name": "Chennai Comfort Footwear",
        "location": "Chennai, Tamil Nadu",
        "cluster": "Ambur-Chennai Cluster",
        "moq": 300,
        "estimated_price_per_unit": 320,
        "lead_time_days": 18,
        "materials": "TPU straps, contoured EVA, anti-slip rubber",
        "specialization": "Premium sandals, ergonomic footwear",
        "contact_info": "ccf@example.com | +91-44-XXXXXX",
        "rating": 4.6,
        "notes": "Excellent for ergonomic designs, slightly higher cost"
    },
    {
        "supplier_name": "Kolhapur Craftsmen Co.",
        "location": "Kolhapur, Maharashtra",
        "cluster": "Kolhapur Chappal Cluster",
        "moq": 200,
        "estimated_price_per_unit": 260,
        "lead_time_days": 25,
        "materials": "Genuine leather, rubber sole, handcrafted straps",
        "specialization": "Kolhapuri chappals, leather sandals",
        "contact_info": "kolhapurcrafts@example.com | +91-231-XXXXXX",
        "rating": 4.0,
        "notes": "Good for heritage-style designs, artisanal quality"
    },
    {
        "supplier_name": "Kanpur PU Molders",
        "location": "Kanpur, Uttar Pradesh",
        "cluster": "Kanpur Leather Cluster",
        "moq": 1000,
        "estimated_price_per_unit": 220,
        "lead_time_days": 15,
        "materials": "PU foam, rubber, synthetic upper",
        "specialization": "Mass production sandals, flip-flops",
        "contact_info": "kanpurpu@example.com | +91-512-XXXXXX",
        "rating": 3.8,
        "notes": "Best for scale, lower per-unit cost, less customization"
    },
    {
        "supplier_name": "Rajasthan Footcraft",
        "location": "Jodhpur, Rajasthan",
        "cluster": "Jodhpur Leather Cluster",
        "moq": 150,
        "estimated_price_per_unit": 295,
        "lead_time_days": 28,
        "materials": "Camel leather, jute, rubber sole",
        "specialization": "Ethnic sandals, summer footwear",
        "contact_info": "rajfootcraft@example.com | +91-291-XXXXXX",
        "rating": 4.1,
        "notes": "Unique materials, ideal for seasonal/ethnic collections"
    }
]

def run() -> dict:
    logger.info("Running Supplier Sourcing Agent...")

    for supplier in SUPPLIER_DATA:
        insert_row("suppliers", supplier)

    recommended = min(SUPPLIER_DATA, key=lambda x: x["estimated_price_per_unit"] / x["rating"])

    cluster_summary = {
        "Agra": "Largest footwear cluster, 5000+ units, strong EVA/rubber ecosystem",
        "Chennai/Ambur": "Premium quality, better ergonomics, export-oriented factories",
        "Kolhapur": "Artisanal leather, heritage appeal, lower MOQ",
        "Kanpur": "High-volume PU/leather, best for scale",
        "Jodhpur/Rajasthan": "Ethnic designs, unique materials, sustainable options"
    }

    output = {
        "total_suppliers_identified": len(SUPPLIER_DATA),
        "recommended_supplier": recommended["supplier_name"],
        "recommended_reason": "Best price-to-quality ratio for MVP launch",
        "cluster_overview": cluster_summary,
        "suppliers": SUPPLIER_DATA,
        "sourcing_strategy": [
            "Start with Chennai Comfort Footwear for first 300-unit trial run",
            "Negotiate 60-day payment terms after first order",
            "Get 3 samples per design before bulk order",
            "Add Agra Sole Works as backup supplier at scale",
            "Consider Kolhapur for premium SKU differentiation"
        ]
    }

    logger.info("Supplier Sourcing Agent completed.")
    return build_agent_response("supplier_sourcing", "success", output)
